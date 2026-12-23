// Chargeline Invoicing (China) — shared data for Chargeline Workbench, Govt. Portal Submissions and Invoice List.
// A submission batch is created in the Workbench (Send to GTIMS); GTIMS returns tax and the Golden Tax result per invoice.
// Sample values only: batch numbers, statuses, rejection reasons and statutory invoice (fapiao) numbers are placeholders.
(function () {
  var KB = 'girs.cgt.batches.v1', KI = 'girs.cgt.inv.v1';
  var get = function (k) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return Array.isArray(v) ? v : null; } catch (e) { return null; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var fp = function (n) { return '2631200000' + String(4800000000 + n * 7919).slice(0, 10); };
  var ST = function (n, d, amt, tax, st) { return { no: fp(n), date: d, amt: amt, tax: tax, st: st || 'Issued' }; };
  // invoice: no, type, cur, amt (excl. tax), tax (GTIMS-returned, null until response), batch, gtims, gt, stat [statutory invoices], cust, bls, date, status, gfs, reason
  var INV0 = [
    { no: 'CNOF2619201', type: 'Freight', cur: 'USD', amt: 10400, tax: 624, batch: 'CN-GT-20261209-00427', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['SHSS60061300', 'SHSS60061400'], date: '2026-12-09', stat: [ST(1, '2026-12-09', 10400, 624)] },
    { no: 'CNOF2619202', type: 'Freight', cur: 'CNY', amt: 2150, tax: 129, batch: 'CN-GT-20261209-00427', gtims: 'Partially rejected', gt: 'Mixed', cust: 'CN002 · Shipper B', bls: ['SHSS60061500', 'SHSS60061600', 'SHSS60061700'], date: '2026-12-09', stat: [ST(2, '2026-12-09', 1450, 87), ST(9, '2026-12-09', 700, 42, 'Rejected')], reason: 'Buyer tax ID does not match the Golden Tax record' },
    { no: 'CNDD2619203', type: 'D&D', cur: 'CNY', amt: 5400, tax: 324, batch: 'CN-GT-20261209-00427', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['SHSS60061300', 'SHSS60061800'], date: '2026-12-09', stat: [ST(3, '2026-12-09', 5400, 324)] },
    { no: 'CNOF2619198', type: 'Freight', cur: 'USD', amt: 50957, tax: null, batch: 'CN-GT-20261209-00426', gtims: 'Processing', gt: 'Pending', cust: 'CN002 · Shipper B', bls: ['NBSS60040100', 'NBSS60040200'], date: '2026-12-09', stat: [] },
    { no: 'CNOF2619195', type: 'Freight', cur: 'CNY', amt: 98000, tax: 5880, batch: 'CN-GT-20261209-00425', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['QDSS60030100', 'QDSS60030200'], date: '2026-12-09', stat: [ST(4, '2026-12-09', 98000, 5880)] },
    { no: 'CNOF2619196', type: 'Freight', cur: 'CNY', amt: 52550, tax: 3153, batch: 'CN-GT-20261209-00425', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN002 · Shipper B', bls: ['QDSS60030300'], date: '2026-12-09', stat: [ST(5, '2026-12-09', 52550, 3153)] },
    { no: 'CNMI2619197', type: 'Misc.', cur: 'CNY', amt: 21000, tax: 1917, batch: 'CN-GT-20261209-00425', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['QDSS60030100'], date: '2026-12-09', stat: [ST(6, '2026-12-09', 21000, 1917)] },
    { no: 'CNOF2619193', type: 'Freight', cur: 'USD', amt: 61900, tax: 3714, batch: 'CN-GT-20261209-00424', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['SHSS60058100', 'SHSS60058200'], date: '2026-12-09', stat: [ST(7, '2026-12-09', 61900, 3714)] },
    { no: 'CNOF2619194', type: 'Freight', cur: 'USD', amt: 22982, tax: 1704, batch: 'CN-GT-20261209-00424', gtims: 'Partially rejected', gt: 'Mixed', cust: 'CN002 · Shipper B', bls: ['SHSS60058300'], date: '2026-12-09', stat: [ST(8, '2026-12-09', 22982, 1704)], reason: 'Charge description exceeds the Golden Tax length limit on 2 lines' },
    { no: 'CNOF2619191', type: 'Freight', cur: 'CNY', amt: 26400, tax: null, batch: 'CN-GT-20261209-00423', gtims: 'Rejected', gt: 'Not submitted', cust: 'CN002 · Shipper B', bls: ['DLSS60020100'], date: '2026-12-09', stat: [], reason: 'Seller tax registration not active for this office in GTIMS' },
    { no: 'CNOF2619187', type: 'Freight', cur: 'USD', amt: 72000, tax: 4320, batch: 'CN-GT-20261208-00422', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['YTSS60010100'], date: '2026-12-08', stat: [ST(10, '2026-12-08', 72000, 4320)] },
    { no: 'CNOF2619188', type: 'Freight', cur: 'USD', amt: 41000, tax: 2460, batch: 'CN-GT-20261208-00422', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN002 · Shipper B', bls: ['YTSS60010200'], date: '2026-12-08', stat: [ST(11, '2026-12-08', 41000, 2460)] },
    { no: 'CNOF2619189', type: 'Freight', cur: 'USD', amt: 18000, tax: 1080, batch: 'CN-GT-20261208-00422', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN001 · Shipper A', bls: ['YTSS60010300'], date: '2026-12-08', stat: [ST(12, '2026-12-08', 18000, 1080)] },
    { no: 'CNDD2619190', type: 'D&D', cur: 'USD', amt: 6052, tax: 888, batch: 'CN-GT-20261208-00422', gtims: 'Acknowledged', gt: 'Accepted', cust: 'CN002 · Shipper B', bls: ['YTSS60010200'], date: '2026-12-08', stat: [ST(13, '2026-12-08', 6052, 888)] }
  ];
  INV0.forEach(function (i) { i.status = 'Unpaid'; i.gfs = i.gtims === 'Acknowledged' ? 'Posted' : 'Pending'; });
  // batch: id, at (submitted), port, type, lines, gtims, gt, upd (last update)
  var BAT0 = [
    { id: 'CN-GT-20261209-00427', at: '2026-12-09 16:42', port: 'CNSHA', type: 'Initial', lines: 7, gtims: 'Partially rejected', gt: 'Mixed', upd: '2026-12-09 16:44' },
    { id: 'CN-GT-20261209-00426', at: '2026-12-09 15:10', port: 'CNNGB', type: 'Initial', lines: 18, gtims: 'Processing', gt: 'Pending', upd: '2026-12-09 15:12' },
    { id: 'CN-GT-20261209-00425', at: '2026-12-09 13:18', port: 'CNQIN', type: 'Initial', lines: 33, gtims: 'Acknowledged', gt: 'Accepted', upd: '2026-12-09 13:31' },
    { id: 'CN-GT-20261209-00424', at: '2026-12-09 11:46', port: 'CNSHA', type: 'Initial', lines: 25, gtims: 'Partially rejected', gt: 'Mixed', upd: '2026-12-09 12:02' },
    { id: 'CN-GT-20261209-00423', at: '2026-12-09 10:22', port: 'CNDLC', type: 'Initial', lines: 7, gtims: 'Rejected', gt: 'Not submitted', upd: '2026-12-09 10:28' },
    { id: 'CN-GT-20261208-00422', at: '2026-12-08 17:05', port: 'CNYTN', type: 'Initial', lines: 42, gtims: 'Acknowledged', gt: 'Accepted', upd: '2026-12-08 17:24' }
  ];
  // Sample batches are dated 08–09 Dec 2026; they move forward with today so they stay inside the default 30-day period
  (function () { var base = new Date(2026, 11, 23), t = new Date(), off = Math.floor((new Date(t.getFullYear(), t.getMonth(), t.getDate()) - base) / 864e5); if (off <= 0) return;
    var sh = function (v) { var m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/); if (!m) return v; var d = new Date(+m[1], +m[2] - 1, +m[3] + off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + m[4]; };
    var shId = function (id) { return String(id).replace(/(\d{4})(\d{2})(\d{2})(-\d{5})$/, function (_, y, mo, d, n) { return sh(y + '-' + mo + '-' + d).replace(/-/g, '') + n; }); };
    BAT0.forEach(function (b) { b.id = shId(b.id); b.at = sh(b.at); b.upd = sh(b.upd); });
    INV0.forEach(function (i) { i.batch = shId(i.batch); i.date = sh(i.date); (i.stat || []).forEach(function (x) { x.date = sh(x.date); }); }); })();
  var batches = function () { var b = get(KB); return b || BAT0.map(function (x) { return Object.assign({}, x); }); };
  var invoices = function () { var i = get(KI); return i || INV0.map(function (x) { return JSON.parse(JSON.stringify(x)); }); };
  var pad = function (n, w) { return String(n).padStart(w, '0'); };
  var now = function () { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1, 2) + '-' + pad(d.getDate(), 2) + ' ' + pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2); };
  var nextBatch = function (b) { var n = b.reduce(function (m, x) { return Math.max(m, +String(x.id).slice(-5) || 0); }, 0) + 1, t = now().slice(0, 10).replace(/-/g, ''); return 'CN-GT-' + t + '-' + pad(n, 5); };
  var nextInv = function (inv, code) { var n = inv.reduce(function (m, x) { return Math.max(m, +String(x.no).slice(-5) || 0); }, 0) + 1; return 'CN' + code + '26' + pad(n, 5); };
  var CODE = { 'Freight': 'OF', 'D&D': 'DD', 'Misc.': 'MI' };
  // lines: [{ id, bl, billTo, grp ('Freight' | 'D&D' | 'Misc.'), cur, amt, port }] → one invoice per Bill to Party + charge group + currency
  var send = function (lines, type) {
    var b = batches(), inv = invoices(), id = nextBatch(b), at = now(), g = {};
    lines.forEach(function (l) { var k = [l.billTo, l.grp, l.cur].join('|'); var o = g[k] || (g[k] = { cust: l.billTo, type: l.grp, cur: l.cur, amt: 0, bls: [] }); o.amt += +l.amt || 0; if (o.bls.indexOf(l.bl) < 0) o.bls.push(l.bl); });
    var made = Object.keys(g).map(function (k) { var o = g[k], no = nextInv(inv, CODE[o.type] || 'OF'); var r = { no: no, type: o.type, cur: o.cur, amt: Math.round(o.amt * 100) / 100, tax: null, batch: id, gtims: 'Sent', gt: 'Pending', cust: o.cust, bls: o.bls, date: at.slice(0, 10), stat: [], status: 'Unpaid', gfs: 'Pending' }; inv.push(r); return r; });
    var ports = Array.from(new Set(lines.map(function (l) { return l.port; })));
    b.unshift({ id: id, at: at, port: ports.length === 1 ? ports[0] : ports.join(', '), type: type || 'Initial', lines: lines.length, gtims: 'Sent', gt: 'Pending', upd: at });
    put(KB, b); put(KI, inv);
    return { id: id, invoices: made.map(function (r) { return r.no; }) };
  };
  // Resubmit the rejected invoices of a batch as a new "Resubmission" batch
  var resubmit = function (batchId) {
    var b = batches(), inv = invoices(), old = b.find(function (x) { return x.id === batchId; }); if (!old) return null;
    var rej = inv.filter(function (i) { return i.batch === batchId && (i.gtims === 'Rejected' || i.gtims === 'Partially rejected'); });
    var id = nextBatch(b), at = now();
    old.snap = rej.map(function (i) { return JSON.parse(JSON.stringify(i)); }); // the rejected invoices as they were, kept on the original batch
    rej.forEach(function (i) { i.prevBatch = batchId; i.batch = id; i.gtims = 'Sent'; i.gt = 'Pending'; i.reason = ''; });
    b.unshift({ id: id, at: at, port: old.port, type: 'Resubmission', lines: rej.reduce(function (n, i) { return n + Math.max(1, i.bls.length); }, 0), gtims: 'Sent', gt: 'Pending', upd: at, from: batchId });
    old.resolvedBy = id; old.upd = at;
    put(KB, b); put(KI, inv);
    return id;
  };
  // Batch totals come from its invoices (amount excl. tax, tax and incl. tax per currency)
  var totals = function (batchId, inv) {
    var r = { amt: {}, tax: {}, inc: {}, taxPending: false, stat: 0, n: 0 };
    (inv || invoices()).filter(function (i) { return i.batch === batchId; }).forEach(function (i) {
      r.n++; r.amt[i.cur] = (r.amt[i.cur] || 0) + i.amt; r.stat += (i.stat || []).filter(function (s) { return s.st !== 'Rejected'; }).length;
      if (i.tax == null) r.taxPending = true; else r.tax[i.cur] = (r.tax[i.cur] || 0) + i.tax;
      r.inc[i.cur] = (r.inc[i.cur] || 0) + i.amt + (i.tax || 0); });
    return r;
  };
  var money = function (m, dec) { var k = Object.keys(m || {}).sort(function (a, b) { return a === 'USD' ? -1 : b === 'USD' ? 1 : a.localeCompare(b); }); if (!k.length) return '—';
    return k.map(function (c) { return c + ' ' + (+m[c]).toLocaleString('en-US', { minimumFractionDigits: dec == null ? 2 : dec, maximumFractionDigits: dec == null ? 2 : dec }); }).join(' + '); };
  // Status tag tones (chip t-*)
  var TONE = { 'Ready': 't-ok', 'Warning': 't-warn', 'Blocked': 't-bad', 'Sent': 't-info', 'Processing': 't-info', 'Acknowledged': 't-ok', 'Partially rejected': 't-warn', 'Rejected': 't-bad',
    'Pending': 't-neutral', 'Accepted': 't-ok', 'Mixed': 't-warn', 'Not submitted': 't-bad', 'Issued': 't-ok', 'Unpaid': 't-warn', 'Paid': 't-ok', 'Posted': 't-info' };
  window.GirsChina = { batches: batches, invoices: invoices, send: send, resubmit: resubmit, totals: totals, money: money, TONE: TONE, KB: KB, KI: KI,
    GTIMS_ST: ['Sent', 'Processing', 'Acknowledged', 'Partially rejected', 'Rejected'], GT_ST: ['Pending', 'Accepted', 'Mixed', 'Not submitted'] };
})();
