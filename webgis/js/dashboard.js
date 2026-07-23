/* ============================================
   DASHBOARD — JavaScript
   Bromo Vegetation WebGIS (2023–2024)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initMap();
  initCollapsiblePanels();
  initLihatDiPetaButtons();
});

/* ============================================
   TAB SWITCHING
   ============================================ */
function initTabs() {
  const tabs = document.querySelectorAll('.dash-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-tab');
      switchTab(targetId);
    });
  });
}

function switchTab(targetId) {
  const tabs = document.querySelectorAll('.dash-tab');
  const panels = document.querySelectorAll('.tab-panel');

  tabs.forEach((t) => {
    const isTarget = t.getAttribute('data-tab') === targetId;
    t.classList.toggle('active', isTarget);
    t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
  });

  panels.forEach((p) => {
    p.classList.toggle('active', p.id === targetId);
  });

  // Invalidate map size when switching to map tab
  if (targetId === 'tab-map' && window._leafletMap) {
    setTimeout(() => {
      window._leafletMap.invalidateSize();
    }, 100);
  }
}

/* ============================================
   LEAFLET MAP & LAYERS
   ============================================ */
let map;
const layers = {};
const layerOpacities = {
  boundary: 0.9,
  target2023: 0.55,
  target2024: 0.55,
  gain: 0.6,
  loss: 0.6,
};

const layerColors = {
  boundary: '#FBBF24',
  target2023: '#065F46',
  target2024: '#34D399',
  gain: '#06D6A0',
  loss: '#EF4444',
};

// Total area of Kab. Probolinggo in Ha
const KABUPATEN_AREA_HA = 169874.0;

function initMap() {
  // Center on Probolinggo & Bromo region
  map = L.map('map', {
    center: [-7.94, 113.1],
    zoom: 10,
    zoomControl: false,
    attributionControl: true,
  });

  window._leafletMap = map;

  // Add zoom control
  L.control.zoom({ position: 'topleft' }).addTo(map);

  // Add scale bar
  L.control.scale({ 
    position: 'bottomleft', 
    imperial: false,
    maxWidth: 150 
  }).addTo(map);

  // ---- Basemaps ----
  const basemaps = {
    satellite: L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '&copy; Esri World Imagery',
        maxZoom: 18,
      }
    ),
    osm: L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19,
      }
    ),
    terrain: L.tileLayer(
      'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      {
        attribution: '&copy; OpenTopoMap',
        maxZoom: 17,
      }
    ),
  };

  // Default basemap
  basemaps.satellite.addTo(map);

  // Basemap switcher
  initBasemapSwitcher(basemaps);

  // Coordinate display listener
  initCoordinateTracker();

  // Reset view button
  initResetView();

  // Load GeoJSON layers
  loadAllLayers();
}

/* ---- Coordinate Display ---- */
function initCoordinateTracker() {
  const coordText = document.getElementById('coord-text');
  if (!coordText) return;

  map.on('mousemove', (e) => {
    const lat = e.latlng.lat.toFixed(4);
    const lng = e.latlng.lng.toFixed(4);
    coordText.textContent = `${lat}, ${lng}`;
  });
}

/* ---- Reset View Button ---- */
function initResetView() {
  const btnReset = document.getElementById('btn-reset-view');
  if (!btnReset) return;

  btnReset.addEventListener('click', () => {
    if (layers.boundary) {
      map.fitBounds(layers.boundary.getBounds(), { padding: [30, 30] });
    } else {
      map.setView([-7.94, 113.1], 10);
    }
  });
}

/* ---- Basemap Switcher ---- */
function initBasemapSwitcher(basemaps) {
  const buttons = document.querySelectorAll('.basemap-btn');
  let currentBasemap = 'satellite';

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-basemap');
      if (target === currentBasemap) return;

      map.removeLayer(basemaps[currentBasemap]);
      basemaps[target].addTo(map);
      basemaps[target].bringToBack();

      currentBasemap = target;

      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ---- Load All GeoJSON Layers ---- */
async function loadAllLayers() {
  const loadingEl = document.getElementById('map-loading');

  const layerConfigs = [
    {
      id: 'boundary',
      file: '../data/batas_probolinggo.geojson',
      label: 'Batas Kab. Probolinggo',
      defaultOn: true,
      getStyle: (opacity) => ({
        color: layerColors.boundary,
        weight: 2.5,
        fillOpacity: 0,
        dashArray: '6, 4',
        opacity: opacity,
      }),
    },
    {
      id: 'target2023',
      file: '../data/Target_2023.geojson',
      label: 'Vegetasi 2023',
      defaultOn: false,
      getStyle: (opacity) => ({
        color: layerColors.target2023,
        weight: 0.5,
        fillColor: layerColors.target2023,
        fillOpacity: opacity,
        opacity: opacity + 0.2 > 1 ? 1 : opacity + 0.2,
      }),
    },
    {
      id: 'target2024',
      file: '../data/Target_2024.geojson',
      label: 'Vegetasi 2024',
      defaultOn: false,
      getStyle: (opacity) => ({
        color: layerColors.target2024,
        weight: 0.5,
        fillColor: layerColors.target2024,
        fillOpacity: opacity,
        opacity: opacity + 0.2 > 1 ? 1 : opacity + 0.2,
      }),
    },
    {
      id: 'gain',
      file: '../data/Gain_2023_2024.geojson',
      label: 'Gain (Vegetasi Bertambah)',
      defaultOn: true,
      getStyle: (opacity) => ({
        color: layerColors.gain,
        weight: 0.5,
        fillColor: layerColors.gain,
        fillOpacity: opacity,
        opacity: opacity + 0.2 > 1 ? 1 : opacity + 0.2,
      }),
    },
    {
      id: 'loss',
      file: '../data/Loss_2023_2024.geojson',
      label: 'Loss (Vegetasi Berkurang)',
      defaultOn: true,
      getStyle: (opacity) => ({
        color: layerColors.loss,
        weight: 0.5,
        fillColor: layerColors.loss,
        fillOpacity: opacity,
        opacity: opacity + 0.2 > 1 ? 1 : opacity + 0.2,
      }),
    },
  ];

  for (const config of layerConfigs) {
    try {
      const response = await fetch(config.file);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} - ${config.file}`);
      }
      const data = await response.json();

      const initialOpacity = layerOpacities[config.id] || 0.6;
      config.currentStyleFn = () => config.getStyle(layerOpacities[config.id] || 0.6);

      const layer = L.geoJSON(data, {
        style: config.currentStyleFn,
        onEachFeature: (feature, l) => {
          bindPopup(feature, l, config);
        },
      });

      layers[config.id] = layer;
      layer._config = config;

      if (config.defaultOn) {
        layer.addTo(map);
      }

      const checkbox = document.getElementById(`layer-${config.id}`);
      if (checkbox) {
        checkbox.checked = config.defaultOn;
      }
    } catch (error) {
      console.warn(`⚠ Gagal memuat layer "${config.label}":`, error.message);
    }
  }

  // Hide loading indicator
  if (loadingEl) {
    loadingEl.classList.add('hidden');
  }

  // Fit map to boundary if available
  if (layers.boundary) {
    map.fitBounds(layers.boundary.getBounds(), { padding: [30, 30] });
  }

  // Initialize controls
  initLayerControls();
  initOpacitySliders();
}

/* ---- Bind Interactive Popup ---- */
function bindPopup(feature, layer, config) {
  const props = feature.properties || {};
  let popupContent = '';

  if (config.id === 'boundary') {
    popupContent = `
      <div class="popup-title">${props.ADM2_NAME || 'Kabupaten Probolinggo'}</div>
      <div class="popup-info">
        <strong>Provinsi:</strong> ${props.ADM1_NAME || 'Jawa Timur'}<br>
        <strong>Negara:</strong> ${props.ADM0_NAME || 'Indonesia'}<br>
        <strong>Luas Total:</strong> ~169.874 Ha
      </div>
    `;
  } else {
    let areaHaNum = 0;
    let areaHaStr = 'N/A';
    let pctKabStr = 'N/A';

    try {
      const areaM2 = turf_area(feature);
      areaHaNum = areaM2 / 10000;
      areaHaStr = areaHaNum.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Ha';
      const pctKab = (areaHaNum / KABUPATEN_AREA_HA) * 100;
      pctKabStr = pctKab < 0.01 ? '< 0,01%' : pctKab.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%';
    } catch {
      areaHaStr = 'N/A';
    }

    const kategoriMap = {
      target2023: 'Vegetasi 2023',
      target2024: 'Vegetasi 2024',
      gain: 'Gain (Vegetasi Bertambah)',
      loss: 'Loss (Vegetasi Berkurang)',
    };

    const colorMap = {
      target2023: layerColors.target2023,
      target2024: layerColors.target2024,
      gain: layerColors.gain,
      loss: layerColors.loss,
    };

    const tahunMap = {
      target2023: '2023',
      target2024: '2024',
      gain: '2023 → 2024',
      loss: '2023 → 2024',
    };

    popupContent = `
      <div class="popup-title" style="color: ${colorMap[config.id] || '#fff'}">
        ${kategoriMap[config.id] || props.kategori || 'Poligon Data'}
      </div>
      <div class="popup-info">
        <strong>Kategori:</strong> ${kategoriMap[config.id] || config.label}<br>
        <strong>Periode:</strong> ${tahunMap[config.id] || props.tahun || '2023–2024'}<br>
        <strong>Luas Poligon:</strong> ${areaHaStr}<br>
        <strong>% Luas Kabupaten:</strong> ${pctKabStr}
      </div>
    `;
  }

  layer.bindPopup(popupContent, {
    maxWidth: 280,
    className: 'custom-popup',
  });
}

/* ---- Area Calculation (Shoelace formula) ---- */
function turf_area(feature) {
  const geom = feature.geometry;
  if (!geom) return 0;

  let totalArea = 0;

  function ringArea(coords) {
    const RAD = Math.PI / 180;
    const EARTH_RADIUS = 6378137;
    let area = 0;
    const len = coords.length;
    if (len < 3) return 0;

    for (let i = 0; i < len; i++) {
      const j = (i + 1) % len;
      const k = (i + 2) % len;
      area += (coords[k][0] - coords[i][0]) * Math.sin(coords[j][1] * RAD);
    }

    return (Math.abs(area) * EARTH_RADIUS * EARTH_RADIUS) / 2;
  }

  if (geom.type === 'Polygon') {
    totalArea = ringArea(geom.coordinates[0]);
    for (let i = 1; i < geom.coordinates.length; i++) {
      totalArea -= ringArea(geom.coordinates[i]);
    }
  } else if (geom.type === 'MultiPolygon') {
    for (const polygon of geom.coordinates) {
      totalArea += ringArea(polygon[0]);
      for (let i = 1; i < polygon.length; i++) {
        totalArea -= ringArea(polygon[i]);
      }
    }
  }

  return Math.abs(totalArea);
}

/* ---- Layer Checkbox Controls ---- */
function initLayerControls() {
  const checkboxes = document.querySelectorAll('.layer-checkbox');

  checkboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const layerId = cb.getAttribute('data-layer');
      const layer = layers[layerId];
      if (!layer) return;

      if (cb.checked) {
        layer.addTo(map);
      } else {
        map.removeLayer(layer);
      }
    });
  });
}

/* ---- Opacity Slider Controls ---- */
function initOpacitySliders() {
  const sliders = document.querySelectorAll('.opacity-slider');

  sliders.forEach((slider) => {
    slider.addEventListener('input', (e) => {
      const layerId = slider.getAttribute('data-layer');
      const val = parseInt(e.target.value, 10);
      const opacity = val / 100;

      // Update text
      const parent = slider.closest('.layer-opacity');
      if (parent) {
        const valEl = parent.querySelector('.opacity-value');
        if (valEl) valEl.textContent = `${val}%`;
      }

      // Update layer
      layerOpacities[layerId] = opacity;
      const layer = layers[layerId];
      if (layer && layer._config) {
        layer.setStyle(layer._config.getStyle(opacity));
      }
    });
  });
}

/* ============================================
   COLLAPSIBLE PANELS (Layer Panel & Legend)
   ============================================ */
function initCollapsiblePanels() {
  // Layer Panel Toggle
  const layerToggleBtn = document.getElementById('layer-panel-toggle');
  const layerBody = document.getElementById('layer-panel-body');

  if (layerToggleBtn && layerBody) {
    layerToggleBtn.addEventListener('click', () => {
      layerToggleBtn.classList.toggle('collapsed');
      layerBody.classList.toggle('collapsed');
    });
  }

  // Legend Toggle
  const legendToggleBtn = document.getElementById('legend-toggle');
  const legendBody = document.getElementById('legend-body');

  if (legendToggleBtn && legendBody) {
    legendToggleBtn.addEventListener('click', () => {
      legendToggleBtn.classList.toggle('collapsed');
      legendBody.classList.toggle('collapsed');
    });
  }
}

/* ============================================
   "LIHAT DI PETA" BUTTON (From Tab 4 to Tab 1)
   ============================================ */
function initLihatDiPetaButtons() {
  const btnLihat = document.getElementById('btn-lihat-peta');
  if (!btnLihat) return;

  btnLihat.addEventListener('click', () => {
    const lat = parseFloat(btnLihat.getAttribute('data-lat')) || -7.942;
    const lng = parseFloat(btnLihat.getAttribute('data-lng')) || 112.953;
    const zoom = parseInt(btnLihat.getAttribute('data-zoom'), 10) || 13;

    // 1. Switch to Tab 1 (Peta Hasil)
    switchTab('tab-map');

    // 2. Zoom to location
    if (map) {
      map.setView([lat, lng], zoom, { animate: true });
    }
  });
}
