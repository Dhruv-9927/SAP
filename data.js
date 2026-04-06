// ============================================
// Sample Data for Prototype — Updated with real values
// ============================================

const SAMPLE_DATA = {
  // FAMILY Dropdown — only families used in the 5 load plans
  familyValues: [
    '',
    'Compact Standard',
    'Laminate Standard',
    'Laminate Postforming',
    'Laminate MR Plus',
    'Laminate Chalk Board',
    'Total Waste'
  ],

  // FINISHING Dropdown — only finishings used in the 5 load plans
  finishingValues: [
    '',
    'Suede',
    'Matt',
    'Tuff Gloss',
    'Streak',
    'Reckon',
    'Bark',
    'Feathertouch',
    'Gemstone',
    'Wave',
    'Linen',
    'Horizon',
    'Valley',
    'Vertiline',
    'Super Suede',
    'Nuback Leather',
    'No Finish / Gangue Pressed'
  ],

  // SIZE dropdown — 3 options (AA, AB, AC)
  sizeValues: ['', 'AA', 'AB', 'AC'],

  // SIZE → Size Description auto-mapping
  sizeDescriptionMap: {
    'AA': '1220 X 2440',
    'AB': '1550 X 1860',
    'AC': '1245 X 2464'
  },

  // THICKNESS values — all unique across load plans
  thicknessValues: [
    '',
    '0.50MM',
    '0.60MM',
    '0.70MM',
    '0.80MM',
    '1.00MM',
    '12.00MM',
    '18.00MM',
    'MIX THICKNESS'
  ],

  // GRADE values
  gradeValues: ['', 'A', 'B'],

  // Machine list
  machines: [
    { id: 'HTRIMC01', desc: 'Trimming Machine 01' },
    { id: 'HTRIMC02', desc: 'Trimming Machine 02' },
    { id: 'HTRIMC03', desc: 'Trimming Machine 03' },
    { id: 'HTRIMC04', desc: 'Trimming Machine 04' },
    { id: 'HTRIMC05', desc: 'Trimming Machine 05' },
    { id: 'HTRIMC06', desc: 'Trimming Machine 06' },
    { id: 'HTRIMC07', desc: 'Trimming Machine 07' },
    { id: 'HTRIMC08', desc: 'Trimming Machine 08' }
  ],

  // Employees
  employees: [
    { id: 'S071', name: 'Satish Chand' },
    { id: 'S072', name: 'Ramesh Kumar' },
    { id: 'S073', name: 'Vijay Singh' },
    { id: 'S074', name: 'Amit Sharma' },
    { id: 'S075', name: 'Suresh Yadav' },
    { id: 'S076', name: 'Dinesh Gupta' },
    { id: 'S077', name: 'Rajesh Verma' },
    { id: 'S078', name: 'Manoj Tiwari' }
  ],

  // Defect types — 38 types
  defectTypes: [
    'BLISTER', 'SCRATCH', 'FRACTURE', 'DUST', 'DENT', 'CRACK',
    'CHIP', 'STAIN', 'WARP', 'BEND', 'BURR', 'CORROSION',
    'DISCOLORATION', 'EDGE CRACK', 'FLAKING', 'GAP', 'HOLE',
    'INCLUSION', 'JAM', 'KNURL', 'LAP', 'MARK', 'NICK',
    'ORANGE PEEL', 'PIT', 'ROUGHNESS', 'SCALE', 'TEAR',
    'UNDERCUT', 'VOID', 'WAVE', 'WRINKLE', 'BURN', 'BUBBLE',
    'CONTAMINATION', 'DELAMINATION', 'EROSION', 'FLASH'
  ],

  // Breakdown reasons
  breakdownReasons: [
    'Motor fall',
    'Blade change',
    'Power failure',
    'Hydraulic leak',
    'Belt snap',
    'Sensor malfunction',
    'Bearing failure',
    'Scheduled maintenance'
  ]
};

// ============================================
// Load Plan → Allowed Dropdown Values Config
// EXACTLY 5 load plans from the reference images
// ============================================
const LOAD_PLAN_CONFIG = {
  // Load Plan 1: Compact Standard only
  '100106013063': {
    families: ['Compact Standard'],
    sizes: ['AB'],
    thicknesses: ['12.00MM', '18.00MM'],
    finishings: ['Suede']
  },
  // Load Plan 2: Chalk Board + MR Plus + Standard
  '100101014198': {
    families: ['Laminate Chalk Board', 'Laminate MR Plus', 'Laminate Standard'],
    sizes: ['AA'],
    thicknesses: ['0.50MM', '0.60MM', '0.70MM', '0.80MM', '1.00MM'],
    finishings: ['Matt', 'Tuff Gloss', 'Suede']
  },
  // Load Plan 3: Postforming + Standard, 2 sizes, 9 finishes
  '100103014006': {
    families: ['Laminate Postforming', 'Laminate Standard'],
    sizes: ['AA', 'AC'],
    thicknesses: ['0.70MM', '0.80MM', '1.00MM'],
    finishings: ['Bark', 'Feathertouch', 'Gemstone', 'Horizon', 'Linen', 'Suede', 'Valley', 'Vertiline', 'Wave']
  },
  // Load Plan 4: Standard only, 4 finishes
  '100102010528': {
    families: ['Laminate Standard'],
    sizes: ['AA'],
    thicknesses: ['0.50MM', '0.60MM', '0.70MM', '0.80MM', '1.00MM'],
    finishings: ['Matt', 'Streak', 'Reckon', 'Suede']
  },
  // Load Plan 5: Standard + Total Waste, 6 finishes
  '100102010531': {
    families: ['Laminate Standard', 'Total Waste'],
    sizes: ['AA'],
    thicknesses: ['0.50MM', '0.60MM', '0.70MM', '1.00MM', 'MIX THICKNESS'],
    finishings: ['Matt', 'Streak', 'Suede', 'Super Suede', 'Nuback Leather', 'No Finish / Gangue Pressed']
  }
};

// ============================================
// Sample Lines — ALL rows from reference data
// Load Qty = ROC Qty from the verified images
// ============================================
const SAMPLE_LINES = [
  // ── Load Plan: 100106013063 (Subtotal: 16) ──
  {
    machine: 'HTRIMC01', machineDesc: 'Trimming Machine 01', node: 'N01',
    loadPlan: '100106013063', size: 'AB', sizeDesc: '1550 X 1860',
    thickness: '12.00MM', family: 'Compact Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 14, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC01', machineDesc: 'Trimming Machine 01', node: 'N01',
    loadPlan: '100106013063', size: 'AB', sizeDesc: '1550 X 1860',
    thickness: '18.00MM', family: 'Compact Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 2, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  // ── Load Plan: 100101014198 (Subtotal: 243) ──
  {
    machine: 'HTRIMC02', machineDesc: 'Trimming Machine 02', node: 'N02',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.80MM', family: 'Laminate Chalk Board', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 16, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC02', machineDesc: 'Trimming Machine 02', node: 'N02',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Chalk Board', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 4, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC02', machineDesc: 'Trimming Machine 02', node: 'N02',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate MR Plus', finishing: 'Tuff Gloss',
    grade: '', specialMaterial: '', loadQty: 126, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.50MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 8, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.60MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 16, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100101014198', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 73, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  // ── Load Plan: 100103014006 (Subtotal: 187) ──
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Postforming', finishing: 'Wave',
    grade: '', specialMaterial: '', loadQty: 8, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Bark',
    grade: '', specialMaterial: '', loadQty: 4, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Linen',
    grade: '', specialMaterial: '', loadQty: 8, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC05', machineDesc: 'Trimming Machine 05', node: 'N05',
    loadPlan: '100103014006', size: 'AC', sizeDesc: '1245 X 2464',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 83, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC05', machineDesc: 'Trimming Machine 05', node: 'N05',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.80MM', family: 'Laminate Standard', finishing: 'Horizon',
    grade: '', specialMaterial: '', loadQty: 4, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC05', machineDesc: 'Trimming Machine 05', node: 'N05',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.80MM', family: 'Laminate Standard', finishing: 'Valley',
    grade: '', specialMaterial: '', loadQty: 10, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC06', machineDesc: 'Trimming Machine 06', node: 'N06',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Feathertouch',
    grade: '', specialMaterial: '', loadQty: 14, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC06', machineDesc: 'Trimming Machine 06', node: 'N06',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Gemstone',
    grade: '', specialMaterial: '', loadQty: 2, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC06', machineDesc: 'Trimming Machine 06', node: 'N06',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 42, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC07', machineDesc: 'Trimming Machine 07', node: 'N07',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Vertiline',
    grade: '', specialMaterial: '', loadQty: 8, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC07', machineDesc: 'Trimming Machine 07', node: 'N07',
    loadPlan: '100103014006', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Wave',
    grade: '', specialMaterial: '', loadQty: 12, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  // ── Load Plan: 100102010528 (Subtotal: 157) ──
  {
    machine: 'HTRIMC07', machineDesc: 'Trimming Machine 07', node: 'N07',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.50MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 5, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC08', machineDesc: 'Trimming Machine 08', node: 'N08',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.60MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 7, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC08', machineDesc: 'Trimming Machine 08', node: 'N08',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Streak',
    grade: '', specialMaterial: '', loadQty: 2, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC08', machineDesc: 'Trimming Machine 08', node: 'N08',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.80MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 71, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC01', machineDesc: 'Trimming Machine 01', node: 'N01',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.80MM', family: 'Laminate Standard', finishing: 'Reckon',
    grade: '', specialMaterial: '', loadQty: 8, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC01', machineDesc: 'Trimming Machine 01', node: 'N01',
    loadPlan: '100102010528', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 64, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  // ── Load Plan: 100102010531 (Subtotal: 149) ──
  {
    machine: 'HTRIMC02', machineDesc: 'Trimming Machine 02', node: 'N02',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.50MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 34, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC02', machineDesc: 'Trimming Machine 02', node: 'N02',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.60MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 4, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Matt',
    grade: '', specialMaterial: '', loadQty: 4, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Streak',
    grade: '', specialMaterial: '', loadQty: 24, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC03', machineDesc: 'Trimming Machine 03', node: 'N03',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Suede',
    grade: '', specialMaterial: '', loadQty: 23, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '0.70MM', family: 'Laminate Standard', finishing: 'Super Suede',
    grade: '', specialMaterial: '', loadQty: 24, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: '1.00MM', family: 'Laminate Standard', finishing: 'Nuback Leather',
    grade: '', specialMaterial: '', loadQty: 10, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  },
  {
    machine: 'HTRIMC04', machineDesc: 'Trimming Machine 04', node: 'N04',
    loadPlan: '100102010531', size: 'AA', sizeDesc: '1220 X 2440',
    thickness: 'MIX THICKNESS', family: 'Total Waste', finishing: 'No Finish / Gangue Pressed',
    grade: '', specialMaterial: '', loadQty: 26, balanceQty: 0,
    actualQty: 0, defectedQty: 0, thicknessQty: 0, breakdown: null
  }
];

// ============================================
// Sample Manpower — only 1 row as specified
// ============================================
const SAMPLE_MANPOWER = [
  {
    machine: 'HTRIMC01',
    machineDesc: '',
    employeeId: 'S071',
    employeeName: 'Satish Chand',
    hours: 8,
    remarks: ''
  }
];
