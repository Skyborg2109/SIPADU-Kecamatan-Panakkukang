# ERD skema SIPADU Panakkukang (versi perubahan)

Diagram relasi tabel setelah alur labeling manual dihapus dan kategori final responden
menjadi label dataset. Sumber kebenaran tetap `supabase/schema.sql`; gambar ini hanya
representasi visual dari file tersebut.

![ERD SIPADU Panakkukang](erd-skema-sipadu.svg)

- `erd-skema-sipadu.svg` — versi vektor, tajam untuk dicetak/di-zoom.
- `erd-skema-sipadu.png` — 2560 × 1800 px (render 2×), siap ditempel ke Word/Google Docs.

## Ringkasan perubahan

| Kolom | Status | Peran |
| --- | --- | --- |
| `service_type` | dipakai | Kategori final yang dipilih/dikonfirmasi responden; kelas target Linear SVM |
| `suggested_category` | **baru** | Rekomendasi Rule-Based saat submit; hanya saran, bukan label |
| `recommendation_accepted` | **baru** | `true` bila kategori final = saran, `false` bila diganti, `null` bila tidak ada saran |
| `label` | **dihapus** | Label manual lama. Nilainya harus disalin ke `service_type` sebelum kolom di-drop |
| `labeled_by` | **dihapus** | Jejak admin yang melabeli manual |
| `labeled_at` | **dihapus** | Waktu labeling manual |

Catatan penting untuk penulisan skripsi:

- Kolom `label` di **CSV hasil ekspor Dataset** bukan kolom database. Itu alias dari
  `service_type` (`toDatasetRows` di `src/lib/dataset.js`), dipakai agar `train_svm.py`
  dan skrip pengolahan lain punya nama target yang lazim.
- `complaints` tidak punya foreign key ke `admins`. Otorisasi admin murni lewat RLS:
  email pada JWT dicocokkan dengan `public.admins.email`. Panah putus-putus pada gambar
  menandai relasi logis, bukan constraint database.
- `service_type` hanya `not null` pada database baru. Tabel lama sengaja dibiarkan
  nullable; kewajiban kategori ditegakkan oleh policy insert (`consent = true` dan
  `service_type` tidak kosong) serta validasi form publik.

## Alur kategori → label

```
form publik (service_type wajib)
        → status divalidasi oleh admin
        → gerbang dataset: consent = true, teks tidak kosong, kategori dikenali
        → ekspor CSV dengan header label
        → TF-IDF + Linear SVM (python/train_svm.py)
```

## Versi Mermaid

Kalau perlu mengubah diagram, sunting blok berikut (render di GitHub, GitLab, atau
[Mermaid Live Editor](https://mermaid.live)), lalu perbarui SVG/PNG-nya.

```mermaid
erDiagram
    AUTH_USERS ||--o| ADMINS : "email via JWT (bukan FK)"
    ADMINS ||--o{ COMPLAINTS : "validasi status (bukan FK)"

    COMPLAINTS {
        uuid id PK
        text respondent_name "opsional"
        text service_type "kategori final responden = label SVM"
        text suggested_category "saran Rule-Based, bukan label"
        boolean recommendation_accepted "true / false / null"
        text complaint_text "fitur TF-IDF"
        date experience_date
        boolean consent "wajib true"
        text status "baru / divalidasi / ditolak"
        timestamptz submitted_at
        timestamptz updated_at
    }

    ADMINS {
        uuid id PK
        text email UK "dicocokkan dengan email JWT"
        text full_name
        timestamptz created_at
    }

    AUTH_USERS {
        uuid id PK
        text email UK "dikelola Supabase Auth"
    }
```
