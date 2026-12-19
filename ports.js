 // ==========================================
// STORAGE (LOCALSTORAGE FOR PORTS + INDEXEDDB FOR OFFLINE DOCS & ATTACHMENTS)
// ==========================================
let customPorts = JSON.parse(localStorage.getItem('seafarerCustomPorts') || '[]');
let customPortDocs = [];
let activePortsSubTab = 'ports';

const DOCS_DB_NAME = 'OfficerGuidePortDocsDB';
const DOCS_STORE_NAME = 'portDocs';

function openDocsDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DOCS_DB_NAME, 1);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(DOCS_STORE_NAME)) {
        db.createObjectStore(DOCS_STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function loadAllPortDocsFromDB() {
  try {
    const db = await openDocsDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(DOCS_STORE_NAME, 'readonly');
      const store = tx.objectStore(DOCS_STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = req.result || [];
        items.sort((a, b) => b.id - a.id);
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    // Fallback to localStorage if IndexedDB is restricted
    return JSON.parse(localStorage.getItem('seafarerCustomPortDocs') || '[]');
  }
}

async function savePortDocToDB(entry) {
  const db = await openDocsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DOCS_STORE_NAME, 'readwrite');
    tx.objectStore(DOCS_STORE_NAME).put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deletePortDocFromDB(id) {
  const db = await openDocsDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(DOCS_STORE_NAME, 'readwrite');
    tx.objectStore(DOCS_STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFlagHTML(iso, size = 28) {
  const h = Math.round(size * 0.67);
  const wrap = (svg) => `<svg width="${size}" height="${h}" viewBox="0 0 60 40" style="border-radius:3px; border:1px solid #475569; flex-shrink:0; display:inline-block; vertical-align:middle;">${svg}</svg>`;
  const fallback = `<rect width="60" height="40" fill="#334155"/><text x="30" y="25" font-size="14" fill="#94A3B8" text-anchor="middle" font-family="sans-serif">${escapeHTML(iso || '?')}</text>`;
  return wrap((typeof SVG_FLAGS !== 'undefined' && SVG_FLAGS[iso]) ? SVG_FLAGS[iso] : fallback);
}


// ==========================================
// SUB-TAB SWITCHING (PORTS vs PORT DOCS)
// ==========================================
function switchPortsSubTab(tab) {
  activePortsSubTab = tab;

  const btnPorts = document.getElementById('subTabBtnPorts');
  const btnDocs = document.getElementById('subTabBtnDocs');
  const viewPorts = document.getElementById('subViewPorts');
  const viewDocs = document.getElementById('subViewDocs');

  if (tab === 'ports') {
    btnPorts.style.background = '#38bdf8';
    btnPorts.style.color = '#0f172a';
    btnDocs.style.background = '#1e293b';
    btnDocs.style.color = '#94a3b8';

    viewPorts.style.display = 'block';
    viewDocs.style.display = 'none';
  } else {
    btnDocs.style.background = '#38bdf8';
    btnDocs.style.color = '#0f172a';
    btnPorts.style.background = '#1e293b';
    btnPorts.style.color = '#94a3b8';

    viewPorts.style.display = 'none';
    viewDocs.style.display = 'block';
    searchPortDocs();
  }
}

// ==========================================
// TAB A: PORTS & UN/LOCODE FUNCTIONS
// ==========================================
function toggleAddPortForm() {
  const box = document.getElementById('addCustomPortBox');
  const isHidden = box.style.display === 'none';
  box.style.display = isHidden ? 'block' : 'none';

  if (isHidden) {
    const sel = document.getElementById('newPortCountrySelect');
    if (!sel.options.length && typeof maritimeDB !== 'undefined') {
      sel.innerHTML = maritimeDB
        .map(c => `<option value="${escapeHTML(c.iso)}">${escapeHTML(c.country)} (${escapeHTML(c.iso)})</option>`)
        .join('');
    }
    const query = document.getElementById('unifiedSearchInput').value.trim().toLowerCase();
    const match = typeof maritimeDB !== 'undefined' && maritimeDB.find(
      c => c.country.toLowerCase() === query || c.iso.toLowerCase() === query
    );
    if (match) sel.value = match.iso;
  }
}

function saveCustomPort() {
  const iso = document.getElementById('newPortCountrySelect').value;
  const name = document.getElementById('newPortNameInput').value.trim();
  const code = document.getElementById('newPortCodeInput').value.trim().toUpperCase();

  if (!name || code.length !== 5) {
    return alert("Enter both the Port Name and a valid 5-character UN/LOCODE (e.g., PHBTG).");
  }

  customPorts.unshift({ id: Date.now(), iso, name, code, custom: true });
  localStorage.setItem('seafarerCustomPorts', JSON.stringify(customPorts));

  document.getElementById('newPortNameInput').value = '';
  document.getElementById('newPortCodeInput').value = '';
  document.getElementById('addCustomPortBox').style.display = 'none';
  searchCountriesAndPorts();
}

function deleteCustomPort(id) {
  if (!confirm("Remove this custom port?")) return;
  customPorts = customPorts.filter(p => p.id !== id);
  localStorage.setItem('seafarerCustomPorts', JSON.stringify(customPorts));
  searchCountriesAndPorts();
}

function clearPortFilters() {
  document.getElementById('unifiedSearchInput').value = '';
  searchCountriesAndPorts();
}

function searchCountriesAndPorts() {
  if (typeof maritimeDB === 'undefined') return;

  const query = document.getElementById('unifiedSearchInput').value.trim().toLowerCase();
  const resultsBox = document.getElementById('unifiedResultsBox');
  const clearBtn = document.getElementById('clearUnifiedBtn');

  if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

  const compactQuery = query.replace(/\s+/g, '');
  let matchedPorts = [];

  maritimeDB.forEach(c => {
    const zdText = (c.zd || '').toLowerCase();
    const utcText = (c.utc || '').toLowerCase();

    const countryOrZoneMatches =
      query &&
      (c.country.toLowerCase().includes(query) ||
        c.iso.toLowerCase() === query ||
        zdText.includes(query) ||
        zdText.replace(/\s+/g, '').includes(compactQuery) ||
        utcText.includes(query) ||
        utcText.replace(/\s+/g, '').includes(compactQuery));

    const cCustom = customPorts.filter(cp => cp.iso === c.iso);
    const allForCountry = [...cCustom, ...c.ports];

    allForCountry.forEach(p => {
      if (
        !query ||
        countryOrZoneMatches ||
        p.name.toLowerCase().includes(query) ||
        p.code.toLowerCase().includes(query)
      ) {
        matchedPorts.push({
          ...p,
          country: c.country,
          iso: c.iso,
          zd: c.zd,
          utc: c.utc
        });
      }
    });
  });

  if (!matchedPorts.length) {
    resultsBox.innerHTML = `<p style="color:#64748b; font-size:0.82rem; margin:0;">No matching ports found — tap <b>+ Add Port</b> above to add one.</p>`;
    return;
  }

  const displayPorts = query ? matchedPorts : matchedPorts.slice(0, 8);
  resultsBox.innerHTML = displayPorts.map(p => `
    <div style="display:flex; justify-content:space-between; align-items:center; background:#0f172a; border:1px solid #334155; border-radius:6px; padding:7px 10px; margin-bottom:5px;">
      <div style="display:flex; align-items:center; gap:9px;">
        ${typeof getFlagHTML === 'function' ? getFlagHTML(p.iso, 24) : ''}
        <div>
          <div style="font-weight:bold; color:#f8fafc; font-size:0.88rem;">${escapeHTML(p.name)}</div>
          <div style="font-size:0.72rem; color:#94a3b8;">${escapeHTML(p.country)} • ${escapeHTML(p.zd)} ${p.utc ? `(${escapeHTML(p.utc)})` : ''}</div>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:6px;">
        <button type="button" onclick="openDocsForPort('${escapeHTML(p.name)}', '${escapeHTML(p.code)}')" title="View Port Docs"
          style="width:auto; margin:0; background:#1e293b; border:1px solid #475569; color:#cbd5e1; font-size:0.72rem; padding:3px 7px; border-radius:6px; cursor:pointer;">
          📄 Docs
        </button>
        <div style="background:#1e293b; border:1px solid #38bdf8; color:#38bdf8; font-family:monospace; font-weight:bold; font-size:0.85rem; padding:3px 8px; border-radius:6px;">
          ${escapeHTML(p.code)}
        </div>
        ${p.custom ? `<button type="button" onclick="deleteCustomPort(${Number(p.id)})" class="delete-btn" style="padding:3px 6px; font-size:0.7rem; margin:0;">X</button>` : ''}
      </div>
    </div>
  `).join('');
}

// ==========================================
// TAB B: PORT DOCS & ATTACHMENTS FUNCTIONS
// ==========================================
function openDocsForPort(portName, portCode) {
  switchPortsSubTab('docs');
  // Ensure the add form is closed and list is visible when jumping from a port
  toggleAddPortDocForm(false);
  const docSearch = document.getElementById('docSearchInput');
  docSearch.value = portCode || portName;
  searchPortDocs();
}

let editingPortDocId = null;
let editingKeptAttachments = [];

function populateDocCountryDropdown() {
  const sel = document.getElementById('newDocCountrySelect');
  if (sel && !sel.options.length && typeof maritimeDB !== 'undefined') {
    sel.innerHTML = maritimeDB
      .map(c => `<option value="${escapeHTML(c.iso)}">${escapeHTML(c.country)} (${escapeHTML(c.iso)})</option>`)
      .join('');
  }
  updateDocPortDropdown();
}

function updateDocPortDropdown(selectedPortName = '') {
  const countrySel = document.getElementById('newDocCountrySelect');
  const portSel = document.getElementById('newDocPortSelect');
  if (!countrySel || !portSel) return;

  const iso = countrySel.value;
  const countryObj = typeof maritimeDB !== 'undefined' ? maritimeDB.find(c => c.iso === iso) : null;

  const dbPorts = countryObj && Array.isArray(countryObj.ports) ? countryObj.ports : [];
  const userPorts = Array.isArray(customPorts) ? customPorts.filter(cp => cp.iso === iso) : [];
  const combined = [...userPorts, ...dbPorts];

  if (!combined.length) {
    portSel.innerHTML = `<option value="">-- No ports saved for this country --</option>`;
    return;
  }

  portSel.innerHTML =
    `<option value="">-- Select Port (${combined.length}) --</option>` +
    combined
      .map(p => `<option value="${escapeHTML(p.name)}" data-code="${escapeHTML(p.code || '')}">${escapeHTML(p.name)} (${escapeHTML(p.code)})</option>`)
      .join('');

  if (selectedPortName) {
    const exists = Array.from(portSel.options).some(opt => opt.value.toLowerCase() === selectedPortName.toLowerCase());
    if (!exists) {
      const opt = document.createElement('option');
      opt.value = selectedPortName;
      opt.textContent = selectedPortName;
      portSel.appendChild(opt);
    }
    portSel.value = selectedPortName;
  }
}

function jumpToAddMissingPort() {
  const selectedIso = document.getElementById('newDocCountrySelect').value;

  toggleAddPortDocForm(false);
  switchPortsSubTab('ports');

  const addPortBox = document.getElementById('addCustomPortBox');
  if (addPortBox && addPortBox.style.display === 'none') {
    toggleAddPortForm();
  }
  const portCountrySel = document.getElementById('newPortCountrySelect');
  if (portCountrySel && selectedIso) {
    portCountrySel.value = selectedIso;
  }
  const nameInput = document.getElementById('newPortNameInput');
  if (nameInput) nameInput.focus();
}

function renderEditingAttachments() {
  const box = document.getElementById('existingDocAttachmentsBox');
  if (!box) return;

  if (!editingKeptAttachments.length) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }

  box.style.display = 'block';
  box.innerHTML = `
    <div style="font-size:0.72rem; color:#94a3b8; margin-bottom:5px; font-weight:600;">Current Attachments (tap X to remove):</div>
    <div style="display:flex; flex-direction:column; gap:4px;">
      ${editingKeptAttachments.map((att, idx) => `
        <div style="display:flex; justify-content:space-between; align-items:center; background:#0f172a; padding:4px 8px; border-radius:5px; font-size:0.75rem; color:#e2e8f0;">
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; margin-right:6px;">📎 ${escapeHTML(att.name)}</span>
          <button type="button" onclick="removeEditingAttachment(${idx})" class="delete-btn" style="width:auto; margin:0; padding:2px 6px; font-size:0.68rem;">X</button>
        </div>
      `).join('')}
    </div>
  `;
}

function removeEditingAttachment(index) {
  editingKeptAttachments.splice(index, 1);
  renderEditingAttachments();
}

function editCurrentPortDoc() {
  let targetDoc = null;
  if (expandedPortDocId !== null) {
    targetDoc = customPortDocs.find(d => String(d.id) === String(expandedPortDocId));
  } else if (customPortDocs.length === 1) {
    targetDoc = customPortDocs[0];
  }

  if (!targetDoc) {
    return alert("Tap a port from the list first to select it, then tap Edit.");
  }

  editingPortDocId = targetDoc.id;
  editingKeptAttachments = [...(targetDoc.attachments || [])];

  populateDocCountryDropdown();
  document.getElementById('newDocCountrySelect').value = targetDoc.iso;
  updateDocPortDropdown(targetDoc.portName);

  document.getElementById('newDocReqInput').value = targetDoc.requirements;
  document.getElementById('newDocFilesInput').value = '';

  document.getElementById('docFormTitle').textContent = `Edit Port Docs: ${targetDoc.portName}`;
  document.getElementById('saveDocSubmitBtn').textContent = '💾 Update Port Docs';
  renderEditingAttachments();

  toggleAddPortDocForm(true, true);
}

function toggleAddPortDocForm(forceState, isEditMode = false) {
  const box = document.getElementById('addPortDocBox');
  const listArea = document.getElementById('docSearchAndListContainer');
  const toggleBtn = document.getElementById('toggleAddDocBtn');
  const editBtn = document.getElementById('editSelectedDocBtn');

  const showForm = typeof forceState === 'boolean' ? forceState : box.style.display === 'none';

  if (!isEditMode || !showForm) {
    editingPortDocId = null;
    editingKeptAttachments = [];
    document.getElementById('newDocReqInput').value = '';
    document.getElementById('newDocFilesInput').value = '';
    document.getElementById('docFormTitle').textContent = 'Add Port Clearance & Docs';
    document.getElementById('saveDocSubmitBtn').textContent = '💾 Save Port Docs';
    renderEditingAttachments();
  }

  box.style.display = showForm ? 'block' : 'none';
  if (listArea) listArea.style.display = showForm ? 'none' : 'block';
  if (editBtn) editBtn.style.display = showForm ? 'none' : 'inline-block';

  if (toggleBtn) {
    toggleBtn.textContent = showForm ? '✕ Cancel' : '+ Add Port Doc';
    toggleBtn.style.background = showForm ? '#475569' : '#0d9488';
  }

  if (showForm && !isEditMode) {
    populateDocCountryDropdown();
  }
}

async function saveCustomPortDoc() {
  const iso = document.getElementById('newDocCountrySelect').value;
  const portSel = document.getElementById('newDocPortSelect');
  const portName = portSel.value.trim();
  const requirements = document.getElementById('newDocReqInput').value.trim();
  const fileInput = document.getElementById('newDocFilesInput');

  if (!portName) {
    return alert("Please select a Port from the dropdown (or add it in the Ports & UN/LOCODE tab first).");
  }
  if (!requirements) {
    return alert("Please enter the Required Documents.");
  }

  const countryObj = typeof maritimeDB !== 'undefined' ? maritimeDB.find(c => c.iso === iso) : null;
  const countryName = countryObj ? countryObj.country : iso;

  const selectedOption = portSel.options[portSel.selectedIndex];
  const autoCode = selectedOption ? (selectedOption.getAttribute('data-code') || '') : '';

  const newFiles = Array.from(fileInput.files || []).map(file => ({
    name: file.name,
    type: file.type || getMimeFromExtension(file.name),
    size: file.size,
    blob: file
  }));

  const isUpdating = editingPortDocId !== null;
  const entryId = isUpdating ? editingPortDocId : Date.now();
  const finalAttachments = isUpdating ? [...editingKeptAttachments, ...newFiles] : newFiles;

  const updatedEntry = {
    id: entryId,
    iso,
    country: countryName,
    portName,
    portCode: autoCode,
    requirements,
    attachments: finalAttachments,
    updatedAt: new Date().toLocaleDateString()
  };

  try {
    await savePortDocToDB(updatedEntry);

    if (isUpdating) {
      const idx = customPortDocs.findIndex(d => d.id === entryId);
      if (idx !== -1) {
        customPortDocs[idx] = updatedEntry;
      } else {
        customPortDocs.unshift(updatedEntry);
      }
      expandedPortDocId = entryId;
    } else {
      customPortDocs.unshift(updatedEntry);
    }
    toggleAddPortDocForm(false);
    searchPortDocs();
  } catch (err) {
    alert("Could not save port docs offline: " + err.message);
  }
}


function getMimeFromExtension(filename) {
  const ext = (filename.split('.').pop() || '').toLowerCase();
  const map = {
    msg: 'application/vnd.ms-outlook',
    eml: 'message/rfc822',
    oft: 'application/vnd.ms-outlook',
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    txt: 'text/plain'
  };
  return map[ext] || 'application/octet-stream';
}

async function deletePortDoc(id) {
  if (!confirm("Delete this port document checklist and its attachments?")) return;
  await deletePortDocFromDB(id);
  customPortDocs = customPortDocs.filter(d => d.id !== id);
  searchPortDocs();
}

function clearDocFilters() {
  document.getElementById('docSearchInput').value = '';
  searchPortDocs();
}

function openAttachment(docId, attIndex) {
  const doc = customPortDocs.find(d => d.id === docId);
  if (!doc || !doc.attachments || !doc.attachments[attIndex]) return;

  const att = doc.attachments[attIndex];
  const blobUrl = att.blob ? URL.createObjectURL(att.blob) : att.dataUrl;
  if (!blobUrl) return alert("Attachment data not found.");

  const isInlineViewable = /^(application\/pdf|image\/|text\/)/.test(att.type || '');


  const link = document.createElement('a');
  link.href = blobUrl;
  if (isInlineViewable) {
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.download = att.name;
  }
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (att.blob) {
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  }
}

let expandedPortDocId = null;

function togglePortDocCard(docId) {
  // Clicking the already-open port collapses it and shows all ports again;
  // clicking a closed port expands it and hides all other ports.
  expandedPortDocId = (expandedPortDocId === docId) ? null : docId;
  searchPortDocs();
}

function searchPortDocs() {
  const query = document.getElementById('docSearchInput').value.trim().toLowerCase();
  const resultsBox = document.getElementById('docResultsBox');
  const clearBtn = document.getElementById('clearDocBtn');

  if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';

  let allDocs = [...customPortDocs];

  if (typeof maritimeDB !== 'undefined') {
    maritimeDB.forEach(c => {
      c.ports.forEach(p => {
        if (p.docs) {
          allDocs.push({
            id: `db-${p.code}`,
            iso: c.iso,
            country: c.country,
            portName: p.name,
            portCode: p.code,
            requirements: Array.isArray(p.docs) ? p.docs.join('\n') : p.docs,
            attachments: p.attachments || [],
            builtIn: true
          });
        }
      });
    });
  }

  let matched = allDocs.filter(d =>
    !query ||
    d.portName.toLowerCase().includes(query) ||
    d.portCode.toLowerCase().includes(query) ||
    d.country.toLowerCase().includes(query) ||
    d.requirements.toLowerCase().includes(query)
  );

  // Reset expanded state if that port is no longer in the filtered results
  if (expandedPortDocId !== null && !matched.some(d => String(d.id) === String(expandedPortDocId))) {
    expandedPortDocId = null;
  }

  // If a port is clicked/expanded, hide all other ports
  if (expandedPortDocId !== null) {
    matched = matched.filter(d => String(d.id) === String(expandedPortDocId));
  }

  if (!matched.length) {
    resultsBox.innerHTML = `
      <div style="background:#0f172a; border:1px dashed #334155; border-radius:8px; padding:14px; text-align:center;">
        <div style="color:#94a3b8; font-size:0.85rem; margin-bottom:4px;">No port document checklists found${query ? ` for "<b>${escapeHTML(query)}</b>"` : ''}.</div>
        <div style="color:#64748b; font-size:0.75rem;">Tap <b>+ Add Port Doc</b> above to add port clearance requirements &amp; forms.</div>
      </div>
    `;
    return;
  }

  resultsBox.innerHTML = matched.map(d => {
    const isExpanded = String(d.id) === String(expandedPortDocId);
    const idArg = typeof d.id === 'number' ? d.id : `'${escapeHTML(d.id)}'`;

    const reqLines = d.requirements
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => `<li style="margin-bottom:3px;">${escapeHTML(line)}</li>`)
      .join('');

    const attachmentBadges = (d.attachments && d.attachments.length)
      ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid #1e293b; display:flex; flex-direction:column; gap:6px;">
          ${d.attachments.map((att, idx) => {
            const isEmail = /\.(msg|eml|oft)$/i.test(att.name);
            const icon = isEmail ? '✉️' : '📎';
            return `
              <button type="button" onclick="event.stopPropagation(); openAttachment(${idArg}, ${idx})"
                style="width:100%; margin:0; text-align:left; background:#1e293b; border:1px solid #475569; color:#38bdf8; font-size:0.76rem; padding:6px 10px; border-radius:6px; cursor:pointer;">
                ${icon} ${escapeHTML(att.name)}
              </button>
            `;
          }).join('')}
        </div>`
      : '';

    return `
      <div style="background:#0f172a; border:1px solid ${isExpanded ? '#38bdf8' : '#334155'}; border-radius:8px; padding:10px 12px; margin-bottom:8px;">
        <!-- CLICKABLE PORT HEADER (ALWAYS VISIBLE) -->
        <div onclick="togglePortDocCard(${idArg})" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
          <div style="display:flex; align-items:center; gap:8px;">
            ${typeof getFlagHTML === 'function' ? getFlagHTML(d.iso, 24) : ''}
            <div>
              <div style="font-weight:bold; color:#f8fafc; font-size:0.92rem;">${escapeHTML(d.portName)}</div>
              <div style="font-size:0.72rem; color:#94a3b8;">
                ${escapeHTML(d.country)} • ${isExpanded ? 'Tap to show all ports' : 'Tap to view required docs'}
              </div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            ${d.portCode && d.portCode !== 'N/A' ? `<span style="background:#1e293b; border:1px solid #38bdf8; color:#38bdf8; font-family:monospace; font-weight:bold; font-size:0.82rem; padding:2px 7px; border-radius:5px;">${escapeHTML(d.portCode)}</span>` : ''}
            <span style="color:#94a3b8; font-size:0.8rem; padding:0 2px;">${isExpanded ? '▲' : '▼'}</span>
            ${!d.builtIn ? `<button type="button" onclick="event.stopPropagation(); deletePortDoc(${idArg})" class="delete-btn" style="padding:3px 6px; font-size:0.7rem; margin:0;">X</button>` : ''}
          </div>
        </div>

        <!-- COLLAPSIBLE DETAILS (HIDDEN UNTIL PORT IS CLICKED) -->
        ${isExpanded ? `
          <div style="margin-top:10px; padding-top:8px; border-top:1px solid #1e293b;">
            <div style="font-size:0.74rem; color:#94a3b8; font-weight:600; margin-bottom:4px;">Required Documents:</div>
            <ul style="margin:0; padding-left:18px; color:#e2e8f0; font-size:0.82rem;">
              ${reqLines}
            </ul>
            ${attachmentBadges}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// ==========================================
// INITIALIZE UI ON PAGE LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  customPortDocs = await loadAllPortDocsFromDB();

  const section = document.getElementById('portsSection');
  if (section) {
    section.innerHTML = `
      <!-- SUB-TAB BAR -->
      <div style="display:flex; gap:6px; margin-bottom:10px;">
        <button type="button" id="subTabBtnPorts" onclick="switchPortsSubTab('ports')"
          style="flex:1; margin:0; padding:8px; font-size:0.82rem; font-weight:700; border-radius:8px; background:#38bdf8; color:#0f172a; border:none; cursor:pointer;">
          ⚓ Ports &amp; UN/LOCODE
        </button>
        <button type="button" id="subTabBtnDocs" onclick="switchPortsSubTab('docs')"
          style="flex:1; margin:0; padding:8px; font-size:0.82rem; font-weight:700; border-radius:8px; background:#1e293b; color:#94a3b8; border:none; cursor:pointer;">
          📋 Port Docs
        </button>
      </div>

      <!-- SUB-VIEW 1: PORTS & UN/LOCODE -->
      <div id="subViewPorts" class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <label for="unifiedSearchInput" style="margin:0; font-size:0.78rem; font-weight:700; color:#94a3b8; letter-spacing:0.4px;">
            SEARCH PORT, UN/LOCODE, COUNTRY OR ZD
          </label>
          <button type="button" onclick="toggleAddPortForm()"
            style="width:auto; margin:0; padding:4px 10px; font-size:0.75rem; background:#0d9488; white-space:nowrap;">
            + Add Port
          </button>
        </div>

        <div id="addCustomPortBox" style="display:none; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px; margin-bottom:10px;">
          <div style="color:#38bdf8; font-weight:600; font-size:0.85rem; margin-bottom:6px;">Add New Port &amp; UN/LOCODE</div>
          <select id="newPortCountrySelect" aria-label="Select Country" style="margin-bottom:6px; padding:8px; font-size:0.85rem;"></select>
          <div class="row-2" style="gap:6px; margin-bottom:6px;">
            <div style="flex:1.8;">
              <input type="text" id="newPortNameInput" aria-label="Port Name" placeholder="Port Name (e.g., Batangas)" style="margin-bottom:0; padding:8px; font-size:0.85rem;">
            </div>
            <div style="flex:1;">
              <input type="text" id="newPortCodeInput" aria-label="UN/LOCODE" maxlength="5" placeholder="UN Code (PHBTG)" oninput="this.value = this.value.toUpperCase().replace(/[^A-Z0-9]/g, '')" style="margin-bottom:0; padding:8px; font-size:0.85rem;">
            </div>
          </div>
          <button type="button" onclick="saveCustomPort()" style="margin-bottom:0; padding:8px; font-size:0.85rem;">💾 Save Port</button>
        </div>

        <div style="position:relative; margin-bottom:8px;">
          <input type="text" id="unifiedSearchInput" placeholder="e.g., Rotterdam, NLRTM, Philippines, ZD -1, 4.5..." oninput="searchCountriesAndPorts()" style="margin-bottom:0; padding-right:52px;">
          <button type="button" id="clearUnifiedBtn" onclick="clearPortFilters()"
            style="display:none; position:absolute; right:6px; top:50%; transform:translateY(-50%); width:auto; margin:0; padding:3px 8px; font-size:0.7rem; background:#334155;">
            Clear
          </button>
        </div>

        <div id="unifiedResultsBox"></div>
      </div>

            <!-- SUB-VIEW 2: PORT DOCS -->
      <div id="subViewDocs" class="card" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:6px;">
          <label for="docSearchInput" style="margin:0; font-size:0.78rem; font-weight:700; color:#94a3b8; letter-spacing:0.4px;">
            SEARCH PORT DOCS &amp; CLEARANCE
          </label>
          <div style="display:flex; align-items:center; gap:5px;">
            <button type="button" id="editSelectedDocBtn" onclick="editCurrentPortDoc()"
              style="width:auto; margin:0; padding:4px 9px; font-size:0.75rem; background:#334155; color:#f8fafc; white-space:nowrap;">
              ✏️ Edit
            </button>
            <button type="button" id="toggleAddDocBtn" onclick="toggleAddPortDocForm()"
              style="width:auto; margin:0; padding:4px 10px; font-size:0.75rem; background:#0d9488; white-space:nowrap;">
              + Add Port Doc
            </button>
          </div>
        </div>

               <div id="addPortDocBox" style="display:none; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:10px; margin-bottom:10px;">
          <div id="docFormTitle" style="color:#38bdf8; font-weight:600; font-size:0.85rem; margin-bottom:6px;">Add Port Clearance &amp; Docs</div>
          <div class="row-2" style="gap:6px; margin-bottom:4px;">
            <div style="flex:1;">
              <select id="newDocCountrySelect" aria-label="Select Country" onchange="updateDocPortDropdown()" style="margin-bottom:0; padding:8px; font-size:0.85rem;"></select>
            </div>
            <div style="flex:1.2;">
              <select id="newDocPortSelect" aria-label="Select Port" style="margin-bottom:0; padding:8px; font-size:0.85rem;"></select>
            </div>
          </div>

          <!-- HELPER PROMPT IF PORT IS NOT LISTED -->
          <div style="font-size:0.72rem; color:#94a3b8; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center;">
            <span>Port not listed?</span>
            <button type="button" onclick="jumpToAddMissingPort()"
              style="width:auto; margin:0; padding:0; background:transparent; border:none; color:#38bdf8; font-size:0.72rem; font-weight:600; text-decoration:underline; cursor:pointer;">
              + Add it in Ports &amp; UN/LOCODE tab
            </button>
          </div>

          <textarea id="newDocReqInput" rows="4" aria-label="Required Documents" placeholder="Enter required documents (one per line)&#10;e.g.&#10;Crew List (FAL Form 5)&#10;Maritime Declaration of Health&#10;Last 10 Ports of Call&#10;Ship's Stores Declaration" style="width:100%; box-sizing:border-box; margin-bottom:6px; padding:8px; font-size:0.85rem; background:#1e293b; color:#f8fafc; border:1px solid #334155; border-radius:6px; font-family:inherit;"></textarea>

          <!-- EXISTING ATTACHMENTS LIST WHEN EDITING -->
          <div id="existingDocAttachmentsBox" style="display:none; margin-bottom:8px; padding:6px 8px; background:#1e293b; border:1px solid #334155; border-radius:6px;"></div>

          <div style="margin-bottom:8px;">
            <label for="newDocFilesInput" style="display:block; font-size:0.75rem; color:#94a3b8; margin-bottom:4px;">
              📎 Attach Forms / Outlook Emails (PDF, Outlook .msg/.eml, Word, Excel, Image)
            </label>
            <input type="file" id="newDocFilesInput" multiple accept=".pdf,.msg,.eml,.oft,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.txt" style="margin-bottom:0; padding:6px; font-size:0.8rem;">
          </div>
          <button type="button" id="saveDocSubmitBtn" onclick="saveCustomPortDoc()" style="margin-bottom:0; padding:8px; font-size:0.85rem;">💾 Save Port Docs</button>
        </div>




        <div id="docSearchAndListContainer">
          <div style="position:relative; margin-bottom:8px;">
            <input type="text" id="docSearchInput" placeholder="e.g., Rotterdam, SGSIN, Crew List, Health..." oninput="searchPortDocs()" style="margin-bottom:0; padding-right:52px;">
            <button type="button" id="clearDocBtn" onclick="clearDocFilters()"
              style="display:none; position:absolute; right:6px; top:50%; transform:translateY(-50%); width:auto; margin:0; padding:3px 8px; font-size:0.7rem; background:#334155;">
              Clear
            </button>
          </div>

          <div id="docResultsBox"></div>
        </div>
      </div>
    `;

    searchCountriesAndPorts();
    searchPortDocs();
  }
});


