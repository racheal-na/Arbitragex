/* ArbitrageX page renderers: every public page is built from the localStorage database (db.js). */
(function (w) {
  'use strict';
  var AX = w.AX, F = AX.fmt, esc = F.esc, etb = F.etb;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- icons ---------- */
  var IC = {
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ext: '<path d="M14 4h6v6"/><path d="M20 4 10 14"/><path d="M18 14v5H5V6h5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8"/><path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8z"/><path d="M10 21h4"/>',
    logout: '<path d="M9 4H5v16h4"/><path d="M16 8l4 4-4 4M20 12H9"/>', down: '<path d="m6 9 6 6 6-6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', export: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
  };
  var ic = AX.ic = function (n, c) { return '<svg class="icon ' + (c || '') + (n === 'starf' ? ' icon-fill' : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + IC[n === 'starf' ? 'star' : n] + '</svg>'; };

  /* ---------- shared template helpers ---------- */
  var imgSrc = AX.imgSrc = function (p) {
    var v = p && p.img ? String(p.img) : 'box';
    if (v.indexOf('data:') === 0 || v.indexOf('http://') === 0 || v.indexOf('https://') === 0 || v.indexOf('/') > -1) return v;
    if (/\.(png|jpe?g|webp|gif|svg)$/i.test(v)) return 'assets/images/' + v;
    return 'assets/images/' + v + '.jpg';
  };
  var im = AX.im = function (p, s) { return '<img src="' + esc(imgSrc(p)) + '" alt="" width="' + s + '" height="' + s + '" loading="lazy">'; };
  var badge = AX.badge = function (p) { return '<span class="badge ' + { strong: 'badge-success', active: 'badge-info', low: 'badge-warn', loss: 'badge-danger' }[p.tag[0]] + '">' + p.tag[1] + '</span>'; };
  var stars = function (r) { return '<span class="stars" title="Seller rating ' + r + ' out of 5">' + ic('starf') + '<span>' + Number(r).toFixed(1) + '</span><span class="sr-only"> out of 5</span></span>'; };
  var saveBtn = function (id) { return '<button class="save-btn" type="button" data-id="' + esc(id) + '" aria-pressed="false" aria-label="Save to watchlist">' + ic('star') + '</button>'; };
  var empty = function (t, d) { return '<div class="empty"><strong>' + t + '</strong>' + d + '</div>'; };
  var tabs = function (list, label) {
    return '<div class="tabs" role="tablist" aria-label="' + label + '" data-tabs>' + list.map(function (t, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + t[0] + '" aria-controls="' + t[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + esc(t[1]) + '</button>';
    }).join('') + '</div>';
  };
  var chips = function (vals) {
    return '<button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>' + vals.map(function (v) { return '<button class="chip" type="button" data-filter="' + esc(v[0]) + '" aria-pressed="false">' + esc(v[1]) + '</button>'; }).join('');
  };
  var positives = function (ps) { return ps.filter(function (p) { return p.profit > 0; }); };
  var potential = function (ps) { return positives(ps).reduce(function (s, p) { return s + p.profit * p.qty; }, 0); };
  var avgRoi = function (ps) { var x = positives(ps); return x.length ? x.reduce(function (s, p) { return s + p.roi; }, 0) / x.length : 0; };
  var view = $('#view');
  var short = function (d) { return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };
  var daysAgo = function (n) { var d = new Date(); d.setDate(d.getDate() - n); return d; };
  var noProducts = empty('No products yet', 'An administrator can add products from the <a href="admin.html">admin dashboard</a>.');

  /* ---------- chrome shared by all pages: auth menu, notifications, admin link ---------- */
  function renderAlerts() {
    var host = $('#notif-dropdown');
    if (!host) return;
    var alerts = AX.alerts ? AX.alerts() : [];
    var badgeEl = $('.notif-badge', host), listEl = $('.notif-list', host), countEl = $('[data-alert-count]', host);
    if (badgeEl) { badgeEl.textContent = alerts.length; badgeEl.hidden = !alerts.length; }
    if (countEl) countEl.textContent = alerts.length ? alerts.length + ' price target' + (alerts.length > 1 ? 's' : '') + ' reached' : 'No active alerts';
    if (listEl) {
      listEl.innerHTML = alerts.length ? alerts.map(function (a) {
        var p = a.product;
        return '<a class="notif-item" href="comparison.html#cmp-' + esc(p.id) + '"><img src="' + esc(imgSrc(p)) + '" alt="" width="38" height="38"><div><strong>' + esc(p.short || p.name) + '</strong><small>' + etb(p.buy) + ' (target ' + etb(a.target) + ')</small></div></a>';
      }).join('') : '<div class="notif-empty">No watched products have hit your target price yet.</div>';
    }
  }
  AX.refreshAlerts = renderAlerts;

  function chrome() {
    var tb = $('.topbar-actions');
    if (tb && !$('#notif-dropdown')) {
      var wrap = document.createElement('div');
      wrap.className = 'dropdown';
      wrap.id = 'notif-dropdown';
      wrap.setAttribute('data-dropdown', '');
      wrap.innerHTML = '<button class="icon-btn notif-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="notif-menu" aria-label="Price alerts">' + ic('bell') + '<span class="notif-badge" hidden>0</span></button>' +
        '<div class="menu notif-menu" id="notif-menu" hidden><div class="menu-head"><strong>Price alerts</strong><small data-alert-count>No active alerts</small></div><hr><div class="notif-list"></div><hr><a href="watchlist.html">' + ic('target', 'icon-sm') + 'Manage watchlist &amp; targets</a></div>';
      tb.insertBefore(wrap, tb.firstChild);
      renderAlerts();
    }
    var u = AX.auth.user(), a = $('[data-auth]');
    if (a) {
      a.innerHTML = u ? '<div class="dropdown" data-dropdown><button class="profile-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="profile-menu" aria-label="Account menu"><span class="avatar">' + esc(u.name.split(' ').map(function (x) { return x[0]; }).join('').slice(0, 2).toUpperCase()) + '</span><span class="profile-name">' + esc(u.name) + '</span>' + ic('down', 'icon-sm') + '</button>' +
        '<div class="menu" id="profile-menu" hidden><div class="menu-head"><strong>' + esc(u.name) + '</strong><small>' + esc(u.email) + '</small></div><hr>' +
        '<a href="admin.html">' + ic('layers', 'icon-sm') + 'Admin dashboard</a><hr>' +
        '<button class="menu-item" type="button" data-signout>' + ic('logout', 'icon-sm') + 'Sign out</button></div></div>'
        : '<a class="btn btn-primary btn-sm" href="login.html">Sign in</a>';
    }
    $$('[data-admin-only]').forEach(function (el) { el.hidden = !u; });
    $$('[data-auth-nav]').forEach(function (el) { el.textContent = u ? 'Admin dashboard' : 'Sign in'; el.href = u ? 'admin.html' : 'login.html'; });
    $$('[data-signout]').forEach(function (b) { b.addEventListener('click', function () { AX.auth.logout(); location.href = 'index.html'; }); });
  }

  /* ================================================================ landing */
  function index() {
    var ps = AX.products(), ranked = positives(ps).sort(function (a, b) { return b.roi - a.roi; }).slice(0, 3);
    var feat = $('[data-featured]');
    if (feat) feat.innerHTML = ranked.map(function (p) {
      return '<article class="card opp-card"><div class="opp-top"><img src="' + esc(imgSrc(p)) + '" alt="" width="64" height="64" loading="lazy"><div><h3>' + esc(p.name) + '</h3><small>' + esc(p.cat) + '</small></div></div>' +
        '<div class="opp-route"><span>' + esc(p.supplier) + '</span>' + ic('arrow') + '<span>' + esc(p.sellAt) + '</span>' + badge(p) + '</div>' +
        '<dl class="opp-stats"><div><dt>Buy at</dt><dd>' + etb(p.buy) + '</dd></div><div><dt>Net profit</dt><dd class="profit">' + etb(p.profit) + '</dd></div><div><dt>ROI</dt><dd class="profit">' + p.roi.toFixed(1) + '%</dd></div></dl></article>';
    }).join('') || noProducts;
    var cats = $('[data-cats]');
    if (cats) cats.innerHTML = AX.categories().slice(0, 8).map(function (c) {
      var inCat = ps.filter(function (p) { return p.cat === c; });
      return '<a class="card cat-tile" href="discover.html?q=' + encodeURIComponent(c) + '"><img src="' + esc(imgSrc(inCat[0])) + '" alt="" width="56" height="56" loading="lazy"><span><strong>' + esc(c) + '</strong><small>' + inCat.length + ' tracked product' + (inCat.length > 1 ? 's' : '') + '</small></span></a>';
    }).join('');
    var mk = {}; ps.forEach(function (p) { p.offs.forEach(function (o) { mk[o.m] = 1; }); });
    var set = function (k, v) { $$('[data-stat="' + k + '"]').forEach(function (e) { e.textContent = v; }); };
    set('products', ps.length); set('markets', Object.keys(mk).length); set('potential', etb(potential(ps))); set('roi', avgRoi(ps).toFixed(1) + '%');
    var strip = $('[data-markets]'); if (strip) strip.innerHTML = AX.markets().slice(0, 6).map(function (m) { return '<b>' + esc(m) + '</b>'; }).join('');
  }

  /* ================================================================ discover */
  function discover() {
    var ps = AX.products();
    if (!ps.length) { view.innerHTML = noProducts; return; }
    var cards = ps.map(function (p, i) {
      var ok = p.offs.filter(function (o) { return o.ok; }).map(function (o) { return o.total; });
      var spread = ok.length ? Math.max.apply(null, ok) - Math.min.apply(null, ok) : 0;
      var mkts = '|' + p.offs.map(function (o) { return o.m; }).join('|') + '|';
      return '<article class="card product-card" data-item data-cat="' + esc(p.cat) + '" data-markets="' + esc(mkts) + '" data-buy="' + p.buy + '" data-roi="' + p.roi.toFixed(2) + '" data-order="' + i + '">' +
        '<div class="product-media"><a href="comparison.html#cmp-' + p.id + '" tabindex="-1"><img src="' + esc(imgSrc(p)) + '" alt="' + esc(p.name) + '" width="320" height="240" loading="lazy"></a><span class="badge badge-success">' + ic('check', 'icon-sm') + 'Lowest price</span>' + saveBtn(p.id) + '</div>' +
        '<div class="product-body"><span class="product-cat">' + esc(p.cat) + '</span><h2 class="product-title"><a href="comparison.html#cmp-' + p.id + '" style="color:inherit">' + esc(p.name) + '</a></h2>' +
        '<div class="price-row"><span class="price"><small>from</small>' + etb(p.buy) + '</span></div><div class="muted" style="font-size:.84rem">at ' + esc(p.supplier) + '</div>' +
        '<div class="product-meta"><span>' + p.offs.length + ' marketplace' + (p.offs.length > 1 ? 's' : '') + (spread ? ' · up to ' + etb(spread) + ' apart' : '') + '</span><span class="' + (p.roi > 0 ? 'pos' : 'neg') + '">' + (p.roi >= 0 ? '+' : '') + p.roi.toFixed(1) + '% ROI</span></div>' +
        '<div class="product-actions"><a class="btn btn-secondary btn-sm" href="comparison.html#cmp-' + p.id + '">Compare prices</a><a class="btn btn-primary btn-sm" href="' + esc(p.url) + '">Calculate</a></div></div></article>';
    }).join('');
    var mktOpts = '<option value="all">All marketplaces</option>' + AX.markets().map(function (m) { return '<option value="' + esc(m) + '">' + esc(m) + '</option>'; }).join('');
    view.innerHTML = '<div data-scope class="stack"><section class="card card-pad stack" style="gap:16px" aria-label="Search and filters"><div class="toolbar">' +
      '<div class="input-affix icon-left grow"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="input" type="search" data-search placeholder="Search by product, brand or category" aria-label="Search products"></div>' +
      '<label class="sr-only" for="mkt-filter">Filter by marketplace</label><select class="select" id="mkt-filter" data-market-filter>' + mktOpts + '</select>' +
      '<label class="sr-only" for="sort">Sort products</label><select class="select" id="sort" data-sort><option value="default">Sort: Featured</option><option value="buy">Price: low to high</option><option value="-buy">Price: high to low</option><option value="-roi">Highest ROI</option></select></div>' +
      '<div class="chips" role="group" aria-label="Filter by category">' + chips(AX.categories().map(function (c) { return [c, c]; })) + '<button class="chip" type="button" data-profitable-only aria-pressed="false" style="margin-left:auto">Profitable only</button></div></section>' +
      '<p class="result-count" aria-live="polite" data-count></p><div class="product-grid" data-grid>' + cards + '</div>' +
      '<div class="empty" data-empty hidden><strong>No products match your search</strong>Try a different keyword or clear the filters.</div></div>';
  }

  /* ================================================================ comparison */
  function comparison() {
    var ps = AX.products();
    if (!ps.length) { view.innerHTML = noProducts; return; }
    var panels = ps.map(function (p, i) {
      var av = p.offs.filter(function (o) { return o.ok; }).map(function (o) { return o.total; });
      var avg = av.reduce(function (s, x) { return s + x; }, 0) / (av.length || 1);
      var offers = p.offs.map(function (o, oi) {
        var best = o === p.best, delta = o.total - p.best.total;
        var cls = 'offer' + (best ? ' best' : '') + (o.ok ? '' : ' unavailable');
        var av2 = o.avail === 'In stock' ? 'badge-success' : !o.ok ? 'badge-danger' : 'badge-warn';
        return '<article class="card ' + cls + '" data-item data-cat="' + (o.ok ? 'ok' : 'out') + '" data-total="' + o.total + '" data-rating="' + o.rating + '" data-order="' + oi + '">' +
          (best ? '<div class="offer-flag">' + ic('check', 'icon-sm') + 'Cheapest available supplier</div>' : '') +
          '<div class="offer-top"><span class="mkt-mark" aria-hidden="true">' + esc(o.m[0]) + '</span><strong>' + esc(o.m) + '</strong>' + stars(o.rating) + '</div>' +
          '<img src="' + esc(imgSrc(p)) + '" alt="' + esc(p.short || p.name) + ' listing on ' + esc(o.m) + '" width="320" height="180" loading="lazy">' +
          '<div class="offer-rows"><div><span>Purchase price</span><b>' + etb(o.price) + '</b></div><div><span>Shipping</span><b>' + (o.ship ? etb(o.ship) : 'Free') + '</b></div>' +
          '<div><span>Versus cheapest</span><b class="' + (best ? 'pos' : '') + '">' + (best ? 'Best price' : F.sgn(delta)) + '</b></div><div><span>Availability</span><span class="badge ' + av2 + '">' + esc(o.avail) + '</span></div></div>' +
          '<div class="offer-total"><span>Total acquisition cost</span><strong class="' + (best ? 'pos' : '') + '">' + etb(o.total) + '</strong></div>' +
          '<div class="offer-link" style="display:grid;gap:8px">' + (o.ok ? '<a class="btn ' + (best ? 'btn-success' : 'btn-secondary') + ' btn-block btn-sm" href="calculator.html?buy=' + o.price + '&sell=' + p.sell + '&ship=' + o.ship + '&fees=' + p.fees + '&tax=0&other=' + p.other + '&name=' + encodeURIComponent((p.short || p.name) + ' via ' + o.m) + '">Calculate with this supplier</a><button class="btn btn-ghost btn-sm" type="button" data-quick-buy="' + esc(p.id) + '" data-market="' + esc(o.m) + '" data-total="' + o.total + '">Log 1-unit purchase</button>' : '<span class="btn btn-secondary btn-block btn-sm" aria-disabled="true" style="opacity:.6;cursor:not-allowed">Unavailable</span>') + '</div></article>';
      }).join('');
      var cell = function (l, v, c) { return '<div><small>' + l + '</small><strong class="' + (c || '') + '">' + v + '</strong></div>'; };
      var pc = p.profit > 0 ? 'pos' : 'neg';
      return '<div class="tab-panel stack" data-scope role="tabpanel" id="cmp-' + p.id + '" aria-labelledby="tab-cmp-' + p.id + '"' + (i ? ' hidden' : '') + '>' +
        '<section class="card compare-head"><img src="' + esc(imgSrc(p)) + '" alt="' + esc(p.name) + '" width="96" height="96"><div class="grow"><div class="compare-meta"><span class="badge">' + esc(p.cat) + '</span></div><h2>' + esc(p.name) + '</h2><p class="muted">' + p.offs.length + ' marketplace' + (p.offs.length > 1 ? 's' : '') + ' listing this product · cheapest available at <strong>' + esc(p.supplier) + '</strong></p></div>' +
        '<div class="page-actions" style="align-items:center"><button class="btn btn-secondary btn-sm save-btn" style="position:static;width:auto;height:auto;border-radius:var(--radius-sm);padding:0 12px" type="button" data-id="' + esc(p.id) + '" aria-pressed="false">' + ic('star', 'icon-sm') + '<span>Watch</span></button><a class="btn btn-secondary btn-sm" href="tracking.html#trk-' + p.id + '">' + ic('chart', 'icon-sm') + 'Price history</a><a class="btn btn-primary btn-sm" href="' + esc(p.url) + '">' + ic('calc', 'icon-sm') + 'Open in calculator</a></div></section>' +
        '<section class="summary-strip" aria-label="Price spread"><div class="card"><small>Lowest total cost</small><strong class="pos">' + etb(av.length ? Math.min.apply(null, av) : 0) + '</strong></div><div class="card"><small>Average total cost</small><strong>' + etb(Math.round(avg)) + '</strong></div><div class="card"><small>Highest total cost</small><strong>' + etb(av.length ? Math.max.apply(null, av) : 0) + '</strong></div><div class="card"><small>Max saving vs. highest</small><strong class="pos">' + etb(av.length ? Math.max.apply(null, av) - Math.min.apply(null, av) : 0) + '</strong></div></section>' +
        '<div class="toolbar"><div class="chips" role="group" aria-label="Availability filter"><button class="chip" type="button" data-filter="all" aria-pressed="true">All listings</button><button class="chip" type="button" data-filter="ok" aria-pressed="false">Available only</button></div>' +
        '<select class="select" data-sort aria-label="Sort listings" style="margin-left:auto"><option value="default">Sort: Best value</option><option value="total">Total cost: low to high</option><option value="-total">Total cost: high to low</option><option value="-rating">Highest seller rating</option></select></div>' +
        '<div class="offer-grid" data-grid>' + offers + '</div>' +
        '<section class="card" aria-label="Profit estimate"><div class="card-head"><div><h2>Profit estimate</h2><p>Buy from ' + esc(p.supplier) + ', resell on ' + esc(p.sellAt) + '. Total investment = purchase + shipping + fees + other expenses.</p></div></div><div class="card-body" style="padding:12px 0 0"><div class="profit-box">' +
        cell('Cheapest purchase price', etb(p.buy)) + cell('Recommended selling price', etb(p.sell)) + cell('Selling marketplace', esc(p.sellAt)) + cell('Shipping', etb(p.ship)) + cell('Platform fees', etb(p.fees)) + cell('Other expenses', etb(p.other)) +
        cell('Total investment', etb(p.invest)) + cell('Estimated net profit', etb(p.profit), pc) + cell('Estimated ROI', p.roi.toFixed(2) + '%', pc) + '</div></div></section></div>';
    }).join('');
    view.innerHTML = tabs(ps.map(function (p) { return ['cmp-' + p.id, p.short || p.name]; }), 'Choose a product to compare') + panels;
    $$('[data-quick-buy]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        var p = AX.product(b.dataset.quickBuy);
        if (!p) return;
        var total = parseFloat(b.dataset.total) || p.buy;
        AX.addTransaction({ date: new Date().toISOString().slice(0, 10), product: p.short || p.name, pid: p.id, type: 'Purchase', market: b.dataset.market, units: 1, amount: -Math.round(total), status: 'Pending' });
        AX.toast('Logged purchase of ' + (p.short || p.name) + ' from ' + b.dataset.market);
      });
    });
  }

  /* ================================================================ opportunities */
  function opportunities() {
    var ps = AX.products().sort(function (a, b) { return b.roi - a.roi; });
    if (!ps.length) { view.innerHTML = noProducts; return; }
    var pos = positives(ps);

    var kpi = function (label, value, cls) {
      return '<div><small>' + label + '</small><strong' + (cls ? ' class="' + cls + '"' : '') + '>' + value + '</strong></div>';
    };
    var cell = function (label, main, sub, cls) {
      return '<div class="opp-cell" data-label="' + label + '"><b' + (cls ? ' class="' + cls + '"' : '') + '>' + main + '</b>' + sub + '</div>';
    };
    var row = function (p, i) {
      var bar = Math.max(0, Math.min(100, p.roi / 40 * 100));
      return '<article class="opp-row' + (p.profit > 0 ? '' : ' loss') + '" data-item data-cat="' + p.tag[0] + '" data-roi="' + p.roi.toFixed(2) + '" data-profit="' + p.profit + '" data-buy="' + p.buy + '" data-order="' + i + '">' +
        '<div class="opp-prod">' + im(p, 48) + '<div><h2>' + esc(p.name) + '</h2>' +
          '<p class="opp-path"><span>' + esc(p.supplier) + '</span>' + ic('arrow') + '<span>' + esc(p.sellAt) + '</span></p></div></div>' +
        cell('Investment', etb(p.invest), '<small>' + etb(p.buy) + ' + ' + etb(p.expenses) + ' costs</small>') +
        cell('Net profit', etb(p.profit), '<small>Sell at ' + etb(p.sell) + '</small>', 'profit') +
        cell('ROI', p.roi.toFixed(1) + '%', '<span class="roi-bar" style="--w:' + bar.toFixed(0) + '%"><i></i></span><small>' + p.tag[1] + '</small>', 'profit') +
        '<div class="opp-actions"><a class="btn btn-secondary btn-sm" href="comparison.html#cmp-' + p.id + '">Compare</a><a class="btn btn-primary btn-sm" href="' + esc(p.url) + '">Calculate</a></div></article>';
    };

    var summary = '<section class="kpi-strip" aria-label="Summary">' +
      kpi('Active opportunities', pos.length) + kpi('Potential profit', etb(potential(ps)), 'pos') +
      kpi('Average ROI', avgRoi(ps).toFixed(1) + '%') + kpi('Best ROI', Math.max(0, ps[0].roi).toFixed(1) + '%', 'pos') + '</section>';

    var tools = '<section class="opp-tools" aria-label="Filters"><div class="toolbar">' +
      '<div class="input-affix icon-left grow">' + ic('search', 'icon-sm') + '<input class="input" type="search" data-search placeholder="Search" aria-label="Search opportunities"></div>' +
      '<label class="sr-only" for="sort">Sort opportunities</label><select class="select" id="sort" data-sort><option value="default">Sort: Recommended</option><option value="-roi">Highest ROI</option><option value="-profit">Highest net profit</option><option value="buy">Lowest purchase price</option></select>' +
      '<label class="roi-filter"><span>Min ROI: <output data-min-out>any</output></span><input type="range" data-min min="-10" max="30" step="1" value="-10" aria-label="Minimum ROI percent"></label></div>' +
      '<div class="chips" role="group" aria-label="Filter by status">' + chips([['strong', 'Strong'], ['active', 'Active'], ['low', 'Low margin'], ['loss', 'Unprofitable']]) + '</div></section>';

    view.innerHTML = '<div data-scope class="stack">' + summary + tools + '<p class="result-count" aria-live="polite" data-count></p>' +
      '<div class="opp-list"><div class="opp-head" aria-hidden="true"><span>Product</span><span>Investment</span><span>Net profit</span><span>ROI</span><span></span></div>' +
      '<div data-grid>' + ps.map(row).join('') + '</div></div>' +
      '<div class="empty" data-empty hidden><strong>No opportunities match</strong>Adjust the status filter, ROI slider or search term.</div></div>';
  }

  /* ================================================================ tracking */
  function trackChart(p, spanDays) {
    var days = spanDays || 30;
    var full = AX.history(p), h = full.slice(30 - days), n = h.length, tgt = AX.watch.target(p);
    var lo = Math.min(Math.min.apply(null, h), tgt) * 0.985, hi = Math.max.apply(null, h) * 1.015, span = (hi - lo) || 1;
    var Y = function (v) { return (hi - v) / span * 100; };
    var pts = h.map(function (v, i) { return [i / (n - 1) * 100, Y(v)]; });
    var line = 'M' + pts.map(function (q) { return q[0].toFixed(2) + ' ' + q[1].toFixed(2); }).join(' L');
    var yl = [0, 1, 2, 3, 4].map(function (k) { return '<span>' + etb(Math.round(hi - span * k / 4)) + '</span>'; }).join('');
    var mk = function (i, c, t) { return '<span class="marker" style="left:' + pts[i][0].toFixed(2) + '%;top:' + pts[i][1].toFixed(2) + '%;--c:' + c + '" title="' + t + '"></span>'; };
    var mn = Math.min.apply(null, h), mx = Math.max.apply(null, h), ty = Math.max(0, Math.min(100, Y(tgt)));
    var ticks = days === 7 ? [0, 2, 4, 6] : days === 14 ? [0, 4, 9, 13] : [0, 7, 14, 21, 29];
    var xl = ticks.map(function (d) { return '<span>' + short(daysAgo((n - 1) - d)) + '</span>'; }).join('');
    return '<div class="chart" role="img" aria-label="' + days + ' day price history for ' + esc(p.short || p.name) + ': low ' + etb(mn) + ', high ' + etb(mx) + ', current ' + etb(h[n - 1]) + ', target ' + etb(tgt) + '"><div class="y-axis" aria-hidden="true">' + yl + '</div>' +
      '<div class="plot" data-plot="' + esc(p.id) + '" data-days="' + days + '"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="area" d="' + line + ' L100 100 L0 100 Z"/><path class="line" d="' + line + '"/><line class="target" x1="0" x2="100" y1="' + ty.toFixed(2) + '" y2="' + ty.toFixed(2) + '"/></svg>' +
      mk(h.indexOf(mx), '#b91c1c', 'Highest ' + etb(mx)) + mk(h.indexOf(mn), '#2563eb', 'Lowest ' + etb(mn)) + mk(n - 1, '#059669', 'Current ' + etb(h[n - 1])) + '<span class="target-tag" style="top:' + ty.toFixed(2) + '%">Target ' + etb(tgt) + '</span>' +
      '<div class="chart-crosshair" aria-hidden="true"></div><div class="chart-dot" aria-hidden="true"></div><div class="chart-tip" aria-hidden="true"></div></div><div class="x-axis" aria-hidden="true">' + xl + '</div></div>' +
      '<div class="chart-legend"><span><i style="--c:#059669"></i>Current price</span><span><i style="--c:#2563eb"></i>Lowest recorded</span><span><i style="--c:#b91c1c"></i>Highest recorded</span><span><i class="dash"></i>Target price</span></div>';
  }
  function tracking() {
    var ps = AX.products();
    if (!ps.length) { view.innerHTML = noProducts; return; }
    var info = function (p, spanDays) {
      var days = spanDays || 30, h = AX.history(p).slice(30 - days), mn = Math.min.apply(null, h), mx = Math.max.apply(null, h);
      return { h: h, days: days, mn: mn, mx: mx, mnD: short(daysAgo((days - 1) - h.indexOf(mn))), mxD: short(daysAgo((days - 1) - h.indexOf(mx))), avg: h.reduce(function (s, x) { return s + x; }, 0) / h.length, chg: (h[h.length - 1] - h[0]) / h[0] * 100 };
    };
    function bindPlotHover(panel, p, days) {
      var plot = $('.plot', panel);
      if (!plot) return;
      var h = AX.history(p).slice(30 - days), n = h.length, tgt = AX.watch.target(p);
      var lo = Math.min(Math.min.apply(null, h), tgt) * 0.985, hi = Math.max.apply(null, h) * 1.015, span = (hi - lo) || 1;
      var cross = $('.chart-crosshair', plot), dot = $('.chart-dot', plot), tip = $('.chart-tip', plot);
      var move = function (clientX) {
        var r = plot.getBoundingClientRect();
        var pct = Math.max(0, Math.min(1, (clientX - r.left) / (r.width || 1)));
        var idx = Math.round(pct * (n - 1)), val = h[idx];
        var xPct = (idx / (n - 1)) * 100, yPct = (hi - val) / span * 100;
        cross.style.left = xPct.toFixed(2) + '%';
        dot.style.left = xPct.toFixed(2) + '%';
        dot.style.top = yPct.toFixed(2) + '%';
        tip.textContent = short(daysAgo((n - 1) - idx)) + ' · ' + etb(val);
        tip.style.left = (xPct > 65 ? Math.max(4, xPct - 28) : xPct + 2) + '%';
        plot.classList.add('is-hover');
      };
      plot.addEventListener('mousemove', function (e) { move(e.clientX); });
      plot.addEventListener('touchmove', function (e) { if (e.touches[0]) move(e.touches[0].clientX); }, { passive: true });
      plot.addEventListener('mouseleave', function () { plot.classList.remove('is-hover'); });
    }
    function renderPanelBody(panel, p, days) {
      var t = info(p, days), tg = AX.watch.target(p), hit = p.buy <= tg, watched = AX.watch.has(p.id), w = AX.watch.all()[p.id];
      var card = $('.card', panel);
      card.innerHTML = '<div class="card-head"><div style="display:flex;gap:14px;align-items:center"><img src="' + esc(imgSrc(p)) + '" alt="" width="48" height="48" style="border-radius:10px;border:1px solid var(--line);object-fit:cover"><div><h2>' + esc(p.name) + '</h2><p>Cheapest price at ' + esc(p.supplier) + ' · last ' + days + ' days</p></div></div>' +
        '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><div class="timeframe-group" role="group" aria-label="Timeframe">' +
        [7, 14, 30].map(function (d) { return '<button class="timeframe-btn" type="button" data-tf="' + d + '" aria-pressed="' + (d === days) + '">' + d + 'D</button>'; }).join('') +
        '</div><span class="badge ' + (hit ? 'badge-success' : 'badge-warn') + '">' + (hit ? 'Target reached' : 'Above target') + '</span></div></div>' +
        trackChart(p, days) +
        '<div class="stat-row"><div><small>Current price</small><strong>' + etb(t.h[t.h.length - 1]) + '</strong><em class="' + (t.chg <= 0 ? 'pos' : 'neg') + '">' + (t.chg >= 0 ? '+' : '') + t.chg.toFixed(1) + '% in ' + days + ' days</em></div><div><small>Lowest recorded</small><strong>' + etb(t.mn) + '</strong><em>' + t.mnD + '</em></div><div><small>Highest recorded</small><strong>' + etb(t.mx) + '</strong><em>' + t.mxD + '</em></div><div><small>' + days + '-day average</small><strong>' + etb(Math.round(t.avg)) + '</strong><em>&nbsp;</em></div><div><small>Target price</small><strong>' + etb(tg) + '</strong><em>' + etb(Math.abs(p.buy - tg)) + (hit ? ' below' : ' to go') + '</em></div></div>' +
        '<div class="track-controls"><form class="track-target-form"><label for="tg-' + p.id + '" style="font-size:.84rem;font-weight:600;color:var(--ink-2)">Target price</label>' +
        '<div class="input-affix etb target-field"><span aria-hidden="true">ETB</span><input class="input num" id="tg-' + p.id + '" type="number" min="1" step="1" value="' + tg + '"></div>' +
        '<label style="display:inline-flex;align-items:center;gap:8px;font-size:.84rem;color:var(--ink-2)"><input type="checkbox" data-trk-alert' + ((watched ? w.alert : true) ? ' checked' : '') + '> Alert when reached</label>' +
        '<button class="btn btn-primary btn-sm" type="submit">' + (watched ? 'Update target' : 'Watch & set target') + '</button></form>' +
        '<a class="btn btn-secondary btn-sm" href="comparison.html#cmp-' + p.id + '">Compare suppliers</a></div>';
      bindPlotHover(panel, p, days);
      $$('[data-tf]', card).forEach(function (b) {
        b.addEventListener('click', function () { renderPanelBody(panel, p, parseInt(b.dataset.tf, 10)); });
      });
      $('.track-target-form', card).addEventListener('submit', function (e) {
        e.preventDefault();
        var val = Math.max(1, parseFloat($('#tg-' + p.id, card).value) || Math.round(p.buy * 0.96));
        var al = $('[data-trk-alert]', card).checked;
        if (!AX.watch.has(p.id)) AX.watch.add(p.id, val);
        AX.watch.set(p.id, { target: val, alert: al });
        AX.log('Set a target of ' + etb(val) + ' on ' + (p.short || p.name));
        renderAlerts();
        renderPanelBody(panel, p, days);
        AX.toast('Target price updated to ' + etb(val));
      });
    }
    var panels = ps.map(function (p, i) {
      return '<div class="tab-panel" role="tabpanel" id="trk-' + p.id + '" aria-labelledby="tab-trk-' + p.id + '" tabindex="0"' + (i ? ' hidden' : '') + '><section class="card"></section></div>';
    }).join('');
    var rows = ps.map(function (p) {
      var t = info(p, 30), lo = t.mn, hi = t.mx;
      var d = 'M' + t.h.map(function (v, i) { return (i / 29 * 100).toFixed(1) + ' ' + (26 - (v - lo) / ((hi - lo) || 1) * 24).toFixed(1); }).join(' L');
      return '<tr><td><div class="cell-product">' + im(p, 44) + '<span><strong>' + esc(p.short || p.name) + '</strong><small>' + esc(p.cat) + '</small></span></div></td><td class="r num">' + etb(t.h[29]) + '</td><td class="r num">' + etb(lo) + '</td><td class="r num">' + etb(hi) + '</td><td class="r num ' + (t.chg <= 0 ? 'pos' : 'neg') + '">' + (t.chg >= 0 ? '+' : '') + t.chg.toFixed(1) + '%</td><td><svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none" style="--c:' + (t.chg <= 0 ? '#047857' : '#b91c1c') + '" role="img" aria-label="30 day trend"><path d="' + d + '"/></svg></td></tr>';
    }).join('');
    view.innerHTML = tabs(ps.map(function (p) { return ['trk-' + p.id, p.short || p.name]; }), 'Choose a product to track') + panels +
      '<section class="card" aria-labelledby="all-h"><div class="card-head"><div><h2 id="all-h">All tracked products</h2><p>For buyers, a falling price (green) is good news.</p></div></div><div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th scope="col">Product</th><th scope="col" class="r">Current</th><th scope="col" class="r">Lowest</th><th scope="col" class="r">Highest</th><th scope="col" class="r">30d change</th><th scope="col">Trend</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
    ps.forEach(function (p) { renderPanelBody($('#trk-' + p.id), p, 30); });
  }

  /* ================================================================ watchlist */
  function watchlist() {
    var all = AX.allProducts().filter(function (p) { return p.status === 'published'; });
    view.innerHTML = '<div class="stack" id="watchlist"><section class="summary-strip" aria-label="Summary"><div class="card"><small>Saved products</small><strong id="wl-n">0</strong></div><div class="card"><small>Targets reached</small><strong class="pos" id="wl-hit">0</strong></div><div class="card"><small>Expected profit at targets</small><strong class="pos" id="wl-profit">ETB 0</strong></div><div class="card"><small>Left to reach all targets</small><strong id="wl-gap">ETB 0</strong></div></section>' +
      '<section class="card" aria-labelledby="wl-h"><div class="card-head"><div><h2 id="wl-h">Saved products</h2><p>Edit a target price and everything updates instantly. Star products on Discover to add them here.</p></div><button class="btn btn-primary btn-sm" type="button" data-modal-open="alert-modal">' + ic('plus', 'icon-sm') + 'Add product</button></div>' +
      '<div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th scope="col">Product</th><th scope="col" class="r">Current price</th><th scope="col" class="r">Target price</th><th scope="col">Progress to target</th><th scope="col" class="r">Expected profit</th><th scope="col">Price alert</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody id="wl-body"></tbody></table></div>' +
      '<div class="empty" id="wl-empty" hidden style="margin:20px"><strong>Your watchlist is empty</strong>Star products on <a href="discover.html">Discover</a> or use Add product.</div></section></div>' +
      '<dialog class="modal" id="alert-modal" aria-labelledby="alert-modal-t"><form id="wl-add" method="dialog"><div class="modal-head"><h2 id="alert-modal-t">Add to watchlist</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div>' +
      '<div class="modal-body"><div class="field"><label for="al-p">Product</label><select class="select" id="al-p"></select></div><div class="form-grid"><div class="field"><label for="al-t">Target price (ETB)</label><input class="input" id="al-t" type="number" min="0" step="1" required><span class="hint">Alert when the cheapest total falls to this price</span></div></div></div>' +
      '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Add to watchlist</button></div></form></dialog>';
    var body = $('#wl-body'), whole = function (n) { return etb(Math.round(n)); };
    function build() {
      var ps = AX.watch.ids().map(AX.product).filter(function (p) { return p && p.status === 'published'; });
      body.innerHTML = ps.map(function (p) {
        var w = AX.watch.all()[p.id];
        return '<tr data-wl="' + p.id + '"><td><div class="cell-product">' + im(p, 44) + '<span><strong>' + esc(p.short || p.name) + '</strong><small>' + esc(p.cat) + ' · ' + esc(p.supplier) + '</small></span></div></td><td class="r num">' + etb(p.buy) + '</td>' +
          '<td class="r"><div class="input-affix etb target-field"><span aria-hidden="true">ETB</span><input class="input num target" type="number" min="0" step="1" value="' + w.target + '" aria-label="Target price for ' + esc(p.short || p.name) + '"></div></td><td style="min-width:150px" data-status></td>' +
          '<td class="r num"><strong data-at-target></strong><br><small class="muted">' + etb(p.profit) + ' at current price</small></td>' +
          '<td><label class="switch"><input type="checkbox" class="alert"' + (w.alert ? ' checked' : '') + ' aria-label="Price alert for ' + esc(p.short || p.name) + '"><span></span></label></td>' +
          '<td class="r" style="white-space:nowrap"><a class="btn btn-secondary btn-sm" href="comparison.html#cmp-' + p.id + '">Compare</a> <button class="btn btn-ghost btn-sm" type="button" data-remove aria-label="Remove ' + esc(p.short || p.name) + ' from watchlist">' + ic('x', 'icon-sm') + '</button></td></tr>';
      }).join('');
      $$('tr', body).forEach(function (r) {
        var id = r.dataset.wl;
        $('.target', r).addEventListener('input', function (e) { AX.watch.set(id, { target: parseFloat(e.target.value) || 0 }); refresh(); renderAlerts(); });
        $('.alert', r).addEventListener('change', function (e) { AX.watch.set(id, { alert: e.target.checked }); renderAlerts(); });
        $('[data-remove]', r).addEventListener('click', function () { AX.watch.remove(id); build(); renderAlerts(); AX.toast('Removed from your watchlist'); });
      });
      refresh();
      var opts = AX.products().filter(function (p) { return !AX.watch.has(p.id); });
      $('#al-p').innerHTML = opts.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short || p.name) + '</option>'; }).join('') || '<option value="">All products are already saved</option>';
    }
    function refresh() {
      var n = 0, hit = 0, profit = 0, gap = 0;
      $$('tr', body).forEach(function (r) {
        var p = AX.product(r.dataset.wl), t = AX.watch.all()[p.id].target, reached = p.buy <= t;
        var atT = p.profit + Math.max(0, p.buy - t), pc = Math.max(0, Math.min(100, Math.round(t / p.buy * 100)));
        $('[data-status]', r).innerHTML = reached ? '<span class="badge badge-success">Target reached</span>' : '<div class="progress" role="img" aria-label="' + pc + '% of the way to target"><span style="--w:' + pc + '%"></span></div><small class="muted">' + whole(p.buy - t) + ' to go</small>';
        var c = $('[data-at-target]', r); c.textContent = whole(atT); c.className = atT < 0 ? 'neg' : 'pos';
        n++; hit += reached ? 1 : 0; profit += Math.max(0, atT); gap += Math.max(0, p.buy - t);
      });
      $('#wl-n').textContent = n; $('#wl-hit').textContent = hit; $('#wl-profit').textContent = whole(profit); $('#wl-gap').textContent = whole(gap); $('#wl-empty').hidden = n > 0;
    }
    $('#wl-add').addEventListener('submit', function (e) {
      e.preventDefault(); var id = $('#al-p').value; if (!id) return;
      AX.watch.add(id, parseFloat($('#al-t').value) || undefined); AX.log('Added ' + AX.product(id).name + ' to the watchlist');
      $('#alert-modal').close(); build(); renderAlerts(); AX.toast('Added to your watchlist');
    });
    $('#al-p').addEventListener('change', function () { var p = AX.product(this.value); if (p) $('#al-t').value = Math.round(p.buy * 0.96); });
    build(); var p0 = AX.product($('#al-p').value); if (p0) $('#al-t').value = Math.round(p0.buy * 0.96);
  }

  /* ================================================================ marketplace (community listings) */
  var stock = function (n) { return n === 0 ? '<span class="stock out">Out of stock</span>' : n <= 3 ? '<span class="stock low">Low stock · ' + n + ' left</span>' : '<span class="stock">In stock · ' + n + ' units</span>'; };
  function marketplace() {
    var ls = AX.listings(), cat = {}; AX.allProducts().forEach(function (p) { cat[p.id] = p; });
    var gen = { img: 'box', cat: 'Other' };
    var cards = ls.map(function (l, i) {
      var p = cat[l.pid] || gen, ini = l.seller.replace('&', '').split(' ').slice(0, 2).map(function (x) { return x[0]; }).join('').toUpperCase();
      return '<article class="card product-card" data-item data-cat="' + esc(p.cat) + '" data-price="' + l.price + '" data-order="' + i + '"><div class="product-media"><img src="' + esc(imgSrc(p)) + '" alt="' + esc(l.title) + '" width="320" height="240" loading="lazy">' + (cat[l.pid] ? saveBtn(l.pid) : '') + '</div>' +
        '<div class="product-body"><span class="product-cat">' + esc(p.cat) + '</span><h3 class="product-title">' + esc(l.title) + '</h3><div class="seller"><span class="avatar" aria-hidden="true">' + esc(ini) + '</span><span>' + esc(l.seller) + '</span>' + stars(l.rating) + '</div>' +
        '<div class="price-row"><span class="price">' + etb(l.price) + '</span>' + stock(l.units) + '</div><div class="product-actions">' + (l.mine ? '<span class="badge" style="margin:auto 0">Your listing</span>' : '<button class="btn btn-secondary btn-sm" type="button" data-contact="' + esc(l.id) + '">Contact seller</button>') + (cat[l.pid] ? '<a class="btn btn-primary btn-sm" href="comparison.html#cmp-' + l.pid + '">Compare</a>' : '') + '</div></div></article>';
    }).join('');
    var mine = ls.filter(function (l) { return l.mine; });
    var mrows = mine.map(function (l) {
      var p = cat[l.pid] || gen;
      return '<tr><td><div class="cell-product">' + im(p, 44) + '<span><strong>' + esc(l.title) + '</strong><small>' + esc(p.cat) + '</small></span></div></td><td class="r num">' + etb(l.price) + '</td><td>' + stock(l.units) + '</td><td><span class="badge ' + (l.units ? 'badge-success' : '') + '">' + (l.units ? 'Active' : 'Sold out') + '</span></td>' +
        '<td class="r" style="white-space:nowrap">' + (l.units > 0 ? '<button class="btn btn-secondary btn-sm" type="button" data-sold="' + l.id + '">Mark 1 sold</button> ' : '') + '<button class="btn btn-ghost btn-sm" type="button" data-edit-ls="' + l.id + '">' + ic('edit', 'icon-sm') + 'Edit</button> <button class="btn btn-ghost btn-sm" type="button" data-del="' + l.id + '">' + ic('trash', 'icon-sm') + 'Remove</button></td></tr>';
    }).join('') || '<tr><td colspan="5"><div class="empty" style="border:0">You have no listings yet. Use Add listing to create one.</div></td></tr>';
    var inqs = AX.inquiries.all();
    var inqRows = inqs.map(function (q) {
      return '<div class="inq-row"><div class="inq-meta"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><strong>' + esc(q.title) + '</strong><span class="badge badge-info">' + esc(q.status) + '</span></div>' +
        '<small class="muted">To <strong>' + esc(q.seller) + '</strong> · ' + q.qty + ' unit' + (q.qty > 1 ? 's' : '') + ' · Offer: <strong>' + etb(q.offer) + '</strong> · ' + F.ago(q.at) + '</small>' +
        (q.message ? '<p class="inq-msg">' + esc(q.message) + '</p>' : '') + '</div>' +
        '<button class="btn btn-ghost btn-sm" type="button" data-del-inq="' + esc(q.id) + '">' + ic('trash', 'icon-sm') + 'Withdraw</button></div>';
    }).join('') || '<div class="empty" style="border:0">No inquiries sent yet. Click <strong>Contact seller</strong> on any listing to negotiate or ask about stock.</div>';
    var value = mine.reduce(function (s, l) { return s + l.price * l.units; }, 0), cats = [];
    ls.forEach(function (l) { var c = (cat[l.pid] || gen).cat; if (cats.indexOf(c) < 0) cats.push(c); });
    view.innerHTML = '<section class="summary-strip" aria-label="Your seller summary"><div class="card"><small>Your active listings</small><strong>' + mine.filter(function (l) { return l.units > 0; }).length + '</strong></div><div class="card"><small>Units in stock</small><strong>' + mine.reduce(function (s, l) { return s + l.units; }, 0) + '</strong></div><div class="card"><small>Seller rating</small><strong>4.9 / 5</strong></div><div class="card"><small>Inventory value</small><strong>' + etb(value) + '</strong></div></section>' +
      tabs([['mk-browse', 'Browse listings'], ['mk-mine', 'My listings'], ['mk-inquiries', 'Sent inquiries (' + inqs.length + ')']], 'Marketplace views') +
      '<div class="tab-panel stack" role="tabpanel" id="mk-browse" aria-labelledby="tab-mk-browse" data-scope><div class="toolbar"><div class="input-affix icon-left grow"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="input" type="search" data-search placeholder="Search listings or sellers" aria-label="Search listings"></div><label class="sr-only" for="sort">Sort listings</label><select class="select" id="sort" data-sort><option value="default">Sort: Featured</option><option value="price">Price: low to high</option><option value="-price">Price: high to low</option></select></div>' +
      '<div class="chips" role="group" aria-label="Filter by category">' + chips(cats.map(function (c) { return [c, c]; })) + '</div><p class="result-count" aria-live="polite" data-count></p><div class="product-grid listing-grid" data-grid>' + cards + '</div><div class="empty" data-empty hidden><strong>No listings found</strong>Try a different search or category.</div></div>' +
      '<div class="tab-panel" role="tabpanel" id="mk-mine" aria-labelledby="tab-mk-mine" hidden><section class="card"><div class="card-head"><div><h2>Your listings</h2><p>Inventory you sell on the ArbitrageX marketplace</p></div><button class="btn btn-primary btn-sm" type="button" data-modal-open="add-modal">' + ic('plus', 'icon-sm') + 'Add listing</button></div><div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th scope="col">Listing</th><th scope="col" class="r">Price</th><th scope="col">Inventory</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody>' + mrows + '</tbody></table></div></section></div>' +
      '<div class="tab-panel" role="tabpanel" id="mk-inquiries" aria-labelledby="tab-mk-inquiries" hidden><section class="card"><div class="card-head"><div><h2>Sent inquiries</h2><p>Offers and stock questions you sent to Ethiopian marketplace sellers</p></div></div><div id="inq-list" style="margin-top:12px">' + inqRows + '</div></section></div>' +
      '<dialog class="modal" id="add-modal" aria-labelledby="add-modal-t"><form id="listing-form" method="dialog"><div class="modal-head"><h2 id="add-modal-t">Add listing</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div><div class="modal-body">' +
      '<div class="field"><label for="ls-p">Catalog product</label><select class="select" id="ls-p" required>' + AX.products().map(function (p) { return '<option value="' + p.id + '">' + esc(p.short || p.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="ls-t">Listing title</label><input class="input" id="ls-t" required maxlength="90" placeholder="e.g. Samsung Galaxy S24, sealed box"></div>' +
      '<div class="form-grid"><div class="field"><label for="ls-pr">Price (ETB)</label><input class="input" id="ls-pr" type="number" min="1" step="1" required></div><div class="field"><label for="ls-u">Units in stock</label><input class="input" id="ls-u" type="number" min="0" step="1" value="1" required></div></div></div>' +
      '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Publish listing</button></div></form></dialog>' +
      '<dialog class="modal" id="edit-ls-modal" aria-labelledby="edit-ls-t"><form id="edit-ls-form" method="dialog"><input type="hidden" id="els-id"><div class="modal-head"><h2 id="edit-ls-t">Edit listing</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div><div class="modal-body">' +
      '<div class="field"><label for="els-t">Listing title</label><input class="input" id="els-t" required maxlength="90"></div>' +
      '<div class="form-grid"><div class="field"><label for="els-pr">Price (ETB)</label><input class="input" id="els-pr" type="number" min="1" step="1" required></div><div class="field"><label for="els-u">Units in stock</label><input class="input" id="els-u" type="number" min="0" step="1" required></div></div></div>' +
      '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Save changes</button></div></form></dialog>' +
      '<dialog class="modal" id="contact-modal" aria-labelledby="contact-t"><form id="contact-form" method="dialog"><input type="hidden" id="ct-lid"><div class="modal-head"><h2 id="contact-t">Contact seller</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div><div class="modal-body">' +
      '<p class="muted" id="ct-sub"></p>' +
      '<div class="form-grid"><div class="field"><label for="ct-qty">Quantity</label><input class="input num" id="ct-qty" type="number" min="1" step="1" value="1" required></div>' +
      '<div class="field"><label for="ct-offer">Offer price per unit (ETB)</label><input class="input num" id="ct-offer" type="number" min="1" step="1" required></div></div>' +
      '<div class="field"><label for="ct-msg">Message to seller</label><textarea class="textarea" id="ct-msg" maxlength="400" placeholder="Ask about condition, warranty, bulk discount or delivery in Addis Ababa..." required></textarea></div></div>' +
      '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Send inquiry</button></div></form></dialog>';

    $('#listing-form').addEventListener('submit', function (e) {
      e.preventDefault(); AX.saveListing({ title: $('#ls-t').value.trim(), pid: $('#ls-p').value, seller: 'You', rating: 4.9, price: +$('#ls-pr').value, units: Math.max(0, parseInt($('#ls-u').value, 10) || 0), mine: true });
      location.hash = 'mk-mine'; location.reload();
    });
    $$('[data-del]').forEach(function (b) { b.addEventListener('click', function () { AX.removeListing(b.dataset.del); location.hash = 'mk-mine'; location.reload(); }); });
    $$('[data-edit-ls]').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = ls.filter(function (x) { return x.id === b.dataset.editLs; })[0]; if (!l) return;
        $('#els-id').value = l.id; $('#els-t').value = l.title; $('#els-pr').value = l.price; $('#els-u').value = l.units;
        $('#edit-ls-modal').showModal();
      });
    });
    $('#edit-ls-form').addEventListener('submit', function (e) {
      e.preventDefault();
      AX.saveListing({ id: $('#els-id').value, title: $('#els-t').value.trim(), price: +$('#els-pr').value, units: Math.max(0, parseInt($('#els-u').value, 10) || 0) });
      try { sessionStorage.setItem('ax:flash', 'Listing updated'); } catch (x) {}
      location.hash = 'mk-mine'; location.reload();
    });
    $$('[data-sold]').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = ls.filter(function (x) { return x.id === b.dataset.sold; })[0]; if (!l || l.units < 1) return;
        var p = cat[l.pid];
        AX.saveListing({ id: l.id, units: l.units - 1 });
        AX.addTransaction({ date: new Date().toISOString().slice(0, 10), product: p ? (p.short || p.name) : l.title, pid: l.pid || '', type: 'Sale', market: 'ArbitrageX Marketplace', units: 1, amount: l.price, status: 'Completed' });
        try { sessionStorage.setItem('ax:flash', 'Marked 1 unit sold and recorded sale (' + etb(l.price) + ')'); } catch (x) {}
        location.hash = 'mk-mine'; location.reload();
      });
    });
    $$('[data-contact]').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = ls.filter(function (x) { return x.id === b.dataset.contact; })[0]; if (!l) return;
        $('#ct-lid').value = l.id;
        $('#contact-t').textContent = 'Message ' + l.seller;
        $('#ct-sub').textContent = l.title + ' · Listed at ' + etb(l.price) + ' (' + l.units + ' available)';
        $('#ct-qty').value = 1; $('#ct-offer').value = l.price;
        $('#ct-msg').value = 'Hi ' + l.seller + ', is this item still available? Would you accept ' + etb(l.price) + ' for pickup or delivery?';
        $('#contact-modal').showModal();
      });
    });
    $('#contact-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var l = ls.filter(function (x) { return x.id === $('#ct-lid').value; })[0]; if (!l) return;
      AX.inquiries.add({ lid: l.id, title: l.title, seller: l.seller, qty: Math.max(1, parseInt($('#ct-qty').value, 10) || 1), offer: +$('#ct-offer').value || l.price, message: $('#ct-msg').value.trim() });
      $('#contact-modal').close();
      try { sessionStorage.setItem('ax:flash', 'Inquiry sent to ' + l.seller); } catch (x) {}
      location.hash = 'mk-inquiries'; location.reload();
    });
    $$('[data-del-inq]').forEach(function (b) {
      b.addEventListener('click', function () {
        AX.inquiries.remove(b.dataset.delInq);
        try { sessionStorage.setItem('ax:flash', 'Inquiry withdrawn'); } catch (x) {}
        location.hash = 'mk-inquiries'; location.reload();
      });
    });
  }

  /* ================================================================ transactions */
  function transactions() {
    var tx = AX.transactions(), sum = function (t) { return tx.filter(function (x) { return x.type === t; }).reduce(function (s, x) { return s + x.amount; }, 0); };
    var purchases = -sum('Purchase'), sales = sum('Sale'), refunds = sum('Refund'), net = sales + refunds - purchases, byName = {}, byId = {};
    AX.allProducts().forEach(function (p) { byName[p.short] = p; byId[p.id] = p; });

    /* 6-month cash flow aggregation */
    var anchor = tx.length ? new Date(tx[0].date + 'T12:00:00') : new Date();
    var now = new Date();
    if (now > anchor) anchor = now;
    var months = [];
    for (var mi = 5; mi >= 0; mi--) {
      var d = new Date(anchor.getFullYear(), anchor.getMonth() - mi, 15);
      var key = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2);
      months.push({ key: key, label: d.toLocaleDateString('en-US', { month: 'short' }), inflow: 0, outflow: 0 });
    }
    tx.forEach(function (t) {
      var m = months.filter(function (x) { return x.key === t.date.slice(0, 7); })[0];
      if (!m) return;
      if (t.amount >= 0) m.inflow += t.amount; else m.outflow += Math.abs(t.amount);
    });
    var maxBar = Math.max(1, Math.max.apply(null, months.map(function (m) { return Math.max(m.inflow, m.outflow); })));
    var yTicks = [1, 0.75, 0.5, 0.25, 0].map(function (f) { return '<span><b>' + (maxBar >= 1000 ? Math.round(maxBar * f / 1000) + 'k' : Math.round(maxBar * f)) + '</b></span>'; }).join('');
    var barCols = months.map(function (m, idx) {
      var hIn = Math.round(m.inflow / maxBar * 100), hOut = Math.round(m.outflow / maxBar * 100);
      return '<div class="bar-col' + (idx === 5 ? ' current' : '') + '" style="grid-column:' + (idx + 2) + '"><div class="bar-pair">' +
        '<div class="bar out" style="--h:' + hOut + '%"><span class="bar-tip">Out: ' + etb(m.outflow) + '</span></div>' +
        '<div class="bar" style="--h:' + hIn + '%"><span class="bar-tip">In: ' + etb(m.inflow) + '</span></div></div></div>' +
        '<div class="bar-label" style="grid-column:' + (idx + 2) + '">' + m.label + '</div>';
    }).join('');

    var nextStatus = { Pending: 'Shipped', Shipped: 'Delivered', Delivered: 'Completed' };
    var rows = tx.map(function (t, i) {
      var p = byId[t.pid] || byName[t.product] || { img: 'box' }, st = t.status === 'Completed' || t.status === 'Delivered' ? 'badge-success' : t.status === 'Shipped' ? 'badge-info' : 'badge-warn';
      var nxt = nextStatus[t.status];
      var statusEl = nxt ? '<button class="badge ' + st + ' tx-status-btn" type="button" data-cycle-status="' + esc(t.id) + '" title="Click to mark as ' + nxt + '">' + esc(t.status) + '</button>'
        : '<span class="badge ' + st + '">' + esc(t.status) + '</span>';
      return '<tr data-item data-cat="' + t.type + '" data-amount="' + t.amount + '" data-order="' + i + '" data-txid="' + esc(t.id) + '"><td class="num">' + esc(t.id) + '</td><td>' + F.date(t.date) + '</td><td><div class="cell-product">' + im(p, 44) + '<span><strong>' + esc(t.product) + '</strong><small>' + t.units + ' unit' + (t.units > 1 ? 's' : '') + '</small></span></div></td><td>' + t.type + '</td><td>' + esc(t.market) + '</td><td class="r num ' + (t.amount > 0 ? 'pos' : 'neg') + '">' + F.sgn(t.amount) + '</td><td>' + statusEl + '</td></tr>';
    }).join('');
    var ps = AX.allProducts();
    view.innerHTML = '<div class="stack" data-scope><section class="summary-strip" aria-label="Totals"><div class="card"><small>Total purchases</small><strong>' + etb(purchases) + '</strong></div><div class="card"><small>Total sales</small><strong>' + etb(sales) + '</strong></div><div class="card"><small>Refunds received</small><strong>' + etb(refunds) + '</strong></div><div class="card"><small>Net cash flow</small><strong class="' + (net >= 0 ? 'pos' : 'neg') + '">' + F.sgn(net) + '</strong></div></section>' +
      '<section class="card" aria-labelledby="cf-h"><div class="card-head"><div><h2 id="cf-h">6-month cash flow</h2><p>Monthly sales &amp; refunds versus inventory purchases (ETB)</p></div><div class="bar-legend"><span><i style="background:var(--green-600)"></i>Inflow</span><span><i style="background:#cbd5e1"></i>Outflow</span></div></div>' +
      '<div class="card-body"><div class="bars bars-dual" role="img" aria-label="6-month cash flow bar chart"><div class="bars-grid" aria-hidden="true">' + yTicks + '</div>' + barCols + '</div></div></section>' +
      '<section class="card"><div class="card-head"><div><h2>Transaction history</h2><p>' + tx.length + ' transactions recorded · click Pending or Shipped badges to advance status</p></div><div class="page-actions"><button class="btn btn-secondary btn-sm" type="button" data-export-csv>' + ic('export', 'icon-sm') + 'Export CSV</button><button class="btn btn-primary btn-sm" type="button" data-modal-open="tx-add-modal">' + ic('plus', 'icon-sm') + 'Record transaction</button></div></div>' +
      '<div class="card-body" style="padding-bottom:0"><div class="toolbar"><div class="input-affix icon-left grow"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="input" type="search" data-search placeholder="Search by product, marketplace or ID" aria-label="Search transactions"></div><label class="sr-only" for="sort">Sort transactions</label><select class="select" id="sort" data-sort><option value="default">Sort: Newest first</option><option value="-amount">Amount: high to low</option><option value="amount">Amount: low to high</option></select></div>' +
      '<div class="chips" role="group" aria-label="Filter by type" style="margin-top:14px">' + chips([['Purchase', 'Purchases'], ['Sale', 'Sales'], ['Refund', 'Refunds']]) + '</div><p class="result-count" aria-live="polite" data-count style="margin-top:12px"></p></div>' +
      '<div class="table-wrap"><table class="table" id="tx-table"><thead><tr><th scope="col">ID</th><th scope="col">Date</th><th scope="col">Product</th><th scope="col">Type</th><th scope="col">Marketplace</th><th scope="col" class="r">Amount</th><th scope="col">Status</th></tr></thead><tbody data-grid>' + rows + '</tbody></table></div><div class="empty" data-empty hidden style="margin:20px"><strong>No transactions found</strong>Try another filter.</div></section></div>' +
      '<dialog class="modal" id="tx-add-modal" aria-labelledby="tx-add-t"><form id="tx-quick-form" method="dialog"><div class="modal-head"><h2 id="tx-add-t">Record transaction</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div><div class="modal-body">' +
      '<div class="form-grid"><div class="field full"><label for="qtx-p">Product</label><select class="select" id="qtx-p" required>' + ps.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short || p.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="qtx-t">Type</label><select class="select" id="qtx-t"><option>Purchase</option><option>Sale</option><option>Refund</option></select></div>' +
      '<div class="field"><label for="qtx-u">Units</label><input class="input num" id="qtx-u" type="number" min="1" step="1" value="1" required></div>' +
      '<div class="field"><label for="qtx-m">Marketplace</label><input class="input" id="qtx-m" list="tx-mk-list" required></div>' +
      '<div class="field"><label for="qtx-a">Amount (ETB)</label><input class="input num" id="qtx-a" type="number" min="1" step="1" required></div>' +
      '<div class="field"><label for="qtx-s">Status</label><select class="select" id="qtx-s"><option>Completed</option><option>Delivered</option><option>Shipped</option><option>Pending</option><option>Refunded</option></select></div></div></div>' +
      '<datalist id="tx-mk-list">' + AX.markets().map(function (m) { return '<option value="' + esc(m) + '">'; }).join('') + '</datalist>' +
      '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Save transaction</button></div></form></dialog>';

    var fillQuick = function () {
      var p = AX.product($('#qtx-p').value); if (!p) return;
      var u = Math.max(1, parseInt($('#qtx-u').value, 10) || 1), t = $('#qtx-t').value;
      $('#qtx-a').value = Math.round((t === 'Sale' ? p.sell : (p.buy + p.ship)) * u);
      $('#qtx-m').value = t === 'Sale' ? p.sellAt : p.supplier;
      $('#qtx-s').value = t === 'Refund' ? 'Refunded' : 'Completed';
    };
    ['#qtx-p', '#qtx-t', '#qtx-u'].forEach(function (s) { $(s).addEventListener('change', fillQuick); });
    fillQuick();
    $('#tx-quick-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var p = AX.product($('#qtx-p').value), t = $('#qtx-t').value, a = parseFloat($('#qtx-a').value) || 0;
      if (!a) return;
      AX.addTransaction({ date: new Date().toISOString().slice(0, 10), product: p ? (p.short || p.name) : 'Product', pid: p ? p.id : '', type: t, market: $('#qtx-m').value.trim() || 'Direct', units: Math.max(1, parseInt($('#qtx-u').value, 10) || 1), amount: t === 'Purchase' ? -Math.abs(a) : Math.abs(a), status: $('#qtx-s').value });
      try { sessionStorage.setItem('ax:flash', 'Transaction recorded'); } catch (x) {}
      location.reload();
    });
    $$('[data-cycle-status]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.cycleStatus, cur = AX.transactions().filter(function (x) { return x.id === id; })[0];
        if (!cur || !nextStatus[cur.status]) return;
        AX.updateTransaction(id, { status: nextStatus[cur.status] });
        try { sessionStorage.setItem('ax:flash', id + ' marked as ' + nextStatus[cur.status]); } catch (x) {}
        location.reload();
      });
    });
    $('[data-export-csv]').addEventListener('click', function () {
      var visibleIds = {};
      $$('#tx-table tbody tr').forEach(function (tr) { if (!tr.hidden) visibleIds[tr.dataset.txid] = true; });
      var list = tx.filter(function (t) { return visibleIds[t.id]; });
      var csvEsc = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
      var lines = ['ID,Date,Product,Type,Marketplace,Units,Amount (ETB),Status'].concat(list.map(function (t) {
        return [t.id, t.date, t.product, t.type, t.market, t.units, t.amount, t.status].map(csvEsc).join(',');
      }));
      var blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'arbitragex-transactions-' + new Date().toISOString().slice(0, 10) + '.csv';
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      AX.toast('Exported ' + list.length + ' transaction' + (list.length === 1 ? '' : 's') + ' to CSV');
    });
  }

  /* ================================================================ calculator: load a catalog product */
  function calcLoader(sel, ps) {
    sel.innerHTML = '<option value="">Load a catalog product…</option>' + ps.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short || p.name) + '</option>'; }).join('');
    sel.addEventListener('change', function () {
      var p = AX.product(sel.value); if (!p) return;
      var v = { buy: p.buy, sell: p.sell, ship: p.ship, fees: p.fees, tax: 0, other: p.other };
      Object.keys(v).forEach(function (k) { var el = document.getElementById('c-' + k); el.value = v[k]; el.dispatchEvent(new Event('input', { bubbles: true })); });
      $('[data-out="product"]').textContent = p.short || p.name;
      var img = document.getElementById('c-img'); if (img) img.src = imgSrc(p);
    });
  }

  /* ================================================================ login */
  function login() {
    if (AX.auth.user()) { location.replace('admin.html'); return; }
    var form = $('#login-form'), err = $('#login-error');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = AX.auth.login($('#lg-email').value, $('#lg-pw').value);
      if (!s) { err.textContent = 'Incorrect email or password. Please try again.'; err.hidden = false; $('#lg-pw').value = ''; $('#lg-pw').focus(); return; }
      var next = new URLSearchParams(location.search).get('next');
      location.href = /^[a-z-]+\.html$/.test(next || '') ? next : 'admin.html';
    });
  }

  /* ---------- boot ---------- */
  var page = document.body.dataset.page;
  chrome();
  var R = { index: index, discover: discover, comparison: comparison, opportunities: opportunities, tracking: tracking, watchlist: watchlist, marketplace: marketplace, transactions: transactions, login: login };
  if (R[page]) R[page]();
  if (page === 'calculator') calcLoader($('#c-load'), AX.products());
})(window);
