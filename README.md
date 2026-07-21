# Monitoring Perubahan Tutupan Vegetasi Kawasan Bromo, Kabupaten Probolinggo (2023–2024)

Proyek akhir (UAS) mata kuliah **Kapita Selekta Sistem Informasi (GIS)** — Program Studi Sistem Informasi, Universitas Bakrie, Semester 6 TA 2025/2026.

Proyek ini memetakan perubahan tutupan vegetasi di Kabupaten Probolinggo, Jawa Timur, antara tahun 2023 dan 2024 menggunakan citra **Sentinel-2 Surface Reflectance Harmonized**, klasifikasi **Random Forest** pada Google Earth Engine, evaluasi **APRF** (Accuracy, Precision, Recall, F1-score), serta penyajian hasil dalam **WebGIS interaktif**.

---

## Tautan

| Komponen | Tautan |
| --- | --- |
| WebGIS interaktif | `[ISI: https://…]` |
| Laporan akhir (PDF) | [report/Laporan_Kelompok10_Bromo.pdf](report/) |
| Data & hasil berukuran besar | `[ISI: tautan Google Drive]` |

---

## Informasi Proyek

| Item | Keterangan |
| --- | --- |
| Wilayah studi | Kabupaten Probolinggo (Kawasan Bromo), Jawa Timur |
| Luas wilayah | ± 1.696,17 km², 24 kecamatan |
| Objek target | Vegetasi (kelas 1 = vegetasi, kelas 0 = non-vegetasi) |
| Periode perbandingan | Komposit 2023 vs 2024 |
| Sumber citra | COPERNICUS/S2_SR_HARMONIZED |
| Batas administrasi | FAO GAUL 2015 Level-2, EPSG:4326 |
| Model | Random Forest, 100 trees, seed 42, 10 fitur |

### Pertanyaan Proyek

> Apakah tutupan vegetasi di Kabupaten Probolinggo mengalami penyusutan atau pertambahan
> antara tahun 2023 dan 2024, di mana perubahan terbesar terjadi, dan seberapa dapat
> dipercaya hasil klasifikasinya?

---

## Anggota Kelompok 10

| Nama | Peran | Kontribusi |
| --- | --- | --- |
| Hosanna Jobel | Anggota 1 | Penetapan wilayah & objek target, profil wilayah, rumusan masalah, batas administrasi, komposit Sentinel-2 2023 & 2024, tabel parameter preprocessing, pembuatan 360 titik ground truth |
| Ahmad Fauzi Ridwan | Anggota 2 | WebGIS empat tab, integrasi layer GeoJSON, legenda & popup, pengelolaan repository |
| Muhammad Hadi | Anggota 3 | Feature stack 2023 & 2024, ekstraksi sampel, split 70:30 dengan seed tetap, training & testing dataset |
| Rizka Azizah Salma | Anggota 4 | Pelatihan model Random Forest, confusion matrix, perhitungan APRF, interpretasi kesalahan model |
| Vanessia G. Tumbel | Anggota 5 | Klasifikasi raster 2023 & 2024, perhitungan luas, change map, gain/loss/net change, export GeoJSON |

---

## Ringkasan Hasil

### Evaluasi Model (123 data testing)

| Metrik | Nilai |
| --- | --- |
| Accuracy | 95,93 % |
| Precision (kelas 1) | 95,38 % |
| Recall (kelas 1) | 96,88 % |
| F1-score (kelas 1) | 96,12 % |

Confusion matrix: TN = 56, FP = 3, FN = 2, TP = 62.

### Perubahan Tutupan Vegetasi

| Kategori | Luas |
| --- | --- |
| Vegetasi 2023 | 1.032,72 km² (60,81 % wilayah) |
| Vegetasi 2024 | 1.155,59 km² (68,05 % wilayah) |
| Gain (0 → 1) | 213,48 km² |
| Loss (1 → 0) | 90,62 km² |
| Tetap vegetasi (1 → 1) | 942,10 km² |
| Net change | +122,86 km² |
| Persentase perubahan | +11,90 % terhadap luas vegetasi 2023 |

Tutupan vegetasi mengalami **pertambahan bersih** pada periode 2023–2024.

---

## Cara Membuka WebGIS

### Online

Buka tautan WebGIS pada tabel [Tautan](#tautan) di atas melalui browser mana pun.

### Menjalankan secara lokal

WebGIS memuat file GeoJSON melalui `fetch()`, sehingga **tidak bisa** dibuka dengan
klik dua kali pada `index.html` (akan diblokir kebijakan CORS browser).
Jalankan lewat server lokal:

```bash
# clone repository
git clone https://github.com/[USERNAME]/[NAMA-REPO].git
cd [NAMA-REPO]

# jalankan server lokal (pilih salah satu)
python -m http.server 8000        # Python 3
npx serve .                       # Node.js
```

Lalu buka `http://localhost:8000` di browser.

### Struktur WebGIS

| Tab | Isi |
| --- | --- |
| **Tab 1 — Peta Hasil** | Basemap, batas kabupaten, target 2023, target 2024, gain, loss, legenda, layer control, popup informasi |
| **Tab 2 — Data & Proses** | Sumber data, periode, cloud masking, komposit, band & indeks, ground truth, split, seed, jumlah trees, diagram alur |
| **Tab 3 — Evaluasi Model** | Jumlah data training & testing, confusion matrix, APRF, interpretasi FP/FN, keterbatasan model |
| **Tab 4 — Insight Hasil** | Ringkasan luas & perubahan, lokasi perubahan terbesar, pola distribusi, kemungkinan penyebab, rekomendasi |

---

## Struktur Folder

```
.
├── README.md                  Dokumen ini
├── index.html                 Pengalih ke webgis/index.html
│
├── gee/                       Skrip Google Earth Engine
│   ├── 01_wilayah_komposit.js       Batas administrasi, komposit Sentinel-2, tabel parameter
│   ├── 02_feature_groundtruth.js    Feature stack, ground truth, split 70:30
│   └── 03_model_klasifikasi.js      Random Forest, evaluasi, change map, export GeoJSON
│
├── webgis/                    Aplikasi WebGIS
│   ├── index.html                   Halaman landing
│   ├── dashboard.html               Dashboard empat tab
│   ├── css/                         variables.css, landing.css, dashboard.css
│   ├── js/                          landing.js, dashboard.js
│   └── assets/                      Logo dan gambar
│
├── data/                      Data spasial (GeoJSON)
│   ├── batas_probolinggo.geojson
│   ├── Target_2023.geojson
│   ├── Target_2024.geojson
│   ├── Gain_2023_2024.geojson
│   └── Loss_2023_2024.geojson
│
├── results/                   Keluaran analisis
│   ├── peta_klasifikasi_2023.png
│   ├── peta_klasifikasi_2024.png
│   ├── change_map_2023_2024.png
│   └── confusion_matrix.png
│
└── report/                    Laporan akhir
    └── Laporan_Kelompok10_Bromo.pdf
```

---

## Metodologi Singkat

```
Sentinel-2 SR Harmonized
        ↓
Preprocessing  (cloud masking SCL + QA60, komposit median, clip batas kabupaten)
        ↓
Feature stack  (B2, B3, B4, B8, B11, B12 + NDVI, NDMI, NDBI, BSI)
        ↓
Ground truth   (360 titik: 90 per kombinasi kelas × tahun)
        ↓
Split 70:30    (seed 42)
        ↓
Random Forest  (100 trees)
        ↓
Evaluasi APRF  (data testing)
        ↓
Klasifikasi raster biner 2023 & 2024
        ↓
Change map     (0→0, gain 0→1, loss 1→0, 1→1)
        ↓
Vektorisasi GeoJSON  →  WebGIS
```

### Parameter Preprocessing (identik untuk kedua tahun)

| Parameter | Nilai |
| --- | --- |
| Koleksi | COPERNICUS/S2_SR_HARMONIZED |
| Rentang bulan | Juni – Oktober |
| Cloud masking | SCL (buang kelas 1, 3, 8, 9, 10, 11) + QA60 (bit 10 & 11) + focalMin 1 piksel |
| Ambang awan per-scene | 30 % |
| Metode komposit | Median |
| Resolusi analisis | 10 meter |
| CRS | EPSG:4326 |
| Jumlah scene | 27 (2023) · 17 (2024) |

---

## Cara Menjalankan Ulang Analisis

1. Buka [Google Earth Engine Code Editor](https://code.earthengine.google.com).
2. Jalankan skrip pada folder `gee/` secara berurutan (01 → 02 → 03).
3. Untuk skrip 02 dan 03, unggah `data/groundtruth_k10.csv` sebagai Asset GEE
   (Assets → NEW → CSV file, kolom `longitude` dan `latitude`), lalu sesuaikan
   path asset pada bagian atas skrip.
4. Jalankan task export pada tab **Tasks** untuk menghasilkan GeoJSON.
5. Salin hasil GeoJSON ke folder `data/`.

> **Catatan reproducibility.** Nilai `randomColumn()` pada Google Earth Engine
> bergantung pada ID fitur, sehingga membangun ulang koleksi ground truth dengan
> cara berbeda dapat menghasilkan pembagian training/testing yang sedikit berbeda
> meskipun seed sama. Hasil pada laporan menggunakan pembagian 237 training dan
> 123 testing.

---

## Sumber Data

- **Citra satelit:** [Sentinel-2 SR Harmonized](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED) — European Space Agency, via Google Earth Engine.
- **Batas administrasi:** [FAO GAUL 2015 Level-2](https://developers.google.com/earth-engine/datasets/catalog/FAO_GAUL_SIMPLIFIED_500m_2015_level2) — Food and Agriculture Organization.
- **Data wilayah:** Badan Pusat Statistik Kabupaten Probolinggo; Pemerintah Kabupaten Probolinggo.

## Teknologi

Google Earth Engine · Leaflet · HTML · CSS · JavaScript · QGIS

---

## Keterbatasan

- Ground truth dibuat melalui interpretasi visual sehingga mengandung unsur subjektivitas, terutama pada piksel batas.
- Resolusi 10 meter menyebabkan piksel campuran pada objek berukuran kecil.
- Komposit median Juni–Oktober meredam dinamika musiman dan peristiwa tunggal, sehingga hasil dibaca sebagai perubahan tutupan vegetasi antartahun, bukan pemetaan area terbakar secara spesifik.
- Akurasi tinggi pada data testing tidak otomatis berlaku merata di seluruh wilayah.

---

Repositori ini disusun untuk keperluan akademik dan tidak memuat kredensial, token, maupun kunci API.
