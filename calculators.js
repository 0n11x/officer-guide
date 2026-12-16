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
    <div style="display: flex; gap: 4px; margin-bottom: 12px; flex-wrap: wrap;">
      <button id="subBtnDr" onclick="switchCalcTool('dr')" style="flex: 1; min-width: 22%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #3b82f6;">📍 DR Pos</button>
      <button id="subBtnDtg" onclick="switchCalcTool('dtg')" style="flex: 1; min-width: 22%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">🧭 DTG</button>
      <button id="subBtnEta" onclick="switchCalcTool('eta')" style="flex: 1; min-width: 22%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">⏱️ ETA</button>
      <button id="subBtnComp" onclick="switchCalcTool('comp')" style="flex: 1; min-width: 22%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">🧲 Compass</button>
      <button id="subBtnWind" onclick="switchCalcTool('wind')" style="flex: 1; min-width: 28%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">💨 Wind</button>
      <button id="subBtnCurr" onclick="switchCalcTool('curr')" style="flex: 1; min-width: 28%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">💱 Currency</button>
      <button id="subBtnUnits" onclick="switchCalcTool('units')" style="flex: 1; min-width: 28%; margin: 0; padding: 8px 4px; font-size: 0.75rem; background: #1e293b; border: 1px solid #334155; color: #94a3b8;">📏 Units</button>
    </div>


    <!-- TOOL A: DISTANCE TO GO (DTG) CALCULATOR -->
    <div id="calcDtgBox" style="display: none;">
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <label style="color: #38bdf8; margin: 0;">1. Noon Position (Current)</label>
          <button type="button" onclick="copyDrToDtgNoon()" style="width: auto; margin: 0; padding: 3px 8px; font-size: 0.7rem; background: #334155; color: #cbd5e1;">📋 Copy DR Pos</button>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 6px;">
          <input type="number" id="dtgLat1Deg" placeholder="Lat Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="dtgLat1Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="dtgLat1Hem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 10px;">
          <input type="number" id="dtgLon1Deg" placeholder="Lon Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="dtgLon1Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="dtgLon1Hem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="E">E</option>
            <option value="W">W</option>
          </select>
        </div>

        <label style="color: #fbbf24;">2. Next Waypoint Position</label>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 6px;">
          <input type="number" id="dtgLat2Deg" placeholder="Lat Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="dtgLat2Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="dtgLat2Hem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 10px;">
          <input type="number" id="dtgLon2Deg" placeholder="Lon Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="dtgLon2Min" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="dtgLon2Hem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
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



    <!-- TOOL D: DEAD RECKONING (DR) POSITION CALCULATOR (DEFAULT FIRST TAB) -->
    <div id="calcDrBox">
      <div class="card">
        <label style="color: #38bdf8; margin-bottom: 6px;">1. Present / Fix Position</label>

        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 6px;">
          <input type="number" id="drLatDeg" placeholder="Lat Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="drLatMin" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="drLatHem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 10px;">
          <input type="number" id="drLonDeg" placeholder="Lon Deg" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="drLonMin" placeholder="Min (00.0)" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="drLonHem" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="E">E</option>
            <option value="W">W</option>
          </select>
        </div>

        <label style="color: #fbbf24;">2. Course, Speed & Steaming Time</label>
        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="drCourse">True Course (°T)</label>
            <input type="number" step="any" id="drCourse" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="drSpeed">Speed (kts)</label>
            <input type="number" step="any" id="drSpeed" placeholder="e.g., 14.2" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <div class="row-2" style="gap: 6px; margin-bottom: 10px;">
          <div>
            <label for="drHours">Steaming Hours</label>
            <input type="number" step="any" id="drHours" placeholder="e.g., 4" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="drMins">Minutes [Opt]</label>
            <input type="number" step="any" id="drMins" placeholder="e.g., 30" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <div style="display: flex; gap: 6px;">
          <button onclick="calculateDrPosition()" style="flex: 1; margin-bottom: 0;">📍 Calculate DR Position</button>
          <button onclick="resetDrCalculator()" style="width: auto; margin-bottom: 0; padding: 0 12px; background: #334155;">↺</button>
        </div>
      </div>

      <div class="card" id="drResultCard" style="display: none;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <label style="color: #4ade80; margin: 0;">Projected DR Position</label>
          <button onclick="advanceDrToPresent()" style="width: auto; margin: 0; padding: 4px 9px; font-size: 0.72rem; background: #0d9488;">⬆️ Use as Next Fix</button>
        </div>

        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:12px; text-align:center; margin-bottom:8px; font-family:monospace;">
          <div id="drOutLat" style="font-size:1.25rem; font-weight:bold; color:#4ade80; margin-bottom:4px;">00° 00.0' N</div>
          <div id="drOutLon" style="font-size:1.25rem; font-weight:bold; color:#38bdf8;">000° 00.0' E</div>
        </div>

        <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:9px 10px; font-family:monospace; font-size:0.82rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span style="color:#94a3b8;">Distance Run:</span>
            <span style="color:#fbbf24; font-weight:bold;" id="drOutDist">0.0 NM</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span style="color:#94a3b8;">d'Lat:</span>
            <span style="color:#cbd5e1;" id="drOutDlat">0.0' N</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:#94a3b8;">d'Long:</span>
            <span style="color:#cbd5e1;" id="drOutDlon">0.0' E</span>
          </div>
        </div>
      </div>
    </div>


    <!-- TOOL E: ETA & REQUIRED SPEED CALCULATOR -->
    <div id="calcEtaBox" style="display: none;">
      <div class="card">
        <label for="etaMode">Calculation Mode</label>
        <select id="etaMode" onchange="toggleEtaMode()" style="margin-bottom: 10px; font-size: 0.85rem;">
          <option value="findEta">1. Find ETA (from Distance & Speed)</option>
          <option value="findSpd">2. Find Required Speed (from Target ETA)</option>
        </select>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <label for="etaDist" style="margin: 0;">Distance To Go (NM)</label>
          <button onclick="copyDtgToEta()" style="width: auto; margin: 0; padding: 3px 8px; font-size: 0.7rem; background: #334155; color: #cbd5e1;">📋 Copy Total DTG</button>
        </div>
        <input type="number" step="any" id="etaDist" placeholder="e.g., 842.5" style="margin-bottom: 8px;">

        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="etaStartUtc">Departure / Now (UTC)</label>
            <input type="datetime-local" id="etaStartUtc" style="margin: 0; padding: 7px; font-size: 0.78rem;">
          </div>
          <div>
            <label for="etaZoneOffset">Dest. Zone (UTC ±)</label>
            <input type="number" step="0.5" id="etaZoneOffset" value="0" placeholder="e.g., +8 or -5" style="margin: 0; padding: 8px; font-size: 0.85rem;">
          </div>
        </div>

        <div id="etaSpeedInputBox" style="margin-bottom: 10px;">
          <label for="etaSpeed">Planned Speed (kts)</label>
          <input type="number" step="any" id="etaSpeed" placeholder="e.g., 13.8" style="margin: 0;">
        </div>

        <div id="etaTargetInputBox" style="display: none; margin-bottom: 10px;">
          <label for="etaTargetUtc">Required Arrival Time (UTC)</label>
          <input type="datetime-local" id="etaTargetUtc" style="margin: 0; padding: 7px; font-size: 0.82rem;">
        </div>

        <div style="display: flex; gap: 6px;">
          <button onclick="calculateEtaTool()" style="flex: 1; margin-bottom: 0;">⏱️ Calculate</button>
          <button onclick="setEtaNowUtc()" style="width: auto; margin-bottom: 0; padding: 0 10px; font-size: 0.75rem; background: #334155;">Now UTC</button>
        </div>
      </div>

      <div class="card" id="etaResultCard" style="display: none;">
        <label style="color: #4ade80; margin-bottom: 8px;">Passage Timing Result</label>
        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:12px; text-align:center; margin-bottom:8px; font-family:monospace;">
          <div id="etaPrimaryOut" style="font-size:1.1rem; font-weight:bold; color:#4ade80; margin-bottom:4px;">--</div>
          <div id="etaSecondaryOut" style="font-size:0.88rem; color:#38bdf8;">--</div>
        </div>
        <div id="etaDurationOut" style="font-size:0.82rem; color:#cbd5e1; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px 10px; font-family:monospace;"></div>
      </div>
    </div>

      <!-- TOOL F: COMPASS ERROR RECORD BOOK + CELESTIAL Zn FINDER (SUN & STARS) -->
    <div id="calcCompBox" style="display: none;">

      <!-- CELESTIAL TRUE AZIMUTH (Zn) FINDER FOR COLUMN 1 -->
      <div class="card" style="border: 1px solid #334155;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 4px;">
          <label style="color: #fbbf24; margin: 0;">🔭 Auto-Find Col 1: Sun / Star Azimuth (Zn)</label>
          <div style="display: flex; gap: 4px;">
            <button type="button" onclick="copyDrOrNoonToCel()" style="width: auto; margin: 0; padding: 4px 7px; font-size: 0.7rem; background: #334155; color: #cbd5e1;">📋 Copy Pos</button>
            <button type="button" onclick="fillCelestialGpsUtc()" style="width: auto; margin: 0; padding: 4px 9px; font-size: 0.72rem; background: #0d9488;">🛰️ GPS & UTC</button>
          </div>
        </div>

        <label style="color: #94a3b8; font-size: 0.75rem; margin-bottom: 4px;">Latitude (Deg / Min / N-S)</label>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 6px;">
          <input type="number" id="celLatDeg" placeholder="Lat Deg" style="margin:0; padding:7px; font-size:0.82rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="celLatMin" placeholder="Min (00.0)" style="margin:0; padding:7px; font-size:0.82rem; width:100%; box-sizing:border-box;">
          <select id="celLatHem" style="margin:0; padding:7px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="N">N</option>
            <option value="S">S</option>
          </select>
        </div>

        <label style="color: #94a3b8; font-size: 0.75rem; margin-bottom: 4px;">Longitude (Deg / Min / E-W)</label>
        <div style="display: grid; grid-template-columns: 1fr 1fr 72px; gap: 5px; margin-bottom: 8px;">
          <input type="number" id="celLonDeg" placeholder="Lon Deg" style="margin:0; padding:7px; font-size:0.82rem; width:100%; box-sizing:border-box;">
          <input type="number" step="any" id="celLonMin" placeholder="Min (00.0)" style="margin:0; padding:7px; font-size:0.82rem; width:100%; box-sizing:border-box;">
          <select id="celLonHem" style="margin:0; padding:7px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="E">E</option>
            <option value="W">W</option>
          </select>
        </div>

        <!-- UTC DATE, TIME & SEPARATE SECONDS INPUT FOR MOBILE -->
        <div style="display: grid; grid-template-columns: 1fr 68px; gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="celUtcTime">UTC Date & Time (HH:MM)</label>
            <input type="datetime-local" id="celUtcTime" style="margin:0; padding:6px; font-size:0.75rem; width:100%; box-sizing:border-box;">
          </div>
          <div>
            <label for="celUtcSec">Sec (SS)</label>
            <input type="number" id="celUtcSec" min="0" max="59" placeholder="00" style="margin:0; padding:6px; font-size:0.82rem; text-align:center; width:100%; box-sizing:border-box;">
          </div>
        </div>

        <div style="margin-bottom: 8px;">
          <label for="celBodyFilter">Celestial Body</label>
          <select id="celBodyFilter" style="margin:0; padding:7px; font-size:0.82rem; width:100%; box-sizing:border-box;">
            <option value="all">☀️ Sun + ⭐ Visible Stars</option>
            <option value="sun">☀️ Sun Only</option>
            <option value="stars">⭐ Visible Stars Only</option>
          </select>
        </div>

        <button type="button" onclick="findCelestialAzimuths()" style="margin-bottom: 0; background: #0284c7;">🔭 Calculate True Azimuth (Zn)</button>

        <!-- CELESTIAL RESULTS LIST -->
        <div id="celResultsWrapper" style="display: none; margin-top: 10px;">
          <div style="font-size: 0.72rem; color: #94a3b8; margin-bottom: 6px;">Tap a body below to auto-fill <b>1. True Bearing (°T)</b>:</div>
          <div id="celResultsList" style="max-height: 210px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px;"></div>
        </div>
      </div>

      <!-- COMPASS ERROR LOGBOOK INPUTS (COLUMNS 1 - 9) -->
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <label style="color: #38bdf8; margin: 0;">Compass Error Log (Cols 1 – 9)</label>
          <span id="compSelectedBodyBadge" style="font-size: 0.72rem; color: #fbbf24; font-weight: bold;"></span>
        </div>

        <!-- COLUMNS 1 & 2 -->
        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="compCol1TrueBrg">1. True Bearing (°T)</label>
            <input type="number" step="any" id="compCol1TrueBrg" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="compCol2GyroBrg">2. Gyro Bearing (°G)</label>
            <input type="number" step="any" id="compCol2GyroBrg" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <!-- COLUMNS 4 & 6 -->
        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="compCol4GyroCrs">4. Gyro Course (°G)</label>
            <input type="number" step="any" id="compCol4GyroCrs" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="compCol6StdCrs">6. Std Compass Crs (°C)</label>
            <input type="number" step="any" id="compCol6StdCrs" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <!-- COLUMN 8 -->
        <label for="compCol8VarVal">8. Chart Variation</label>
        <div style="display: grid; grid-template-columns: 1fr 95px; gap: 6px; margin-bottom: 10px;">
          <input type="number" step="any" id="compCol8VarVal" placeholder="e.g., 2.5" style="margin:0; padding:8px; font-size:0.85rem; width:100%; box-sizing:border-box;">
          <select id="compCol8VarDir" style="margin:0; padding:8px 4px; font-size:0.85rem; font-weight:bold; text-align:center; width:100%; box-sizing:border-box;">
            <option value="E">East (E)</option>
            <option value="W">West (W)</option>
          </select>
        </div>

        <div style="display: flex; gap: 6px;">
          <button onclick="calculateCompassLogBook()" style="flex: 1; margin-bottom: 0;">🧲 Calculate Log Entries</button>
          <button onclick="resetCompassLogBook()" style="width: auto; margin-bottom: 0; padding: 0 12px; background: #334155;">↺</button>
        </div>
      </div>

      <!-- LOGBOOK RESULTS CARD (HEADER + COLUMNS 1 TO 9 IN ORDER) -->
      <div class="card" id="compResultCard" style="display: none;">
        <label style="color: #4ade80; margin-bottom: 8px;">Compass Record Book Entries</label>

        <!-- DATE, TIME & POSITION HEADER -->
        <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px 10px; margin-bottom:8px; font-family:monospace; font-size:0.8rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span style="color:#94a3b8;">Date / Time (UTC):</span>
            <span style="color:#fbbf24; font-weight:bold;" id="compOutDateTime">--</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:#94a3b8;">Position:</span>
            <span style="color:#38bdf8; font-weight:bold;" id="compOutPos">--</span>
          </div>
        </div>

        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:10px; font-family:monospace; font-size:0.85rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#94a3b8;">1. True Bearing:</span>
            <span style="color:#cbd5e1;" id="compOut1">--</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#94a3b8;">2. Gyro Bearing:</span>
            <span style="color:#cbd5e1;" id="compOut2">--</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:6px; padding-bottom:6px; border-bottom:1px solid #1e293b;">
            <span style="color:#fbbf24; font-weight:bold;">3. Gyro Error:</span>
            <span style="color:#4ade80; font-weight:bold;" id="compOut3">--</span>
          </div>

          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#94a3b8;">4. Gyro Compass Crs:</span>
            <span style="color:#cbd5e1;" id="compOut4">--</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:6px; padding-bottom:6px; border-bottom:1px solid #1e293b;">
            <span style="color:#fbbf24; font-weight:bold;">5. True Course:</span>
            <span style="color:#38bdf8; font-weight:bold;" id="compOut5">--</span>
          </div>

          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#94a3b8;">6. Std Compass Crs:</span>
            <span style="color:#cbd5e1;" id="compOut6">--</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#fbbf24; font-weight:bold;">7. Total Error:</span>
            <span style="color:#4ade80; font-weight:bold;" id="compOut7">--</span>
          </div>
          <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
            <span style="color:#94a3b8;">8. Variation:</span>
            <span style="color:#cbd5e1;" id="compOut8">--</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:#fbbf24; font-weight:bold;">9. Deviation:</span>
            <span style="color:#38bdf8; font-weight:bold;" id="compOut9">--</span>
          </div>
        </div>
      </div>
    </div> <!-- Closes #calcCompBox -->



    <!-- TOOL G: TRUE WIND CALCULATOR -->
    <div id="calcWindBox" style="display: none;">
      <div class="card">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <label style="color: #38bdf8; margin: 0;">Ship's Course & Speed</label>
          <button type="button" onclick="copyDrCrsSpdToWind()" style="width: auto; margin: 0; padding: 3px 8px; font-size: 0.7rem; background: #334155; color: #cbd5e1;">📋 Copy DR Crs/Spd</button>
        </div>

        <div class="row-2" style="gap: 6px; margin-bottom: 10px;">
          <div>
            <label for="windShipCrs">Ship True Course (°T)</label>
            <input type="number" step="any" id="windShipCrs" placeholder="000 - 360" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="windShipSpd">Ship Speed (kts)</label>
            <input type="number" step="any" id="windShipSpd" placeholder="e.g., 14.5" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <label style="color: #fbbf24; margin-bottom: 6px;">Apparent (Relative) Wind</label>
        <div class="row-2" style="gap: 6px; margin-bottom: 8px;">
          <div>
            <label for="windRelMode">Angle Reference</label>
            <select id="windRelMode" style="margin:0; padding:8px; font-size:0.82rem;">
              <option value="rel360">Relative 000°–360° (000° = Bow)</option>
              <option value="stbd">Starboard Bow (000°–180° R)</option>
              <option value="port">Port Bow (000°–180° L)</option>
            </select>
          </div>
          <div>
            <label for="windAppAngle">Apparent Angle (°)</label>
            <input type="number" step="any" id="windAppAngle" placeholder="e.g., 045" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
        </div>

        <div class="row-2" style="gap: 6px; margin-bottom: 10px;">
          <div>
            <label for="windAppSpd">Apparent Wind Speed</label>
            <input type="number" step="any" id="windAppSpd" placeholder="e.g., 22.0" style="margin:0; padding:8px; font-size:0.85rem;">
          </div>
          <div>
            <label for="windSpdUnit">Speed Unit</label>
            <select id="windSpdUnit" style="margin:0; padding:8px; font-size:0.85rem;">
              <option value="kts" selected>Knots (kts)</option>
              <option value="ms">Meters/sec (m/s)</option>
              <option value="kmh">km/h</option>
            </select>
          </div>
        </div>

        <div style="display: flex; gap: 6px;">
          <button type="button" onclick="calculateCalcTrueWind()" style="flex: 1; margin-bottom: 0;">💨 Calculate True Wind</button>
          <button type="button" onclick="resetTrueWind()" style="width: auto; margin-bottom: 0; padding: 0 12px; background: #334155;">↺</button>
        </div>
      </div>

      <!-- MAKE SURE THIS RESULT CARD IS RIGHT HERE INSIDE calcWindBox -->
      <div class="card" id="windResultCard" style="display: none;">
        <label style="color: #4ade80; margin-bottom: 8px;">True Wind Log Summary</label>
        <div style="background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:12px; text-align:center; margin-bottom:8px; font-family:monospace;">
          <div id="windTrueDirOut" style="font-size:1.25rem; font-weight:bold; color:#4ade80; margin-bottom:4px;">000° T (N)</div>
          <div id="windTrueSpdOut" style="font-size:1.15rem; font-weight:bold; color:#38bdf8;">0.0 kts</div>
        </div>

        <div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:9px 10px; font-family:monospace; font-size:0.82rem;">
          <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
            <span style="color:#94a3b8;">Beaufort Force:</span>
            <span style="color:#fbbf24; font-weight:bold;" id="windBeaufortOut">--</span>
          </div>
          <div style="display:flex; justify-content:space-between;">
            <span style="color:#94a3b8;">In m/s & km/h:</span>
            <span style="color:#cbd5e1;" id="windAltUnitsOut">--</span>
          </div>
        </div>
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
  populateUnitDropdowns();

  const now = new Date();
  const celTimeEl = document.getElementById('celUtcTime');
  const celSecEl = document.getElementById('celUtcSec');
  if (celTimeEl) celTimeEl.value = now.toISOString().slice(0, 16);
  if (celSecEl) celSecEl.value = now.getUTCSeconds().toString().padStart(2, '0');









}

function switchCalcTool(sub) {
  document.getElementById('calcDrBox').style.display = (sub === 'dr') ? 'block' : 'none';
  document.getElementById('calcDtgBox').style.display = (sub === 'dtg') ? 'block' : 'none';
  document.getElementById('calcEtaBox').style.display = (sub === 'eta') ? 'block' : 'none';
  document.getElementById('calcCompBox').style.display = (sub === 'comp') ? 'block' : 'none';
  document.getElementById('calcWindBox').style.display = (sub === 'wind') ? 'block' : 'none';
  document.getElementById('calcCurrBox').style.display = (sub === 'curr') ? 'block' : 'none';
  document.getElementById('calcUnitsBox').style.display = (sub === 'units') ? 'block' : 'none';

  const tabs = {
    dr: 'subBtnDr',
    dtg: 'subBtnDtg',
    eta: 'subBtnEta',
    comp: 'subBtnComp',
    wind: 'subBtnWind',
    curr: 'subBtnCurr',
    units: 'subBtnUnits'
  };
  Object.entries(tabs).forEach(([key, btnId]) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const active = (sub === key);
    btn.style.background = active ? '#3b82f6' : '#1e293b';
    btn.style.color = active ? '#fff' : '#94a3b8';
  });

  if (sub === 'eta' && !document.getElementById('etaStartUtc').value) setEtaNowUtc();
  if (sub === 'comp' && !document.getElementById('celUtcTime').value) {
    document.getElementById('celUtcTime').value = new Date().toISOString().slice(0, 19);
  }
  if (sub === 'curr') initCurrencyConverter();
  if (sub === 'units') {
    const fromSel = document.getElementById('unitFromSel');
    if (fromSel && !fromSel.options.length) populateUnitDropdowns();
    else convertMaritimeUnit();
  }
}


// =========================================================================
// SHARED DMS HELPERS
// =========================================================================
function dmsToDecimal(degId, minId, hemId) {
  const deg = parseFloat(document.getElementById(degId).value);
  const min = parseFloat(document.getElementById(minId).value) || 0;
  const hem = document.getElementById(hemId).value;
  if (isNaN(deg)) return NaN;
  let val = Math.abs(deg) + (min / 60);
  if (hem === 'S' || hem === 'W') val = -val;
  return val;
}

function decimalToDmsParts(decimalVal, isLat) {
  const hem = isLat ? (decimalVal >= 0 ? 'N' : 'S') : (decimalVal >= 0 ? 'E' : 'W');
  const absVal = Math.abs(decimalVal);
  let deg = Math.floor(absVal);
  let min = (absVal - deg) * 60;
  if (min >= 59.995) {
    deg += 1;
    min = 0;
  }
  return { deg, min: Number(min.toFixed(1)), hem };
}

// =========================================================================
// TOOL A: DISTANCE TO GO (DTG) CALCULATOR ENGINE
// =========================================================================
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

// =========================================================================
// TOOL D: DEAD RECKONING (DR) POSITION ENGINE (MERCATOR / PLANE SAILING)
// =========================================================================
let lastDrResult = null;

function meridionalParts(latDeg) {
  const rad = Math.PI / 180;
  const clamped = Math.max(-89.5, Math.min(89.5, latDeg));
  return (10800 / Math.PI) * Math.log(Math.tan((Math.PI / 4) + (clamped * rad) / 2));
}

function calculateDrPosition() {
  const lat1 = dmsToDecimal('drLatDeg', 'drLatMin', 'drLatHem');
  const lon1 = dmsToDecimal('drLonDeg', 'drLonMin', 'drLonHem');
  const course = parseFloat(document.getElementById('drCourse').value);
  const speed = parseFloat(document.getElementById('drSpeed').value);
  const hrs = parseFloat(document.getElementById('drHours').value) || 0;
  const mins = parseFloat(document.getElementById('drMins').value) || 0;

  if (isNaN(lat1) || isNaN(lon1)) {
    return alert("Please enter Degrees for your Present Position.");
  }
  if (Math.abs(lat1) > 90 || Math.abs(lon1) > 180) {
    return alert("Latitude must be ≤ 90° and Longitude ≤ 180°.");
  }
  if (isNaN(course) || course < 0 || course > 360) {
    return alert("Please enter a valid True Course (000° to 360°).");
  }
  if (isNaN(speed) || speed <= 0) {
    return alert("Please enter a valid Speed in knots.");
  }

  const totalHours = hrs + (mins / 60);
  if (totalHours <= 0) {
    return alert("Please enter Steaming Hours or Minutes.");
  }

  const distNm = speed * totalHours;
  const rad = Math.PI / 180;
  const crsRad = course * rad;

  const dLatMin = distNm * Math.cos(crsRad);
  const lat2 = lat1 + (dLatMin / 60);

  if (Math.abs(lat2) > 89.5) {
    return alert("Calculated DR position exceeds polar limits.");
  }

  let dLonMin = 0;
  if (Math.abs(Math.cos(crsRad)) < 1e-7) {
    const dep = distNm * Math.sin(crsRad);
    dLonMin = dep / Math.cos(lat1 * rad);
  } else {
    const dmp = meridionalParts(lat2) - meridionalParts(lat1);
    dLonMin = dmp * Math.tan(crsRad);
  }

  let lon2 = lon1 + (dLonMin / 60);
  if (lon2 > 180) lon2 -= 360;
  if (lon2 < -180) lon2 += 360;

  const latParts = decimalToDmsParts(lat2, true);
  const lonParts = decimalToDmsParts(lon2, false);
  lastDrResult = { lat: latParts, lon: lonParts };

  const latStr = `${String(latParts.deg).padStart(2, '0')}° ${latParts.min.toFixed(1).padStart(4, '0')}' ${latParts.hem}`;
  const lonStr = `${String(lonParts.deg).padStart(3, '0')}° ${lonParts.min.toFixed(1).padStart(4, '0')}' ${lonParts.hem}`;

  document.getElementById('drOutLat').textContent = latStr;
  document.getElementById('drOutLon').textContent = lonStr;
  document.getElementById('drOutDist').textContent = `${distNm.toFixed(1)} NM (${totalHours.toFixed(2)} hrs)`;
  document.getElementById('drOutDlat').textContent = `${Math.abs(dLatMin).toFixed(1)}' ${dLatMin >= 0 ? 'N' : 'S'}`;
  document.getElementById('drOutDlon').textContent = `${Math.abs(dLonMin).toFixed(1)}' ${dLonMin >= 0 ? 'E' : 'W'}`;

  document.getElementById('drResultCard').style.display = 'block';
}

function copyDrToDtgNoon() {
  if (lastDrResult) {
    document.getElementById('dtgLat1Deg').value = lastDrResult.lat.deg;
    document.getElementById('dtgLat1Min').value = lastDrResult.lat.min.toFixed(1);
    document.getElementById('dtgLat1Hem').value = lastDrResult.lat.hem;
    document.getElementById('dtgLon1Deg').value = lastDrResult.lon.deg;
    document.getElementById('dtgLon1Min').value = lastDrResult.lon.min.toFixed(1);
    document.getElementById('dtgLon1Hem').value = lastDrResult.lon.hem;
    return;
  }

  // Fallback: copy DR Present Position inputs if DR hasn't been calculated yet
  const drLatDeg = document.getElementById('drLatDeg').value;
  if (!drLatDeg) return alert("Enter or calculate a DR Position in the DR Pos tab first.");

  ['LatDeg', 'LatMin', 'LatHem', 'LonDeg', 'LonMin', 'LonHem'].forEach(f => {
    const src = document.getElementById(`dr${f}`);
    const dst = document.getElementById(`dtg${f.replace('Lat', 'Lat1').replace('Lon', 'Lon1')}`);
    if (src && dst) dst.value = src.value;
  });
}


function advanceDrToPresent() {
  if (!lastDrResult) return;
  document.getElementById('drLatDeg').value = lastDrResult.lat.deg;
  document.getElementById('drLatMin').value = lastDrResult.lat.min.toFixed(1);
  document.getElementById('drLatHem').value = lastDrResult.lat.hem;
  document.getElementById('drLonDeg').value = lastDrResult.lon.deg;
  document.getElementById('drLonMin').value = lastDrResult.lon.min.toFixed(1);
  document.getElementById('drLonHem').value = lastDrResult.lon.hem;
}

function resetDrCalculator() {
  ['drLatDeg', 'drLatMin', 'drLonDeg', 'drLonMin', 'drCourse', 'drSpeed', 'drHours', 'drMins'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('drLatHem').value = 'N';
  document.getElementById('drLonHem').value = 'E';
  document.getElementById('drResultCard').style.display = 'none';
  lastDrResult = null;
}
// =========================================================================
// TOOL E: ETA & REQUIRED SPEED ENGINE
// =========================================================================
function setEtaNowUtc() {
  const nowIso = new Date().toISOString().slice(0, 16);
  document.getElementById('etaStartUtc').value = nowIso;
}

function copyDtgToEta() {
  const totalText = document.getElementById('dtgTotalOut').textContent;
  const num = parseFloat(totalText);
  if (!num || num <= 0) return alert("Calculate Total DTG in the DTG tab first.");
  document.getElementById('etaDist').value = num.toFixed(1);
}

function toggleEtaMode() {
  const mode = document.getElementById('etaMode').value;
  document.getElementById('etaSpeedInputBox').style.display = (mode === 'findEta') ? 'block' : 'none';
  document.getElementById('etaTargetInputBox').style.display = (mode === 'findSpd') ? 'block' : 'none';
  document.getElementById('etaResultCard').style.display = 'none';
}

function formatUtcString(ms) {
  const d = new Date(ms);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const min = String(d.getUTCMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
}

function calculateEtaTool() {
  const mode = document.getElementById('etaMode').value;
  const dist = parseFloat(document.getElementById('etaDist').value);
  const startStr = document.getElementById('etaStartUtc').value;
  const zoneOffset = parseFloat(document.getElementById('etaZoneOffset').value) || 0;

  if (!dist || dist <= 0) return alert("Please enter a valid Distance (NM).");
  if (!startStr) return alert("Please select Departure / Current UTC Time.");

  const startMs = Date.parse(startStr + ':00Z');

  if (mode === 'findEta') {
    const spd = parseFloat(document.getElementById('etaSpeed').value);
    if (!spd || spd <= 0) return alert("Please enter a valid Speed in knots.");

    const totalHours = dist / spd;
    const arrUtcMs = startMs + totalHours * 3600000;
    const arrLocalMs = arrUtcMs + zoneOffset * 3600000;

    const days = Math.floor(totalHours / 24);
    const hrs = Math.floor(totalHours % 24);
    const mins = Math.round((totalHours - Math.floor(totalHours)) * 60);
    const zSign = zoneOffset >= 0 ? `+${zoneOffset}` : `${zoneOffset}`;

    document.getElementById('etaPrimaryOut').textContent = `ETA: ${formatUtcString(arrUtcMs)} UTC`;
    document.getElementById('etaSecondaryOut').textContent = `Local (UTC${zSign}): ${formatUtcString(arrLocalMs)} LT`;
    document.getElementById('etaDurationOut').innerHTML =
      `Steaming Time: <b>${days}d ${hrs}h ${mins}m</b> (${totalHours.toFixed(1)} hrs) @ <b>${spd} kts</b>`;
  } else {
    const targetStr = document.getElementById('etaTargetUtc').value;
    if (!targetStr) return alert("Please select Required Arrival Time (UTC).");

    const targetMs = Date.parse(targetStr + ':00Z');
    const diffHours = (targetMs - startMs) / 3600000;
    if (diffHours <= 0) return alert("Target ETA must be later than Departure/Current Time.");

    const reqSpd = dist / diffHours;
    const days = Math.floor(diffHours / 24);
    const hrs = Math.floor(diffHours % 24);
    const mins = Math.round((diffHours - Math.floor(diffHours)) * 60);

    document.getElementById('etaPrimaryOut').textContent = `Required Speed: ${reqSpd.toFixed(2)} kts`;
    document.getElementById('etaSecondaryOut').textContent = `Distance: ${dist.toFixed(1)} NM`;
    document.getElementById('etaDurationOut').innerHTML =
      `Available Time: <b>${days}d ${hrs}h ${mins}m</b> (${diffHours.toFixed(1)} hrs)`;
  }

  document.getElementById('etaResultCard').style.display = 'block';
}

// =========================================================================
// TOOL F: COMPASS ERROR RECORD BOOK ENGINE (COLUMNS 1 - 9)
// =========================================================================
function normalize360(deg) {
  return ((deg % 360) + 360) % 360;
}

function shortestAngleDiff(trueDeg, compDeg) {
  let diff = normalize360(trueDeg) - normalize360(compDeg);
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff; // + = East (Compass Least), - = West (Compass Best)
}

function formatErrorEw(val) {
  if (Math.abs(val) < 0.05) return `0.0° (Nil)`;
  return `${Math.abs(val).toFixed(1)}° ${val > 0 ? 'E' : 'W'}`;
}

function formatDeg3(val) {
  return `${normalize360(val).toFixed(1).padStart(5, '0')}°`;
}

// =========================================================================
// CELESTIAL AZIMUTH (Zn) ENGINE — SUN + 58 NAVIGATIONAL STARS
// =========================================================================
const NAV_STARS_CATALOG = [
  { name: "Alpheratz", ra: 0.1398, dec: 29.0906 },
  { name: "Ankaa", ra: 0.4381, dec: -42.3061 },
  { name: "Schedar", ra: 0.6751, dec: 56.5372 },
  { name: "Diphda", ra: 0.7265, dec: -17.9867 },
  { name: "Achernar", ra: 1.6286, dec: -57.2367 },
  { name: "Hamal", ra: 2.1196, dec: 23.4625 },
  { name: "Acamar", ra: 2.9710, dec: -40.3047 },
  { name: "Menkar", ra: 3.0380, dec: 4.0897 },
  { name: "Mirfak", ra: 3.4054, dec: 49.8611 },
  { name: "Aldebaran", ra: 4.5987, dec: 16.5092 },
  { name: "Rigel", ra: 5.2423, dec: -8.2017 },
  { name: "Capella", ra: 5.2782, dec: 45.9981 },
  { name: "Bellatrix", ra: 5.4189, dec: 6.3497 },
  { name: "Elnath", ra: 5.4382, dec: 28.6075 },
  { name: "Alnilam", ra: 5.6036, dec: -1.2019 },
  { name: "Betelgeuse", ra: 5.9195, dec: 7.4069 },
  { name: "Canopus", ra: 6.3992, dec: -52.6956 },
  { name: "Sirius", ra: 6.7525, dec: -16.7161 },
  { name: "Adhara", ra: 6.9771, dec: -28.9719 },
  { name: "Procyon", ra: 7.6550, dec: 5.2250 },
  { name: "Pollux", ra: 7.7553, dec: 28.0261 },
  { name: "Avior", ra: 8.3752, dec: -59.5094 },
  { name: "Suhail", ra: 9.1333, dec: -43.4325 },
  { name: "Miaplacidus", ra: 9.2200, dec: -69.7172 },
  { name: "Alphard", ra: 9.4598, dec: -8.6586 },
  { name: "Regulus", ra: 10.1395, dec: 11.9672 },
  { name: "Dubhe", ra: 11.0621, dec: 61.7511 },
  { name: "Denebola", ra: 11.8177, dec: 14.5719 },
  { name: "Gienah", ra: 12.2634, dec: -17.5419 },
  { name: "Acrux", ra: 12.4433, dec: -63.0992 },
  { name: "Gacrux", ra: 12.5194, dec: -57.1133 },
  { name: "Alioth", ra: 12.9005, dec: 55.9597 },
  { name: "Spica", ra: 13.4199, dec: -11.1614 },
  { name: "Alkaid", ra: 13.7923, dec: 49.3133 },
  { name: "Hadar", ra: 14.0637, dec: -60.3731 },
  { name: "Menkent", ra: 14.1114, dec: -36.3697 },
  { name: "Arcturus", ra: 14.2610, dec: 19.1825 },
  { name: "Rigil Kentaurus", ra: 14.6601, dec: -60.8339 },
  { name: "Zubenelgenubi", ra: 14.8480, dec: -16.0417 },
  { name: "Kochab", ra: 14.8451, dec: 74.1556 },
  { name: "Alphecca", ra: 15.5781, dec: 26.7147 },
  { name: "Antares", ra: 16.4901, dec: -26.4319 },
  { name: "Atria", ra: 16.8111, dec: -69.0278 },
  { name: "Sabik", ra: 17.1730, dec: -15.7250 },
  { name: "Shaula", ra: 17.5601, dec: -37.1039 },
  { name: "Rasalhague", ra: 17.5822, dec: 12.5600 },
  { name: "Eltanin", ra: 17.9434, dec: 51.4889 },
  { name: "Kaus Australis", ra: 18.4029, dec: -34.3847 },
  { name: "Vega", ra: 18.6156, dec: 38.7836 },
  { name: "Nunki", ra: 18.9211, dec: -26.2967 },
  { name: "Altair", ra: 19.8464, dec: 8.8683 },
  { name: "Peacock", ra: 20.4275, dec: -56.7350 },
  { name: "Deneb", ra: 20.6905, dec: 45.2803 },
  { name: "Enif", ra: 21.7364, dec: 9.8750 },
  { name: "Al Na'ir", ra: 22.1372, dec: -46.9608 },
  { name: "Fomalhaut", ra: 22.9608, dec: -29.6222 },
  { name: "Markab", ra: 23.0793, dec: 15.2053 },
  { name: "Polaris", ra: 2.5303, dec: 89.2642 }
];

function copyDrOrNoonToCel() {
  // Copies from DR Pos if filled, otherwise from DTG Noon Position
  const useDr = document.getElementById('drLatDeg') && document.getElementById('drLatDeg').value !== '';
  const prefix = useDr ? 'dr' : 'dtg';
  const suffix = useDr ? '' : '1';

  ['LatDeg', 'LatMin', 'LatHem', 'LonDeg', 'LonMin', 'LonHem'].forEach(part => {
    const srcId = `${prefix}${part.replace('Lat', 'Lat' + suffix).replace('Lon', 'Lon' + suffix)}`;
    const src = document.getElementById(srcId);
    const dst = document.getElementById(`cel${part}`);
    if (src && dst) dst.value = src.value;
  });
}

function fillCelestialGpsUtc() {
  const now = new Date();
  document.getElementById('celUtcTime').value = now.toISOString().slice(0, 16);
  document.getElementById('celUtcSec').value = now.getUTCSeconds().toString().padStart(2, '0');

  if (!navigator.geolocation) {
    return alert("GPS not supported on this device. Enter Degrees & Minutes manually.");
  }

  navigator.geolocation.getCurrentPosition(
    pos => {
      const latParts = decimalToDmsParts(pos.coords.latitude, true);
      const lonParts = decimalToDmsParts(pos.coords.longitude, false);

      document.getElementById('celLatDeg').value = latParts.deg;
      document.getElementById('celLatMin').value = latParts.min.toFixed(1);
      document.getElementById('celLatHem').value = latParts.hem;

      document.getElementById('celLonDeg').value = lonParts.deg;
      document.getElementById('celLonMin').value = lonParts.min.toFixed(1);
      document.getElementById('celLonHem').value = lonParts.hem;

      findCelestialAzimuths();
    },
    () => {
      alert("Could not get GPS fix. UTC time updated—please enter Degrees & Minutes manually.");
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

function calcAltAzFromRaDec(latDeg, lonDeg, jd, raHours, decDeg) {
  const rad = Math.PI / 180;
  const deg = 180 / Math.PI;
  const d = jd - 2451545.0;

  // Greenwich Mean Sidereal Time in degrees
  const gmst = normalize360(280.46061837 + 360.98564736629 * d);
  const sha = normalize360(360 - raHours * 15);
  const gha = normalize360(gmst + sha);
  const lha = normalize360(gha + lonDeg);

  const latR = latDeg * rad;
  const decR = decDeg * rad;
  const lhaR = lha * rad;

  const sinHc = Math.sin(latR) * Math.sin(decR) + Math.cos(latR) * Math.cos(decR) * Math.cos(lhaR);
  const hc = Math.asin(Math.max(-1, Math.min(1, sinHc))) * deg;

  const y = -Math.sin(lhaR) * Math.cos(decR);
  const x = Math.sin(decR) * Math.cos(latR) - Math.cos(decR) * Math.sin(latR) * Math.cos(lhaR);
  const zn = normalize360(Math.atan2(y, x) * deg);

  return { hc, zn };
}

function getSolarRaDec(jd) {
  const rad = Math.PI / 180;
  const d = jd - 2451545.0;
  const g = normalize360(357.529 + 0.98560028 * d) * rad;
  const q = normalize360(280.459 + 0.98564736 * d);
  const L = normalize360(q + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * rad;
  const e = (23.439 - 0.00000036 * d) * rad;

  const raRad = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const raHours = normalize360(raRad * (180 / Math.PI)) / 15;
  const decDeg = Math.asin(Math.sin(e) * Math.sin(L)) * (180 / Math.PI);
  return { raHours, decDeg };
}

function findCelestialAzimuths() {
  const lat = dmsToDecimal('celLatDeg', 'celLatMin', 'celLatHem');
  const lon = dmsToDecimal('celLonDeg', 'celLonMin', 'celLonHem');
  const utcStr = document.getElementById('celUtcTime').value;
  const secRaw = document.getElementById('celUtcSec').value;
  const filter = document.getElementById('celBodyFilter').value;

  if (isNaN(lat) || isNaN(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return alert("Please enter valid Degrees and Minutes for Latitude and Longitude.");
  }
  if (!utcStr) return alert("Please select UTC Date & Time.");

  const secVal = secRaw === '' ? 0 : parseInt(secRaw, 10);
  if (isNaN(secVal) || secVal < 0 || secVal > 59) {
    return alert("Please enter valid Seconds (00 to 59).");
  }

  const baseDateTime = utcStr.slice(0, 16);
  const secPadded = secVal.toString().padStart(2, '0');
  const utcMs = Date.parse(`${baseDateTime}:${secPadded}Z`);
  if (isNaN(utcMs)) return alert("Invalid UTC Date & Time format.");

  const jd = (utcMs / 86400000) + 2440587.5;

  const results = [];

  // 1. Sun Calculation
  if (filter === 'all' || filter === 'sun') {
    const sunPos = getSolarRaDec(jd);
    const { hc, zn } = calcAltAzFromRaDec(lat, lon, jd, sunPos.raHours, sunPos.decDeg);
    results.push({
      type: 'sun',
      name: '☀️ Sun',
      hc,
      zn,
      note: hc >= 0 ? (hc <= 45 ? 'Ideal Low-Alt Azimuth' : 'Above Horizon') : 'Below Horizon'
    });
  }

  // 2. Navigational Stars Calculation
  if (filter === 'all' || filter === 'stars') {
    const visibleStars = [];
    for (const star of NAV_STARS_CATALOG) {
      const { hc, zn } = calcAltAzFromRaDec(lat, lon, jd, star.ra, star.dec);
      if (hc >= 5 && hc <= 70) {
        visibleStars.push({
          type: 'star',
          name: `⭐ ${star.name}`,
          hc,
          zn,
          inWindow: (hc >= 15 && hc <= 65),
          note: (hc >= 15 && hc <= 65) ? '15°–65° Window' : 'Visible'
        });
      }
    }
    visibleStars.sort((a, b) => a.zn - b.zn);
    results.push(...visibleStars);
  }

  const listEl = document.getElementById('celResultsList');
  if (!results.length) {
    listEl.innerHTML = `<div style="font-size:0.8rem; color:#94a3b8; padding:6px;">No visible bodies found for these coordinates/time.</div>`;
  } else {
    listEl.innerHTML = results.map(item => {
      const isSun = item.type === 'sun';
      const borderCol = isSun ? '#f59e0b' : (item.inWindow ? '#eab308' : '#334155');
      const titleCol = isSun ? '#fbbf24' : (item.inWindow ? '#fde047' : '#f8fafc');
      return `
        <div onclick="applyCelestialZnToLog('${item.name.replace(/'/g, "\\'")}', ${item.zn.toFixed(1)})"
             style="cursor:pointer; display:flex; justify-content:space-between; align-items:center; background:#0f172a; border:1px solid ${borderCol}; border-radius:6px; padding:7px 10px;">
          <div>
            <div style="font-size:0.82rem; font-weight:bold; color:${titleCol};">${item.name}</div>
            <div style="font-size:0.7rem; color:#94a3b8;">Alt (Hc): ${item.hc.toFixed(1)}° • ${item.note}</div>
          </div>
          <div style="text-align:right; font-family:monospace;">
            <div style="font-size:0.9rem; font-weight:bold; color:#4ade80;">Zn ${item.zn.toFixed(1).padStart(5, '0')}°</div>
            <div style="font-size:0.68rem; color:#38bdf8;">Tap to Use ➔</div>
          </div>
        </div>
      `;
    }).join('');
  }

  document.getElementById('celResultsWrapper').style.display = 'block';
}

function applyCelestialZnToLog(bodyName, znVal) {
  const col1Input = document.getElementById('compCol1TrueBrg');
  col1Input.value = Number(znVal).toFixed(1);
  document.getElementById('compSelectedBodyBadge').textContent = `Source: ${bodyName}`;
  col1Input.focus();
}

function calculateCompassLogBook() {
  const col1TrueBrg = parseFloat(document.getElementById('compCol1TrueBrg').value);
  const col2GyroBrg = parseFloat(document.getElementById('compCol2GyroBrg').value);
  const col4GyroCrs = parseFloat(document.getElementById('compCol4GyroCrs').value);
  const col6StdCrs  = parseFloat(document.getElementById('compCol6StdCrs').value);
  const col8VarRaw  = parseFloat(document.getElementById('compCol8VarVal').value);
  const col8VarDir  = document.getElementById('compCol8VarDir').value;

  if (isNaN(col1TrueBrg) || isNaN(col2GyroBrg)) {
    return alert("Please enter Column 1 (True Bearing) and Column 2 (Gyro Bearing).");
  }

  // Col 3: Gyro Error = Col 1 - Col 2
  const col3GyroErr = shortestAngleDiff(col1TrueBrg, col2GyroBrg);

  document.getElementById('compOut1').textContent = formatDeg3(col1TrueBrg);
  document.getElementById('compOut2').textContent = formatDeg3(col2GyroBrg);
  document.getElementById('compOut3').textContent = formatErrorEw(col3GyroErr);

  // Col 5: True Course = Col 4 (Gyro Course) + Col 3 (Gyro Error)
  let col5TrueCrs = NaN;
  if (!isNaN(col4GyroCrs)) {
    col5TrueCrs = normalize360(col4GyroCrs + col3GyroErr);
    document.getElementById('compOut4').textContent = formatDeg3(col4GyroCrs);
    document.getElementById('compOut5').textContent = formatDeg3(col5TrueCrs);
  } else {
    document.getElementById('compOut4').textContent = '--';
    document.getElementById('compOut5').textContent = 'Enter Col 4';
  }

  // Col 7: Total Error = Col 5 (True Course) - Col 6 (Std Compass Course)
  let col7TotalErr = NaN;
  if (!isNaN(col5TrueCrs) && !isNaN(col6StdCrs)) {
    col7TotalErr = shortestAngleDiff(col5TrueCrs, col6StdCrs);
    document.getElementById('compOut6').textContent = formatDeg3(col6StdCrs);
    document.getElementById('compOut7').textContent = formatErrorEw(col7TotalErr);
  } else {
    document.getElementById('compOut6').textContent = isNaN(col6StdCrs) ? '--' : formatDeg3(col6StdCrs);
    document.getElementById('compOut7').textContent = 'Enter Col 4 & 6';
  }

  // Col 9: Deviation = Col 7 (Total Error) - Col 8 (Variation)
  if (!isNaN(col8VarRaw)) {
    const signedVar = (col8VarDir === 'E') ? Math.abs(col8VarRaw) : -Math.abs(col8VarRaw);
    document.getElementById('compOut8').textContent = formatErrorEw(signedVar);

    if (!isNaN(col7TotalErr)) {
      const col9Dev = col7TotalErr - signedVar;
      document.getElementById('compOut9').textContent = formatErrorEw(col9Dev);
    } else {
      document.getElementById('compOut9').textContent = 'Needs Col 7';
    }
  } else {
    document.getElementById('compOut8').textContent = '--';
    document.getElementById('compOut9').textContent = 'Enter Col 8';
  }

  // Populate Date/Time (UTC) including separate Seconds input
  const utcInput = document.getElementById('celUtcTime').value;
  const secVal = Math.min(59, Math.max(0, parseInt(document.getElementById('celUtcSec').value, 10) || 0));
  const secPadded = secVal.toString().padStart(2, '0');
  const formattedDateTime = utcInput
    ? `${utcInput.slice(0, 16).replace('T', ' ')}:${secPadded} UTC`
    : `${new Date().toISOString().slice(0, 19).replace('T', ' ')} UTC`;
  document.getElementById('compOutDateTime').textContent = formattedDateTime;

  const latDeg = document.getElementById('celLatDeg').value;
  const latMin = parseFloat(document.getElementById('celLatMin').value) || 0;
  const latHem = document.getElementById('celLatHem').value;
  const lonDeg = document.getElementById('celLonDeg').value;
  const lonMin = parseFloat(document.getElementById('celLonMin').value) || 0;
  const lonHem = document.getElementById('celLonHem').value;

  if (latDeg !== '' && lonDeg !== '') {
    const latStr = `${String(Math.abs(parseInt(latDeg, 10))).padStart(2, '0')}° ${latMin.toFixed(1).padStart(4, '0')}' ${latHem}`;
    const lonStr = `${String(Math.abs(parseInt(lonDeg, 10))).padStart(3, '0')}° ${lonMin.toFixed(1).padStart(4, '0')}' ${lonHem}`;
    document.getElementById('compOutPos').textContent = `${latStr}, ${lonStr}`;
  } else {
    document.getElementById('compOutPos').textContent = 'Not Entered';
  }

  document.getElementById('compResultCard').style.display = 'block';
}

function resetCompassLogBook() {
  ['compCol1TrueBrg', 'compCol2GyroBrg', 'compCol4GyroCrs', 'compCol6StdCrs', 'compCol8VarVal', 'celUtcSec'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('compCol8VarDir').value = 'E';
  document.getElementById('compResultCard').style.display = 'none';

  const badge = document.getElementById('compSelectedBodyBadge');
  if (badge) badge.textContent = '';
}



// =========================================================================
// TOOL G: TRUE WIND & BEAUFORT SCALE ENGINE
// =========================================================================
function copyDrCrsSpdToWind() {
  const crs = document.getElementById('drCourse').value;
  const spd = document.getElementById('drSpeed').value;
  if (!crs && !spd) return alert("Enter Course & Speed in the DR Pos tab first.");
  if (crs) document.getElementById('windShipCrs').value = crs;
  if (spd) document.getElementById('windShipSpd').value = spd;
}

function degToCompassPoint16(deg) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const idx = Math.round(normalize360(deg) / 22.5) % 16;
  return dirs[idx];
}

function getBeaufortScale(kts) {
  const table = [
    { max: 1,   f: 0,  desc: "Calm" },
    { max: 3,   f: 1,  desc: "Light Air" },
    { max: 6,   f: 2,  desc: "Light Breeze" },
    { max: 10,  f: 3,  desc: "Gentle Breeze" },
    { max: 16,  f: 4,  desc: "Moderate Breeze" },
    { max: 21,  f: 5,  desc: "Fresh Breeze" },
    { max: 27,  f: 6,  desc: "Strong Breeze" },
    { max: 33,  f: 7,  desc: "Near Gale" },
    { max: 40,  f: 8,  desc: "Gale" },
    { max: 47,  f: 9,  desc: "Strong Gale" },
    { max: 55,  f: 10, desc: "Storm" },
    { max: 63,  f: 11, desc: "Violent Storm" },
    { max: 999, f: 12, desc: "Hurricane Force" }
  ];
  return table.find(row => kts < row.max) || table[table.length - 1];
}

function calculateCalcTrueWind() {
  const shipCrs = parseFloat(document.getElementById('windShipCrs').value);
  const shipSpd = parseFloat(document.getElementById('windShipSpd').value);
  const relMode = document.getElementById('windRelMode').value;
  const appAngRaw = parseFloat(document.getElementById('windAppAngle').value);
  const appSpdRaw = parseFloat(document.getElementById('windAppSpd').value);
  const unit = document.getElementById('windSpdUnit').value;

  if (isNaN(shipCrs) || shipCrs < 0 || shipCrs > 360) {
    return alert("Please enter a valid Ship True Course (000° to 360°).");
  }
  if (isNaN(shipSpd) || shipSpd < 0) {
    return alert("Please enter a valid Ship Speed in knots.");
  }

  const maxAppAng = relMode === 'rel360' ? 360 : 180;
  if (isNaN(appAngRaw) || appAngRaw < 0 || appAngRaw > maxAppAng) {
    return alert(`Please enter a valid Apparent Wind Angle (000° to ${maxAppAng}°).`);
  }
  if (isNaN(appSpdRaw) || appSpdRaw < 0) {
    return alert("Please enter a valid Apparent Wind Speed.");
  }

  let appSpdKts = appSpdRaw;
  if (unit === 'ms') appSpdKts = appSpdRaw * 1.943844;
  if (unit === 'kmh') appSpdKts = appSpdRaw * 0.539957;

  let relAngle = appAngRaw;
  if (relMode === 'port') relAngle = 360 - appAngRaw;

  const appFromDeg = normalize360(shipCrs + relAngle);
  const rad = Math.PI / 180;

  const uApp = appSpdKts * Math.sin(appFromDeg * rad);
  const vApp = appSpdKts * Math.cos(appFromDeg * rad);

  const uShip = shipSpd * Math.sin(shipCrs * rad);
  const vShip = shipSpd * Math.cos(shipCrs * rad);

  const uTrue = uApp - uShip;
  const vTrue = vApp - vShip;

  const trueSpdKts = Math.hypot(uTrue, vTrue);
  const trueDirDeg = trueSpdKts < 0.05 ? 0 : normalize360(Math.atan2(uTrue, vTrue) * (180 / Math.PI));
  const roundedDir = Math.round(trueDirDeg) % 360;

  const pt16 = degToCompassPoint16(trueDirDeg);
  const bft = getBeaufortScale(trueSpdKts);
  const msVal = trueSpdKts * 0.514444;
  const kmhVal = trueSpdKts * 1.852;

  document.getElementById('windTrueDirOut').textContent = `${roundedDir.toString().padStart(3, '0')}° T (${pt16})`;
  document.getElementById('windTrueSpdOut').textContent = `${trueSpdKts.toFixed(1)} kts`;
  document.getElementById('windBeaufortOut').textContent = `Force ${bft.f} (${bft.desc})`;
  document.getElementById('windAltUnitsOut').textContent = `${msVal.toFixed(1)} m/s • ${kmhVal.toFixed(1)} km/h`;

  const resCard = document.getElementById('windResultCard');
  resCard.style.display = 'block';
  resCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}



function resetTrueWind() {
  ['windShipCrs', 'windShipSpd', 'windAppAngle', 'windAppSpd'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('windRelMode').value = 'rel360';
  document.getElementById('windSpdUnit').value = 'kts';
  document.getElementById('windResultCard').style.display = 'none';
}


// =========================================================================
// TOOL B: COUNTRY CURRENCY CONVERTER ENGINE
// =========================================================================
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
    const res = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.result === 'success' && data.rates) {
      savedRates = data.rates;
      localStorage.setItem('seafarerCurrencyRates', JSON.stringify(savedRates));
      customPairRate = null;
      convertCurrency();
      alert("✅ Exchange rates updated and saved for offline use!");
    } else {
      throw new Error(data['error-type'] || 'Invalid API response');
    }
  } catch (e) {
    alert("Could not reach exchange server. Using offline rates.");
  } finally {
    btn.textContent = '🔄 Sync Rates';
  }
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
