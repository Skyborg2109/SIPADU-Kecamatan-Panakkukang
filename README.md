# SIPADU Panakkukang

Sistem Pengumpulan Data Pengaduan Masyarakat — instrumen penelitian untuk mengumpulkan
data pengaduan masyarakat dan lanjut ke dataset klasifikasi kategori pengaduan dengan Linear SVM.

Situs ini adalah **alat pengumpulan data untuk penelitian**, bukan kanal pengaduan resmi
Kantor Kecamatan Panakkukang.

## Menjalankan

```bash
npm install
cp .env.example .env   # isi URL + anon key Supabase
npm run dev
```

Tanpa `.env`, halaman publik tetap terbuka tetapi tombol kirim dinonaktifkan dan banner
penjelasan muncul.

## Setup Supabase

1. Buat project di [supabase.com](https://supabase.com).
2. Buka **SQL Editor → New query**, jalankan seluruh isi `supabase/schema.sql`.
3. Buat user admin di **Authentication → Users** (password di sini, bukan di SQL).
4. Ganti email di baris `insert into public.admins` pada `schema.sql` dengan email admin tadi,
   lalu jalankan ulang baris tersebut.
5. Salin **Project Settings → API → Project URL** dan **anon public key** ke `.env`.

Skema memakai Row Level Security:

| Peran | Kemampuan |
| --- | --- |
| `anon` (masyarakat) | `insert` saja, dan hanya bila `consent = true` |
| `authenticated` | `select` / `update` / `delete`, hanya bila email-nya ada di tabel `admins` |

Jangan pernah menaruh `service_role` key di `.env` atau di kode frontend.

### Migrasi untuk database lama

Fitur rekomendasi kategori menambahkan dua kolom baru:

- `suggested_category` — kategori saran Rule-Based saat pengaduan dikirim.
- `recommendation_accepted` — `true` bila responden memakai saran, `false` bila mengganti,
  `null` bila tidak ada saran.

Untuk database yang sudah berjalan, jalankan `supabase/migrasi_kategori_rekomendasi.sql`
di SQL Editor. File itu aman dijalankan berulang dan tidak menghapus data. Alternatifnya,
jalankan ulang `supabase/schema.sql`; file tersebut memakai `add column if not exists`.

Data lama tanpa kategori tetap tersimpan dan bisa dibaca. Data baru wajib punya kategori
final karena policy insert di `schema.sql` menolak `service_type` kosong. Labeling manual
sudah dihapus. Kalau database lama masih punya kolom `label` dan data itu ingin dipakai,
salin dulu ke `service_type` sebelum menghapus kolomnya (SQL lengkap ada di bagian migrasi
`schema.sql`). Nilai kategori versi lama juga otomatis dipetakan di aplikasi:
`Pelayanan Kecamatan`/`Surat/Keterangan` → `Pelayanan`, `Informasi Pelayanan` → `Informasi`.

## Dokumentasi skema

Gambar ERD versi terbaru — tanpa kolom `label`/`labeled_by`/`labeled_at`, dengan
`suggested_category` dan `recommendation_accepted` — ada di
[`docs/erd-skema.md`](docs/erd-skema.md). Versi vektornya
`docs/erd-skema-sipadu.svg`, versi siap tempel ke dokumen `docs/erd-skema-sipadu.png` (2×).

## Rekomendasi kategori (Rule-Based)

Warga sering bingung memilih kategori pengaduan padahal hanya tahu isi pengaduannya.
Alurnya sekarang:

1. Field **Isi pengaduan** jadi pertanyaan pertama di form.
2. Setelah teks mencapai 20 karakter dan berhenti diketik sekitar 450 ms (debounce),
   `src/lib/serviceType.js` mencocokkan kata/frasa dengan kamus kata kunci per kategori.
   Kata kunci spesifik berbobot 3–4, kata umum berbobot 1–2.
3. Kalau skor tertinggi ≥ 3, muncul kartu **Rekomendasi kategori** berisi kategori yang
   mungkin sesuai, contoh cakupannya, dan dua tombol: **Gunakan kategori ini** atau
   **Pilih kategori lain**.
4. Rekomendasi hanya saran. Kategori final tetap harus dipilih/dikonfirmasi responden di
   field **Kategori pengaduan** dan field itu wajib diisi sebelum pengaduan bisa dikirim.
5. Kalau tidak ada kata kunci yang cocok, sistem tidak memaksakan kategori. Responden
   memilih sendiri dari panduan kategori.

Saat pengiriman, aplikasi menyimpan kategori final di `service_type`, saran terakhir di
`suggested_category`, dan `recommendation_accepted` (apakah kategori final sama dengan
saran). Rekomendasi Rule-Based **bukan** Linear SVM dan tidak pernah dipakai otomatis
sebagai label dataset; yang menjadi label adalah pilihan akhir responden.

## Halaman

Halaman publik:

- `/` — landing page
- `/pengaduan` — formulir pengaduan (tanpa akun)
- `/terima-kasih` — konfirmasi; kategori sengaja tidak dimunculkan di sini
- `/login` — login admin/peneliti

Admin (butuh login):

- `/admin` — ringkasan, sebaran kategori final, statistik rekomendasi, ekspor CSV mentah
- `/admin/pengaduan` — tabel data: search, filter kategori/status/tanggal, detail, edit, hapus
- `/admin/dataset` — dataset tervalidasi (`complaint_text` + `label`), statistik per kategori, ekspor CSV training
- `/admin/klasifikasi` — uji teks baru terhadap model
- `/admin/evaluasi` — confusion matrix, accuracy/precision/recall/F1 via k-fold cross-validation

## Kategori dan label

`SERVICE_TYPES` di `src/lib/constants.js` adalah lima kategori yang dipilih responden di form
dan sekaligus menjadi kelas target Linear SVM. Kategori final disimpan di kolom `service_type`
dan wajib diisi; rekomendasi Rule-Based disimpan terpisah di `suggested_category` dan tidak
pernah dipakai sebagai label. Admin tidak mengubah kategori dan tidak melakukan labeling
manual; admin hanya memvalidasi status data. Dataset dan ekspor CSV hanya memakai baris yang
berstatus **Divalidasi**, punya kategori final, dan sudah menyetujui penggunaan data untuk
penelitian. Sesuai PRD bagian 10 dan 15, kategori final tetap harus divalidasi dulu dengan
dosen pembimbing dan pihak Kecamatan Panakkukang. Data lama dengan nilai kategori versi
sebelumnya tetap tampil di filter admin setelah dipetakan ke kategori baru.

## Machine learning

Frontend punya implementasi Linear SVM ringkas (hinge loss, one-vs-rest, SGD) di
`src/lib/preprocessing.js` dan `src/lib/svm.js` supaya halaman Klasifikasi dan Evaluasi
berjalan tanpa server. Implementasi ini untuk **demo, bukan angka skripsi**.

Pipeline yang benar ada di `python/`:

```bash
cd python
pip install -r requirements.txt
python train_svm.py --csv dataset.csv
```

Ekspor `dataset.csv` dulu dari halaman Dataset, lalu jalankan skripnya. CSV training memuat
`complaint_text` dan `label`; `label` adalah kategori final yang dipilih/dikonfirmasi responden
(kolom `service_type` lama masih diterima agar CSV sebelumnya tetap bisa dipakai). Hanya data
berstatus **Divalidasi** dan sudah menyetujui penelitian yang diekspor, sehingga validasi admin
di halaman Data pengaduan wajib dilakukan lebih dulu. Skrip memakai pembagian *stratified* 80:20
(`random_state=42`); data uji 20% hanya dipakai untuk evaluasi akhir. Pada data latih 80%
dijalankan *stratified 5-fold cross-validation* untuk memilih nilai `C` di antara kandidat 0,1;
1,0; dan 10,0 (dipilih dari rata-rata macro F1 tertinggi), lalu model dilatih ulang pada seluruh
data latih dan diuji pada data uji. Output: `metrics.json` (metrik hold-out, `cv_results`, dan
`best_c`), `model.joblib` (pipeline TF-IDF + LinearSVC), dan `classification_report.txt`. Ganti
TF-IDF dengan Sastrawi bila stemming Indonesia dipakai pada tahap preprocessing final.

## Catatan penting untuk evaluasi

Pada dataset kecil, cross-validation bisa keluar 0% walau model sudah benar pada data
latih: setiap fold kehilangan hampir semua contoh satu kategori. Halaman Evaluasi
menampilkan peringatan kalau ada kategori dengan kurang dari 10 data. `train_svm.py` juga
menurunkan jumlah lipatan otomatis bila kelas terkecil pada data latih berisi kurang dari
5 contoh. Kumpulkan data tervalidasi per kategori sebelum memakai angka di skripsi.

## Struktur folder

```
src/
  components/    header, footer, guard route admin
  lib/           supabase client, hooks, konstanta, dataset, preprocessing, svm, csv
  pages/         halaman publik
  pages/admin/   halaman dashboard
python/          pipeline Linear SVM scikit-learn
supabase/        schema.sql + migrasi kategori rekomendasi
docs/            ERD skema (SVG/PNG) + catatan perubahan
```
# SIPADU-Kecamatan-Panakkukang
