PRD — Website Pengumpulan Data Pengaduan Masyarakat
Nama sementara:
SIPADU Panakkukang — Sistem Pengumpulan Data Pengaduan Masyarakat
Judul penelitian:
IMPLEMENTASI ALGORITMA LINEAR SVM UNTUK KLASIFIKASI JENIS PENGADUAN MASYARAKAT DI KANTOR KECAMATAN PANAKKUKANG
Catatan: Website ini diposisikan sebagai tools/instrumen penelitian, bukan sebagai pengganti kanal pengaduan resmi Kecamatan Panakkukang.

1. Latar Belakang
Berdasarkan kondisi awal di lokasi penelitian, pengaduan masyarakat mengenai pelayanan selama ini disampaikan melalui komunikasi seperti telepon dan WhatsApp sehingga belum tersedia dataset pengaduan yang terstruktur untuk kebutuhan penelitian.
Oleh karena itu, dibuat sebuah website sederhana yang digunakan sebagai media untuk mengumpulkan data pengaduan masyarakat secara terstruktur.
Data yang terkumpul kemudian digunakan sebagai dataset penelitian untuk menerapkan algoritma Linear Support Vector Machine (SVM) dalam mengklasifikasikan pengaduan berdasarkan jenisnya.
2. Tujuan Website
Website memiliki tujuan:
1. Mengumpulkan data pengaduan masyarakat secara terstruktur.
2. Menyimpan data pengaduan ke dalam database.
3. Membantu peneliti mengelola dataset pengaduan.
4. Memberikan label/kategori pada data pengaduan untuk kebutuhan dataset.
5. Menjadi sumber data untuk penerapan algoritma Linear SVM.
6. Menampilkan hasil klasifikasi pengaduan setelah model Linear SVM diterapkan.
3. Target Pengguna
Website memiliki 2 jenis pengguna.
A. Masyarakat
Masyarakat hanya perlu:
- membuka website;
- membaca informasi penelitian;
- mengisi formulir;
- mengirimkan pengaduan/pengalaman pelayanan.
Tidak perlu membuat akun.
B. Admin/Peneliti
Admin/peneliti dapat:
- melihat data pengaduan;
- memvalidasi data;
- memberikan label jenis pengaduan;
- mengelola dataset;
- menjalankan proses klasifikasi;
- melihat hasil klasifikasi dan evaluasi model.
4. Alur Utama Website
Masyarakat
     ↓
Membuka Website
     ↓
Membaca Informasi Penelitian
     ↓
Mengisi Form Pengaduan
     ↓
Submit
     ↓
Database
     ↓
Admin/Peneliti
     ↓
Validasi Data
     ↓
Pemberian Label
     ↓
Dataset
     ↓
Preprocessing
     ↓
TF-IDF
     ↓
Linear SVM
     ↓
Klasifikasi Jenis Pengaduan
     ↓
Hasil & Evaluasi

5. Struktur Halaman
Website cukup memiliki 5 halaman utama.
5.1 Landing Page
Halaman pertama yang dilihat masyarakat.
Isi:
Logo/Nama Website
SIPADU Panakkukang

Headline
Sampaikan Pengalaman dan Keluhan Anda

Deskripsi
Formulir ini digunakan sebagai instrumen penelitian untuk mengumpulkan data pengaduan masyarakat terkait pengalaman pelayanan di Kantor Kecamatan Panakkukang.

Informasi penting
Data yang diberikan digunakan untuk keperluan penelitian dan akan diproses secara anonim/terbatas sesuai kebutuhan penelitian.

Tombol
[ Sampaikan Pengaduan ]
6. Halaman Form Pengaduan
Ini merupakan bagian terpenting website.
Saya sarankan jangan terlalu banyak pertanyaan agar masyarakat mau mengisi.
Form:
Identitas Responden
Nama/Inisial
[_____________________]

Sebaiknya opsional jika identitas tidak diperlukan untuk analisis.
Jenis layanan yang digunakan
[ Pilih jenis layanan ▼ ]

Contoh pilihan:
- Administrasi Kependudukan
- Pelayanan Kecamatan
- Surat/Keterangan
- Informasi Pelayanan
- Lainnya
Catatan: daftar ini masih perlu divalidasi berdasarkan kondisi nyata di Kecamatan Panakkukang.
Isi Pengaduan/Pengalaman
┌──────────────────────────────────────┐
│ Ceritakan pengalaman, keluhan,       │
│ atau masalah yang Anda alami...      │
│                                      │
│                                      │
└──────────────────────────────────────┘

Contoh placeholder:
“Contoh: Saya sudah mengurus KTP, tetapi prosesnya cukup lama...”

Ini merupakan field paling penting untuk Linear SVM.
Karena nantinya:
Isi Pengaduan → Data Teks → TF-IDF → Linear SVM

Tanggal Pengalaman Pelayanan
[ DD / MM / YYYY ]

Persetujuan
☐
Saya bersedia memberikan data ini untuk digunakan sebagai data penelitian.

Kemudian:
[ KIRIM PENGADUAN ]
7. Setelah Masyarakat Mengirim
Jangan langsung menampilkan:
“Kategori pengaduan Anda adalah ...”

Karena pada tahap pengumpulan data, data tersebut belum tentu sudah diklasifikasikan oleh model.
Tampilkan:
Terima Kasih
Data pengalaman/pengaduan Anda telah berhasil dikirim dan akan digunakan sebagai data penelitian.

[ Kembali ke Beranda ]
8. Dashboard Admin/Peneliti
Admin login melalui:
/login

Setelah login:
Dashboard
├── Data Pengaduan
├── Labeling Data
├── Dataset
├── Klasifikasi
└── Evaluasi Model

9. Halaman Data Pengaduan
Admin dapat melihat:
No	Tanggal	Layanan	Pengaduan	Status Label
1	29/09/26	KTP	KTP belum selesai...	Belum
2	29/09/26	KK	Proses terlalu lama...	Sudah
3	30/09/26	KTP	Informasi kurang jelas...	Belum


Fitur:
- Search
- Filter tanggal
- Filter layanan
- Lihat detail
- Edit
- Hapus (dengan konfirmasi)
10. Halaman Labeling
Ini penting untuk penelitianmu.
Admin memilih pengaduan:
“Saya sudah mengurus KTP tetapi prosesnya sangat lama.”

Kemudian memilih:
Jenis Pengaduan:

○ Administrasi Kependudukan
○ Pelayanan
○ Informasi
○ Waktu Pelayanan
○ Lainnya

Lalu:
[ SIMPAN LABEL ]
Kenapa perlu labeling?
Karena Linear SVM membutuhkan data yang sudah memiliki kelas/label untuk proses supervised learning.
Jadi:
Teks Pengaduan
       +
Label
       ↓
Dataset Training

Kategori di atas hanya contoh rancangan awal. Jangan langsung digunakan sebagai kategori final sebelum kamu memperoleh hasil observasi/wawancara dari pihak Kecamatan Panakkukang.
11. Halaman Dataset
Menampilkan data yang sudah siap digunakan untuk penelitian.
Contoh:
ID	Teks Pengaduan	Label
001	KTP belum selesai	Administrasi Kependudukan
002	Pelayanan sangat lama	Waktu Pelayanan
003	Tidak mendapat informasi	Informasi


Fitur:
- Filter label
- Search
- Export CSV
- Jumlah data setiap kategori
12. Halaman Klasifikasi
Halaman untuk menguji model Linear SVM.
Contoh:
Masukkan pengaduan
┌────────────────────────────────────┐
│ Saya sudah mengurus KK tetapi      │
│ prosesnya sangat lama.             │
└────────────────────────────────────┘

[ KLASIFIKASIKAN ]

Sistem melakukan:
Input
 ↓
Text Preprocessing
 ↓
TF-IDF
 ↓
Linear SVM
 ↓
Prediction

Hasil:
Jenis Pengaduan
🟦 Waktu Pelayanan

13. Halaman Evaluasi Model
Ini penting untuk skripsimu karena dosen kemungkinan akan menanyakan:
“Bagaimana kamu membuktikan Linear SVM bekerja?”

Website dapat menampilkan hasil evaluasi.
Contohnya:
Confusion Matrix
                 Prediksi
              A     B     C
Aktual A     40     3     2
       B      4    35     1
       C      2     3    40

Kemudian:
- Accuracy
- Precision
- Recall
- F1-Score
Misalnya:
Accuracy: 85%

Angka tersebut hanya contoh tampilan, bukan hasil penelitianmu.
14. Database
Untuk versi sederhana, struktur database bisa seperti:
complaints
Field	Keterangan
id	ID pengaduan
respondent_name	Nama/inisial
service_type	Jenis layanan
complaint_text	Isi pengaduan
submitted_at	Waktu pengiriman
consent	Persetujuan
label	Label pengaduan
status	Status data


admin
Field	Keterangan
id	ID
email	Email
password	Password


15. Teknologi yang Disarankan
Karena website ini sederhana dan fokus untuk penelitian, jangan membuat stack terlalu berat.
Saya menyarankan:
Frontend
React + Vite
Backend/Database
Supabase
- PostgreSQL
- Authentication
- Database
- Storage jika diperlukan
Machine Learning
Python
Library:
- pandas
- scikit-learn
- Sastrawi (jika diperlukan untuk preprocessing Bahasa Indonesia)
- joblib
Algoritma
Linear Support Vector Machine
Contoh pipeline:
Dataset
   ↓
Cleaning
   ↓
Case Folding
   ↓
Tokenization
   ↓
Stopword Removal
   ↓
Stemming
   ↓
TF-IDF
   ↓
Linear SVM
   ↓
Classification

Namun tahapan preprocessing final sebaiknya disesuaikan dengan karakteristik dataset yang benar-benar kamu kumpulkan.
16. Fitur yang TIDAK perlu dibuat
Karena ini website penelitian sederhana, jangan terlalu banyak fitur.
Tidak perlu:
❌ Chat dengan petugas
❌ Notifikasi WhatsApp
❌ Sistem antrean
❌ Tracking pengaduan resmi
❌ Multi-level organisasi kecamatan
❌ Manajemen pegawai
❌ Integrasi Lontara+
❌ Maps
❌ Aplikasi Android
Fokus:
Kumpulkan data → Kelola data → Label → Linear SVM → Evaluasi

17. Peran Website dalam Skripsi
Ini bagian yang harus kamu pahami karena kemungkinan besar akan ditanyakan dosen.
Website bukan inti algoritmanya.
Website berfungsi sebagai:
Tools untuk memperoleh dataset pengaduan masyarakat secara terstruktur.

Sedangkan inti penelitian adalah:
Penerapan Linear SVM untuk mengklasifikasikan jenis pengaduan berdasarkan data teks yang dikumpulkan.

Jadi penelitianmu memiliki dua komponen:
Komponen 1 — Tools
Website pengumpulan data
Komponen 2 — Penelitian
Linear SVM untuk klasifikasi
18. Gambaran keseluruhan sistem
                 ┌─────────────────────┐
                 │     MASYARAKAT      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │  WEBSITE PENGADUAN │
                 │     PENELITIAN      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │      DATABASE       │
                 │   Data Pengaduan    │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │  VALIDASI & LABEL   │
                 │      DATASET        │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │   PREPROCESSING     │
                 │       + TF-IDF      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │     LINEAR SVM      │
                 └──────────┬──────────┘
                            │
                            ▼
                 ┌─────────────────────┐
                 │ JENIS PENGADUAN     │
                 │    / KLASIFIKASI    │
                 └─────────────────────┘

Yang paling penting sebelum coding
Ada 3 hal yang jangan kita tentukan sendiri dulu:
1. Kategori/kelas pengaduan apa saja.
2. Target jumlah dataset yang realistis.
3. Siapa yang memberikan label terhadap data.
Ketiganya sebaiknya kamu validasi dengan dosen pembimbing dan pihak Kecamatan Panakkukang.