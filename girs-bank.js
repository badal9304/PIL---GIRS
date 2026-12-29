/* GIRS Bank Accounts data, shared by the Bank Accounts screen and Office Master's Bank accounts tab (one set of accounts). Sample data. */
(function () {
'use strict';
// Bank Accounts — PIL's own bank accounts. Each belongs to an office and is printed on one or more invoice types (purposes).
// per currency. Sample data.
const BM_COUNTRY = { SG: 'Singapore', MY: 'Malaysia', IN: 'India', TH: 'Thailand', SA: 'Saudi Arabia', MX: 'Mexico', CN: 'China', HK: 'Hong Kong', DJ: 'Djibouti', TG: 'Togo' };
const BM_CCY = ['SGD', 'USD', 'MYR', 'INR', 'THB', 'SAR', 'MXN', 'CNY', 'EUR', 'HKD', 'DJF', 'XOF'];
const BM_ENT = ['PIL', 'MELL', 'MSC'];
// Offices are Office Master offices (SG01, MY01-01 …). LCH, JED and ZLO have no office in Office Master yet (sample data).
const BM_OFF = { SG01: 'Singapore · SG01', 'MY01-01': 'Malaysia · MY01-01 Port Klang', 'IN01-01': 'India · IN01-01 Nhava Sheva', 'IN01-03': 'India · IN01-03 Chennai', CN01: 'China · CN01 Shanghai', LCH: 'Thailand · LCH', JED: 'Saudi Arabia · JED', ZLO: 'Mexico · ZLO' };
const BM_TYPE = ['Current', 'Collection', 'Virtual'];
const BM_FMT = ['MT940', 'CAMT.053', 'CSV'];
const BM_STAT = ['Active', 'Inactive'];
// Purpose = the invoice type the account is printed on (GIRS handles receivables only). Madan review, Dec 2026.
// An office keeps 2 to 4 accounts; local currency vs USD is the account's currency.
const BM_PURP = [
  ['frt', 'Freight', 'Freight invoices'],
  ['dd', 'D&D', 'Detention & demurrage invoices'],
  ['misc', 'Miscellaneous', 'Miscellaneous invoices']
];
const BM_OFF_CC = { SG01: 'SG', 'MY01-01': 'MY', 'IN01-01': 'IN', 'IN01-03': 'IN', CN01: 'CN', LCH: 'TH', JED: 'SA', ZLO: 'MX' };
const BM_MAX = 4, BM_MIN = 2;
const BM_PL = Object.fromEntries(BM_PURP.map((p) => [p[0], p[1]]));
const BM_SECS = [
  ['Bank Identification', 'Which bank and branch holds the account?'],
  ['Account Details', 'Which account receives or pays the money?'],
  ['Usage & Assignment', 'Which office uses the account, and on which invoice types?'],
  ['Accounting & Integration', 'How is the account posted and reconciled?'],
  ['Record Control', 'Is the account active and for which period?']
];
const BM_KEYS = ['code', 'bank', 'branch', 'swift', 'local', 'country', 'city', 'addr', 'holder', 'acct', 'iban', 'ccy', 'type', 'ent', 'off', 'gl', 'cgl', 'gfs', 'fmt', 'st', 'from', 'to', 'org', 'carrier', 'brCode', 'pin', 'vat', 'tnc', 'ifsc'];
// Fields from the client sheet WF_Bank Master: Organization Type, Carrier, Branch Code, Tax Registration No (PIN No.), VAT No., T&C
const BM_ORG = ['Company', 'Customer'];
const BM_TNC = [
  'LATE COLLECTION FOR BILL OF LADING / LATE PAYMENT WILL BE CHARGED HKD 1,200 PER BILL OF LADING.',
  'FOR NON-HKG EXPORT, LATE CHARGE APPLIED 7 DAYS AFTER THE INVOICE ISSUED DATE.',
  'FOR HKG EXPORT, LATE CHARGE APPLIED 7 DAYS AFTER VESSEL SAILED.',
  'THEREAFTER, AN ADDITION OF HKD 1,200 PER BILL OF LADING / PER WEEK WILL BE CHARGED TILL THE PAYMENT SETTLED.',
  'HKD 1,000 HANDLING FEE WILL BE CHARGED FOR 1ST DISHONOURED CHEQUE. HANDLING FEE WILL BE INCREASED BY HKD 1,000 FOR EACH ADDITIONAL DISHONOURED CHEQUE AND CHEQUE CLEARANCE REQUIRED BEFORE BL RELEASE IF 2ND TIME OCCURS.',
  'WE RESERVE THE RIGHT TO REJECT ANY COMPANY CHEQUE FROM COMPANIES WITH DISHONOURED CHEQUE.',
  "FOR INBOUND SHIPMENT, CHEQUE OVER HKD 30,000 IS NOT ACCEPTABLE. PLEASE PAY BY CASHIER'S ORDER.",
  'PLEASE PAY IN FULL AND BANK CHARGES ARE FOR THE REMITTERS ACCOUNT.'
].join('\n');
const SG_A = ['Singapore', '12 Marina Boulevard, DBS Asia Central, Singapore 018982', 'Pacific International Lines (Pte) Ltd'];
const MY_A = ['Port Klang', 'Jalan Pelabuhan Utara, 42000 Port Klang, Selangor', 'PIL (Malaysia) Sdn Bhd'];
const IN_A = ['Mumbai', 'Maneckji Wadia Building, Nanik Motwani Marg, Fort, Mumbai 400001', 'PIL India Pvt Ltd'];
const TH_A = ['Chonburi', 'Sukhumvit Road, Thung Sukhla, Si Racha, Chonburi 20230', 'PIL (Thailand) Co., Ltd'];
const BM_SEED = [
  ['DBSSG01', 'DBS Bank Ltd', 'Marina Bay Financial Centre', 'DBSSSGSG', '7171', 'SG', SG_A[0], SG_A[1], SG_A[2], '003-912345-6', '', 'SGD', 'Collection', 'PIL', 'SG01', '101110', '651110', 'SG-DBS-SGD', 'CAMT.053', 'Active', '2024-01-01', '', 'Company', 'PIL', '003', 'P051101234A', 'M2-0012345-6', '', ''],
  ['DBSSG02', 'DBS Bank Ltd', 'Marina Bay Financial Centre', 'DBSSSGSG', '7171', 'SG', SG_A[0], SG_A[1], SG_A[2], '003-912350-1', '', 'SGD', 'Current', 'PIL', 'SG01', '101111', '651110', 'SG-DBS-SGD2', 'CAMT.053', 'Active', '2024-01-01', '', 'Company', 'PIL', '003', 'P051101234A', 'M2-0012345-6', '', ''],
  ['OCBCSG01', 'OCBC Bank', 'Chulia Street', 'OCBCSGSG', '7339', 'SG', SG_A[0], '65 Chulia Street, OCBC Centre, Singapore 049513', SG_A[2], '501-234567-001', '', 'SGD', 'Current', 'PIL', 'SG01', '101112', '651130', 'SG-OCBC-SGD', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '501', 'P051101234A', 'M2-0012345-6', '', ''],
  ['DBSSG03', 'DBS Bank Ltd', 'Marina Bay Financial Centre', 'DBSSSGSG', '7171', 'SG', SG_A[0], SG_A[1], SG_A[2], '003-912346-4', '', 'USD', 'Current', 'PIL', 'SG01', '101120', '651110', 'SG-DBS-USD', 'CAMT.053', 'Active', '2024-01-01', '', 'Company', 'PIL', '003', 'P051101234A', 'M2-0012345-6', '', ''],
  ['CITISG01', 'Citibank N.A.', 'Singapore Branch', 'CITISGSG', '7214', 'SG', SG_A[0], '8 Marina View, Asia Square Tower 1, Singapore 018960', SG_A[2], '0-104588-019', '', 'USD', 'Collection', 'PIL', 'SG01', '101130', '651120', 'SG-CITI-USD', 'MT940', 'Active', '2024-03-01', '', 'Company', 'PIL', '001', 'P051101234A', 'M2-0012345-6', '', ''],
  ['MBBMY01', 'Malayan Banking Berhad (Maybank)', 'Port Klang Branch', 'MBBEMYKL', '27', 'MY', MY_A[0], MY_A[1], MY_A[2], '5123-4560-0981', '', 'MYR', 'Collection', 'PIL', 'MY01-01', '102110', '652110', 'MY-MBB-MYR', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '514', 'C 1234567890', 'W10-1808-31000456', '', ''],
  ['CIMBMY01', 'CIMB Bank Berhad', 'Klang Branch', 'CIBBMYKL', '35', 'MY', MY_A[0], 'Jalan Tengku Kelana, 41000 Klang, Selangor', MY_A[2], '8001-2233-4455', '', 'MYR', 'Current', 'PIL', 'MY01-01', '102111', '652110', 'MY-CIMB-MYR', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '800', 'C 1234567890', 'W10-1808-31000456', '', ''],
  ['MBBMY02', 'Malayan Banking Berhad (Maybank)', 'Port Klang Branch', 'MBBEMYKL', '27', 'MY', MY_A[0], MY_A[1], MY_A[2], '5123-4560-1173', '', 'USD', 'Current', 'PIL', 'MY01-01', '102120', '652110', 'MY-MBB-USD', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '514', 'C 1234567890', 'W10-1808-31000456', '', ''],
  ['ICICIN01', 'ICICI Bank Ltd', 'Nhava Sheva Branch', 'ICICINBB', '', 'IN', 'Navi Mumbai', 'JNPT Township, Sheva, Navi Mumbai 400707', IN_A[2], '123405001122', '', 'INR', 'Virtual', 'PIL', 'IN01-01', '103130', '653120', 'IN-ICICI-INR', 'CSV', 'Active', '2025-04-01', '', 'Company', 'PIL', '001234', 'AABCP1234C', '27AABCP1234C1Z5', '', 'ICIC0001234'],
  ['HDFCIN01', 'HDFC Bank Ltd', 'Fort, Mumbai', 'HDFCINBB', '', 'IN', IN_A[0], IN_A[1], IN_A[2], '50200012345678', '', 'INR', 'Current', 'PIL', 'IN01-01', '103110', '653110', 'IN-HDFC-INR', 'CSV', 'Active', '2024-01-01', '', 'Company', 'PIL', '000060', 'AABCP1234C', '27AABCP1234C1Z5', '', 'HDFC0000060'],
  ['HDFCIN02', 'HDFC Bank Ltd', 'Fort, Mumbai', 'HDFCINBB', '', 'IN', IN_A[0], IN_A[1], IN_A[2], '50200098765432', '', 'USD', 'Current', 'PIL', 'IN01-01', '103120', '653110', 'IN-HDFC-USD', 'CSV', 'Active', '2024-01-01', '', 'Company', 'PIL', '000060', 'AABCP1234C', '27AABCP1234C1Z5', '', 'HDFC0000060'],
  ['BBLTH01', 'Bangkok Bank Public Company Ltd', 'Laem Chabang Branch', 'BKKBTHBK', '002', 'TH', TH_A[0], TH_A[1], TH_A[2], '219-3-04567-8', '', 'THB', 'Current', 'PIL', 'LCH', '104110', '654110', 'TH-BBL-THB', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '0219', '0105536000123', '0105536000123', '', ''],
  ['BBLTH02', 'Bangkok Bank Public Company Ltd', 'Laem Chabang Branch', 'BKKBTHBK', '002', 'TH', TH_A[0], TH_A[1], TH_A[2], '219-3-04568-6', '', 'USD', 'Current', 'PIL', 'LCH', '104120', '654110', 'TH-BBL-USD', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '0219', '0105536000123', '0105536000123', '', ''],
  ['SNBSA01', 'Saudi National Bank', 'Jeddah Main Branch', 'NCBKSAJE', '10', 'SA', 'Jeddah', 'King Abdulaziz Road, Al Baghdadiyah Al Gharbiyah, Jeddah 21411', 'PIL Saudi Arabia LLC', '10000123456700', 'SA4410000010000123456700', 'SAR', 'Current', 'PIL', 'JED', '105110', '655110', 'SA-SNB-SAR', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '001', '300123456700003', '300123456700003', '', ''],
  ['BBVAMX01', 'BBVA México', 'Manzanillo', 'BCMRMXMM', '012', 'MX', 'Manzanillo', 'Av. Teniente Azueta 21, Burócrata, 28250 Manzanillo, Colima', 'PIL México S.A. de C.V.', '012180001234567891', '', 'MXN', 'Current', 'PIL', 'ZLO', '106110', '656110', 'MX-BBVA-MXN', 'CAMT.053', 'Active', '2024-06-01', '', 'Company', 'PIL', '0171', 'PME950101AB1', 'PME950101AB1', '', ''],
  ['BOCCN01', 'Bank of China', 'Shanghai Branch', 'BKCHCNBJ300', '104290003033', 'CN', 'Shanghai', '200 Yincheng Middle Road, Pudong, Shanghai 200120', 'PIL Shipping (China) Co., Ltd', '4520 6011 8899', '', 'CNY', 'Current', 'PIL', 'CN01', '107110', '657110', 'CN-BOC-CNY', 'MT940', 'Active', '2024-01-01', '', 'Company', 'PIL', '300', '91310000MA1FL12345', '91310000MA1FL12345', '', ''],
  ['SBIIN01', 'State Bank of India', 'Chennai Main Branch', 'SBININBB104', '', 'IN', 'Chennai', 'Rajaji Salai, George Town, Chennai 600001', IN_A[2], '32145678901', '', 'INR', 'Collection', 'PIL', 'IN01-03', '103140', '653130', 'IN-SBI-INR', 'CSV', 'Active', '2025-04-01', '', 'Company', 'PIL', '000800', 'AABCP1234C', '33AABCP1234C1Z9', '', 'SBIN0000800']
];
// Country → currency → purpose (invoice type) → account code ('' = not assigned yet). Sample data.
const BM_ASG = {
  SG: { SGD: { frt: 'DBSSG01', dd: 'DBSSG01', misc: 'OCBCSG01' }, USD: { frt: 'DBSSG03', dd: 'CITISG01', misc: 'DBSSG03' } },
  MY: { MYR: { frt: 'MBBMY01', dd: 'MBBMY01', misc: 'MBBMY01' }, USD: { frt: 'MBBMY02', dd: 'MBBMY02', misc: '' } },
  IN: { INR: { frt: 'ICICIN01', dd: 'ICICIN01', misc: 'HDFCIN01' }, USD: { frt: 'HDFCIN02', dd: 'HDFCIN02', misc: '' } },
  TH: { THB: { frt: 'BBLTH01', dd: 'BBLTH01', misc: 'BBLTH01' }, USD: { frt: 'BBLTH02', dd: 'BBLTH02', misc: 'BBLTH02' } },
  SA: { SAR: { frt: 'SNBSA01', dd: 'SNBSA01', misc: '' } },
  MX: { MXN: { frt: 'BBVAMX01', dd: 'BBVAMX01', misc: 'BBVAMX01' } },
  CN: { CNY: { frt: 'BOCCN01', dd: 'BOCCN01', misc: '' } }
};
const bmBuild = () => BM_SEED.map((r) => { const o = {}; BM_KEYS.forEach((k, i) => { o[k] = r[i]; }); o.tnc = o.tnc || BM_TNC; return o; });
const bmLoad = () => {
  let v = null;
  try { v = JSON.parse(localStorage.getItem('girs.bm5') || 'null'); } catch (e) {}
  if (v && Array.isArray(v.recs) && v.asg) {
    const seed = bmBuild();
    v.recs = v.recs.map((r) => { const s0 = seed.find((x) => x.code === r.code) || {}; const o = Object.assign({}, r); ['org', 'carrier', 'brCode', 'pin', 'vat', 'tnc', 'ifsc'].forEach((k) => { if (o[k] === undefined || (k === 'tnc' && !o[k])) o[k] = s0[k] || ''; }); return o; });
    return v;
  }
  return { recs: bmBuild(), asg: JSON.parse(JSON.stringify(BM_ASG)) };
};
const bmStore = (recs, asg) => { try { localStorage.setItem('girs.bm5', JSON.stringify({ recs, asg })); } catch (e) {} };
window.GirsBank = { BM_COUNTRY, BM_CCY, BM_ENT, BM_OFF, BM_TYPE, BM_FMT, BM_STAT, BM_PURP, BM_OFF_CC, BM_MAX, BM_PL, BM_SECS, BM_KEYS, BM_ORG, BM_TNC, SG_A, MY_A, IN_A, TH_A, BM_SEED, BM_ASG, bmBuild, bmLoad, bmStore };
})();
