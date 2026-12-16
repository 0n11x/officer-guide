// =========================================================================
// OFFICER GUIDE — RANK STUDY NOTES MODULE WITH ATTACHMENTS (study-notes.js)
// =========================================================================

const STUDY_RANKS = {
  '3off':   { btnLabel: '3/OFF',  headerTitle: '3RD OFFICER NOTES' },
  '2off':   { btnLabel: '2/OFF',  headerTitle: '2ND OFFICER NOTES' },
  'coff':   { btnLabel: 'C/OFF',  headerTitle: 'CHIEF OFFICER NOTES' },
  'master': { btnLabel: 'MASTER', headerTitle: 'MASTER NOTES' }
};

const DEFAULT_STUDY_NOTES = [
  {
    id: 'default_ais',
    rank: '3off',
    title: 'AIS',
    content: '• SOLAS Ch. V Reg. 19: Mandatory for all ships ≥300 GT on international voyages, cargo ships ≥500 GT not on international voyages, and all passenger ships.\n• Static Data (every 6 mins): MMSI, IMO, Call Sign, Name, Dimensions, Ship Type.\n• Dynamic Data (2s to 3m based on speed/turn): Position, UTC, COG, SOG, Heading, Nav Status, ROT.\n• Voyage Data (every 6 mins or when amended): Draught, Hazardous Cargo, Destination, ETA.',
    attachments: []
  },
  {
    id: 'default_bnwas',
    rank: '3off',
    title: 'BNWAS',
    content: '• Bridge Navigational Watch Alarm System (SOLAS V/19.2.2.3).\n• Dormant Period: 3 to 12 minutes.\n• Stage 1 Alarm: Visual & audible on Bridge after dormant period.\n• Stage 2 Alarm: +15 seconds (Back-up Officer / Master cabin).\n• Stage 3 Alarm: +90 seconds (all crew / public spaces).',
    attachments: []
  }
];

let studyNotesData;
try {
  const savedStudyNotes = localStorage.getItem('officerStudyNotes');
  studyNotesData = savedStudyNotes ? JSON.parse(savedStudyNotes) : [...DEFAULT_STUDY_NOTES];
} catch (e) {
  console.error('Failed to parse saved study notes, loading defaults:', e);
  studyNotesData = [...DEFAULT_STUDY_NOTES];
}

let activeStudyRank = '3off';
let expandedStudyNoteId = null;
let editingStudyNoteId = null;
let pendingStudyAttachments = []; // Holds { id, name, type, size } while editing

function persistStudyNotesToStorage() {
  try {
    localStorage.setItem('officerStudyNotes', JSON.stringify(studyNotesData));
    return true;
  } catch (e) {
    alert('Storage limit reached! Export a backup and remove old notes to free space.');
    return false;
  }
}

// =========================================================================
// INDEXEDDB HELPER FOR OFFLINE FILE STORAGE (PDFs, Images, Docs)
// =========================================================================
function openStudyFilesDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('OfficerStudyFilesDB', 1);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('files')) {
        db.createObjectStore('files', { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveStudyFileBlob(fileObj) {
  const db = await openStudyFilesDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readwrite');
    tx.objectStore('files').put(fileObj);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getStudyFileBlob(fileId) {
  const db = await openStudyFilesDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readonly');
    const req = tx.objectStore('files').get(fileId);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function deleteStudyFileBlob(fileId) {
  const db = await openStudyFilesDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('files', 'readwrite');
    tx.objectStore('files').delete(fileId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function formatFileSizeShort(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

// =========================================================================
// UI INITIALIZATION & RANK NAVIGATION
// =========================================================================
function initStudyNotesModule() {
  const container = document.getElementById('studyNotesSection');
  if (!container) return;

  if (container.dataset.loaded !== 'true') {
    const rankButtonsHtml = Object.entries(STUDY_RANKS).map(([key, info]) => `
      <button type="button" id="studyRankBtn_${key}" onclick="switchStudyRank('${key}')"
        style="flex: 1; margin: 0; padding: 9px 4px; font-size: 0.78rem; font-weight: bold; border-radius: 8px; background: ${key === activeStudyRank ? '#3b82f6' : '#1e293b'}; border: 1px solid ${key === activeStudyRank ? '#60a5fa' : '#334155'}; color: ${key === activeStudyRank ? '#fff' : '#cbd5e1'};">
        ${info.btnLabel}
      </button>
    `).join('');

    container.innerHTML = `
      <!-- RANK SWITCHER BAR -->
      <div class="card" style="padding: 8px; border: 1px solid #334155; margin-bottom: 10px;">
        <div style="display: flex; gap: 6px;">
          ${rankButtonsHtml}
        </div>
      </div>

      <!-- MAIN STUDY NOTES CARD -->
      <div class="card" style="border: 1px solid #334155; padding: 12px;">
        <!-- RANK HEADER BANNER -->
        <div style="display: flex; justify-content: space-between; align-items: center; background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 8px 12px; margin-bottom: 10px;">
          <div style="display: flex; align-items: center; gap: 7px;">
            <span style="font-size: 0.95rem;">📚</span>
            <span id="studyRankHeaderBadge" style="font-size: 0.82rem; font-weight: bold; color: #38bdf8; letter-spacing: 0.5px;">
              ${STUDY_RANKS[activeStudyRank].headerTitle}
            </span>
          </div>
          <span id="studyRankCountBadge" style="font-size: 0.72rem; color: #94a3b8; font-family: monospace; background: #1e293b; padding: 2px 8px; border-radius: 999px; border: 1px solid #334155;">
            0 notes
          </span>
        </div>

        <!-- EVEN 4-BUTTON ACTION BAR -->
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-bottom: 12px;">
          <button type="button" onclick="toggleStudySearchBox()"
            style="width: 100%; margin: 0; padding: 7px 4px; font-size: 0.72rem; font-weight: bold; border-radius: 6px; background: #0d9488; color: #fff; text-align: center;">
            🔍 SEARCH
          </button>
          <button type="button" onclick="openStudyNoteEditor()"
            style="width: 100%; margin: 0; padding: 7px 4px; font-size: 0.72rem; font-weight: bold; border-radius: 6px; background: #2563eb; color: #fff; text-align: center;">
            ➕ ADD
          </button>
          <button type="button" id="btnExportStudyNotes" onclick="exportStudyNotesBackup()"
            style="width: 100%; margin: 0; padding: 7px 4px; font-size: 0.72rem; font-weight: bold; border-radius: 6px; background: #1e293b; border: 1px solid #38bdf8; color: #38bdf8; text-align: center;">
            ⬇️ SAVE
          </button>
          <button type="button" onclick="document.getElementById('studyBackupFileInput').click()"
            style="width: 100%; margin: 0; padding: 7px 4px; font-size: 0.72rem; font-weight: bold; border-radius: 6px; background: #1e293b; border: 1px solid #475569; color: #cbd5e1; text-align: center;">
            ⬆️ LOAD
          </button>
          <input type="file" id="studyBackupFileInput" accept=".json,application/json" onchange="importStudyNotesBackup(event)" style="display: none;">
        </div>

        <!-- SEARCH BAR -->
        <div id="studySearchWrapper" style="display: none; margin-bottom: 10px;">
          <input type="text" id="studySearchInput" oninput="renderStudyNotesList()"
            placeholder="🔍 Search by note title..." style="width: 100%; box-sizing: border-box; margin: 0; padding: 8px 10px; font-size: 0.84rem; border-radius: 6px;">
        </div>

        <!-- ADD / EDIT NOTE FORM -->
        <div id="studyEditorBox" style="display: none; background: #0f172a; border: 1px solid #0d9488; border-radius: 8px; padding: 10px; margin-bottom: 12px;">
          <div id="studyEditorHeading" style="font-size: 0.84rem; font-weight: bold; color: #2dd4bf; margin-bottom: 8px;">
            ➕ Add New Study Note
          </div>

          <label for="studyNoteTitleInput" style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 3px;">Title</label>
          <input type="text" id="studyNoteTitleInput" placeholder="e.g., AIS, BNWAS, COLREG Rule 19..." style="width: 100%; box-sizing: border-box; margin-bottom: 8px; padding: 8px; font-size: 0.85rem;">

          <label for="studyNoteBodyInput" style="font-size: 0.75rem; color: #94a3b8; margin-bottom: 3px;">Notes</label>
          <textarea id="studyNoteBodyInput" rows="5" placeholder="Write your study notes here..."
            style="width: 100%; box-sizing: border-box; background: #1e293b; color: #f8fafc; border: 1px solid #334155; border-radius: 6px; padding: 8px; font-size: 0.84rem; font-family: inherit; resize: vertical; margin-bottom: 8px;"></textarea>

          <!-- FILE ATTACHMENT PICKER -->
          <div style="margin-bottom: 10px;">
            <input type="file" id="studyFilePickerInput" multiple onchange="handleStudyFileSelect(event)" style="display: none;">
            <button type="button" onclick="document.getElementById('studyFilePickerInput').click()"
              style="width: 100%; margin: 0 0 6px 0; padding: 7px; font-size: 0.78rem; background: #1e293b; border: 1px dashed #38bdf8; color: #38bdf8;">
              📎 Attach File (PDF, Image, Diagram, Doc)
            </button>
            <div id="studyPendingFilesList" style="display: flex; flex-direction: column; gap: 4px;"></div>
          </div>

          <div style="display: flex; gap: 6px;">
            <button type="button" onclick="saveStudyNote()" style="flex: 1; margin: 0; padding: 7px; font-size: 0.8rem; background: #0d9488;">💾 Save</button>
            <button type="button" id="btnDeleteStudyNote" onclick="deleteStudyNote()" style="display: none; width: auto; margin: 0; padding: 7px 10px; font-size: 0.8rem; background: #991b1b;">🗑️ Delete</button>
            <button type="button" onclick="closeStudyNoteEditor()" style="width: auto; margin: 0; padding: 7px 12px; font-size: 0.8rem; background: #334155;">Cancel</button>
          </div>
        </div>

        <!-- FULL-WIDTH COLLAPSIBLE TITLE LIST -->
        <div id="studyNotesListContainer" style="width: 100%; display: flex; flex-direction: column; gap: 8px;"></div>
      </div>
    `;
    container.dataset.loaded = 'true';
  }

  renderStudyNotesList();
}

function switchStudyRank(rankKey) {
  activeStudyRank = rankKey;
  expandedStudyNoteId = null;
  closeStudyNoteEditor();

  const searchInput = document.getElementById('studySearchInput');
  if (searchInput) searchInput.value = '';

  Object.keys(STUDY_RANKS).forEach(key => {
    const btn = document.getElementById(`studyRankBtn_${key}`);
    if (!btn) return;
    const isActive = (key === rankKey);
    btn.style.background = isActive ? '#3b82f6' : '#1e293b';
    btn.style.borderColor = isActive ? '#60a5fa' : '#334155';
    btn.style.color = isActive ? '#fff' : '#cbd5e1';
  });

  const badge = document.getElementById('studyRankHeaderBadge');
  if (badge) badge.textContent = STUDY_RANKS[rankKey].headerTitle;

  renderStudyNotesList();
}

function toggleStudySearchBox() {
  const wrapper = document.getElementById('studySearchWrapper');
  const input = document.getElementById('studySearchInput');
  if (!wrapper) return;

  const isHidden = (wrapper.style.display === 'none');
  wrapper.style.display = isHidden ? 'block' : 'none';
  if (isHidden && input) {
    input.focus();
  } else if (input) {
    input.value = '';
    renderStudyNotesList();
  }
}

function toggleExpandStudyNote(noteId) {
  expandedStudyNoteId = (expandedStudyNoteId === noteId) ? null : noteId;
  renderStudyNotesList();
}

// =========================================================================
// EDITOR & ATTACHMENT HANDLERS
// =========================================================================
function openStudyNoteEditor(noteId = null) {
  const editorBox = document.getElementById('studyEditorBox');
  const headingEl = document.getElementById('studyEditorHeading');
  const titleInput = document.getElementById('studyNoteTitleInput');
  const bodyInput = document.getElementById('studyNoteBodyInput');
  const delBtn = document.getElementById('btnDeleteStudyNote');

  if (noteId) {
    const note = studyNotesData.find(n => n.id === noteId);
    if (!note) return;
    editingStudyNoteId = noteId;
    headingEl.textContent = `✏️ Edit Study Note (${STUDY_RANKS[activeStudyRank].btnLabel})`;
    titleInput.value = note.title;
    bodyInput.value = note.content;
    pendingStudyAttachments = Array.isArray(note.attachments) ? [...note.attachments] : [];
    delBtn.style.display = 'inline-block';
  } else {
    editingStudyNoteId = null;
    headingEl.textContent = `➕ Add New Note (${STUDY_RANKS[activeStudyRank].btnLabel})`;
    titleInput.value = '';
    bodyInput.value = '';
    pendingStudyAttachments = [];
    delBtn.style.display = 'none';
  }

  renderPendingAttachments();
  editorBox.style.display = 'block';
  titleInput.focus();
}

async function closeStudyNoteEditor() {
  for (const target of pendingStudyAttachments) {
    const isSavedInExisting = studyNotesData.some(n =>
      Array.isArray(n.attachments) && n.attachments.some(a => a.id === target.id)
    );
    if (!isSavedInExisting) {
      await deleteStudyFileBlob(target.id).catch(() => {});
    }
  }

  editingStudyNoteId = null;
  pendingStudyAttachments = [];
  const editorBox = document.getElementById('studyEditorBox');
  if (editorBox) editorBox.style.display = 'none';
}

async function handleStudyFileSelect(event) {
  const files = Array.from(event.target.files || []);
  if (!files.length) return;

  for (const file of files) {
    const fileId = 'file_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    await saveStudyFileBlob({
      id: fileId,
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size,
      blob: file
    });
    pendingStudyAttachments.push({
      id: fileId,
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size
    });
  }

  event.target.value = '';
  renderPendingAttachments();
}

async function removePendingAttachment(idx) {
  const target = pendingStudyAttachments[idx];
  if (!target) return;

  const isSavedInExisting = studyNotesData.some(n =>
    Array.isArray(n.attachments) && n.attachments.some(a => a.id === target.id)
  );
  if (!isSavedInExisting) {
    await deleteStudyFileBlob(target.id).catch(() => {});
  }

  pendingStudyAttachments.splice(idx, 1);
  renderPendingAttachments();
}

function renderPendingAttachments() {
  const listEl = document.getElementById('studyPendingFilesList');
  if (!listEl) return;

  if (!pendingStudyAttachments.length) {
    listEl.innerHTML = '';
    return;
  }

  listEl.innerHTML = pendingStudyAttachments.map((att, idx) => `
    <div style="display: flex; justify-content: space-between; align-items: center; background: #1e293b; border: 1px solid #334155; border-radius: 5px; padding: 5px 8px; font-size: 0.76rem;">
      <span style="color: #e2e8f0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 78%;">
        📄 ${escapeHtmlSafe(att.name)} <span style="color: #94a3b8;">(${formatFileSizeShort(att.size)})</span>
      </span>
      <button type="button" onclick="removePendingAttachment(${idx})" style="width: auto; margin: 0; padding: 2px 7px; font-size: 0.72rem; background: #991b1b; color: #fecaca;">✕</button>
    </div>
  `).join('');
}

async function saveStudyNote() {
  const title = document.getElementById('studyNoteTitleInput').value.trim();
  const content = document.getElementById('studyNoteBodyInput').value.trim();

  if (!title) return alert("Please enter a Title for your note.");
  if (!content && !pendingStudyAttachments.length) {
    return alert("Please enter your Notes or attach a file before saving.");
  }

  if (editingStudyNoteId) {
    const idx = studyNotesData.findIndex(n => n.id === editingStudyNoteId);
    if (idx !== -1) {
      const oldAtts = studyNotesData[idx].attachments || [];
      const keptIds = new Set(pendingStudyAttachments.map(a => a.id));
      for (const old of oldAtts) {
        if (!keptIds.has(old.id)) await deleteStudyFileBlob(old.id).catch(() => {});
      }

      studyNotesData[idx].title = title;
      studyNotesData[idx].content = content;
      studyNotesData[idx].attachments = [...pendingStudyAttachments];
      expandedStudyNoteId = editingStudyNoteId;
    }
  } else {
    const newId = 'note_' + Date.now();
    studyNotesData.unshift({
      id: newId,
      rank: activeStudyRank,
      title,
      content,
      attachments: [...pendingStudyAttachments]
    });
    expandedStudyNoteId = newId;
  }

  persistStudyNotesToStorage();
  await closeStudyNoteEditor();
  renderStudyNotesList();
}

async function deleteStudyNote() {
  if (!editingStudyNoteId) return;
  if (!confirm("Delete this study note and its attached files?")) return;

  const targetNote = studyNotesData.find(n => n.id === editingStudyNoteId);
  if (targetNote && Array.isArray(targetNote.attachments)) {
    for (const att of targetNote.attachments) {
      await deleteStudyFileBlob(att.id).catch(() => {});
    }
  }

  studyNotesData = studyNotesData.filter(n => n.id !== editingStudyNoteId);
  persistStudyNotesToStorage();
  if (expandedStudyNoteId === editingStudyNoteId) expandedStudyNoteId = null;

  await closeStudyNoteEditor();
  renderStudyNotesList();
}

async function openAttachedStudyFile(fileId) {
  try {
    const record = await getStudyFileBlob(fileId);
    if (!record || !record.blob) {
      return alert("Attached file not found in offline storage.");
    }
    const blobUrl = URL.createObjectURL(record.blob);
    const win = window.open(blobUrl, '_blank');
    if (!win) {
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = record.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  } catch (err) {
    alert("Unable to open file: " + err.message);
  }
}

function escapeHtmlSafe(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderStudyNotesList() {
  const listEl = document.getElementById('studyNotesListContainer');
  const countBadge = document.getElementById('studyRankCountBadge');
  if (!listEl) return;

  const query = (document.getElementById('studySearchInput')?.value || '').toLowerCase().trim();
  const rankNotes = studyNotesData.filter(note => note.rank === activeStudyRank);
  if (countBadge) {
    countBadge.textContent = `${rankNotes.length} ${rankNotes.length === 1 ? 'note' : 'notes'}`;
  }

  const filtered = rankNotes.filter(note => !query || note.title.toLowerCase().includes(query));

  if (!filtered.length) {
    listEl.innerHTML = `
      <div style="width: 100%; box-sizing: border-box; background: #0f172a; border: 1px dashed #334155; border-radius: 8px; padding: 14px; text-align: center; color: #94a3b8; font-size: 0.82rem;">
        ${query ? `No note titles matching "${escapeHtmlSafe(query)}".` : `No study notes saved under ${STUDY_RANKS[activeStudyRank].btnLabel} yet. Tap ➕ ADD above.`}
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.map(note => {
    const isExpanded = (expandedStudyNoteId === note.id);
    const atts = Array.isArray(note.attachments) ? note.attachments : [];
    const clipBadge = atts.length
      ? `<span style="font-size: 0.7rem; background: #0f172a; border: 1px solid #38bdf8; color: #38bdf8; padding: 1px 6px; border-radius: 999px; margin-left: 8px;">📎 ${atts.length}</span>`
      : '';

    const attachmentsHtml = atts.length ? `
      <div style="margin-bottom: 10px; display: flex; flex-direction: column; gap: 5px;">
        <div style="font-size: 0.7rem; color: #94a3b8; font-weight: bold; letter-spacing: 0.4px;">ATTACHMENTS:</div>
        ${atts.map(att => `
          <button type="button" onclick="openAttachedStudyFile('${att.id}')"
            style="width: 100%; margin: 0; padding: 7px 10px; font-size: 0.78rem; text-align: left; background: #1e293b; border: 1px solid #38bdf8; border-radius: 6px; color: #38bdf8; display: flex; justify-content: space-between; align-items: center;">
            <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 78%;">📄 ${escapeHtmlSafe(att.name)}</span>
            <span style="font-size: 0.7rem; color: #94a3b8;">${formatFileSizeShort(att.size)} ↗</span>
          </button>
        `).join('')}
      </div>
    ` : '';

    return `
      <div style="width: 100%; box-sizing: border-box; background: #1e293b; border: 1px solid ${isExpanded ? '#38bdf8' : '#334155'}; border-left: 4px solid ${isExpanded ? '#38bdf8' : '#0d9488'}; border-radius: 8px; overflow: hidden;">
        <div onclick="toggleExpandStudyNote('${note.id}')"
             style="width: 100%; box-sizing: border-box; padding: 11px 12px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 8px;">
          <div style="display: flex; align-items: center; flex-wrap: wrap; min-width: 0;">
            <span style="font-size: 0.72rem; font-weight: bold; color: #94a3b8; margin-right: 6px;">TITLE:</span>
            <span style="font-size: 0.88rem; font-weight: bold; color: #f8fafc; letter-spacing: 0.3px;">${escapeHtmlSafe(note.title.toUpperCase())}</span>
            ${clipBadge}
          </div>
          <span style="font-size: 0.78rem; color: #38bdf8; flex-shrink: 0;">${isExpanded ? '▲' : '▼'}</span>
        </div>

        ${isExpanded ? `
          <div style="background: #0f172a; border-top: 1px solid #334155; padding: 12px;">
            ${note.content ? `<div style="white-space: pre-wrap; font-size: 0.84rem; color: #e2e8f0; line-height: 1.5; margin-bottom: 10px;">${escapeHtmlSafe(note.content)}</div>` : ''}
            ${attachmentsHtml}
            <div style="display: flex; justify-content: flex-end;">
              <button type="button" onclick="openStudyNoteEditor('${note.id}')"
                style="width: auto; margin: 0; padding: 6px 14px; font-size: 0.76rem; font-weight: bold; border-radius: 6px; background: #0284c7; color: #fff;">
                ✏️ Edit Note
              </button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

// =========================================================================
// DOWNLOAD & UPLOAD STUDY NOTES BACKUP (NOTES + INDEXEDDB ATTACHMENTS)
// =========================================================================
function blobToBase64DataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function base64DataUrlToBlob(dataUrl, fallbackType = 'application/octet-stream') {
  if (typeof dataUrl !== 'string' || !dataUrl.includes(',')) {
    throw new Error('Malformed attachment data in backup file.');
  }
  const parts = dataUrl.split(',');
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : fallbackType;
  const binStr = atob(parts[1]);
  const len = binStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binStr.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

async function exportStudyNotesBackup() {
  const btn = document.getElementById('btnExportStudyNotes');
  const origLabel = btn ? btn.textContent : '⬇️ SAVE';
  if (btn) btn.textContent = '⏳...';

  try {
    const packagedFiles = {};

    for (const note of studyNotesData) {
      if (!Array.isArray(note.attachments)) continue;
      for (const att of note.attachments) {
        if (packagedFiles[att.id]) continue;
        const record = await getStudyFileBlob(att.id).catch(() => null);
        if (record && record.blob) {
          const dataUrl = await blobToBase64DataUrl(record.blob);
          packagedFiles[att.id] = {
            id: record.id,
            name: record.name,
            type: record.type,
            size: record.size,
            dataUrl
          };
        }
      }
    }

    const backupPayload = {
      app: 'OfficerGuideStudyNotes',
      exportedAt: new Date().toISOString(),
      notes: studyNotesData,
      files: packagedFiles
    };

    const jsonBlob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(jsonBlob);
    const dateStamp = new Date().toISOString().slice(0, 10);

    const a = document.createElement('a');
    a.href = url;
    a.download = `Officer-Study-Notes-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => URL.revokeObjectURL(url), 10000);
  } catch (err) {
    alert("Failed to download backup: " + err.message);
  } finally {
    if (btn) btn.textContent = origLabel;
  }
}

async function importStudyNotesBackup(event) {
  const file = event.target.files && event.target.files[0];
  event.target.value = '';
  if (!file) return;

  try {
    const text = await file.text();
    const parsed = JSON.parse(text);

    if (!parsed || !Array.isArray(parsed.notes)) {
      return alert("Invalid backup file. Please select a valid Officer Study Notes .json file.");
    }

    const replaceAll = confirm(
      `Found ${parsed.notes.length} notes in backup.\n\n• Click OK to MERGE with your current notes.\n• Click Cancel to abort upload.`
    );
    if (!replaceAll) return;

    // Restore attached files into IndexedDB
    if (parsed.files && typeof parsed.files === 'object') {
      for (const fileEntry of Object.values(parsed.files)) {
        if (fileEntry && fileEntry.id && fileEntry.dataUrl) {
          const restoredBlob = base64DataUrlToBlob(fileEntry.dataUrl, fileEntry.type);
          await saveStudyFileBlob({
            id: fileEntry.id,
            name: fileEntry.name,
            type: fileEntry.type || restoredBlob.type,
            size: fileEntry.size || restoredBlob.size,
            blob: restoredBlob
          });
        }
      }
    }

    // Merge notes without duplicating existing IDs
    const existingIds = new Set(studyNotesData.map(n => n.id));
    let addedCount = 0;

    for (const incoming of parsed.notes) {
      if (!incoming.id || !incoming.title) continue;
      if (!STUDY_RANKS[incoming.rank]) incoming.rank = activeStudyRank;

      if (!existingIds.has(incoming.id)) {
        studyNotesData.unshift(incoming);
        existingIds.add(incoming.id);
        addedCount++;
      } else {
        const idx = studyNotesData.findIndex(n => n.id === incoming.id);
        if (idx !== -1) studyNotesData[idx] = incoming;
      }
    }

    persistStudyNotesToStorage();
    renderStudyNotesList();
    alert(`✅ Study notes restored! (${addedCount} new notes added)`);
  } catch (err) {
    alert("Error reading backup file: " + err.message);
  }
}
