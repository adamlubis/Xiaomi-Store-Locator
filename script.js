const DEFAULT_STORE_PHOTO = 'data:image/webp;base64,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';
const DEFAULT_XIAOMI_LOGO = 'data:image/webp;base64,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';
window.DEFAULT_STORE_PHOTO = DEFAULT_STORE_PHOTO;
window.DEFAULT_XIAOMI_LOGO = DEFAULT_XIAOMI_LOGO;

const DEFAULT_ACTIVE_STATUSES = ['Existing', 'Progress', '2027', 'Suspended'];

const standardLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors', maxZoom: 19
});
const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles © Esri', maxZoom: 18
});
const map = L.map('map', { zoomControl: false, layers: [standardLayer], preferCanvas: true })
  .setView([-2.548926, 118.014863], 5);
L.control.zoom({ position: 'bottomright' }).addTo(map);
let currentBaseLayer = standardLayer;

function setBaseLayer(layer) {
  if (currentBaseLayer) map.removeLayer(currentBaseLayer);
  currentBaseLayer = layer;
  layer.addTo(map);
}

function setupMapChrome() {
  const standardBtn = document.getElementById('map-standard');
  const satelliteBtn = document.getElementById('map-satellite');
  const fitBtn = document.getElementById('map-fit');
  const fullBtn = document.getElementById('map-fullscreen');

  standardBtn?.addEventListener('click', () => {
    setBaseLayer(standardLayer);
    standardBtn.classList.add('active');
    satelliteBtn?.classList.remove('active');
  });
  satelliteBtn?.addEventListener('click', () => {
    setBaseLayer(satelliteLayer);
    satelliteBtn.classList.add('active');
    standardBtn?.classList.remove('active');
  });
  fitBtn?.addEventListener('click', () => {
    const pts = filteredStores
      .map(s => [parseNum(s.Latitude), parseNum(s.Longitude)])
      .filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1]));
    if (pts.length) map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 6 });
    else map.setView([-2.548926, 118.014863], 5);
  });
  fullBtn?.addEventListener('click', () => {
    const el = document.querySelector('.map-container');
    if (!document.fullscreenElement) el?.requestFullscreen?.();
    else document.exitFullscreen?.();
    setTimeout(() => map.invalidateSize(), 250);
  });
  document.addEventListener('fullscreenchange', () => setTimeout(() => map.invalidateSize(), 150));
}
setupMapChrome();

let allStores = [];
let filteredStores = [];
let masterCitiesData = [];
let cityDemographicsMap = new Map();
let markersLayer = L.layerGroup().addTo(map);
let connectionLinesGroup = L.layerGroup().addTo(map);
let cityBoundaryLayer = null;
let customClickMarker = null;
let activePopupMarker = null;
let filterListenersBound = false;
const onlineGeoCache = new Map();

const selectedFilters = {
  partner: [],
  region: [],
  province: [],
  city: [],
  type: [],
  grade: [],
  status: [...DEFAULT_ACTIVE_STATUSES]
};

function getStorePhotoSrc(store) {
  const raw = store?.['Photo URL'] || store?.['Image URL'] || store?.['Image'] || '';
  const cleaned = String(raw || '').trim();
  if (!cleaned || cleaned === '-') return DEFAULT_STORE_PHOTO;
  if (/^(https?:\/\/|data:image\/|\/|\.\/|\.\.\/)/i.test(cleaned)) {
    return cleaned;
  }
  return DEFAULT_STORE_PHOTO;
}

function escapeHtmlAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
}

function normalizeCityText(v) {
  return String(v || '')
    .toLowerCase()
    .replace(/\btangsel\b/g, 'kota tangerang selatan')
    .replace(/\bkab\.\s*/g, 'kabupaten ')
    .replace(/\bkota\s+adm\.\s*|\bkota\s+administrasi\s*/g, 'kota ')
    .replace(/\blubuk\s+linggau\b/g, 'lubuklinggau')
    .replace(/\bpalangkaraya\b/g, 'palangka raya')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normCity(v) {
  const clean = normalizeCityText(v);
  if (!clean) return '';

  const isKota = /\bkota\b/.test(clean);
  const isKab = /\bkabupaten\b/.test(clean);
  const baseName = clean
    .replace(/\b(kabupaten|kota)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!baseName) return '';

  if (isKota && !isKab) return `kota:${baseName}`;
  if (isKab && !isKota) return `kabupaten:${baseName}`;
  return `wilayah:${baseName}`;
}

function buildCityDemographicsLookup(rows = []) {
  cityDemographicsMap.clear();
  if (!Array.isArray(rows)) return;

  rows.forEach(row => {
    const key = normCity(row.City || row.city || row.Kabupaten_Kota || '');
    if (!key) return;

    const pop = row.Population ?? row.population ?? row['City Population'] ?? '';
    const gdpYear = row['GDP/Year'] ?? row.gdp_year ?? row.GDP_Year ?? '';
    const gdpYearNum = parseNum(gdpYear);
    const gdpMonthRaw = row['GDP/Month'] ?? row.gdp_month ?? row.GDP_Month ?? '';
    const gdpMonth =
      gdpMonthRaw !== '' && gdpMonthRaw !== undefined && gdpMonthRaw !== null
        ? gdpMonthRaw
        : (!isNaN(gdpYearNum) ? Math.round(gdpYearNum / 12) : '');

    cityDemographicsMap.set(key, {
      Region: row.Region || row.region || '',
      Province: row.Province || row.province || '',
      City: row.City || row.city || '',
      Population: pop,
      'GDP/Year': gdpYear,
      'GDP/Month': gdpMonth
    });
  });
}

function getDemoForCity(cityName, storeFallback = {}) {
  const key = normCity(cityName);
  const fromFile = key ? (cityDemographicsMap.get(key) || {}) : {};
  const fromMaster = key
    ? (masterCitiesData.find(c => normCity(c.City) === key) || {})
    : {};

  const hasVal = v => v !== undefined && v !== null && String(v).trim() !== '' && String(v).trim() !== '-';

  const pop = hasVal(fromFile.Population)
    ? fromFile.Population
    : (hasVal(storeFallback.Population || storeFallback['POPULATION'] || storeFallback['City Population'])
      ? (storeFallback.Population || storeFallback['POPULATION'] || storeFallback['City Population'])
      : (hasVal(fromMaster.Population) ? fromMaster.Population : ''));

  const gdpYear = hasVal(fromFile['GDP/Year'])
    ? fromFile['GDP/Year']
    : (hasVal(storeFallback['GDP/Year'])
      ? storeFallback['GDP/Year']
      : (hasVal(fromMaster['GDP/Year']) ? fromMaster['GDP/Year'] : ''));

  const gdpYearNum = parseNum(gdpYear);
  const gdpMonth = hasVal(fromFile['GDP/Month'])
    ? fromFile['GDP/Month']
    : (hasVal(storeFallback['GDP/Month'])
      ? storeFallback['GDP/Month']
      : (hasVal(fromMaster['GDP/Month'])
        ? fromMaster['GDP/Month']
        : (!isNaN(gdpYearNum) ? Math.round(gdpYearNum / 12) : '')));

  return {
    Region: fromFile.Region || storeFallback.Region || fromMaster.Region || '',
    Province: fromFile.Province || storeFallback.Province || fromMaster.Province || '',
    City: fromFile.City || storeFallback.City || fromMaster.City || cityName || '',
    Population: pop,
    'GDP/Year': gdpYear,
    'GDP/Month': gdpMonth
  };
}

function toTitleCaseID(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase())
    .replace(/\bDki\b/g, 'DKI')
    .replace(/\bDi\b/g, 'DI');
}

function getPinSizeByZoom(zoomLevel) {
  if (zoomLevel >= 15) return { width: 28, height: 38 };
  if (zoomLevel >= 12) return { width: 22, height: 30 };
  if (zoomLevel >= 9)  return { width: 16, height: 22 };
  return { width: 12, height: 16 };
}

function createMapPinIcon(status, zoomLevel) {
  const { width, height } = getPinSizeByZoom(zoomLevel);
  const st = String(status || '').toUpperCase();

  let lightColor = '#FF6900';
  let darkColor  = '#D95300';
  let centerMark = `
    <circle cx="50" cy="48" r="18" fill="#FFFFFF"/>
    <circle cx="50" cy="48" r="10" fill="${lightColor}"/>
  `;

  if (st.includes('SUSPENDED')) {
    lightColor = '#8B5CF6';
    darkColor  = '#6D28D9';
  } else if (st.includes('2027')) {
    lightColor = '#475569';
    darkColor  = '#334155';
  } else if (st.includes('PROGRESS') || st.includes('UPCOMING')) {
    lightColor = '#2563EB';
    darkColor  = '#1D4ED8';
  } else if (st.includes('NO STORE') || st.includes('POTENTIAL') || st.includes('NO MALL')) {
    lightColor = '#059669';
    darkColor  = '#047857';
  } else if (st.includes('EXISTING')) {
    centerMark = `
      <rect x="30" y="28" width="40" height="40" rx="10" fill="#FFFFFF"/>
      <rect x="34" y="32" width="32" height="32" rx="7" fill="#FF6900"/>
      <text x="50" y="55" text-anchor="middle"
        font-family="Arial, Helvetica, sans-serif" font-size="20"
        font-weight="900" letter-spacing="-1.5" fill="#FFFFFF">mi</text>
    `;
  }

  const svgPin = `
    <svg viewBox="0 0 100 130" style="width:100%;height:100%;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 0 C22.386 0 0 22.386 0 50 C0 80 50 130 50 130 C50 130 100 80 100 50 C100 22.386 77.614 0 50 0 Z" fill="#FFFFFF"/>
      <path d="M50 6 C25.7 6 6 25.7 6 50 C6 76 50 121 50 121 Z" fill="${lightColor}"/>
      <path d="M50 6 C74.3 6 94 25.7 94 50 C94 76 50 121 50 121 Z" fill="${darkColor}"/>
      ${centerMark}
    </svg>
  `;

  return L.divIcon({
    className: 'custom-map-pin-icon',
    html: `<div style="width:${width}px;height:${height}px;">${svgPin}</div>`,
    iconSize: [width, height],
    iconAnchor: [width / 2, height],
    popupAnchor: [0, -height]
  });
}

function parseNum(val) {
  if (typeof val === 'number') return Number.isFinite(val) ? val : NaN;
  if (typeof val === 'string') {
    const s = val.replace(/Rp/gi, '').trim();
    if (!s || s === '-') return NaN;
    let normalized = s;
    if (s.includes(',') && s.includes('.')) {
      normalized = s.lastIndexOf(',') > s.lastIndexOf('.')
        ? s.replace(/\./g, '').replace(',', '.')
        : s.replace(/,/g, '');
    } else if (s.includes('.')) {
      const parts = s.split('.');
      if (parts.length > 1 && parts[parts.length - 1].length === 3 && parts.slice(1).every(p => /^\d{3}$/.test(p))) {
        normalized = parts.join('');
      }
    } else if (s.includes(',')) {
      const parts = s.split(',');
      if (parts.length > 1 && parts[parts.length - 1].length === 3 && parts.slice(1).every(p => /^\d{3}$/.test(p))) {
        normalized = parts.join('');
      } else {
        normalized = s.replace(',', '.');
      }
    }
    const num = parseFloat(normalized);
    return isNaN(num) ? NaN : num;
  }
  return NaN;
}

function getTextVal(val) {
  if (val === undefined || val === null || val === '') return '-';
  return String(val).trim();
}

function formatPopulation(val) {
  if (val === undefined || val === null || val === '' || val === '-') return '-';
  const num = parseNum(val);
  if (Number.isFinite(num)) return Math.round(num).toLocaleString('en-US');
  const cleaned = String(val).replace(/[^0-9]/g, '');
  if (!cleaned) return String(val);
  return Number(cleaned).toLocaleString('en-US');
}

function formatCurrency(val) {
  if (val === undefined || val === null || val === '' || val === '-') return '-';
  if (typeof val === 'string' && val.includes('Rp')) return val;
  const num = parseNum(val);
  if (isNaN(num)) {
    return String(val).replace(/\./g, ',');
  }
  return 'Rp ' + new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(num));
}

function getGradeVal(store) {
  return store["Grade"] || store["Mall Grade"] || store["Mall_Grade"] || store["Grade Mall"] || store["GRADE"] || store["Store Grade"] || '';
}

function getDistanceInKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatDistance(distKm) {
  if (distKm < 1) return `${Math.round(distKm * 1000)} m`;
  return `${distKm.toFixed(1)} km`;
}

async function fetchJsonData(fileName) {
  const paths = [`../output/${fileName}`, `output/${fileName}`, `./output/${fileName}`, `./${fileName}`, fileName];
  for (const path of paths) {
    try {
      const res = await fetch(path);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) return data;
      }
    } catch (e) {}
  }
  return [];
}

async function fetchOnlineIndonesiaRegions() {
  try {
    const provRes = await fetch('https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json');
    if (!provRes.ok) return [];
    const provinces = await provRes.json();

    const regenciesPerProv = await Promise.all(
      provinces.map(async (p) => {
        try {
          const r = await fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${p.id}.json`);
          if (!r.ok) return [];
          const regs = await r.json();
          return regs.map(reg => {
            const cityTitle = toTitleCaseID(reg.name);
            const demo = getDemoForCity(cityTitle, { Province: toTitleCaseID(p.name) });
            return {
              City: cityTitle,
              Province: demo.Province || toTitleCaseID(p.name),
              Region: demo.Region || '',
              Population: demo.Population || '',
              'GDP/Year': demo['GDP/Year'] || '',
              'GDP/Month': demo['GDP/Month'] || ''
            };
          });
        } catch (e) {
          return [];
        }
      })
    );
    return regenciesPerProv.flat();
  } catch (e) {
    return [];
  }
}

function injectMasterCitiesIntoFilters() {
  if (!Array.isArray(masterCitiesData) || !masterCitiesData.length) return;

  const existingCityKeys = new Set(allStores.map(s => normCity(s.City)).filter(Boolean));
  const existingProvSet = new Set(allStores.map(s => String(s.Province || '').trim().toLowerCase()).filter(Boolean));

  masterCitiesData.forEach(item => {
    const k = normCity(item.City);
    if (k && !existingCityKeys.has(k)) {
      existingCityKeys.add(k);
      allStores.push({ ...item, Status: '__MASTER_ONLY__' });
    }
    const p = String(item.Province || '').trim();
    if (p && !existingProvSet.has(p.toLowerCase())) {
      existingProvSet.add(p.toLowerCase());
      allStores.push({ Province: p, Status: '__MASTER_ONLY__' });
    }
  });
}

async function loadStoresData() {
  const [storesData, candidatesData, demoData] = await Promise.all([
    fetchJsonData('stores.json'),
    fetchJsonData('mall_candidate.json'),
    fetchJsonData('city_demographics.json')
  ]);

  buildCityDemographicsLookup(demoData);

  const formattedStores = storesData.map(s => {
    const st = String(s.Status || 'Existing').trim();
    const demo = getDemoForCity(s.City, s);
    return {
      ...s,
      Status: st,
      Region: s.Region || demo.Region || '',
      Province: s.Province || demo.Province || '',
      Population: s.Population || s['POPULATION'] || s['City Population'] || demo.Population || '',
      'GDP/Year': s['GDP/Year'] || demo['GDP/Year'] || '',
      'GDP/Month': s['GDP/Month'] || demo['GDP/Month'] || ''
    };
  });

  const formattedCandidates = candidatesData.map(c => {
    const demo = getDemoForCity(c.City, c);
    return {
      ...c,
      Status: 'No Store',
      isCandidate: true,
      Region: c.Region || demo.Region || '',
      Province: c.Province || demo.Province || '',
      Population: c.Population || c['POPULATION'] || c['City Population'] || demo.Population || '',
      'GDP/Year': c['GDP/Year'] || demo['GDP/Year'] || '',
      'GDP/Month': c['GDP/Month'] || demo['GDP/Month'] || ''
    };
  });

  allStores = [...formattedStores, ...formattedCandidates];

  if (cityDemographicsMap.size > 0) {
    const existingKeys = new Set(allStores.map(s => normCity(s.City)).filter(Boolean));
    cityDemographicsMap.forEach((demoRow, key) => {
      if (key && !existingKeys.has(key)) {
        existingKeys.add(key);
        allStores.push({ ...demoRow, Status: '__MASTER_ONLY__' });
      }
    });
  }

  const loadNotice = document.getElementById('data-notice');
  if (loadNotice) {
    loadNotice.hidden = storesData.length > 0;
    if (!storesData.length) {
      loadNotice.textContent = 'stores.json belum terbaca. Jalankan Live Server dari folder project utama agar web/ dapat mengakses ../output/stores.json.';
    }
  }

  setupMultiSelects();
  setupStatCardFilters();
  applyFilters();

  const onlineRegions = await fetchOnlineIndonesiaRegions();
  if (onlineRegions.length) {
    masterCitiesData = onlineRegions;
    injectMasterCitiesIntoFilters();
    setupMultiSelects();
  }
}

loadStoresData();

const filterConfigs = [
  { id: 'ms-partner', key: 'partner', field: 'Partner', label: 'Partner' },
  { id: 'ms-region', key: 'region', field: 'Region', label: 'Region' },
  { id: 'ms-province', key: 'province', field: 'Province', label: 'Province' },
  { id: 'ms-city', key: 'city', field: 'City', label: 'City' },
  { id: 'ms-type', key: 'type', field: 'Type', label: 'Type' },
  { id: 'ms-grade', key: 'grade', customGetter: getGradeVal, label: 'Mall Grade' }
];

function getFilterOptionsForConfig(cfg) {
  return [...new Set(
    allStores
      .map(item => (cfg.customGetter ? cfg.customGetter(item) : item[cfg.field]))
      .filter(Boolean)
  )].sort((a, b) => String(a).localeCompare(String(b), 'id'));
}

function setupMultiSelects() {
  filterConfigs.forEach(cfg => {
    const container = document.getElementById(cfg.id);
    if (!container) return;

    const btn = container.querySelector('.multiselect-btn');
    const dropdown = container.querySelector('.multiselect-dropdown');
    const options = getFilterOptionsForConfig(cfg);

    dropdown.innerHTML = `
      <input type="text" class="dropdown-search-input" placeholder="Search ${cfg.label.toLowerCase()}...">
      <div class="dropdown-actions">
        <button type="button" class="dropdown-action-btn select-all">Select All</button>
        <button type="button" class="dropdown-action-btn clear-all">Clear</button>
      </div>
      <div class="dropdown-options-list"></div>
    `;

    const searchInput = dropdown.querySelector('.dropdown-search-input');
    const optionsListContainer = dropdown.querySelector('.dropdown-options-list');
    const btnSelectAll = dropdown.querySelector('.select-all');
    const btnClearAll = dropdown.querySelector('.clear-all');

    options.forEach(optVal => {
      const isChecked = selectedFilters[cfg.key].some(v => v.toLowerCase() === optVal.toLowerCase());
      const label = document.createElement('label');
      label.className = 'multiselect-option';
      label.innerHTML = `<input type="checkbox" value="${escapeHtmlAttr(optVal)}" ${isChecked ? 'checked' : ''}><span>${optVal}</span>`;

      const checkbox = label.querySelector('input');
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          if (!selectedFilters[cfg.key].some(v => v.toLowerCase() === optVal.toLowerCase())) {
            selectedFilters[cfg.key].push(optVal);
          }
        } else {
          selectedFilters[cfg.key] = selectedFilters[cfg.key].filter(v => v.toLowerCase() !== optVal.toLowerCase());
        }
        updateBtnLabel(container, btn, cfg.label, selectedFilters[cfg.key], options);
        applyFilters();
      });
      optionsListContainer.appendChild(label);
    });

    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      optionsListContainer.querySelectorAll('.multiselect-option').forEach(lbl => {
        lbl.style.display = lbl.textContent.toLowerCase().includes(term) ? 'flex' : 'none';
      });
    });
    searchInput.addEventListener('click', (e) => e.stopPropagation());

    btnSelectAll.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedFilters[cfg.key] = [...options];
      optionsListContainer.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = true);
      updateBtnLabel(container, btn, cfg.label, selectedFilters[cfg.key], options);
      applyFilters();
    });

    btnClearAll.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedFilters[cfg.key] = [];
      optionsListContainer.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
      updateBtnLabel(container, btn, cfg.label, selectedFilters[cfg.key], options);
      applyFilters();
    });

    updateBtnLabel(container, btn, cfg.label, selectedFilters[cfg.key], options);

    btn.onclick = (e) => {
      e.stopPropagation();
      document.querySelectorAll('.multiselect-dropdown').forEach(d => {
        if (d !== dropdown) d.classList.remove('show');
      });
      dropdown.classList.toggle('show');
      if (dropdown.classList.contains('show')) searchInput.focus();
    };
  });

  if (!filterListenersBound) {
    filterListenersBound = true;
    document.addEventListener('click', () => {
      document.querySelectorAll('.multiselect-dropdown').forEach(d => d.classList.remove('show'));
    });

    const mainSearchInput = document.getElementById('search-input');
    if (mainSearchInput) mainSearchInput.addEventListener('input', () => applyFilters());

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  }
}

function isStatusActive(statusVal) {
  return selectedFilters.status.some(s => s.toLowerCase() === statusVal.toLowerCase());
}

function toggleStatusFilter(statusVal) {
  if (isStatusActive(statusVal)) {
    selectedFilters.status = selectedFilters.status.filter(s => s.toLowerCase() !== statusVal.toLowerCase());
  } else {
    selectedFilters.status.push(statusVal);
  }
  syncStatCardsUI();
  applyFilters();
}

function syncStatCardsUI() {
  document.querySelectorAll('.stat-card.clickable-stat[data-stat]').forEach(card => {
    const statType = card.getAttribute('data-stat');
    const active = isStatusActive(statType);
    card.classList.toggle('stat-active', active);
    card.classList.toggle('stat-inactive', !active);
  });
}

function setupStatCardFilters() {
  document.querySelectorAll('.stat-card.clickable-stat[data-stat]').forEach(card => {
    card.addEventListener('click', () => {
      const statType = card.getAttribute('data-stat');
      toggleStatusFilter(statType);
    });
  });
  syncStatCardsUI();
}

function updateBtnLabel(container, btn, defaultLabel, selectedArray, totalOptions = []) {
  const span = btn.querySelector('span');
  if (!span) return;

  const activeCount = totalOptions.length > 0
    ? totalOptions.filter(opt => selectedArray.some(sel => sel.toLowerCase() === opt.toLowerCase())).length
    : selectedArray.length;

  if (activeCount > 0) {
    container.classList.add('has-active');
  } else {
    container.classList.remove('has-active');
  }
  btn.setAttribute('aria-pressed', activeCount > 0 ? 'true' : 'false');

  if (activeCount === 0) {
    span.textContent = defaultLabel;
  } else if (activeCount === 1) {
    const matchedOpt = totalOptions.find(opt => selectedArray.some(sel => sel.toLowerCase() === opt.toLowerCase())) || selectedArray[0];
    span.textContent = matchedOpt;
  } else {
    span.textContent = `${defaultLabel} (${activeCount})`;
  }
}

async function fetchCityPolygonOnline(cityName, provinceName = '') {
  const normalizedLabel = normalizeCityText(cityName)
    .replace(/\b\w/g, c => c.toUpperCase());
  const cacheKey = `${normCity(cityName)}|${String(provinceName || '').toLowerCase()}`;
  if (onlineGeoCache.has(cacheKey)) return onlineGeoCache.get(cacheKey);

  const query = [normalizedLabel || cityName, provinceName, 'Indonesia'].filter(Boolean).join(', ');
  const url = `https://nominatim.openstreetmap.org/search?format=json&polygon_geojson=1&limit=1&q=${encodeURIComponent(query)}`;

  try {
    const res = await fetch(url, { headers: { 'Accept-Language': 'id' } });
    if (!res.ok) return null;
    const data = await res.json();
    const hit = data?.[0];
    if (hit && hit.geojson && (hit.geojson.type === 'Polygon' || hit.geojson.type === 'MultiPolygon')) {
      const feature = {
        type: 'Feature',
        properties: { City: cityName, Province: provinceName },
        geometry: hit.geojson
      };
      onlineGeoCache.set(cacheKey, feature);
      return feature;
    }
  } catch (e) {}
  onlineGeoCache.set(cacheKey, null);
  return null;
}

async function renderSelectedCityBoundaryAndInfo(matches = []) {
  if (cityBoundaryLayer) {
    map.removeLayer(cityBoundaryLayer);
    cityBoundaryLayer = null;
  }

  const panel = document.getElementById('city-demo-panel');
  const activeCities = selectedFilters.city || [];
  if (!activeCities.length) {
    if (panel) panel.hidden = true;
    return;
  }

  if (panel) {
    panel.hidden = false;
    const titleEl = document.getElementById('demo-city-title');
    const provEl = document.getElementById('demo-city-prov');
    const popEl = document.getElementById('demo-pop');
    const gdpYEl = document.getElementById('demo-gdp-y');
    const gdpMEl = document.getElementById('demo-gdp-m');
    const storesEl = document.getElementById('demo-stores');

    if (activeCities.length === 1) {
      const selectedCityName = activeCities[0];
      const matchedStore = matches.find(s => normCity(s.City) === normCity(selectedCityName)) || matches[0] || {};
      const demo = getDemoForCity(selectedCityName, matchedStore);

      if (titleEl) titleEl.textContent = selectedCityName;
      if (provEl) provEl.textContent = demo.Province || matchedStore.Province || '-';
      if (popEl) popEl.textContent = formatPopulation(demo.Population);
      if (gdpYEl) gdpYEl.textContent = formatCurrency(demo['GDP/Year']);
      if (gdpMEl) gdpMEl.textContent = formatCurrency(demo['GDP/Month']);
    } else {
      if (titleEl) titleEl.textContent = `${activeCities.length} Cities Selected`;
      if (provEl) provEl.textContent = activeCities.join(', ');
      if (popEl) popEl.textContent = '-';
      if (gdpYEl) gdpYEl.textContent = '-';
      if (gdpMEl) gdpMEl.textContent = '-';
    }
    if (storesEl) storesEl.textContent = String(matches.length);
  }

  const citiesToDraw = activeCities.slice(0, 5);
  const features = (
    await Promise.all(
      citiesToDraw.map(cName => {
        const demo = getDemoForCity(cName);
        return fetchCityPolygonOnline(cName, demo.Province || '');
      })
    )
  ).filter(Boolean);

  if (features.length) {
    cityBoundaryLayer = L.geoJSON(
      { type: 'FeatureCollection', features },
      {
        style: {
          color: '#ff6900',
          weight: 2.5,
          fillColor: '#ff6900',
          fillOpacity: 0.08
        }
      }
    ).addTo(map);

    const b = cityBoundaryLayer.getBounds();
    if (b.isValid()) {
      map.fitBounds(b, { padding: [30, 30], maxZoom: 12 });
    }
  }
}

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'btn-hide-city-demo') {
    const panel = document.getElementById('city-demo-panel');
    if (panel) panel.hidden = true;
    if (cityBoundaryLayer) {
      map.removeLayer(cityBoundaryLayer);
      cityBoundaryLayer = null;
    }
  }
});

function applyFilters(isReset = false) {
  const searchInput = document.getElementById('search-input');
  const searchVal = normalizeCityText(searchInput ? searchInput.value : '');

  filteredStores = allStores.filter(store => {
    if (store.Status === '__MASTER_ONLY__') return false;

    const storeName = store["Store Name"] || store["Mall Name"] || store["Name"] || '';
    const storeGrade = getGradeVal(store);
    const storeStatus = store["Status"] || 'No Store';
    const storeCityNorm = normalizeCityText(store["City"] || '');

    const matchSearch = !searchVal ||
      normalizeCityText(storeName).includes(searchVal) ||
      normalizeCityText(store["Partner"] || '').includes(searchVal) ||
      storeCityNorm.includes(searchVal) ||
      normalizeCityText(storeGrade).includes(searchVal);

    const matchPartner = selectedFilters.partner.length === 0 || selectedFilters.partner.some(v => v.toLowerCase() === (store["Partner"] || '').toLowerCase());
    const matchRegion = selectedFilters.region.length === 0 || selectedFilters.region.some(v => v.toLowerCase() === (store["Region"] || '').toLowerCase());
    const matchProvince = selectedFilters.province.length === 0 || selectedFilters.province.some(v => v.toLowerCase() === (store["Province"] || '').toLowerCase());
    const matchCity = selectedFilters.city.length === 0 || selectedFilters.city.some(v => normCity(v) === normCity(store["City"]));
    const matchType = selectedFilters.type.length === 0 || selectedFilters.type.some(v => v.toLowerCase() === (store["Type"] || '').toLowerCase());
    const matchGrade = selectedFilters.grade.length === 0 || selectedFilters.grade.some(v => v.toLowerCase() === storeGrade.toLowerCase());
    const matchStatus = selectedFilters.status.length > 0 && selectedFilters.status.some(st => st.toLowerCase() === storeStatus.toLowerCase());

    return matchSearch && matchPartner && matchRegion && matchProvince && matchCity && matchType && matchGrade && matchStatus;
  });

  closeRightPanel();
  updateDashboard();
  renderSelectedCityBoundaryAndInfo(filteredStores);

  if (isReset || isDefaultFilterState()) {
    map.setView([-2.548926, 118.014863], 5, { duration: 1.5 });
  } else {
    autoZoomToFilteredStores();
  }
}

function isDefaultFilterState() {
  const searchInput = document.getElementById('search-input');
  const hasSearch = searchInput && searchInput.value.trim() !== '';
  return !hasSearch && selectedFilters.region.length === 0 && selectedFilters.city.length === 0 && selectedFilters.partner.length === 0 && selectedFilters.province.length === 0 && selectedFilters.type.length === 0 && selectedFilters.grade.length === 0;
}

function autoZoomToFilteredStores() {
  if (filteredStores.length === 0) return;
  const validCoords = filteredStores
    .map(store => {
      const lat = parseNum(store["Latitude"]);
      const lng = parseNum(store["Longitude"]);
      return (!isNaN(lat) && !isNaN(lng)) ? [lat, lng] : null;
    })
    .filter(Boolean);

  if (validCoords.length === 0) return;

  if (validCoords.length === 1) {
    map.flyTo(validCoords[0], 14, { duration: 1.5 });
  } else {
    const bounds = L.latLngBounds(validCoords);
    map.flyToBounds(bounds, { padding: [50, 50], maxZoom: 13, duration: 1.5 });
  }
}

function resetFilters() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';

  filterConfigs.forEach(cfg => {
    selectedFilters[cfg.key] = [];
    const container = document.getElementById(cfg.id);
    if (container) {
      const options = getFilterOptionsForConfig(cfg);
      updateBtnLabel(container, container.querySelector('.multiselect-btn'), cfg.label, selectedFilters[cfg.key], options);
      container.querySelectorAll('input[type="checkbox"]').forEach(cb => { cb.checked = false; });
    }
  });

  selectedFilters.status = [...DEFAULT_ACTIVE_STATUSES];
  syncStatCardsUI();

  if (cityBoundaryLayer) {
    map.removeLayer(cityBoundaryLayer);
    cityBoundaryLayer = null;
  }
  const demoPanel = document.getElementById('city-demo-panel');
  if (demoPanel) demoPanel.hidden = true;

  map.closePopup();
  activePopupMarker = null;
  closeRightPanel();

  applyFilters(true);
}

function updateDashboard() {
  const existing  = filteredStores.filter(s => String(s["Status"]).toLowerCase() === 'existing').length;
  const progress  = filteredStores.filter(s => String(s["Status"]).toLowerCase() === 'progress').length;
  const stat2027  = filteredStores.filter(s => String(s["Status"]).toLowerCase() === '2027').length;
  const noStore   = filteredStores.filter(s => String(s["Status"]).toLowerCase() === 'no store').length;
  const suspended = filteredStores.filter(s => String(s["Status"]).toLowerCase() === 'suspended').length;
  const totalDisplayed = filteredStores.length;

  document.getElementById('stat-total').textContent = totalDisplayed;
  document.getElementById('stat-existing').textContent = existing;
  document.getElementById('stat-progress').textContent = progress;
  document.getElementById('stat-2027').textContent = stat2027;
  document.getElementById('stat-nostore').textContent = noStore;
  document.getElementById('stat-suspended').textContent = suspended;
  document.getElementById('stores-found-text').textContent = `${totalDisplayed} location found`;

  renderStoreList();
  renderMarkers();
}

function renderStoreList() {
  const listContainer = document.getElementById('store-list');
  if (!listContainer) return;
  listContainer.innerHTML = '';

  filteredStores.forEach((store, index) => {
    const status = store["Status"] || 'No Store';
    const stUpper = status.toUpperCase();
    let badgeClass = 'badge-nostore';
    if (stUpper.includes('SUSPENDED')) {
      badgeClass = 'badge-suspended';
    } else if (stUpper.includes('EXISTING')) {
      badgeClass = 'badge-existing';
    } else if (stUpper.includes('2027')) {
      badgeClass = 'badge-2027';
    } else if (stUpper.includes('PROGRESS')) {
      badgeClass = 'badge-progress';
    }

    const storeGrade = getGradeVal(store);
    const gradeBadgeHtml = storeGrade ? `<span class="badge" style="background:#e0e7ff; color:#3730a3;">${storeGrade}</span>` : '';
    const name = store["Store Name"] || store["Mall Name"] || store["Name"] || 'Xiaomi Store';

    const lat = parseNum(store["Latitude"]);
    const lng = parseNum(store["Longitude"]);

    const demo = getDemoForCity(store["City"], store);
    const populationFormatted = formatPopulation(demo.Population);

    let mapsLink = getTextVal(store['Google Maps Link']);
    if (mapsLink === '-' || mapsLink.startsWith('1all')) {
      mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${store["City"] || ''}`.trim())}`;
    }
    const mapsBtnHtml = `<div class="maps-link-container"><a href="${escapeHtmlAttr(mapsLink)}" target="_blank" rel="noopener noreferrer" class="btn-maps-link">📍 Maps Link</a></div>`;

    const safePhotoUrl = escapeHtmlAttr(getStorePhotoSrc(store));
    const card = document.createElement('div');
    card.className = 'store-card';
    card.id = `store-card-${index}`;
    card.innerHTML = `
      <div class="store-photo">
        <img class="store-photo-image" src="${safePhotoUrl}" alt="Xiaomi showroom" loading="lazy" onerror="this.onerror=null;this.src=window.DEFAULT_STORE_PHOTO;">
        <span class="photo-kicker"><i></i> STORE VISUAL</span>
        <div class="photo-badges"><span class="badge ${badgeClass}">${status}</span>${gradeBadgeHtml}</div>
        <span class="photo-index">${String(index + 1).padStart(2, '0')}</span>
      </div>
      <div class="store-card-body">
        <div class="card-header">
          <div class="card-title">${name}</div>
        </div>
        <div class="card-partner"><span class="meta-icon">▦</span>${store["Partner"] || 'Partner not specified'}</div>
        <div class="card-address"><span class="meta-icon">⌖</span>${store["City"] || ''}${store["Province"] ? ', ' + store["Province"] : ''}</div>
        <div class="store-card-footer">
          <div class="population-block"><span>City population</span><strong>${populationFormatted}</strong></div>
          ${mapsBtnHtml.replace('maps-link-container', 'maps-link-container compact-map-link')}
        </div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') return;
      if (!isNaN(lat) && !isNaN(lng)) {
        map.flyTo([lat, lng], 14);
        if (selectedFilters.city.length > 0) {
          drawDistanceLinesFromPoint(lat, lng, 'Store Propose');
        }
      }
    });

    listContainer.appendChild(card);
  });
}

function renderMarkers() {
  const hasOpenPopup = markersLayer.getLayers().some(m => m.isPopupOpen());
  if (hasOpenPopup) return;

  markersLayer.clearLayers();
  const currentZoom = map.getZoom();

  filteredStores.forEach((store, index) => {
    const lat = parseNum(store["Latitude"]);
    const lng = parseNum(store["Longitude"]);
    if (isNaN(lat) || isNaN(lng)) return;

    const marker = L.marker([lat, lng], { icon: createMapPinIcon(store["Status"], currentZoom) });
    const name = store["Store Name"] || store["Mall Name"] || store["Name"] || 'Xiaomi Store';
    const partner = store["Partner"] || '-';
    const storeGrade = getGradeVal(store);

    const address = getTextVal(store["Address"]);
    const storeSize = getTextVal(store["Store Size"]);
    const rawCost = parseNum(store["Rental Cost"]);
    const rentalCost = !isNaN(rawCost) ? `Rp ${new Intl.NumberFormat('id-ID').format(rawCost)}` : getTextVal(store["Rental Cost"]);

    const demo = getDemoForCity(store["City"], store);
    const populationFormatted = formatPopulation(demo.Population);
    const gdpYear = formatCurrency(demo['GDP/Year']);
    const gdpMonth = formatCurrency(demo['GDP/Month']);

    let mapsLink = getTextVal(store['Google Maps Link']);
    if (mapsLink === '-' || mapsLink.startsWith('1all')) {
      mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${store["City"] || ''}`.trim())}`;
    }
    const mapsBtnHtml = `<div class="maps-link-container" style="margin-top:4px;"><a href="${escapeHtmlAttr(mapsLink)}" target="_blank" rel="noopener noreferrer" class="btn-maps-link">📍 Maps Link</a></div>`;

    marker.bindTooltip(`
      <div style="font-weight: 700; font-size: 11px; color: #0f172a; white-space: nowrap;">${name}</div>
      <div style="font-size: 9.5px; color: #64748b; margin-top: 1px; white-space: nowrap;">🏢 ${partner}</div>
    `, {
      direction: 'top', offset: [0, -25], className: 'store-hover-tooltip', permanent: false, interactive: false
    });

    const safePopupPhoto = escapeHtmlAttr(getStorePhotoSrc(store));
    marker.bindPopup(`
      <div class="map-popup-photo"><img src="${safePopupPhoto}" alt="Xiaomi showroom" onerror="this.onerror=null;this.src=window.DEFAULT_STORE_PHOTO;"></div>
      <div style="font-weight:bold; font-size:14px; margin-bottom:4px; color:#0f172a;">${name}</div>
      <div style="font-size:11px; color:#64748b; margin-bottom:6px;">${address}</div>
      ${mapsBtnHtml}
      <div style="font-size:11px; line-height:1.5; margin-top:6px; border-top:1px dashed #e2e8f0; padding-top:6px; color:#334155;">
        <b>Partner:</b> ${partner}<br>
        <b>Status:</b> ${store["Status"] || '-'}<br>
        <b>Mall Grade:</b> ${storeGrade || '-'}<br>
        <b>Store Size:</b> ${storeSize} m²<br>
        <b>Rental Cost:</b> ${rentalCost}<br>
        <b>City Population:</b> ${populationFormatted}<br>
        <b>GDP/Year:</b> ${gdpYear}<br>
        <b>GDP/Month:</b> ${gdpMonth}
      </div>
    `, { autoClose: false, closeOnClick: false });

    marker.on('mouseover', function () {
      if (!this.isPopupOpen()) {
        this.openTooltip();
      }
    });

    marker.on('mouseout', function () {
      this.closeTooltip();
    });

    marker.on('click', () => {
      activePopupMarker = marker;
      marker.closeTooltip();
      marker.openPopup();
      map.flyTo([lat, lng], 14);

      const cardEl = document.getElementById(`store-card-${index}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

        document.querySelectorAll('.store-card').forEach(c => c.classList.remove('highlight-card'));
        cardEl.classList.add('highlight-card');
        setTimeout(() => {
          cardEl.classList.remove('highlight-card');
        }, 2500);
      }

      if (selectedFilters.city.length > 0) {
        drawDistanceLinesFromPoint(lat, lng, name);
      }
    });

    marker.on('popupclose', () => {
      if (activePopupMarker === marker) {
        activePopupMarker = null;
      }
    });

    markersLayer.addLayer(marker);
  });
}

map.on('zoomend', () => {
  const hasOpenPopup = markersLayer.getLayers().some(m => m.isPopupOpen());
  if (hasOpenPopup && activePopupMarker) {
    if (!activePopupMarker.isPopupOpen()) {
      activePopupMarker.openPopup();
    }
  } else {
    renderMarkers();
  }
});

map.on('click', function (e) {
  map.closePopup();
  activePopupMarker = null;

  if (selectedFilters.city.length === 0) {
    return;
  }

  const clickedLat = e.latlng.lat;
  const clickedLng = e.latlng.lng;
  drawDistanceLinesFromPoint(clickedLat, clickedLng, 'Store Propose');
});

function drawDistanceLinesFromPoint(lat, lng, pointTitle) {
  if (customClickMarker) {
    map.removeLayer(customClickMarker);
  }
  connectionLinesGroup.clearLayers();

  const xiaomiLogoHtml = `
    <div style="width: 28px; height: 28px; filter: drop-shadow(0 2px 5px rgba(0,0,0,0.3)); display: flex; align-items: center; justify-content: center;">
      <img src="${DEFAULT_XIAOMI_LOGO}" alt="Xiaomi Logo" style="width: 100%; height: 100%; border-radius: 9px; display: block;">
    </div>
  `;

  customClickMarker = L.marker([lat, lng], {
    icon: L.divIcon({
      className: 'custom-xiaomi-click-icon',
      html: xiaomiLogoHtml,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    })
  }).addTo(map);

  const targetStores = filteredStores
    .filter(store => {
      const st = String(store["Status"]).toUpperCase();
      return st.includes('EXISTING') || st.includes('PROGRESS') || st.includes('2027');
    })
    .map(store => {
      const sLat = parseNum(store["Latitude"]);
      const sLng = parseNum(store["Longitude"]);
      if (isNaN(sLat) || isNaN(sLng)) return null;

      const distance = getDistanceInKm(lat, lng, sLat, sLng);
      return { ...store, lat: sLat, lng: sLng, distance };
    })
    .filter(Boolean)
    .sort((a, b) => a.distance - b.distance);

  targetStores.forEach((store) => {
    L.polyline([[lat, lng], [store.lat, store.lng]], {
      color: '#334155',
      weight: 1.5,
      opacity: 0.5,
      dashArray: '3, 5'
    }).addTo(connectionLinesGroup);

    const ratio = 0.82;
    const labelLat = lat + (store.lat - lat) * ratio;
    const labelLng = lng + (store.lng - lng) * ratio;
    const distStr = formatDistance(store.distance);

    L.marker([labelLat, labelLng], {
      icon: L.divIcon({
        className: 'distance-badge-wrapper',
        html: `<div style="
          background: #ffffff;
          border: 1px solid #ea580c;
          color: #c2410c;
          font-weight: 800;
          font-size: 9px;
          padding: 1px 5px;
          border-radius: 4px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.15);
          white-space: nowrap;
        ">${distStr}</div>`,
        iconSize: [50, 16],
        iconAnchor: [25, -4]
      }),
      interactive: false
    }).addTo(connectionLinesGroup);
  });

  renderRightPanel(pointTitle, lat, lng, targetStores);
}

function renderRightPanel(title, lat, lng, targetStores) {
  let panel = document.getElementById('right-info-panel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'right-info-panel';
    panel.className = 'right-info-panel';
    document.querySelector('.map-container').appendChild(panel);
  }

  let locationsHtml = targetStores.length === 0 ? `<div class="no-store-city">Tidak ada store Existing/Progress/2027 ditemukan.</div>` : '';

  targetStores.forEach(store => {
    const name = store["Store Name"] || store["Mall Name"] || store["Name"];
    locationsHtml += `
      <div class="radius-location-item">
        <div class="loc-item-header">
          <div class="loc-item-name">${name}</div>
          <div class="loc-item-dist">${formatDistance(store.distance)}</div>
        </div>
        <div class="loc-item-sub">${store["Status"]} • ${store["City"] || '-'}</div>
      </div>
    `;
  });

  panel.innerHTML = `
    <div class="radius-header">
      <div class="radius-title-box"><span>📍</span> DISTANCE MATRIX</div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <div class="radius-count-badge">${targetStores.length}</div>
        <button id="btn-toggle-collapse" class="btn-toggle-collapse">Hide ➔</button>
      </div>
    </div>
    <div class="radius-content">
      <div class="center-store-title">
        Target: <strong>${title}</strong>
        <div style="font-size:10px; color:#64748b; margin-top:2px;">Koordinat: ${lat.toFixed(4)}, ${lng.toFixed(4)}</div>
      </div>
      <div class="radius-actions">
        <button id="btn-radius-clear" class="btn-radius-action">Clear Lines</button>
        <button id="btn-radius-export" class="btn-radius-action">Export Data</button>
      </div>
      <div class="radius-locations-list">${locationsHtml}</div>
    </div>
    <div class="radius-footer-accordion"><span>✓ MAPPING ACTIVE</span></div>
  `;

  panel.style.display = 'flex';
  panel.classList.remove('collapsed');

  const btnCollapse = document.getElementById('btn-toggle-collapse');
  btnCollapse.setAttribute('type', 'button');
  btnCollapse.setAttribute('aria-expanded', 'true');
  btnCollapse.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    const isCollapsed = panel.classList.toggle('collapsed');
    btnCollapse.textContent = isCollapsed ? 'Show' : 'Hide ➔';
    btnCollapse.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    btnCollapse.setAttribute(
      'aria-label',
      isCollapsed ? 'Show distance matrix' : 'Hide distance matrix'
    );
  });

  document.getElementById('btn-radius-clear').addEventListener('click', closeRightPanel);
  document.getElementById('btn-radius-export').addEventListener('click', () => exportDistanceCSV(targetStores, title));
}

function exportDistanceCSV(rows, title) {
  const headers = ['Store Name', 'Status', 'City', 'Province', 'Distance (km)', 'Partner'];
  const lines = [headers, ...rows.map(s => [s['Store Name'] || s['Mall Name'] || s['Name'] || '', s.Status || '', s.City || '', s.Province || '', Number(s.distance || 0).toFixed(3), s.Partner || ''])];
  const csv = lines.map(row => row.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `distance-matrix-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function closeRightPanel() {
  const panel = document.getElementById('right-info-panel');
  if (panel) panel.style.display = 'none';
  if (customClickMarker) {
    map.removeLayer(customClickMarker);
    customClickMarker = null;
  }
  connectionLinesGroup.clearLayers();
}