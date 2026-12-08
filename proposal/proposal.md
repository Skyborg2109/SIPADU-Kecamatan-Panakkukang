<!--
PROPOSAL SKRIPSI — DRAF
Mengikuti Panduan Penulisan Proposal dan Skripsi Infokom (S1) Universitas Dipa Makassar
(Kode dokumen DM-DP-04-01a, Revisi 1, November 2025).

Identitas:
- Nama          : Willhelmus Juaness Patudang
- NIM           : 232021
- Program Studi : Teknik Informatika
- Pembimbing I  : Dr. Abdul Rauf, S.H., M.H.
- Pembimbing II : Ahyuna, S.Kom., M.I.Kom.
- Judul         : Implementasi Algoritma Linear SVM untuk Klasifikasi Jenis
                  Pengaduan Masyarakat di Kantor Kecamatan Panakkukang

Format wajib (panduan Bab V):
- Times New Roman 12 pt, spasi 2, rata kiri-kanan (justify)
- Margin: kiri 4 cm, atas 4 cm, kanan 3 cm, bawah 3 cm (Gambar 5.1)
- Bagian awal bernomor Romawi, bagian utama dan lampiran bernomor Arab (lampiran
  mengikuti contoh panduan: nomor tetap muncul di kanan atas)

Status: dokumen final ada di `proposal/Proposal-Skripsi-Willhelmus-Patudang Final.docx`
dan `proposal/Proposal-Skripsi-Willhelmus-Patudang Final.pdf` (54 halaman PDF). Dibangun
langsung di atas template Word resmi (`Template PROPOSAL_Infokom_Undipa_2025.docx`);
watermark dan halaman contoh template sudah dibuang.
Bagian awal i–ix: sampul (i), pengesahan (ii), Kata Pengantar (iii–iv), Daftar Isi
(v–vi), Daftar Tabel (vii), Daftar Gambar (viii), dan Daftar Lampiran (ix). Halaman
Daftar Singkatan dan Daftar Simbol sudah dihapus. Daftar Isi mencantumkan seluruh
halaman pendahuluan (i–ix), BAB I–III, Daftar Pustaka (40), dan Lampiran-Lampiran (42).
Bagian utama halaman Arab 1–39: BAB I halaman 1–8, BAB II halaman 9–26,
BAB III halaman 27–39; Daftar Pustaka halaman 40–41, dan Lampiran halaman 42–45
(4 diagram: use case, alur penelitian, arsitektur sistem, dan ERD).
Halaman persetujuan masih memuat titik-titik tanggal seminar dan NIDN — diisi
setelah informasi resmi tersedia (jangan mengarang data).
BAB II memuat Gambar 2.1, Tabel 2.1, 12 persamaan native Word yang seluruhnya
diformat tebal (bold), dan 22 entri Daftar Pustaka; simbol pada persamaan dijelaskan
pada keterangan di bawah masing-masing persamaan. BAB III memuat Tabel 3.1
Definisi Operasional Kategori Jenis Pengaduan dan Tabel 3.2 Jadwal Penelitian.
Revisi 28 Oktober 2026: 2.1 Kerangka Pikir diringkas menjadi paragraf pembuka
singkat + Gambar 2.1 empat tahap (Deskripsi, Masalah, Seleksi, Harapan) + penjelasan
singkat tidak tebal; teks Tabel 2.1, Tabel 3.1, dan Tabel 3.2 diseragamkan 12 pt dan
Tabel 3.1 diberi garis; seluruh daftar dan catatan di bawah tabel memakai spasi 2,0;
penjelasan di bawah Tabel 2.1 dan Tabel 3.2 diringkas, tidak tebal, dan memakai spasi
2,0; seluruh bagian (sampul sampai lampiran) memakai margin kiri 4 cm, atas 4 cm,
kanan 3 cm, dan bawah 3 cm; halaman persetujuan ditata ulang agar tetap satu halaman
pada lebar teks 14 cm; setiap halaman isi BAB I–III memuat minimal satu paragraf bersitasi (halaman lampiran
dikecualikan karena berupa diagram); angka halaman Daftar Isi/Tabel/Gambar/Lampiran
diperbarui dan baris Daftar Singkatan/Simbol dihapus dari Daftar Isi.
Revisi isi terakhir: prosedur pemeriksaan konsistensi label, penjelasan pembagian
stratified 80:20 dan stratified 5-fold cross-validation pada data latih 80% untuk
memilih C (0,1; 1,0; 10,0), serta penggantian tautan DOI Handayani & Pribadi (2015)
yang tidak lagi resolve dengan URL jurnal.
Revisi sitasi putaran pembimbing (24 Oktober 2026): entri baru Badan Pusat Statistik
Kota Makassar (2024) untuk luas wilayah 17,05 km² (dikutip di 1.1 dan 3.1); rujukan
PP Nomor 96 Tahun 2012 dan Perpres Nomor 76 Tahun 2013 pada 2.2.1; sitasi Adriani
et al. (2007) dipindah ke frasa confix-stripping pada 2.2.4; URL resmi (JMLR/BPK)
pada entri Fan et al. (2008), Pedregosa et al. (2011), dan UU Nomor 25 Tahun 2009;
italik judul jurnal entri Handayani & Pribadi (2015) diperbaiki. Daftar Pustaka
menjadi 22 entri dan halaman 2.2.8 pada Daftar Isi dikoreksi menjadi 22. Tautan DOI
10.15294/jte.v7i1.8585 untuk Handayani & Pribadi (2015) tidak dipakai karena tidak
terdaftar pada doi.org/Crossref (404); URL jurnal dipertahankan. Berkas PDF lama
(`Proposal-Skripsi-Willhelmus-Patudang.pdf`) sudah usang.
Audit sitasi (24 Oktober 2026): seluruh 22 entri Daftar Pustaka dikutip dalam
naskah dan tidak ada sitasi tanpa entri; format mengikuti APA 7th edition (tersusun
abjad, hanging indent 1 cm, judul jurnal/buku miring, DOI/URL); Tabel 2.1 memakai
"et al." untuk karya tiga penulis atau lebih.
Format: Times New Roman 12 pt, spasi 2, justify; nomor halaman Romawi tengah bawah
pada bagian awal; nomor Arab tengah bawah pada halaman pertama bab dan kanan atas
pada halaman berikutnya.
Berkas antara: `_revisi.docx` (revisi isi), `_format.docx` (penyeragaman format),
`_prep.docx` (bersih-bersih bagian awal), `_sections.docx` (section per bab),
`_final.docx` (isi + daftar bagian awal). Salinan dokumen sebelum revisi disimpan
sebagai `_backup_original.docx`/`.pdf`, sedangkan salinan sebelum penambahan
lampiran disimpan sebagai `_backup_sebelum_lampiran.docx`.
Berikutnya: kirim ke pembimbing; setelah data terkumpul, jalankan
`python/train_svm.py` yang sudah mengikuti alur evaluasi pada 3.6.
-->

# HALAMAN SAMPUL DEPAN

<!-- Versi teks. Logo Universitas Dipa Makassar 5 × 5 cm di tengah (di docx sudah terpasang). -->

**IMPLEMENTASI ALGORITMA LINEAR SVM UNTUK**
**KLASIFIKASI JENIS PENGADUAN MASYARAKAT DI KANTOR KECAMATAN PANAKKUKANG**

PROPOSAL SKRIPSI

[Logo Universitas Dipa Makassar 5 × 5 cm]

Oleh:

**Willhelmus Juaness Patudang    [NIM]**

PROGRAM STUDI TEKNIK INFORMATIKA

UNIVERSITAS DIPA MAKASSAR

**2026**

---

# HALAMAN PENGESAHAN

**PERSETUJUAN SEMINAR PROPOSAL**

**IMPLEMENTASI ALGORITMA LINEAR SVM UNTUK KLASIFIKASI JENIS PENGADUAN MASYARAKAT DI KANTOR KECAMATAN PANAKKUKANG**

**Willhelmus Juaness Patudang    [NIM]**

Telah disetujui untuk diseminarkan pada :

Hari / Tanggal : .........................................

Pembimbing I,                             Pembimbing II,



Dr. Abdul Rauf, S.H., M.H.                Ahyuna, S.Kom., M.I.Kom.
NIDN: ........................            NIDN: ........................

Mengetahui,
Ketua Program Studi Teknik Informatika
Universitas Dipa Makassar



Ir. Irsal, M.T.
NIDK: 9990216745

---

# KATA PENGANTAR

Puji dan syukur penulis panjatkan kepada Tuhan Yang Maha Esa karena atas berkat dan
rahmat-Nya penulis dapat menyelesaikan proposal skripsi yang berjudul “Implementasi
Algoritma Linear SVM untuk Klasifikasi Jenis Pengaduan Masyarakat di Kantor Kecamatan
Panakkukang”. Penulis menyadari bahwa penyusunan proposal ini tidak terlepas dari bantuan
berbagai pihak sehingga pada kesempatan ini penulis menyampaikan terima kasih yang
sebesar-besarnya kepada:

1. Rektor Universitas Dipa Makassar atas kebijakan dan fasilitas yang diberikan.
2. Ketua Program Studi Teknik Informatika beserta dosen dan staf atas bimbingan serta
   pelayanan akademik.
3. Dr. Abdul Rauf, S.H., M.H., selaku Pembimbing I, atas arahan dan bimbingan selama
   penyusunan proposal ini.
4. Ahyuna, S.Kom., M.I.Kom., selaku Pembimbing II, atas arahan dan bimbingan selama
   penyusunan proposal ini.
5. Kantor Kecamatan Panakkukang atas kesediaannya sebagai lokasi penelitian.
6. Orang tua dan keluarga penulis atas doa, dukungan, dan semangat yang tidak pernah putus.
7. Rekan-rekan mahasiswa Program Studi Teknik Informatika serta semua pihak yang tidak
   dapat disebutkan satu per satu atas bantuan dan dukungan yang diberikan.

Penulis menyadari bahwa proposal ini masih jauh dari sempurna sehingga kritik dan saran
yang membangun sangat penulis harapkan.

Makassar, Oktober 2026

Penulis

---

# BAB I — PENDAHULUAN

## 1.1 Latar Belakang

Pelayanan publik merupakan salah satu bentuk tanggung jawab negara dalam memenuhi kebutuhan
dasar masyarakat. Undang-Undang Nomor 25 Tahun 2009 tentang Pelayanan Publik menempatkan
pengelolaan pengaduan sebagai bagian penting dalam penyelenggaraan pelayanan publik, karena
pengaduan masyarakat merupakan sarana untuk menyampaikan ketidakpuasan sekaligus sumber
informasi bagi instansi untuk memperbaiki kualitas layanan yang diberikan. Oleh karena itu,
pengaduan yang masuk perlu dikelola dengan baik, mulai dari pencatatan, pengelompokan, sampai
pemanfaatannya sebagai bahan evaluasi.

Kecamatan Panakkukang merupakan salah satu kecamatan di Kota Makassar, Sulawesi Selatan, yang
terdiri atas 11 kelurahan dengan luas wilayah sekitar 17,05 km² (Badan Pusat Statistik Kota
Makassar, 2024). Sebagai wilayah yang menjadi pusat berbagai aktivitas perkantoran dan
perdagangan, kebutuhan masyarakat terhadap pelayanan publik di Kecamatan Panakkukang terus
meningkat. Kantor Kecamatan Panakkukang sebagai
penyelenggara pelayanan publik tingkat kecamatan berperan langsung dalam melayani kebutuhan
masyarakat, termasuk menampung pengaduan atas layanan yang diterima.

<!-- Lengkapi bila perlu: data jumlah penduduk terbaru dari BPS Kota Makassar.
     Catatan: entri BPS Kota Makassar (2024) memuat 11 kelurahan dan 17,05 km²;
     edisi 2025 (Kecamatan Panakkukang Dalam Angka 2025) memuat 14,88 km² dari tabel
     Dinas Tata Ruang — angka 17,05 km² dipertahankan; konfirmasi pembimbing bila perlu. -->

Berdasarkan observasi awal penulis di Kantor Kecamatan Panakkukang, pengaduan masyarakat
mengenai pelayanan selama ini disampaikan melalui komunikasi informal, seperti telepon dan
aplikasi pesan instan WhatsApp. Pengaduan yang diterima ditindaklanjuti secara langsung,
tetapi belum dicatat dalam format yang terstruktur dan belum dikelompokkan berdasarkan jenis
pengaduannya. Akibatnya, riwayat pengaduan hanya tersimpan sebagai percakapan yang tersebar
dan sulit dimanfaatkan kembali sebagai bahan analisis.

Kondisi tersebut menimbulkan beberapa permasalahan. Pertama, pengaduan yang masuk tidak
membentuk *dataset* yang terstruktur sehingga pihak kecamatan sulit melihat jenis pengaduan
yang paling sering muncul, misalnya terkait administrasi kependudukan, kejelasan informasi,
maupun ketepatan waktu pelayanan. Kedua, pengelompokan pengaduan masih dilakukan secara manual
sehingga membutuhkan waktu dan berpotensi menghasilkan kategori yang tidak konsisten. Ketiga,
tanpa pengelompokan yang konsisten, upaya perbaikan layanan menjadi kurang terarah karena
tidak didukung oleh data yang memadai.

Perkembangan teknologi di bidang *machine learning* memberi peluang untuk melakukan
pengelompokan teks secara otomatis. Klasifikasi teks memungkinkan sekumpulan teks
dikelompokkan ke dalam kategori yang telah ditentukan (Manning et al., 2008). Salah satu
algoritma yang banyak digunakan untuk klasifikasi teks adalah Support Vector Machine (SVM)
dengan kernel linear. SVM diperkenalkan oleh Cortes dan Vapnik (1995) dan terbukti efektif
untuk klasifikasi teks karena mampu bekerja pada data berdimensi tinggi dan relatif efisien
meskipun jumlah data latihnya terbatas (Joachims, 1998). Dalam penerapannya pada teks,
dokumen direpresentasikan menjadi vektor fitur numerik, misalnya dengan pembobotan *Term
Frequency-Inverse Document Frequency* (TF-IDF), sebelum diklasifikasikan.

Berdasarkan uraian tersebut, penulis mengangkat penelitian dengan judul “Implementasi
Algoritma Linear SVM untuk Klasifikasi Jenis Pengaduan Masyarakat di Kantor Kecamatan
Panakkukang”. Penelitian ini mengembangkan sistem pengumpulan data pengaduan masyarakat
berbasis web yang berfungsi sebagai instrumen penelitian untuk memperoleh *dataset* pengaduan
yang terstruktur. Data yang terkumpul dilengkapi label jenis pengaduan oleh peneliti, kemudian
dimanfaatkan untuk melatih dan mengevaluasi model Linear SVM. Evaluasi dilakukan dengan
*confusion matrix* dan metrik accuracy, precision, recall, serta F1-score melalui
*cross-validation*. Dengan demikian, penelitian ini berada pada lingkup pemanfaatan *machine
learning* untuk mendukung evaluasi dan peningkatan kualitas pelayanan publik pada instansi
pemerintahan.

## 1.2 Pokok Permasalahan

Pokok permasalahan dalam penelitian ini adalah belum tersedianya data pengaduan masyarakat yang
terstruktur dan terkategori di Kantor Kecamatan Panakkukang. Pengaduan yang selama ini masuk
melalui telepon dan WhatsApp hanya tersimpan sebagai riwayat komunikasi sehingga tidak dapat
langsung dianalisis untuk melihat jenis pengaduan yang dominan, sedangkan pengelompokan jenis
pengaduan secara manual membutuhkan waktu dan sulit dilakukan secara konsisten.

Oleh karena itu, penelitian ini difokuskan pada dua hal, yaitu perancangan dan pembangunan
sistem pengumpulan data pengaduan masyarakat berbasis web yang menghasilkan *dataset* yang
terstruktur, serta penerapan algoritma Linear SVM untuk mengklasifikasikan jenis pengaduan
berdasarkan teks pengaduan yang dikumpulkan, sehingga dapat diketahui seberapa baik algoritma
tersebut bekerja pada data pengaduan yang nyata.

## 1.3 Tujuan Penelitian

Berdasarkan pokok permasalahan di atas, tujuan yang ingin dicapai dalam penelitian ini
adalah:

1. Membangun sistem pengumpulan data pengaduan masyarakat berbasis web yang menghasilkan
   *dataset* pengaduan yang terstruktur di Kantor Kecamatan Panakkukang.
2. Menerapkan algoritma Linear SVM dengan pembobotan TF-IDF untuk mengklasifikasikan jenis
   pengaduan masyarakat.
3. Mengukur performa algoritma Linear SVM dalam mengklasifikasikan jenis pengaduan menggunakan
   *confusion matrix* serta metrik accuracy, precision, recall, dan F1-score.
4. Mengetahui jenis pengaduan yang paling banyak muncul pada data pengaduan masyarakat yang
   terkumpul sebagai bahan masukan bagi peningkatan kualitas pelayanan.

## 1.4 Pertanyaan Penelitian

Berdasarkan uraian pada pokok permasalahan, pertanyaan penelitian ini disusun sebagai
berikut:

1. Bagaimana merancang dan membangun sistem pengumpulan data pengaduan masyarakat berbasis web
   di Kantor Kecamatan Panakkukang?
2. Bagaimana penerapan algoritma Linear SVM dengan pembobotan TF-IDF dalam mengklasifikasikan
   jenis pengaduan masyarakat?
3. Seberapa baik performa algoritma Linear SVM dalam mengklasifikasikan jenis pengaduan
   ditinjau dari nilai accuracy, precision, recall, dan F1-score?
4. Jenis pengaduan apa yang paling banyak muncul pada data pengaduan masyarakat yang terkumpul?

Adapun hubungan antara pokok permasalahan, tujuan, dan pertanyaan penelitian dapat dilihat
pada tabel di bawah ini:

**Tabel 1.1 Hubungan Pokok Permasalahan, Tujuan dan Pertanyaan Penelitian**

| Masalah | Tujuan | Pertanyaan Penelitian |
| --- | --- | --- |
| Pengaduan masyarakat belum tercatat dalam format yang terstruktur dan belum dikelompokkan berdasarkan jenis pengaduan. | Membangun sistem pengumpulan data pengaduan masyarakat berbasis web yang menghasilkan dataset pengaduan yang terstruktur. | Bagaimana merancang dan membangun sistem pengumpulan data pengaduan masyarakat berbasis web di Kantor Kecamatan Panakkukang? |
| Pengelompokan jenis pengaduan masih dilakukan secara manual sehingga membutuhkan waktu dan sulit dilakukan secara konsisten. | Menerapkan algoritma Linear SVM dengan pembobotan TF-IDF untuk mengklasifikasikan jenis pengaduan masyarakat. | Bagaimana penerapan algoritma Linear SVM dengan pembobotan TF-IDF dalam mengklasifikasikan jenis pengaduan masyarakat? |
| Belum diketahui seberapa baik performa algoritma Linear SVM pada data pengaduan masyarakat yang nyata. | Mengukur performa algoritma Linear SVM dalam mengklasifikasikan jenis pengaduan. | Seberapa baik performa algoritma Linear SVM dalam mengklasifikasikan jenis pengaduan ditinjau dari nilai accuracy, precision, recall, dan F1-score? |
| Jenis pengaduan yang paling banyak muncul belum diketahui sebagai dasar perbaikan layanan. | Mengetahui jenis pengaduan yang paling banyak muncul pada data pengaduan yang terkumpul. | Jenis pengaduan apa yang paling banyak muncul pada data pengaduan masyarakat yang terkumpul? |

## 1.5 Batasan Penelitian

Dalam penelitian ini ditetapkan beberapa batasan untuk memastikan validitas data dan
relevansi temuan. Berikut adalah uraian mengenai batasan-batasan tersebut:

1. *Batasan Objek dan Lokasi* — Penelitian dilaksanakan pada lingkup pelayanan Kantor
   Kecamatan Panakkukang, Kota Makassar.
2. *Batasan Data* — Data yang dianalisis adalah pengaduan masyarakat yang dikirim melalui
   sistem pengumpulan data yang dibangun penulis selama periode penelitian dan telah
   mendapat persetujuan responden; pengaduan yang masuk melalui kanal lain tidak dianalisis.
   Teks pengaduan yang diklasifikasikan berbahasa Indonesia dan hanya kolom isi pengaduan
   yang digunakan sebagai fitur klasifikasi; atribut lain, seperti jenis layanan dan tanggal
   pengalaman, hanya berfungsi sebagai metadata.
3. *Batasan Kategori Jenis Pengaduan* — Kategori jenis pengaduan yang digunakan sebagai
   kelas klasifikasi dibatasi pada kategori yang tersedia pada sistem, yaitu Administrasi
   Kependudukan, Pelayanan, Informasi, Waktu Pelayanan, dan Lainnya.
4. *Batasan Algoritma dan Pengujian* — Algoritma klasifikasi dibatasi pada Linear SVM
   dengan pembobotan TF-IDF, tanpa membandingkan algoritma lain; evaluasi model dilakukan
   dengan *cross-validation* menggunakan metrik accuracy, precision, recall, F1-score,
   serta *confusion matrix*.
5. *Batasan Lingkup Sistem* — Sistem yang dibangun merupakan instrumen pengumpulan data
   penelitian dan bukan kanal pengaduan resmi Kantor Kecamatan Panakkukang; penelitian ini
   tidak menangani proses tindak lanjut pengaduan.

## 1.6 Sistematika Penulisan

Sistematika penulisan proposal skripsi ini dirancang untuk memudahkan pembaca dalam memahami
dan mengikuti alur argumentasi serta temuan penelitian. Berikut adalah uraian mengenai setiap
bagian yang ada dalam proposal skripsi ini:

**BAB I PENDAHULUAN** — Bab ini berisi uraian singkat tentang latar belakang permasalahan,
pokok permasalahan, tujuan penelitian, pertanyaan penelitian, batasan penelitian, serta
sistematika penulisan.

**BAB II TINJAUAN PUSTAKA** — Bab ini berisi kerangka pikir dari penelitian, teori-teori yang
mendukung, konsep-konsep yang terkait, dan hasil penelitian sebelumnya yang relevan dengan
topik klasifikasi teks dan algoritma Linear SVM.

**BAB III METODE PENELITIAN** — Bab ini berisi tinjauan mengenai waktu dan tempat penelitian,
jenis penelitian, sumber data, metode pengumpulan data, bahan dan alat penelitian, metode
pengujian, prosedur penelitian, serta jadwal penelitian.

**DAFTAR PUSTAKA**

**LAMPIRAN-LAMPIRAN**

---

# BAB II — TINJAUAN PUSTAKA

> Naskah lengkap, gambar, tabel, persamaan native Word, dan Daftar Pustaka berada di
> `proposal/Proposal-Skripsi-Willhelmus-Patudang Final.docx`. Ringkasan di bawah ini hanya
> untuk memudahkan penelusuran saat menyunting.

## 2.1 Kerangka Pikir Penelitian

Kerangka pikir disusun dalam empat tahap, yaitu **Deskripsi** (kondisi awal pelayanan dan
pengaduan masyarakat), **Masalah** (pengaduan belum terstruktur dan pengelompokan manual
tidak konsisten), **Seleksi** (sistem SIPADU, praproses teks, TF-IDF, dan Linear SVM), dan
**Harapan** (dataset pengaduan terstruktur serta jenis pengaduan dominan sebagai masukan
peningkatan pelayanan). Alur tersebut disajikan pada **Gambar 2.1 Kerangka Pikir
Penelitian**; pilihan pendekatan klasifikasi teks dengan Linear SVM mengacu pada Joachims
(1998).

## 2.2 Landasan Teori

- **2.2.1 Pelayanan Publik dan Pengaduan Masyarakat** — UU No. 25 Tahun 2009,
  PP No. 96 Tahun 2012, Perpres No. 76 Tahun 2013, pengertian pengaduan, dan
  pentingnya pencatatan yang sistematis.
- **2.2.2 Sistem Informasi Pengumpulan Data Pengaduan Berbasis Web** — sistem
  sebagai instrumen penelitian, formulir daring, persetujuan responden, basis data,
  dan ekspor CSV.
- **2.2.3 Klasifikasi Teks** — supervised learning, klasifikasi multikelas, tahapan
  klasifikasi, serta tantangan teks pengaduan.
- **2.2.4 Praproses Teks Bahasa Indonesia** — case folding, pembersihan teks,
  normalisasi, tokenisasi, stopword removal, dan stemming confix-stripping
  (Nazief–Adriani; Adriani et al., 2007; Sastrawi).
- **2.2.5 Pembobotan TF-IDF** — Persamaan (2.1)–(2.3), normalisasi L2, sublinear TF,
  dan n-gram.
- **2.2.6 Support Vector Machine** — hyperplane, margin, soft margin, parameter C,
  serta strategi one-vs-rest; Persamaan (2.4)–(2.7).
- **2.2.7 Linear SVM untuk Klasifikasi Teks** — kernel linear, hinge loss,
  implementasi scikit-learn/LinearSVC, dan penanganan kelas tidak seimbang;
  Persamaan (2.8).
- **2.2.8 Evaluasi Model Klasifikasi** — confusion matrix, accuracy, precision,
  recall, F1-score, macro/weighted average, dan stratified k-fold cross-validation;
  Persamaan (2.9)–(2.12).

## 2.3 Penelitian Terkait

Enam penelitian dibahas dan dirangkum pada **Tabel 2.1 Penelitian Terkait**:
Handayani & Pribadi (2015), Prasanti et al. (2018), Rozi et al. (2020),
Arifin et al. (2021), Madyatmadja et al. (2023), dan Sunardi et al. (2024).
Celah penelitian yang diisi adalah penggunaan data primer pengaduan masyarakat
tingkat kecamatan yang dikumpulkan melalui sistem web, dilabeli secara konsisten,
direpresentasikan dengan TF-IDF, diklasifikasikan dengan Linear SVM, dan dievaluasi
dengan confusion matrix serta validasi silang.

---

# BAB III — METODE PENELITIAN

> Naskah lengkap, Tabel 3.1–3.2, dan format Word berada di
> `proposal/Proposal-Skripsi-Willhelmus-Patudang Final.docx`. Ringkasan di bawah ini
> hanya untuk memudahkan penelusuran saat menyunting.

## 3.1 Waktu dan Tempat Penelitian

Penelitian dilaksanakan di Kantor Kecamatan Panakkukang, Kota Makassar, Sulawesi
Selatan, selama empat bulan (Oktober 2026–Januari 2027). Tahap penelitian meliputi
penyusunan proposal, analisis kebutuhan dan perancangan, implementasi, pengujian,
pengumpulan data, validasi dan pelabelan, pelatihan serta evaluasi model, dan
penyusunan laporan. Rincian waktu disajikan pada **Tabel 3.2 Jadwal Penelitian**.

## 3.2 Jenis Penelitian

Penelitian ini merupakan penelitian terapan (*applied research*) dengan pendekatan
kuantitatif dan sifat evaluatif. Penelitian memiliki dua komponen: pengembangan
sistem pengumpulan data pengaduan berbasis web sebagai instrumen penelitian, dan
penerapan Linear SVM dengan TF-IDF sebagai eksperimen komputasional. Unit analisis
adalah teks pengaduan; objek penelitian adalah pengaduan pelayanan di Kantor
Kecamatan Panakkukang; subjek penelitian adalah masyarakat yang pernah menerima
layanan dan mengirim pengaduan melalui SIPADU.

## 3.3 Sumber Data

Data primer berasal dari pengaduan yang dikirim melalui SIPADU dan telah memberikan
persetujuan. Data sekunder berasal dari peraturan, literatur, penelitian terdahulu,
dan dokumen pelayanan. Sampel dipilih dengan *purposive sampling* berdasarkan
kriteria pernah menerima layanan, mengisi formulir lengkap, memberikan *consent*,
menulis dalam bahasa Indonesia, dan bukan duplikat. Target data adalah minimal 100
pengaduan berlabel dengan minimal 10 data per kategori; jumlah final dilaporkan apa
adanya. Nama responden opsional dan tidak digunakan sebagai fitur klasifikasi.

## 3.4 Metode Pengumpulan Data

Pengumpulan data dilakukan melalui observasi awal, studi dokumentasi, dan formulir
daring SIPADU. Formulir memuat nama/inisial (opsional), jenis layanan (opsional),
isi pengaduan (wajib), tanggal pengalaman (opsional), dan persetujuan (wajib).
Tebakan jenis layanan menggunakan kamus kata kunci, bukan model klasifikasi. Setelah
data masuk, administrator memvalidasi status data, kemudian peneliti memberi label
jenis pengaduan. Data berlabel diekspor ke CSV dengan kolom utama `complaint_text`
dan `label`.

Kategori label ditetapkan pada lima kelas: Administrasi Kependudukan, Pelayanan,
Informasi, Waktu Pelayanan, dan Lainnya. Definisi operasional setiap kategori
disajikan pada **Tabel 3.1 Definisi Operasional Kategori Jenis Pengaduan**.
Konsistensi label diperiksa dengan pedoman pelabelan tertulis, pelabelan ulang 20%
data oleh pelabel yang sama, pemeriksaan oleh pihak luar bila memungkinkan,
penyelesaian perbedaan secara musyawarah, pelaporan tingkat kesepakatan dan data
ambigu, aturan label dominan untuk pengaduan bermasalah ganda, serta penggunaan
`Lainnya` hanya untuk pengaduan yang benar-benar tidak dapat dikelompokkan.
Jenis layanan hasil tebakan formulir tidak dengan sendirinya menjadi label; nilai
kosong disimpan sebagai `null` dan berbeda dari kategori `Lainnya`.

## 3.5 Bahan dan Alat Penelitian

Bahan penelitian meliputi teks pengaduan berlabel, daftar kategori, kamus
normalisasi, daftar *stopword*, kosakata TF-IDF, dan dokumen referensi. Alat yang
digunakan meliputi laptop/komputer, telepon pintar atau peramban, Windows, Visual
Studio Code, Node.js, React 19 dengan Vite, Supabase (PostgreSQL, autentikasi, Row
Level Security), Python 3.10+, pandas, scikit-learn, joblib, Sastrawi (opsional),
dan Microsoft Word. Alat evaluasi meliputi *confusion matrix*, *classification
report*, `metrics.json`, dan `model.joblib`.

## 3.6 Metode Pengujian

Pengujian sistem menggunakan *black-box testing* pada formulir, tebakan jenis
layanan, autentikasi admin, pengelolaan data, pelabelan, ekspor dataset, halaman
klasifikasi, dan halaman evaluasi. Pengujian model dilakukan pada dataset berlabel
yang sudah melewati pemeriksaan konsistensi label. Dataset dibagi 80% data latih dan
20% data uji secara *stratified* dengan `random_state=42`; data uji 20% adalah
*hold-out test set* yang hanya dipakai pada evaluasi akhir dan tidak digunakan untuk
pelatihan, pemilihan parameter, maupun validasi silang. TF-IDF di-fit hanya pada
data latih (dan lipatan pelatihan pada setiap iterasi validasi silang) untuk
mencegah kebocoran data. TF-IDF memakai *lowercase*, `strip_accents="unicode"`,
n-gram 1–2, `min_df=1`, dan `sublinear_tf`. Pada data latih 80% dijalankan
*stratified 5-fold cross-validation* untuk menilai stabilitas dan memilih parameter
`C` dari kandidat 0,1; 1,0; dan 10,0 berdasarkan rata-rata macro F1-score
tertinggi. Setelah `C` terbaik ditentukan, model LinearSVC (kernel linear,
`random_state=42`) dilatih ulang pada seluruh data latih 80% dan dievaluasi pada
data uji 20%. Evaluasi akhir memakai *confusion matrix*, accuracy, precision,
recall, dan F1-score (macro dan weighted), sedangkan hasil validasi silang
dilaporkan terpisah sebagai rata-rata dan simpangan baku. Tidak ada ambang
keberhasilan mutlak; hasil dibandingkan dengan proporsi kelas mayoritas dan
diperiksa recall per kelas.

## 3.7 Prosedur Penelitian

Prosedur dilakukan secara bertahap dan iteratif: (1) studi pendahuluan dan
identifikasi masalah; (2) analisis kebutuhan; (3) perancangan basis data, alur
pengguna, dan antarmuka; (4) implementasi sistem; (5) pengujian dan perbaikan;
(6) sosialisasi dan pengumpulan data; (7) validasi dan pelabelan; (8) ekspor
dataset dan praproses; (9) pembobotan TF-IDF, pelatihan Linear SVM, dan prediksi;
(10) evaluasi, analisis distribusi jenis pengaduan, dan penyusunan laporan.
Pencegahan kebocoran data dilakukan dengan hanya memakai teks pengaduan sebagai
fitur, tidak memasukkan label ke fitur, dan melakukan fit *vectorizer* hanya pada
data latih.

## 3.8 Jadwal Penelitian

Jadwal penelitian direncanakan selama empat bulan, Oktober 2026–Januari 2027.
**Tabel 3.2** memuat delapan kegiatan: studi pendahuluan dan proposal, analisis
kebutuhan dan perancangan, implementasi, pengujian, sosialisasi dan pengumpulan
data, validasi/pelabelan/praproses, pelatihan dan evaluasi model, serta penyusunan
laporan dan skripsi. Jadwal bersifat rencana dan dapat disesuaikan dengan kondisi
lapangan, ketersediaan data, dan jadwal akademik. Kegiatan sosialisasi dan
pengumpulan data dilaksanakan setelah izin penelitian dari kampus dan instansi
terkait diterbitkan, sehingga waktu pelaksanaannya dapat menyesuaikan proses
perizinan.

## Daftar Pustaka

Daftar Pustaka berisi 22 entri dan mencakup sumber yang dikutip pada BAB I,
BAB II, dan BAB III, antara lain Adriani et al. (2007), Arifin et al. (2021),
Badan Pusat Statistik Kota Makassar (2024), Cortes & Vapnik (1995), Fan et al.
(2008), Handayani & Pribadi (2015), He & Garcia (2009), Joachims (1998),
Kohavi (1995), Madyatmadja et al. (2023), Manning et al. (2008), Pedregosa et al.
(2011), Peraturan Pemerintah Nomor 96 Tahun 2012, Peraturan Presiden Nomor 76
Tahun 2013, Prasanti et al. (2018), Rozi et al. (2020), Salton & Buckley (1988),
Sebastiani (2002), Sokolova & Lapalme (2009), Sunardi et al. (2024),
Undang-Undang Nomor 25 Tahun 2009, dan Vapnik (1995).

## Lampiran

Lampiran berisi 4 diagram pendukung (halaman Arab 43–46), sesuai ketentuan
panduan bahwa flowchart dan gambar tambahan diletakkan pada bagian lampiran:

1. **Lampiran 1: Use Case Diagram SIPADU Panakkukang** — aktor Masyarakat dan
   Admin/Peneliti beserta use case utama aplikasi.
2. **Lampiran 2: Diagram Alur Penelitian** — tahapan dari pengumpulan data,
   pelabelan, ekspor dataset, praproses dan TF-IDF, validasi silang pemilihan C,
   pelatihan Linear SVM, hingga evaluasi model.
3. **Lampiran 3: Arsitektur Sistem SIPADU Panakkukang** — aplikasi web React,
   layanan Supabase (Auth + RLS), dan pipeline Python.
4. **Lampiran 4: Rancangan Basis Data (ERD)** — tabel `admins` dan `complaints`
   sesuai `supabase/schema.sql`, dengan catatan bahwa hubungan keduanya adalah
   kebijakan RLS, bukan foreign key.

> **Catatan struktur:** Dokumen final 55 halaman PDF. Bagian awal i–ix
> (sampul, pengesahan, Kata Pengantar, Daftar Isi, Daftar Tabel, Daftar Gambar,
> Daftar Lampiran, Daftar Singkatan, Daftar Simbol); bagian utama halaman Arab
> 1–46, dengan BAB I 1–7, BAB II 8–27, BAB III 28–40, DAFTAR PUSTAKA 41–42, dan
> LAMPIRAN 43–46 (4 diagram). Seluruh persamaan native Word pada BAB II sudah
> diformat tebal (bold); simbolnya dirangkum pada Daftar Simbol (ix). Daftar Isi
> menampilkan halaman pendahuluan (i–ix) terpisah dari penomoran Arab. Tabel 3.1
> adalah definisi operasional kategori dan Tabel 3.2 adalah jadwal penelitian.
