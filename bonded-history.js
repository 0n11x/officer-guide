/* OFFICER GUIDE - BONDED HISTORY & MONTH EDITOR */
var bondedDailyOrders = JSON.parse(localStorage.getItem('seafarerBondedDailyOrders_v1') || '[]');
var bondedStockArchives = JSON.parse(localStorage.getItem('seafarerBondedStockArchives_v1') || '[]');
var lastKnownStockSnapshot = null;
var isDailyOrderHistoryVisible = false;
var isStockHistoryOpen = false;
var activeBondedSubTab = 'order';
var BONDED_MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

function saveBondedDailyOrders() {
  localStorage.setItem('seafarerBondedDailyOrders_v1', JSON.stringify(bondedDailyOrders));
}

function saveBondedStockArchives() {
  localStorage.setItem('seafarerBondedStockArchives_v1', JSON.stringify(bondedStockArchives));
}

function ensureOrderDropdownPlaceholders(card) {
  if (!card) return;
  var selects = card.querySelectorAll('select');
  if (selects[0] && !selects[0].querySelector('option[data-placeholder="1"]')) {
    var optCrew = document.createElement('option');
    optCrew.value = '';
    optCrew.textContent = '-- Select Crew --';
    optCrew.disabled = true;
    optCrew.selected = true;
    optCrew.dataset.placeholder = '1';
    selects[0].insertBefore(optCrew, selects[0].firstChild);
    selects[0].selectedIndex = 0;
  }
  if (selects[1] && !selects[1].querySelector('option[data-placeholder="1"]')) {
    var optItem = document.createElement('option');
    optItem.value = '';
    optItem.textContent = '-- Select Item --';
    optItem.disabled = true;
    optItem.selected = true;
    optItem.dataset.placeholder = '1';
    selects[1].insertBefore(optItem, selects[1].firstChild);
    selects[1].selectedIndex = 0;
  }
}

function readLiveStockFromCard(stockCard) {
  if (!stockCard) return null;
  var stockLbl = document.getElementById('bondStockMonthLabel');
  var monthTitle = (stockLbl ? stockLbl.textContent : 'ARCHIVED STOCK').trim();
  var clone = stockCard.cloneNode(true);
  if (clone.firstElementChild) clone.firstElementChild.remove();
  var hBox = clone.querySelector('#stockInlineHistoryBox');
  if (hBox) hBox.remove();
  var mBar = clone.querySelector('#stockMonthEditBar');
  if (mBar) mBar.remove();
  if (clone.querySelector('input')) return null;
  var rawText = (clone.innerText || '').trim();
  if (!rawText) return null;
  var lines = rawText.split('\n').map(function(l) { return l.trim(); }).filter(function(l) { return l && l !== 'X'; });
  var grandTotal = '$0.00';
  var itemRows = [];
  for (var i = 0; i < lines.length; i++) {
    if (/GRAND TOTAL/i.test(lines[i])) {
      if (lines[i + 1] && lines[i + 1].charAt(0) === '$') {
        grandTotal = lines[i + 1];
      } else {
        var m = lines[i].match(/\$[\d,.]+/);
        if (m) grandTotal = m[0];
      }
      break;
    }
    if (/\(\$[\d.]+\)/.test(lines[i])) {
      var header = lines[i];
      var price = '$0.00';
      var detailsParts = [];
      var j = i + 1;
      while (j < lines.length && !/\(\$[\d.]+\)/.test(lines[j]) && !/GRAND TOTAL/i.test(lines[j])) {
        if (lines[j].charAt(0) === '$') {
          price = lines[j];
        } else {
          detailsParts.push(lines[j]);
        }
        j++;
      }
      itemRows.push({ header: header, price: price, details: detailsParts.join(' • ') });
      i = j - 1;
    }
  }
  if (itemRows.length === 0) return null;
  return { monthTitle: monthTitle, grandTotal: grandTotal, items: itemRows };
}

function captureCurrentStockSnapshot(stockCard) {
  var snap = readLiveStockFromCard(stockCard) || lastKnownStockSnapshot;
  if (!snap || !snap.items || snap.items.length === 0) return;
  var yearSuffix = (typeof bondData !== 'undefined' && bondData.activeYear) ? (' ' + bondData.activeYear) : '';
  var fullMonthLabel = (snap.monthTitle + yearSuffix).trim();
  var now = new Date();
  var archivedDate = now.toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' });
  bondedStockArchives = bondedStockArchives.filter(function(arch) {
    return (arch.monthTitle || '').toUpperCase().trim() !== fullMonthLabel.toUpperCase();
  });
  bondedStockArchives.unshift({
    id: Date.now(),
    monthTitle: fullMonthLabel,
    archivedDate: archivedDate,
    grandTotal: snap.grandTotal,
    items: snap.items
  });
  saveBondedStockArchives();
}

function initBondedHistoryEnhancements() {
  var allButtons = Array.from(document.querySelectorAll('button'));
  var crewSummaryBtn = allButtons.find(function(b) { return /Crew Summary|Hide Summary/i.test(b.textContent || ''); });
  var updateBtn = allButtons.find(function(b) { return (b.textContent || '').trim() === 'UPDATE'; });
  var editBtn = document.getElementById('btnBondEdit') || allButtons.find(function(b) { return (b.textContent || '').trim() === 'EDIT'; });
  if (!crewSummaryBtn || !updateBtn) return;

  initBondedSectionTabs(crewSummaryBtn, updateBtn);

  var topBtnRow = crewSummaryBtn.parentElement;
  var stockBtnRow = updateBtn.parentElement;
  var entryCard = crewSummaryBtn.closest('.card') || topBtnRow.parentElement;
  var stockCard = updateBtn.closest('.card') || stockBtnRow.parentElement.parentElement;
  var stockHeaderRow = stockBtnRow.parentElement;

  // Inject "-- Select Crew --" and "-- Select Item --" placeholders & keep them if re-rendered
  ensureOrderDropdownPlaceholders(entryCard);
  if (entryCard && !entryCard.dataset.placeholderObserver) {
    entryCard.dataset.placeholderObserver = '1';
    var entryObserver = new MutationObserver(function() {
      ensureOrderDropdownPlaceholders(entryCard);
    });
    entryObserver.observe(entryCard, { childList: true, subtree: true });
  }

  if (stockCard && !stockCard.dataset.observerAttached) {
    stockCard.dataset.observerAttached = '1';
    var initialSnap = readLiveStockFromCard(stockCard);
    if (initialSnap) lastKnownStockSnapshot = initialSnap;
    var observer = new MutationObserver(function() {
      var snap = readLiveStockFromCard(stockCard);
      if (snap) lastKnownStockSnapshot = snap;
    });
    observer.observe(stockCard, { childList: true, subtree: true });
  }

  if (!crewSummaryBtn.dataset.syncHooked) {
    crewSummaryBtn.dataset.syncHooked = '1';
    crewSummaryBtn.addEventListener('click', function() {
      setTimeout(function() {
        if (/Hide Summary/i.test(crewSummaryBtn.textContent || '') && isDailyOrderHistoryVisible) {
          isDailyOrderHistoryVisible = false;
          var histBtn = document.getElementById('btnCrewDailyOrderHistory');
          var panel = document.getElementById('crewDailyOrderHistoryPanel');
          if (histBtn) {
            histBtn.innerHTML = '📜 History';
            histBtn.style.background = '#3b82f6';
          }
          if (panel) panel.style.display = 'none';
        }
      }, 10);
    });
  }

  if (!updateBtn.dataset.archiveHooked) {
    updateBtn.dataset.archiveHooked = '1';
    updateBtn.addEventListener('click', function() {
      if (typeof bondData !== 'undefined' && bondData) {
        var closingLabel = BONDED_MONTH_NAMES[bondData.activeMonth] + ' ' + bondData.activeYear;
        if (Array.isArray(bondData.history)) {
          bondData.history = bondData.history.filter(function(h) {
            return (h.monthLabel || '').toUpperCase().trim() !== closingLabel.toUpperCase();
          });
        }
      }
      captureCurrentStockSnapshot(stockCard);
    }, true);
  }

  if (editBtn && !editBtn.dataset.monthEditHooked) {
    editBtn.dataset.monthEditHooked = '1';
    editBtn.addEventListener('click', function() {
      setTimeout(function() {
        toggleStockMonthEditBar(stockCard, stockHeaderRow);
      }, 20);
    });
  }

  var originalHistoryBtn = Array.from(topBtnRow.querySelectorAll('button')).find(function(b) {
    return b !== crewSummaryBtn && b.id !== 'btnCrewDailyOrderHistory' && /History/i.test(b.textContent || '');
  });
  if (originalHistoryBtn && stockBtnRow) {
    originalHistoryBtn.title = 'Stock & Archived Month History';
    stockBtnRow.appendChild(originalHistoryBtn);
    var stockHistoryBox = document.getElementById('stockInlineHistoryBox');
    if (!stockHistoryBox && stockCard) {
      stockHistoryBox = document.createElement('div');
      stockHistoryBox.id = 'stockInlineHistoryBox';
      stockHistoryBox.style.display = 'none';
      stockHistoryBox.style.marginTop = '12px';
      stockCard.appendChild(stockHistoryBox);
    }
    originalHistoryBtn.removeAttribute('onclick');
    originalHistoryBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      isStockHistoryOpen = !isStockHistoryOpen;
      originalHistoryBtn.innerHTML = isStockHistoryOpen ? '📦 Show Stock' : '📒 History';
      originalHistoryBtn.style.background = isStockHistoryOpen ? '#0d9488' : '';
      if (editBtn) editBtn.style.display = isStockHistoryOpen ? 'none' : '';
      if (updateBtn) updateBtn.style.display = isStockHistoryOpen ? 'none' : '';
      Array.from(stockCard.children).forEach(function(child) {
        if (child === stockHeaderRow || child === stockHistoryBox) return;
        child.style.display = isStockHistoryOpen ? 'none' : '';
      });
      if (stockHistoryBox) {
        if (isStockHistoryOpen) {
          renderStockInlineHistory(stockHistoryBox);
          stockHistoryBox.style.display = 'block';
        } else {
          stockHistoryBox.style.display = 'none';
        }
      }
    });
  }

  var orderHistBtn = document.getElementById('btnCrewDailyOrderHistory');
  if (!orderHistBtn && topBtnRow) {
    orderHistBtn = document.createElement('button');
    orderHistBtn.id = 'btnCrewDailyOrderHistory';
    orderHistBtn.type = 'button';
    orderHistBtn.innerHTML = '📜 History';
    orderHistBtn.style.cssText = originalHistoryBtn ? originalHistoryBtn.style.cssText : 'background:#3b82f6; color:#fff; border:none; border-radius:6px; padding:6px 10px; font-weight:700; cursor:pointer;';
    orderHistBtn.onclick = toggleCrewDailyOrderHistoryPanel;
    topBtnRow.appendChild(orderHistBtn);
  }

  if (entryCard && !document.getElementById('crewDailyOrderHistoryPanel')) {
    var panel = document.createElement('div');
    panel.id = 'crewDailyOrderHistoryPanel';
    panel.style.display = 'none';
    panel.style.marginTop = '12px';
    var logCrewOrderBtn = Array.from(entryCard.querySelectorAll('button')).find(function(b) {
      return /Log Crew Order/i.test(b.textContent || '');
    });
    if (logCrewOrderBtn && logCrewOrderBtn.parentNode) {
      logCrewOrderBtn.parentNode.insertBefore(panel, logCrewOrderBtn.nextSibling);
    } else {
      entryCard.appendChild(panel);
    }
  }

  var logBtn = allButtons.find(function(b) { return /Log Crew Order/i.test(b.textContent || ''); });
  if (logBtn && !logBtn.dataset.orderLogHooked) {
    logBtn.dataset.orderLogHooked = '1';
    logBtn.addEventListener('click', function(e) {
      var card = logBtn.closest('.card') || logBtn.parentElement;
      if (!card) return;
      var selects = card.querySelectorAll('select');
      var qtyInput = card.querySelector('input[type="number"]');
      var crewVal = selects[0] ? selects[0].value : '';
      var itemVal = selects[1] ? selects[1].value : '';
      var crewName = selects[0] ? (selects[0].options[selects[0].selectedIndex] ? selects[0].options[selects[0].selectedIndex].text : crewVal) : '';
      var itemLabel = selects[1] ? (selects[1].options[selects[1].selectedIndex] ? selects[1].options[selects[1].selectedIndex].text : itemVal) : '';

      // Stop the click if user hasn't picked a Crew and Item yet
      if (!crewVal || !itemVal || /--/.test(crewName) || /--/.test(itemLabel)) {
        e.stopImmediatePropagation();
        e.preventDefault();
        alert('Please select a Crew member and an Item first.');
        return;
      }

      var qty = parseInt(qtyInput ? qtyInput.value : '1', 10) || 1;
      var cleanCrew = crewName.replace(/👤/g, '').replace(/^[^\w\d/]+/, '').trim();
      var priceMatch = itemLabel.match(/\$([\d.]+)/);
      var unitPrice = priceMatch ? parseFloat(priceMatch[1]) : 0;
      var total = parseFloat((unitPrice * qty).toFixed(2));
      var now = new Date();
      var dateStr = now.toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' });
      var timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      bondedDailyOrders.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        date: dateStr,
        time: timeStr,
        crew: cleanCrew,
        item: itemLabel.trim(),
        qty: qty,
        total: total
      });
      saveBondedDailyOrders();
      if (isDailyOrderHistoryVisible) {
        renderCrewDailyOrderHistoryPanel();
      }

      // Reset dropdowns back to "-- Select Crew --" / "-- Select Item --" & flash confirmation
      setTimeout(function() {
        var currentCard = logBtn.closest('.card') || logBtn.parentElement;
        if (currentCard) {
          ensureOrderDropdownPlaceholders(currentCard);
          var currentSelects = currentCard.querySelectorAll('select');
          var currentQty = currentCard.querySelector('input[type="number"]');
          if (currentSelects[0]) {
            currentSelects[0].selectedIndex = 0;
          }
          if (currentSelects[1]) {
            currentSelects[1].selectedIndex = 0;
          }
          if (currentQty) {
            currentQty.value = '1';
          }
        }

        // Flash "✔ Order Logged" on the button
        if (!logBtn.dataset.origHtml) {
          logBtn.dataset.origHtml = logBtn.innerHTML;
          logBtn.dataset.origBg = logBtn.style.background;
        }
        clearTimeout(logBtn._flashTimer);
        logBtn.innerHTML = '✔ Order Logged';
        logBtn.style.background = '#10b981';
        logBtn._flashTimer = setTimeout(function() {
          logBtn.innerHTML = logBtn.dataset.origHtml;
          logBtn.style.background = logBtn.dataset.origBg;
        }, 1200);
      }, 20);
    }, true);
  }
}

function toggleStockMonthEditBar(stockCard, stockHeaderRow) {
  if (!stockCard || !stockHeaderRow) return;
  var bar = document.getElementById('stockMonthEditBar');
  var isEditingNow = typeof bondEditMode !== 'undefined' ? bondEditMode : false;
  if (!isEditingNow) {
    if (bar) bar.remove();
    return;
  }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'stockMonthEditBar';
    bar.style.cssText = 'background:#0f172a; border:1px solid #38bdf8; border-radius:8px; padding:10px; margin:10px 0;';
    var curMonthIdx = typeof bondData !== 'undefined' ? bondData.activeMonth : new Date().getMonth();
    var curYear = typeof bondData !== 'undefined' ? bondData.activeYear : new Date().getFullYear();
    var optionsHtml = BONDED_MONTH_NAMES.map(function(m, idx) {
      var sel = idx === curMonthIdx ? ' selected' : '';
      return '<option value="' + idx + '"' + sel + '>' + m + ' STOCK</option>';
    }).join('');
    bar.innerHTML = '<label style="display:block; font-size:11.5px; font-weight:700; color:#38bdf8; margin-bottom:5px;">📅 CHANGE ACTIVE STOCK MONTH & YEAR:</label>' +
      '<div style="display:flex; gap:6px; align-items:center;">' +
      '<select id="stockMonthDropdownSelect" style="margin:0; padding:7px; font-size:13px; font-weight:700; flex:2;">' + optionsHtml + '</select>' +
      '<input type="number" id="stockYearInput" value="' + curYear + '" style="margin:0; padding:7px; font-size:13px; font-weight:700; width:76px; flex:1;" />' +
      '<button type="button" onclick="saveSelectedStockMonth()" style="width:auto !important; margin:0 !important; background:#0d9488; color:#fff; border:none; border-radius:6px; padding:7px 11px; font-size:12.5px; font-weight:700; cursor:pointer;">✔ Apply</button>' +
      '</div>';
    stockHeaderRow.parentNode.insertBefore(bar, stockHeaderRow.nextSibling);
  }
}

function saveSelectedStockMonth() {
  var sel = document.getElementById('stockMonthDropdownSelect');
  var yrInp = document.getElementById('stockYearInput');
  if (!sel) return;
  var newMonthIdx = parseInt(sel.value, 10);
  var newYear = (yrInp && parseInt(yrInp.value, 10)) ? parseInt(yrInp.value, 10) : new Date().getFullYear();
  if (typeof bondData !== 'undefined' && bondData) {
    bondData.activeMonth = newMonthIdx;
    bondData.activeYear = newYear;
    if (typeof saveBonded === 'function') saveBonded();
    if (typeof renderBonded === 'function') renderBonded();
  }
  alert('Stock month set to ' + BONDED_MONTH_NAMES[newMonthIdx] + ' ' + newYear + '.');
}

var activeStockHistorySubView = 'stock';
function switchStockHistorySubView(view) {
  activeStockHistorySubView = view;
  var box = document.getElementById('stockInlineHistoryBox');
  if (box) renderStockInlineHistory(box);
}

function renderStockInlineHistory(container) {
  var nativeHistory = (typeof bondData !== 'undefined' && Array.isArray(bondData.history)) ? bondData.history : [];
  var toggleBarHtml = '<div style="display:flex; gap:6px; margin-bottom:10px; background:#0f172a; padding:5px; border-radius:8px; border:1px solid #334155;">' +
    '<button type="button" onclick="switchStockHistorySubView(\'stock\')" style="flex:1; margin:0; padding:7px 8px; border-radius:6px; border:1px solid ' + (activeStockHistorySubView === 'stock' ? '#14b8a6' : '#334155') + '; background:' + (activeStockHistorySubView === 'stock' ? '#0d9488' : '#1e293b') + '; color:' + (activeStockHistorySubView === 'stock' ? '#fff' : '#94a3b8') + '; font-size:12px; font-weight:800; cursor:pointer;">📒 Stock History</button>' +
    '<button type="button" onclick="switchStockHistorySubView(\'orders\')" style="flex:1; margin:0; padding:7px 8px; border-radius:6px; border:1px solid ' + (activeStockHistorySubView === 'orders' ? '#14b8a6' : '#334155') + '; background:' + (activeStockHistorySubView === 'orders' ? '#0d9488' : '#1e293b') + '; color:' + (activeStockHistorySubView === 'orders' ? '#fff' : '#94a3b8') + '; font-size:12px; font-weight:800; cursor:pointer;">👥 Order History</button>' +
    '</div>';

  /* VIEW 1: STOCK HISTORY ONLY */
  if (activeStockHistorySubView === 'stock') {
    if (bondedStockArchives.length === 0) {
      container.innerHTML = toggleBarHtml +
        '<div style="background:#0f172a; border:1px solid #334155; border-radius:9px; padding:14px; text-align:center; color:#94a3b8; font-size:13px;">' +
        'No archived stock months yet.<br>' +
        '<span style="font-size:11.5px; color:#64748b;">When you click <strong>UPDATE</strong> at the end of a month, that month\'s stock summary is automatically saved here.</span>' +
        '</div>';
      return;
    }
    var stockCardsHtml = bondedStockArchives.map(function(stockSnap, idx) {
      var itemsHtml = stockSnap.items.map(function(it) {
        return '<div style="padding:5px 0; border-bottom:1px dashed #1e293b; font-size:12.5px;">' +
          '<div style="display:flex; justify-content:space-between; color:#f8fafc; font-weight:700;">' +
          '<span>' + it.header + '</span><span style="color:#fbbf24;">' + it.price + '</span></div>' +
          '<div style="font-size:11.5px; color:#94a3b8; margin-top:2px;">' + it.details + '</div></div>';
      }).join('');
      return '<div style="background:#0f172a; border:1px solid #334155; border-radius:9px; padding:10px 12px; margin-bottom:10px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b; padding-bottom:6px; margin-bottom:6px;">' +
        '<div><span style="font-size:13.5px; font-weight:800; color:#fbbf24;">📒 ' + stockSnap.monthTitle + '</span>' +
        '<span style="font-size:11px; color:#94a3b8; margin-left:6px;">(' + stockSnap.archivedDate + ')</span></div>' +
        '<button type="button" onclick="deleteStockArchiveOnly(' + idx + ')" style="width:auto !important; margin:0 !important; background:#ef4444; color:#fff; border:none; border-radius:5px; padding:3px 7px; font-size:11px; font-weight:700; cursor:pointer;">X</button></div>' +
        itemsHtml +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:13px; font-weight:800; color:#4ade80;">' +
        '<span>ARCHIVED STOCK TOTAL</span><span>' + stockSnap.grandTotal + '</span></div></div>';
    }).join('');
    container.innerHTML = toggleBarHtml + stockCardsHtml;
    return;
  }

  /* VIEW 2: MONTHLY ORDER HISTORY ONLY */
  if (nativeHistory.length === 0) {
    container.innerHTML = toggleBarHtml +
      '<div style="background:#0f172a; border:1px solid #334155; border-radius:9px; padding:14px; text-align:center; color:#94a3b8; font-size:13px;">' +
      'No archived monthly crew orders yet.' +
      '</div>';
    return;
  }
  var orderCardsHtml = nativeHistory.map(function(crewHist, idx) {
    var crewLinesHtml = (crewHist.crewOrders && crewHist.crewOrders.length > 0) ? crewHist.crewOrders.map(function(co) {
      var itemStr = co.items.map(function(i) { return i.name + ' x' + i.qty; }).join(', ');
      return '<div style="font-size:12.5px; color:#cbd5e1; padding:4px 0; border-bottom:1px dashed #1e293b; display:flex; justify-content:space-between; gap:8px;">' +
        '<span>• <strong>' + co.crewName + '</strong> (' + itemStr + ')</span>' +
        '<span style="color:#fbbf24; font-weight:700; flex-shrink:0;">$' + Number(co.total).toFixed(2) + '</span></div>';
    }).join('') : '<div style="font-size:12px; color:#64748b; padding:4px 0;">No crew orders recorded for this month.</div>';
    return '<div style="background:#0f172a; border:1px solid #334155; border-radius:9px; padding:10px 12px; margin-bottom:10px;">' +
      '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e293b; padding-bottom:6px; margin-bottom:6px;">' +
      '<span style="font-size:13.5px; font-weight:800; color:#38bdf8;">👥 CREW ORDERS — ' + crewHist.monthLabel + '</span>' +
      '<button type="button" onclick="deleteMonthlyOrderArchiveOnly(' + idx + ')" style="width:auto !important; margin:0 !important; background:#ef4444; color:#fff; border:none; border-radius:5px; padding:3px 7px; font-size:11px; font-weight:700; cursor:pointer;">X</button></div>' +
      crewLinesHtml +
      '<div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; font-size:13px; font-weight:800; color:#4ade80;">' +
      '<span>MONTHLY ORDERS TOTAL</span><span>$' + Number(crewHist.grandTotal || 0).toFixed(2) + '</span></div></div>';
  }).join('');
  container.innerHTML = toggleBarHtml + orderCardsHtml;
}

function deleteStockArchiveOnly(idx) {
  if (!confirm('Delete this archived stock record?')) return;
  bondedStockArchives.splice(idx, 1);
  saveBondedStockArchives();
  var box = document.getElementById('stockInlineHistoryBox');
  if (box) renderStockInlineHistory(box);
}

function deleteMonthlyOrderArchiveOnly(idx) {
  if (typeof bondData === 'undefined' || !Array.isArray(bondData.history)) return;
  if (!confirm('Delete this monthly crew order archive?')) return;
  bondData.history.splice(idx, 1);
  if (typeof saveBonded === 'function') saveBonded();
  var box = document.getElementById('stockInlineHistoryBox');
  if (box) renderStockInlineHistory(box);
}

function toggleCrewDailyOrderHistoryPanel() {
  isDailyOrderHistoryVisible = !isDailyOrderHistoryVisible;
  var btn = document.getElementById('btnCrewDailyOrderHistory');
  var panel = document.getElementById('crewDailyOrderHistoryPanel');
  if (btn) {
    btn.innerHTML = isDailyOrderHistoryVisible ? '🔼 Hide History' : '📜 History';
    btn.style.background = isDailyOrderHistoryVisible ? '#0d9488' : '#3b82f6';
  }
  if (!panel) return;
  if (!isDailyOrderHistoryVisible) {
    panel.style.display = 'none';
    return;
  }
  var summaryBtn = Array.from(document.querySelectorAll('button')).find(function(b) {
    return /Hide Summary/i.test(b.textContent || '');
  });
  if (summaryBtn) summaryBtn.click();
  panel.style.display = 'block';
  renderCrewDailyOrderHistoryPanel();
}

var selectedDailyOrderDateISO = '';
function getTodayISODate() {
  var d = new Date();
  var pad = function(n) { return String(n).padStart(2, '0'); };
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function formatISOToDisplayDate(isoStr) {
  if (!isoStr) return '';
  var parts = isoStr.split('-').map(Number);
  var dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return dt.toLocaleDateString([], { month: 'short', day: '2-digit', year: 'numeric' });
}

function onDailyOrderDatePicked(val) {
  selectedDailyOrderDateISO = val || getTodayISODate();
  renderCrewDailyOrderHistoryPanel();
}

function renderCrewDailyOrderHistoryPanel() {
  var panel = document.getElementById('crewDailyOrderHistoryPanel');
  if (!panel) return;
  if (!selectedDailyOrderDateISO) {
    selectedDailyOrderDateISO = getTodayISODate();
  }
  var targetDisplayDate = formatISOToDisplayDate(selectedDailyOrderDateISO);
  var dayOrders = [];
  bondedDailyOrders.forEach(function(order, rawIdx) {
    if ((order.date || '') === targetDisplayDate) {
      dayOrders.push({ order: order, rawIdx: rawIdx });
    }
  });
  var crewMap = {};
  var dayGrandTotal = 0;
  dayOrders.forEach(function(entryObj) {
    var order = entryObj.order;
    var rawIdx = entryObj.rawIdx;
    var crewKey = (order.crew || 'Unknown Crew').replace(/👤/g, '').trim();
    if (!crewMap[crewKey]) {
      crewMap[crewKey] = { crew: crewKey, combinedItems: {}, crewTotal: 0 };
    }
    var itemKey = (order.item || 'Item').trim();
    if (!crewMap[crewKey].combinedItems[itemKey]) {
      crewMap[crewKey].combinedItems[itemKey] = { item: itemKey, qty: 0, total: 0, lastTime: order.time || '', rawIndices: [] };
    }
    var itemEntry = crewMap[crewKey].combinedItems[itemKey];
    itemEntry.qty += Number(order.qty) || 1;
    itemEntry.total += Number(order.total) || 0;
    if (order.time) itemEntry.lastTime = order.time;
    itemEntry.rawIndices.push(rawIdx);
    crewMap[crewKey].crewTotal += Number(order.total) || 0;
    dayGrandTotal += Number(order.total) || 0;
  });

  var crewNames = Object.keys(crewMap);
  var bodyHtml = '';
  if (crewNames.length === 0) {
    bodyHtml = '<div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:16px; text-align:center; color:#94a3b8; font-size:13px;">' +
      'No orders for <strong>' + targetDisplayDate + '</strong>.' +
      '</div>';
  } else {
    bodyHtml = crewNames.map(function(cName) {
      var group = crewMap[cName];
      var itemsLinesHtml = Object.values(group.combinedItems).map(function(it) {
        var indicesJson = JSON.stringify(it.rawIndices);
        return '<div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:4px 0; border-top:1px dashed #1e293b; font-size:12.5px; color:#cbd5e1;">' +
          '<span>• ' + it.item + ' <strong>x' + it.qty + '</strong> <span style="color:#64748b; font-size:11px;">(' + it.lastTime + ')</span></span>' +
          '<div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">' +
          '<span style="color:#fbbf24;">$' + Number(it.total).toFixed(2) + '</span>' +
          '<button type="button" onclick=\'deleteCrewDailyOrderGroup(' + indicesJson + ')\' style="width:auto !important; margin:0 !important; background:#ef4444; color:#fff; border:none; border-radius:4px; padding:2px 6px; font-size:10px; font-weight:700; cursor:pointer;" title="Remove item">X</button>' +
          '</div></div>';
      }).join('');
      return '<div style="background:#0f172a; border:1px solid #334155; border-radius:8px; padding:9px 11px; margin-bottom:7px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">' +
        '<span style="font-size:13.5px; font-weight:800; color:#38bdf8;">👤 ' + group.crew + '</span>' +
        '<span style="font-size:13px; font-weight:800; color:#fbbf24;">$' + group.crewTotal.toFixed(2) + '</span></div>' +
        itemsLinesHtml + '</div>';
    }).join('');
  }

  var dateHeaderHtml = '<div style="display:flex; justify-content:space-between; align-items:center; background:#1e293b; border:1px solid #475569; border-radius:7px; padding:6px 10px; margin-bottom:8px; gap:8px;">' +
    '<label style="position:relative; display:inline-flex; align-items:center; gap:6px; background:#0f172a; border:1px solid #38bdf8; color:#f8fafc; padding:5px 10px; border-radius:6px; font-size:12px; font-weight:800; cursor:pointer; margin:0;">' +
    '<span>📅 ' + targetDisplayDate + ' ▾</span>' +
    '<input type="date" value="' + selectedDailyOrderDateISO + '" onchange="onDailyOrderDatePicked(this.value)" style="position:absolute; inset:0; opacity:0; width:100%; height:100%; cursor:pointer; margin:0; padding:0;" />' +
    '</label>' +
    '<span style="font-size:12px; font-weight:800; color:#4ade80;">Day Total: $' + dayGrandTotal.toFixed(2) + '</span>' +
    '</div>';

  panel.innerHTML = '<div style="background:#172033; border:1px solid #475569; border-radius:10px; padding:11px;">' +
    '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; padding-bottom:6px; border-bottom:1px solid #334155;">' +
    '<span style="font-size:12.5px; font-weight:800; color:#38bdf8; letter-spacing:0.4px;">📜 DAILY ORDER HISTORY</span>' +
    '<button type="button" onclick="clearAllCrewDailyOrders()" style="width:auto !important; margin:0 !important; background:#b91c1c; color:#fff; border:none; border-radius:6px; padding:4px 8px; font-size:11px; font-weight:700; cursor:pointer;">🗑️ Clear All</button>' +
    '</div>' + dateHeaderHtml + bodyHtml + '</div>';
}

function deleteCrewDailyOrderGroup(rawIndices) {
  var toRemove = new Set(rawIndices);
  bondedDailyOrders = bondedDailyOrders.filter(function(_, idx) { return !toRemove.has(idx); });
  saveBondedDailyOrders();
  renderCrewDailyOrderHistoryPanel();
}

function clearAllCrewDailyOrders() {
  if (!confirm('Clear all logged crew daily orders?')) return;
  bondedDailyOrders = [];
  saveBondedDailyOrders();
  renderCrewDailyOrderHistoryPanel();
}

function initBondedSectionTabs(crewSummaryBtn, updateBtn) {
  var orderCard = crewSummaryBtn.closest('.card');
  var stockCard = updateBtn.closest('.card');
  if (!orderCard || !stockCard) return;
  var addCard = orderCard.previousElementSibling;
  if (!addCard || !addCard.classList.contains('card')) return;
  var tabBar = document.getElementById('bondedSubTabBar');
  if (!tabBar) {
    tabBar = document.createElement('div');
    tabBar.id = 'bondedSubTabBar';
    tabBar.style.cssText = 'display:flex; gap:6px; margin-bottom:12px; background:#0f172a; padding:6px; border-radius:10px; border:1px solid #334155;';
    tabBar.innerHTML = '<button type="button" id="tabBtnBondedOrder" onclick="switchBondedTab(\'order\')" style="flex:1; margin:0; padding:9px 6px; border-radius:7px; border:1px solid #14b8a6; background:#0d9488; color:#fff; font-size:11.5px; font-weight:800; cursor:pointer;">🛒 CREW ORDER</button>' +
      '<button type="button" id="tabBtnBondedStock" onclick="switchBondedTab(\'stock\')" style="flex:1; margin:0; padding:9px 6px; border-radius:7px; border:1px solid #334155; background:#1e293b; color:#94a3b8; font-size:11.5px; font-weight:800; cursor:pointer;">📦 STOCK</button>' +
      '<button type="button" id="tabBtnBondedAdd" onclick="switchBondedTab(\'add\')" style="flex:1; margin:0; padding:9px 6px; border-radius:7px; border:1px solid #334155; background:#1e293b; color:#94a3b8; font-size:11.5px; font-weight:800; cursor:pointer;">➕ ADD CREW/BONDED</button>';
    addCard.parentNode.insertBefore(tabBar, addCard);
  }
  window._bondedCards = { orderCard: orderCard, stockCard: stockCard, addCard: addCard };
  initEditCrewSection(addCard);
  switchBondedTab(activeBondedSubTab);
}

function switchBondedTab(tab) {
  activeBondedSubTab = tab;
  var cards = window._bondedCards;
  if (!cards) return;
  cards.orderCard.style.display = tab === 'order' ? '' : 'none';
  cards.stockCard.style.display = tab === 'stock' ? '' : 'none';
  cards.addCard.style.display = tab === 'add' ? '' : 'none';
  var btnMap = {
    order: document.getElementById('tabBtnBondedOrder'),
    stock: document.getElementById('tabBtnBondedStock'),
    add: document.getElementById('tabBtnBondedAdd')
  };
  Object.keys(btnMap).forEach(function(key) {
    var btn = btnMap[key];
    if (!btn) return;
    if (key === tab) {
      btn.style.background = '#0d9488';
      btn.style.borderColor = '#14b8a6';
      btn.style.color = '#ffffff';
    } else {
      btn.style.background = '#1e293b';
      btn.style.borderColor = '#334155';
      btn.style.color = '#94a3b8';
    }
  });
}

/* --- EDIT SAVED CREW NAMES SECTION --- */
var isEditCrewPanelOpen = false;
function initEditCrewSection(addCard) {
  if (!addCard || document.getElementById('btnToggleEditCrew')) return;
  var addCrewBtn = Array.from(addCard.querySelectorAll('button')).find(function(b) {
    return /\+\s*Add Crew/i.test(b.textContent || '');
  });
  var crewInput = document.getElementById('bondCrewName') || addCard.querySelector('input[placeholder*="Add Crew"], input[placeholder*="VEGA"]');
  if (!addCrewBtn || !crewInput) return;

  var rightCol = addCrewBtn.parentElement;
  var leftCol = crewInput.parentElement;
  var rowContainer = rightCol.parentElement;

  rowContainer.style.display = 'flex';
  rowContainer.style.alignItems = 'stretch';
  rowContainer.style.gap = '6px';

  leftCol.style.display = 'flex';
  leftCol.style.flex = '2';
  crewInput.style.margin = '0';
  crewInput.style.width = '100%';
  crewInput.style.height = '100%';
  crewInput.style.boxSizing = 'border-box';

  rightCol.style.display = 'flex';
  rightCol.style.flexDirection = 'column';
  rightCol.style.gap = '4px';
  rightCol.style.flex = '1';

  addCrewBtn.style.cssText = 'flex:1; width:100%; margin:0; padding:8px 10px; border-radius:7px; border:1px solid #38bdf8; background:#22AD43; color:#fff; font-size:15px; font-weight:800; cursor:pointer; white-space:nowrap; display:flex; align-items:center; justify-content:center;';

  var editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.id = 'btnToggleEditCrew';
  editBtn.onclick = toggleEditCrewPanel;
  editBtn.innerHTML = '✏️ EDIT CREW';
  editBtn.style.cssText = 'flex:1; width:100%; margin:0; padding:8px 10px; border-radius:7px; border:1px solid #60a5fa; background:#2563eb; color:#fff; font-size:15px; font-weight:800; cursor:pointer; white-space:nowrap; display:flex; align-items:center; justify-content:center;';
  rightCol.appendChild(editBtn);

  var panel = document.createElement('div');
  panel.id = 'editCrewListPanel';
  panel.style.cssText = 'display:none; width:100%; box-sizing:border-box; margin-top:12px; background:#0f172a; border:1px solid #475569; border-radius:9px; padding:10px;';
  addCard.appendChild(panel);
}

function toggleEditCrewPanel() {
  isEditCrewPanelOpen = !isEditCrewPanelOpen;
  var btn = document.getElementById('btnToggleEditCrew');
  var panel = document.getElementById('editCrewListPanel');
  if (!panel) return;
  if (btn) {
    btn.innerHTML = isEditCrewPanelOpen ? '🔼 HIDE EDIT CREW' : '✏️ EDIT CREW';
    btn.style.background = isEditCrewPanelOpen ? '#0d9488' : '#2563eb';
  }
  if (!isEditCrewPanelOpen) {
    panel.style.display = 'none';
    return;
  }
  panel.style.display = 'block';
  renderEditCrewListPanel();
}

function renderEditCrewListPanel() {
  var panel = document.getElementById('editCrewListPanel');
  if (!panel) return;
  var crewArr = (typeof bondData !== 'undefined' && Array.isArray(bondData.crew)) ? bondData.crew : [];
  if (crewArr.length === 0) {
    panel.innerHTML = '<div style="color:#94a3b8; font-size:12.5px; text-align:center; padding:8px;">No saved crew members yet.</div>';
    return;
  }
  var rowsHtml = crewArr.map(function(c, idx) {
    var safeVal = String(c.name || '').replace(/"/g, '&quot;');
    return '<div style="display:flex; gap:6px; align-items:center; margin-bottom:7px; width:100%;">' +
      '<input type="text" id="editCrewNameInp_' + idx + '" value="' + safeVal + '" style="margin:0; padding:8px 10px; font-size:13.5px; font-weight:700; flex:1; min-width:0;" />' +
      '<button type="button" onclick="deleteSavedCrewMember(' + idx + ')" style="width:auto !important; margin:0 !important; flex-shrink:0; background:#ef4444; color:#fff; border:none; border-radius:6px; padding:8px 11px; font-size:12px; font-weight:700; cursor:pointer;" title="Remove Crew">X</button>' +
      '</div>';
  }).join('');
  panel.innerHTML = '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; padding-bottom:6px; border-bottom:1px solid #334155;">' +
    '<span style="font-size:12px; font-weight:800; color:#38bdf8;">👤 EDIT SAVED CREW NAMES:</span>' +
    '<button type="button" onclick="saveAllEditedCrewNames()" style="width:auto !important; margin:0 !important; background:#10b981; color:#fff; border:none; border-radius:6px; padding:6px 14px; font-size:12.5px; font-weight:800; cursor:pointer;">💾 Save All</button>' +
    '</div>' + rowsHtml;
}

function saveAllEditedCrewNames() {
  if (typeof bondData === 'undefined' || !Array.isArray(bondData.crew)) return;
  var updatedCount = 0;
  bondData.crew.forEach(function(c, idx) {
    var inp = document.getElementById('editCrewNameInp_' + idx);
    if (!inp) return;
    var newName = inp.value.trim();
    if (!newName) return;
    var oldName = c.name;
    if (oldName !== newName) {
      c.name = newName;
      updatedCount++;
      bondedDailyOrders.forEach(function(o) {
        if ((o.crew || '').toUpperCase() === (oldName || '').toUpperCase()) {
          o.crew = newName;
        }
      });
    }
  });
  saveBondedDailyOrders();
  if (typeof saveBonded === 'function') saveBonded();
  if (typeof renderBonded === 'function') renderBonded();
  renderEditCrewListPanel();
  alert(updatedCount > 0 ? ('Saved ' + updatedCount + ' updated crew name(s).') : 'All crew names saved.');
}

function deleteSavedCrewMember(idx) {
  if (typeof bondData === 'undefined' || !bondData.crew[idx]) return;
  var name = bondData.crew[idx].name;
  if (!confirm('Remove "' + name + '" from saved crew list?')) return;
  bondData.crew.splice(idx, 1);
  if (typeof saveBonded === 'function') saveBonded();
  if (typeof renderBonded === 'function') renderBonded();
  renderEditCrewListPanel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBondedHistoryEnhancements);
} else {
  initBondedHistoryEnhancements();
}
