-- =====================================================================
-- Migrasi: rekomendasi kategori Rule-Based pada SIPADU Panakkukang
-- Jalankan sekali di Supabase Dashboard > SQL Editor.
--
-- Dampak:
--   - Menambah kolom suggested_category dan recommendation_accepted.
--     Keduanya nullable, jadi baris lama tidak berubah dan tetap terbaca.
--   - Memperbarui policy INSERT agar pengaduan baru wajib punya
--     service_type (kategori final) dan consent = true.
--   - Tidak menghapus kolom atau data apa pun.
--
-- Kalau database dibuat dari nol, cukup jalankan supabase/schema.sql;
-- file ini untuk database yang sudah berjalan.
-- =====================================================================

begin;

alter table public.complaints
  add column if not exists suggested_category text;

alter table public.complaints
  add column if not exists recommendation_accepted boolean;

comment on column public.complaints.service_type is
  'Kategori final pilihan responden; wajib diisi lewat form publik dan menjadi kelas target Linear SVM.';
comment on column public.complaints.suggested_category is
  'Kategori rekomendasi Rule-Based saat pengaduan dikirim. Hanya saran, tidak dipakai sebagai label dataset.';
comment on column public.complaints.recommendation_accepted is
  'true bila kategori final sama dengan rekomendasi, false bila diganti, null bila tidak ada rekomendasi.';

-- service_type dibiarkan nullable di tabel lama supaya baris lama tanpa
-- kategori tidak rusak. Data baru tetap wajib berkategori lewat policy ini.
drop policy if exists "anon bisa mengirim pengaduan" on public.complaints;
create policy "anon bisa mengirim pengaduan"
  on public.complaints
  for insert
  to anon, authenticated
  with check (
    consent = true
    and service_type is not null
    and length(btrim(service_type)) > 0
  );

commit;

-- Pastikan PostgREST langsung mengenali kolom baru tanpa menunggu cache
-- berikutnya.
notify pgrst, 'reload schema';

-- Opsional: kalau database lama masih punya kolom label manual dan datanya
-- ingin dipakai sebagai kategori final, jalankan setelah memeriksa isinya.
-- update public.complaints
-- set service_type = label
-- where service_type is null and label is not null;
--
-- alter table public.complaints drop column if exists label;
-- alter table public.complaints drop column if exists labeled_by;
-- alter table public.complaints drop column if exists labeled_at;
-- drop index if exists public.complaints_label_idx;
