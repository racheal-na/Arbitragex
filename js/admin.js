/* ArbitrageX admin dashboard: product management, transaction recording, data tools. Requires an admin session. */
(function (w) {
  'use strict';
  var AX = w.AX, F = AX.fmt, esc = F.esc, etb = F.etb, ic = AX.ic;
  if (!AX.auth.require()) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var view = $('#view');
  var IMGS = [['phone', 'Smartphone (Galaxy S24)'], ['iphone15', 'iPhone 15'], ['galaxy-a55', 'Samsung Galaxy A55'], ['pixel8', 'Google Pixel 8'], ['redmi-note', 'Xiaomi Redmi Note'], ['headphones', 'Headphones'], ['airpods', 'AirPods Pro'], ['laptop', 'Laptop'], ['macbook', 'MacBook Air'], ['console', 'Game console'], ['watch', 'Garmin watch'], ['apple-watch', 'Apple Watch'], ['sneaker', 'Nike sneaker'], ['adidas-shoe', 'Adidas sneaker'], ['camera', 'Camera'], ['tablet', 'Tablet'], ['speaker', 'Speaker'], ['box', 'Generic product']];
  var AVAIL = ['In stock', 'Low stock', 'Out of stock'];
  var flash = function (m) { try { sessionStorage.setItem('ax:flash', m); } catch (e) {} };
  var back = function (tab) { location.hash = tab; location.reload(); };

  var ps = AX.allProducts(), pub = ps.filter(function (p) { return p.status === 'published'; });
  var positives = pub.filter(function (p) { return p.profit > 0; });
  var potential = positives.reduce(function (s, p) { return s + p.profit * p.qty; }, 0);
  var avg = positives.length ? positives.reduce(function (s, p) { return s + p.roi; }, 0) / positives.length : 0;

  /* ---------- summary ---------- */
  var kpi = function (label, value, note, cls) {
    return '<div><small>' + label + '</small><strong' + (cls ? ' class="' + cls + '"' : '') + '>' + value + '</strong><span>' + note + '</span></div>';
  };
  var drafts = ps.length - pub.length, strong = positives.filter(function (p) { return p.tag[0] === 'strong'; }).length;
  var summary = '<section class="kpi-strip" aria-label="Key metrics">' +
    kpi('Published products', pub.length, drafts + ' draft' + (drafts === 1 ? '' : 's')) +
    kpi('Active opportunities', positives.length, strong + ' rated strong') +
    kpi('Potential profit', etb(potential), 'At suggested quantities', 'pos') +
    kpi('Average ROI', avg.toFixed(1) + '%', 'Across profitable products', 'pos') + '</section>';

  /* ---------- product list ---------- */
  var productRow = function (p, i) {
    var live = p.status === 'published', n = p.offs.length;
    var cell = function (label, main, sub, cls) { return '<div class="opp-cell" data-label="' + label + '"><b' + (cls ? ' class="' + cls + '"' : '') + '>' + main + '</b><small>' + sub + '</small></div>'; };
    return '<article class="adm-row' + (p.profit > 0 ? '' : ' loss') + '" data-item data-cat="' + p.status + '" data-order="' + i + '">' +
      '<div class="opp-prod">' + AX.im(p, 48) + '<div><h3>' + esc(p.name) + '</h3><p class="opp-path">' + esc(p.cat) + ' · ' + n + ' offer' + (n === 1 ? '' : 's') + '</p></div></div>' +
      '<div class="opp-cell" data-label="Status"><span class="badge ' + (live ? 'badge-success' : '') + '">' + (live ? 'Published' : 'Draft') + '</span></div>' +
      cell('Best buy price', etb(p.buy), esc(p.supplier)) + cell('Sell price', etb(p.sell), esc(p.sellAt)) +
      cell('Profit', etb(p.profit), p.roi.toFixed(1) + '% ROI', 'profit') +
      '<div class="adm-actions"><button class="btn btn-ghost btn-sm" type="button" data-edit="' + p.id + '">' + ic('edit', 'icon-sm') + 'Edit</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" data-toggle-status="' + p.id + '">' + (live ? 'Unpublish' : 'Publish') + '</button>' +
      '<button class="icon-btn" type="button" data-delete="' + p.id + '" aria-label="Delete ' + esc(p.name) + '">' + ic('trash', 'icon-sm') + '</button></div></article>';
  };
  var productsPanel = '<div class="tab-panel stack" role="tabpanel" id="ad-products" aria-labelledby="tab-ad-products">' +
    '<p class="panel-note">Products are stored in this browser and appear on the public pages as soon as they are published.</p>' +
    '<div class="toolbar"><div class="input-affix icon-left grow">' + ic('search', 'icon-sm') + '<input class="input" type="search" data-search placeholder="Search" aria-label="Search products"></div>' +
    '<div class="chips" role="group" aria-label="Filter by status"><button class="chip" type="button" data-filter="all" aria-pressed="true">All</button><button class="chip" type="button" data-filter="published" aria-pressed="false">Published</button><button class="chip" type="button" data-filter="draft" aria-pressed="false">Drafts</button></div></div>' +
    '<p class="result-count" aria-live="polite" data-count></p>' +
    '<div class="opp-list"><div class="adm-head" aria-hidden="true"><span>Product</span><span>Status</span><span>Best buy price</span><span>Sell price</span><span>Profit</span><span></span></div><div data-grid>' + ps.map(productRow).join('') + '</div></div>' +
    '<div class="empty" data-empty hidden><strong>No products found</strong>Adjust your search or add a new product.</div></div>';

  /* ---------- transactions ---------- */
  var field = function (id, label, control, hint) { return '<div class="field"><label for="' + id + '">' + label + '</label>' + control + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</div>'; };
  var txRows = AX.transactions().slice(0, 6).map(function (t) {
    return '<tr><td>' + F.date(t.date) + '</td><td>' + esc(t.product) + '</td><td>' + t.type + '</td><td class="r num ' + (t.amount > 0 ? 'pos' : 'neg') + '">' + F.sgn(t.amount) + '</td></tr>';
  }).join('');
  var txPanel = '<div class="tab-panel stack" role="tabpanel" id="ad-tx" aria-labelledby="tab-ad-tx" hidden>' +
    '<section class="card"><div class="card-head"><div><h2>Record a transaction</h2><p>Log a purchase, sale or refund. It appears on the Transactions page and in your totals.</p></div></div>' +
    '<form class="card-body" id="tx-form"><div class="form-grid">' +
    field('tx-p', 'Product', '<select class="select" id="tx-p" required>' + ps.map(function (p) { return '<option value="' + p.id + '">' + esc(p.short || p.name) + '</option>'; }).join('') + '</select>') +
    field('tx-t', 'Type', '<select class="select" id="tx-t"><option>Purchase</option><option>Sale</option><option>Refund</option></select>') +
    field('tx-u', 'Units', '<input class="input" id="tx-u" type="number" min="1" step="1" value="1" required>') +
    field('tx-m', 'Marketplace', '<input class="input" id="tx-m" list="mk-list" required>') +
    field('tx-a', 'Amount (ETB)', '<input class="input" id="tx-a" type="number" step="1" required>', 'Calculated from the catalog; edit to match the real amount') +
    field('tx-s', 'Status', '<select class="select" id="tx-s"><option>Completed</option><option>Delivered</option><option>Shipped</option><option>Pending</option><option>Refunded</option></select>') +
    '</div><div class="form-actions"><button class="btn btn-primary" type="submit">Record transaction</button></div></form></section>' +
    '<section class="card"><div class="card-head"><div><h2>Latest transactions</h2></div><a class="btn btn-secondary btn-sm" href="transactions.html">View all</a></div>' +
    '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Date</th><th scope="col">Product</th><th scope="col">Type</th><th scope="col" class="r">Amount</th></tr></thead><tbody>' + txRows + '</tbody></table></div></section></div>';

  /* ---------- supplier share and activity ---------- */
  var count = {}; pub.forEach(function (p) { count[p.supplier] = (count[p.supplier] || 0) + 1; });
  var shares = Object.keys(count).map(function (k) { return [k, count[k]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5);
  var shareList = shares.map(function (s) {
    var pct = Math.round(s[1] / (pub.length || 1) * 100);
    return '<li><span>' + esc(s[0]) + '</span><b>' + s[1] + ' · ' + pct + '%</b><span class="roi-bar" style="--w:' + pct + '%"><i></i></span></li>';
  }).join('') || '<li><span>No published products yet</span></li>';
  var activity = AX.activity().slice(0, 6).map(function (a) { return '<li>' + esc(a.text) + '<small>' + F.ago(a.t) + '</small></li>'; }).join('');
  var side = '<div class="adm-side">' +
    '<section class="card" aria-labelledby="mkt-h"><div class="card-head"><div><h2 id="mkt-h">Cheapest supplier</h2><p>Products where each marketplace has the best price</p></div></div><ul class="share-list">' + shareList + '</ul></section>' +
    '<section class="card"><div class="card-head"><div><h2>Recent activity</h2></div></div><ul class="timeline">' + activity + '</ul></section></div>';

  var categories = ['Phones', 'Audio', 'Laptops', 'Gaming', 'Wearables', 'Footwear', 'Cameras', 'Tablets', 'Home appliances'].concat(AX.categories()).filter(function (c, i, a) { return a.indexOf(c) === i; });
  var lists = '<datalist id="mk-list">' + AX.markets().map(function (m) { return '<option value="' + esc(m) + '">'; }).join('') + '</datalist>' +
    '<datalist id="cat-list">' + categories.map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>';

  view.innerHTML = summary + '<div data-scope class="stack">' + tabsHtml([['ad-products', 'Products'], ['ad-tx', 'Record transaction']]) + productsPanel + txPanel + '</div>' + side + lists;

  function tabsHtml(list) {
    return '<div class="tabs" role="tablist" aria-label="Admin sections" data-tabs>' + list.map(function (t, i) { return '<button class="tab" role="tab" type="button" id="tab-' + t[0] + '" aria-controls="' + t[0] + '" aria-selected="' + (i === 0) + '" tabindex="' + (i ? -1 : 0) + '">' + t[1] + '</button>'; }).join('') + '</div>';
  }

  /* ---------- dialogs ---------- */
  var dlg = document.createElement('div');
  dlg.innerHTML =
    '<dialog class="modal wide" id="product-modal" aria-labelledby="pm-title"><form id="product-form" novalidate><div class="modal-head"><h2 id="pm-title">Add product</h2><button class="icon-btn" type="button" data-modal-close aria-label="Close dialog">' + ic('x') + '</button></div><div class="modal-body">' +
    '<p class="form-error" id="pf-error" role="alert" hidden></p><input type="hidden" id="pf-id">' +
    '<div class="form-grid"><div class="field full"><label for="pf-name">Product name</label><input class="input" id="pf-name" maxlength="90" required placeholder="e.g. Samsung Galaxy S24 128GB"></div>' +
    '<div class="field"><label for="pf-cat">Category</label><input class="input" id="pf-cat" list="cat-list" maxlength="30" required placeholder="Phones"></div>' +
    '<div class="field"><label for="pf-status">Visibility</label><select class="select" id="pf-status"><option value="published">Published (visible to everyone)</option><option value="draft">Draft (admin only)</option></select></div>' +
    '<div class="field"><label for="pf-imgkey">Product image</label><select class="select" id="pf-imgkey">' + IMGS.map(function (i) { return '<option value="' + i[0] + '">' + i[1] + '</option>'; }).join('') + '</select></div>' +
    '<div class="field"><label for="pf-file">Or upload a photo</label><input class="input input-file" id="pf-file" type="file" accept="image/*"></div>' +
    '<div class="field full"><div class="pf-prev"><img id="pf-prev" src="assets/images/phone.jpg" alt="Selected product image" width="96" height="72"><span class="hint">Uploaded photos are resized and stored in your browser.</span></div></div></div>' +
    '<h3 class="pf-h">Selling plan</h3><div class="form-grid"><div class="field"><label for="pf-sell">Recommended selling price (ETB)</label><input class="input num" id="pf-sell" type="number" min="1" step="1" required></div>' +
    '<div class="field"><label for="pf-sellat">Selling marketplace</label><input class="input" id="pf-sellat" list="mk-list" required></div>' +
    '<div class="field"><label for="pf-fees">Platform fees (ETB)</label><input class="input num" id="pf-fees" type="number" min="0" step="1" value="0"></div><div class="field"><label for="pf-other">Other expenses (ETB)</label><input class="input num" id="pf-other" type="number" min="0" step="1" value="0"></div>' +
    '<div class="field"><label for="pf-qty">Suggested purchase quantity</label><input class="input num" id="pf-qty" type="number" min="0" step="1" value="1"></div></div>' +
    '<h3 class="pf-h">Supplier offers <span class="muted light">(prices in ETB)</span></h3><div class="offer-head" aria-hidden="true"><span>Marketplace</span><span>Price</span><span>Shipping</span><span>Rating</span><span>Availability</span><span></span></div><div id="pf-offers"></div>' +
    '<button class="btn btn-secondary btn-sm pf-add" type="button" id="pf-add-offer">' + ic('plus', 'icon-sm') + 'Add supplier offer</button>' +
    '<div class="pf-preview" id="pf-preview" aria-live="polite"></div></div>' +
    '<div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-primary" type="submit">Save product</button></div></form></dialog>' +
    '<dialog class="modal" id="del-modal" aria-labelledby="del-t"><div class="modal-head"><h2 id="del-t">Delete product?</h2></div><div class="modal-body"><p id="del-msg"></p></div><div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-danger" type="button" id="del-ok">Delete product</button></div></dialog>' +
    '<dialog class="modal" id="reset-modal" aria-labelledby="reset-t"><div class="modal-head"><h2 id="reset-t">Reset all data?</h2></div><div class="modal-body"><p>This restores the original product catalog, transactions, listings and watchlist, and removes everything you added. This cannot be undone.</p></div><div class="modal-foot"><button class="btn btn-secondary" type="button" data-modal-close>Cancel</button><button class="btn btn-danger" type="button" id="reset-ok">Reset data</button></div></dialog>';
  document.body.appendChild(dlg);

  /* ---------- offers editor ---------- */
  var offersBox = $('#pf-offers'), formImg = null;
  function offerRow(o) {
    o = o || {}; var d = document.createElement('div'); d.className = 'offer-row'; d.setAttribute('data-offer', '');
    d.innerHTML = '<input class="input" name="m" list="mk-list" placeholder="Marketplace" aria-label="Marketplace" value="' + esc(o.m || '') + '">' +
      '<input class="input num" name="price" type="number" min="0" step="1" placeholder="Price" aria-label="Price in ETB" value="' + (o.price != null ? o.price : '') + '">' +
      '<input class="input num" name="ship" type="number" min="0" step="1" placeholder="0" aria-label="Shipping in ETB" value="' + (o.ship != null ? o.ship : '') + '">' +
      '<input class="input num" name="rating" type="number" min="0" max="5" step="0.1" placeholder="4.5" aria-label="Seller rating" value="' + (o.rating != null ? o.rating : '') + '">' +
      '<select class="select" name="avail" aria-label="Availability">' + AVAIL.map(function (a) { return '<option' + (o.avail === a ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select>' +
      '<button class="icon-btn" type="button" data-rm aria-label="Remove offer">' + ic('x', 'icon-sm') + '</button>';
    offersBox.appendChild(d);
  }
  offersBox.addEventListener('click', function (e) { var b = e.target.closest('[data-rm]'); if (b) { b.closest('[data-offer]').remove(); preview(); } });
  $('#pf-add-offer').addEventListener('click', function () { offerRow(); });
  var num = function (id) { return Math.max(0, parseFloat($('#' + id).value) || 0); };
  function readOffers() {
    return $$('[data-offer]', offersBox).map(function (r) {
      var g = function (n) { return $('[name="' + n + '"]', r).value; };
      return { m: g('m').trim(), price: parseFloat(g('price')), ship: parseFloat(g('ship')) || 0, rating: Math.min(5, parseFloat(g('rating')) || 0), avail: g('avail') };
    }).filter(function (o) { return o.m || !isNaN(o.price); });
  }
  function preview() {
    var d = AX.derive({ id: 'x', offers: readOffers().filter(function (o) { return o.m && o.price >= 0; }), sell: num('pf-sell'), fees: num('pf-fees'), other: num('pf-other'), qty: 0, name: 'x' });
    var box = $('#pf-preview');
    if (!d.offs.length || !num('pf-sell')) { box.innerHTML = 'Add a selling price and at least one supplier offer to see the estimated profit.'; return; }
    box.innerHTML = 'Best supplier <strong>' + esc(d.supplier) + '</strong> at ' + etb(d.buy) + ' + ' + etb(d.ship) + ' shipping · investment <strong>' + etb(d.invest) + '</strong> · net profit <strong class="' + (d.profit > 0 ? 'pos' : 'neg') + '">' + etb(d.profit) + '</strong> · ROI <strong class="' + (d.profit > 0 ? 'pos' : 'neg') + '">' + d.roi.toFixed(2) + '%</strong>';
  }
  $('#product-form').addEventListener('input', preview);

  /* image upload: resize to a small JPEG so it fits in localStorage */
  $('#pf-imgkey').addEventListener('change', function () { formImg = null; $('#pf-file').value = ''; $('#pf-prev').src = AX.imgSrc({ img: this.value }); });
  $('#pf-file').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, 480 / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        formImg = c.toDataURL('image/jpeg', 0.78); $('#pf-prev').src = formImg;
      };
      im.onerror = function () { AX.toast('That file is not a valid image'); };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  });

  function openForm(id) {
    var p = id ? AX.rawProduct(id) : null, f = $('#product-form'); f.reset(); offersBox.innerHTML = ''; $('#pf-error').hidden = true; formImg = null;
    $('#pm-title').textContent = p ? 'Edit product' : 'Add product'; $('#pf-id').value = p ? p.id : '';
    if (p) {
      $('#pf-name').value = p.name; $('#pf-cat').value = p.cat; $('#pf-status').value = p.status; $('#pf-sell').value = p.sell; $('#pf-sellat').value = p.sellAt;
      $('#pf-fees').value = p.fees; $('#pf-other').value = p.other; $('#pf-qty').value = p.qty;
      if (p.img.indexOf('data:') === 0) { formImg = p.img; $('#pf-prev').src = p.img; } else { $('#pf-imgkey').value = p.img; $('#pf-prev').src = AX.imgSrc(p); }
      p.offers.forEach(offerRow);
    } else { $('#pf-prev').src = AX.imgSrc({ img: 'phone' }); offerRow(); offerRow(); }
    preview(); $('#product-modal').showModal(); $('#pf-name').focus();
  }
  $$('[data-add-product]').forEach(function (b) { b.addEventListener('click', function () { openForm(); }); });
  $$('[data-edit]').forEach(function (b) { b.addEventListener('click', function () { openForm(b.dataset.edit); }); });

  $('#product-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('#pf-error'), fail = function (m) { err.textContent = m; err.hidden = false; $('#product-modal .modal-body').scrollTop = 0; };
    var name = $('#pf-name').value.trim(), cat = $('#pf-cat').value.trim(), offers = readOffers();
    if (!name) return fail('Enter a product name.');
    if (!cat) return fail('Enter a category.');
    if (!(num('pf-sell') > 0)) return fail('Enter a selling price greater than zero.');
    if (!$('#pf-sellat').value.trim()) return fail('Choose the marketplace you will sell on.');
    if (!offers.length) return fail('Add at least one supplier offer.');
    for (var i = 0; i < offers.length; i++) {
      if (!offers[i].m) return fail('Offer ' + (i + 1) + ' needs a marketplace name.');
      if (isNaN(offers[i].price) || offers[i].price <= 0) return fail('Offer ' + (i + 1) + ' needs a price greater than zero.');
    }
    if (!offers.some(function (o) { return o.avail !== 'Out of stock'; })) return fail('At least one supplier offer must be in stock.');
    var id = $('#pf-id').value, prev = id ? AX.rawProduct(id) : null;
    var short = name.split(' ').slice(0, 3).join(' ');
    var saved = AX.saveProduct({ id: id || '', name: name, short: prev ? (prev.name === name ? prev.short : short) : short, cat: cat, img: formImg || $('#pf-imgkey').value, sell: num('pf-sell'), sellAt: $('#pf-sellat').value.trim(),
      fees: num('pf-fees'), other: num('pf-other'), qty: Math.floor(num('pf-qty')), status: $('#pf-status').value, offers: offers });
    if (!saved) return fail('Browser storage is full. Use a smaller photo or delete unused products.');
    flash(id ? 'Product updated' : 'Product added: it is now live on the public pages'); back('ad-products');
  });

  /* ---------- row actions ---------- */
  $$('[data-toggle-status]').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = AX.rawProduct(b.dataset.toggleStatus); AX.saveProduct({ id: p.id, status: p.status === 'published' ? 'draft' : 'published' });
      flash(p.status === 'published' ? 'Product moved to drafts' : 'Product published'); back('ad-products');
    });
  });
  var delId = null;
  $$('[data-delete]').forEach(function (b) {
    b.addEventListener('click', function () { delId = b.dataset.delete; $('#del-msg').textContent = 'Delete "' + AX.rawProduct(delId).name + '"? It will also be removed from watchlists and marketplace listings.'; $('#del-modal').showModal(); });
  });
  $('#del-ok').addEventListener('click', function () { AX.deleteProduct(delId); flash('Product deleted'); back('ad-products'); });
  $$('[data-reset-data]').forEach(function (b) { b.addEventListener('click', function () { $('#reset-modal').showModal(); }); });
  $('#reset-ok').addEventListener('click', function () { AX.reset(); flash('Data reset to the original catalog'); back('ad-products'); });

  /* ---------- backup export / import ---------- */
  $$('[data-export-json]').forEach(function (b) {
    b.addEventListener('click', function () {
      var blob = new Blob([AX.exportData()], { type: 'application/json' });
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = 'arbitragex-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      AX.toast('Backup exported as JSON');
    });
  });
  var imp = $('#adm-import-file');
  if (imp) {
    imp.addEventListener('change', function () {
      var f = this.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          if (!AX.importData(rd.result)) { AX.toast('Import failed: browser storage is full'); return; }
          flash('Catalog backup imported'); back('ad-products');
        } catch (err) {
          AX.toast(err.message || 'Invalid backup JSON file');
        }
      };
      rd.readAsText(f);
      this.value = '';
    });
  }

  /* ---------- record transaction ---------- */
  function suggest() {
    var p = AX.product($('#tx-p').value); if (!p) return;
    var u = Math.max(1, parseInt($('#tx-u').value, 10) || 1), t = $('#tx-t').value;
    $('#tx-a').value = (t === 'Purchase' ? -(p.buy + p.ship) : t === 'Sale' ? p.sell : (p.buy + p.ship)) * u;
    if (!$('#tx-m').dataset.touched) $('#tx-m').value = t === 'Sale' ? p.sellAt : p.supplier;
  }
  ['tx-p', 'tx-t', 'tx-u'].forEach(function (id) { $('#' + id).addEventListener('change', suggest); });
  $('#tx-m').addEventListener('input', function () { this.dataset.touched = '1'; });
  $('#tx-t').addEventListener('change', function () { $('#tx-s').value = this.value === 'Refund' ? 'Refunded' : 'Completed'; });
  suggest();
  $('#tx-form').addEventListener('submit', function (e) {
    e.preventDefault(); var p = AX.product($('#tx-p').value), t = $('#tx-t').value, a = parseFloat($('#tx-a').value);
    if (isNaN(a) || a === 0) { AX.toast('Enter the transaction amount'); return; }
    a = t === 'Purchase' ? -Math.abs(a) : Math.abs(a);
    AX.addTransaction({ date: new Date().toISOString().slice(0, 10), product: p.short || p.name, pid: p.id, type: t, market: $('#tx-m').value.trim(), units: Math.max(1, parseInt($('#tx-u').value, 10) || 1), amount: a, status: $('#tx-s').value });
    flash('Transaction recorded'); back('ad-tx');
  });
})(window);
