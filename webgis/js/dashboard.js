/* ============================================
   DASHBOARD — JavaScript
   Bromo Vegetation WebGIS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initMap();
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

      // Deactivate all
      tabs.forEach((t) => t.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      // Activate target
      tab.classList.add('active');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }

      // Invalidate map size when switching to map tab
      if (targetId === 'tab-map' && window._leafletMap) {
        setTimeout(() => {
          window._leafletMap.invalidateSize();
        }, 100);
      }
    });
  });
}

/* ============================================
   LEAFLET MAP
   ============================================ */
let map;
const layers = {};
const layerColors = {
  boundary: '#FBBF24',
  target2023: '#065F46',
  target2024: '#34D399',
  gain: '#06D6A0',
  loss: '#EF4444',
};

function initMap() {
  // Initialize map centered on Probolinggo
  map = L.map('map', {
    center: [-7.94, 113.1],
    zoom: 10,
    zoomControl: false,
    attributionControl: true,
  });

  window._leafletMap = map;

  // Add zoom control to top-left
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
        attribution: '&copy; Esri',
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

  // ---- Load GeoJSON layers ----
  loadAllLayers();
}

/* ---- Basemap Switcher ---- */
function initBasemapSwitcher(basemaps) {
  const buttons = document.querySelectorAll('.basemap-btn');
  let currentBasemap = 'satellite';

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-basemap');
      if (target === currentBasemap) return;

      // Remove old basemap
      map.removeLayer(basemaps[currentBasemap]);

      // Add new basemap (at bottom)
      basemaps[target].addTo(map);
      basemaps[target].bringToBack();

      currentBasemap = target;

      // Update active button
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
      style: {
        color: layerColors.boundary,
        weight: 2.5,
        fillOpacity: 0,
        dashArray: '6, 4',
        opacity: 0.9,
      },
      defaultOn: true,
    },
    {
      id: 'target2023',
      file: '../data/Target_2023.geojson',
      label: 'Vegetasi 2023',
      style: {
        color: layerColors.target2023,
        weight: 0.5,
        fillColor: layerColors.target2023,
        fillOpacity: 0.55,
        opacity: 0.8,
      },
      defaultOn: false,
    },
    {
      id: 'target2024',
      file: '../data/Target_2024.geojson',
      label: 'Vegetasi 2024',
      style: {
        color: layerColors.target2024,
        weight: 0.5,
        fillColor: layerColors.target2024,
        fillOpacity: 0.55,
        opacity: 0.8,
      },
      defaultOn: false,
    },
    {
      id: 'gain',
      file: '../data/Gain_2023_2024.geojson',
      label: 'Gain (Vegetasi Bertambah)',
      style: {
        color: layerColors.gain,
        weight: 0.5,
        fillColor: layerColors.gain,
        fillOpacity: 0.6,
        opacity: 0.8,
      },
      defaultOn: true,
    },
    {
      id: 'loss',
      file: '../data/Loss_2023_2024.geojson',
      label: 'Loss (Vegetasi Berkurang)',
      style: {
        color: layerColors.loss,
        weight: 0.5,
        fillColor: layerColors.loss,
        fillOpacity: 0.6,
        opacity: 0.8,
      },
      defaultOn: true,
    },
  ];

  let loadedCount = 0;
  const totalLayers = layerConfigs.length;

  for (const config of layerConfigs) {
    try {
      const response = await fetch(config.file);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} - ${config.file}`);
      }
      const data = await response.json();

      const layer = L.geoJSON(data, {
        style: () => config.style,
        onEachFeature: (feature, layer) => {
          bindPopup(feature, layer, config);
        },
      });

      layers[config.id] = layer;

      // Add to map if default on
      if (config.defaultOn) {
        layer.addTo(map);
      }

      // Update checkbox state
      const checkbox = document.getElementById(`layer-${config.id}`);
      if (checkbox) {
        checkbox.checked = config.defaultOn;
      }

      loadedCount++;
    } catch (error) {
      console.warn(`⚠ Gagal memuat layer "${config.label}":`, error.message);
      loadedCount++;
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

  // Initialize layer checkboxes
  initLayerControls();
}

/* ---- Bind Popup to Feature ---- */
function bindPopup(feature, layer, config) {
  const props = feature.properties || {};
  let popupContent = '';

  if (config.id === 'boundary') {
    popupContent = `
      <div class="popup-title">${props.ADM2_NAME || 'Kabupaten Probolinggo'}</div>
      <div class="popup-info">
        <strong>Provinsi:</strong> ${props.ADM1_NAME || 'Jawa Timur'}<br>
        <strong>Negara:</strong> ${props.ADM0_NAME || 'Indonesia'}
      </div>
    `;
  } else {
    // Calculate area in hectares from geometry
    let areaHa = '';
    try {
      const areaM2 = turf_area(feature);
      areaHa = (areaM2 / 10000).toFixed(2) + ' Ha';
    } catch {
      areaHa = 'N/A';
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

    popupContent = `
      <div class="popup-title" style="color: ${colorMap[config.id] || '#fff'}">
        ${kategoriMap[config.id] || props.kategori || 'Fitur'}
      </div>
      <div class="popup-info">
        <strong>Kategori:</strong> ${props.kategori || config.label}<br>
        <strong>Tahun:</strong> ${props.tahun || '-'}<br>
        <strong>Luas ≈</strong> ${areaHa}
      </div>
    `;
  }

  layer.bindPopup(popupContent, {
    maxWidth: 280,
    className: 'custom-popup',
  });
}

/* ---- Simple area calculation (Shoelace formula for lat/lng) ---- */
function turf_area(feature) {
  // Approximate area using the geometry
  // For GeoJSON polygons, we can use a simple planar area approximation
  const geom = feature.geometry;
  if (!geom) return 0;

  let totalArea = 0;

  function ringArea(coords) {
    const RAD = Math.PI / 180;
    const EARTH_RADIUS = 6378137; // meters
    let area = 0;
    const len = coords.length;

    if (len < 3) return 0;

    for (let i = 0; i < len; i++) {
      const j = (i + 1) % len;
      const k = (i + 2) % len;
      area += (coords[k][0] - coords[i][0]) * Math.sin(coords[j][1] * RAD);
    }

    area = (Math.abs(area) * EARTH_RADIUS * EARTH_RADIUS) / 2;
    return area;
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

/* ---- Layer Toggle Controls ---- */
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
