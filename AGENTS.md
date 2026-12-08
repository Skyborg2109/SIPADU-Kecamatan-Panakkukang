# AGENTS.md

SIPADU Panakkukang — research instrument (React SPA, Vite + React 19) that collects public
complaints into Supabase and feeds a Linear SVM classifier. `README.md` is the user-facing doc;
`prd.md` is the original spec but is stale about labeling (see Gotchas).

## Commands

```bash
npm install
npm run dev        # vite dev server
npm run build      # vite build -> dist/
npm run lint       # oxlint (the only local check; CI runs only build)
npm run preview    # serve dist/
```

- Because of `base`, `npm run dev` and `npm run preview` serve at
  `http://localhost:5173/SIPADU-Kecamatan-Panakkukang/` (`/` 302-redirects there); open the URL
  Vite prints, not `localhost:5173`.

- There is **no test suite, no typecheck (plain .js/.jsx, no tsconfig), no formatter, and no
  pre-commit hook**. The only CI is `.github/workflows/deploy.yml` (build + deploy to GitHub Pages
  on push to `main`). The repo is a real git repo: `origin` is
  `Skyborg2109/SIPADU-Kecamatan-Panakkukang`, branch `main`.
- `npm run lint` exits 0 but always prints two pre-existing `react(set-state-in-effect)`
  warnings in `src/lib/hooks.js` (the intentional `!isSupabaseConfigured` early-return
  branches) — don't chase them. Lint a single path with `npx oxlint <path>`.
- `npm run build` also prints Vite's >500 kB single-chunk warning; expected, not a failure.
- Python side is manual and separate:

```bash
cd python && pip install -r requirements.txt
python train_svm.py --csv dataset.csv   # metrics.json, model.joblib, classification_report.txt
```

Run it from `python/`: `--csv` and all three outputs are resolved relative to cwd, and each run
overwrites the previous outputs.

## Deploy (GitHub Pages)

- Live at `https://skyborg2109.github.io/SIPADU-Kecamatan-Panakkukang/` — a **project site**, so
  everything is served under `/SIPADU-Kecamatan-Panakkukang/`. `base` in `vite.config.js` must
  match the repo name; if it does not, every `/assets/*` request 404s and the page is blank.
- Push to `main` runs `.github/workflows/deploy.yml` (`npm ci` → `npm run build` → upload
  `dist/`), so `package-lock.json` must stay in sync. Build-time env comes from repo secrets
  `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`; without them the build still succeeds and the
  app shows the "not configured" banner. `dist/` is gitignored — never commit build output.
- The repo's Pages setting must be **Source: GitHub Actions**. If it is "Deploy from a branch",
  Pages serves the raw source (`index.html` points at `/src/main.jsx`), the console shows a
  `main.jsx` 404, and the site is blank — that was the original bug. Check the Pages setting
  before touching code when the site goes blank.
- `BrowserRouter` gets `basename` from `import.meta.env.BASE_URL` (`src/App.jsx`); route paths
  stay `'/admin/...'` in code. Use `Link`/`Navigate`/`useNavigate` (basename-aware) rather than
  raw `<a href="/...">` or `window.location`.
- GitHub Pages has no SPA rewrite: `public/404.html` redirects unknown paths to
  `index.html?/path`, and the inline script in `index.html` restores the path (spa-github-pages
  pattern, `pathSegmentsToKeep = 1`). Deep links like `/pengaduan` or `/admin` depend on this —
  keep both halves in sync if you edit them.

## Gotchas

- **`.env.example` does not exist** even though `README.md`, the UI copy, and `.gitignore`
  (`!.env.example`) reference it. Create it manually when documenting setup. A real `.env`
  exists in the repo root (gitignored) with live values — never print or commit its values.
- Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are read (`src/lib/supabase.js`).
  `isPlaceholder()` treats empty values, anything starting with `your-`, or anything containing
  `your-project-ref` as "not configured" — the app then renders a banner and disables
  submit/login instead of throwing. Keep that graceful-degradation path when touching config.
- **Never introduce a `service_role` key** in frontend code or `.env`. All authorization is
  Row Level Security in `supabase/schema.sql`: the only insert policy (`anon` and
  `authenticated`) requires `consent = true` and a non-empty `service_type`;
  `select`/`update`/`delete` require the JWT email to exist in `public.admins`.
- `supabase/schema.sql` is hand-applied via the Supabase SQL Editor (no migration runner). It is
  written to be re-runnable (`drop policy if exists`, `create table if not exists`). Existing
  databases get the new `suggested_category` / `recommendation_accepted` columns either by
  re-running `schema.sql` or by running `supabase/migrasi_kategori_rekomendasi.sql` once. The
  old `service_type drop not null` migration is obsolete — the form now requires a category.
- Manual labeling is gone: `service_type` is the final category confirmed by the respondent and
  the SVM target. The respondent-facing category field is **required**; `suggested_category`
  (Rule-Based advice) and `recommendation_accepted` are stored for research but never used as
  the label. Admins can no longer edit categories in `ComplaintList`; they only validate status.
  Old databases may still have `label`/`labeled_by`/`labeled_at`; the app ignores them.
  Commented SQL in `schema.sql` copies legacy `label` values into `service_type` before dropping
  those columns.
- Legacy category values are mapped by `normalizeServiceType()` in `src/lib/constants.js`
  (`Pelayanan Kecamatan`/`Surat/Keterangan` → `Pelayanan`, `Informasi Pelayanan` → `Informasi`);
  unknown values become `''` and are silently dropped from Dataset/Classify/Evaluation/Dashboard.
  The same map is duplicated as `LEGACY_LABELS` in `python/train_svm.py` — keep both in sync.
- `src/pages/admin/ComplaintList.jsx` normalizes categories for display/filtering (falling back
  to the raw value if unknown) and shows the final category read-only plus the Rule-Based
  recommendation and whether it was accepted. Do not reintroduce a category editor there.
- `prd.md` and `proposal/proposal.md` still describe manual labeling and a `Status Label` page.
  The code no longer has that flow — treat code/README as truth; don't "restore" labeling from
  those docs.
- Admin access requires **two** things: a Supabase Auth user *and* a matching `public.admins`
  row. Creating the Auth user alone does nothing; see `useAuth` in `src/lib/hooks.js`.
- The `setTimeout(..., 0)` around `onAuthStateChange` in `src/lib/hooks.js` is deliberate
  (avoids a Supabase token-refresh deadlock). Don't "clean it up".

## Architecture notes

- Routes are declared manually in `src/App.jsx`; adding a page means editing that file, wrapping
  admin routes in `<RequireAdmin>`, and rendering the page inside `AdminLayout` for the sidebar.
  `BrowserRouter` uses a `basename` derived from `import.meta.env.BASE_URL`, so deep links like
  `/admin/*` only work with the `public/404.html` SPA fallback (see Deploy).
- Data access is centralized in `src/lib/hooks.js` (`useAuth`, `useComplaints`, `useToast`).
  Pages do not call Supabase directly — except the public form insert in
  `src/pages/ComplaintForm.jsx`.
- **Two ML implementations, don't confuse them.** `src/lib/svm.js` + `preprocessing.js` are a
  browser-side Linear SVM used only so the Classify/Evaluation demos run without a server — demo
  numbers, not thesis numbers. `python/train_svm.py` is the canonical pipeline. It evaluates with
  a stratified 80:20 hold-out plus a stratified 5-fold CV on the 80% training set to pick `C` from
  0.1/1.0/10.0 (highest mean macro F1), then retrains on the full training set before scoring the
  hold-out.
- `preprocessing.js` `stem()` is a stub (its regexes only strip literal runs of "a"), so browser
  preprocessing does no real stemming. Sastrawi stays optional and commented out in
  `python/requirements.txt`; `train_svm.py` currently runs TF-IDF without it.
- `serviceType` recommendation in the public form is a weighted keyword dictionary
  (`src/lib/serviceType.js`, threshold score ≥ 3), **not** the SVM. The form debounces the text
  ~450 ms, shows a recommendation card with "Gunakan kategori ini" / "Pilih kategori lain", and
  keeps the category select as the respondent's final choice. The category field is required and
  submission is blocked without it. `suggested_category` stores the recommendation computed from
  the submitted text; `recommendation_accepted` is derived at submit time
  (`suggested_category === service_type`). Empty/unknown category → validation error; legacy rows
  may still contain `null` and are excluded from ML.
- `src/lib/dataset.js` (`toDatasetRows`) is the single dataset gate for Dataset, Classify,
  Evaluation, and the AdminLayout badge: normalized category + `consent === true` + status
  `divalidasi` + non-empty text. Dataset export deliberately excludes rows that have not been
  validated; admins validate via the status field in Data pengaduan.
- Cross-validation can report 0% accuracy on small datasets because each fold starves a category.
  `Evaluation.jsx` warns when any class has < 10 rows. `train_svm.py` lowers the fold count when the
  smallest training class has fewer than 5 rows. Don't treat small-dataset metrics as bugs.
- `SERVICE_TYPES` in `src/lib/constants.js` is the single list of categories and SVM classes. It is
  an unvalidated draft pending sign-off from the supervisor and Kecamatan Panakkukang (PRD §10,
  §15). Admin pages and the public form derive their UI from it, so editing it reshapes several
  pages at once; add a matching `SERVICE_TYPE_HINTS` entry or the form guide renders a blank
  example. Renaming a category drops existing rows using the old value from Dataset/Evaluation
  stats (the DB values are unchanged) — add the old name to the legacy map or migrate the data.
- Two CSV export shapes: the raw Dashboard export uses `COMPLAINT_COLUMNS` in `src/lib/csv.js`
  (now includes `suggested_category`/`recommendation_accepted`), while the Dataset page uses
  `DATASET_COLUMNS` (`src/pages/admin/Dataset.jsx`) with `complaint_text` + `label` — that export
  is the training input. The Dataset export respects the active category filter/search, so clear
  filters before exporting a full training set. `train_svm.py` prefers a `label` column when it has
  values, accepts `service_type` for older CSVs, and drops classes with < 2 rows (with a printed
  warning).

## Conventions

- UI text, code comments, and commit-worthy identifiers are in **Indonesian**. Match that.
- The site is a research instrument, deliberately framed as *not* an official Kecamatan
  Panakkukang complaint channel (README, `prd.md`) — keep that framing in public-facing copy.
- oxlint enforces `react/rules-of-hooks` as an error; `react/only-export-components` is a warning
  with `allowConstantExport`, so shared constants may live next to components.
- Plain CSS: a single global `src/index.css` with BEM-ish `block__element` / `block--modifier`
  classes and CSS variables. No CSS modules, no Tailwind. Add styles there.
