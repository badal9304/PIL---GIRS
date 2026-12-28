// GIRS shared master data: Charge Master and Tariff Set-up records, read by every screen that needs them
// (Charge Master, Tariff Set-up, Manual Invoice). Each screen saves its own edits in localStorage; readers merge those
// with the seed so new seed records still appear.
(function () {
const cmGrp = (t) => t === 'DT' ? 'D&D' : t === 'MS' ? 'Others' : 'Freight';
const CM_MANUAL = ['CDEP', 'ADMF', 'VINS', 'TPB', 'MSC'];
// code, name, type, rev, applying, pay, rep, own, gl, auto
const CM_SEED = [
  ['OFT', 'BASIC OCEAN FREIGHT', 'TF', '1', '2', 'O', 'OFT', 'TRD', '411111', 'Y'],
  ['BAF', 'BUNKER ADJUSTMENT FACTOR', 'SC', '1', '2', 'O', 'BAF', 'TRD', '411121', 'Y'],
  ['LSS', 'LOW SULPHUR SURCHARGE', 'SC', '1', '2', 'O', 'LSS', 'TRD', '411122', 'Y'],
  ['CAF', 'CURRENCY ADJUSTMENT FACTOR', 'SC', '1', '2', 'O', 'CAF', 'TRD', '411123', 'Y'],
  ['PSS', 'PEAK SEASON SURCHARGE', 'SC', '1', '2', 'O', 'PSS', 'TRD', '411124', 'Y'],
  ['EBS', 'EMERGENCY BUNKER SURCHARGE', 'SC', '1', '2', 'O', 'EBS', 'TRD', '411125', 'Y'],
  ['WRS', 'WAR RISK SURCHARGE', 'SC', '1', '2', 'O', 'WRS', 'TRD', '411126', 'N'],
  ['OWS', 'OVERWEIGHT SURCHARGE', 'SC', '1', '3', 'O', 'OWS', 'TRD', '411131', 'Y'],
  ['CSF', 'CARRIER SECURITY FEE', 'SC', '1', '1', 'O', 'CSF', 'TRD', '411141', 'Y'],
  ['THO', 'ORIGIN TERMINAL HANDLING', 'OC', '2', '4', 'P', 'THC', 'LOC', '412111', 'Y'],
  ['THD', 'DESTINATION TERMINAL HANDLING', 'DC', '2', '5', 'C', 'THC', 'LOC', '412112', 'Y'],
  ['SEA', 'SEAL FEE', 'OC', '2', '3', 'P', 'SEA', 'LOC', '412121', 'Y'],
  ['ISP', 'ISPS SECURITY CHARGE', 'OC', '2', '3', 'P', 'ISP', 'LOC', '412131', 'Y'],
  ['LOL', 'LIFT ON / LIFT OFF', 'DC', '2', '3', 'C', 'LOL', 'LOC', '412141', 'Y'],
  ['DOC', 'DOCUMENTATION FEE', 'OC', '3', '1', 'P', 'DOC', 'DOC', '413111', 'Y'],
  ['DDF', 'DESTINATION DOCUMENTATION FEE', 'DC', '3', '1', 'C', 'DOC', 'DOC', '413112', 'Y'],
  ['BLF', 'B/L AMENDMENT FEE', 'MS', '3', '1', 'P', 'BLF', 'DOC', '413121', 'N'],
  ['ENS', 'ENS FILING FEE', 'MS', '3', '1', 'P', 'ENS', 'DOC', '413131', 'N'],
  ['AMS', 'AMS FILING FEE', 'MS', '3', '1', 'P', 'AMS', 'DOC', '413132', 'N'],
  ['DEM', 'DEMURRAGE', 'DT', '2', '3', 'C', 'DEM', 'EQM', '414111', 'N'],
  ['DET', 'DETENTION', 'DT', '2', '3', 'C', 'DET', 'EQM', '414112', 'N'],
  ['PLG', 'REEFER PLUG-IN CHARGE', 'DT', '2', '3', 'C', 'PLG', 'EQM', '414121', 'N'],
  ['CLN', 'CONTAINER CLEANING FEE', 'DC', '2', '3', 'C', 'CLN', 'EQM', '414131', 'N'],
  // manual invoicing charges (SRS Manual Invoice: Container Deposit, Administrative Fee, Vessel Inspection, Third-Party Billing) · sample codes
  ['CDEP', 'CONTAINER DEPOSIT', 'MS', '3', '3', 'P', 'CDEP', 'EQM', '419101', 'Y'],
  ['ADMF', 'ADMINISTRATIVE FEE', 'MS', '3', '1', 'P', 'ADMF', 'DOC', '419102', 'Y'],
  ['VINS', 'VESSEL INSPECTION CHARGE', 'MS', '3', '1', 'P', 'VINS', 'TRD', '419103', 'N'],
  ['TPB', 'THIRD-PARTY BILLING', 'MS', '3', '1', 'P', 'TPB', 'TRD', '419104', 'N'],
  ['MSC', 'MISCELLANEOUS CHARGE', 'MS', '3', '1', 'P', 'MSC', 'TRD', '419999', 'N']
];
const CM_ALIAS = { OFT: [['CN', 'SHA', 'China Ocean Freight']], BAF: [['CN', 'SHA', 'China Bunker Surcharge']], THO: [['SG', 'SIN', 'Terminal Handling Charge']], DOC: [['IN', 'NSA', 'Documentation Charges']] };
// Ownership is LMS (comes from LMS) or Local (GIRS). Older sample codes: LOC → Local (GIRS), the rest → LMS.
const cmOwn = (v) => v === 'Local (GIRS)' || v === 'LOC' ? 'Local (GIRS)' : 'LMS';
const cmBuild = () => CM_SEED.map((r, i) => ({
  code: r[0], name: r[1], type: r[2], grp: cmGrp(r[2]), rev: r[3], app: r[4], pay: r[5], rep: r[6], own: cmOwn(r[7]), gl: r[8], auto: r[9],
  alias: (CM_ALIAS[r[0]] || []).map((a) => a.slice()), manual: CM_MANUAL.includes(r[0]), svc: '',
  rd: r[2] === 'OC' || r[2] === 'DC' || r[2] === 'DT' ? { cy: true, cfs: true, door: false, tackle: false, na: false } : { cy: true, cfs: true, door: true, tackle: true, na: true },
  local: r[7] === 'LOC' ? 'Y' : 'N', office: r[7] === 'LOC' ? 'SIN' : 'N/AP', vvd1: r[7] === 'TRD' ? 'Y' : 'N', vvd2: r[7] === 'TRD' ? 'Y' : 'N',
  seq: String(i + 1), del: 'N'
}));

const ROW = (o) => Object.assign({ pct: '', amt: '', cur: '', basis: 'Individual', codes: [], from: '', to: '', act: true }, o);
const TF_SEED = [
  { id: 'f1', code: 'TRF-SG000101', cc: 'SG', city: 'Singapore', port: 'SGSIN - Singapore', cust: '', cat: 'Documentation Fee', type: 'Fixed Amount', chg: 'DOC', gfs: 'GFS-DOC-01', status: 'Active', ver: 2,
    rows: [ROW({ amt: '50.00', cur: 'SGD', from: '2026-01-01', act: true }), ROW({ amt: '45.00', cur: 'SGD', from: '2025-01-01', to: '2025-12-31', act: false })], by: 'jdoe 12-Nov-2026 10:02', mod: 'asmith 28-Nov-2026 16:40' },
  { id: 'f2', code: 'TRF-SG000102', cc: 'SG', city: 'Singapore', port: '', cust: 'SG0001 - SG Exports', cat: 'Surcharge', type: 'Percentage', chg: 'EBS', gfs: 'GFS-SUR-01', status: 'Active', ver: 1,
    rows: [ROW({ pct: '2.00', basis: 'Sum of Specific Charge Codes', codes: ['OFT', 'BAF', 'THO'], from: '2026-01-01', to: '2026-12-31' })], by: 'jdoe 03-Oct-2026 09:15', mod: 'jdoe 03-Oct-2026 09:15' },
  { id: 'f3', code: 'TRF-MY000040', cc: 'MY', city: 'Port Klang', port: 'MYPKG - Port Klang', cust: '', cat: 'Local Charges', type: 'Per Unit', chg: 'SEA', gfs: 'GFS-LOC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '35.00', cur: 'MYR', from: '2026-03-01' })], by: 'mtan 01-Mar-2026 11:20', mod: 'mtan 01-Mar-2026 11:20' },
  { id: 'f4', code: 'TRF-IN000123', cc: 'IN', city: 'Mumbai', port: 'INNSA - Nhava Sheva', cust: '', cat: 'Documentation Fee', type: 'Hybrid (higher of)', chg: 'BLF', gfs: 'GFS-BLF-01', status: 'Pending Approval', ver: 3,
    rows: [ROW({ pct: '1.50', amt: '500.00', cur: 'INR', basis: 'Sum of Invoice Total before Tax', from: '2026-12-01' }), ROW({ amt: '450.00', cur: 'INR', from: '2026-01-01', to: '2026-11-30' })], by: 'rkumar 12-Nov-2026 10:02', mod: 'rkumar 28-Nov-2026 16:40' },
  { id: 'f5', code: 'TRF-IN000124', cc: 'IN', city: 'Chennai', port: 'INMAA - Chennai', cust: 'IN0098 - IN Imports', cat: 'Discount / Incentive', type: 'Percentage', chg: 'THD', gfs: 'GFS-LOC-01', status: 'Draft', ver: 1,
    rows: [ROW({ pct: '5.00', basis: 'Individual', from: '2027-01-01' })], by: 'rkumar 29-Nov-2026 14:05', mod: 'rkumar 29-Nov-2026 14:05' },
  { id: 'f6', code: 'TRF-TH000018', cc: 'TH', city: 'Laem Chabang', port: 'THLCH - Laem Chabang', cust: '', cat: 'Statutory Levy', type: 'Hybrid (lower of)', chg: 'ISP', gfs: 'GFS-LOC-01', status: 'Active', ver: 1,
    rows: [ROW({ pct: '0.50', amt: '1500.00', cur: 'THB', basis: 'Sum of Invoice Total before Tax', from: '2026-01-01' })], by: 'skwan 05-Jan-2026 08:40', mod: 'skwan 05-Jan-2026 08:40' },
  { id: 'f7', code: 'TRF-TH000019', cc: 'TH', city: 'Bangkok', port: '', cust: 'TH00071 - Andaman Bay Traders', cat: 'Penalty', type: 'Fixed Amount', chg: 'MSC', gfs: 'GFS-MSC-01', status: 'In-Active', ver: 2,
    rows: [ROW({ amt: '2000.00', cur: 'THB', from: '2025-01-01', to: '2025-12-31', act: false })], by: 'skwan 10-Jan-2025 13:10', mod: 'skwan 02-Jan-2026 09:00' },
  { id: 'f8', code: 'TRF-MY000041', cc: 'MY', city: 'Penang', port: 'MYPEN - Penang', cust: '', cat: 'Admin Fee', type: 'Percentage', chg: 'DEM', gfs: 'GFS-DND-01', status: 'Active', ver: 1,
    rows: [ROW({ pct: '3.00', basis: 'Individual', from: '2026-06-01' })], by: 'mtan 25-May-2026 16:30', mod: 'mtan 25-May-2026 16:30' },
  // tariffs for the manual invoicing charges (sample): Container Deposit per container, Administrative Fee per B/L
  { id: 'f9', code: 'TRF-IN000125', cc: 'IN', city: 'Mumbai', port: 'INNSA - Nhava Sheva', cust: '', cat: 'Local Charges', type: 'Per Unit', chg: 'CDEP', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '15000.00', cur: 'INR', from: '2026-01-01' })], by: 'rkumar 02-Dec-2026 10:00', mod: 'rkumar 02-Dec-2026 10:00' },
  { id: 'f10', code: 'TRF-MY000042', cc: 'MY', city: 'Port Klang', port: 'MYPKG - Port Klang', cust: '', cat: 'Local Charges', type: 'Per Unit', chg: 'CDEP', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '800.00', cur: 'MYR', from: '2026-01-01' })], by: 'mtan 02-Dec-2026 10:05', mod: 'mtan 02-Dec-2026 10:05' },
  { id: 'f11', code: 'TRF-CN000001', cc: 'CN', city: 'Shanghai', port: 'CNSHA - Shanghai', cust: '', cat: 'Local Charges', type: 'Per Unit', chg: 'CDEP', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '2000.00', cur: 'CNY', from: '2026-01-01' })], by: 'lwei 02-Dec-2026 10:10', mod: 'lwei 02-Dec-2026 10:10' },
  { id: 'f12', code: 'TRF-SG000103', cc: 'SG', city: 'Singapore', port: '', cust: '', cat: 'Admin Fee', type: 'Fixed Amount', chg: 'ADMF', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '50.00', cur: 'SGD', from: '2026-01-01' })], by: 'jdoe 02-Dec-2026 10:15', mod: 'jdoe 02-Dec-2026 10:15' },
  { id: 'f13', code: 'TRF-IN000126', cc: 'IN', city: '', port: '', cust: '', cat: 'Admin Fee', type: 'Fixed Amount', chg: 'ADMF', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '1500.00', cur: 'INR', from: '2026-01-01' })], by: 'rkumar 02-Dec-2026 10:20', mod: 'rkumar 02-Dec-2026 10:20' },
  { id: 'f14', code: 'TRF-MY000043', cc: 'MY', city: '', port: '', cust: '', cat: 'Admin Fee', type: 'Fixed Amount', chg: 'ADMF', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '60.00', cur: 'MYR', from: '2026-01-01' })], by: 'mtan 02-Dec-2026 10:25', mod: 'mtan 02-Dec-2026 10:25' },
  { id: 'f15', code: 'TRF-TH000020', cc: 'TH', city: '', port: '', cust: '', cat: 'Admin Fee', type: 'Fixed Amount', chg: 'ADMF', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '1000.00', cur: 'THB', from: '2026-01-01' })], by: 'skwan 02-Dec-2026 10:30', mod: 'skwan 02-Dec-2026 10:30' },
  { id: 'f16', code: 'TRF-CN000002', cc: 'CN', city: '', port: '', cust: '', cat: 'Admin Fee', type: 'Fixed Amount', chg: 'ADMF', gfs: 'GFS-MSC-01', status: 'Active', ver: 1,
    rows: [ROW({ amt: '300.00', cur: 'CNY', from: '2026-01-01' })], by: 'lwei 02-Dec-2026 10:35', mod: 'lwei 02-Dec-2026 10:35' }
];

const load = (key) => { try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
const merge = (saved, seed, id) => { if (!saved || !saved.length) return seed; const have = {}; saved.forEach((r) => { have[r[id]] = 1; }); return saved.concat(seed.filter((r) => !have[r[id]])); };
// ---- Offices (from Office Master; sample subset) · code, name, country, currency, port (3-letter) for branch offices, parent
const OFFICES = [
  ['SG01', 'PIL Singapore', 'SG', 'SGD', '', ''], ['SG01-01', 'Tanjong Pagar', 'SG', 'SGD', 'SIN', 'SG01'], ['SG01-02', 'Keppel', 'SG', 'SGD', 'SIN', 'SG01'], ['SG01-03', 'Brani', 'SG', 'SGD', 'SIN', 'SG01'],
  ['SG01-04', 'Pasir Panjang', 'SG', 'SGD', 'SIN', 'SG01'], ['SG01-05', 'Tuas Port', 'SG', 'SGD', 'SIN', 'SG01'],
  ['MY01', 'MSC Malaysia', 'MY', 'MYR', '', ''], ['MY01-01', 'Port Klang', 'MY', 'MYR', 'PKG', 'MY01'], ['MY01-02', 'Penang', 'MY', 'MYR', 'PEN', 'MY01'], ['MY01-03', 'Tanjung Pelepas', 'MY', 'MYR', 'TPP', 'MY01'],
  ['IN01', 'PIL India', 'IN', 'INR', '', ''], ['IN01-01', 'Nhava Sheva', 'IN', 'INR', 'NSA', 'IN01'], ['IN01-02', 'Mundra', 'IN', 'INR', 'MUN', 'IN01'], ['IN01-03', 'Chennai', 'IN', 'INR', 'MAA', 'IN01'],
  ['IN01-04', 'Kolkata', 'IN', 'INR', 'CCU', 'IN01'], ['IN01-05', 'Tuticorin', 'IN', 'INR', 'TUT', 'IN01'], ['IN01-06', 'Tughlakabad ICD', 'IN', 'INR', 'TKD', 'IN01'],
  ['CN01', 'PIL Shanghai', 'CN', 'CNY', 'SHA', ''], ['CN01-01', 'Waigaoqiao', 'CN', 'CNY', 'SHA', 'CN01'], ['CN01-02', 'Yangshan', 'CN', 'CNY', 'SHA', 'CN01'], ['CN02', 'PIL Ningbo', 'CN', 'CNY', 'NGB', '']
].map(([code, name, cc, cur, port, parent]) => ({ code, name, cc, cur, port, parent }));
const office = (code) => OFFICES.find((o) => o.code === code) || null;
// offices under a chosen office (itself and its sub-offices) · search by office covers the whole branch of the hierarchy
const officeScope = (code) => OFFICES.filter((o) => o.code === code || o.parent === code).map((o) => o.code);

// ---- Local charges: an LMS charge set up for an office, with its own name and rating (sample)
const LC = (id, chg, off, name, rating) => ({ id, chg, off, name, rating });
const LC_SEED = [
  LC('lc1', 'OFT', 'CN01', 'China Ocean Freight', 'Auto'), LC('lc2', 'BAF', 'CN01', 'China Bunker Surcharge', 'Auto'),
  LC('lc3', 'DOC', 'SG01', 'Documentation Fee', 'Auto'), LC('lc4', 'DOC', 'IN01', 'Documentation Charges', 'Auto'),
  LC('lc5', 'ISP', 'MY01-01', 'ISPS Security Charge', 'Auto'), LC('lc6', 'SEA', 'IN01', 'Seal Fee', 'Auto'),
  LC('lc7', 'CDEP', 'IN01', 'Container Deposit', 'Manual'), LC('lc8', 'ADMF', 'MY01', 'Administrative Fee', 'Manual'), LC('lc9', 'ADMF', 'SG01', 'Admin Fee', 'Manual'),
  LC('lc10', 'CDEP', 'CN01', 'Container Deposit', 'Manual'), LC('lc11', 'VINS', 'SG01', 'Vessel Inspection Charge', 'Manual')
].concat(['SG01-01', 'SG01-02', 'SG01-03', 'SG01-04', 'SG01-05', 'MY01-01', 'MY01-02', 'MY01-03', 'IN01-01', 'IN01-02', 'IN01-03', 'IN01-04', 'IN01-05', 'CN01-01', 'CN01-02']
  .map((o, i) => LC('lct' + (i + 1), 'THO', o, 'Terminal Handling Charge · ' + office(o).name, 'Auto')));
const localCharges = () => merge(load('girs.lc.v1'), LC_SEED, 'id').filter((x) => !x.del);

// ---- Tariffs: how GIRS calculates a local charge · one tariff per validity period (sample)
// type: Percentage | Fixed amount | Per unit · basis: Charge code | Invoice amount (Percentage), Per B/L | Per container (Per unit)
const Y = (n, m, d) => [String(2000 + n), String(m).padStart(2, '0'), String(d).padStart(2, '0')].join('-');
const TF2 = (id, code, lc, type, val, basis, basisChg, from, to, status, by) => ({ id, code, lc, type, val, basis, basisChg, from, to, status, by, mod: by });
const TF2_SEED = [
  TF2('t1', 'TRF-SG000101', 'lc3', 'Fixed Amount', '45.00', '', '', Y(25, 1, 1), Y(25, 12, 31), 'Active', 'jdoe 10-Jan-2025 10:02'),
  TF2('t2', 'TRF-SG000102', 'lc3', 'Fixed Amount', '50.00', '', '', Y(26, 1, 1), '', 'Active', 'asmith 28-Nov-2025 16:40'),
  TF2('t3', 'TRF-SG000103', 'lc3', 'Fixed Amount', '55.00', '', '', Y(27, 7, 1), '', 'Draft', 'asmith 20-Dec-2026 11:05'),
  TF2('t4', 'TRF-IN000101', 'lc4', 'Fixed Amount', '1500.00', '', '', Y(26, 1, 1), '', 'Active', 'rkumar 02-Dec-2025 10:20'),
  TF2('t5', 'TRF-MY000101', 'lc5', 'Per Unit', '30.00', 'Per Container', '', Y(25, 3, 1), Y(26, 2, 28), 'Active', 'mtan 01-Mar-2025 11:20'),
  TF2('t6', 'TRF-MY000102', 'lc5', 'Per Unit', '35.00', 'Per Container', '', Y(26, 3, 1), '', 'Active', 'mtan 25-Feb-2026 16:30'),
  TF2('t7', 'TRF-IN000102', 'lc6', 'Per Unit', '500.00', 'Per Container', '', Y(26, 1, 1), '', 'Active', 'rkumar 05-Jan-2026 09:10'),
  TF2('t8', 'TRF-IN000103', 'lc7', 'Per Unit', '15000.00', 'Per Container', '', Y(26, 1, 1), '', 'Active', 'rkumar 02-Dec-2025 10:00'),
  TF2('t9', 'TRF-MY000103', 'lc8', 'Fixed Amount', '60.00', '', '', Y(26, 1, 1), '', 'Active', 'mtan 02-Dec-2025 10:25'),
  TF2('t10', 'TRF-SG000104', 'lc9', 'Fixed Amount', '50.00', '', '', Y(26, 1, 1), '', 'Active', 'jdoe 02-Dec-2025 10:15'),
  TF2('t11', 'TRF-CN000101', 'lc10', 'Per Unit', '2000.00', 'Per Container', '', Y(26, 1, 1), '', 'Active', 'lwei 02-Dec-2025 10:10'),
  TF2('t12', 'TRF-CN000102', 'lc2', 'Percentage', '5.00', 'Charge Code', 'OFT', Y(27, 7, 1), '', 'Draft', 'lwei 22-Dec-2026 14:05'),
  TF2('t13', 'TRF-SG000105', 'lct1', 'Per Unit', '120.00', 'Per Container', '', Y(26, 1, 1), '', 'Active', 'jdoe 03-Jan-2026 09:00'),
  TF2('t14', 'TRF-IN000104', 'lct9', 'Per Unit', '7500.00', 'Per Container', '', Y(26, 1, 1), '', 'Active', 'rkumar 03-Jan-2026 09:30')
];
const tariffs2 = () => merge(load('girs.tariff.v2'), TF2_SEED, 'id').filter((x) => !x.del);
const todayISO = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
// where a tariff stands today: Draft, Upcoming, Current or Past
const tariffState = (t, today) => { today = today || todayISO(); if (t.status === 'Draft') return 'Draft'; if (t.status === 'Inactive') return 'Inactive'; if (t.from && t.from > today) return 'Upcoming'; if (t.to && t.to < today) return 'Past'; return 'Current'; };

const charges = () => merge(load('girs.cm2'), cmBuild(), 'code').map((r) => Object.assign({}, r, { grp: r.grp || cmGrp(r.type), own: cmOwn(r.own) }));
const tariffs = () => merge(load('girs.tariff.v1'), TF_SEED, 'id');
// the current tariff of a charge in a country (the branch office for the port first, then any office in the country); fixed amount or per unit only
const tariffFor = (cc, code, port) => {
  const P3 = String(port || '').slice(2), T = tariffs2(), L = localCharges().filter((l) => l.chg === code && office(l.off) && office(l.off).cc === cc);
  L.sort((a, b) => ((office(b.off).port === P3) ? 1 : 0) - ((office(a.off).port === P3) ? 1 : 0));
  for (const l of L) { const t = T.find((x) => x.lc === l.id && tariffState(x) === 'Current' && (x.type === 'Fixed Amount' || x.type === 'Per Unit')); if (t) return { code: t.code, amt: +t.val, cur: office(l.off).cur, type: t.type }; }
  return null;
};
// local name of a charge for a country / port (Charge Master · Local charges)
const aliasFor = (c, cc, port3) => { const L = localCharges().filter((l) => l.chg === c.code && office(l.off) && office(l.off).cc === cc); const a = L.find((l) => office(l.off).port === port3) || L.find((l) => !office(l.off).parent) || L[0]; return a ? a.name : ''; };
window.GirsMasters = { cmOwn, CM_SEED, CM_ALIAS, CM_MANUAL, cmBuild, cmGrp, ROW, TF_SEED, charges, tariffs, tariffFor, aliasFor, OFFICES, office, officeScope, LC_SEED, localCharges, TF2_SEED, tariffs2, tariffState, todayISO };
})();
