/* GIRS invoice sample data, shared by the Invoice List and other screens (e.g. Voyage Invoicing > Misc. Invoicing).
   Load after girs-ui.js (number formats). Top-level names (IV_SEED, IV_CUST, IV_ALL …) are used by the Invoice List.
   Volumes are realistic (review 07-Dec): see IV_DAILY. */
const IV_SEED = [{"no": "SINOF2602401", "type": "Freight", "bkg": "SIN863128554", "bl": "SIN687423404", "cntr": "PILU1000016", "vvd": "KLYG / 0012 / E", "party": "Straits Harbour Logistics (SG)", "cust": "SG100231", "status": "Sent", "due": "20 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "06 Nov 2026", "port": "SGSIN", "lines": [["OFT", 1850.0, "USD", "1.3412", "SG-SR-9", "AUD-26-104812"], ["BAF", 320.0, "USD", "1.3412", "SG-SR-9", "AUD-26-104813"], ["THC-O", 305.0, "SGD", "—", "SG-SR-9", "AUD-26-104814"]]}, {"no": "SINOF2602405", "type": "Freight", "bkg": "SIN896004495", "bl": "SIN644446331", "cntr": "PILU3000014", "vvd": "KLYG / 0012 / E", "party": "Meridian Agro Exports (SG)", "cust": "SG100874", "status": "Paid", "due": "17 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "03 Nov 2026", "port": "SGSIN", "lines": [["OFT", 3200.0, "USD", "1.3412", "ZR-INTL", "AUD-26-104820"]]}, {"no": "SINOF2600118PRF", "type": "Proforma", "bkg": "SIN801366667", "bl": "SIN720382889", "cntr": "PILU5000019", "vvd": "KLYG / 0012 / E", "party": "Kinabalu Home Furnishings (SG)", "cust": "SG101066", "status": "Draft", "due": "—", "gov": "—", "files": "PDF", "date": "10 Nov 2026", "port": "SGSIN", "lines": [["OFT", 2100.0, "USD", "1.3412", "ZR-INTL", "AUD-26-104835"]]}, {"no": "SINOD2602150", "type": "DET / DEM", "bkg": "SIN607471696", "bl": "SIN635920585", "cntr": "PILU4000021", "vvd": "KSTR / 0108 / N", "party": "Straits Harbour Logistics (MY)", "cust": "MY200417", "status": "Credited", "due": "12 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "29 Oct 2026", "port": "SGSIN", "lines": [["DEM", 4200.0, "SGD", "—", "SG-SR-9", "AUD-26-103977"]]}, {"no": "NSAOF2601044", "type": "Freight", "bkg": "NSA766837760", "bl": "NSA730718433", "cntr": "PILU2000013", "vvd": "KCRM / 0021 / S", "party": "Straits Harbour Logistics (IN)", "cust": "IN300552", "status": "Accepted", "due": "18 Nov 2026", "gov": "IRN 7c1f…a92e", "files": "PDF · JSON", "date": "04 Nov 2026", "port": "INNSA", "lines": [["OFT", 980.0, "USD", "84.1200", "IN-GST-18", "AUD-26-104402"], ["DOC", 220.0, "INR", "—", "IN-GST-18", "AUD-26-104403"]]}, {"no": "NSAOF2601051", "type": "Freight", "bkg": "NSA647526526", "bl": "NSA799047450", "cntr": "PILU2000027", "vvd": "KCRM / 0021 / S", "party": "Orchid Lane Polymers (IN)", "cust": "IN300781", "status": "Rejected", "due": "21 Nov 2026", "gov": "IRP error 2150", "files": "PDF", "date": "07 Nov 2026", "port": "INNSA", "lines": [["OFT", 1500.0, "USD", "84.1200", "IN-GST-18", "AUD-26-104451"]]}, {"no": "PKGOF2600917", "type": "Freight", "bkg": "PKG757535697", "bl": "PKG846120409", "cntr": "PILU6000011", "vvd": "KPKR / 0044 / W", "party": "Kinabalu Home Furnishings (MY)", "cust": "MY200903", "status": "Generated", "due": "24 Nov 2026", "gov": "MyInvois 3F8K…Q2LM", "files": "PDF · JSON", "date": "10 Nov 2026", "port": "MYPKG", "lines": [["OFT", 1650.0, "USD", "4.4710", "MY-SST-8", "AUD-26-104510"]]}, {"no": "LCHOD2600233", "type": "DET / DEM", "bkg": "LCH621848786", "bl": "LCH862671246", "cntr": "PILU7000018", "vvd": "KHKM / 0077 / E", "party": "Andaman Bay Traders (TH)", "cust": "TH500318", "status": "Pending validation", "due": "—", "gov": "—", "files": "—", "date": "11 Nov 2026", "port": "THLCH", "lines": [["DET", 960.0, "THB", "—", "TH-VAT-7", "AUD-26-104588"]]}, {"no": "SINMI2600042", "type": "MISC", "bkg": "SIN863128554", "bl": "SIN687423404", "cntr": "PILU1000016", "vvd": "KLYG / 0012 / E", "party": "Straits Harbour Logistics (SG)", "cust": "SG100231", "status": "Cancelled", "due": "—", "gov": "—", "files": "PDF", "date": "05 Nov 2026", "port": "SGSIN", "lines": [["SEAL", 15.0, "SGD", "—", "SG-SR-9", "AUD-26-104601"]]}];
const IV_CUST = {"SG100231": {"name": "Straits Harbour Logistics (SG)", "tax": "UEN 201812345K", "addr": "21 Pioneer Road, #04-02, Singapore 628491", "mail": "ap@straitsharbour.sg"}, "SG100874": {"name": "Meridian Agro Exports (SG)", "tax": "UEN 199904417M", "addr": "8 Jurong Port Road, Singapore 619088", "mail": "finance@meridianagro.sg"}, "SG101066": {"name": "Kinabalu Home Furnishings (SG)", "tax": "UEN 201533018D", "addr": "60 Tuas South Ave 1, Singapore 637611", "mail": "billing@kinabaluhome.sg"}, "MY200417": {"name": "Straits Harbour Logistics (MY)", "tax": "C20811047090", "addr": "Lot 12, Jalan Pelabuhan, 42000 Port Klang", "mail": "ap@straitsharbour.my"}, "IN300552": {"name": "Straits Harbour Logistics (IN)", "tax": "GSTIN 27AAGCS4412L1Z5", "addr": "Plot 7, JNPT Road, Navi Mumbai 400707", "mail": "ap@straitsharbour.in"}, "IN300781": {"name": "Orchid Lane Polymers (IN)", "tax": "GSTIN 24AACCO9021P1ZK", "addr": "Survey 118, Vapi GIDC, Gujarat 396195", "mail": "accounts@orchidlane.in"}, "MY200903": {"name": "Kinabalu Home Furnishings (MY)", "tax": "C21003391080", "addr": "No. 3, Jalan Perigi, 81700 Pasir Gudang", "mail": "billing@kinabaluhome.my"}, "TH500318": {"name": "Andaman Bay Traders (TH)", "tax": "TIN 0105559013374", "addr": "88 Moo 3, Laem Chabang, Chonburi 20230", "mail": "ar@andamanbay.co.th"}};
const IV_CHG = {"MISC": "Miscellaneous Charge", "OFT": "Ocean Freight", "BAF": "Bunker Adjustment Factor", "THC-O": "Origin THC", "THC-DST": "Destination THC", "DOC": "Documentation", "DEM": "Demurrage", "DET": "Detention", "SEAL": "Seal Fee", "LSS": "Low Sulphur Surcharge"};
// r9: Company Master sets IN01-06 Tughlakabad ICD as a Conditional invoicing office, so GIRS fills Default + Conditional on its charge lines; those lines are IN-ERROR until the user picks one
const IV_READY = [{"id": "r1", "bl": "SIN761728459", "bkg": "SIN821755526", "cust": "SG100231", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000102", "vvd": "KLMY / 0031 / E", "status": "Ready", "msg": "", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 7000.0, "ZR-INTL", 0], ["THC-O", 1, "BL", 750.0, "SG-SR-9", 9], ["DOC", 1, "BL", 250.0, "SG-SR-9", 9]]}, {"id": "r2", "bl": "SIN612529268", "bkg": "SIN744944938", "cust": "SG100874", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000117", "vvd": "KLMY / 0031 / E", "status": "Warning", "msg": "Charge THC-DST has no tax classification", "checks": [["ok", "Available"], ["ok", "Available"], ["warn", "1 charge requires confirmation"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 2100.0, "ZR-INTL", 0], ["THC-DST", 1, "CNTR", 200.0, "—", 0]]}, {"id": "r3", "bl": "SIN613531391", "bkg": "SIN631649138", "cust": "SG101066", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000125", "vvd": "KLMY / 0031 / E", "status": "Blocked", "msg": "Billing party SG101066 has no active billing-party record", "checks": [["ok", "Available"], ["block", "Not found in Customer Master"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 6200.0, "ZR-INTL", 0], ["THC-O", 1, "BL", 500.0, "SG-SR-9", 9], ["DOC", 1, "BL", 250.0, "SG-SR-9", 9]]}, {"id": "r9", "bl": "NSA640218817", "bkg": "NSA731552204", "cust": "IN300552", "port": "INNSA", "type": "Freight", "cntr": "PILU1000188", "vvd": "KTSA / 0077 / W", "status": "Blocked", "msg": "2 charge lines are IN-ERROR: Default and Conditional invoicing offices both populated", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 1450.0, "IN-GST-5", 5], ["THC-O", 1, "BL", 9500.0, "IN-GST-18", 18, "INR"], ["DOC", 1, "BL", 3500.0, "IN-GST-18", 18, "INR"]], "invo": {"def": "IN01-01 · Nhava Sheva", "cond": "IN01-06 · Tughlakabad ICD", "lines": [1, 2]}}, {"id": "r4", "bl": "SIN706104346", "bkg": "SIN655398740", "cust": "SG100231", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000133", "vvd": "KLMY / 0031 / E", "status": "Ready", "msg": "", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 3400.0, "ZR-INTL", 0], ["BAF", 1, "CNTR", 420.0, "ZR-INTL", 0], ["THC-O", 1, "BL", 320.0, "SG-SR-9", 9]]}, {"id": "r5", "bl": "SIN681677283", "bkg": "SIN899364081", "cust": "SG100874", "port": "SGSIN", "type": "DET / DEM", "cntr": "PILU1000148", "vvd": "KSTR / 0108 / N", "status": "Ready", "msg": "", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["DEM", 6, "DAY", 120.0, "SG-SR-9", 9]]}, {"id": "r6", "bl": "SIN621379293", "bkg": "SIN858225251", "cust": "SG101066", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000156", "vvd": "KLMY / 0031 / E", "status": "Warning", "msg": "ROE USD/SGD 1.3412 is more than 1 day old", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["warn", "Rate dated 11 Nov 2026"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 2850.0, "ZR-INTL", 0], ["LSS", 1, "CNTR", 180.0, "ZR-INTL", 0]]}, {"id": "r7", "bl": "SIN698989288", "bkg": "SIN755297277", "cust": "SG100231", "port": "SGSIN", "type": "MISC", "cntr": "PILU1000164", "vvd": "KLMY / 0031 / E", "status": "Blocked", "msg": "No tax code mapped for SEAL at SGSIN", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["block", "Tax code missing"], ["ok", "Available"]], "charges": [["SEAL", 2, "EA", 15.0, "—", 0]]}, {"id": "r8", "bl": "SIN761371186", "bkg": "SIN792834266", "cust": "SG100874", "port": "SGSIN", "type": "Freight", "cntr": "PILU1000171", "vvd": "KLMY / 0031 / E", "status": "Ready", "msg": "", "checks": [["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"], ["ok", "Available"]], "charges": [["OFT", 1, "CNTR", 4100.0, "ZR-INTL", 0], ["DOC", 1, "BL", 250.0, "SG-SR-9", 9]]}];
function ivRand(seed) { let x = seed; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
const IV_POOL = { 'SG100231': 'SGSIN', 'SG100874': 'SGSIN', 'SG101066': 'SGSIN', 'MY200417': 'MYPKG', 'MY200903': 'MYPKG', 'IN300552': 'INNSA', 'IN300781': 'INNSA', 'TH500318': 'THLCH' };
// [prefix, country, currency, USD rate, tax on local charges, tax on ocean freight] (India: freight GST 5%, SAC 996521, as on the PIL invoices)
const IV_LOC = { SGSIN: ['SIN', 'SG', 'SGD', '1.3412', 'SG-SR-9', 'ZR-INTL'], MYPKG: ['PKG', 'MY', 'MYR', '4.4710', 'MY-SST-8', 'ZR-INTL'], INNSA: ['NSA', 'IN', 'INR', '84.1200', 'IN-GST-18', 'IN-GST-5'], THLCH: ['LCH', 'TH', 'THB', '34.2500', 'TH-VAT-7', 'ZR-INTL'] };
// ---- Realistic sample volumes (review 07-Dec) ------------------------------------------------------------------
// Sized to PIL's 1,786,505 invoices in 2025 (Coforge vendor response): about 4,900 a day across all countries.
// Daily invoices per port on a weekday (weekends about 40%); 14 days of history up to today.
const IV_DAILY = { SGSIN: 640, INNSA: 320, MYPKG: 280, THLCH: 190 }, IV_DAYS = 14;
// Customers per country, so invoices are spread the way a real customer base is (a few large shippers, a long tail)
const IV_CNAME = {
  SG: ['Lion City Polymers Pte Ltd', 'Marina Bay Electronics Pte Ltd', 'Tuas Cold Chain Pte Ltd', 'Raffles Agri Commodities Pte Ltd', 'Jurong Industrial Supplies Pte Ltd', 'Changi Fresh Produce Pte Ltd',
    'Sentosa Furniture Exports Pte Ltd', 'Pasir Panjang Freight Services Pte Ltd', 'Bukit Timah Paper Products Pte Ltd', 'Woodlands Steel Trading Pte Ltd', 'Orchard Textile Merchants Pte Ltd',
    'Tampines Auto Parts Pte Ltd', 'Clementi Chemicals Pte Ltd', 'Kallang Food Industries Pte Ltd', 'Seletar Aero Components Pte Ltd', 'Benoi Packaging Pte Ltd', 'Loyang Marine Supplies Pte Ltd', 'Sembawang Timber Pte Ltd'],
  MY: ['Klang Valley Rubber Products Sdn Bhd', 'Penang Semicon Components Sdn Bhd', 'Johor Palm Oil Refinery Sdn Bhd', 'Selangor Furniture Industries Sdn Bhd', 'Kuantan Petrochem Trading Sdn Bhd',
    'Ipoh Ceramic Tiles Sdn Bhd', 'Melaka Garment Exports Sdn Bhd', 'Sabah Timber Mouldings Sdn Bhd', 'Shah Alam Auto Parts Sdn Bhd', 'Seremban Glove Manufacturing Sdn Bhd', 'Kedah Rice Mills Sdn Bhd', 'Perak Tin Alloys Sdn Bhd'],
  IN: ['Bhiwandi Textiles Pvt Ltd', 'Pune Auto Components Pvt Ltd', 'Vapi Chemicals Ltd', 'Thane Engineering Exports Pvt Ltd', 'Nashik Agro Foods Pvt Ltd', 'Surat Synthetic Yarns Pvt Ltd',
    'Rajkot Brass Industries Pvt Ltd', 'Navi Mumbai Pharma Ltd', 'Ahmedabad Cotton Mills Pvt Ltd', 'Aurangabad Steel Castings Pvt Ltd', 'Taloja Plastics Pvt Ltd', 'Chakan Tractor Parts Pvt Ltd', 'Silvassa Polyfilms Pvt Ltd', 'Sriperumbudur Electronics Pvt Ltd'],
  TH: ['Chonburi Auto Parts Co., Ltd.', 'Rayong Plastics Co., Ltd.', 'Samut Prakan Frozen Foods Co., Ltd.', 'Ayutthaya Electronics Co., Ltd.', 'Bangkok Rice Exporters Co., Ltd.', 'Laem Chabang Canned Seafood Co., Ltd.',
    'Pathum Thani Rubber Co., Ltd.', 'Nakhon Pathom Sugar Co., Ltd.', 'Saraburi Cement Products Co., Ltd.', 'Sriracha Steel Pipes Co., Ltd.']
};
const IV_CADDR = {
  SG: [['Tuas Avenue 10', '639'], ['Jurong Port Road', '619'], ['Pioneer Road North', '628'], ['Ubi Avenue 1', '408'], ['Changi South Lane', '486'], ['Kallang Way', '349'], ['Loyang Way', '508'], ['Senoko Drive', '758']],
  MY: [['Jalan Kem, 42000 Port Klang', ''], ['Jalan Perindustrian, 40300 Shah Alam', ''], ['Jalan Bayan Lepas, 11900 Penang', ''], ['Jalan Pekeliling, 81700 Pasir Gudang', ''], ['Jalan Tasek, 31400 Ipoh', '']],
  IN: [['MIDC Taloja, Navi Mumbai, Maharashtra 410208', '27'], ['GIDC Vapi, Gujarat 396195', '24'], ['Chakan MIDC, Pune, Maharashtra 410501', '27'], ['Sachin GIDC, Surat, Gujarat 394230', '24'], ['SIPCOT Sriperumbudur, Tamil Nadu 602105', '33'], ['Bhiwandi, Thane, Maharashtra 421302', '27']],
  TH: [['Moo 4, Laem Chabang, Chonburi 20230', ''], ['Moo 2, Eastern Seaboard IE, Rayong 21140', ''], ['Moo 7, Bang Phli, Samut Prakan 10540', ''], ['Moo 1, Bang Pa-in IE, Ayutthaya 13160', '']]
};
function ivCustGen() {
  const r = ivRand(20261207), L = 'ABCDEFGHJKLMNPQRSTUVWXYZ', d = (k) => Array.from({ length: k }, () => Math.floor(r() * 10)).join(''), a = (k) => Array.from({ length: k }, () => L[Math.floor(r() * L.length)]).join('');
  const out = {}, by = {};
  Object.keys(IV_CNAME).forEach((cc) => {
    by[cc] = [];
    IV_CNAME[cc].forEach((name, j) => {
      const code = cc + String(800000 + Math.floor(r() * 199999)), ad = IV_CADDR[cc][j % IV_CADDR[cc].length], n = 2 + Math.floor(r() * 180);
      const addr = cc === 'SG' ? n + ' ' + ad[0] + ', Singapore ' + ad[1] + d(3) : cc === 'MY' ? 'Lot ' + n + ', ' + ad[0] : cc === 'IN' ? 'Plot ' + n + ', ' + ad[0] : n + '/' + (1 + Math.floor(r() * 30)) + ' ' + ad[0];
      const tax = cc === 'SG' ? 'UEN 20' + d(7) + a(1) : cc === 'MY' ? 'C' + d(11) : cc === 'IN' ? 'GSTIN ' + ad[1] + a(5) + d(4) + a(1) + '1Z' + a(1) : 'TIN 0105' + d(9);
      out[code] = { name, tax, addr, mail: 'accounts@' + name.toLowerCase().replace(/(pte|pvt|sdn|co\.,|ltd|bhd).*$/, '').replace(/[^a-z]+/g, '') + '.' + ({ SG: 'sg', MY: 'com.my', IN: 'in', TH: 'co.th' })[cc], terms: j < 5 ? 30 : 14 };
      by[cc].push([code, 1 / Math.pow(j + 1, 0.8)]);
    });
  });
  // the original sample customers keep a share too
  Object.keys(IV_CUST).forEach((k) => { const cc = k.slice(0, 2); if (by[cc]) by[cc].push([k, 0.45]); });
  return { out, by };
}
const IV_CG = ivCustGen();
Object.assign(IV_CUST, IV_CG.out);
// UOM D5 = 40' high cube, as on the LMS invoices
const IV_LOCAL = { // local charges per container / per B/L, in the port's currency
  SGSIN: { thc: [255, 330], doc: [60, 75], seal: [15, 22], dem: [45, 110] }, INNSA: { thc: [7800, 13900], doc: [2500, 4200], seal: [350, 600], dem: [2200, 5800] },
  MYPKG: { thc: [560, 840], doc: [150, 220], seal: [30, 50], dem: [90, 210] }, THLCH: { thc: [3900, 6200], doc: [1400, 1700], seal: [220, 350], dem: [850, 2400] }
};
function ivGen() {
  const r = ivRand(20261207), pick = (a) => a[Math.floor(r() * a.length)], rng = (lo, hi, st) => Math.round((lo + r() * (hi - lo)) / (st || 5)) * (st || 5);
  const hex = (k) => Array.from({ length: k }, () => '0123456789abcdef'[Math.floor(r() * 16)]).join('');
  const fmt = (x) => x.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const wpick = (list) => { let t = 0; list.forEach((x) => { t += x[1]; }); let v = r() * t; for (const x of list) { if ((v -= x[1]) < 0) return x[0]; } return list[0][0]; };
  const ST = (age) => age <= 1 ? [['Draft', 5], ['Pending validation', 6], ['Generated', 22], ['Sent', 48], ['Accepted', 10], ['Rejected', 3], ['Paid', 6]]
    : age <= 7 ? [['Draft', 2], ['Pending validation', 3], ['Generated', 5], ['Sent', 34], ['Accepted', 16], ['Paid', 30], ['Rejected', 3], ['Credited', 4], ['Cancelled', 3]]
      : [['Draft', 1], ['Pending validation', 2], ['Generated', 3], ['Sent', 15], ['Accepted', 10], ['Paid', 56], ['Rejected', 3], ['Credited', 5], ['Cancelled', 5]];
  const qty = () => { const v = r(); return v < 0.5 ? 1 : v < 0.75 ? 2 : v < 0.87 ? 3 : 4 + Math.floor(r() * 3); };
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const seq = {}, next = (k) => (seq[k] = (seq[k] || 10000) + 1), out = [], V = (window.GirsFmt && GirsFmt.vessels) || [['KOTA SEJATI', 'KSJI']];
  Object.keys(IV_DAILY).forEach((port, pi) => {
    const L = IV_LOC[port], cc = L[1], LC = IV_LOCAL[port], custs = IV_CG.by[cc] || [];
    for (let back = IV_DAYS - 1; back >= 0; back--) {
      const day = new Date(today); day.setDate(today.getDate() - back);
      const wk = day.getDay() === 0 || day.getDay() === 6, n = Math.round(IV_DAILY[port] * (wk ? 0.4 : 1) * (0.85 + r() * 0.3));
      const roe = (parseFloat(L[3]) * (1 + 0.006 * Math.sin(back * 1.3 + pi))).toFixed(4);
      // the voyages these invoices belong to (3–5 a day at a port)
      const used = {}, voy = Array.from({ length: 3 + Math.floor(r() * 3) }, () => { let v = pick(V); for (let t = 0; t < 20 && used[v[1]]; t++) v = pick(V); used[v[1]] = 1; return { vvd: v[1] + ' / ' + String(100 + Math.floor(r() * 900)).padStart(4, '0') + ' / ' + pick(['E', 'W', 'N', 'S']), key: port + day.toISOString().slice(0, 10) + v[1], n: 0 }; });
      for (let k = 0; k < n; k++) {
        const tr = r(), type = tr < 0.64 ? 'Freight' : tr < 0.84 ? 'DET / DEM' : tr < 0.94 ? 'MISC' : 'Proforma';
        const code = type === 'DET / DEM' ? 'OD' : type === 'MISC' ? 'MI' : 'OF';
        const no = L[0] + code + '26' + String(next(L[0] + code)).padStart(5, '0') + (type === 'Proforma' ? 'PRF' : '');
        const cust = wpick(custs), C = IV_CUST[cust] || {}, vo = voy[Math.floor(r() * voy.length)], q = qty();
        const bl = window.GirsFmt ? GirsFmt.bl(port, vo.key, vo.n++ * 7) : L[0] + String(600000000 + k);
        const status = type === 'Proforma' ? 'Draft' : wpick(ST(back)), lines = [];
        const loc = (x, per) => rng(x[0], x[1], LC === IV_LOCAL.INNSA || LC === IV_LOCAL.THLCH ? 50 : 1) * per;
        if (type === 'Freight' || type === 'Proforma') {
          lines.push(['OFT', rng(250, 3200) * q, 'USD', roe, L[5], q, 'D5']);
          if (r() < 0.45) lines.push(['BAF', rng(60, 420) * q, 'USD', roe, L[5], q, 'D5']);
          if (r() < 0.2) lines.push(['LSS', rng(20, 80) * q, 'USD', roe, L[5], q, 'D5']);
          if (r() < 0.85) lines.push(['THC-O', loc(LC.thc, q), L[2], '—', L[4], q, 'D5']);
          if (r() < 0.7) lines.push(['DOC', loc(LC.doc, 1), L[2], '—', L[4], 1, 'BL']);
          if (r() < 0.4) lines.push(['SEAL', loc(LC.seal, q), L[2], '—', L[4], q, 'D5']);
        } else if (type === 'DET / DEM') {
          const days = 1 + Math.floor(Math.pow(r(), 1.6) * 14);
          lines.push([r() < 0.5 ? 'DEM' : 'DET', loc(LC.dem, days * q), L[2], '—', L[4], q, 'D5']);
        } else if (r() < 0.6) lines.push(['SEAL', loc(LC.seal, q), L[2], '—', L[4], q, 'D5']);
        else lines.push(['DOC', loc(LC.doc, 1), L[2], '—', L[4], 1, 'BL']);
        const aud = 300000 + out.length * 4;
        lines.forEach((l, j) => l.splice(5, 0, 'AUD-26-' + (aud + j)));
        const live = ['Sent', 'Paid', 'Accepted', 'Credited'].includes(status), due = new Date(day); due.setDate(day.getDate() + (C.terms || 14));
        const gov = cc === 'IN' ? (live ? 'IRN ' + hex(4) + '…' + hex(4) : (status === 'Rejected' ? 'IRP error ' + pick(['2150', '2172', '2283']) : '—'))
          : (cc === 'MY' ? (live || status === 'Generated' ? 'MyInvois ' + hex(4).toUpperCase() + '…' + hex(4).toUpperCase() : (status === 'Rejected' ? 'MyInvois rejected' : '—')) : '—');
        out.push({ no, type, bkg: bl, bl, cntr: window.GirsFmt ? GirsFmt.cntr(no, 0) : 'PCIU' + (1000000 + k), vvd: vo.vvd, party: C.name, cust, status,
          due: ['Draft', 'Pending validation'].includes(status) ? '—' : fmt(due), gov, files: status === 'Pending validation' ? '—' : (status === 'Draft' ? 'PDF' : 'PDF · JSON'), date: fmt(day), port, lines });
      }
    }
  });
  return out;
}
function ivGenReady(n) {
  const r = ivRand(77001), pick = (a) => a[Math.floor(r() * a.length)], amt = (lo, hi) => Math.round((lo + r() * (hi - lo)) / 5) * 5;
  const OK = ['ok', 'Available'], out = [];
  const W = [['Charge THC-DST has no tax classification', 2, '1 charge requires confirmation', 'dst'], ['ROE USD/SGD 1.3412 is more than 1 day old', 3, 'Rate dated 11 Nov 2026'], ['Container count differs from the B/L by 1', 5, 'Container count mismatch']];
  const B = [['Billing party has no active billing-party record', 1, 'Not found in Customer Master'], ['No tax code mapped for SEAL at SGSIN', 4, 'Tax code missing', 'seal']];
  for (let k = 0; k < n; k++) {
    const v = r(), status = v < 0.78 ? 'Ready' : (v < 0.93 ? 'Warning' : 'Blocked');
    const rule = status === 'Warning' ? pick(W) : (status === 'Blocked' ? pick(B) : null);
    const checks = [OK, OK, OK, OK, OK, OK].map((c) => c.slice());
    if (rule) checks[rule[1]] = [status === 'Warning' ? 'warn' : 'block', rule[2]];
    const t = r(), type = rule && rule[3] === 'seal' ? 'MISC' : (t < 0.7 ? 'Freight' : (t < 0.9 ? 'DET / DEM' : 'MISC'));
    let charges;
    if (type === 'Freight') { charges = [['OFT', 1, 'CNTR', amt(900, 7500), 'ZR-INTL', 0]]; if (r() < 0.5) charges.push(['BAF', 1, 'CNTR', amt(120, 600), 'ZR-INTL', 0]); charges.push(['THC-O', 1, 'BL', amt(200, 800), 'SG-SR-9', 9]); if (r() < 0.5) charges.push(['DOC', 1, 'BL', 250, 'SG-SR-9', 9]); }
    else if (type === 'DET / DEM') charges = [[r() < 0.5 ? 'DEM' : 'DET', 1 + Math.floor(r() * 9), 'DAY', amt(80, 180), 'SG-SR-9', 9]];
    else charges = [['SEAL', 1 + Math.floor(r() * 3), 'EA', 15, rule && rule[3] === 'seal' ? '—' : 'SG-SR-9', rule && rule[3] === 'seal' ? 0 : 9]];
    if (rule && rule[3] === 'dst') charges.push(['THC-DST', 1, 'CNTR', amt(150, 320), '—', 0]);
    const vs = pick((window.GirsFmt && GirsFmt.vessels) || [['KOTA SEJATI', 'KSJI']]), bl = window.GirsFmt ? GirsFmt.bl('SGSIN', 'rdy' + vs[1], k * 3) : 'SIN' + (600000000 + k);
    out.push({ id: 'g' + k, bl, bkg: bl, cust: (IV_CG.by.SG[Math.floor(Math.pow(r(), 1.8) * IV_CG.by.SG.length)] || ['SG100231'])[0], port: 'SGSIN', type, cntr: window.GirsFmt ? GirsFmt.cntr(bl, 0) : 'PCIU' + (1200000 + k * 9),
      vvd: vs[1] + ' / ' + String(100 + Math.floor(r() * 900)).padStart(4, '0') + ' / ' + pick(['E', 'W', 'N', 'S']), status, msg: rule ? rule[0] : '', checks, charges });
  }
  return out;
}
const IV_RDY = IV_READY.concat(ivGenReady(268));

// invoices other screens point to (credit notes, rule engine, integration monitor), kept from the earlier sample data
const IV_KEEP = [{"no": "NSAOF2601019", "type": "Freight", "bkg": "NSA824809232", "bl": "NSA604343522", "cntr": "PILU1100042", "vvd": "KSTR / 0077 / W", "party": "Orchid Lane Polymers (IN)", "cust": "IN300781", "status": "Sent", "due": "26 Nov 2026", "gov": "IRN 35e7…b29c", "files": "PDF · JSON", "date": "12 Nov 2026", "port": "INNSA", "lines": [["OFT", 5000, "USD", "84.1200", "IN-GST-18", "AUD-26-110024"], ["BAF", 630, "USD", "84.1200", "IN-GST-18", "AUD-26-110025"], ["THC-O", 560, "INR", "—", "IN-GST-18", "AUD-26-110026"]]}, {"no": "NSAOF2601194", "type": "Freight", "bkg": "NSA777381879", "bl": "NSA795503703", "cntr": "PILU1100448", "vvd": "KLYG / 0073 / N", "party": "Orchid Lane Polymers (IN)", "cust": "IN300781", "status": "Paid", "due": "26 Nov 2026", "gov": "IRN ba4d…4f0f", "files": "PDF · JSON", "date": "12 Nov 2026", "port": "INNSA", "lines": [["OFT", 1630, "USD", "84.1200", "IN-GST-18", "AUD-26-110256"], ["BAF", 550, "USD", "84.1200", "IN-GST-18", "AUD-26-110257"], ["THC-O", 230, "INR", "—", "IN-GST-18", "AUD-26-110258"], ["DOC", 70, "INR", "—", "IN-GST-18", "AUD-26-110259"]]}, {"no": "SINOF2602290", "type": "Freight", "bkg": "SIN795709011", "bl": "SIN844639894", "cntr": "PILU1103010", "vvd": "KLYG / 0063 / E", "party": "Meridian Agro Exports (SG)", "cust": "SG100874", "status": "Paid", "due": "02 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "19 Oct 2026", "port": "SGSIN", "lines": [["OFT", 1135, "USD", "1.3412", "ZR-INTL", "AUD-26-111720"], ["BAF", 510, "USD", "1.3412", "ZR-INTL", "AUD-26-111721"], ["THC-O", 410, "SGD", "—", "SG-SR-9", "AUD-26-111722"]]}];
const IV_ALL = IV_SEED.concat(IV_KEEP, ivGen());

(function () {
  'use strict';
function ivSt2(i) {
  if (i.status === 'Cancelled' || i.status === 'Credited') return 'Cancelled';
  if (i.status === 'Paid') return ['Paid', 'Receipted'][ivHash(i.no) % 2];
  if (i.status === 'Draft') return 'Draft'; // review 03-Dec: drafts show as Draft, not Unpaid
  return 'Unpaid';
}
function ivMain(i) { const c = i.lines[0][2]; return i.lines.filter((l) => l[2] === c).reduce((a, l) => a + l[1], 0); }
function ivRate(t) { if (!t || t === '—') return 0; if (/^ZR/.test(t)) return 0; const m = String(t).match(/-(\d+(?:\.\d+)?)$/); return m ? Number(m[1]) : 0; }
function ivDocData(i) {
  if (i.doc) return Object.assign({}, i.doc, { status: i.status, pay: i.st2 || i.pay }); // invoice from Voyage Invoicing: same document as shown there
  const c = IV_CUST[i.cust] || {};
  return { no: i.no, type: i.type, status: i.status, pay: i.st2 || i.pay, date: i.date, due: i.due, bkg: i.bkg, bl: i.bl, cntr: i.cntr, vvd: i.vvd, port: i.port, gov: i.gov, audit: i.lines[0][5],
    cust: { code: i.cust, name: c.name || i.party, tax: c.tax, addr: c.addr }, lines: i.lines.map((l) => Object.assign({ code: l[0], name: IV_CHG[l[0]] || l[0], amt: l[1], cur: l[2], roe: l[3], tax: l[4] }, l[6] ? { qty: l[6], uom: l[7] } : {})) };
}
function ivHash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; }
function ivPayPill(p) {
  const M = { 'Paid': 'background:var(--okbg);color:var(--ok)', 'Proforma · paid': 'background:var(--okbg);color:var(--ok)', 'Moved to final invoice': 'background:var(--okbg);color:var(--ok)',
    'Unpaid': 'background:var(--warnbg);color:var(--warn)', 'Partially paid': 'background:var(--tint);color:var(--accent2)', 'Held as credit balance': 'background:var(--tint);color:var(--accent2)' };
  return M[p] || 'background:var(--neutral);color:var(--muted)';
}

  var C = { raw: null, v: null };
  function all() {
    var raw = null; try { raw = localStorage.getItem('girs.inv.v3'); } catch (e) {}
    if (C.v && raw === C.raw) return C.v; // ~16k invoices: rebuilt only when the stored data changes
    var d = {}; try { d = JSON.parse(raw || '{}') || {}; } catch (e) {}
    C.raw = raw;
    return C.v = (d.gen || []).concat(d.vy || [], IV_ALL).map(function (i) {
      var o = Object.assign({}, i, { status: (d.st && d.st[i.no]) || i.status });
      o.st2 = ivSt2(o); o.amt = ivMain(o); o.cur = o.lines[0][2];
      return o;
    });
  }
  // Credit notes for the sample invoices (review 07-Dec): every Credited invoice has a generated credit note, and a small share
  // of recent invoices has one in approval, draft, exception or rejected. Same shape as the Credit Note List rows.
  var CNC = null;
  function creditNotes() {
    if (CNC) return CNC;
    var R = ivRand(5150), out = [], seq = {}, today = new Date(); today.setHours(0, 0, 0, 0);
    var P = ['Priya Nair', 'Daniel Tan', 'Anita Rao', 'Mei Lin Ong', 'Somchai P.', 'Rahul Mehta', 'Nur Aisyah', 'Kumar S.'];
    var NAME = typeof IV_CHG !== 'undefined' ? IV_CHG : {}, rate = function (t) { if (!t || t === '—' || /^ZR/.test(t)) return 0; var m = String(t).match(/-(\d+(?:\.\d+)?)$/); return m ? +m[1] : 0; };
    var fmt = function (d) { return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); };
    var ln = function (l) { return [l[0], NAME[l[0]] || l[0], l[1], l[4], rate(l[4]), l[2]]; };
    IV_ALL.forEach(function (i) {
      if (/PRF$/.test(i.no) || !i.lines || !i.lines.length) return;
      var credited = i.status === 'Credited', open = !credited && ['Sent', 'Accepted', 'Generated'].indexOf(i.status) >= 0 && R() < 0.012;
      if (!credited && !open) return;
      var no = i.no.slice(0, 5);
      var d0 = new Date(i.date); if (isNaN(d0)) d0 = new Date(today); var d = new Date(d0); d.setDate(d0.getDate() + 1 + Math.floor(R() * 5)); if (d > today) d = new Date(today);
      var cc = String(i.port || 'SG').slice(0, 2), dd = i.type === 'DET / DEM', from = { port: i.port, bl: i.bl, vvd: i.vvd, cntr: i.cntr, origDate: i.date };
      if (credited) {
        var auto = R() < 0.6, fca = auto && !dd, by = auto ? (fca ? 'GIRS rule BR-CRN-003' : 'DAR workflow') : P[Math.floor(R() * P.length)];
        out.push(Object.assign({ no: no, orig: i.no, party: i.party, src: auto ? 'Auto' : 'Manual', reason: auto ? (fca ? 'FCA approval' : 'DAR waiver') : (R() < 0.5 ? 'Pricing correction' : 'Invoice amendment'),
          ref: auto ? (fca ? 'FCA-26-' : 'DAR-26-') + String(1000 + Math.floor(R() * 9000)) : '', date: fmt(d), by: by, lines: i.lines.map(ln), status: 'Generated',
          gfs: 'JV-' + cc + '-26-' + String(100000 + Math.floor(R() * 899999)), repl: '', ctype: 'Full', remark: '',
          steps: auto ? { val: 'done', cxl: 'done', cn: 'done', inv: 'done', gfs: 'done' } : undefined }, from));
      } else {
        var v = R(), st = v < 0.5 ? 'Pending approval' : v < 0.7 ? 'Draft' : v < 0.85 ? 'Exception' : 'Rejected', l0 = i.lines[0], part = Math.round(l0[1] * (0.1 + R() * 0.4) / 5) * 5 || l0[1];
        var who = P[Math.floor(R() * P.length)], l1 = P[Math.floor(R() * P.length)];
        var row = { no: no, orig: i.no, party: i.party, src: 'Manual', reason: R() < 0.6 ? 'Pricing correction' : 'Invoice amendment', ref: '', date: fmt(d), by: who, status: st, gfs: '', repl: '', remark: '' };
        if (st === 'Exception') Object.assign(row, { src: 'Auto', reason: dd ? 'DAR waiver' : 'FCA approval', ref: (dd ? 'DAR-26-' : 'FCA-26-') + String(1000 + Math.floor(R() * 9000)), by: dd ? 'DAR workflow' : 'GIRS rule BR-CRN-003', lines: i.lines.map(ln), ctype: 'Full', steps: { val: 'fail' },
          exc: 'Revised charges for ' + i.bl + ' not received from LMS. The credit note can\'t be generated until LMS sends them.' });
        else Object.assign(row, { lines: [[l0[0], NAME[l0[0]] || l0[0], part, l0[4], rate(l0[4]), l0[2], l0[1]]], ctype: 'Partial',
          appr: st === 'Rejected' ? [['L1 · Agency Finance', l1, 'Rejected', fmt(d) + ' 16:40', 'Supporting document missing. Raise again with the customer\'s confirmation.'], ['L2 · Finance Approver', '—', 'Not reached', '', '']]
            : st === 'Draft' ? [] : [['L1 · Agency Finance', l1, R() < 0.5 ? 'Approved' : 'Pending', '', ''], ['L2 · Finance Approver', 'Thushy (PIL)', 'Pending', '', '']] });
        out.push(Object.assign(row, from));
      }
    });
    // numbered in date order per invoice prefix, newest first in the list
    out.sort(function (x, y) { return (Date.parse(x.date) || 0) - (Date.parse(y.date) || 0) || (x.orig < y.orig ? -1 : 1); });
    out.forEach(function (r) { var pre = r.no, n = (seq[pre] = (seq[pre] || 1000) + 1); r.no = pre + '26' + String(n).padStart(5, '0') + 'CR'; });
    out.reverse();
    return CNC = out;
  }
  window.GirsInv = { all: all, creditNotes: creditNotes };
})();
