# PANDUAN AUTOMATION TESTING KATALON STUDIO
## Website Monitoring Vegetasi Probolinggo

Dokumen ini disusun untuk mendukung tugas mata kuliah **Software Testing / Quality Assurance** menggunakan **Katalon Studio**. Seluruh elemen pada website telah dilengkapi atribut `id`, `name`, dan `data-testid` yang unik serta stabil untuk mendukung fitur **Record Web**, **Manual Mode**, maupun **Script Mode (Groovy)**.

---

## 1. URL Pengujian

- **URL Produksi (Live Vercel)**: `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html`
- **URL Dashboard**: `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/dashboard.html`
- **URL Server Lokal**: `http://localhost:8000/webgis/laporan.html`

---

## 2. Daftar Selector & Test Object

| Nama Komponen | Selector ID | Selector XPath Rekomendasi | Selector CSS |
|---|---|---|---|
| Input Nama Pelapor | `report-name` | `//*[@id='report-name']` | `#report-name` |
| Dropdown Kecamatan | `report-district` | `//*[@id='report-district']` | `#report-district` |
| Dropdown Kondisi | `report-condition` | `//*[@id='report-condition']` | `#report-condition` |
| Input Tanggal Pengamatan | `report-date` | `//*[@id='report-date']` | `#report-date` |
| Textarea Deskripsi | `report-description` | `//*[@id='report-description']` | `#report-description` |
| Tombol Kirim Laporan | `submit-report` | `//*[@id='submit-report']` | `#submit-report` |
| Tombol Reset Form | `reset-report` | `//*[@id='reset-report']` | `#reset-report` |
| Notifikasi Berhasil | `form-notification` | `//*[@id='form-notification']` | `#form-notification` |
| Pesan Error Kecamatan | `error-district` | `//*[@id='error-district']` | `#error-district` |
| Tabel Riwayat Laporan | `report-tbody` | `//*[@id='report-tbody']` | `#report-tbody` |
| Input Cari Wilayah | `search-district` | `//*[@id='search-district']` | `#search-district` |
| Tombol Cari Wilayah | `search-button` | `//*[@id='search-button']` | `#search-button` |
| Tombol Reset Pencarian | `reset-search` | `//*[@id='reset-search']` | `#reset-search` |
| Hasil Pencarian | `search-result` | `//*[@id='search-result']` | `#search-result` |
| Filter Tahun | `filter-year` | `//*[@id='filter-year']` | `#filter-year` |
| Filter Jenis Data | `filter-type` | `//*[@id='filter-type']` | `#filter-type` |
| Tombol Reset Filter | `reset-filter` | `//*[@id='reset-filter']` | `#reset-filter` |
| Tombol Unduh Laporan | `download-report` | `//*[@id='download-report']` | `#download-report` |

---

## 3. Skenario Pengujian Utama

### TC_01: Positive Testing – Pengiriman Laporan dengan Data Valid

#### Tujuan:
Memastikan sistem dapat menerima dan menyimpan laporan kondisi vegetasi apabila seluruh field yang dimasukkan valid, menampilkan notifikasi keberhasilan, dan menambahkan data ke tabel riwayat laporan secara persisten.

#### Script Mode Katalon Studio (Groovy):
```groovy
import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import static com.kms.katalon.core.testobject.ObjectRepository.findWindowsObject
import com.kms.katalon.core.checkpoint.Checkpoint as Checkpoint
import com.kms.katalon.core.cucumber.keyword.CucumberBuiltinKeywords as CucumberKW
import com.kms.katalon.core.mobile.keyword.MobileBuiltInKeywords as Mobile
import com.kms.katalon.core.model.FailureHandling as FailureHandling
import com.kms.katalon.core.testcase.TestCase as TestCase
import com.kms.katalon.core.testdata.TestData as TestData
import com.kms.katalon.core.testobject.TestObject as TestObject
import com.kms.katalon.core.webservice.keyword.WSBuiltInKeywords as WS
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.windows.keyword.WindowsBuiltinKeywords as Windows
import internal.GlobalVariable as GlobalVariable
import org.openqa.selenium.Keys as Keys
import com.kms.katalon.core.testobject.ConditionType

// 1. Inisialisasi Browser
WebUI.openBrowser('')
WebUI.maximizeWindow()

// 2. Akses Halaman Laporan Vegetasi
String url = 'https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html'
WebUI.navigateToUrl(url)
WebUI.waitForPageLoad(10)

// 3. Helper untuk membuat TestObject secara dinamis via ID
TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// 4. Input Seluruh Data Valid
WebUI.setText(getById('report-name'), 'Ahmad Fauzi Ridwan')
WebUI.selectOptionByValue(getById('report-district'), 'Sukapura', false)
WebUI.selectOptionByValue(getById('report-condition'), 'Vegetasi Baik', false)
WebUI.setText(getById('report-date'), '2024-05-15')
WebUI.setText(getById('report-description'), 'Tutupan vegetasi savana Bromo mengalami pemulihan pasca kebakaran September 2023.')

// 5. Tangkap Screenshot Sebelum Submit
WebUI.takeScreenshot()

// 6. Klik Tombol Kirim Laporan
WebUI.click(getById('submit-report'))

// 7. Verifikasi Notifikasi Keberhasilan
WebUI.waitForElementVisible(getById('form-notification'), 5)
WebUI.verifyElementText(getById('form-notification'), 'Laporan berhasil dikirim!')

// 8. Verifikasi Data Masuk ke Tabel Riwayat
WebUI.waitForElementVisible(getById('report-tbody'), 5)
WebUI.verifyElementText(getById('report-tbody'), 'Ahmad Fauzi Ridwan', FailureHandling.CONTINUE_ON_FAILURE)
WebUI.verifyElementText(getById('report-tbody'), 'Sukapura', FailureHandling.CONTINUE_ON_FAILURE)

// 9. Tangkap Screenshot Hasil Berhasil
WebUI.takeScreenshot()

// 10. Tutup Browser
WebUI.closeBrowser()
```

---

### TC_02: Negative Testing – Pengiriman Laporan dengan Data Tidak Lengkap

#### Tujuan:
Memastikan sistem menolak pengiriman formulir jika pengguna mengosongkan field wajib Kecamatan, menampilkan pesan validasi `"Kecamatan wajib dipilih!"`, dan memastikan data tidak masuk ke tabel riwayat.

#### Script Mode Katalon Studio (Groovy):
```groovy
import static com.kms.katalon.core.checkpoint.CheckpointFactory.findCheckpoint
import static com.kms.katalon.core.testcase.TestCaseFactory.findTestCase
import static com.kms.katalon.core.testdata.TestDataFactory.findTestData
import static com.kms.katalon.core.testobject.ObjectRepository.findTestObject
import com.kms.katalon.core.model.FailureHandling as FailureHandling
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType

// 1. Inisialisasi Browser
WebUI.openBrowser('')
WebUI.maximizeWindow()

// 2. Akses Halaman Laporan Vegetasi
String url = 'https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html'
WebUI.navigateToUrl(url)
WebUI.waitForPageLoad(10)

// Helper TestObject
TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// 3. Input Data dengan KECAMATAN DIKOSONGKAN
WebUI.setText(getById('report-name'), 'Ahmad Fauzi Ridwan')
// Field report-district TIDAK DIPILIH (dibiarkan nilai default kosong)
WebUI.selectOptionByValue(getById('report-condition'), 'Vegetasi Sedang', false)
WebUI.setText(getById('report-date'), '2024-05-15')
WebUI.setText(getById('report-description'), 'Pengamatan tutupan vegetasi tanpa memilih kecamatan.')

// 4. Klik Tombol Kirim Laporan
WebUI.click(getById('submit-report'))

// 5. Verifikasi Pesan Error Validasi Muncul
WebUI.waitForElementVisible(getById('error-district'), 5)
WebUI.verifyElementText(getById('error-district'), 'Kecamatan wajib dipilih!')

// 6. Verifikasi Notifikasi Sukses TIDAK Muncul
TestObject notif = getById('form-notification')
// Pastikan tidak menampilkan pesan sukses
WebUI.verifyNotMatch(WebUI.getText(notif), '.*Laporan berhasil dikirim!.*', true, FailureHandling.CONTINUE_ON_FAILURE)

// 7. Ambil Screenshot Bukti Uji Validasi
WebUI.takeScreenshot()

// 8. Tutup Browser
WebUI.closeBrowser()
```

---

## 4. Skenario Pengujian Tambahan (Dashboard)

### TC_03: Pencarian Kecamatan di WebGIS
```groovy
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType

WebUI.openBrowser('')
WebUI.maximizeWindow()
WebUI.navigateToUrl('https://monitoring-vegetasi-probolinggo.vercel.app/webgis/dashboard.html')

TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// Skenario A: Input kosong
WebUI.click(getById('search-button'))
WebUI.verifyElementText(getById('search-result'), 'Masukkan nama wilayah terlebih dahulu')

// Skenario B: Wilayah tidak ada
WebUI.setText(getById('search-district'), 'Malang')
WebUI.click(getById('search-button'))
WebUI.verifyElementText(getById('search-result'), 'Wilayah tidak ditemukan')

// Skenario C: Wilayah valid (Sukapura)
WebUI.setText(getById('search-district'), 'Sukapura')
WebUI.click(getById('search-button'))
WebUI.verifyElementVisible(getById('search-result'))
WebUI.verifyMatch(WebUI.getText(getById('search-result')), '.*Kecamatan Sukapura.*', true)

WebUI.takeScreenshot()
WebUI.closeBrowser()
```

### TC_04: Filter Data Vegetasi & Unduh Laporan PDF
```groovy
import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType

WebUI.openBrowser('')
WebUI.maximizeWindow()
WebUI.navigateToUrl('https://monitoring-vegetasi-probolinggo.vercel.app/webgis/dashboard.html')

TestObject getById(String id) {
    TestObject to = new TestObject(id)
    to.addProperty('id', ConditionType.EQUALS, id)
    return to
}

// 1. Terapkan Filter Tahun 2024 dan Jenis Data Gain
WebUI.selectOptionByValue(getById('filter-year'), '2024', false)
WebUI.selectOptionByValue(getById('filter-type'), 'gain', false)
WebUI.delay(2)

// 2. Klik Reset Filter
WebUI.click(getById('reset-filter'))
WebUI.delay(1)

// 3. Klik Unduh Laporan PDF
WebUI.click(getById('download-report'))
WebUI.delay(3) // Tunggu proses generasi PDF

WebUI.takeScreenshot()
WebUI.closeBrowser()
```

---

## 5. Tips Eksekusi di Katalon Studio

1. **Record Web**:
   - Klik ikon **Record Web** pada toolbar Katalon Studio.
   - Masukkan URL: `https://monitoring-vegetasi-probolinggo.vercel.app/webgis/laporan.html`.
   - Pilih browser (Chrome / Edge / Firefox).
   - Lakukan interaksi sesuai langkah TC_01 atau TC_02.
   - Klik **Save Script** dan simpan objek ke dalam folder Object Repository.
2. **Validasi Element**:
   - Selalu gunakan assert/verify pada elemen `form-notification` untuk status sukses dan `error-district` untuk status validasi gagal.
3. **Execution Report**:
   - Setelah menjalankan test suite, buka tab **Reports** di Katalon Studio untuk mengekspor laporan pengujian berformat PDF/HTML sebagai lampiran laporan tugas.
