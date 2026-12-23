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
const cmBuild = () => CM_SEED.map((r, i) => ({
  code: r[0], name: r[1], type: r[2], grp: cmGrp(r[2]), rev: r[3], app: r[4], pay: r[5], rep: r[6], own: r[7], gl: r[8], auto: r[9],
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
const charges = () => merge(load('girs.cm2'), cmBuild(), 'code').map((r) => r.grp ? r : Object.assign({}, r, { grp: cmGrp(r.type) }));
const tariffs = () => merge(load('girs.tariff.v1'), TF_SEED, 'id');
// the tariff for a charge in a country (port-specific first, then country-wide), active today; fixed amount or per unit only
const tariffFor = (cc, code, port) => {
  const today = new Date().toISOString().slice(0, 10), P = String(port || '');
  const ok = tariffs().filter((t) => t.cc === cc && t.chg === code && t.status === 'Active' && !t.cust && (t.type === 'Fixed Amount' || t.type === 'Per Unit') && (!t.port || (P && t.port.indexOf(P) === 0)));
  ok.sort((a, b) => (b.port ? 1 : 0) - (a.port ? 1 : 0));
  for (const t of ok) { const r = (t.rows || []).filter((x) => x.act !== false && x.amt && (!x.from || x.from <= today) && (!x.to || x.to >= today)).sort((a, b) => (b.from || '').localeCompare(a.from || ''))[0]; if (r) return { code: t.code, amt: +r.amt, cur: r.cur, type: t.type }; }
  return null;
};
// alias name of a charge for a country / port (Charge Master · Charge Alias)
const aliasFor = (c, cc, port3) => { const a = (c.alias || []).find((x) => x[0] === cc && (!x[1] || x[1] === port3)) || (c.alias || []).find((x) => x[0] === cc); return a ? a[2] : ''; };
window.GirsMasters = { CM_SEED, CM_ALIAS, CM_MANUAL, cmBuild, cmGrp, ROW, TF_SEED, charges, tariffs, tariffFor, aliasFor };
})();
