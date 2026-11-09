# Monitoring Perubahan Tutupan Vegetasi Kawasan Bromo

**Pemetaan perubahan tutupan vegetasi di Kabupaten Probolinggo, Jawa Timur, periode 2023–2024 menggunakan Sentinel-2, Random Forest, dan WebGIS interaktif.**

Proyek akhir (UAS) mata kuliah **Kapita Selekta Sistem Informasi (GIS)** dan **Maha Data** — Program Studi Sistem Informasi, Universitas Bakrie, Semester 6 Tahun Akademik 2025/2026.

---

## Tautan

| Komponen | Tautan |
| --- | --- |
| **WebGIS interaktif** | https://monitoring-vegetasi-probolinggo.vercel.app/ |
| **Laporan akhir (PDF)** | [report/Laporan_Kelompok10_Bromo.pdf](https://docs.google.com/document/d/1zjrX5uBQgGvPJ_wozfPmrMRlA3PtTKpMNdeZ8BMBGrc/edit?usp=sharing) |
| **Data & hasil berukuran besar** | [Google Drive](https://drive.google.com/drive/folders/1Zyx4AGdo0ZvqpYDMLAdsrIQIllTrvSxF) |

> Berkas komposit Sentinel-2 (GeoTIFF, ±340 MB per tahun) tidak disertakan di repository ini karena melebihi batas ukuran GitHub, dan disediakan melalui tautan Google Drive di atas.

---

## Tentang Proyek

### Latar Belakang

Kabupaten Probolinggo mencakup sebagian kawasan Taman Nasional Bromo Tengger Semeru — wilayah dengan gradien ketinggian 0–2.500 mdpl yang menghasilkan pola tutupan lahan beragam, mulai dari sawah dataran rendah, pertanian lahan kering di lereng, savana dan hutan pegunungan, hingga hamparan pasir vulkanik di kaldera. Musim kemarau yang tegas (Juni–Oktober) memberi ketersediaan citra satelit yang relatif bersih awan, namun sekaligus meningkatkan risiko kebakaran vegetasi, sebagaimana kebakaran savana Bromo pada September 2023.

### Pertanyaan Penelitian

> Apakah tutupan vegetasi di Kabupaten Probolinggo mengalami penyusutan atau pertambahan antara tahun 2023 dan 2024, di mana perubahan terbesar terjadi, dan seberapa dapat dipercaya hasil klasifikasinya?

### Informasi Umum

| Item | Keterangan |
| --- | --- |
| **Wilayah studi** | Kabupaten Probolinggo (Kawasan Bromo), Jawa Timur |
| **Luas wilayah** | ± 1.696,17 km² · 24 kecamatan · 325 desa · 5 kelurahan |
| **Objek target** | **Vegetasi** — kelas 1 = vegetasi, kelas 0 = bukan vegetasi |
| **Periode perbandingan** | Komposit 2023 vs 2024 (Juni–Oktober) |
| **Sumber citra** | COPERNICUS/S2_SR_HARMONIZED (Sentinel-2 SR Harmonized) |
| **Batas administrasi** | FAO GAUL 2015 Level-2, EPSG:4326 |
| **Model** | Random Forest — 100 trees, seed 42, 10 fitur |
| **Resolusi analisis** | 10 meter |

> **Catatan cakupan.** Analisis ini memetakan perubahan tutupan vegetasi antartahun secara umum, bukan area terbakar secara spesifik. Komposit median sepanjang Juni–Oktober meredam sinyal peristiwa tunggal, sehingga kebakaran September 2023 diperlakukan sebagai konteks, bukan objek yang dipetakan.

---

## Anggota Kelompok 10

| Nama | Peran | Kontribusi |
| --- | --- | --- |
| **Hosanna Jobel** | Anggota 1 — Kapita Selekta | Penetapan wilayah dan objek target, profil wilayah, rumusan masalah, batas administrasi, komposit Sentinel-2 2023 & 2024, tabel parameter preprocessing, pembuatan 360 titik ground truth |
| **Ahmad Fauzi Ridwan** | Anggota 2 — Kapita Selekta | Pembangunan WebGIS empat tab, integrasi layer GeoJSON, legenda dan popup, pengelolaan repository GitHub |
| **Muhammad Hadi** | Anggota 3 — Maha Data | Feature stack 2023 & 2024, ekstraksi nilai fitur, pembagian data training–testing 70:30 dengan seed tetap, export dataset |
| **Rizka Azizah Salma** | Anggota 4 — Maha Data | Pelatihan model Random Forest, confusion matrix, perhitungan APRF, change map, perhitungan gain/loss/net change |
| **Vanessia Gloriana Tumbel** | Anggota 5 — Kapita Selekta | Interpretasi kesalahan model, klasifikasi raster 2023 & 2024, perhitungan luas dan persentase, export GeoJSON |

---

## Ringkasan Hasil

### Evaluasi Model (104 data testing)

| Metrik | Nilai |
| --- | --- |
| Accuracy | 94,23 % |
| Precision (kelas target = 1) | 97,96 % |
| Recall (kelas target = 1) | 90,57 % |
| F1-score (kelas target = 1) | 94,12 % |

Confusion matrix: **TN = 50 · FP = 1 · FN = 5 · TP = 48**

Jumlah *False Negative* lebih banyak daripada *False Positive*, menunjukkan model bersifat konservatif — cenderung menghindari kesalahan mengklasifikasikan lahan non-vegetasi sebagai vegetasi, dengan konsekuensi beberapa area vegetasi bertutupan jarang tidak terdeteksi.

### Perubahan Tutupan Vegetasi

| Kategori | Luas |
| --- | --- |
| Vegetasi 2023 | 898,18 km² (52,89 % wilayah) |
| Vegetasi 2024 | 1.013,61 km² (59,69 % wilayah) |
| Gain (0 → 1) | 231,91 km² |
| Loss (1 → 0) | 116,47 km² |
| Tetap vegetasi (1 → 1) | 781,71 km² |
| **Net change** | **+115,43 km²** |
| **Persentase perubahan** | **+12,85 %** terhadap luas vegetasi 2023 |

**Kesimpulan:** tutupan vegetasi mengalami **pertambahan bersih** pada periode 2023–2024. Konsentrasi *gain* terbesar berada di wilayah lereng dan bagian tengah kabupaten, sedangkan *loss* lebih tersebar di sekitar area pertanian dan tepi permukiman.

---

## Cara Membuka WebGIS

### Online

Buka tautan WebGIS pada tabel [Tautan](#tautan) di atas melalui browser mana pun. Tidak diperlukan instalasi.

### Menjalankan Secara Lokal

WebGIS memuat berkas GeoJSON melalui `fetch()`, sehingga **tidak dapat** dibuka dengan klik dua kali pada `index.html` — permintaan akan diblokir oleh kebijakan CORS browser. Jalankan melalui server lokal:

```bash
# 1. Clone repository
git clone https://github.com/AhmadFauziRidwan/monitoring-vegetasi-probolinggo.git
cd monitoring-vegetasi-probolinggo

# 2. Jalankan server lokal dari folder ROOT repository (pilih salah satu)
python -m http.server 8000      # Python 3
npx serve .                     # Node.js
```

Lalu buka **`http://localhost:8000`** di browser. Halaman akan otomatis dialihkan ke WebGIS.

> **Penting:** server harus dijalankan dari folder **root** repository, bukan dari dalam folder `webgis/`. Berkas GeoJSON berada di `data/` pada level root, sehingga menjalankan server dari dalam `webgis/` akan membuat seluruh layer peta gagal dimuat.

### Struktur WebGIS

| Tab | Isi |
| --- | --- |
| **Tab 1 — Peta Hasil** | Basemap, batas Kabupaten Probolinggo, layer target vegetasi 2023, target vegetasi 2024, gain, dan loss; dilengkapi legenda, layer control, zoom/pan, popup informasi, pencarian wilayah 24 kecamatan, filter data multi-parameter, dan unduh laporan PDF |
| **Tab 2 — Data & Proses** | Sumber data, periode komposit, metode cloud masking, metode komposit, daftar band dan indeks, ground truth, skema split, seed, jumlah trees, serta diagram alur pengolahan data |
| **Tab 3 — Evaluasi Model** | Jumlah data training (256) dan testing (104), confusion matrix, nilai Accuracy/Precision/Recall/F1-score, interpretasi FP dan FN, serta keterbatasan model |
| **Tab 4 — Insight Hasil** | Ringkasan luas dan perubahan, lokasi perubahan terbesar, pola distribusi, kemungkinan penyebab, potensi penggunaan hasil, rekomendasi lanjutan, dan keterbatasan |
| **Tab 5 — Laporan Vegetasi** | Integrasi ringkasan data laporan masyarakat/observer lapangan serta akses cepat menuju halaman formulir dan tabel riwayat pelaporan vegetasi |

---

## Fitur Interaktif Tambahan & Automation Testing

Aplikasi WebGIS telah dilengkapi 4 fitur interaktif mutakhir yang dirancang khusus untuk memfasilitasi pengujian otomatis (*Automation Testing*) menggunakan **Katalon Studio**:

### 1. Form Laporan Kondisi Vegetasi (`webgis/laporan.html`)
- Formulir pelaporan kondisi tutupan vegetasi oleh observer/masyarakat dengan field:
  - `report-name`: Nama pelapor (wajib diisi).
  - `report-district`: Dropdown 24 kecamatan resmi Kabupaten Probolinggo.
  - `report-condition`: Dropdown kondisi (*Vegetasi Baik*, *Vegetasi Sedang*, *Vegetasi Rendah*, *Terjadi Penurunan Vegetasi*).
  - `report-date`: Date picker pengamatan (maksimal tanggal hari ini).
  - `report-description`: Textarea catatan pengamatan lapangan.
- Dilengkapi tombol `submit-report` (Kirim Laporan) dan `reset-report` (Reset Form).
- Validasi input ketat di sisi klien dengan pesan kesalahan spesifik (`error-name`, `error-district`, `error-condition`, `error-date`, `error-description`).
- Penyimpanan persisten menggunakan browser `localStorage` (`vegetasi_laporan_data`).
- Tabel Riwayat Laporan Vegetasi (`report-table`, `report-tbody`) dilengkapi fitur **Detail Laporan** (`detail-modal`) dan **Hapus Laporan** dengan konfirmasi (`delete-modal`).

### 2. Pencarian Wilayah (`search-district`, `search-button`, `reset-search`)
- Pencarian cerdas nama kecamatan di Kabupaten Probolinggo (24 kecamatan resmi).
- Dilengkapi penanganan input kosong (*"Masukkan nama wilayah terlebih dahulu"*) dan wilayah tidak ditemukan (*"Wilayah tidak ditemukan"*).
- Navigasi otomatis peta (`flyTo`), marker berdenyut (*pulsing pin*), radius highlight, dan popup informasi wilayah.

### 3. Filter Data Vegetasi (`filter-year`, `filter-type`, `reset-filter`)
- Filter tahun (*2023*, *2024*, *Semua Tahun*) dan jenis data (*Kondisi Vegetasi*, *Perubahan Vegetasi*, *Vegetasi Gain*, *Vegetasi Loss*).
- Sinkronisasi real-time dengan layer Leaflet dan checkbox layer control tanpa merusak visualisasi awal.

### 4. Unduh Laporan PDF (`download-report`)
- Ekspor ringkasan hasil monitoring ke dokumen PDF resmi `Laporan_Monitoring_Vegetasi_Probolinggo.pdf` menggunakan `jsPDF`.
- Berisi metadata, statistik tutupan 2023 & 2024, evaluasi Random Forest (94,23%), serta kesimpulan berbasis dataset nyata.

---

## Skenario Automation Testing Katalon Studio

| Kode | Jenis Pengujian | Skenario | Expected Result | Status |
| --- | --- | --- | --- | --- |
| **TC_01** | Positive Testing | Pengiriman laporan dengan seluruh field valid | Laporan diterima, notifikasi `"Laporan berhasil dikirim!"` muncul, data tersimpan di tabel riwayat | **PASS** |
| **TC_02** | Negative Testing | Pengiriman laporan dengan field Kecamatan kosong | Submit ditolak, pesan validasi `"Kecamatan wajib dipilih!"` muncul, data tidak masuk ke tabel riwayat | **PASS** |

---

## Struktur Folder

```
.
├── README.md                       Dokumen ini
├── index.html                      Halaman pengalih ke webgis/index.html
├── .gitignore
│
├── gee/                            Skrip Google Earth Engine
│   └── UAS_K10_GEE_Soal1-3.js      Pipeline lengkap: komposit, feature stack,
│                                   ground truth, split, Random Forest, evaluasi,
│                                   change map, dan export GeoJSON
│
├── webgis/                         Aplikasi WebGIS
│   ├── index.html                  Halaman landing
│   ├── dashboard.html              Dashboard WebGIS interaktif
│   ├── laporan.html                Halaman pelaporan kondisi vegetasi
│   ├── css/                        variables.css, landing.css, dashboard.css, laporan.css
│   ├── js/                         landing.js, dashboard.js, dashboard-features.js, laporan.js
│   └── assets/                     Logo dan gambar pendukung
│
├── data/                           Data spasial (GeoJSON)
│   ├── batas_probolinggo.geojson   Batas Kabupaten Probolinggo
│   ├── groundtruth_k10.geojson     360 titik ground truth (atribut class, year)
│   ├── Target_2023.geojson         Poligon vegetasi 2023
│   ├── Target_2024.geojson         Poligon vegetasi 2024
│   ├── Gain_2023_2024.geojson      Poligon perubahan 0 → 1
│   └── Loss_2023_2024.geojson      Poligon perubahan 1 → 0
│
├── results/                        Keluaran analisis
│   ├── RF_Classification_2023.tif  Raster klasifikasi biner 2023
│   ├── RF_Classification_2024.tif  Raster klasifikasi biner 2024
│
└── report/                         Laporan akhir
    └── Laporan_Kelompok10_Bromo.pdf
```

---

## Metodologi

```
Sentinel-2 SR Harmonized
        ↓
Preprocessing        cloud masking SCL + QA60, komposit median, clip batas kabupaten
        ↓
Feature stack        B2, B3, B4, B8, B11, B12 + NDVI, NDMI, NDBI, BSI  (10 fitur)
        ↓
Ground truth         360 titik manual — 90 per kombinasi kelas × tahun
        ↓
Split 70:30          seed 42 → 256 training / 104 testing
        ↓
Random Forest        100 trees, satu model untuk kedua tahun
        ↓
Evaluasi APRF        hanya menggunakan data testing
        ↓
Klasifikasi raster biner 2023 & 2024
        ↓
Change map           0→0 · gain 0→1 · loss 1→0 · 1→1
        ↓
Vektorisasi GeoJSON  →  WebGIS
```

### Parameter Preprocessing (identik untuk kedua tahun)

| Parameter | Nilai |
| --- | --- |
| Koleksi citra | COPERNICUS/S2_SR_HARMONIZED |
| Rentang bulan | Juni – Oktober |
| Tanggal komposit | 2023-06-01 s/d 2023-10-30 · 2024-06-01 s/d 2024-10-30 |
| Cloud masking | SCL (buang kelas 1, 3, 8, 9, 10, 11) + QA60 (bit 10 & 11) + focalMin 1 piksel |
| Ambang awan per-scene | 30 % |
| Metode komposit | Median |
| Resolusi analisis | 10 meter |
| CRS | EPSG:4326 |
| Jumlah scene | 27 (2023) · 17 (2024) |

### Ground Truth

360 titik dibuat **manual** melalui interpretasi visual komposit true color pada tahun yang bersesuaian — bukan dari hasil klasifikasi — dengan komposisi seimbang: 90 titik untuk setiap kombinasi kelas × tahun. Titik disebar merata ke seluruh kabupaten (utara pesisir, tengah, timur, barat, dan selatan pegunungan). Kelas non-vegetasi mencakup beberapa jenis objek: badan air dan laut, area terbangun, pasir vulkanik kaldera Bromo, lahan terbuka, serta jaringan jalan.

---

## Menjalankan Ulang Analisis

1. Buka [Google Earth Engine Code Editor](https://code.earthengine.google.com).
2. Unggah `data/groundtruth_k10.geojson` sebagai Asset GEE (**Assets → NEW → Table Upload**), atau gunakan blok *geometry imports* yang telah disertakan pada skrip.
3. Tempel isi `gee/UAS_K10_GEE_Soal1-3.js` ke editor, sesuaikan path asset ground truth pada bagian pengaturan, lalu klik **Run**.
4. Periksa Console untuk rekap ground truth, hasil split, confusion matrix, APRF, luas, dan analisis perubahan.
5. Jalankan task export pada tab **Tasks** untuk menghasilkan GeoJSON dan raster klasifikasi.
6. Salin hasil GeoJSON ke folder `data/`.

> **Catatan reproducibility.** Nilai `randomColumn()` pada Google Earth Engine dihitung dari ID fitur, sehingga membangun ulang koleksi ground truth dengan cara berbeda (misalnya melalui unggahan asset baru) dapat menghasilkan pembagian training/testing yang sedikit berbeda meskipun seed sama. Hasil pada laporan ini menggunakan pembagian **256 training / 104 testing** dengan `seed = 42`.

---

## Sumber Data

- **Citra satelit** — [Sentinel-2 Surface Reflectance Harmonized](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED), European Space Agency, via Google Earth Engine
- **Batas administrasi** — [FAO GAUL 2015 Level-2](https://developers.google.com/earth-engine/datasets/catalog/FAO_GAUL_SIMPLIFIED_500m_2015_level2), Food and Agriculture Organization
- **Data wilayah** — Badan Pusat Statistik Kabupaten Probolinggo; Pemerintah Kabupaten Probolinggo

## Teknologi

Google Earth Engine · Leaflet · HTML · CSS · JavaScript · QGIS

---

## Keterbatasan

- Ground truth dibuat melalui interpretasi visual sehingga mengandung unsur subjektivitas, terutama pada piksel di batas antarkelas.
- Jumlah 360 titik telah memenuhi ketentuan, namun belum tentu merepresentasikan seluruh variasi tutupan lahan di wilayah seluas 1.696 km².
- Resolusi 10 meter masih memungkinkan terjadinya *mixed pixel* pada objek berukuran kecil.
- Komposit median mengurangi pengaruh awan, tetapi juga meredam variasi kondisi vegetasi pada waktu tertentu.
- Akurasi diperoleh dari *hold-out validation*, sehingga performa model di wilayah dengan karakteristik tutupan lahan berbeda masih memerlukan pengujian lanjutan.
- Data vektor untuk WebGIS disederhanakan (generalisasi geometri) agar ringan dimuat browser. Seluruh klasifikasi, evaluasi model, dan perhitungan luas tetap menggunakan resolusi asli 10 meter, sehingga penyederhanaan ini tidak memengaruhi hasil analisis.

---

Repositori ini disusun untuk keperluan akademik dan tidak memuat kredensial, token, maupun kunci API.
