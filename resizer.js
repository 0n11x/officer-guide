// ============================================================
// OFFICER GUIDE — EXTERNAL RESIZER MODULE (resizer.js)
// ============================================================

(function initResizerModule() {
  const container = document.getElementById('resizeSection');
  if (!container) return;

  container.innerHTML = `
    <!-- SUB-TABS BAR -->
    <div style="display:flex; gap:8px; margin-bottom:12px;">
      <button type="button" id="subTabImgBtn" onclick="switchResizerSubTab('img')"
        style="width:auto; background:#0d9488; color:#ffffff; border:none; border-radius:6px; padding:8px 14px; font-size:0.8rem; font-weight:700; letter-spacing:0.5px; margin:0; cursor:pointer;">
        IMG RESIZER
      </button>
      <button type="button" id="subTabDocsBtn" onclick="switchResizerSubTab('docs')"
        style="width:auto; background:#334155; color:#cbd5e1; border:1px solid #475569; border-radius:6px; padding:8px 14px; font-size:0.8rem; font-weight:700; letter-spacing:0.5px; margin:0; cursor:pointer;">
        PDF'S RESIZER
      </button>
    </div>

    <!-- ========================================== -->
    <!-- SUB-VIEW 1: IMG RESIZER                    -->
    <!-- ========================================== -->
    <div id="imgResizerView">
      <div class="card">
        <label>1. Select Photos / Documents (Add Multiple Batches)</label>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <button type="button" onclick="document.getElementById('imgInput').click()" style="flex:1; background:#334155; border:1px solid #475569; padding:10px 12px; font-size:0.85rem; margin:0;">➕ Add Photos</button>
          <button type="button" onclick="document.getElementById('folderInput').click()" style="flex:1; background:#334155; border:1px solid #475569; padding:10px 12px; font-size:0.85rem; margin:0;">📁 Add Folder</button>
          <input type="file" id="imgInput" accept="image/*" multiple onchange="addFilesToQueue(this.files)" style="display:none;">
          <input type="file" id="folderInput" webkitdirectory directory multiple accept="image/*" onchange="addFilesToQueue(this.files)" style="display:none;">
        </div>

        <div id="origInfo" style="font-size:0.85rem; color:#38bdf8; font-weight:600; margin-bottom:10px;"></div>

        <div class="row-2">
          <div>
            <label for="resPreset">2. Max Resolution</label>
            <select id="resPreset" onchange="toggleCustomRes()">
              <option value="1600">1600 px (HD / Docs)</option>
              <option value="1280" selected>1280 px (Standard)</option>
              <option value="800">800 px (VSAT / Email)</option>
              <option value="400">400 px (Thumbnail)</option>
              <option value="custom">Custom Width...</option>
            </select>
          </div>
          <div>
            <label for="imgQuality">3. Compression</label>
            <select id="imgQuality">
              <option value="0.9">High (90%)</option>
              <option value="0.75" selected>Balanced (75%)</option>
              <option value="0.5">Low / Fast Send (50%)</option>
            </select>
          </div>
        </div>

        <div id="customResBox" style="display:none; margin-bottom:10px;">
          <label for="customWidthInput">Custom Max Width (pixels)</label>
          <input type="number" id="customWidthInput" min="50" max="10000" placeholder="e.g., 1024">
        </div>

        <button type="button" id="resizeImgBtn" onclick="resizeBatchImages()">⚙️ Resize Selected Images</button>
      </div>

      <div class="card" id="resizeResultCard" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px; flex-wrap:wrap;">
          <label id="batchSummaryInfo" style="color:#4ade80; margin:0;"></label>
          <button type="button" onclick="resetBatchResizer()" style="width:auto; background:#475569; padding:6px 12px; font-size:0.8rem; margin:0;">↺ Reset</button>
        </div>
        <div id="batchResultsList"></div>
      </div>
    </div>

    <!-- ========================================== -->
    <!-- SUB-VIEW 2: DOCS RESIZER (PDF COMPRESSOR)  -->
    <!-- ========================================== -->
    <div id="docsResizerView" style="display:none;">
      <div class="card">
        <label>1. Select PDF Documents (Add Multiple Batches)</label>
        <div style="display:flex; gap:8px; margin-bottom:10px;">
          <button type="button" onclick="document.getElementById('docInput').click()" style="flex:1; background:#334155; border:1px solid #475569; padding:10px 12px; font-size:0.85rem; margin:0;">➕ Add PDFs</button>
          <button type="button" onclick="document.getElementById('docFolderInput').click()" style="flex:1; background:#334155; border:1px solid #475569; padding:10px 12px; font-size:0.85rem; margin:0;">📁 Add Folder</button>
          <input type="file" id="docInput" accept="application/pdf,.pdf" multiple onchange="addDocsToQueue(this.files)" style="display:none;">
          <input type="file" id="docFolderInput" webkitdirectory directory multiple accept="application/pdf,.pdf" onchange="addDocsToQueue(this.files)" style="display:none;">
        </div>

        <div id="docOrigInfo" style="font-size:0.85rem; color:#38bdf8; font-weight:600; margin-bottom:10px;"></div>

        <div class="row-2">
          <div>
            <label for="docDpiPreset">2. Page Resolution (DPI)</label>
            <select id="docDpiPreset">
              <option value="150">150 DPI (High / Print)</option>
              <option value="110" selected>110 DPI (Standard / Clear)</option>
              <option value="72">72 DPI (VSAT / Low Bandwidth)</option>
            </select>
          </div>
          <div>
            <label for="docQuality">3. Compression</label>
            <select id="docQuality">
              <option value="0.85">High (85%)</option>
              <option value="0.65" selected>Balanced (65%)</option>
              <option value="0.45">Max Shrink / Fast Send (45%)</option>
            </select>
          </div>
        </div>

        <button type="button" id="resizeDocsBtn" onclick="resizeBatchDocs()">⚙️ Resize Selected Documents</button>
      </div>

      <div class="card" id="docResultCard" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px; flex-wrap:wrap;">
          <label id="docBatchSummaryInfo" style="color:#4ade80; margin:0;"></label>
          <button type="button" onclick="resetDocsResizer()" style="width:auto; background:#475569; padding:6px 12px; font-size:0.8rem; margin:0;">↺ Reset</button>
        </div>
        <div id="docResultsList"></div>
      </div>
    </div>
  `;
})();

// ==========================================
// SUB-TAB SWITCHER (IMG RESIZER / DOCS RESIZER)
// ==========================================
function switchResizerSubTab(tab) {
  const isImg = tab === 'img';
  document.getElementById('imgResizerView').style.display = isImg ? 'block' : 'none';
  document.getElementById('docsResizerView').style.display = isImg ? 'none' : 'block';

  const imgBtn = document.getElementById('subTabImgBtn');
  const docsBtn = document.getElementById('subTabDocsBtn');

  if (isImg) {
    imgBtn.style.background = '#0d9488';
    imgBtn.style.color = '#ffffff';
    imgBtn.style.border = 'none';
    docsBtn.style.background = '#334155';
    docsBtn.style.color = '#cbd5e1';
    docsBtn.style.border = '1px solid #475569';
  } else {
    docsBtn.style.background = '#0d9488';
    docsBtn.style.color = '#ffffff';
    docsBtn.style.border = 'none';
    imgBtn.style.background = '#334155';
    imgBtn.style.color = '#cbd5e1';
    imgBtn.style.border = '1px solid #475569';
  }
}

function formatBytes(bytes) {
  const kb = bytes / 1024;
  return kb > 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${kb.toFixed(1)} KB`;
}

// ==========================================
// 1. OFFLINE BATCH IMAGE RESIZER
// ==========================================
let selectedSourceFiles = new Array();
let resizedBatchFiles = new Array();
let isResizingImages = false;

function toggleCustomRes() {
  const isCustom = document.getElementById('resPreset').value === 'custom';
  document.getElementById('customResBox').style.display = isCustom ? 'block' : 'none';
}

function addFilesToQueue(fileList) {
  const incoming = Array.from(fileList).filter(f => f.type.startsWith('image/'));
  if (!incoming.length) return;

  for (const file of incoming) {
    const exists = selectedSourceFiles.some(
      existing => existing.name === file.name && existing.size === file.size
    );
    if (!exists) selectedSourceFiles.push(file);
  }

  document.getElementById('imgInput').value = '';
  const folderInput = document.getElementById('folderInput');
  if (folderInput) folderInput.value = '';
  updateQueueSummary();
}

function updateQueueSummary() {
  const infoEl = document.getElementById('origInfo');
  if (!selectedSourceFiles.length) {
    infoEl.innerHTML = '';
    return;
  }
  const totalBytes = selectedSourceFiles.reduce((sum, f) => sum + f.size, 0);
  infoEl.innerHTML = `Queued: ${selectedSourceFiles.length} image(s) — Total: ${formatBytes(totalBytes)} <a href="javascript:void(0)" onclick="resetBatchResizer()" style="color:#f87171; margin-left:8px; text-decoration:underline;">Clear</a>`;
}

function resetBatchResizer() {
  if (isResizingImages) return;
  resizedBatchFiles.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); });
  selectedSourceFiles = new Array();
  resizedBatchFiles = new Array();

  document.getElementById('imgInput').value = '';
  const folderInput = document.getElementById('folderInput');
  if (folderInput) folderInput.value = '';

  document.getElementById('origInfo').textContent = '';
  document.getElementById('resPreset').value = '1280';
  document.getElementById('imgQuality').value = '0.75';
  document.getElementById('customWidthInput').value = '';
  document.getElementById('customResBox').style.display = 'none';

  document.getElementById('batchSummaryInfo').textContent = '';
  document.getElementById('batchResultsList').innerHTML = '';
  document.getElementById('resizeResultCard').style.display = 'none';
}

function processSingleImage(file, maxWidth, quality, index) {
  return new Promise(resolve => {
    const srcUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = function() {
      URL.revokeObjectURL(srcUrl);
      let width = img.width;
      let height = img.height;

      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(blob => {
        const prefix = String(index + 1).padStart(3, '0');
        resolve({
          blob,
          url: URL.createObjectURL(blob),
          name: `${prefix}_resized_${width}px_${file.name.replace(/\.[^/.]+$/, "")}.jpg`,
          width,
          height,
          origSize: file.size,
          newSize: blob.size
        });
      }, 'image/jpeg', quality);
    };

    img.onerror = function() {
      URL.revokeObjectURL(srcUrl);
      resolve(null);
    };

    img.src = srcUrl;
  });
}

async function resizeBatchImages() {
  if (isResizingImages) return;
  if (!selectedSourceFiles.length) return alert("Please select one or more images first.");

  const preset = document.getElementById('resPreset').value;
  const maxWidth = preset === 'custom'
    ? Number(document.getElementById('customWidthInput').value)
    : Number(preset);

  if (!Number.isFinite(maxWidth) || maxWidth < 50) {
    return alert("Enter a valid width (at least 50px).");
  }
  const quality = parseFloat(document.getElementById('imgQuality').value);

  isResizingImages = true;
  const btn = document.getElementById('resizeImgBtn');
  btn.disabled = true;

  try {
    const listEl = document.getElementById('batchResultsList');
    document.getElementById('resizeResultCard').style.display = 'block';

    resizedBatchFiles.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); });
    resizedBatchFiles = new Array();

    let totalOrig = 0;
    let totalNew = 0;

    for (let i = 0; i < selectedSourceFiles.length; i++) {
      listEl.innerHTML = `<p style="color:#94a3b8; font-size:0.85rem;">Processing image ${i + 1} of ${selectedSourceFiles.length}...</p>`;
      const res = await processSingleImage(selectedSourceFiles[i], maxWidth, quality, i);
      if (res) {
        resizedBatchFiles.push(res);
        totalOrig += res.origSize;
        totalNew += res.newSize;
      }
    }

    document.getElementById('batchSummaryInfo').textContent =
      `${resizedBatchFiles.length} Done: ${formatBytes(totalOrig)} ➔ ${formatBytes(totalNew)}`;

    listEl.innerHTML = resizedBatchFiles.map(item => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px; margin-bottom:8px;">
        <img src="${item.url}" loading="lazy" style="width:48px; height:48px; object-fit:cover; border-radius:6px;">
        <div style="flex:1; overflow:hidden;">
          <div style="font-size:0.82rem; font-weight:bold; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
          <div style="font-size:0.75rem; color:#94a3b8;">${item.width}×${item.height} • ${formatBytes(item.newSize)}</div>
        </div>
        <a href="${item.url}" download="${item.name}" style="background:#0284c7; color:#fff; padding:6px 10px; border-radius:6px; text-decoration:none; font-size:0.75rem; font-weight:bold; white-space:nowrap;">⬇️ Save</a>
      </div>
    `).join('');
  } finally {
    isResizingImages = false;
    btn.disabled = false;
  }
}

// ==========================================
// 2. OFFLINE BATCH DOCS RESIZER (PDFs)
// ==========================================
let selectedDocFiles = new Array();
let resizedDocFiles = new Array();
let isResizingDocs = false;

function addDocsToQueue(fileList) {
  const incoming = Array.from(fileList).filter(
    f => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
  );
  if (!incoming.length) return;

  for (const file of incoming) {
    const exists = selectedDocFiles.some(
      existing => existing.name === file.name && existing.size === file.size
    );
    if (!exists) selectedDocFiles.push(file);
  }

  document.getElementById('docInput').value = '';
  const docFolderInput = document.getElementById('docFolderInput');
  if (docFolderInput) docFolderInput.value = '';
  updateDocQueueSummary();
}

function updateDocQueueSummary() {
  const infoEl = document.getElementById('docOrigInfo');
  if (!selectedDocFiles.length) {
    infoEl.innerHTML = '';
    return;
  }
  const totalBytes = selectedDocFiles.reduce((sum, f) => sum + f.size, 0);
  infoEl.innerHTML = `Queued: ${selectedDocFiles.length} PDF(s) — Total: ${formatBytes(totalBytes)} <a href="javascript:void(0)" onclick="resetDocsResizer()" style="color:#f87171; margin-left:8px; text-decoration:underline;">Clear</a>`;
}

function resetDocsResizer() {
  if (isResizingDocs) return;
  resizedDocFiles.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); });
  selectedDocFiles = new Array();
  resizedDocFiles = new Array();

  document.getElementById('docInput').value = '';
  const docFolderInput = document.getElementById('docFolderInput');
  if (docFolderInput) docFolderInput.value = '';

  document.getElementById('docOrigInfo').textContent = '';
  document.getElementById('docDpiPreset').value = '110';
  document.getElementById('docQuality').value = '0.65';

  document.getElementById('docBatchSummaryInfo').textContent = '';
  document.getElementById('docResultsList').innerHTML = '';
  document.getElementById('docResultCard').style.display = 'none';
}

function buildPdfFromJpegs(pages) {
  const encoder = new TextEncoder();
  const chunks = new Array();
  let offset = 0;
  const offsets = new Array(1);

  function pushStr(str) {
    const bytes = encoder.encode(str);
    chunks.push(bytes);
    offset += bytes.length;
  }

  function pushBytes(bytes) {
    chunks.push(bytes);
    offset += bytes.length;
  }

  function startObj(objNum) {
    offsets[objNum] = offset;
    pushStr(`${objNum} 0 obj\n`);
  }

  pushStr("%PDF-1.4\n");

  startObj(1);
  pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  const pageObjNums = new Array();
  for (let i = 0; i < pages.length; i++) {
    pageObjNums.push(3 + i * 3);
  }
  startObj(2);
  pushStr(`<< /Type /Pages /Kids [${pageObjNums.map(n => `${n} 0 R`).join(" ")}] /Count ${pages.length} >>\nendobj\n`);

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const pageObj = 3 + i * 3;
    const contentObj = pageObj + 1;
    const imgObj = pageObj + 2;

    startObj(pageObj);
    pushStr(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${p.ptWidth.toFixed(2)} ${p.ptHeight.toFixed(2)}] ` +
      `/Resources << /XObject << /Im0 ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`
    );

    const streamCmd = `q ${p.ptWidth.toFixed(2)} 0 0 ${p.ptHeight.toFixed(2)} 0 0 cm /Im0 Do Q`;
    startObj(contentObj);
    pushStr(`<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}\nendstream\nendobj\n`);

    startObj(imgObj);
    pushStr(
      `<< /Type /XObject /Subtype /Image /Width ${p.widthPx} /Height ${p.heightPx} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpegBytes.length} >>\nstream\n`
    );
    pushBytes(p.jpegBytes);
    pushStr("\nendstream\nendobj\n");
  }

  const xrefOffset = offset;
  const totalObjs = offsets.length;
  pushStr(`xref\n0 ${totalObjs}\n`);
  pushStr("0000000000 65535 f \n");
  for (let i = 1; i < totalObjs; i++) {
    pushStr(`${String(offsets[i]).padStart(10, "0")} 00000 n \n`);
  }

  pushStr(`trailer\n<< /Size ${totalObjs} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
  return new Blob(chunks, { type: "application/pdf" });
}

async function processSingleDoc(file, targetDpi, quality, index, onProgress) {
  if (typeof pdfjsLib !== 'undefined' && pdfjsLib.GlobalWorkerOptions) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = './pdf.worker.min.js';
  }

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    disableWorker: true,
    useWorkerFetch: false,
    isEvalSupported: false
  });
  const srcPdf = await loadingTask.promise;

  const scale = targetDpi / 72;
  const totalPages = srcPdf.numPages;
  const renderedPages = new Array();

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    if (onProgress) onProgress(pageNum, totalPages);

    const page = await srcPdf.getPage(pageNum);
    const origViewport = page.getViewport({ scale: 1.0 });
    const renderViewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(renderViewport.width);
    canvas.height = Math.round(renderViewport.height);

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;

    const jpegBlob = await new Promise(res => canvas.toBlob(res, 'image/jpeg', quality));
    const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());

    renderedPages.push({
      jpegBytes,
      widthPx: canvas.width,
      heightPx: canvas.height,
      ptWidth: origViewport.width,
      ptHeight: origViewport.height
    });

    canvas.width = 0;
    canvas.height = 0;
  }

  const blob = buildPdfFromJpegs(renderedPages);
  const prefix = String(index + 1).padStart(3, '0');

  return {
    blob,
    url: URL.createObjectURL(blob),
    name: `${prefix}_resized_${targetDpi}dpi_${file.name.replace(/\.pdf$/i, "")}.pdf`,
    pages: totalPages,
    origSize: file.size,
    newSize: blob.size
  };
}

async function resizeBatchDocs() {
  if (isResizingDocs) return;
  if (!selectedDocFiles.length) return alert("Please select one or more PDF documents first.");

  if (typeof pdfjsLib === 'undefined') {
    return alert("Offline PDF library (pdf.min.js) is not loaded.");
  }

  const targetDpi = Number(document.getElementById('docDpiPreset').value);
  const quality = parseFloat(document.getElementById('docQuality').value);

  isResizingDocs = true;
  const btn = document.getElementById('resizeDocsBtn');
  btn.disabled = true;

  try {
    const listEl = document.getElementById('docResultsList');
    document.getElementById('docResultCard').style.display = 'block';

    resizedDocFiles.forEach(item => { if (item.url) URL.revokeObjectURL(item.url); });
    resizedDocFiles = new Array();

    let totalOrig = 0;
    let totalNew = 0;
    let lastError = '';

    for (let i = 0; i < selectedDocFiles.length; i++) {
      const file = selectedDocFiles[i];
      try {
        const res = await processSingleDoc(file, targetDpi, quality, i, (pg, totalPg) => {
          listEl.innerHTML = `<p style="color:#94a3b8; font-size:0.85rem;">Processing PDF ${i + 1} of ${selectedDocFiles.length} (Page ${pg}/${totalPg})...</p>`;
        });
        resizedDocFiles.push(res);
        totalOrig += res.origSize;
        totalNew += res.newSize;
      } catch (err) {
        console.error(`Failed to resize ${file.name}:`, err);
        lastError = err && err.message ? err.message : String(err);
      }
    }

    document.getElementById('docBatchSummaryInfo').textContent =
      `${resizedDocFiles.length} Done: ${formatBytes(totalOrig)} ➔ ${formatBytes(totalNew)}`;

    if (!resizedDocFiles.length && lastError) {
      listEl.innerHTML = `<p style="color:#f87171; font-size:0.82rem;">⚠️ Error: ${lastError}</p>`;
      return;
    }

    listEl.innerHTML = resizedDocFiles.map(item => `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; background:#0f172a; border:1px solid #334155; border-radius:8px; padding:8px; margin-bottom:8px;">
        <div style="width:48px; height:48px; background:#1e293b; border:1px solid #334155; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:1.3rem; flex-shrink:0;">📄</div>
        <div style="flex:1; overflow:hidden;">
          <div style="font-size:0.82rem; font-weight:bold; color:#f8fafc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
          <div style="font-size:0.75rem; color:#94a3b8;">${item.pages} page(s) • ${formatBytes(item.origSize)} ➔ <span style="color:#4ade80;">${formatBytes(item.newSize)}</span></div>
        </div>
        <a href="${item.url}" download="${item.name}" style="background:#0284c7; color:#fff; padding:6px 10px; border-radius:6px; text-decoration:none; font-size:0.75rem; font-weight:bold; white-space:nowrap;">⬇️ Save</a>
      </div>
    `).join('');
  } finally {
    isResizingDocs = false;
    btn.disabled = false;
  }
}
