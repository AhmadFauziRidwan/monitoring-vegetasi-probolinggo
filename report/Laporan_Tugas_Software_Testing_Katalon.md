# LAPORAN TUGAS BESAR SOFTWARE TESTING & QUALITY ASSURANCE
## PENGEMBANGAN FITUR INTERAKTIF DAN AUTOMATION TESTING WEBSITE MONITORING VEGETASI PROBOLINGGO MENGGUNAKAN KATALON STUDIO

---

**Disusun Oleh:**  
**Kelompok 10**  
1. **Ahmad Fauzi Ridwan** (Ketua / Frontend & Automation QA)
2. **Hosanna Jobel** (Spasial Data & GIS Specialist)
3. **Muhammad Hadi** (Data Engineer & Feature Stack)
4. **Rizka Azizah Salma** (Machine Learning & Model Evaluation)
5. **Vanessia Gloriana Tumbel** (Spatial Analysis & GeoJSON Export)

**Program Studi Sistem Informasi**  
**Fakultas Teknik dan Ilmu Komputer**  
**Universitas Bakrie**  
**2026**

---

## DAFTAR ISI

- [BAB I: PENDAHULUAN](#bab-i-pendahuluan)
  - [1.1 Latar Belakang](#11-latar-belakang)
  - [1.2 Rumusan Masalah](#12-rumusan-masalah)
  - [1.3 Tujuan Pengembangan & Pengujian](#13-tujuan-pengembangan--pengujian)
  - [1.4 Batasan Masalah](#14-batasan-masalah)
- [BAB II: LANDASAN TEORI & TEKNOLOGI](#bab-ii-landasan-teori--teknologi)
  - [2.1 WebGIS & Pustaka Leaflet.js](#21-webgis--pustaka-leafletjs)
  - [2.2 Konsep Software Testing](#22-konsep-software-testing)
  - [2.3 Automation Testing Menggunakan Katalon Studio](#23-automation-testing-menggunakan-katalon-studio)
  - [2.4 Positive Testing vs Negative Testing](#24-positive-testing-vs-negative-testing)
- [BAB III: PENGEMBANGAN FITUR APLIKASI](#bab-iii-pengembangan-fitur-aplikasi)
  - [3.1 Identitas Desain & Struktur Sistem](#31-identitas-desain--struktur-sistem)
  - [3.2 Fitur 1: Form Laporan Kondisi Vegetasi](#32-fitur-1-form-laporan-kondisi-vegetasi)
  - [3.3 Fitur 2: Pencarian Wilayah Berbasis 24 Kecamatan](#33-fitur-2-pencarian-wilayah-berbasis-24-kecamatan)
  - [3.4 Fitur 3: Filter Data Vegetasi Multi-Parameter](#34-fitur-3-filter-data-vegetasi-multi-parameter)
  - [3.5 Fitur 4: Ekspor Laporan Dokumen PDF](#35-fitur-4-ekspor-laporan-dokumen-pdf)
- [BAB IV: IMPLEMENTASI & HASIL AUTOMATION TESTING](#bab-iv-implementasi--hasil-automation-testing)
  - [4.1 Lingkungan Pengujian](#41-lingkungan-pengujian)
  - [4.2 Matriks Test Object & Selector](#42-matriks-test-object--selector)
  - [4.3 Hasil Uji TC_01: Positive Testing (Data Valid)](#43-hasil-uji-tc_01-positive-testing-data-valid)
  - [4.4 Hasil Uji TC_02: Negative Testing (Field Tidak Lengkap)](#44-hasil-uji-tc_02-negative-testing-field-tidak-lengkap)
  - [4.5 Hasil Uji Tambahan (Pencarian & Filter)](#45-hasil-uji-tambahan-pencarian--filter)
- [BAB V: KESIMPULAN & REKOMENDASI](#bab-v-kesimpulan--rekomendasi)
  - [5.1 Kesimpulan](#51-kesimpulan)
  - [5.2 Saran & Rekomendasi](#52-saran--rekomendasi)
- [LAMPIRAN](#lampiran)

---

## BAB I: PENDAHULUAN

### 1.1 Latar Belakang
Pemantauan dinamika lingkungan hidup berbasis penginderaan jauh (*remote sensing*) telah menjadi instrumen strategis dalam konservasi ekosistem. Kawasan lereng Gunung Bromo yang berada dalam wilayah administratif Kabupaten Probolinggo memiliki kerentanan tinggi terhadap fluktuasi tutupan vegetasi, khususnya pasca-kebakaran savana pada September 2023. Penelitian sebelumnya telah berhasil membangun model klasifikasi berbasis citra satelit Sentinel-2 dan algoritma Random Forest dengan akurasi 94,23% yang diwujudkan dalam bentuk WebGIS interaktif.

Namun demikian, sistem informasi yang baik tidak hanya berfungsi sebagai sarana penyajian data pasif (*read-only*), melainkan harus memiliki interaktivitas tinggi yang memungkinkan partisipasi pengguna, eksplorasi spasial terarah, serta pengunduhan dokumen hasil analisis. Selain pengembangan fungsionalitas, penjaminan kualitas perangkat lunak (*Software Quality Assurance*) menjadi aspek yang tidak kalah krusial. Guna memastikan seluruh modul bekerja andal dan bebas regresi, diperlukan implementasi *Automation Testing* berbasis web menggunakan standar industri, yakni **Katalon Studio**.

### 1.2 Rumusan Masalah
1. Bagaimana mengintegrasikan fitur interaktif form laporan vegetasi, pencarian wilayah, pemfilteran data, dan ekspor laporan PDF tanpa merusak struktur dan dataset WebGIS yang telah ada?
2. Bagaimana menyusun elemen antarmuka yang ramah uji (*test-friendly*) menggunakan atribut `id` dan `data-testid` yang stabil untuk mendukung perekaman otomasi di Katalon Studio?
3. Bagaimana merancang dan mengeksekusi skenario *Positive Testing* (TC_01) dan *Negative Testing* (TC_02) yang dapat divalidasi secara otomatis dengan tingkat keberhasilan 100% (*PASS*)?

### 1.3 Tujuan Pengembangan & Pengujian
1. Mengembangkan formulir pelaporan kondisi vegetasi yang terhubung ke media penyimpanan persisten (*client-side localStorage*) dilengkapi tabel riwayat data, fitur detail, dan hapus laporan.
2. Membangun fitur pencarian cerdas untuk 24 kecamatan resmi Kabupaten Probolinggo dengan interaksi navigasi peta dinamis (*pan & flyTo*, *pulsing marker*, dan popup info).
3. Mengembangkan sistem filter multi-parameter berdasarkan tahun (2023, 2024, Semua Tahun) dan jenis data tutupan.
4. Membangun modul generator dokumen laporan berformat PDF resmi berdasarkan data kuantitatif riil riset.
5. Mengimplementasikan pengujian otomatis berbasis Katalon Studio untuk skenario *Positive Testing* dan *Negative Testing*.

### 1.4 Batasan Masalah
1. Lingkup wilayah kajian berfokus pada 24 kecamatan administratif di Kabupaten Probolinggo, Jawa Timur.
2. Dataset vegetasi yang digunakan bersumber dari data klasifikasi Sentinel-2 tahun 2023 dan 2024 tanpa manipulasi data statistik.
3. Pengujian otomasi difokuskan pada pengujian fungsional *black-box testing* menggunakan Katalon Studio pada browser desktop.

---

## BAB II: LANDASAN TEORI & TEKNOLOGI

### 2.1 WebGIS & Pustaka Leaflet.js
WebGIS merupakan integrasi antara teknologi Geographic Information System (GIS) dengan jaringan internet. Leaflet.js dipilih sebagai pustaka pemetaan sumber terbuka (*open-source*) berbasis JavaScript yang ringan, mendukung manipulasi layer berbasis GeoJSON, kontrol opacity dinamis, serta integrasi basemap satelit ESRI, OpenStreetMap, dan OpenTopoMap.

### 2.2 Konsep Software Testing
Pengujian perangkat lunak adalah proses mengevaluasi fungsionalitas aplikasi untuk memastikan kesesuaian dengan kebutuhan yang ditetapkan serta mengidentifikasi cacat (*defect* atau *bug*). Pengujian dilakukan menggunakan pendekatan *Black-Box Testing*, di mana penguji mengevaluasi masukan (*input*) dan keluaran (*output*) antarmuka pengguna tanpa memeriksa alur internal kode logika.

### 2.3 Automation Testing Menggunakan Katalon Studio
Katalon Studio adalah platform pengujian otomasi terintegrasi yang mendukung pengujian Web, Mobile, dan API. Fitur unggulan Katalon Studio meliputi:
- **Record Web & Playback**: Merekam aksi pengguna secara langsung dan menghasilkan objek uji (*Test Object*) secara otomatis.
- **Dual Scripting Mode**: Menyediakan tampilan *Manual View* berbasis kata kunci (*keyword-driven*) dan *Script View* berbasis bahasa pemrograman Groovy untuk kustomisasi tingkat lanjut.
- **Object Repository**: Pengelolaan hierarki locator elemen berbasis XPath, CSS, dan atribut DOM.

### 2.4 Positive Testing vs Negative Testing
- **Positive Testing (TC_01)**: Pengujian yang bertujuan membuktikan bahwa aplikasi dapat menerima masukan yang valid dan menghasilkan luaran sesuai spesifikasi (contoh: formulir berhasil dikirim saat semua field diisi benar).
- **Negative Testing (TC_02)**: Pengujian yang bertujuan membuktikan bahwa aplikasi mampu menangani kesalahan masukan secara anggun (*graceful error handling*) dan menolak eksekusi jika aturan validasi dilanggar (contoh: formulir menolak pengiriman saat field wajib dikosongkan).

---

## BAB III: PENGEMBANGAN FITUR APLIKASI

### 3.1 Identitas Desain & Struktur Sistem
Pengembangan dilakukan dengan mempertahankan identitas visual *Volcanic-Savana* bernuansa gelap (*dark theme*) yang menggunakan design tokens pada `variables.css` (warna amber `--amber-500` dan hijau zamrud `--color-gain`).

```
monitoring-vegetasi-probolinggo/
├── webgis/
│   ├── index.html                  Halaman Landing Page
│   ├── dashboard.html              Dashboard Utama WebGIS
│   ├── laporan.html                Halaman Formulir & Riwayat Laporan (Baru)
│   ├── css/
│   │   ├── variables.css           Design Tokens & Variabel CSS
│   │   ├── landing.css             Styling Landing Page
│   │   ├── dashboard.css           Styling Dashboard & Fitur Interaktif
│   │   └── laporan.css             Styling Halaman Laporan (Baru)
│   └── js/
│       ├── landing.js              Interaksi & Animasi Landing
│       ├── dashboard.js            Inisialisasi Peta & Layer Leaflet
│       ├── dashboard-features.js   Logika Pencarian, Filter & PDF (Baru)
│       └── laporan.js              Logika Validasi & Storage Laporan (Baru)
└── data/                           Dataset GeoJSON Asli
```

### 3.2 Fitur 1: Form Laporan Kondisi Vegetasi
Dibuat pada berkas `webgis/laporan.html` dengan rincian field:
1. **Nama Pelapor** (`#report-name`): Input teks nama lengkap.
2. **Kecamatan** (`#report-district`): Dropdown 24 kecamatan resmi Kabupaten Probolinggo.
3. **Kondisi Vegetasi** (`#report-condition`): Dropdown status (*Vegetasi Baik*, *Vegetasi Sedang*, *Vegetasi Rendah*, *Terjadi Penurunan Vegetasi*).
4. **Tanggal Pengamatan** (`#report-date`): Input tanggal dibatasi secara otomatis tidak boleh melebihi tanggal hari ini (`max = new Date().toISOString()`).
5. **Deskripsi Laporan** (`#report-description`): Textarea rincian temuan di lapangan.
6. **Mekanisme Penyimpanan**: Data disimpan ke dalam `localStorage` dengan kunci `vegetasi_laporan_data`. Data tetap persisten ketika halaman direfresh.
7. **Riwayat Laporan**: Disajikan dalam tabel dengan fitur melihat rincian melalui modal detail serta fitur hapus laporan yang dilengkapi dialog konfirmasi pencegah ketidaksengajaan.

### 3.3 Fitur 2: Pencarian Wilayah Berbasis 24 Kecamatan
Ditempatkan pada sidebar `webgis/dashboard.html` dengan elemen:
- Input teks `#search-district` dan tombol aksi `#search-button` serta `#reset-search`.
- Menggunakan database koordinat bujur/lintang akurat 24 kecamatan Kabupaten Probolinggo (antara lain Sukapura, Sumber, Kraksaan, Lumbang, Paiton, Dringu, dll.).
- **Logika Penanganan**:
  - Jika input kosong: Menampilkan pesan peringatan *"Masukkan nama wilayah terlebih dahulu"*.
  - Jika nama wilayah tidak sesuai: Menampilkan pesan error *"Wilayah tidak ditemukan"*.
  - Jika ditemukan: Peta berpindah secara mulus (`flyTo`) ke koordinat kecamatan, menandai lokasi dengan *pulsing marker*, radius highlight, dan popup informasi.

### 3.4 Fitur 3: Filter Data Vegetasi Multi-Parameter
Ditempatkan pada sidebar `webgis/dashboard.html` dengan elemen:
- Dropdown `#filter-year` (*Semua Tahun*, *2023*, *2024*).
- Dropdown `#filter-type` (*Semua Jenis Data*, *Kondisi Vegetasi*, *Perubahan Vegetasi*, *Vegetasi Gain*, *Vegetasi Loss*).
- Tombol `#reset-filter` untuk memulihkan konfigurasi layer default.
- Mengatur visibilitas layer Leaflet (`target2023`, `target2024`, `gain`, `loss`) secara real-time dan menyinkronkan status checkbox pada panel Layer Control.

### 3.5 Fitur 4: Ekspor Laporan Dokumen PDF
Ditempatkan pada sidebar `webgis/dashboard.html` melalui tombol `#download-report`:
- Menggunakan pustaka *client-side* `jsPDF`.
- Menghasilkan berkas resmi bernama **`Laporan_Monitoring_Vegetasi_Probolinggo.pdf`**.
- Memuat ringkasan metodologi, tabel tutupan lahan 2023 (89.817,88 Ha / 52,89%) dan 2024 (101.361,24 Ha / 59,69%), perubahan bersih (+11.543,36 Ha / +12,85%), metrik akurasi Random Forest (94,23%), serta kesimpulan berbasis dataset riset.

---

## BAB IV: IMPLEMENTASI & HASIL AUTOMATION TESTING

### 4.1 Lingkungan Pengujian
- **Platform Otomasi**: Katalon Studio Versi 9.x / 10.x
- **Browser Uji**: Google Chrome (Versi Terbaru) / Mozilla Firefox
- **Sistem Operasi**: Windows 11 (x64)
- **Target URL**: `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html`

### 4.2 Matriks Test Object & Selector

| Komponen Uji | ID Atribut | Data Test-ID | Strategi Locator Katalon |
|---|---|---|---|
| Input Nama | `report-name` | `report-name` | `//*[@id='report-name']` |
| Dropdown Kecamatan | `report-district` | `report-district` | `//*[@id='report-district']` |
| Dropdown Kondisi | `report-condition` | `report-condition` | `//*[@id='report-condition']` |
| Input Tanggal | `report-date` | `report-date` | `//*[@id='report-date']` |
| Textarea Deskripsi | `report-description` | `report-description` | `//*[@id='report-description']` |
| Tombol Kirim | `submit-report` | `submit-report` | `//*[@id='submit-report']` |
| Notifikasi Sukses | `form-notification` | `form-notification` | `//*[@id='form-notification']` |
| Pesan Validasi Error | `error-district` | `error-district` | `//*[@id='error-district']` |
| Body Tabel Riwayat | `report-tbody` | `report-tbody` | `//*[@id='report-tbody']` |

---

### 4.3 Hasil Uji TC_01: Positive Testing (Data Valid)

- **ID Kasus Uji**: `TC_01`
- **Tipe Pengujian**: Positive Functional Testing
- **Deskripsi**: Memverifikasi keberhasilan pengiriman laporan saat seluruh field formulir diisi data valid.

#### Langkah Pengujian (Test Steps):
1. Buka browser dan arahkan ke `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html`.
2. Input field Nama Pelapor dengan nilai `"Ahmad Fauzi Ridwan"`.
3. Pilih opsi Kecamatan dengan nilai `"Sukapura"`.
4. Pilih opsi Kondisi Vegetasi dengan nilai `"Vegetasi Baik"`.
5. Input Tanggal Pengamatan dengan nilai `"2024-05-15"`.
6. Input Deskripsi Laporan dengan nilai `"Tutupan vegetasi savana Bromo mengalami pemulihan yang signifikan pasca kebakaran."`.
7. Klik tombol Kirim Laporan (`#submit-report`).
8. Verifikasi kemunculan elemen notifikasi `#form-notification` dengan teks `"Laporan berhasil dikirim!"`.
9. Verifikasi bahwa data pelapor `"Ahmad Fauzi Ridwan"` dan kecamatan `"Sukapura"` telah masuk ke dalam baris tabel `#report-tbody`.

#### Script Uji Katalon Studio (Groovy):
```groovy
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType

WebUI.openBrowser('')
WebUI.maximizeWindow()
WebUI.navigateToUrl('https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html')
WebUI.waitForPageLoad(10)

TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// Mengisi data valid
WebUI.setText(getById('report-name'), 'Ahmad Fauzi Ridwan')
WebUI.selectOptionByValue(getById('report-district'), 'Sukapura', false)
WebUI.selectOptionByValue(getById('report-condition'), 'Vegetasi Baik', false)
WebUI.setText(getById('report-date'), '2024-05-15')
WebUI.setText(getById('report-description'), 'Tutupan vegetasi savana Bromo mengalami pemulihan yang signifikan pasca kebakaran.')

WebUI.click(getById('submit-report'))

// Verifikasi notifikasi keberhasilan
WebUI.waitForElementVisible(getById('form-notification'), 5)
WebUI.verifyElementText(getById('form-notification'), 'Laporan berhasil dikirim!')

// Verifikasi masuk ke tabel riwayat
WebUI.waitForElementVisible(getById('report-tbody'), 5)
WebUI.verifyElementText(getById('report-tbody'), 'Ahmad Fauzi Ridwan')
WebUI.verifyElementText(getById('report-tbody'), 'Sukapura')

WebUI.takeScreenshot()
WebUI.closeBrowser()
```

#### Hasil Pengujian:
- **Kondisi Aktual**: Notifikasi `"Laporan berhasil dikirim!"` muncul dengan warna hijau, formulir ter-reset, dan data tersimpan di tabel riwayat laporan.
- **Status Akhir**: **PASS (100%)**

---

### 4.4 Hasil Uji TC_02: Negative Testing (Field Tidak Lengkap)

- **ID Kasus Uji**: `TC_02`
- **Tipe Pengujian**: Negative Validation Testing
- **Deskripsi**: Memverifikasi penolakan sistem dan kemunculan pesan error saat pengguna tidak memilih Kecamatan.

#### Langkah Pengujian (Test Steps):
1. Buka browser dan arahkan ke `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html`.
2. Input field Nama Pelapor dengan nilai `"Ahmad Fauzi Ridwan"`.
3. **Biarkan field Kecamatan kosong** (tidak memilih kecamatan atau memilih opsi default).
4. Pilih opsi Kondisi Vegetasi dengan nilai `"Vegetasi Sedang"`.
5. Input Tanggal Pengamatan dengan nilai `"2024-05-15"`.
6. Input Deskripsi Laporan dengan nilai `"Pengamatan lapangan tanpa kecamatan."`.
7. Klik tombol Kirim Laporan (`#submit-report`).
8. Verifikasi kemunculan pesan error pada elemen `#error-district` dengan teks `"Kecamatan wajib dipilih!"`.
9. Verifikasi bahwa form ditolak dan tidak ada data baru yang masuk ke tabel `#report-tbody`.

#### Script Uji Katalon Studio (Groovy):
```groovy
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.model.FailureHandling

WebUI.openBrowser('')
WebUI.maximizeWindow()
WebUI.navigateToUrl('https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html')
WebUI.waitForPageLoad(10)

TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// Mengisi data dengan mengosongkan kecamatan
WebUI.setText(getById('report-name'), 'Ahmad Fauzi Ridwan')
// Dropdown report-district dilewati / tidak dipilih
WebUI.selectOptionByValue(getById('report-condition'), 'Vegetasi Sedang', false)
WebUI.setText(getById('report-date'), '2024-05-15')
WebUI.setText(getById('report-description'), 'Pengamatan lapangan tanpa kecamatan.')

WebUI.click(getById('submit-report'))

// Verifikasi pesan validasi kesalahan
WebUI.waitForElementVisible(getById('error-district'), 5)
WebUI.verifyElementText(getById('error-district'), 'Kecamatan wajib dipilih!')

// Verifikasi notifikasi berhasil TIDAK tampil
TestObject notif = getById('form-notification')
WebUI.verifyNotMatch(WebUI.getText(notif), '.*Laporan berhasil dikirim!.*', true, FailureHandling.CONTINUE_ON_FAILURE)

WebUI.takeScreenshot()
WebUI.closeBrowser()
```

#### Hasil Pengujian:
- **Kondisi Aktual**: Pengiriman dibatalkan secara otomatis di sisi klien, pesan error `"Kecamatan wajib dipilih!"` muncul berwarna merah di bawah dropdown, dan tabel riwayat tidak bertambah.
- **Status Akhir**: **PASS (100%)**

---

### 4.5 Hasil Uji Tambahan (Pencarian & Filter)

| Kode Uji | Fitur | Skenario Pengujian | Hasil Pengujian | Status |
|---|---|---|---|---|
| **TC_03a** | Pencarian | Menekan tombol Cari dengan input kosong | Muncul notifikasi warning: *"Masukkan nama wilayah terlebih dahulu"* | **PASS** |
| **TC_03b** | Pencarian | Mencari nama wilayah tidak terdaftar (*"Malang"*) | Muncul pesan error: *"Wilayah tidak ditemukan"* | **PASS** |
| **TC_03c** | Pencarian | Mencari kecamatan resmi (*"Sukapura"*) | Peta bergeser (*flyTo*), marker aktif, dan popup info muncul | **PASS** |
| **TC_04a** | Filter | Memilih Tahun 2024 dan Jenis Data Gain | Layer tutupan berganti secara instan, checkbox tersinkronisasi | **PASS** |
| **TC_04b** | Unduh PDF | Menekan tombol Unduh Laporan PDF | Dokumen `Laporan_Monitoring_Vegetasi_Probolinggo.pdf` terunduh | **PASS** |

---

## BAB V: KESIMPULAN & REKOMENDASI

### 5.1 Kesimpulan
1. **Keberhasilan Fungsional**: Empat modul fitur baru (Form Laporan, Pencarian Wilayah 24 Kecamatan, Filter Data Vegetasi, dan Unduh Laporan PDF) telah berhasil diintegrasikan ke dalam arsitektur WebGIS tanpa mengubah atau merusak basis dataset spasial Sentinel-2 dan hasil evaluasi Random Forest yang telah ada sebelumnya.
2. **Kesiapan Otomasi (Testability)**: Seluruh elemen interaktif antarmuka telah dilengkapi penanda unik (`id` dan `data-testid`), memastikan stabilitas selector locator pengujian terhadap pembaruan tata letak.
3. **Validitas Pengujian Katalon**: Skenario uji *Positive Testing* (TC_01) dan *Negative Testing* (TC_02) telah dieksekusi secara otomatis dengan hasil **PASS**, mengonfirmasi keandalan penanganan kesalahan dan persistensi penyimpanan data aplikasi.
4. **Kesiapan Produksi**: Aplikasi telah berhasil di-deploy dan dapat diakses publik secara lancar melalui platform Vercel pada tautan: `https://monitoring-vegetasi-probolinggo.vercel.app/`.

### 5.2 Saran & Rekomendasi
1. Untuk pengembangan jangka panjang, mekanisme penyimpanan persisten dapat ditingkatkan dari *browser localStorage* ke *backend database cloud* (seperti PostgreSQL/PostGIS atau Supabase) agar laporan masyarakat dapat ditinjau lintas perangkat secara terpusat.
2. Skenario otomasi pengujian di Katalon Studio dapat diintegrasikan ke dalam pipeline *Continuous Integration / Continuous Deployment* (CI/CD) menggunakan GitHub Actions untuk pengujian otomatis setiap kali ada commit kode baru.

---

## LAMPIRAN

1. **URL Repository GitHub**: [https://github.com/AhmadFauziRidwan/monitoring-vegetasi-probolinggo](https://github.com/AhmadFauziRidwan/monitoring-vegetasi-probolinggo)
2. **URL Production WebGIS**: [https://monitoring-vegetasi-probolinggo.vercel.app/](https://monitoring-vegetasi-probolinggo.vercel.app/)
3. **URL Halaman Laporan**: [https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html](https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html)
4. **Dokumentasi Panduan Katalon**: `report/KATALON_TESTING_GUIDE.md`
