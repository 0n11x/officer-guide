// =========================================================================
// OFFICER GUIDE — MODULAR MARITIME CALCULATORS (calculators.js)
// Add new calculators here without cluttering index.html!
// =========================================================================

function initCalculatorsModule() {
  const container = document.getElementById('calcSection');
  if (!container || container.dataset.loaded === 'true') {
    if (document.getElementById('currFrom')) initCurrencyConverter();
    return;
  }

  container.innerHTML = `


    <!-- SUB-TOOL SWITCHER -->
    <div style="display: flex; gap: 5px; margin-bottom: 12px; flex-wrap: wrap;">
      <button id="subBtnDtg" onclick="switchCalcTool('dtg')" style="flex: 1; margin: 0; padding: 8px 6px; font-size: 0.78rem; background: #3b82f6;">🧭 DTG</button>
      <button id="subBtnCurr" onclick="switchCalcTool('curr')" style="flex: 1; margin: 0; padding: 8px 6px; font-size: 0.78rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">💱 Currency</button>
      <button id="subBtnUnits" onclick="switchCalcTool('units')" style="flex: 1; margin: 0; padding: 8px 6px; font-size: 0.78rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">📏 Units</button>
    </div>


    <!-- TOOL A: DISTANCE TO GO (DTG) CALCULATOR -->
    <div id="calcDtgBox">
      <div class="card">
        <label style="color: #38bdf8;">1. Noon Position (Current)</label>
        <div class="row-2" style="gap: 5px; margin-bottom: 6px;">
          <input type="number" id="dtgLat1Deg" placeholder="Lat Deg" style="margin:0; padding:8px; font-size:0.85rem;">
          <input type="number" step="any" id="dtgLat1Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem;">
          <select id="dtgLat1Hem" style="margin:0; padding:8px; font-size:0.85rem; flex:0.7;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>
        <div class="row-2" style="gap: 5px; margin-bottom: 10px;">
          <input type="number" id="dtgLon1Deg" placeholder="Lon Deg" style="margin:0; padding:8px; font-size:0.85rem;">
          <input type="number" step="any" id="dtgLon1Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem;">
          <select id="dtgLon1Hem" style="margin:0; padding:8px; font-size:0.85rem; flex:0.7;">
            <option value="E">E</option>
            <option value="W">W</option>
          </select>
        </div>

        <label style="color: #fbbf24;">2. Next Waypoint Position</label>
        <div class="row-2" style="gap: 5px; margin-bottom: 6px;">
          <input type="number" id="dtgLat2Deg" placeholder="Lat Deg" style="margin:0; padding:8px; font-size:0.85rem;">
          <input type="number" step="any" id="dtgLat2Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem;">
          <select id="dtgLat2Hem" style="margin:0; padding:8px; font-size:0.85rem; flex:0.7;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>
        <div class="row-2" style="gap: 5px; margin-bottom: 10px;">
          <input type="number" id="dtgLon2Deg" placeholder="Lon Deg" style="margin:0; padding:8px; font-size:0.85rem;">
          <input type="number" step="any" id="dtgLon2Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem;">
          <select id="dtgLon2Hem" style="margin:0; padding:8px; font-size:0.85rem; flex:0.7;">
            <option value="E">E</option>
            <option value="W">W</option>
          </select>
        </div>

        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="dtgWpToPilot">3. Next WP to Pilot (NM)</label>
            <input type="number" step="any" id="dtgWpToPilot" placeholder="e.g., 145.5" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="dtgSpeedKts">Est. Speed (kts) [Opt]</label>
            <input type="number" step="any" id="dtgSpeedKts" placeholder="e.g., 13.5" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <button onclick="calculateDtg()" style="margin-bottom: 0;">🧭 Calculate Distance To Go</button>
      </div>

      <div class="card" id="dtgResultCard" style="display: none;">
        <label style="color: #4ade80; margin-bottom: 8px;">Passage Distance Summary</label>
        <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px; margin-bottom:8px; font-family:monospace;">
          <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.85rem;">
            <span style="color:#94a3b8;">Noon ➔ Next WP:</span>
            <span style="color:#38bdf8; font-weight:bold;" id="dtgLeg1Out">0.0 NM</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:6px; font-size:0.85rem;">
            <span style="color:#94a3b8;">Next WP ➔ Pilot Stn:</span>
            <span style="color:#cbd5e1; font-weight:bold;" id="dtgLeg2Out">0.0 NM</span>
          </div>
          <div style="display:flex; justify-content:space-between; padding-top:6px; border-top:1px solid #1e293b; font-size:1.05rem;">
            <span style="color:#fbbf24; font-weight:bold;">TOTAL DTG:</span>
            <span style="color:#4ade80; font-weight:bold;" id="dtgTotalOut">0.0 NM</span>
          </div>
        </div>
        <div id="dtgEtaOut" style="font-size:0.82rem; color:#cbd5e1; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px 10px;"></div>
      </div>
    </div>

    <!-- TOOL B: COUNTRY CURRENCY CONVERTER -->
    <div id="calcCurrBox" style="display: none;">
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <label style="margin: 0; color: #38bdf8;">Currency Converter</label>
          <button onclick="fetchLiveRatesOnline()" id="btnSyncRates" style="width: auto; margin: 0; padding: 4px 9px; font-size: 0.7rem; background: #0d9488;">🔄 Sync Rates</button>
        </div>

        <label for="currAmount">Amount</label>
        <input type="number" step="any" id="currAmount" value="100" oninput="convertCurrency()" placeholder="Enter amount">

        <label for="currFrom">From Country Currency</label>
        <select id="currFrom" onchange="convertCurrency()" style="margin-bottom: 8px; font-size: 0.88rem;"></select>

        <div style="text-align: center; margin-bottom: 6px;">
          <button onclick="swapCurrencies()" style="width: auto; margin: 0; padding: 4px 14px; font-size: 0.78rem; background: #334155;">⇅ Swap</button>
        </div>

        <label for="currTo">To Country Currency</label>
        <select id="currTo" onchange="convertCurrency()" style="margin-bottom: 10px; font-size: 0.88rem;"></select>

        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:12px; text-align:center; margin-bottom:8px;">
          <div id="currResultMain" style="font-size:1.35rem; font-weight:bold; color:#4ade80; font-family:monospace;">0.00</div>
          <div id="currRateInfo" style="font-size:0.75rem; color:#94a3b8; margin-top:4px; font-family:monospace;"></div>
        </div>

        <div style="display:flex; gap:6px; align-items:center;">
          <input type="number" step="any" id="customRateInput" placeholder="Custom Port Rate (Optional)" style="margin:0; padding:7px; font-size:0.8rem;">
          <button onclick="applyCustomPortRate()" style="width:auto; margin:0; padding:7px 10px; font-size:0.75rem; background:#0284c7; white-space:nowrap;">Use Rate</button>
        </div>
      </div>
    </div>


    <!-- TOOL C: MARITIME UNIT CONVERTER -->
    <div id="calcUnitsBox" style="display: none;">
      <div class="card">
        <label for="unitCategory">Category</label>
        <select id="unitCategory" onchange="populateUnitDropdowns()" style="margin-bottom: 8px; font-size: 0.88rem;">
          <option value="speed">💨 Speed (kts, km/h, m/s, mph)</option>
          <option value="distance">📍 Distance & Depth (NM, Cables, m, ft, Fathoms)</option>
          <option value="temp">🌡️ Temperature (°C, °F, K)</option>
          <option value="pressure">🧭 Barometer / Pressure (hPa/mb, inHg, Bar, PSI)</option>
          <option value="weight">⚓ Cargo / Weight (MT, Long Tons, kg, lbs)</option>
          <option value="volume">🛢️ Bunkers / Volume (m³, Liters, US Gal, Barrels)</option>
        </select>

        <label for="unitInputVal">Value</label>
        <input type="number" step="any" id="unitInputVal" value="1" oninput="convertMaritimeUnit()" placeholder="Enter value">

        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="unitFromSel">From</label>
            <select id="unitFromSel" onchange="convertMaritimeUnit()" style="margin: 0; font-size: 0.85rem;"></select>
          </div>
          <div>
            <label for="unitToSel">To</label>
            <select id="unitToSel" onchange="convertMaritimeUnit()" style="margin: 0; font-size: 0.85rem;"></select>
          </div>
        </div>

        <div style="text-align: center; margin-bottom: 8px;">
          <button onclick="swapMaritimeUnits()" style="width: auto; margin: 0; padding: 4px 14px; font-size: 0.78rem; background: #334155;">⇅ Swap Units</button>
        </div>

        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:12px; text-align:center;">
          <div id="unitResultMain" style="font-size:1.35rem; font-weight:bold; color:#4ade80; font-family:monospace;">0.00</div>
          <div id="unitFormulaInfo" style="font-size:0.75rem; color:#94a3b8; margin-top:4px; font-family:monospace;"></div>
        </div>
      </div>
    </div>

  `;

  container.dataset.loaded = 'true';
  initCurrencyConverter();
}

function switchCalcTool(sub) {
  document.getElementById('calcDtgBox').style.display = (sub === 'dtg') ? 'block' : 'none';
  document.getElementById('calcCurrBox').style.display = (sub === 'curr') ? 'block' : 'none';
  document.getElementById('calcUnitsBox').style.display = (sub === 'units') ? 'block' : 'none';

  const tabs = { dtg: 'subBtnDtg', curr: 'subBtnCurr', units: 'subBtnUnits' };
  Object.entries(tabs).forEach(([key, btnId]) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const active = (sub === key);
    btn.style.background = active ? '#3b82f6' : '#1e293b';
    btn.style.color = active ? '#fff' : '#94a3b8';
  });

  if (sub === 'curr') initCurrencyConverter();
  if (sub === 'units') {
    const fromSel = document.getElementById('unitFromSel');
    if (fromSel && !fromSel.options.length) populateUnitDropdowns();
    else convertMaritimeUnit();
  }
}


function dmsToDecimal(degId, minId, hemId) {
  const deg = parseFloat(document.getElementById(degId).value);
  const min = parseFloat(document.getElementById(minId).value) || 0;
  const hem = document.getElementById(hemId).value;
  if (isNaN(deg)) return NaN;
  let val = Math.abs(deg) + (min / 60);
  if (hem === 'S' || hem === 'W') val = -val;
  return val;
}

function calculateDtg() {
  const lat1 = dmsToDecimal('dtgLat1Deg', 'dtgLat1Min', 'dtgLat1Hem');
  const lon1 = dmsToDecimal('dtgLon1Deg', 'dtgLon1Min', 'dtgLon1Hem');
  const lat2 = dmsToDecimal('dtgLat2Deg', 'dtgLat2Min', 'dtgLat2Hem');
  const lon2 = dmsToDecimal('dtgLon2Deg', 'dtgLon2Min', 'dtgLon2Hem');
  const wpToPilot = parseFloat(document.getElementById('dtgWpToPilot').value) || 0;
  const spd = parseFloat(document.getElementById('dtgSpeedKts').value) || 0;

  if ([lat1, lon1, lat2, lon2].some(isNaN)) {
    return alert("Please enter Degrees for both Noon Position and Next Waypoint.");
  }

  const rad = Math.PI / 180;
  const deg = 180 / Math.PI;
  const phi1 = lat1 * rad;
  const phi2 = lat2 * rad;
  const dPhi = (lat2 - lat1) * rad;
  const dLam = (lon2 - lon1) * rad;

  const a = Math.sin(dPhi / 2) * Math.sin(dPhi / 2) +
            Math.cos(phi1) * Math.cos(phi2) *
            Math.sin(dLam / 2) * Math.sin(dLam / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const leg1Nm = 3440.065 * c;

  const y = Math.sin(dLam) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLam);
  let initCrs = (Math.atan2(y, x) * deg + 360) % 360;

  const totalDtg = leg1Nm + wpToPilot;
  document.getElementById('dtgLeg1Out').textContent = `${leg1Nm.toFixed(1)} NM (Crs ${Math.round(initCrs).toString().padStart(3, '0')}°T)`;
  document.getElementById('dtgLeg2Out').textContent = `${wpToPilot.toFixed(1)} NM`;
  document.getElementById('dtgTotalOut').textContent = `${totalDtg.toFixed(1)} NM`;

  const etaBox = document.getElementById('dtgEtaOut');
  if (spd > 0) {
    const totalHours = totalDtg / spd;
    const days = Math.floor(totalHours / 24);
    const hrs = Math.floor(totalHours % 24);
    const mins = Math.round((totalHours - Math.floor(totalHours)) * 60);
    const etaDate = new Date(Date.now() + totalHours * 3600000);
    const etaStr = etaDate.toUTCString().slice(0, 22) + ' UTC';
    etaBox.innerHTML = `⏱️ Steaming Time @ <b>${spd} kts</b>: <b>${days}d ${hrs}h ${mins}m</b><br>⚓ Est. Pilot Arrival: <b style="color:#38bdf8;">${etaStr}</b>`;
  } else {
    etaBox.textContent = "💡 Enter Est. Speed (kts) above to also calculate steaming time & Pilot Station ETA.";
  }

  document.getElementById('dtgResultCard').style.display = 'block';
}

const countryCurrencies = [
  { code: "USD", label: "United States — USD ($)", rate: 1.0 },
  { code: "EUR", label: "Netherlands / Europe — EUR (€)", rate: 0.92 },
  { code: "PHP", label: "Philippines — PHP (₱)", rate: 58.5 },
  { code: "SGD", label: "Singapore — SGD (S$)", rate: 1.34 },
  { code: "GBP", label: "United Kingdom — GBP (£)", rate: 0.79 },
  { code: "JPY", label: "Japan — JPY (¥)", rate: 152.0 },
  { code: "CNY", label: "China — CNY (¥)", rate: 7.24 },
  { code: "KRW", label: "South Korea — KRW (₩)", rate: 1380.0 },
  { code: "AED", label: "United Arab Emirates — AED", rate: 3.67 },
  { code: "SAR", label: "Saudi Arabia — SAR", rate: 3.75 },
  { code: "QAR", label: "Qatar — QAR", rate: 3.64 },
  { code: "INR", label: "India — INR (₹)", rate: 84.4 },
  { code: "MYR", label: "Malaysia — MYR (RM)", rate: 4.45 },
  { code: "IDR", label: "Indonesia — IDR (Rp)", rate: 15850.0 },
  { code: "THB", label: "Thailand — THB (฿)", rate: 34.5 },
  { code: "VND", label: "Vietnam — VND (₫)", rate: 25400.0 },
  { code: "TWD", label: "Taiwan — TWD (NT$)", rate: 32.4 },
  { code: "HKD", label: "Hong Kong — HKD (HK$)", rate: 7.78 },
  { code: "AUD", label: "Australia — AUD (A$)", rate: 1.53 },
  { code: "NZD", label: "New Zealand — NZD (NZ$)", rate: 1.69 },
  { code: "CAD", label: "Canada — CAD (C$)", rate: 1.39 },
  { code: "BRL", label: "Brazil — BRL (R$)", rate: 5.75 },
  { code: "ARS", label: "Argentina — ARS ($)", rate: 1005.0 },
  { code: "CLP", label: "Chile — CLP ($)", rate: 975.0 },
  { code: "PAB", label: "Panama — PAB / USD (B/.)", rate: 1.0 },
  { code: "ZAR", label: "South Africa — ZAR (R)", rate: 18.1 },
  { code: "EGP", label: "Egypt — EGP (E£)", rate: 49.3 },
  { code: "NGN", label: "Nigeria — NGN (₦)", rate: 1650.0 },
  { code: "TRY", label: "Turkey — TRY (₺)", rate: 34.4 },
  { code: "NOK", label: "Norway — NOK (kr)", rate: 11.05 },
  { code: "PLN", label: "Poland — PLN (zł)", rate: 4.05 },
  { code: "OMR", label: "Oman — OMR", rate: 0.385 }
];

let savedRates = JSON.parse(localStorage.getItem('seafarerCurrencyRates')) || null;
let customPairRate = null;

function getRateFor(code) {
  if (savedRates && savedRates[code]) return savedRates[code];
  const found = countryCurrencies.find(c => c.code === code);
  return found ? found.rate : 1.0;
}

function initCurrencyConverter() {
  const fromSel = document.getElementById('currFrom');
  const toSel = document.getElementById('currTo');
  if (!fromSel) return;
  if (!fromSel.options.length) {
    const optsHTML = countryCurrencies.map(c => `<option value="${c.code}">${c.label}</option>`).join('');
    fromSel.innerHTML = optsHTML;
    toSel.innerHTML = optsHTML;
    fromSel.value = 'USD';
    toSel.value = 'PHP';
  }
  convertCurrency();
}

function swapCurrencies() {
  const fromSel = document.getElementById('currFrom');
  const toSel = document.getElementById('currTo');
  const temp = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value = temp;
  customPairRate = null;
  document.getElementById('customRateInput').value = '';
  convertCurrency();
}

function applyCustomPortRate() {
  const val = parseFloat(document.getElementById('customRateInput').value);
  if (!val || val <= 0) return alert("Enter a valid exchange rate.");
  customPairRate = val;
  convertCurrency();
}

function convertCurrency() {
  const amt = parseFloat(document.getElementById('currAmount').value) || 0;
  const fromCode = document.getElementById('currFrom').value || 'USD';
  const toCode = document.getElementById('currTo').value || 'PHP';

  const rate = customPairRate !== null
    ? customPairRate
    : (getRateFor(toCode) / getRateFor(fromCode));

  const result = amt * rate;
  document.getElementById('currResultMain').textContent = `${result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${toCode}`;
  document.getElementById('currRateInfo').textContent = `1 ${fromCode} = ${rate.toFixed(4)} ${toCode} ${customPairRate !== null ? '(Custom Port Rate)' : (savedRates ? '(Synced)' : '(Offline Base)')}`;
}

async function fetchLiveRatesOnline() {
  if (!navigator.onLine) return alert("You are currently offline. Using saved offline exchange rates.");
  const btn = document.getElementById('btnSyncRates');
  btn.textContent = 'Syncing...';
  try {
    const res = await fetch('https://er-api.com');
    const data = await res.json();
    if (data && data.rates) {
      savedRates = data.rates;
      localStorage.setItem('seafarerCurrencyRates', JSON.stringify(savedRates));
      customPairRate = null;
      convertCurrency();
      alert("✅ Exchange rates updated and saved for offline use!");
    }
  } catch (e) {
    alert("Could not reach exchange server. Using offline rates.");
  }
  btn.textContent = '🔄 Sync Rates';
}


// =========================================================================
// TOOL C: MARITIME UNIT CONVERTER ENGINE
// =========================================================================
const unitDefinitions = {
  speed: {
    base: 'm/s',
    units: {
      'kts': { label: 'Knots (kts)', toBase: 0.514444 },
      'kmh': { label: 'Kilometers/hr (km/h)', toBase: 0.277778 },
      'ms':  { label: 'Meters/sec (m/s)', toBase: 1 },
      'mph': { label: 'Miles/hr (mph)', toBase: 0.44704 }
    },
    defaults: ['kts', 'kmh']
  },
  distance: {
    base: 'm',
    units: {
      'nm':     { label: 'Nautical Miles (NM)', toBase: 1852 },
      'cables': { label: 'Cables (1/10 NM)', toBase: 185.2 },
      'm':      { label: 'Meters (m)', toBase: 1 },
      'km':     { label: 'Kilometers (km)', toBase: 1000 },
      'ft':     { label: 'Feet (ft)', toBase: 0.3048 },
      'fathom': { label: 'Fathoms (ftm)', toBase: 1.8288 },
      'yd':     { label: 'Yards (yd)', toBase: 0.9144 },
      'mi':     { label: 'Statute Miles (mi)', toBase: 1609.344 }
    },
    defaults: ['nm', 'km']
  },
  temp: {
    isTemp: true,
    units: {
      'C': { label: 'Celsius (°C)' },
      'F': { label: 'Fahrenheit (°F)' },
      'K': { label: 'Kelvin (K)' }
    },
    defaults: ['C', 'F']
  },
  pressure: {
    base: 'hPa',
    units: {
      'hPa':  { label: 'Hectopascals / mb (hPa)', toBase: 1 },
      'inHg': { label: 'Inches of Mercury (inHg)', toBase: 33.8639 },
      'mmHg': { label: 'mm of Mercury (mmHg)', toBase: 1.33322 },
      'bar':  { label: 'Bar', toBase: 1000 },
      'psi':  { label: 'PSI (lbf/in²)', toBase: 68.9476 }
    },
    defaults: ['hPa', 'inHg']
  },
  weight: {
    base: 'kg',
    units: {
      'mt':  { label: 'Metric Tons (MT)', toBase: 1000 },
      'lt':  { label: 'Long Tons (UK / LT)', toBase: 1016.047 },
      'st':  { label: 'Short Tons (US / ST)', toBase: 907.185 },
      'kg':  { label: 'Kilograms (kg)', toBase: 1 },
      'lbs': { label: 'Pounds (lbs)', toBase: 0.453592 }
    },
    defaults: ['mt', 'lt']
  },
  volume: {
    base: 'L',
    units: {
      'm3':  { label: 'Cubic Meters (m³)', toBase: 1000 },
      'L':   { label: 'Liters (L)', toBase: 1 },
      'gal': { label: 'US Gallons (gal)', toBase: 3.78541 },
      'bbl': { label: 'Oil Barrels (bbl)', toBase: 158.987 }
    },
    defaults: ['m3', 'bbl']
  }
};

function populateUnitDropdowns() {
  const cat = document.getElementById('unitCategory').value;
  const spec = unitDefinitions[cat];
  const fromSel = document.getElementById('unitFromSel');
  const toSel = document.getElementById('unitToSel');

  const optionsHTML = Object.entries(spec.units)
    .map(([key, info]) => `<option value="${key}">${info.label}</option>`)
    .join('');

  fromSel.innerHTML = optionsHTML;
  toSel.innerHTML = optionsHTML;
  fromSel.value = spec.defaults[0];
  toSel.value = spec.defaults[1];
  convertMaritimeUnit();
}

function swapMaritimeUnits() {
  const fromSel = document.getElementById('unitFromSel');
  const toSel = document.getElementById('unitToSel');
  const temp = fromSel.value;
  fromSel.value = toSel.value;
  toSel.value = temp;
  convertMaritimeUnit();
}

function convertMaritimeUnit() {
  const cat = document.getElementById('unitCategory').value;
  const spec = unitDefinitions[cat];
  const val = parseFloat(document.getElementById('unitInputVal').value);
  const fromKey = document.getElementById('unitFromSel').value;
  const toKey = document.getElementById('unitToSel').value;

  const resEl = document.getElementById('unitResultMain');
  const infoEl = document.getElementById('unitFormulaInfo');

  if (isNaN(val)) {
    resEl.textContent = '0.00';
    infoEl.textContent = '';
    return;
  }

  let output = 0;
  if (spec.isTemp) {
    let celsius = val;
    if (fromKey === 'F') celsius = (val - 32) * (5 / 9);
    if (fromKey === 'K') celsius = val - 273.15;

    if (toKey === 'C') output = celsius;
    if (toKey === 'F') output = (celsius * 9 / 5) + 32;
    if (toKey === 'K') output = celsius + 273.15;
  } else {
    const inBase = val * spec.units[fromKey].toBase;
    output = inBase / spec.units[toKey].toBase;
  }

  const formatted = Math.abs(output) >= 1000
    ? output.toLocaleString(undefined, { maximumFractionDigits: 3 })
    : Number(output.toFixed(4)).toString();

  resEl.textContent = `${formatted} ${toKey}`;
  infoEl.textContent = `${val} ${spec.units[fromKey].label} = ${formatted} ${spec.units[toKey].label}`;
}
