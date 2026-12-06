// ============================================================================
// OFFICER GUIDE — CHECKLIST & CALENDAR INTEGRATION MODULE (checklist.js)
// ============================================================================

const DEFAULT_CHECKLISTS = {
  daily: {
    id: 'daily',
    menuLabel: 'DAILY',
    headerTitle: 'DAILY TASK',
    calModes: ['today', 'month'],
    tasks: [
      { text: '1. ALCOHOL ALKILLER', done: false },
      { text: '2. POSITION LOG', done: false },
      { text: '3. STEERING TEST', done: false },
      { text: '4. COMPASS ERROR', done: false },
      { text: '5. DIGITAL LOGBOOK', done: false },
      { text: '6. GMDSS LOGBOOK', done: false }
    ]
  },
  weekly: {
    id: 'weekly',
    menuLabel: 'WEEKLY',
    headerTitle: 'WEEKLY TASK',
    calModes: ['today', 'weekly_month'],
    tasks: [
      { text: '1. MASTER PERMIT', done: false },
      { text: '2. WEEKLY CHEKLIST SIGNED', done: false },
      { text: '3. WEEKLY REPORT', done: false },
      { text: '4. ISF', done: false },
      { text: '5. DIGITAL LOGBOOK', done: false },
      { text: '6. PANAMA LOGBOOK', done: false }
    ]
  },
  monthly: {
    id: 'monthly',
    menuLabel: 'MONTHLY',
    headerTitle: 'MONTHLY TASK',
    calModes: ['today', 'month'],
    tasks: [
      { text: '1. BONDED', done: false },
      { text: '2. SICL', done: false },
      { text: '3. ONBOARD SCC', done: false },
      { text: '4. FPD', done: false },
      { text: '5. IMMERSION SUIT', done: false },
      { text: '6. MAINTENANCE PLAN', done: false },
      { text: '7. LSA CHECKLIST', done: false }
    ]
  },
  crewchange: {
    id: 'crewchange',
    menuLabel: 'CREWCHANGE',
    headerTitle: 'CREWCHAGE REPORT',
    calModes: ['today'],
    tasks: [
      { text: '1. BONDED', done: false },
      { text: '2. SICL', done: false },
      { text: '3. ONBOARD SCC', done: false },
      { text: '4. FPD', done: false },
      { text: '5. IMMERSION SUIT', done: false },
      { text: '6. MAINTENANCE PLAN', done: false },
      { text: '7. LSA CHECKLIST', done: false }
    ]
  },
  drill: {
    id: 'drill',
    menuLabel: 'DRILL',
    headerTitle: 'DRILL REPORT',
    calModes: ['today'],
    tasks: [
      { text: '1. BONDED', done: false },
      { text: '2. SICL', done: false },
      { text: '3. ONBOARD SCC', done: false },
      { text: '4. FPD', done: false },
      { text: '5. IMMERSION SUIT', done: false },
      { text: '6. MAINTENANCE PLAN', done: false },
      { text: '7. LSA CHECKLIST', done: false }
    ]
  },
  arrival: {
    id: 'arrival',
    menuLabel: 'ARRIVAL',
    headerTitle: 'ARRIVAL CHECKLIST',
    calModes: ['today'],
    tasks: [
      { text: '1. BONDED', done: false },
      { text: '2. SICL', done: false },
      { text: '3. ONBOARD SCC', done: false },
      { text: '4. FPD', done: false },
      { text: '5. IMMERSION SUIT', done: false },
      { text: '6. MAINTENANCE PLAN', done: false },
      { text: '7. LSA CHECKLIST', done: false }
    ]
  },
  departure: {
    id: 'departure',
    menuLabel: 'DEPARTURE',
    headerTitle: 'DEPARTURE CHECKLIST',
    calModes: ['today'],
    tasks: [
      { text: '1. BONDED', done: false },
      { text: '2. SICL', done: false },
      { text: '3. ONBOARD SCC', done: false },
      { text: '4. FPD', done: false },
      { text: '5. IMMERSION SUIT', done: false },
      { text: '6. MAINTENANCE PLAN', done: false },
      { text: '7. LSA CHECKLIST', done: false }
    ]
  }
};

let checklistStore = JSON.parse(localStorage.getItem('officerGuideChecklists_v2')) || DEFAULT_CHECKLISTS;
let activeChecklistKey = 'daily';
let isChecklistPanelOpen = false;
let isEditingChecklist = false;
let isAddingNewChecklist = false;
let showCalOptionBox = false;
let hiddenSiblingsCache = [];

function saveChecklistStore() {
  localStorage.setItem('officerGuideChecklists_v2', JSON.stringify(checklistStore));
}

function injectChecklistStyles() {
  if (document.getElementById('checklistModuleStyles')) return;
  const style = document.createElement('style');
  style.id = 'checklistModuleStyles';
  style.textContent = `
    #officerChecklistWrapper {
      background: #0f172a;
      padding: 10px 12px 18px 12px;
      position: relative;
      z-index: 900;
    }
    #officerChecklistWrapper button {
      width: auto !important;
      margin: 0 !important;
    }
    .cl-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 10px;
    }
    .cl-main-btn {
      background: linear-gradient(135deg, #0d9488, #0f766e) !important;
      color: #fff !important;
      border: 1px solid #14b8a6 !important;
      padding: 8px 14px !important;
      border-radius: 8px !important;
      font-weight: 700 !important;
      font-size: 13.5px !important;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .cl-close-btn {
      background: #334155 !important;
      color: #f1f5f9 !important;
      border: 1px solid #475569 !important;
      border-radius: 8px !important;
      padding: 7px 12px !important;
      font-size: 12.5px !important;
      font-weight: 700 !important;
      cursor: pointer;
    }
    .cl-dropdown-menu {
      display: none;
      position: absolute;
      top: 50px;
      left: 12px;
      background: #1e293b;
      border: 1px solid #475569;
      border-radius: 10px;
      min-width: 225px;
      box-shadow: 0 14px 30px rgba(0,0,0,0.75);
      z-index: 9999;
      overflow: hidden;
    }
    .cl-dropdown-menu.open { display: block; }
    .cl-dropdown-item {
      padding: 11px 14px;
      color: #f1f5f9;
      font-size: 13px;
      font-weight: 700;
      border-bottom: 1px solid #334155;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .cl-dropdown-item:hover { background: #334155; }
    .cl-dropdown-item.active { background: #0f766e; color: #fff; }
    .cl-dropdown-add { background: #172554; color: #93c5fd; }

    .cl-panel {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 14px;
      color: #f8fafc;
    }
    .cl-panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #334155;
      padding-bottom: 10px;
      margin-bottom: 12px;
    }
    .cl-panel-title {
      font-size: 16px;
      font-weight: 800;
      color: #38bdf8;
      margin: 0;
    }
    .cl-task-list {
      list-style: none;
      padding: 0;
      margin: 0 0 14px 0;
    }
    .cl-task-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 11px 12px;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 8px;
      margin-bottom: 8px;
      cursor: pointer;
      user-select: none;
    }
    .cl-task-item.done {
      border-color: #10b981;
      background: #06281e;
    }
    .cl-bullet {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid #38bdf8;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 900;
      color: #fff;
      flex-shrink: 0;
    }
    .cl-task-item.done .cl-bullet {
      background: #10b981;
      border-color: #10b981;
    }
    .cl-task-text {
      font-size: 14px;
      font-weight: 700;
      color: #f8fafc;
    }
    .cl-task-item.done .cl-task-text {
      text-decoration: line-through !important;
      text-decoration-thickness: 2px !important;
      color: #94a3b8 !important;
    }
    .cl-actions {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .cl-actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .cl-btn {
      padding: 10px 14px !important;
      border-radius: 8px !important;
      border: none !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      cursor: pointer;
      text-align: center;
    }
    .cl-btn-full { width: 100% !important; }
    .cl-btn-edit { background: #3b82f6 !important; color: #fff !important; }
    .cl-btn-cal { background: #10b981 !important; color: #fff !important; }
    .cl-btn-reset { background: #475569 !important; color: #f1f5f9 !important; }
    .cl-btn-del { background: #ef4444 !important; color: #fff !important; padding: 6px 10px !important; }

    .cl-subbox {
      margin-top: 12px;
      padding: 12px;
      background: #0f172a;
      border: 1px solid #475569;
      border-radius: 9px;
    }
    .cl-input, .cl-textarea {
      width: 100% !important;
      box-sizing: border-box;
      background: #1e293b !important;
      color: #fff !important;
      border: 1px solid #475569 !important;
      border-radius: 6px !important;
      padding: 9px !important;
      font-size: 13.5px !important;
      margin-bottom: 8px !important;
    }
    .cl-edit-row {
      display: flex;
      gap: 6px;
      align-items: center;
      margin-bottom: 6px;
    }
    .cl-edit-row input {
      margin-bottom: 0 !important;
    }
    .cat-checklist {
      background: #0d9488 !important;
      color: #ffffff !important;
      border-left: 3px solid #2dd4bf !important;
    }
  `;
  document.head.appendChild(style);
}

function setOtherSectionsHidden(hide) {
  const wrapper = document.getElementById('officerChecklistWrapper');
  if (!wrapper || !wrapper.parentNode) return;

  if (hide) {
    hiddenSiblingsCache = [];
    let sibling = wrapper.nextElementSibling;
    while (sibling) {
      if (sibling.tagName !== 'SCRIPT' && sibling.tagName !== 'STYLE') {
        hiddenSiblingsCache.push({ el: sibling, prevDisplay: sibling.style.display });
        sibling.style.display = 'none';
      }
      sibling = sibling.nextElementSibling;
    }
  } else {
    hiddenSiblingsCache.forEach(item => {
      item.el.style.display = item.prevDisplay || '';
    });
    hiddenSiblingsCache = [];
  }
}

function closeChecklistView() {
  isChecklistPanelOpen = false;
  isEditingChecklist = false;
  isAddingNewChecklist = false;
  showCalOptionBox = false;
  setOtherSectionsHidden(false);
  renderChecklistBar(false);
}

function initChecklistUI() {
  injectChecklistStyles();

  // 1. Register "☑️ Checklist" in catLabels & at the top of Duty / Category (#catInput)
  if (typeof catLabels !== 'undefined' && catLabels) {
    catLabels['cat-checklist'] = '☑️ Checklist';
  }
  const catSelect = document.getElementById('catInput');
  if (catSelect && !catSelect.querySelector('option[value="cat-checklist"]')) {
    const opt = document.createElement('option');
    opt.value = 'cat-checklist';
    opt.textContent = '☑️ Checklist';
    catSelect.insertBefore(opt, catSelect.firstChild);
  }

  // 2. Add "☑️ Checklist" inside the ☰ Menu dropdown
  const toolsDropdown = document.getElementById('toolsMenuDropdown');
  if (toolsDropdown && !document.getElementById('btnChecklistMenu')) {
    const menuBtn = document.createElement('button');
    menuBtn.id = 'btnChecklistMenu';
    menuBtn.type = 'button';
    menuBtn.innerHTML = '☑️ Checklist';
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toolsDropdown.classList.remove('show');
      activeChecklistKey = 'daily';
      isChecklistPanelOpen = true;
      isEditingChecklist = false;
      isAddingNewChecklist = false;
      showCalOptionBox = false;
      setOtherSectionsHidden(true);
      renderChecklistBar(false);
    });
    toolsDropdown.appendChild(menuBtn);
  }

  // 3. Close Checklist automatically if user clicks List, Month, or Notes tabs
  ['btnList', 'btnCal', 'btnNotes'].forEach(btnId => {
    const navBtn = document.getElementById(btnId);
    if (navBtn) {
      navBtn.addEventListener('click', () => {
        if (isChecklistPanelOpen) closeChecklistView();
      });
    }
  });

  // 4. Insert container right under .action-bar
  const actionBarEl = document.querySelector('.action-bar') || document.querySelector('.header') || document.body.firstElementChild;
  const wrapper = document.createElement('div');
  wrapper.id = 'officerChecklistWrapper';
  wrapper.style.display = 'none';

  if (actionBarEl && actionBarEl.parentNode) {
    actionBarEl.parentNode.insertBefore(wrapper, actionBarEl.nextSibling);
  } else {
    document.body.prepend(wrapper);
  }

  window.addEventListener('click', (e) => {
    const dd = document.getElementById('clDropdownMenu');
    if (dd && !wrapper.contains(e.target)) {
      dd.classList.remove('open');
    }
  });

  // 5. Auto-switch to Month Calendar tab if returning from Add to Calendar reload
  if (sessionStorage.getItem('openCalAfterReload') === '1') {
    sessionStorage.removeItem('openCalAfterReload');
    setTimeout(() => {
      const calBtn = document.getElementById('btnCal');
      if (calBtn) calBtn.click();
    }, 150);
  }

  // 6. Guarantee "+ Log to Schedule" works on both List & Month tabs
  const formCard = document.getElementById('scheduleFormCard');
  const logBtn = formCard ? formCard.querySelector('button') : null;
  if (logBtn && !logBtn.dataset.clHooked) {
    logBtn.dataset.clHooked = '1';
    logBtn.addEventListener('click', function () {
      setTimeout(() => {
        const textEl = document.getElementById('taskInput');
        const dateEl = document.getElementById('dateInput');
        if (!textEl || !dateEl) return;

        const text = textEl.value.trim();
        const timeStr = dateEl.value;
        if (!text && !timeStr) return;

        if (!text || !timeStr) {
          alert('Enter both a log title and a date/time.');
          return;
        }

        const cat = document.getElementById('catInput')?.value || 'cat-watch';
        const subTasks = document.getElementById('subTasksInput')?.value.trim() || '';
        const repeat = document.getElementById('repeatInput')?.value || 'none';

        const baseDate = new Date(timeStr);
        const seriesId = repeat === 'none' ? null : Date.now();
        const count = repeat === 'daily' ? 60 : repeat === 'weekly' ? 26 : repeat === 'monthly' ? 12 : 1;
        const pad = n => String(n).padStart(2, '0');

        const existing = JSON.parse(localStorage.getItem('seafarerTasks') || '[]');
        for (let i = 0; i < count; i++) {
          const d = new Date(baseDate.getTime());
          if (repeat === 'daily') d.setDate(baseDate.getDate() + i);
          if (repeat === 'weekly') d.setDate(baseDate.getDate() + i * 7);
          if (repeat === 'monthly') d.setMonth(baseDate.getMonth() + i);

          existing.push({
            id: Date.now() + i,
            seriesId,
            repeat,
            cat,
            text,
            comment: subTasks,
            time: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`,
            done: false,
            notified: false,
            overdueNotified: false
          });
        }

        existing.sort((a, b) => new Date(a.time) - new Date(b.time));
        localStorage.setItem('seafarerTasks', JSON.stringify(existing));

        textEl.value = '';
        if (document.getElementById('subTasksInput')) document.getElementById('subTasksInput').value = '';
        dateEl.value = '';
        if (document.getElementById('repeatInput')) document.getElementById('repeatInput').value = 'none';

        sessionStorage.setItem('openCalAfterReload', '1');
        window.location.reload();
      }, 60);
    });
  }
}





function toggleChecklistDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('clDropdownMenu');
  if (dd) dd.classList.toggle('open');
}

function selectChecklistCategory(key) {
  activeChecklistKey = key;
  isChecklistPanelOpen = true;
  isEditingChecklist = false;
  isAddingNewChecklist = false;
  showCalOptionBox = false;
  renderChecklistBar(false);
}

function openAddChecklistForm() {
  isChecklistPanelOpen = true;
  isAddingNewChecklist = true;
  isEditingChecklist = false;
  showCalOptionBox = false;
  renderChecklistBar(false);
}

function toggleTaskDone(index) {
  const item = checklistStore[activeChecklistKey];
  if (!item || !item.tasks[index]) return;
  item.tasks[index].done = !item.tasks[index].done;
  saveChecklistStore();
  renderChecklistBar(false);
}

function resetChecklistChecks() {
  const item = checklistStore[activeChecklistKey];
  if (!item) return;
  item.tasks.forEach(t => { t.done = false; });
  saveChecklistStore();
  renderChecklistBar(false);
}

function toggleEditChecklistMode() {
  isEditingChecklist = !isEditingChecklist;
  showCalOptionBox = false;
  renderChecklistBar(false);
}

function addTaskInEditor() {
  const input = document.getElementById('clNewSingleTaskInput');
  if (!input) return;
  const val = input.value.trim();
  if (!val) return alert('Type a task first before adding.');
  const item = checklistStore[activeChecklistKey];
  const nextNum = item.tasks.length + 1;
  const formatted = /^\d+\./.test(val) ? val : `${nextNum}. ${val.toUpperCase()}`;
  item.tasks.push({ text: formatted, done: false });
  saveChecklistStore();
  renderChecklistBar(false);
}

function removeTaskInEditor(idx) {
  const item = checklistStore[activeChecklistKey];
  if (!item) return;
  item.tasks.splice(idx, 1);
  saveChecklistStore();
  renderChecklistBar(false);
}

function saveEditedChecklist() {
  const item = checklistStore[activeChecklistKey];
  if (!item) return;
  const editInputs = document.querySelectorAll('.cl-edit-task-field');
  const updated = [];
  editInputs.forEach((inp, i) => {
    const val = inp.value.trim();
    if (val) {
      updated.push({
        text: val,
        done: item.tasks[i] ? item.tasks[i].done : false
      });
    }
  });
  item.tasks = updated;
  saveChecklistStore();
  isEditingChecklist = false;
  renderChecklistBar(false);
}

function submitNewChecklist() {
  const titleInput = document.getElementById('clNewTitleInput');
  const tasksInput = document.getElementById('clNewTasksInput');
  const rawTitle = (titleInput.value || '').trim().toUpperCase();
  const rawLines = (tasksInput.value || '').split('\n').map(l => l.trim()).filter(Boolean);

  if (!rawTitle) return alert('Please enter a Title of Tasks.');
  if (rawLines.length === 0) return alert('Please enter at least one task.');

  const slug = 'custom_' + Date.now();
  checklistStore[slug] = {
    id: slug,
    menuLabel: rawTitle,
    headerTitle: rawTitle,
    calModes: ['today', 'month'],
    tasks: rawLines.map((line, idx) => ({
      text: /^\d+\./.test(line) ? line.toUpperCase() : `${idx + 1}. ${line.toUpperCase()}`,
      done: false
    }))
  };

  saveChecklistStore();
  activeChecklistKey = slug;
  isAddingNewChecklist = false;
  isChecklistPanelOpen = true;
  renderChecklistBar(false);
}

function toggleCalOptionBox() {
  showCalOptionBox = !showCalOptionBox;
  isEditingChecklist = false;
  renderChecklistBar(false);
}

function pushChecklistToCalendar(scope, customDateStr = '') {
  const item = checklistStore[activeChecklistKey];
  if (!item) return;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let targetDates = [];
  if (scope === 'specific') {
    const picked = customDateStr || (document.getElementById('clSpecificDateInput')?.value || '');
    if (!picked) return alert('Please pick a specific date first.');
    const [py, pm, pd] = picked.split('-').map(Number);
    targetDates.push(new Date(py, pm - 1, pd));
  } else if (scope === 'today') {
    targetDates.push(new Date(year, month, todayDate));
  } else if (scope === 'month') {
    for (let d = todayDate; d <= daysInMonth; d++) {
      targetDates.push(new Date(year, month, d));
    }
  } else if (scope === 'weekly_month') {
    for (let d = todayDate; d <= daysInMonth; d += 7) {
      targetDates.push(new Date(year, month, d));
    }
  }

  const subTasksText = item.tasks.map(t => `${t.done ? '✓' : '•'} ${t.text}`).join('\n');
  const pad = n => String(n).padStart(2, '0');
  const seriesId = targetDates.length > 1 ? Date.now() : null;
  const repeatLabel = scope === 'month' ? 'daily' : scope === 'weekly_month' ? 'weekly' : 'none';

  const newEntries = targetDates.map((dt, idx) => ({
    id: Date.now() + idx + Math.floor(Math.random() * 1000),
    seriesId: seriesId,
    repeat: repeatLabel,
    cat: 'cat-checklist',
    text: item.headerTitle,
    comment: subTasksText,
    time: `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}T08:00`,
    done: false,
    notified: false,
    overdueNotified: false
  }));

  const existingTasks = JSON.parse(localStorage.getItem('seafarerTasks') || '[]');
  existingTasks.push(...newEntries);
  existingTasks.sort((a, b) => new Date(a.time) - new Date(b.time));
  localStorage.setItem('seafarerTasks', JSON.stringify(existingTasks));

  if (typeof tasks !== 'undefined' && Array.isArray(tasks)) {
    tasks.length = 0;
    tasks.push(...existingTasks);
    if (typeof saveTasks === 'function') saveTasks();
  }

  closeChecklistView();
  alert(`Added "${item.headerTitle}" to Calendar (${targetDates.length} day${targetDates.length > 1 ? 's' : ''}) under ☑️ Checklist.`);

  sessionStorage.setItem('openCalAfterReload', '1');
  window.location.reload();
}



function renderChecklistBar(keepDropdownOpen = false) {
  const wrapper = document.getElementById('officerChecklistWrapper');
  if (!wrapper) return;

  if (!isChecklistPanelOpen) {
    wrapper.style.display = 'none';
    wrapper.innerHTML = '';
    return;
  }
  wrapper.style.display = 'block';

  const current = checklistStore[activeChecklistKey] || checklistStore.daily;
  const keys = Object.keys(checklistStore);

  let dropdownItemsHtml = keys.map(k => {
    const cl = checklistStore[k];
    const activeCls = (k === activeChecklistKey && !isAddingNewChecklist) ? 'active' : '';
    return `<div class="cl-dropdown-item ${activeCls}" onclick="selectChecklistCategory('${k}')">
      <span>${cl.menuLabel}</span>
      <span>›</span>
    </div>`;
  }).join('');

  dropdownItemsHtml += `<div class="cl-dropdown-item cl-dropdown-add" onclick="openAddChecklistForm()">
    <span>+ ADD CHECKLIST</span>
  </div>`;

  let panelHtml = '';
  if (isAddingNewChecklist) {
    panelHtml = `
      <div class="cl-panel">
        <div class="cl-panel-header">
          <h3 class="cl-panel-title">ADD NEW CHECKLIST</h3>
        </div>
        <label style="font-size:12px; color:#94a3b8; display:block; margin-bottom:4px;">TITLE OF TASKS</label>
        <input id="clNewTitleInput" class="cl-input" type="text" placeholder="e.g., BUNKERING CHECKLIST" />
        <label style="font-size:12px; color:#94a3b8; display:block; margin-bottom:4px;">TASKS TO DO (One task per line)</label>
        <textarea id="clNewTasksInput" class="cl-textarea" rows="5" placeholder="1. SOPEP GEAR READY&#10;2. SCUPPERS PLUGGED&#10;3. BRAVO FLAG HOISTED"></textarea>
        <div class="cl-actions-row">
          <button type="button" class="cl-btn cl-btn-cal" onclick="submitNewChecklist()">✔ SUBMIT</button>
          <button type="button" class="cl-btn cl-btn-reset" onclick="isAddingNewChecklist=false; renderChecklistBar(false)">Cancel</button>
        </div>
      </div>
    `;
  } else {
    const doneCount = current.tasks.filter(t => t.done).length;
    const tasksListHtml = current.tasks.map((t, idx) => `
      <li class="cl-task-item ${t.done ? 'done' : ''}" onclick="toggleTaskDone(${idx})">
        <span class="cl-bullet">${t.done ? '✓' : ''}</span>
        <span class="cl-task-text">${t.text}</span>
      </li>
    `).join('');

    let calOptionsHtml = '';
    if (showCalOptionBox) {
      const pad = n => String(n).padStart(2, '0');
      const now = new Date();
      const defaultIsoDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

      const secondBtn = current.calModes.includes('weekly_month')
        ? `<button type="button" class="cl-btn cl-btn-cal cl-btn-full" onclick="pushChecklistToCalendar('weekly_month')">📅 Every Week in Whole Month</button>`
        : current.calModes.includes('month')
        ? `<button type="button" class="cl-btn cl-btn-cal cl-btn-full" onclick="pushChecklistToCalendar('month')">📅 For the Whole Month</button>`
        : '';

      calOptionsHtml = `
        <div class="cl-subbox">
          <div style="font-size:12px; font-weight:700; color:#38bdf8; margin-bottom:8px;">SELECT CALENDAR SCHEDULE:</div>
          <div class="cl-actions">
            <button type="button" class="cl-btn cl-btn-edit cl-btn-full" onclick="pushChecklistToCalendar('today')">📆 Today Only</button>
            ${secondBtn}
            <div style="border-top:1px solid #334155; margin:6px 0; padding-top:8px;">
              <label style="font-size:11.5px; color:#94a3b8; display:block; margin-bottom:4px;">OR PICK A SPECIFIC DATE:</label>
              <div class="cl-edit-row">
                <input type="date" id="clSpecificDateInput" class="cl-input" value="${defaultIsoDate}" />
                <button type="button" class="cl-btn cl-btn-cal" onclick="pushChecklistToCalendar('specific')">+ Add Date</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }


    let editBoxHtml = '';
    if (isEditingChecklist) {
      const editRowsHtml = current.tasks.map((t, idx) => `
        <div class="cl-edit-row">
          <input type="text" class="cl-input cl-edit-task-field" value="${t.text.replace(/"/g, '&quot;')}" />
          <button type="button" class="cl-btn cl-btn-del" onclick="removeTaskInEditor(${idx})" title="Delete Task">🗑️</button>
        </div>
      `).join('');

      editBoxHtml = `
        <div class="cl-subbox">
          <div style="font-size:12px; font-weight:700; color:#38bdf8; margin-bottom:8px;">EDIT EXISTING TASKS:</div>
          ${editRowsHtml}
          <div style="font-size:12px; font-weight:700; color:#38bdf8; margin:10px 0 6px 0;">ADD NEW TASK:</div>
          <div class="cl-edit-row">
            <input type="text" id="clNewSingleTaskInput" class="cl-input" placeholder="Type new task name..." />
            <button type="button" class="cl-btn cl-btn-cal" onclick="addTaskInEditor()">+ Add</button>
          </div>
          <div class="cl-actions-row" style="margin-top:10px;">
            <button type="button" class="cl-btn cl-btn-cal" onclick="saveEditedChecklist()">💾 Save Changes</button>
            <button type="button" class="cl-btn cl-btn-reset" onclick="isEditingChecklist=false; renderChecklistBar(false)">Cancel</button>
          </div>
        </div>
      `;
    }

    panelHtml = `
      <div class="cl-panel">
        <div class="cl-panel-header">
          <h3 class="cl-panel-title">${current.headerTitle} <span style="font-size:12px; color:#94a3b8;">(${doneCount}/${current.tasks.length})</span></h3>
        </div>
        <ul class="cl-task-list">${tasksListHtml}</ul>
        <div class="cl-actions">
          <button type="button" class="cl-btn cl-btn-edit cl-btn-full" onclick="toggleEditChecklistMode()">✏️ CREATE / EDIT TASKS</button>
          <button type="button" class="cl-btn cl-btn-cal cl-btn-full" onclick="toggleCalOptionBox()">📅 ADD TO CALENDAR</button>
          <button type="button" class="cl-btn cl-btn-reset cl-btn-full" onclick="resetChecklistChecks()">↺ Reset Checks</button>
        </div>
        ${editBoxHtml}
        ${calOptionsHtml}
      </div>
    `;
  }

  wrapper.innerHTML = `
    <div class="cl-top-row">
      <button type="button" class="cl-main-btn" onclick="toggleChecklistDropdown(event)">
        ☑️ ${current.menuLabel} ▾
      </button>
      <button type="button" class="cl-close-btn" onclick="closeChecklistView()">✕ Close Checklist</button>
    </div>
    <div id="clDropdownMenu" class="cl-dropdown-menu ${keepDropdownOpen ? 'open' : ''}">
      ${dropdownItemsHtml}
    </div>
    ${panelHtml}
  `;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initChecklistUI);
} else {
  initChecklistUI();
}
