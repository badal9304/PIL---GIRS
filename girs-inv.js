/* GIRS invoice data shared with other screens (e.g. Voyage Invoicing > Misc. Invoicing).
   Same sample invoices, statuses and amounts as the Invoice List (invoice-list-v3.html),
   including invoices generated or saved there (localStorage girs.inv.v3). */
(function () {
  'use strict';
const IV_SEED = [{"no": "SINOF2602401", "type": "Freight", "bkg": "SINB2610231", "bl": "BL-SG-24001", "cntr": "PILU1000016", "vvd": "Vessel 01 / 012E", "party": "Straits Harbour Logistics (SG)", "cust": "SG-100231", "status": "Sent", "due": "20 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "06 Nov 2026", "port": "SGSIN", "lines": [["OFT", 1850.0, "USD", "1.3412", "SG-SR-9", "AUD-26-104812"], ["BAF", 320.0, "USD", "1.3412", "SG-SR-9", "AUD-26-104813"], ["THC-O", 305.0, "SGD", "—", "SG-SR-9", "AUD-26-104814"]]}, {"no": "SINOF2602405", "type": "Freight", "bkg": "SINB2610244", "bl": "BL-SG-24006", "cntr": "PILU3000014", "vvd": "Vessel 01 / 012E", "party": "Meridian Agro Exports (SG)", "cust": "SG-100874", "status": "Paid", "due": "17 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "03 Nov 2026", "port": "SGSIN", "lines": [["OFT", 3200.0, "USD", "1.3412", "ZR-INTL", "AUD-26-104820"]]}, {"no": "SINOF2600118PRF", "type": "Proforma", "bkg": "SINB2610252", "bl": "BL-SG-24002", "cntr": "PILU5000019", "vvd": "Vessel 01 / 012E", "party": "Kinabalu Home Furnishings (SG)", "cust": "SG-101066", "status": "Draft", "due": "—", "gov": "—", "files": "PDF", "date": "10 Nov 2026", "port": "SGSIN", "lines": [["OFT", 2100.0, "USD", "1.3412", "ZR-INTL", "AUD-26-104835"]]}, {"no": "SINOD2602150", "type": "DET / DEM", "bkg": "SINB2609870", "bl": "BL-SG-24004", "cntr": "PILU4000021", "vvd": "Vessel 03 / 108N", "party": "Straits Harbour Logistics (MY)", "cust": "MY-200417", "status": "Credited", "due": "12 Nov 2026", "gov": "—", "files": "PDF · JSON", "date": "29 Oct 2026", "port": "SGSIN", "lines": [["DEM", 4200.0, "SGD", "—", "SG-SR-9", "AUD-26-103977"]]}, {"no": "NSAOF2601044", "type": "Freight", "bkg": "NSAB2610118", "bl": "BL-IN-24005", "cntr": "PILU2000013", "vvd": "Vessel 04 / 021S", "party": "Straits Harbour Logistics (IN)", "cust": "IN-300552", "status": "Accepted", "due": "18 Nov 2026", "gov": "IRN 7c1f…a92e", "files": "PDF · JSON", "date": "04 Nov 2026", "port": "INNSA", "lines": [["OFT", 980.0, "USD", "84.1200", "IN-GST-18", "AUD-26-104402"], ["DOC", 220.0, "INR", "—", "IN-GST-18", "AUD-26-104403"]]}, {"no": "NSAOF2601051", "type": "Freight", "bkg": "NSAB2610126", "bl": "BL-IN-24008", "cntr": "PILU2000027", "vvd": "Vessel 04 / 021S", "party": "Orchid Lane Polymers (IN)", "cust": "IN-300781", "status": "Rejected", "due": "21 Nov 2026", "gov": "IRP error 2150", "files": "PDF", "date": "07 Nov 2026", "port": "INNSA", "lines": [["OFT", 1500.0, "USD", "84.1200", "IN-GST-18", "AUD-26-104451"]]}, {"no": "PKGOF2600917", "type": "Freight", "bkg": "PKGB2610064", "bl": "BL-MY-24003", "cntr": "PILU6000011", "vvd": "Vessel 02 / 044W", "party": "Kinabalu Home Furnishings (MY)", "cust": "MY-200903", "status": "Generated", "due": "24 Nov 2026", "gov": "MyInvois 3F8K…Q2LM", "files": "PDF · JSON", "date": "10 Nov 2026", "port": "MYPKG", "lines": [["OFT", 1650.0, "USD", "4.4710", "MY-SST-8", "AUD-26-104510"]]}, {"no": "LCHOD2600233", "type": "DET / DEM", "bkg": "LCHB2609551", "bl": "BL-TH-24002", "cntr": "PILU7000018", "vvd": "Vessel 05 / 077E", "party": "Andaman Bay Traders (TH)", "cust": "TH-500318", "status": "Pending validation", "due": "—", "gov": "—", "files": "—", "date": "11 Nov 2026", "port": "THLCH", "lines": [["DET", 960.0, "THB", "—", "TH-VAT-7", "AUD-26-104588"]]}, {"no": "SINMI2600042", "type": "MISC", "bkg": "SINB2610231", "bl": "BL-SG-24001", "cntr": "PILU1000016", "vvd": "Vessel 01 / 012E", "party": "Straits Harbour Logistics (SG)", "cust": "SG-100231", "status": "Cancelled", "due": "—", "gov": "—", "files": "PDF", "date": "05 Nov 2026", "port": "SGSIN", "lines": [["SEAL", 15.0, "SGD", "—", "SG-SR-9", "AUD-26-104601"]]}];
const IV_CUST = {"SG-100231": {"name": "Straits Harbour Logistics (SG)", "tax": "UEN 201812345K", "addr": "21 Pioneer Road, #04-02, Singapore 628491", "mail": "ap@straitsharbour.sg"}, "SG-100874": {"name": "Meridian Agro Exports (SG)", "tax": "UEN 199904417M", "addr": "8 Jurong Port Road, Singapore 619088", "mail": "finance@meridianagro.sg"}, "SG-101066": {"name": "Kinabalu Home Furnishings (SG)", "tax": "UEN 201533018D", "addr": "60 Tuas South Ave 1, Singapore 637611", "mail": "billing@kinabaluhome.sg"}, "MY-200417": {"name": "Straits Harbour Logistics (MY)", "tax": "C20811047090", "addr": "Lot 12, Jalan Pelabuhan, 42000 Port Klang", "mail": "ap@straitsharbour.my"}, "IN-300552": {"name": "Straits Harbour Logistics (IN)", "tax": "GSTIN 27AAGCS4412L1Z5", "addr": "Plot 7, JNPT Road, Navi Mumbai 400707", "mail": "ap@straitsharbour.in"}, "IN-300781": {"name": "Orchid Lane Polymers (IN)", "tax": "GSTIN 24AACCO9021P1ZK", "addr": "Survey 118, Vapi GIDC, Gujarat 396195", "mail": "accounts@orchidlane.in"}, "MY-200903": {"name": "Kinabalu Home Furnishings (MY)", "tax": "C21003391080", "addr": "No. 3, Jalan Perigi, 81700 Pasir Gudang", "mail": "billing@kinabaluhome.my"}, "TH-500318": {"name": "Andaman Bay Traders (TH)", "tax": "TIN 0105559013374", "addr": "88 Moo 3, Laem Chabang, Chonburi 20230", "mail": "ar@andamanbay.co.th"}};
function ivRand(seed) { let x = seed; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }
const IV_POOL = { 'SG-100231': 'SGSIN', 'SG-100874': 'SGSIN', 'SG-101066': 'SGSIN', 'MY-200417': 'MYPKG', 'MY-200903': 'MYPKG', 'IN-300552': 'INNSA', 'IN-300781': 'INNSA', 'TH-500318': 'THLCH' };
const IV_LOC = { SGSIN: ['SIN', 'SG', 'SGD', '1.3412', 'SG-SR-9', 'ZR-INTL'], MYPKG: ['PKG', 'MY', 'MYR', '4.4710', 'MY-SST-8', 'MY-SST-8'], INNSA: ['NSA', 'IN', 'INR', '84.1200', 'IN-GST-18', 'IN-GST-18'], THLCH: ['LCH', 'TH', 'THB', '34.2500', 'TH-VAT-7', 'TH-VAT-7'] };
function ivGen(n) {
  const r = ivRand(20261113), pick = (a) => a[Math.floor(r() * a.length)], amt = (lo, hi) => Math.round((lo + r() * (hi - lo)) / 5) * 5;
  const hex = (k) => Array.from({ length: k }, () => '0123456789abcdef'[Math.floor(r() * 16)]).join('');
  const ST = [['Sent', 22], ['Paid', 30], ['Accepted', 14], ['Generated', 10], ['Draft', 4], ['Pending validation', 5], ['Rejected', 4], ['Credited', 6], ['Cancelled', 5]];
  const tot = ST.reduce((a, x) => a + x[1], 0), stPick = () => { let v = r() * tot; for (const [k, w] of ST) { if ((v -= w) < 0) return k; } return 'Sent'; };
  const fmt = (x) => x.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const custs = Object.keys(IV_POOL), out = [];
  for (let k = 0; k < n; k++) {
    const cust = pick(custs), port = IV_POOL[cust], L = IV_LOC[port];
    const tr = r(), type = tr < 0.62 ? 'Freight' : (tr < 0.84 ? 'DET / DEM' : (tr < 0.95 ? 'MISC' : 'Proforma'));
    const code = type === 'DET / DEM' ? 'OD' : (type === 'MISC' ? 'MI' : 'OF');
    const no = L[0] + code + String(2601000 + k * 3 + Math.floor(r() * 3)).slice(-7) + (type === 'Proforma' ? 'PRF' : '');
    const day = 1 + Math.floor(r() * 43), d = new Date(2026, 9, day), due = new Date(2026, 9, day + 14);
    const status = type === 'Proforma' ? 'Draft' : stPick();
    const lines = [];
    if (type === 'Freight' || type === 'Proforma') {
      lines.push(['OFT', amt(600, 7200), 'USD', L[3], L[5]]);
      if (r() < 0.5) lines.push(['BAF', amt(120, 640), 'USD', L[3], L[5]]);
      if (r() < 0.6) lines.push(['THC-O', amt(180, 820), L[2], '—', L[4]]);
      if (r() < 0.3) lines.push(['DOC', amt(60, 260), L[2], '—', L[4]]);
    } else if (type === 'DET / DEM') lines.push([r() < 0.5 ? 'DEM' : 'DET', amt(240, 6400), L[2], '—', L[4]]);
    else lines.push([r() < 0.6 ? 'SEAL' : 'DOC', amt(15, 120), L[2], '—', L[4]]);
    const aud = 110000 + k * 4;
    lines.forEach((l, j) => l.push('AUD-26-' + (aud + j)));
    const live = ['Sent', 'Paid', 'Accepted', 'Credited'].includes(status);
    const gov = L[1] === 'IN' ? (live ? 'IRN ' + hex(4) + '…' + hex(4) : (status === 'Rejected' ? 'IRP error ' + pick(['2150', '2172', '2283']) : '—'))
      : (L[1] === 'MY' ? (live || status === 'Generated' ? 'MyInvois ' + hex(4).toUpperCase() + '…' + hex(4).toUpperCase() : (status === 'Rejected' ? 'MyInvois rejected' : '—')) : '—');
    out.push({ no, type, bkg: L[0] + 'B' + (2608000 + k), bl: 'BL-' + L[1] + '-' + (25000 + k), cntr: 'PILU' + (1100000 + k * 7), vvd: 'Vessel 0' + (1 + Math.floor(r() * 6)) + ' / 0' + (10 + Math.floor(r() * 89)) + pick(['E', 'W', 'N', 'S']),
      party: (IV_CUST[cust] || {}).name, cust, status, due: ['Draft', 'Pending validation'].includes(status) ? '—' : fmt(due),
      gov, files: status === 'Pending validation' ? '—' : (status === 'Draft' ? 'PDF' : 'PDF · JSON'), date: fmt(d), port, lines });
  }
  return out;
}
function ivMain(i) { const c = i.lines[0][2]; return i.lines.filter((l) => l[2] === c).reduce((a, l) => a + l[1], 0); }
function ivHash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; }
function ivSt2(i) {
  if (i.status === 'Cancelled' || i.status === 'Credited') return 'Cancelled';
  if (i.status === 'Paid') return ['Paid', 'Receipted'][ivHash(i.no) % 2];
  if (i.status === 'Draft') return 'Draft'; // review 03-Dec: drafts show as Draft, not Unpaid
  return 'Unpaid';
}
  var BASE = null;
  function all() {
    if (!BASE) BASE = IV_SEED.concat(ivGen(491));
    var d = {}; try { d = JSON.parse(localStorage.getItem('girs.inv.v3') || '{}') || {}; } catch (e) {}
    return (d.gen || []).concat(d.vy || [], BASE).map(function (i) {
      var o = Object.assign({}, i, { status: (d.st && d.st[i.no]) || i.status });
      o.st2 = ivSt2(o); o.amt = ivMain(o); o.cur = o.lines[0][2];
      return o;
    });
  }
  window.GirsInv = { all: all };
})();
