/* ============================================
   DASHBOARD FEATURES — JavaScript
   Monitoring Vegetasi Bromo (Kabupaten Probolinggo)
   1. Pencarian Wilayah (24 Kecamatan)
   2. Filter Data Vegetasi (Tahun & Jenis Data)
   3. Unduh Laporan PDF (jsPDF)
   4. Integrasi Navigasi & Laporan
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initSearchDistrict();
  initFilterVegetasi();
  initDownloadReport();
  initQuickNavigation();
  updateLaporanTabSummary();
});

/* ============================================
   1. FITUR PENCARIAN WILAYAH
   24 Kecamatan Resmi Kabupaten Probolinggo
   ============================================ */

const PROBOLINGGO_DISTRICTS = [
  {
    name: 'Bantaran',
    lat: -7.8465,
    lng: 113.1972,
    zoom: 13,
    type: 'Dataran Rendah & Perbukitan',
    desc: 'Wilayah pertanian tanaman pangan dan perkebunan rakyat di bagian barat-tengah Probolinggo.'
  },
  {
    name: 'Banyuanyar',
    lat: -7.8285,
    lng: 113.2985,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Kawasan sentra pertanian padi, palawija, dan tembakau di Probolinggo bagian tengah.'
  },
  {
    name: 'Besuk',
    lat: -7.7712,
    lng: 113.4832,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Wilayah pertanian produktif dan pemukiman di kawasan timur Kabupaten Probolinggo.'
  },
  {
    name: 'Dringu',
    lat: -7.7735,
    lng: 113.2558,
    zoom: 13,
    type: 'Pesisir & Dataran Rendah',
    desc: 'Sentra bawang merah nasional dan kawasan pesisir Selat Madura berbatasan dengan Kota Probolinggo.'
  },
  {
    name: 'Gading',
    lat: -7.8765,
    lng: 113.4352,
    zoom: 13,
    type: 'Perbukitan & Dataran Tinggi',
    desc: 'Wilayah perkebunan kopi, cengkeh, dan hutan lindung di lereng Pegunungan Hyang-Argopuro.'
  },
  {
    name: 'Gending',
    lat: -7.7785,
    lng: 113.3125,
    zoom: 13,
    type: 'Pesisir & Dataran Rendah',
    desc: 'Kawasan pesisir pantai utara dengan tambak dan pertanian lahan basah.'
  },
  {
    name: 'Kotaanyar',
    lat: -7.7542,
    lng: 113.5185,
    zoom: 13,
    type: 'Dataran Rendah & Perbukitan',
    desc: 'Kawasan pertanian lahan kering dan perkebunan rakyat di bagian timur laut.'
  },
  {
    name: 'Kraksaan',
    lat: -7.7592,
    lng: 113.4178,
    zoom: 13,
    type: 'Pusat Pemerintahan',
    desc: 'Ibukota dan pusat administrasi Kabupaten Probolinggo dengan aktivitas perkotaan dan agrobisnis.'
  },
  {
    name: 'Krejengan',
    lat: -7.8012,
    lng: 113.4125,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Sentra pertanian pangan dan tebu yang dialiri Sungai Pekalen.'
  },
  {
    name: 'Krucil',
    lat: -7.9254,
    lng: 113.5245,
    zoom: 13,
    type: 'Pegunungan & Hutan',
    desc: 'Kawasan agro-wisata dataran tinggi lereng Gunung Argopuro, sentra susu perah dan kopi.'
  },
  {
    name: 'Kuripan',
    lat: -7.8765,
    lng: 113.1652,
    zoom: 13,
    type: 'Perbukitan Lereng Bromo',
    desc: 'Kawasan perbukitan transisi menuju Tengger dengan tutupan vegetasi hutan campuran.'
  },
  {
    name: 'Leces',
    lat: -7.8342,
    lng: 113.2425,
    zoom: 13,
    type: 'Koridor Industri & Pertanian',
    desc: 'Wilayah simpul transportasi selatan Probolinggo dengan industri dan pertanian tebu.'
  },
  {
    name: 'Lumbang',
    lat: -7.8325,
    lng: 113.0652,
    zoom: 13,
    type: 'Lereng Gunung Bromo',
    desc: 'Pintu gerbang wisata Air Terjun Madakaripura dan kawasan hutan lindung pegunungan.'
  },
  {
    name: 'Maron',
    lat: -7.8325,
    lng: 113.3525,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Pusat perdagangan regional dan sentra komoditas tembakau serta palawija.'
  },
  {
    name: 'Paiton',
    lat: -7.7125,
    lng: 113.5245,
    zoom: 13,
    type: 'Pesisir & Objek Vital',
    desc: 'Kawasan pesisir Selat Madura lokasi Kompleks PLTU Paiton dan perikanan tangkap.'
  },
  {
    name: 'Pajarakan',
    lat: -7.7652,
    lng: 113.3725,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Wilayah agro-industri dengan keberadaan Pabrik Gula Gending/Pajarakan dan persawahan.'
  },
  {
    name: 'Pakuniran',
    lat: -7.7945,
    lng: 113.5425,
    zoom: 13,
    type: 'Perbukitan Timur',
    desc: 'Kawasan perbukitan dan hutan kemasyarakatan di timur Probolinggo berbatasan Situbondo.'
  },
  {
    name: 'Sukapura',
    lat: -7.9245,
    lng: 112.9825,
    zoom: 12,
    type: 'Kawasan Bromo / Savana TNBTS',
    desc: 'Wilayah utama pemantauan vegetasi! Meliputi kawasan savana Bromo, lautan pasir, dan hutan pegunungan yang terdampak kebakaran September 2023.'
  },
  {
    name: 'Sumber',
    lat: -7.9125,
    lng: 113.1125,
    zoom: 13,
    type: 'Dataran Tinggi Tengger',
    desc: 'Kawasan pertanian sayuran dataran tinggi lereng Bromo dengan topografi berbukit curam.'
  },
  {
    name: 'Sumberasih',
    lat: -7.7625,
    lng: 113.1652,
    zoom: 13,
    type: 'Pesisir Barat',
    desc: 'Kawasan pantai barat berbatasan dengan Kabupaten Pasuruan dan sentra mangrove.'
  },
  {
    name: 'Tegalsiwalan',
    lat: -7.8425,
    lng: 113.2752,
    zoom: 13,
    type: 'Dataran Rendah',
    desc: 'Wilayah pertanian tebu dan palawija yang subur di selatan kota.'
  },
  {
    name: 'Tiris',
    lat: -7.9352,
    lng: 113.4425,
    zoom: 13,
    type: 'Danau Vulkanik & Hutan',
    desc: 'Kawasan eko-wisata Ranu Segaran, sumber air panas, dan hutan lindung lereng Lemongan.'
  },
  {
    name: 'Tongas',
    lat: -7.7425,
    lng: 113.1052,
    zoom: 13,
    type: 'Pesisir Barat & Agrowisata',
    desc: 'Pintu masuk barat Kabupaten Probolinggo dari arah Surabaya/Pasuruan.'
  },
  {
    name: 'Wonomerto',
    lat: -7.8025,
    lng: 113.1752,
    zoom: 13,
    type: 'Perbukitan Rendah',
    desc: 'Wilayah pertanian hortikultura dan perkebunan mangga Probolinggo yang khas.'
  }
];

let searchMarker = null;
let searchCircle = null;

function initSearchDistrict() {
  const searchInput = document.getElementById('search-district');
  const searchBtn = document.getElementById('search-button');
  const resetBtn = document.getElementById('reset-search');
  const resultContainer = document.getElementById('search-result');

  if (!searchInput || !searchBtn) return;

  // Search on button click
  searchBtn.addEventListener('click', performSearch);

  // Search on Enter key
  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      performSearch();
    }
  });

  // Reset button
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchResult();
      removeSearchMarker();
      
      // Reset view to boundary
      if (window._leafletMap) {
        if (typeof layers !== 'undefined' && layers.boundary) {
          window._leafletMap.fitBounds(layers.boundary.getBounds(), { padding: [30, 30] });
        } else {
          window._leafletMap.setView([-7.94, 113.1], 10);
        }
      }
    });
  }

  function performSearch() {
    const query = searchInput.value.trim();
    
    // 1. Validasi input kosong
    if (!query) {
      showSearchResult('Masukkan nama wilayah terlebih dahulu', 'warning');
      removeSearchMarker();
      return;
    }

    // 2. Cari kecamatan (case-insensitive substring)
    const normalizedQuery = query.toLowerCase().replace(/kecamatan\s*/i, '').trim();
    const match = PROBOLINGGO_DISTRICTS.find(d => 
      d.name.toLowerCase() === normalizedQuery ||
      d.name.toLowerCase().includes(normalizedQuery) ||
      normalizedQuery.includes(d.name.toLowerCase())
    );

    // 3. Jika tidak ditemukan
    if (!match) {
      showSearchResult('Wilayah tidak ditemukan', 'error');
      removeSearchMarker();
      return;
    }

    // 4. Jika ditemukan: tampilkan informasi & arahkan peta
    showSearchResultSuccess(match);
    focusMapToDistrict(match);
  }

  function showSearchResult(message, type) {
    if (!resultContainer) return;
    resultContainer.className = 'search-result has-content search-result--' + type;
    resultContainer.innerHTML = message;
  }

  function showSearchResultSuccess(district) {
    if (!resultContainer) return;
    resultContainer.className = 'search-result has-content search-result--success';
    resultContainer.innerHTML = 
      '<div class="search-result__title">📍 Kecamatan ' + district.name + '</div>' +
      '<div class="search-result__detail">' +
        '<strong>Karakteristik:</strong> ' + district.type + '<br>' +
        district.desc + '<br>' +
        '<span style="color:var(--text-tertiary); font-family:var(--font-mono); font-size:10px;">Koordinat: ' + district.lat.toFixed(4) + ', ' + district.lng.toFixed(4) + '</span>' +
      '</div>';
  }

  function clearSearchResult() {
    if (!resultContainer) return;
    resultContainer.className = 'search-result';
    resultContainer.innerHTML = '';
  }

  function focusMapToDistrict(district) {
    const map = window._leafletMap;
    if (!map) return;

    // Switch to map tab first if not active
    if (typeof switchTab === 'function') {
      switchTab('tab-map');
    }

    // Smoothly fly to coordinates
    map.flyTo([district.lat, district.lng], district.zoom, {
      duration: 1.2,
      easeLinearity: 0.25
    });

    // Remove previous marker
    removeSearchMarker();

    // Add marker with pulsing ring
    const customIcon = L.divIcon({
      className: 'district-search-pin',
      html: '<div class="district-marker-pulse"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    searchMarker = L.marker([district.lat, district.lng], { icon: customIcon }).addTo(map);

    // Add highlight circle
    searchCircle = L.circle([district.lat, district.lng], {
      color: '#F59E0B',
      fillColor: '#F59E0B',
      fillOpacity: 0.15,
      radius: 3500,
      weight: 2,
      dashArray: '4, 4'
    }).addTo(map);

    // Popup
    const popupContent = 
      '<div class="popup-title" style="color:var(--amber-400);">📍 Kec. ' + district.name + '</div>' +
      '<div class="popup-info">' +
        '<strong>Tipe Wilayah:</strong> ' + district.type + '<br>' +
        '<strong>Keterangan:</strong> ' + district.desc + '<br>' +
        '<strong>Koordinat:</strong> ' + district.lat.toFixed(4) + ', ' + district.lng.toFixed(4) +
      '</div>';

    searchMarker.bindPopup(popupContent, { className: 'custom-popup' }).openPopup();
  }

  function removeSearchMarker() {
    const map = window._leafletMap;
    if (!map) return;
    if (searchMarker) {
      map.removeLayer(searchMarker);
      searchMarker = null;
    }
    if (searchCircle) {
      map.removeLayer(searchCircle);
      searchCircle = null;
    }
  }
}

/* ============================================
   2. FITUR FILTER DATA VEGETASI
   Filter Tahun (2023, 2024, Semua)
   Filter Jenis Data (Kondisi, Perubahan, Gain, Loss)
   ============================================ */

function initFilterVegetasi() {
  const filterYear = document.getElementById('filter-year');
  const filterType = document.getElementById('filter-type');
  const resetBtn = document.getElementById('reset-filter');
  const statusArea = document.getElementById('filter-status-area');

  if (!filterYear || !filterType) return;

  filterYear.addEventListener('change', applyVegetationFilter);
  filterType.addEventListener('change', applyVegetationFilter);

  if (resetBtn) {
    resetBtn.addEventListener('click', resetVegetationFilter);
  }

  function applyVegetationFilter() {
    const year = filterYear.value; // 'all', '2023', '2024'
    const type = filterType.value; // 'all', 'kondisi', 'perubahan', 'gain', 'loss'

    const map = window._leafletMap;
    if (!map || typeof layers === 'undefined') return;

    // Determine target visibility for each layer
    // Available layers: boundary, target2023, target2024, gain, loss
    let show2023 = false;
    let show2024 = false;
    let showGain = false;
    let showLoss = false;

    if (type === 'all') {
      if (year === '2023') {
        show2023 = true;
      } else if (year === '2024') {
        show2024 = true;
      } else {
        // Semua Tahun + Semua Jenis: default comparison view
        showGain = true;
        showLoss = true;
      }
    } else if (type === 'kondisi') {
      if (year === '2023') {
        show2023 = true;
      } else if (year === '2024') {
        show2024 = true;
      } else {
        show2023 = true;
        show2024 = true;
      }
    } else if (type === 'perubahan') {
      showGain = true;
      showLoss = true;
    } else if (type === 'gain') {
      showGain = true;
    } else if (type === 'loss') {
      showLoss = true;
    }

    // Apply visibility to map & sync checkboxes
    toggleLayerVisibility('target2023', show2023);
    toggleLayerVisibility('target2024', show2024);
    toggleLayerVisibility('gain', showGain);
    toggleLayerVisibility('loss', showLoss);

    // Update status badge
    updateFilterBadge(year, type);
  }

  function toggleLayerVisibility(layerId, visible) {
    const map = window._leafletMap;
    if (!map || typeof layers === 'undefined') return;

    const layer = layers[layerId];
    const cb = document.getElementById('layer-' + layerId);

    if (layer) {
      if (visible) {
        if (!map.hasLayer(layer)) {
          layer.addTo(map);
        }
      } else {
        if (map.hasLayer(layer)) {
          map.removeLayer(layer);
        }
      }
    }

    if (cb) {
      cb.checked = visible;
    }
  }

  function resetVegetationFilter() {
    filterYear.value = 'all';
    filterType.value = 'all';

    // Default configuration: Boundary ON, Gain ON, Loss ON, Target2023 OFF, Target2024 OFF
    toggleLayerVisibility('target2023', false);
    toggleLayerVisibility('target2024', false);
    toggleLayerVisibility('gain', true);
    toggleLayerVisibility('loss', true);

    if (statusArea) {
      statusArea.innerHTML = '';
    }
  }

  function updateFilterBadge(year, type) {
    if (!statusArea) return;

    if (year === 'all' && type === 'all') {
      statusArea.innerHTML = '';
      return;
    }

    const yearLabel = year === 'all' ? 'Semua Tahun' : 'Tahun ' + year;
    const typeLabelMap = {
      all: 'Semua Jenis',
      kondisi: 'Kondisi Tutupan',
      perubahan: 'Perubahan (Gain & Loss)',
      gain: 'Vegetasi Gain',
      loss: 'Vegetasi Loss'
    };
    const typeLabel = typeLabelMap[type] || type;

    statusArea.innerHTML = 
      '<div class="filter-status-badge">' +
        '<span>✓ Filter Aktif: ' + yearLabel + ' · ' + typeLabel + '</span>' +
      '</div>';
  }
}

/* ============================================
   3. FITUR UNDUH LAPORAN PDF (jsPDF)
   Format: Laporan_Monitoring_Vegetasi_Probolinggo.pdf
   Data riil dari change_stats.json & insight.json
   ============================================ */

function initDownloadReport() {
  const downloadBtn = document.getElementById('download-report');
  const statusEl = document.getElementById('download-status');

  if (!downloadBtn) return;

  downloadBtn.addEventListener('click', generatePDFReport);

  async function generatePDFReport() {
    downloadBtn.disabled = true;
    if (statusEl) statusEl.textContent = 'Membuat dokumen PDF...';

    try {
      // Ensure jsPDF is available
      const { jsPDF } = window.jspdf || {};
      if (!jsPDF) {
        throw new Error('Pustaka jsPDF tidak ditemukan.');
      }

      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const primaryColor = [28, 20, 16];     // #1C1410
      const accentAmber = [217, 119, 6];     // #D97706
      const lightBg = [248, 245, 240];
      const darkText = [36, 21, 9];
      const mutedText = [122, 107, 93];

      let yPos = 15;

      // ---- HEADER BANNER ----
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 38, 'F');

      // Accent gold strip
      doc.setFillColor(accentAmber[0], accentAmber[1], accentAmber[2]);
      doc.rect(0, 36, 210, 2, 'F');

      // Header Text
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(15);
      doc.text('LAPORAN MONITORING VEGETASI KAWASAN BROMO', 14, 16);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(245, 158, 11);
      doc.text('KABUPATEN PROBOLINGGO · SENTINEL-2 · RANDOM FOREST · 2023–2024', 14, 23);

      doc.setTextColor(200, 190, 180);
      doc.setFontSize(8);
      const todayFormatted = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });
      doc.text('Tanggal Pembuatan: ' + todayFormatted + ' | Sumber: Google Earth Engine & WebGIS', 14, 30);

      yPos = 48;

      // Helper function for Section Titles
      function addSectionTitle(title) {
        doc.setFillColor(accentAmber[0], accentAmber[1], accentAmber[2]);
        doc.rect(14, yPos - 1, 3, 6, 'F');
        doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(title, 20, yPos + 4);
        yPos += 10;
      }

      // Helper for key-value table
      function addKeyValueRow(label, value, isHighlight = false) {
        if (isHighlight) {
          doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
          doc.rect(14, yPos - 3, 182, 6, 'F');
        }
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
        doc.text(label, 16, yPos + 1);

        doc.setFont('helvetica', 'bold');
        doc.setTextColor(darkText[0], darkText[1], darkText[2]);
        doc.text(value, 120, yPos + 1);
        yPos += 6;
      }

      // ---- 1. RINGKASAN WILAYAH & METODE ----
      addSectionTitle('1. Profil Kajian & Metodologi');
      addKeyValueRow('Wilayah Studi', 'Kabupaten Probolinggo, Jawa Timur');
      addKeyValueRow('Luas Wilayah Total', '169.616,65 Ha (1.696,17 km²)', true);
      addKeyValueRow('Sensor Citra Satelit', 'Sentinel-2 Level-2A (Surface Reflectance, Resolusi 10m)');
      addKeyValueRow('Model Klasifikasi', 'Random Forest (100 Decision Trees, ee.Classifier)');
      addKeyValueRow('Sampel Ground Truth', '360 Titik Lapangan (180 titik 2023 & 180 titik 2024)', true);
      addKeyValueRow('Data Split (Train : Test)', '70:30 (256 data latih : 104 data uji)');

      yPos += 4;

      // ---- 2. STATISTIK TUTUPAN VEGETASI 2023 & 2024 ----
      addSectionTitle('2. Tutupan Vegetasi Tahun 2023 & 2024');
      addKeyValueRow('Luas Vegetasi 2023', '89.817,88 Ha (898,18 km²) · 52,89% luas wilayah', true);
      addKeyValueRow('Luas Vegetasi 2024', '101.361,24 Ha (1.013,61 km²) · 59,69% luas wilayah', true);
      addKeyValueRow('Perubahan Bersih (Net Change)', '+11.543,36 Ha (+115,43 km²) · Naik +12,85%', true);
      addKeyValueRow('Vegetasi Gain (Bertambah)', '23.190,61 Ha (231,91 km²)');
      addKeyValueRow('Vegetasi Loss (Berkurang)', '11.647,25 Ha (116,47 km²)');
      addKeyValueRow('Tetap Vegetasi (Persisten)', '78.170,63 Ha (781,71 km²)', true);

      yPos += 4;

      // ---- 3. EVALUASI AKURASI MODEL ----
      addSectionTitle('3. Evaluasi Akurasi Model Random Forest');
      addKeyValueRow('Overall Accuracy', '94,23% (50 TN + 48 TP dari 104 uji)', true);
      addKeyValueRow('Precision (Kelas Vegetasi)', '97,96%');
      addKeyValueRow('Recall (Sensitivitas)', '90,57%');
      addKeyValueRow('F1-Score', '94,12%', true);
      addKeyValueRow('Kesalahan Klasifikasi', '6 sampel (1 False Positive, 5 False Negative)');

      yPos += 6;

      // ---- 4. KESIMPULAN BERDASARKAN DATA ----
      addSectionTitle('4. Kesimpulan Hasil Monitoring');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(darkText[0], darkText[1], darkText[2]);

      const kesimpulanLines = doc.splitTextToSize(
        '1. Tutupan vegetasi di Kabupaten Probolinggo mengalami peningkatan bersih (net gain) signifikan sebesar ' +
        '+115,43 km² (+11.543,36 hektar) atau naik +12,85% antara musim kering 2023 dan 2024.\n\n' +
        '2. Area penambahan vegetasi (Gain: 231,91 km²) melampaui area penurunan (Loss: 116,47 km²). Konsentrasi ' +
        'gain terbesar terdeteksi di wilayah lereng pegunungan dan savana Kawasan Bromo, mengindikasikan adanya pemulihan ' +
        'alami vegetasi pasca-kebakaran savana September 2023.\n\n' +
        '3. Model Random Forest mencapai akurasi 94,23% dan Precision 97,96%, menegaskan bahwa hasil klasifikasi ' +
        'sangat dapat diandalkan sebagai rujukan ilmiah bagi pengambil kebijakan dan konservasi kawasan TNBTS.',
        182
      );
      doc.text(kesimpulanLines, 14, yPos);

      // ---- FOOTER ----
      doc.setDrawColor(200, 200, 200);
      doc.line(14, 282, 196, 282);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(7.5);
      doc.setTextColor(mutedText[0], mutedText[1], mutedText[2]);
      doc.text('© 2026 Kelompok 10 · Universitas Bakrie · Platform Monitoring Vegetasi Probolinggo', 14, 287);
      doc.text('Dokumen ini di-generate secara otomatis oleh WebGIS', 135, 287);

      // Save PDF with exact requested name
      doc.save('Laporan_Monitoring_Vegetasi_Probolinggo.pdf');

      if (statusEl) {
        statusEl.innerHTML = '<span style="color:var(--color-gain);">✓ Laporan PDF berhasil diunduh!</span>';
        setTimeout(() => { statusEl.innerHTML = ''; }, 4000);
      }
    } catch (err) {
      console.error('PDF Generation Error:', err);
      if (statusEl) {
        statusEl.innerHTML = '<span style="color:var(--color-loss);">Gagal membuat PDF: ' + err.message + '</span>';
      }
    } finally {
      downloadBtn.disabled = false;
    }
  }
}

/* ============================================
   4. QUICK NAVIGATION & LAPORAN TAB SUMMARY
   ============================================ */

function initQuickNavigation() {
  const links = [
    { id: 'nav-quick-search', targetId: 'search-card' },
    { id: 'nav-quick-filter', targetId: 'filter-card' },
    { id: 'nav-quick-download', targetId: 'download-card' }
  ];

  links.forEach(link => {
    const el = document.getElementById(link.id);
    if (!el) return;

    el.addEventListener('click', (e) => {
      e.preventDefault();
      
      // If not on map tab, switch to map tab
      if (typeof switchTab === 'function') {
        switchTab('tab-map');
      }

      // Scroll sidebar to target card
      const targetEl = document.getElementById(link.targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetEl.style.borderColor = 'var(--amber-500)';
        setTimeout(() => {
          targetEl.style.borderColor = '';
        }, 1500);
      }
    });
  });
}

function updateLaporanTabSummary() {
  const summaryEl = document.getElementById('tab-laporan-summary');
  if (!summaryEl) return;

  try {
    const raw = localStorage.getItem('vegetasi_laporan_data');
    const reports = raw ? JSON.parse(raw) : [];

    if (reports.length === 0) {
      summaryEl.innerHTML = 'Saat ini belum ada laporan dari masyarakat/observer lapangan yang tersimpan.';
    } else {
      summaryEl.innerHTML = 
        'Terdapat <strong>' + reports.length + ' laporan</strong> tersimpan dalam sistem. ' +
        'Laporan terakhir dikirim oleh <strong>' + escapeText(reports[reports.length - 1].name) + '</strong> ' +
        'di Kecamatan <strong>' + escapeText(reports[reports.length - 1].district) + '</strong> ' +
        '(Kondisi: ' + escapeText(reports[reports.length - 1].condition) + ').';
    }
  } catch (e) {
    summaryEl.innerHTML = 'Gagal memuat ringkasan laporan.';
  }
}

function escapeText(str) {
  if (!str) return '';
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

