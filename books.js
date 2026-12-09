// ============================================================================
// OFFICER GUIDE — REFERENCE BOOKS WITH IN-APP TEXT SEARCH & FULLSCREEN (books.js)
// ============================================================================

const DEFAULT_REFERENCE_BOOKS = [
  { title: "1. STCW 2010 - Regulations", badge: "STCW", color: "linear-gradient(145deg, #0284c7, #0369a1)", size: "155 KB", file: "Reference books/1. STCW 2010 - Regulations.pdf" },
  { title: "2. SOLAS 2009", badge: "SOLAS", color: "linear-gradient(145deg, #1d4ed8, #1e3a8a)", size: "2.9 MB", file: "Reference books/2. solas 2009.pdf" },
  { title: "3. ISM-Code-2018", badge: "ISM CODE", color: "linear-gradient(145deg, #0e7490, #155e75)", size: "4.6 MB", file: "Reference books/3. ISM-Code-2018.pdf" },
  { title: "4. MARPOL", badge: "MARPOL", color: "linear-gradient(145deg, #047857, #065f46)", size: "2.9 MB", file: "Reference books/4. MARPOL.pdf" },
  { title: "5. Load Line Convention", badge: "LOAD LINE", color: "linear-gradient(145deg, #4338ca, #312e81)", size: "1.5 MB", file: "Reference books/5 Load Lone Convention.pdf" },
  { title: "6. IMSBC-Code", badge: "IMSBC", color: "linear-gradient(145deg, #b45309, #78350f)", size: "4.5 MB", file: "Reference books/6. IMSBC-Code.pdf" },
  { title: "7. LSA-Code-2017", badge: "LSA CODE", color: "linear-gradient(145deg, #c2410c, #7c2d12)", size: "8.5 MB", file: "Reference books/7. LSA-Code-2017.pdf" },
  { title: "8.1 IAMSAR Manual Volume 1", badge: "IAMSAR I", color: "linear-gradient(145deg, #b91c1c, #7f1d1d)", size: "7.3 MB", file: "Reference books/8.1 IAMSAR Manual Volume 1, Organisation.pdf" },
  { title: "8.2 IAMSAR Manual Volume 2", badge: "IAMSAR II", color: "linear-gradient(145deg, #991b1b, #450a0a)", size: "23.8 MB", file: "Reference books/8.2 IAMSAR Manual Volume 2, Mission Co-o.pdf" },
  { title: "COLREG-Consolidated-2018", badge: "COLREG", color: "linear-gradient(145deg, #6d28d9, #4c1d95)", size: "830 KB", file: "Reference books/COLREG-Consolidated-2018.pdf" }
];

let isBooksPanelOpen = false;
let activeBookIndex = null;
let isBookFullscreen = false;
let hiddenBookSiblingsCache = [];
let pdfJsLoadedPromise = null;
let cachedPdfPagesText = {}; // { bookIndex: [ { pageNum, text } ] }
let searchMatches = [];
let activeMatchIndex = -1;

// Load PDF.js (checks local pdf.min.js first for offline sea use, falls back to CDN)
function ensurePdfJsLoaded() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsLoadedPromise) return pdfJsLoadedPromise;

  pdfJsLoadedPromise = new Promise((resolve, reject) => {
    const loadScript = (src, workerSrc, onFail) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
          resolve(window.pdfjsLib);
        } else if (onFail) onFail();
      };
      s.onerror = () => { if (onFail) onFail(); else reject(new Error('PDF.js unavailable offline')); };
      document.head.appendChild(s);
    };

    // Try local file first, then CDN
    loadScript(
      'pdf.min.js',
      'pdf.worker.min.js',
      () => loadScript(
        'https://cloudflare.com',
        'https://cloudflare.com',
        () => reject(new Error('Could not load PDF search engine. Connect online once or add pdf.min.js.'))
      )
    );
  });
  return pdfJsLoadedPromise;
}

function injectBooksStyles() {
  if (document.getElementById('booksModuleStyles')) return;
  const style = document.createElement('style');
  style.id = 'booksModuleStyles';
  style.textContent = `
    #officerBooksWrapper {
      background: #0f172a;
      padding: 10px 12px 18px 12px;
      position: relative;
      z-index: 900;
    }
    #officerBooksWrapper button {
      width: auto !important;
      margin: 0 !important;
    }
    .bk-cover-wrap {
      width: 74px;
      height: 98px;
      border-radius: 4px 8px 8px 4px;
      overflow: hidden;
      background: linear-gradient(145deg, #0284c7, #1e3a8a);
      border: 1px solid #38bdf8;
      box-shadow: -3px 3px 8px rgba(0, 0, 0, 0.5), inset 4px 0 0 rgba(255, 255, 255, 0.2);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 8px 4px;
      box-sizing: border-box;
      position: relative;
      flex-shrink: 0;
    }
    .bk-cover-wrap img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .bk-cover-fallback {
      font-size: 11px;
      font-weight: 900;
      color: #ffffff;
      text-align: center;
      line-height: 1.15;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    }
    .bk-cover-seal {
      font-size: 7.5px;
      font-weight: 800;
      color: #bae6fd;
      background: rgba(15, 23, 42, 0.5);
      padding: 2px 6px;
      border-radius: 3px;
      letter-spacing: 0.5px;
    }
    .bk-cover-fallback {
      font-size: 11px;
      font-weight: 800;
      color: #38bdf8;
      text-align: center;
      padding: 4px;
    }
    .bk-top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }
    .bk-header-badge {
      background: linear-gradient(135deg, #0284c7, #0369a1);
      color: #fff;
      border: 1px solid #38bdf8;
      padding: 8px 14px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 13.5px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .bk-btn {
      width: auto !important;
      margin: 0 !important;
      border-radius: 8px !important;
      padding: 7px 12px !important;
      font-size: 12.5px !important;
      font-weight: 700 !important;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .bk-close-btn { background: #334155 !important; color: #f1f5f9 !important; border: 1px solid #475569 !important; }
    .bk-back-btn  { background: #0d9488 !important; color: #fff !important; border: 1px solid #14b8a6 !important; }
    .bk-fs-btn    { background: #7c3aed !important; color: #fff !important; border: 1px solid #8b5cf6 !important; }
    .bk-ext-btn   { background: #2563eb !important; color: #fff !important; border: 1px solid #3b82f6 !important; }
    .bk-find-btn  { background: #f59e0b !important; color: #0f172a !important; border: 1px solid #fbbf24 !important; }

    .bk-panel {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 14px;
      color: #f8fafc;
    }
    .bk-search {
      width: 100%;
      box-sizing: border-box;
      background: #0f172a;
      color: #fff;
      border: 1px solid #475569;
      border-radius: 8px;
      padding: 10px 12px;
      font-size: 13.5px;
      margin-bottom: 12px;
    }
    .bk-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .bk-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 6px;
      padding: 14px 8px;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.15s ease;
    }
    .bk-item:hover {
      border-color: #38bdf8;
      transform: translateY(-2px);
    }
    .bk-cover {
      width: 68px;
      height: 88px;
      border-radius: 4px 8px 8px 4px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 7px 6px;
      box-sizing: border-box;
      position: relative;
      box-shadow: -3px 3px 8px rgba(0, 0, 0, 0.45), inset 4px 0 0 rgba(255, 255, 255, 0.22);
      border: 1px solid rgba(255, 255, 255, 0.25);
      margin-bottom: 2px;
    }
    .bk-cover-top {
      font-size: 7.5px;
      font-weight: 800;
      letter-spacing: 0.8px;
      color: rgba(255, 255, 255, 0.9);
      text-transform: uppercase;
    }
    .bk-cover-code {
      font-size: 13px;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: 0.4px;
      text-align: center;
      line-height: 1.05;
      text-shadow: 0 1px 2px rgba(0,0,0,0.4);
    }
    .bk-cover-imo {
      display: flex;
      align-items: center;
      gap: 3px;
      background: rgba(15, 23, 42, 0.45);
      padding: 2px 5px;
      border-radius: 3px;
      font-size: 7px;
      font-weight: 800;
      color: #e0f2fe;
      letter-spacing: 0.5px;
    }
    .bk-title {
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
      line-height: 1.3;
      word-break: break-word;
    }
    .bk-meta {
      font-size: 10.5px;
      color: #94a3b8;
    }
    .bk-reader-box {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 10px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
    .bk-reader-box.fullscreen-mode {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 99999;
      border-radius: 0;
      border: none;
    }
    .bk-reader-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      background: #1e293b;
      border-bottom: 1px solid #334155;
      gap: 8px;
      flex-wrap: wrap;
      flex-shrink: 0;
    }
    .bk-reader-title {
      font-size: 13px;
      font-weight: 700;
      color: #38bdf8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .bk-find-bar {
      display: none;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      background: #0f172a;
      border-bottom: 1px solid #334155;
      flex-wrap: wrap;
      flex-shrink: 0;
    }
    .bk-find-bar.open { display: flex; }
    .bk-find-input {
      flex: 1;
      min-width: 150px;
      background: #1e293b !important;
      color: #fff !important;
      border: 1px solid #475569 !important;
      border-radius: 6px !important;
      padding: 6px 10px !important;
      font-size: 13px !important;
      margin: 0 !important;
    }
    .bk-find-status {
      font-size: 12px;
      color: #fbbf24;
      font-weight: 700;
    }
    .bk-snippet-box {
      display: none;
      padding: 8px 12px;
      background: #172554;
      border-bottom: 1px solid #1d4ed8;
      color: #e2e8f0;
      font-size: 12.5px;
      line-height: 1.4;
      flex-shrink: 0;
    }
    .bk-snippet-box mark {
      background: #facc15;
      color: #0f172a;
      padding: 0 3px;
      border-radius: 3px;
      font-weight: 700;
    }
    .bk-pdf-frame {
      width: 100%;
      height: 75vh;
      border: none;
      display: block;
      background: #1e293b;
      flex: 1;
    }
    .bk-reader-box.fullscreen-mode .bk-pdf-frame {
      height: 100%;
    }
    .bk-fallback-note {
      padding: 10px 12px;
      background: #1e293b;
      border-top: 1px solid #334155;
      font-size: 12px;
      color: #cbd5e1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }
    .bk-reader-box.fullscreen-mode .bk-fallback-note { display: none; }
  `;
  document.head.appendChild(style);
}

function setBooksOtherSectionsHidden(hide) {
  const wrapper = document.getElementById('officerBooksWrapper');
  if (!wrapper || !wrapper.parentNode) return;

  if (hide) {
    hiddenBookSiblingsCache = [];
    let sibling = wrapper.nextElementSibling;
    while (sibling) {
      if (sibling.tagName !== 'SCRIPT' && sibling.tagName !== 'STYLE') {
        hiddenBookSiblingsCache.push({ el: sibling, prevDisplay: sibling.style.display });
        sibling.style.display = 'none';
      }
      sibling = sibling.nextElementSibling;
    }
  } else {
    hiddenBookSiblingsCache.forEach(item => {
      item.el.style.display = item.prevDisplay || '';
    });
    hiddenBookSiblingsCache = [];
  }
}

function closeBooksView() {
  isBooksPanelOpen = false;
  activeBookIndex = null;
  isBookFullscreen = false;
  document.body.style.overflow = '';
  setBooksOtherSectionsHidden(false);
  renderBooksPanel();
}

function openBookInApp(index) {
  activeBookIndex = index;
  isBookFullscreen = false;
  searchMatches = [];
  activeMatchIndex = -1;
  renderBooksPanel();
}

function backToBooksList() {
  activeBookIndex = null;
  isBookFullscreen = false;
  document.body.style.overflow = '';
  renderBooksPanel();
}

function toggleBookFullscreen() {
  isBookFullscreen = !isBookFullscreen;
  const readerBox = document.getElementById('bkReaderBox');
  const fsToggleBtns = document.querySelectorAll('.bk-fs-toggle-label');

  if (readerBox) readerBox.classList.toggle('fullscreen-mode', isBookFullscreen);
  document.body.style.overflow = isBookFullscreen ? 'hidden' : '';
fsToggleBtns.forEach(btn => {
    btn.textContent = isBookFullscreen ? '🗗 Exit Full Screen' : '⛶ Full Screen';
  });
}

function toggleFindBar() {
  const bar = document.getElementById('bkFindBar');
  const snippet = document.getElementById('bkSnippetBox');
  if (!bar) return;
  const isOpen = bar.classList.toggle('open');
  if (isOpen) {
    const inp = document.getElementById('bkFindInput');
    if (inp) inp.focus();
  } else if (snippet) {
    snippet.style.display = 'none';
  }
}

async function runBookTextSearch() {
  if (activeBookIndex === null) return;
  const inp = document.getElementById('bkFindInput');
  const statusEl = document.getElementById('bkFindStatus');
  const snippetEl = document.getElementById('bkSnippetBox');
  const query = (inp ? inp.value : '').trim();

  if (!query) {
    if (statusEl) statusEl.textContent = 'Type a word';
    if (snippetEl) snippetEl.style.display = 'none';
    return;
  }

  const book = DEFAULT_REFERENCE_BOOKS[activeBookIndex];
  if (statusEl) statusEl.textContent = 'Searching...';

  try {
    // Extract & cache all pages text once per book
    if (!cachedPdfPagesText[activeBookIndex]) {
      const pdfjsLib = await ensurePdfJsLoaded();
      const pdf = await pdfjsLib.getDocument({
        url: encodeURI(book.file),
        disableWorker: true
      }).promise;
      const pages = [];
      for (let p = 1; p <= pdf.numPages; p++) {
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        const text = content.items.map(i => i.str).join(' ');
        pages.push({ pageNum: p, text });
      }
      cachedPdfPagesText[activeBookIndex] = pages;
    }

    const qLower = query.toLowerCase();
    searchMatches = [];
    for (const p of cachedPdfPagesText[activeBookIndex]) {
      const idx = p.text.toLowerCase().indexOf(qLower);
      if (idx !== -1) {
        const start = Math.max(0, idx - 60);
        const end = Math.min(p.text.length, idx + query.length + 80);
        searchMatches.push({
          pageNum: p.pageNum,
          snippet: p.text.slice(start, end),
          query
        });
      }
    }

    if (searchMatches.length === 0) {
      activeMatchIndex = -1;
      if (statusEl) statusEl.textContent = '0 matches';
      if (snippetEl) snippetEl.style.display = 'none';
      return;
    }

    activeMatchIndex = 0;
    showSearchMatch(0);
  } catch (err) {
    if (statusEl) statusEl.textContent = 'Offline / Error';
    alert(err.message);
  }
}

function stepSearchMatch(delta) {
  if (!searchMatches.length) return;
  activeMatchIndex = (activeMatchIndex + delta + searchMatches.length) % searchMatches.length;
  showSearchMatch(activeMatchIndex);
}

function showSearchMatch(idx) {
  const match = searchMatches[idx];
  const statusEl = document.getElementById('bkFindStatus');
  const snippetEl = document.getElementById('bkSnippetBox');
  const frame = document.getElementById('bkPdfFrame');
  const book = DEFAULT_REFERENCE_BOOKS[activeBookIndex];

  if (statusEl) {
    statusEl.textContent = `Match ${idx + 1}/${searchMatches.length} (Page ${match.pageNum})`;
  }

  if (snippetEl) {
    const escaped = match.query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const highlighted = match.snippet.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
    snippetEl.innerHTML = `<strong>Page ${match.pageNum}:</strong> ...${highlighted}...`;
    snippetEl.style.display = 'block';
  }

  // Jump the PDF viewer directly to the matched page
  if (frame && book) {
    frame.src = `${encodeURI(book.file)}#page=${match.pageNum}`;
  }
}

function initBooksUI() {
  injectBooksStyles();

  const toolsDropdown = document.getElementById('toolsMenuDropdown');
  if (toolsDropdown && !document.getElementById('btnBooksMenu')) {
    const menuBtn = document.createElement('button');
    menuBtn.id = 'btnBooksMenu';
    menuBtn.type = 'button';
    menuBtn.innerHTML = '📚 Books';
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      toolsDropdown.classList.remove('show');
      if (typeof closeChecklistView === 'function' && typeof isChecklistPanelOpen !== 'undefined' && isChecklistPanelOpen) {
        closeChecklistView();
      }
      isBooksPanelOpen = true;
      activeBookIndex = null;
      isBookFullscreen = false;
      setBooksOtherSectionsHidden(true);
      renderBooksPanel();
    });
    toolsDropdown.appendChild(menuBtn);
  }

  ['btnList', 'btnCal', 'btnNotes', 'btnChecklistMenu'].forEach(btnId => {
    const navBtn = document.getElementById(btnId);
    if (navBtn) {
      navBtn.addEventListener('click', () => {
        if (isBooksPanelOpen) closeBooksView();
      });
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isBookFullscreen) {
      toggleBookFullscreen();
    }
  });

  const actionBarEl = document.querySelector('.action-bar') || document.querySelector('.header') || document.body.firstElementChild;
  const wrapper = document.createElement('div');
  wrapper.id = 'officerBooksWrapper';
  wrapper.style.display = 'none';

  if (actionBarEl && actionBarEl.parentNode) {
    actionBarEl.parentNode.insertBefore(wrapper, actionBarEl.nextSibling);
  } else {
    document.body.prepend(wrapper);
  }
}

const renderedCoverCache = {}; // { bookIndex: dataUrl }

function renderBooksList(filterText = '') {
  const listEl = document.getElementById('bkBooksList');
  if (!listEl) return;

  const q = filterText.toLowerCase().trim();
  const filtered = DEFAULT_REFERENCE_BOOKS
    .map((book, idx) => ({ ...book, originalIndex: idx }))
    .filter(b => b.title.toLowerCase().includes(q));

  if (filtered.length === 0) {
    listEl.innerHTML = `<div style="text-align:center; color:#94a3b8; padding:16px; font-size:13px;">No matching reference books found.</div>`;
    return;
  }

  listEl.innerHTML = `<div class="bk-grid">` + filtered.map(book => {
    const cachedImg = renderedCoverCache[book.originalIndex];
    const customCoverPath = book.cover ? encodeURI(book.cover) : '';
    const shortBadge = book.title.replace(/^[\d.]+\s*/, '').split(/[\s-]+/)[0].toUpperCase();
    return `
      <div class="bk-item" onclick="openBookInApp(${book.originalIndex})" title="Open ${book.title}">
        <div class="bk-cover-wrap" id="bkCover_${book.originalIndex}">
          ${
            cachedImg
              ? `<img src="${cachedImg}" alt="${book.title}" />`
              : customCoverPath
                ? `<img src="${customCoverPath}" alt="${book.title}" onerror="this.remove()" />`
                : `<span style="font-size:7px; color:#e0f2fe; font-weight:800; letter-spacing:0.6px;">CONVENTION</span>
                   <span class="bk-cover-fallback">${shortBadge}</span>
                   <span class="bk-cover-seal">⚓ IMO</span>`
          }
        </div>
        <div class="bk-title">${book.title}</div>
        <div class="bk-meta">${book.size}</div>
      </div>
    `;
  }).join('') + `</div>`;

  // Automatically render Page 1 of each PDF as the cover icon if not yet cached
  renderPdfCoverThumbnails(filtered);
}

async function renderPdfCoverThumbnails(booksToRender) {
  try {
    const pdfjsLib = await ensurePdfJsLoaded();
    for (const book of booksToRender) {
      if (renderedCoverCache[book.originalIndex] || book.cover) continue;
      const wrap = document.getElementById(`bkCover_${book.originalIndex}`);
      if (!wrap) continue;

      const pdf = await pdfjsLib.getDocument({
        url: encodeURI(book.file),
        disableWorker: true
      }).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 0.35 });

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;

      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      renderedCoverCache[book.originalIndex] = dataUrl;
      wrap.innerHTML = `<img src="${dataUrl}" alt="${book.title}" />`;
    }
  } catch (e) {
    // Keeps clean fallback badge if opened via local file://
  }
}

function renderBooksPanel() {
  const wrapper = document.getElementById('officerBooksWrapper');
  if (!wrapper) return;

  if (!isBooksPanelOpen) {
    wrapper.style.display = 'none';
    wrapper.innerHTML = '';
    return;
  }

  wrapper.style.display = 'block';

  // IN-APP PDF READER VIEW
  if (activeBookIndex !== null && DEFAULT_REFERENCE_BOOKS[activeBookIndex]) {
    const book = DEFAULT_REFERENCE_BOOKS[activeBookIndex];
    const encodedUrl = encodeURI(book.file);

    wrapper.innerHTML = `
      <div class="bk-top-row">
        <button type="button" class="bk-btn bk-back-btn" onclick="backToBooksList()">← Back to Books</button>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <a class="bk-btn bk-ext-btn" href="${encodedUrl}" target="_blank" rel="noopener">↗ External</a>
          <button type="button" class="bk-btn bk-close-btn" onclick="closeBooksView()">✕ Close</button>
        </div>
      </div>
      <div id="bkReaderBox" class="bk-reader-box">
        <div class="bk-reader-bar">
          <span class="bk-reader-title">📖 ${book.title}</span>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button type="button" class="bk-btn bk-find-btn" onclick="toggleFindBar()">🔍 Find</button>
            <button type="button" class="bk-btn bk-fs-btn bk-fs-toggle-label" onclick="toggleBookFullscreen()">⛶ Full Screen</button>
          </div>
        </div>
        <div id="bkFindBar" class="bk-find-bar">
          <input id="bkFindInput" class="bk-find-input" type="text" placeholder="Search keyword (e.g., GMDSS, lifeboat, watchkeeping)..." onkeydown="if(event.key==='Enter') runBookTextSearch()" />
          <button type="button" class="bk-btn bk-find-btn" onclick="runBookTextSearch()">Search</button>
          <button type="button" class="bk-btn bk-close-btn" onclick="stepSearchMatch(-1)" title="Previous Match">▲</button>
          <button type="button" class="bk-btn bk-close-btn" onclick="stepSearchMatch(1)" title="Next Match">▼</button>
          <span id="bkFindStatus" class="bk-find-status"></span>
        </div>
        <div id="bkSnippetBox" class="bk-snippet-box"></div>
        <iframe id="bkPdfFrame" class="bk-pdf-frame" src="${encodedUrl}" title="${book.title}"></iframe>
        <div class="bk-fallback-note">
          <span>On mobile browsers that block embedded PDFs, tap External.</span>
          <a class="bk-btn bk-ext-btn" href="${encodedUrl}" target="_blank" rel="noopener">Open PDF</a>
        </div>
      </div>
    `;
    return;
  }

  // BOOK LIBRARY LIST VIEW
  wrapper.innerHTML = `
    <div class="bk-top-row">
      <div class="bk-header-badge">📚 REFERENCE BOOKS (${DEFAULT_REFERENCE_BOOKS.length})</div>
      <button type="button" class="bk-btn bk-close-btn" onclick="closeBooksView()">✕ Close Books</button>
    </div>
    <div class="bk-panel">
      <input type="text" id="bkSearchInput" class="bk-search" placeholder="🔍 Search STCW, SOLAS, MARPOL, IAMSAR, COLREG..." oninput="renderBooksList(this.value)" />
      <div id="bkBooksList"></div>
    </div>
  `;

  renderBooksList();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(initBooksUI, 60));
} else {
  setTimeout(initBooksUI, 60);
}