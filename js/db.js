/* ArbitrageX data layer.
   localStorage is the database: products (with supplier offers), transactions, marketplace
   listings, watchlist, activity log, user accounts and the admin session. */
(function (w) {
  'use strict';
  var KEY = 'ax:db:v1', SESSION = 'ax:session', TTL = 12 * 3600 * 1000;
  var AX = w.AX = w.AX || {};
  var st = null;

  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); return true; }
    catch (e) { return false; }                       // quota exceeded or storage blocked
  }
  function load() {
    try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) { st = null; }
    if (!st || st.version !== w.AX_SEED.version) { st = clone(w.AX_SEED); persist(); }
  }
  load();
  /* keep several open tabs in sync: another tab changed the database */
  w.addEventListener('storage', function (e) {
    if (e.key === KEY && e.newValue) { try { st = JSON.parse(e.newValue); } catch (x) {} }
  });

  /* ---------- formatting (Ethiopian Birr only) ---------- */
  var nf0 = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  var nf2 = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  AX.fmt = {
    etb: function (x, dec) {
      x = +x || 0; var d = dec === undefined ? (Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 2) : dec;
      return (x < 0 ? '-' : '') + 'ETB ' + (d ? nf2 : nf0).format(Math.abs(x));
    },
    sgn: function (x, dec) { return (x >= 0 ? '+' : '-') + 'ETB ' + (dec ? nf2 : nf0).format(Math.abs(x)); },
    date: function (iso) {
      var d = new Date(iso.length === 10 ? iso + 'T12:00:00' : iso);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    },
    ago: function (iso) {
      var s = (Date.now() - new Date(iso).getTime()) / 1000;
      if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago';
      if (s < 86400) return Math.floor(s / 3600) + ' h ago'; if (s < 86400 * 30) return Math.floor(s / 86400) + ' days ago';
      return AX.fmt.date(iso);
    },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  };

  /* ---------- derived product metrics ---------- */
  function derive(p) {
    var offs = (p.offers || []).map(function (o) {
      var price = +o.price || 0, ship = +o.ship || 0;
      return { m: o.m, price: price, ship: ship, rating: +o.rating || 0, avail: o.avail, total: price + ship, ok: o.avail !== 'Out of stock' };
    }).sort(function (a, b) { return a.ok !== b.ok ? (a.ok ? -1 : 1) : a.total - b.total; });
    var d = clone(p), best = offs[0] || { m: 'None', price: 0, ship: 0, total: 0, ok: false };
    d.offs = offs; d.best = best; d.supplier = best.m; d.buy = best.price; d.ship = best.ship;
    d.fees = +p.fees || 0; d.other = +p.other || 0; d.sell = +p.sell || 0; d.qty = +p.qty || 0;
    d.expenses = d.ship + d.fees + d.other; d.invest = d.buy + d.expenses; d.profit = d.sell - d.invest;
    d.roi = d.invest ? d.profit / d.invest * 100 : 0; d.margin = d.sell ? d.profit / d.sell * 100 : 0;
    d.tag = d.roi >= 15 ? ['strong', 'Strong'] : d.roi >= 8 ? ['active', 'Active'] : d.roi > 0 ? ['low', 'Low margin'] : ['loss', 'Unprofitable'];
    d.url = 'calculator.html?buy=' + d.buy + '&sell=' + d.sell + '&ship=' + d.ship + '&fees=' + d.fees + '&tax=0&other=' + d.other + '&name=' + encodeURIComponent(d.short || d.name);
    return d;
  }
  AX.derive = derive;

  /* ---------- products ---------- */
  AX.allProducts = function () { return st.products.map(derive); };
  AX.products = function () { return AX.allProducts().filter(function (p) { return p.status === 'published'; }); };
  AX.product = function (id) { var r = st.products.filter(function (p) { return p.id === id; })[0]; return r ? derive(r) : null; };
  AX.rawProduct = function (id) { var r = st.products.filter(function (p) { return p.id === id; })[0]; return r ? clone(r) : null; };
  AX.categories = function () {
    var c = []; AX.products().forEach(function (p) { if (c.indexOf(p.cat) < 0) c.push(p.cat); }); return c;
  };
  AX.markets = function () {
    var m = st.markets.slice();
    st.products.forEach(function (p) { p.offers.forEach(function (o) { if (m.indexOf(o.m) < 0) m.push(o.m); }); });
    return m;
  };
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'product'; }
  AX.saveProduct = function (p) {
    var isNew = !p.id || !AX.rawProduct(p.id);
    if (isNew) {
      var base = slug(p.short || p.name), id = base, n = 2;
      while (AX.rawProduct(id)) id = base + '-' + n++;
      p.id = id; p.created = new Date().toISOString().slice(0, 10); st.products.push(p);
    } else {
      st.products = st.products.map(function (x) { return x.id === p.id ? Object.assign({}, x, p) : x; });
    }
    if (!persist()) { load(); return null; }
    AX.log((isNew ? 'Added product ' : 'Updated product ') + AX.rawProduct(p.id).name);
    return p.id;
  };
  AX.deleteProduct = function (id) {
    var p = AX.rawProduct(id); if (!p) return;
    st.products = st.products.filter(function (x) { return x.id !== id; });
    st.listings = st.listings.filter(function (l) { return l.pid !== id; });
    delete st.watch[id]; persist(); AX.log('Deleted product ' + p.name);
  };

  /* ---------- transactions ---------- */
  AX.transactions = function () { return st.transactions.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : (a.id < b.id ? 1 : -1); }); };
  AX.addTransaction = function (t) {
    var max = st.transactions.reduce(function (m, x) { return Math.max(m, parseInt(String(x.id).replace(/\D/g, ''), 10) || 0); }, 1000);
    t.id = 'TX-' + (max + 1); st.transactions.push(t); persist();
    AX.log((t.type === 'Sale' ? 'Sold ' : t.type === 'Refund' ? 'Refund for ' : 'Bought ') + t.units + ' × ' + t.product + (t.type === 'Sale' ? ' on ' : ' via ') + t.market + ' (' + AX.fmt.etb(Math.abs(t.amount)) + ')');
    return t;
  };
  AX.updateTransaction = function (id, patch) {
    var found = null;
    st.transactions = st.transactions.map(function (t) {
      if (t.id !== id) return t;
      found = Object.assign({}, t, patch);
      return found;
    });
    if (found) { persist(); AX.log('Updated ' + id + ' status to ' + found.status); }
    return found;
  };

  /* ---------- marketplace listings & seller inquiries ---------- */
  AX.listings = function () { return clone(st.listings); };
  AX.saveListing = function (l) {
    if (l.id) {
      var updated = null;
      st.listings = st.listings.map(function (x) {
        if (x.id !== l.id) return x;
        updated = Object.assign({}, x, l);
        return updated;
      });
      if (updated) { persist(); AX.log('Updated listing ' + updated.title); return updated; }
    }
    var max = st.listings.reduce(function (m, x) { return Math.max(m, parseInt(String(x.id).replace(/\D/g, ''), 10) || 0); }, 100);
    l.id = 'L-' + (max + 1); st.listings.push(l); persist(); AX.log('Listed ' + l.title);
    return l;
  };
  AX.removeListing = function (id) { st.listings = st.listings.filter(function (l) { return l.id !== id; }); persist(); };

  AX.inquiries = {
    all: function () { return clone(st.inquiries || []); },
    add: function (inq) {
      st.inquiries = st.inquiries || [];
      var max = st.inquiries.reduce(function (m, x) { return Math.max(m, parseInt(String(x.id).replace(/\D/g, ''), 10) || 0); }, 300);
      inq.id = 'INQ-' + (max + 1);
      inq.at = new Date().toISOString();
      inq.status = inq.status || 'Sent';
      st.inquiries.unshift(inq);
      persist();
      AX.log('Sent inquiry to ' + inq.seller + ' for ' + inq.title);
      return inq;
    },
    remove: function (id) {
      st.inquiries = (st.inquiries || []).filter(function (x) { return x.id !== id; });
      persist();
    }
  };

  /* ---------- saved calculator deal scenarios ---------- */
  AX.deals = {
    all: function () { return clone(st.deals || []); },
    save: function (deal) {
      st.deals = st.deals || [];
      var max = st.deals.reduce(function (m, x) { return Math.max(m, parseInt(String(x.id).replace(/\D/g, ''), 10) || 0); }, 500);
      deal.id = 'DL-' + (max + 1);
      deal.at = new Date().toISOString();
      st.deals.unshift(deal);
      st.deals = st.deals.slice(0, 20);
      persist();
      AX.log('Saved deal scenario: ' + deal.name);
      return deal;
    },
    remove: function (id) {
      st.deals = (st.deals || []).filter(function (x) { return x.id !== id; });
      persist();
    }
  };

  /* ---------- watchlist & live price alerts ---------- */
  AX.watch = {
    all: function () { return clone(st.watch); },
    has: function (id) { return !!st.watch[id]; },
    ids: function () { return Object.keys(st.watch).filter(function (id) { return AX.rawProduct(id); }); },
    add: function (id, target) {
      var p = AX.product(id); if (!p) return;
      st.watch[id] = st.watch[id] || { target: target || Math.round(p.buy * 0.96), alert: true };
      if (target !== undefined && target !== null && !isNaN(target)) st.watch[id].target = +target;
      persist();
    },
    remove: function (id) { delete st.watch[id]; persist(); },
    set: function (id, patch) { if (st.watch[id]) { Object.assign(st.watch[id], patch); persist(); } },
    target: function (p) { return st.watch[p.id] ? st.watch[p.id].target : Math.round(p.buy * 0.96); }
  };
  AX.alerts = function () {
    return AX.watch.ids().map(function (id) {
      var p = AX.product(id), w = st.watch[id];
      if (!p || p.status !== 'published' || !w || !w.alert || p.buy > w.target) return null;
      return { product: p, target: w.target, savings: w.target - p.buy };
    }).filter(Boolean);
  };

  /* ---------- profile, activity, backup, reset ---------- */
  AX.profile = function () { return clone(st.profile); };
  AX.saveProfile = function (p) { st.profile = p; persist(); AX.log('Updated profile details'); };
  AX.activity = function () { return clone(st.activity); };
  AX.log = function (text) {
    st.activity.unshift({ t: new Date().toISOString(), text: text }); st.activity = st.activity.slice(0, 60); persist();
  };
  AX.exportData = function () { return JSON.stringify(st, null, 2); };
  AX.importData = function (jsonStr) {
    var parsed = JSON.parse(jsonStr);
    if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.transactions)) {
      throw new Error('Invalid ArbitrageX backup file.');
    }
    parsed.version = w.AX_SEED.version;
    parsed.users = parsed.users && parsed.users.length ? parsed.users : clone(w.AX_SEED.users);
    parsed.markets = Array.isArray(parsed.markets) ? parsed.markets : clone(w.AX_SEED.markets);
    parsed.listings = Array.isArray(parsed.listings) ? parsed.listings : [];
    parsed.watch = parsed.watch || {};
    parsed.activity = Array.isArray(parsed.activity) ? parsed.activity : [];
    st = parsed;
    if (!persist()) { load(); return false; }
    AX.log('Imported catalog backup');
    return true;
  };
  AX.reset = function () { st = clone(w.AX_SEED); persist(); };

  /* ---------- authentication (browser-only; the account list lives in localStorage) ---------- */
  AX.auth = {
    user: function () {
      try {
        var s = JSON.parse(localStorage.getItem(SESSION));
        if (s && Date.now() - s.at < TTL) return s;
      } catch (e) {}
      return null;
    },
    login: function (email, pw) {
      var e = String(email || '').trim().toLowerCase();
      var u = st.users.filter(function (x) { return x.email.toLowerCase() === e && x.password === pw; })[0];
      if (!u) return null;
      var s = { email: u.email, name: u.name, role: u.role, at: Date.now() };
      localStorage.setItem(SESSION, JSON.stringify(s)); AX.log(u.name + ' signed in'); return s;
    },
    logout: function () { localStorage.removeItem(SESSION); },
    require: function () {
      if (!AX.auth.user()) { location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop())); return false; }
      return true;
    }
  };

  /* ---------- deterministic 30 day price history (derived from the product's current best price) ---------- */
  AX.history = function (p) {
    var h = 0, i, s = p.id; for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    var rnd = function () { h = (h + 0x6D2B79F5) >>> 0; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    var gauss = function () { return Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd()); };
    var base = p.buy || 1, v = base * 1.07, out = [];
    for (i = 0; i < 30; i++) {
      v += (base - v) * 0.12 + gauss() * base * 0.012;
      out.push(Math.round(v * (i === 9 || i === 10 ? 0.93 : 1)));
    }
    out[29] = base; return out;
  };
})(window);
