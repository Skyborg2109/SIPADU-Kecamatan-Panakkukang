-- =====================================================================
-- SIPADU Panakkukang - Skema Database Supabase
-- Jalankan seluruh file ini di Supabase Dashboard > SQL Editor > New query
--
-- Aman dijalankan berulang kali: semua create policy didahului drop policy
-- if exists, create table memakai if not exists, dan create or replace
-- dipakai untuk function. Data yang sudah ada tidak dihapus.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tabel admin
--    Password TIDAK disimpan di sini. Autentikasi memakai Supabase Auth.
--    Daftar admin dibuat manual oleh researcher (lihat bagian 5).
-- ---------------------------------------------------------------------
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  full_name text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. Tabel pengaduan
-- ---------------------------------------------------------------------
create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  respondent_name text,
  -- Kategori final yang dipilih/dikonfirmasi responden di form. Wajib diisi
  -- dan menjadi label dataset (kelas target Linear SVM).
  service_type text not null,
  -- Rekomendasi Rule-Based saat pengaduan dikirim. Hanya saran, bukan label.
  suggested_category text,
  -- true = kategori final sama dengan rekomendasi, false = diganti responden,
  -- null = tidak ada rekomendasi saat pengaduan dikirim.
  recommendation_accepted boolean,
  complaint_text text not null,
  experience_date date,
  consent boolean not null default false,
  -- 'baru' | 'divalidasi' | 'ditolak'
  status text not null default 'baru',
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Database yang sudah dibuat dengan skema lama: tambahkan kolom baru tanpa
-- menghapus data. Aman dijalankan berulang kali.
alter table public.complaints add column if not exists suggested_category text;
alter table public.complaints add column if not exists recommendation_accepted boolean;

comment on column public.complaints.respondent_name is
  'Nama atau inisial responden, opsional (boleh null).';
comment on column public.complaints.service_type is
  'Kategori final pilihan responden; wajib diisi lewat form publik dan menjadi kelas target Linear SVM.';
comment on column public.complaints.suggested_category is
  'Kategori rekomendasi Rule-Based saat pengaduan dikirim. Hanya saran, tidak dipakai sebagai label dataset.';
comment on column public.complaints.recommendation_accepted is
  'true bila kategori final sama dengan rekomendasi, false bila diganti, null bila tidak ada rekomendasi.';
comment on column public.complaints.complaint_text is
  'Teks pengaduan/pengalaman pelayanan, field utama untuk TF-IDF + Linear SVM.';

create index if not exists complaints_submitted_at_idx on public.complaints (submitted_at desc);
create index if not exists complaints_service_type_idx on public.complaints (service_type);

-- ---------------------------------------------------------------------
-- 3. Row Level Security
--    - anon (masyarakat): hanya INSERT, dan hanya jika consent = true serta
--      service_type (kategori final) tidak kosong
--    - authenticated: harus terdaftar di tabel admins
-- ---------------------------------------------------------------------
alter table public.complaints enable row level security;
alter table public.admins enable row level security;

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

drop policy if exists "admin membaca semua pengaduan" on public.complaints;
create policy "admin membaca semua pengaduan"
  on public.complaints
  for select
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.email = (auth.jwt() ->> 'email')
    )
  );

drop policy if exists "admin mengubah pengaduan" on public.complaints;
create policy "admin mengubah pengaduan"
  on public.complaints
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.email = (auth.jwt() ->> 'email')
    )
  )
  with check (
    exists (
      select 1 from public.admins a
      where a.email = (auth.jwt() ->> 'email')
    )
  );

drop policy if exists "admin menghapus pengaduan" on public.complaints;
create policy "admin menghapus pengaduan"
  on public.complaints
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.admins a
      where a.email = (auth.jwt() ->> 'email')
    )
  );

-- Tabel admins hanya bisa dibaca oleh user yang email-nya ada di tabel itu
drop policy if exists "admin membaca daftar admin" on public.admins;
create policy "admin membaca daftar admin"
  on public.admins
  for select
  to authenticated
  using (email = (auth.jwt() ->> 'email'));

-- ---------------------------------------------------------------------
-- 4. Helper: cek apakah user saat ini terdaftar sebagai admin
-- ---------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins a
    where a.email = (auth.jwt() ->> 'email')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- ---------------------------------------------------------------------
-- 5. Daftar admin
--    Ganti email di bawah dengan email researcher/kami.
--    Password tetap dikelola lewat Supabase Auth (menu Authentication > Users),
--    BUKAN lewat SQL ini.
-- ---------------------------------------------------------------------
insert into public.admins (email, full_name)
values
  ('admin@contoh.id', 'Admin Panakkukang')
on conflict (email) do nothing;

-- Catatan: user di menu Authentication > Users harus dibuat manual,
-- lalu masukkan email yang sama ke tabel admins di atas.

-- ---------------------------------------------------------------------
-- 6. Catatan migrasi database lama
--    Kolom suggested_category dan recommendation_accepted sudah
--    ditambahkan oleh alter table ... if not exists di bagian 2, jadi
--    cukup jalankan ulang seluruh file ini di SQL Editor.
--
--    service_type sengaja tidak dipaksa NOT NULL pada tabel lama karena
--    baris lama mungkin belum punya kategori. Untuk data baru, kategori
--    wajib diisi dan ditegakkan oleh policy insert di bagian 3.
--
--    Labeling manual sudah dihapus: kategori dari form dipakai sebagai
--    kelas target. Kalau database lama masih punya label manual dan
--    datanya ingin dipakai, salin dulu label ke service_type, lalu
--    (opsional) hapus kolomnya.
-- ---------------------------------------------------------------------
-- update public.complaints
-- set service_type = label
-- where service_type is null and label is not null;
--
-- Nilai kategori versi lama bisa dipetakan ke kategori baru:
-- update public.complaints
-- set service_type = 'Pelayanan'
-- where service_type in ('Pelayanan Kecamatan', 'Surat/Keterangan');
-- update public.complaints
-- set service_type = 'Informasi'
-- where service_type = 'Informasi Pelayanan';
--
-- alter table public.complaints drop column if exists label;
-- alter table public.complaints drop column if exists labeled_by;
-- alter table public.complaints drop column if exists labeled_at;
-- drop index if exists public.complaints_label_idx;

-- Terapkan perubahan skema ke cache PostgREST (Supabase Data API).
notify pgrst, 'reload schema';
