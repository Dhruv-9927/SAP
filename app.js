// ============================================
// Trimming for Production Booking - Application Logic
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // State
  let lineCounter = 0;
  let breakdownData = {}; // keyed by row index
  let currentBreakdownRow = null;

  // DOM Elements
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const linesTbody = document.getElementById('lines-tbody');
  const manpowerTbody = document.getElementById('manpower-tbody');
  const addLineBtn = document.getElementById('add-line-row');
  const removeLineBtn = document.getElementById('remove-line-row');
  const addManpowerBtn = document.getElementById('add-manpower-row');
  const removeManpowerBtn = document.getElementById('remove-manpower-row');
  const selectAllLines = document.getElementById('select-all-lines');
  const selectAllManpower = document.getElementById('select-all-manpower');
  const breakdownModal = document.getElementById('breakdown-modal');
  const breakdownClose = document.getElementById('breakdown-close');
  const breakdownSave = document.getElementById('breakdown-save');
  const breakdownCancel = document.getElementById('breakdown-cancel');
  const bdMachine = document.getElementById('bd-machine');
  const bdMachineName = document.getElementById('breakdown-machine-name');
  const bdTimeIn = document.getElementById('bd-time-in');
  const bdTimeOut = document.getElementById('bd-time-out');
  const bdTotalHours = document.getElementById('bd-total-hours');
  const bdRemark = document.getElementById('bd-remark');
  const totalQuantityInput = document.getElementById('total-quantity');
  const statusText = document.getElementById('status-text');

  // ============================================
  // Helper: Build <option> list from array
  // ============================================
  function buildOptions(values, selectedVal) {
    return values.map(v =>
      `<option value="${v}" ${v === selectedVal ? 'selected' : ''}>${v}</option>`
    ).join('');
  }

  // ============================================
  // Tab Switching
  // ============================================
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabButtons.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(`tab-${targetTab}`).classList.add('active');

      setStatus(`Switched to ${targetTab === 'lines' ? 'Lines' : 'Manpower'} tab`);
    });
  });

  // ============================================
  // Lines Table - Create Row
  // ============================================
  function createLineRow(data = {}) {
    lineCounter++;
    const row = document.createElement('tr');
    row.dataset.index = lineCounter;

    // Check if this load plan has specific config
    const lpConfig = LOAD_PLAN_CONFIG[data.loadPlan];

    // Build filtered options if config exists, else use full list
    const sizeList = lpConfig ? ['', ...lpConfig.sizes] : SAMPLE_DATA.sizeValues;
    const thicknessList = lpConfig ? ['', ...lpConfig.thicknesses] : SAMPLE_DATA.thicknessValues;
    const familyList = lpConfig ? ['', ...lpConfig.families] : SAMPLE_DATA.familyValues;
    const finishingList = lpConfig ? ['', ...lpConfig.finishings] : SAMPLE_DATA.finishingValues;

    const sizeOptions = buildOptions(sizeList, data.size || '');
    const thicknessOptions = buildOptions(thicknessList, data.thickness || '');
    const familyOptions = buildOptions(familyList, data.family || '');
    const finishingOptions = buildOptions(finishingList, data.finishing || '');

    // Auto-resolve size description from size code
    const sizeDescValue = data.sizeDesc || SAMPLE_DATA.sizeDescriptionMap[data.size] || '';

    const hasBreakdown = data.breakdown !== null && data.breakdown !== undefined;

    row.innerHTML = `
      <td class="col-checkbox"><input type="checkbox" class="table-checkbox line-checkbox"></td>
      <td class="col-sno"><span class="sno-display">${lineCounter}</span></td>
      <td><input type="text" class="table-input machine-input" value="${data.machine || ''}" placeholder="Machine"></td>
      <td><input type="text" class="table-input machine-desc-input" value="${data.machineDesc || ''}" readonly placeholder="Auto"></td>
      <td><input type="text" class="table-input" value="${data.node || ''}" readonly placeholder="Node"></td>
      <td><input type="text" class="table-input load-plan-input" value="${data.loadPlan || ''}" placeholder="Load Plan No."></td>
      <td><select class="table-select size-select">${sizeOptions}</select></td>
      <td><input type="text" class="table-input size-desc-input" value="${sizeDescValue}" readonly placeholder="Auto"></td>
      <td><select class="table-select thickness-select">${thicknessOptions}</select></td>
      <td><select class="table-select family-select">${familyOptions}</select></td>
      <td><select class="table-select finishing-select">${finishingOptions}</select></td>
      <td><input type="text" class="table-input" value="${data.specialMaterial || ''}" placeholder="Material"></td>
      <td><input type="number" class="table-input load-qty-input" value="${data.loadQty ?? ''}" readonly placeholder="0"></td>
      <td><input type="number" class="table-input balance-qty-input" value="${data.balanceQty ?? ''}" readonly placeholder="0"></td>
      <td><input type="number" class="table-input actual-qty-input" value="${data.actualQty ?? ''}" placeholder="0"></td>
      <td><input type="number" class="table-input" value="${data.defectedQty ?? ''}" placeholder="0"></td>
      <td><input type="number" class="table-input" value="${data.thicknessQty ?? ''}" placeholder="0"></td>
      <td>
        <button class="breakdown-btn ${hasBreakdown ? 'has-data' : ''}" title="Breakdown Entry" data-row="${lineCounter}">
          <span class="material-icons">build</span>
        </button>
      </td>
    `;

    // Store breakdown data if provided
    if (hasBreakdown) {
      breakdownData[lineCounter] = { ...data.breakdown };
    }

    // Machine input change → auto-fill Machine Description
    const machineInput = row.querySelector('.machine-input');
    const machineDescInput = row.querySelector('.machine-desc-input');
    machineInput.addEventListener('change', () => {
      const code = machineInput.value.trim().toUpperCase();
      const found = SAMPLE_DATA.machines.find(m => m.id === code);
      machineDescInput.value = found ? found.desc : '';
    });

    // Size dropdown change → auto-fill Size Description
    const sizeSelect = row.querySelector('.size-select');
    const sizeDescInput = row.querySelector('.size-desc-input');
    sizeSelect.addEventListener('change', () => {
      const selectedSize = sizeSelect.value;
      sizeDescInput.value = SAMPLE_DATA.sizeDescriptionMap[selectedSize] || '';
    });

    // Helper: lock/unlock all fields in a row (except load plan)
    function setRowFieldsLocked(locked) {
      const allInputs = row.querySelectorAll('.table-input:not(.load-plan-input)');
      const allSelects = row.querySelectorAll('.table-select');
      const breakdownBtnEl = row.querySelector('.breakdown-btn');

      allInputs.forEach(inp => {
        // Keep readonly fields readonly regardless
        if (inp.classList.contains('machine-desc-input') ||
            inp.classList.contains('size-desc-input') ||
            inp.classList.contains('load-qty-input') ||
            inp.classList.contains('balance-qty-input') ||
            inp.hasAttribute('readonly')) {
          inp.disabled = locked;
          return;
        }
        inp.disabled = locked;
      });
      allSelects.forEach(sel => { sel.disabled = locked; });
      if (breakdownBtnEl) breakdownBtnEl.disabled = locked;
    }

    // Determine if this is a new empty row (no load plan data)
    const isNewEmptyRow = !data.loadPlan;

    // If new empty row, lock everything except Load Plan No.
    if (isNewEmptyRow) {
      setRowFieldsLocked(true);
    }

    // Load Plan input change → filter all dropdowns + unlock row
    const loadPlanInput = row.querySelector('.load-plan-input');
    loadPlanInput.addEventListener('change', () => {
      const lp = loadPlanInput.value.trim();
      const config = LOAD_PLAN_CONFIG[lp];

      const sizeEl = row.querySelector('.size-select');
      const thicknessEl = row.querySelector('.thickness-select');
      const familyEl = row.querySelector('.family-select');
      const finishingEl = row.querySelector('.finishing-select');

      if (config) {
        // Valid load plan → unlock all fields
        setRowFieldsLocked(false);
        // Rebuild dropdowns with filtered values
        sizeEl.innerHTML = buildOptions(['', ...config.sizes], '');
        thicknessEl.innerHTML = buildOptions(['', ...config.thicknesses], '');
        familyEl.innerHTML = buildOptions(['', ...config.families], '');
        finishingEl.innerHTML = buildOptions(['', ...config.finishings], '');
      } else if (lp === '') {
        // Cleared load plan → lock fields again
        setRowFieldsLocked(true);
        sizeEl.innerHTML = buildOptions(SAMPLE_DATA.sizeValues, '');
        thicknessEl.innerHTML = buildOptions(SAMPLE_DATA.thicknessValues, '');
        familyEl.innerHTML = buildOptions(SAMPLE_DATA.familyValues, '');
        finishingEl.innerHTML = buildOptions(SAMPLE_DATA.finishingValues, '');
      } else {
        // Unknown load plan — unlock but show all options
        setRowFieldsLocked(false);
        sizeEl.innerHTML = buildOptions(SAMPLE_DATA.sizeValues, '');
        thicknessEl.innerHTML = buildOptions(SAMPLE_DATA.thicknessValues, '');
        familyEl.innerHTML = buildOptions(SAMPLE_DATA.familyValues, '');
        finishingEl.innerHTML = buildOptions(SAMPLE_DATA.finishingValues, '');
      }
      // Clear size description
      row.querySelector('.size-desc-input').value = '';
    });

    // Breakdown button click
    const breakdownBtn = row.querySelector('.breakdown-btn');
    breakdownBtn.addEventListener('click', () => {
      openBreakdownPopup(row);
    });

    // Actual qty change - update balance qty and total
    const actualQtyInput = row.querySelector('.actual-qty-input');
    const loadQtyInput = row.querySelector('.load-qty-input');
    const balanceQtyInput = row.querySelector('.balance-qty-input');

    // Calculate initial balance qty
    const initLoad = parseFloat(loadQtyInput.value) || 0;
    const initActual = parseFloat(actualQtyInput.value) || 0;
    balanceQtyInput.value = initLoad - initActual;

    actualQtyInput.addEventListener('input', () => {
      const loadVal = parseFloat(loadQtyInput.value) || 0;
      const actualVal = parseFloat(actualQtyInput.value) || 0;
      balanceQtyInput.value = loadVal - actualVal;
      updateTotalQuantity();
    });

    linesTbody.appendChild(row);
    updateLineNumbers();
    updateTotalQuantity();
    return row;
  }

  // ============================================
  // Manpower Table - Create Row
  // ============================================
  function createManpowerRow(data = {}) {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td class="col-checkbox"><input type="checkbox" class="table-checkbox manpower-checkbox"></td>
      <td><input type="text" class="table-input" value="${data.machine || ''}" placeholder="Machine"></td>
      <td><input type="text" class="table-input" value="${data.machineDesc || ''}" placeholder="Description"></td>
      <td><input type="text" class="table-input" value="${data.employeeId || ''}" placeholder="e.g. S071"></td>
      <td><input type="text" class="table-input" value="${data.employeeName || ''}" placeholder="Name"></td>
      <td><input type="number" class="table-input" value="${data.hours ?? ''}" placeholder="0"></td>
      <td><input type="text" class="table-input" value="${data.remarks || ''}" placeholder="Remarks"></td>
    `;

    manpowerTbody.appendChild(row);
    return row;
  }

  // ============================================
  // Add/Remove Row Handlers
  // ============================================
  addLineBtn.addEventListener('click', () => {
    createLineRow();
    setStatus('New line row added');
  });

  removeLineBtn.addEventListener('click', () => {
    const checkedRows = linesTbody.querySelectorAll('.line-checkbox:checked');
    if (checkedRows.length === 0) {
      setStatus('Select rows to remove', 'warning');
      return;
    }
    checkedRows.forEach(cb => {
      const row = cb.closest('tr');
      const idx = row.dataset.index;
      delete breakdownData[idx];
      row.remove();
    });
    updateLineNumbers();
    updateTotalQuantity();
    selectAllLines.checked = false;
    setStatus(`${checkedRows.length} row(s) removed`);
  });

  addManpowerBtn.addEventListener('click', () => {
    createManpowerRow();
    setStatus('New manpower row added');
  });

  removeManpowerBtn.addEventListener('click', () => {
    const checkedRows = manpowerTbody.querySelectorAll('.manpower-checkbox:checked');
    if (checkedRows.length === 0) {
      setStatus('Select rows to remove', 'warning');
      return;
    }
    checkedRows.forEach(cb => cb.closest('tr').remove());
    selectAllManpower.checked = false;
    setStatus(`${checkedRows.length} row(s) removed`);
  });

  // Select All checkboxes
  selectAllLines.addEventListener('change', () => {
    const checkboxes = linesTbody.querySelectorAll('.line-checkbox');
    checkboxes.forEach(cb => {
      cb.checked = selectAllLines.checked;
      cb.closest('tr').classList.toggle('selected', selectAllLines.checked);
    });
  });

  selectAllManpower.addEventListener('change', () => {
    const checkboxes = manpowerTbody.querySelectorAll('.manpower-checkbox');
    checkboxes.forEach(cb => {
      cb.checked = selectAllManpower.checked;
      cb.closest('tr').classList.toggle('selected', selectAllManpower.checked);
    });
  });

  // Row selection highlighting (delegated event)
  linesTbody.addEventListener('change', (e) => {
    if (e.target.classList.contains('line-checkbox')) {
      e.target.closest('tr').classList.toggle('selected', e.target.checked);
    }
  });

  manpowerTbody.addEventListener('change', (e) => {
    if (e.target.classList.contains('manpower-checkbox')) {
      e.target.closest('tr').classList.toggle('selected', e.target.checked);
    }
  });

  // ============================================
  // Line Number Update
  // ============================================
  function updateLineNumbers() {
    const rows = linesTbody.querySelectorAll('tr');
    rows.forEach((row, i) => {
      const snoDisplay = row.querySelector('.sno-display');
      if (snoDisplay) snoDisplay.textContent = i + 1;
    });
  }

  // ============================================
  // Total Quantity Calculation
  // ============================================
  function updateTotalQuantity() {
    const actualInputs = linesTbody.querySelectorAll('.actual-qty-input');
    let total = 0;
    actualInputs.forEach(input => {
      const val = parseFloat(input.value);
      if (!isNaN(val)) total += val;
    });
    totalQuantityInput.value = total.toFixed(3);
  }

  // ============================================
  // Breakdown Popup
  // ============================================
  function openBreakdownPopup(row) {
    const idx = row.dataset.index;
    const machineInput = row.querySelectorAll('.table-input')[0]; // first input = machine
    const machineName = machineInput.value || 'Unknown';

    currentBreakdownRow = idx;
    bdMachine.value = machineName;
    bdMachineName.textContent = machineName;

    // Load existing data if available
    if (breakdownData[idx]) {
      bdTimeIn.value = breakdownData[idx].timeIn || '';
      bdTimeOut.value = breakdownData[idx].timeOut || '';
      bdRemark.value = breakdownData[idx].remark || '';
      calculateBreakdownHours();
    } else {
      bdTimeIn.value = '';
      bdTimeOut.value = '';
      bdTotalHours.value = '0:00';
      bdRemark.value = '';
    }

    breakdownModal.classList.add('active');
  }

  function closeBreakdownPopup() {
    breakdownModal.classList.remove('active');
    currentBreakdownRow = null;
  }

  function calculateBreakdownHours() {
    const timeIn = bdTimeIn.value;
    const timeOut = bdTimeOut.value;

    if (timeIn && timeOut) {
      const [inH, inM] = timeIn.split(':').map(Number);
      const [outH, outM] = timeOut.split(':').map(Number);

      let totalMinutes = (outH * 60 + outM) - (inH * 60 + inM);
      if (totalMinutes < 0) totalMinutes += 24 * 60; // handle overnight

      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      bdTotalHours.value = `${hours}:${minutes.toString().padStart(2, '0')}`;
    } else {
      bdTotalHours.value = '0:00';
    }
  }

  bdTimeIn.addEventListener('change', calculateBreakdownHours);
  bdTimeOut.addEventListener('change', calculateBreakdownHours);

  breakdownSave.addEventListener('click', () => {
    if (currentBreakdownRow !== null) {
      breakdownData[currentBreakdownRow] = {
        timeIn: bdTimeIn.value,
        timeOut: bdTimeOut.value,
        totalHours: bdTotalHours.value,
        remark: bdRemark.value
      };

      // Update button appearance
      const btn = linesTbody.querySelector(`[data-row="${currentBreakdownRow}"]`);
      if (btn) {
        const hasData = bdTimeIn.value || bdTimeOut.value || bdRemark.value;
        btn.classList.toggle('has-data', hasData);
      }

      setStatus(`Breakdown saved for row ${currentBreakdownRow}`);
    }
    closeBreakdownPopup();
  });

  breakdownCancel.addEventListener('click', closeBreakdownPopup);
  breakdownClose.addEventListener('click', closeBreakdownPopup);

  // Close modal on overlay click
  breakdownModal.addEventListener('click', (e) => {
    if (e.target === breakdownModal) closeBreakdownPopup();
  });

  // Close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && breakdownModal.classList.contains('active')) {
      closeBreakdownPopup();
    }
  });

  // ============================================
  // Status Bar
  // ============================================
  function setStatus(message, type = 'info') {
    statusText.textContent = message;
    statusText.style.color = type === 'warning' ? '#e9730c' : type === 'error' ? '#bb0000' : '';

    // Clear after 5 seconds
    setTimeout(() => {
      statusText.textContent = 'Ready';
      statusText.style.color = '';
    }, 5000);
  }

  // ============================================
  // Toolbar Button Handlers
  // ============================================
  document.querySelectorAll('.toolbar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('title');
      switch (action) {
        case 'Save':
          setStatus('Data saved successfully ✓');
          // Flash effect
          btn.style.color = '#107e3e';
          setTimeout(() => btn.style.color = '', 1500);
          break;
        case 'Print':
          window.print();
          break;
        case 'Find':
          setStatus('Find: Use Ctrl+F for browser search');
          break;
        default:
          setStatus(`${action} clicked`);
      }
    });
  });

  // ============================================
  // Initialize with Sample Data
  // ============================================
  function init() {
    // Load sample lines
    SAMPLE_LINES.forEach(line => createLineRow(line));

    // Load sample manpower
    SAMPLE_MANPOWER.forEach(mp => createManpowerRow(mp));

    setStatus('Production booking loaded');
  }

  init();
});
