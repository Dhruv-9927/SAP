// ============================================
// Sample Data for Prototype — Updated with real values
// ============================================

const SAMPLE_DATA = {
  // FAMILY Dropdown — 14 values
  familyValues: [
    '',
    'Compact Standard',
    'Laminate Standard',
    'Laminate Postforming',
    'Laminate MR Plus',
    'Laminate Chalk Board',
    'Laminate Meta Foil',
    'Softy Standard',
    'Laminate Unicolor',
    'Laminate Decoliner',
    'Fire Resist Std Exterior Grade Both Side',
    'Laminate Door Skin',
    'Laminate Marker',
    'Compact Std Exterior Grade One Side',
    'Total Waste'
  ],

  // FINISHING Dropdown — 27 values
  finishingValues: [
    '',
    'Suede',
    'Hi Gloss',
    'Matt',
    'Tuff Gloss',
    'Glossy',
    'Streak',
    'Gemstone',
    'Feathertouch',
    'Wave',
    'Linen',
    'Horizon',
    'Bark',
    'Vertiline',
    'Valley',
    'Reckon',
    'Nuback Leather',
    'Super Suede',
    'Micro Line',
    'Galactic',
    'Venza',
    'Pearl',
    'Grains',
    'Cement',
    'Veneer',
    'Fine Wood',
    'Pebble Touch',
    'No Finish / Gangue Pressed'
  ],

  // SIZE dropdown — 2 options
  sizeValues: ['', 'AA', 'AC'],

  // SIZE → Size Description auto-mapping
  sizeDescriptionMap: {
    'AA': '1220 X 2440',
    'AC': '1245 X 2464'
  },

  // THICKNESS values — 12 options
  thicknessValues: [
    '',
    '0.50MM',
    '0.60MM',
    '0.70MM',
    '0.80MM',
    '0.90MM',
    '1.00MM',
    '1.20MM',
    '1.50MM',
    '6.00MM',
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
// Each load plan restricts Family, Size, Thickness & Finishing
// ============================================
const LOAD_PLAN_CONFIG = {
  '100101014175': {
    families: ['Laminate Standard', 'Laminate MR Plus', 'Laminate Postforming', 'Laminate Chalk Board'],
    sizes: ['AA', 'AC'],
    thicknesses: ['0.60MM', '0.70MM', '0.80MM', '0.90MM', '1.00MM', '1.20MM', '1.50MM', 'MIX THICKNESS'],
    finishings: ['Suede', 'Hi Gloss', 'Matt', 'Tuff Gloss', 'Glossy', 'Streak', 'Feathertouch', 'Wave', 'Linen', 'Horizon', 'Vertiline', 'Nuback Leather', 'Super Suede', 'No Finish / Gangue Pressed']
  },
  '100101014176': {
    families: ['Laminate Standard', 'Laminate Chalk Board'],
    sizes: ['AA'],
    thicknesses: ['0.60MM', '0.70MM', '0.80MM'],
    finishings: ['Glossy', 'Feathertouch', 'Wave', 'Suede']
  },
  '100106013063': {
    families: ['Compact Standard', 'Total Waste'],
    sizes: ['AA'],
    thicknesses: ['6.00MM', '12.00MM', '18.00MM', 'MIX THICKNESS'],
    finishings: ['Suede', 'Matt', 'No Finish / Gangue Pressed', 'Nuback Leather', 'Super Suede', 'Streak']
  },
  '100106010544': {
    families: ['Compact Standard'],
    sizes: ['AA'],
    thicknesses: ['12.00MM'],
    finishings: ['Suede']
  },
  '100101010528': {
    families: ['Laminate Standard'],
    sizes: ['AA'],
    thicknesses: ['0.80MM', '1.00MM'],
    finishings: ['Suede', 'Matt']
  },
  '100101014544': {
    families: ['Laminate Standard', 'Laminate MR Plus'],
    sizes: ['AA'],
    thicknesses: ['0.60MM', '0.70MM', '0.80MM', '1.00MM'],
    finishings: ['Suede', 'Matt', 'Glossy']
  },
  '100101014198': {
    families: ['Laminate Standard', 'Laminate Chalk Board'],
    sizes: ['AA'],
    thicknesses: ['0.60MM', '0.70MM', '0.80MM', '1.00MM'],
    finishings: ['Suede', 'Matt', 'Glossy', 'Tuff Gloss']
  }
};

// ============================================
// Sample Lines rows — top 12 from real data
// Grouping: Load Plan No + Size + Thickness + Family + Finish + Grade = 1 row
// ============================================
const SAMPLE_LINES = [
  {
    machine: 'HTRIMC01',
    machineDesc: 'Trimming Machine 01',
    node: 'N01',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.60MM',
    family: 'Laminate Standard',
    finishing: 'Suede',
    grade: 'A',
    specialMaterial: '',
    loadQty: 141,
    balanceQty: 0,
    actualQty: 43,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC01',
    machineDesc: 'Trimming Machine 01',
    node: 'N01',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.70MM',
    family: 'Laminate Standard',
    finishing: 'Glossy',
    grade: 'A',
    specialMaterial: '',
    loadQty: 40,
    balanceQty: 0,
    actualQty: 20,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC02',
    machineDesc: 'Trimming Machine 02',
    node: 'N02',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '1.00MM',
    family: 'Laminate MR Plus',
    finishing: 'Tuff Gloss',
    grade: 'A',
    specialMaterial: '',
    loadQty: 99,
    balanceQty: 0,
    actualQty: 94,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC02',
    machineDesc: 'Trimming Machine 02',
    node: 'N02',
    loadPlan: '100101014176',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.60MM',
    family: 'Laminate Standard',
    finishing: 'Glossy',
    grade: 'B',
    specialMaterial: '',
    loadQty: 86,
    balanceQty: 0,
    actualQty: 2,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC03',
    machineDesc: 'Trimming Machine 03',
    node: 'N03',
    loadPlan: '100106013063',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '12.00MM',
    family: 'Compact Standard',
    finishing: 'Suede',
    grade: 'A',
    specialMaterial: '',
    loadQty: 10,
    balanceQty: 0,
    actualQty: 10,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC03',
    machineDesc: 'Trimming Machine 03',
    node: 'N03',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.80MM',
    family: 'Laminate Standard',
    finishing: 'Matt',
    grade: 'A',
    specialMaterial: '',
    loadQty: 65,
    balanceQty: 0,
    actualQty: 50,
    defectedQty: 2,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC04',
    machineDesc: 'Trimming Machine 04',
    node: 'N04',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.90MM',
    family: 'Laminate Postforming',
    finishing: 'Hi Gloss',
    grade: 'A',
    specialMaterial: '',
    loadQty: 120,
    balanceQty: 0,
    actualQty: 115,
    defectedQty: 3,
    thicknessQty: 1,
    breakdown: {
      timeIn: '10:30',
      timeOut: '11:00',
      totalHours: '0:30',
      remark: 'Blade change'
    }
  },
  {
    machine: 'HTRIMC04',
    machineDesc: 'Trimming Machine 04',
    node: 'N04',
    loadPlan: '100101014176',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.70MM',
    family: 'Laminate Standard',
    finishing: 'Feathertouch',
    grade: 'B',
    specialMaterial: '',
    loadQty: 55,
    balanceQty: 0,
    actualQty: 48,
    defectedQty: 1,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC05',
    machineDesc: 'Trimming Machine 05',
    node: 'N05',
    loadPlan: '100106013063',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '18.00MM',
    family: 'Compact Standard',
    finishing: 'Matt',
    grade: 'A',
    specialMaterial: '',
    loadQty: 25,
    balanceQty: 0,
    actualQty: 22,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC05',
    machineDesc: 'Trimming Machine 05',
    node: 'N05',
    loadPlan: '100101014175',
    size: 'AC',
    sizeDesc: '1245 X 2464',
    thickness: '1.00MM',
    family: 'Laminate MR Plus',
    finishing: 'Streak',
    grade: 'A',
    specialMaterial: '',
    loadQty: 78,
    balanceQty: 0,
    actualQty: 70,
    defectedQty: 4,
    thicknessQty: 2,
    breakdown: null
  },
  {
    machine: 'HTRIMC06',
    machineDesc: 'Trimming Machine 06',
    node: 'N06',
    loadPlan: '100101014176',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.80MM',
    family: 'Laminate Chalk Board',
    finishing: 'Glossy',
    grade: 'A',
    specialMaterial: '',
    loadQty: 30,
    balanceQty: 0,
    actualQty: 28,
    defectedQty: 0,
    thicknessQty: 0,
    breakdown: null
  },
  {
    machine: 'HTRIMC06',
    machineDesc: 'Trimming Machine 06',
    node: 'N06',
    loadPlan: '100101014175',
    size: 'AA',
    sizeDesc: '1220 X 2440',
    thickness: '0.60MM',
    family: 'Laminate Standard',
    finishing: 'Wave',
    grade: 'B',
    specialMaterial: '',
    loadQty: 42,
    balanceQty: 0,
    actualQty: 38,
    defectedQty: 1,
    thicknessQty: 0,
    breakdown: null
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
