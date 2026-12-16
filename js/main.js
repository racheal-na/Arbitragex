/* ArbitrageX – minimal vanilla JS: navigation, tabs, dropdowns, modals,
   search/filter/sort, calculator, localStorage. Everything else is HTML + CSS. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem('ax:' + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem('ax:' + k, v); } catch (e) {} }
  };
  var money = function (n) { var d = Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2; return (n < 0 ? '-ETB ' : 'ETB ') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };

  /* Toast */
  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 3200);
  }
  (window.AX = window.AX || {}).toast = toast;
  /* one-shot message carried across a page reload */
  try {
    var flashMsg = sessionStorage.getItem('ax:flash');
    if (flashMsg) { sessionStorage.setItem('ax:flash', ''); setTimeout(function () { toast(flashMsg); }, 250); }
  } catch (e) {}

  /* Landing header: transparent over the hero, solid once scrolled */
  var siteHeader = $('.landing .site-header');
  if (siteHeader) {
    var onScroll = function () { siteHeader.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* Sidebar / mobile nav toggles */
  $$('[data-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-toggle'));
      var open = target.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      if (siteHeader) siteHeader.classList.toggle('menu-open', open);
      var scrim = $('.scrim'); if (scrim) scrim.classList.toggle('is-open', open);
    });
  });
  var siteNav = $('#site-nav');
  if (siteNav) {
    $$('a', siteNav).forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        if (siteHeader) siteHeader.classList.remove('menu-open');
        var t = $('[data-toggle="site-nav"]'); if (t) t.setAttribute('aria-expanded', 'false');
      });
    });
  }
  var scrim = $('.scrim');
  if (scrim) scrim.addEventListener('click', function () {
    $('.sidebar').classList.remove('is-open'); scrim.classList.remove('is-open');
    var b = $('.menu-btn'); if (b) b.setAttribute('aria-expanded', 'false');
  });

  /* Dropdown menus */
  function closeMenus(except) {
    $$('[data-dropdown]').forEach(function (d) {
      if (d === except) return;
      var m = $('.menu', d), b = $('[aria-haspopup]', d);
      if (m) m.hidden = true; if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  $$('[data-dropdown]').forEach(function (d) {
    var b = $('[aria-haspopup]', d), m = $('.menu', d);
    b.addEventListener('click', function (e) {
      e.stopPropagation(); closeMenus(d);
      m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden));
    });
  });
  function closeSiteNav() {
    if (!siteNav || !siteNav.classList.contains('is-open')) return;
    siteNav.classList.remove('is-open');
    if (siteHeader) siteHeader.classList.remove('menu-open');
    var t = $('[data-toggle="site-nav"]'); if (t) t.setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dropdown]')) closeMenus();
    if (!e.target.closest('.site-header')) closeSiteNav();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); closeSiteNav(); } });

  /* Modals (native <dialog>) */
  $$('[data-modal-open]').forEach(function (b) {
    b.addEventListener('click', function () { document.getElementById(b.getAttribute('data-modal-open')).showModal(); });
  });
  $$('dialog.modal').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-modal-close]')) d.close(); });
  });
  $$('form[data-demo]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = f.closest('dialog'); if (d) d.close();
      toast(f.getAttribute('data-demo'));
    });
  });

  $$('[data-demo-toast]').forEach(function (b) {
    b.addEventListener('click', function () { toast(b.getAttribute('data-demo-toast')); });
  });

  /* Tabs (hash aware: page.html#panel-id) */
  $$('[data-tabs]').forEach(function (group) {
    var tabs = $$('[role="tab"]', group);
    function show(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(t); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (n) { e.preventDefault(); show(tabs[(i + n + tabs.length) % tabs.length], true); }
      });
    });
    var hash = location.hash.slice(1);
    var match = tabs.filter(function (t) { return t.getAttribute('aria-controls') === hash; })[0];
    if (match) show(match);
  });

  /* Search + filter + sort over [data-grid] > [data-item] */
  $$('[data-grid]').forEach(function (grid) {
    var scope = grid.closest('[data-scope]') || document;
    var input = $('[data-search]', scope), sort = $('[data-sort]', scope);
    var mktSel = $('[data-market-filter]', scope), profBtn = $('[data-profitable-only]', scope);
    var chips = $$('[data-filter]', scope), count = $('[data-count]', scope), empty = $('[data-empty]', scope);
    var filter = 'all', minEl = $('[data-min]', scope), minOut = $('[data-min-out]', scope);
    function run() {
      var q = input ? input.value.trim().toLowerCase() : '';
      var min = minEl ? parseFloat(minEl.value) : -Infinity;
      var mkt = mktSel ? mktSel.value : 'all';
      var profOnly = profBtn ? profBtn.getAttribute('aria-pressed') === 'true' : false;
      if (minOut) minOut.textContent = min <= parseFloat(minEl.min) ? 'any' : min + '%+';
      var items = $$('[data-item]', grid), shown = 0;
      items.forEach(function (el) {
        var mkts = el.dataset.markets || '';
        var ok = (filter === 'all' || el.dataset.cat === filter)
          && (mkt === 'all' || mkts.indexOf('|' + mkt + '|') > -1)
          && (!profOnly || parseFloat(el.dataset.roi) > 0)
          && (!q || el.textContent.toLowerCase().indexOf(q) > -1)
          && (!minEl || min <= parseFloat(minEl.min) || parseFloat(el.dataset.roi) >= min);
        el.hidden = !ok; if (ok) shown++;
      });
      if (sort && sort.value !== 'default') {
        var key = sort.value, dir = key.charAt(0) === '-' ? -1 : 1; key = key.replace('-', '');
        items.sort(function (a, b) { return dir * (parseFloat(a.dataset[key]) - parseFloat(b.dataset[key])); });
      } else {
        items.sort(function (a, b) { return a.dataset.order - b.dataset.order; });
      }
      items.forEach(function (el) { grid.appendChild(el); });
      if (count) count.textContent = shown + (shown === 1 ? ' result' : ' results');
      if (empty) empty.hidden = shown > 0;
    }
    if (input) {
      input.addEventListener('input', run);
      var q0 = new URLSearchParams(location.search).get('q');
      if (q0) input.value = q0;
    }
    if (sort) sort.addEventListener('change', run);
    if (mktSel) mktSel.addEventListener('change', run);
    if (profBtn) profBtn.addEventListener('click', function () {
      profBtn.setAttribute('aria-pressed', profBtn.getAttribute('aria-pressed') !== 'true');
      run();
    });
    if (minEl) minEl.addEventListener('input', run);
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        filter = c.dataset.filter;
        chips.forEach(function (x) { x.setAttribute('aria-pressed', x === c); });
        run();
      });
    });
    run();
  });

  /* Top bar global search → Discover page */
  var gs = $('#global-search-form');
  if (gs) gs.addEventListener('submit', function (e) {
    if (!$('[data-search]')) return;           // on Discover/Opportunities the page filter handles it
    e.preventDefault(); $('[data-search]').value = $('input', gs).value; $('[data-search]').dispatchEvent(new Event('input'));
  });

  /* Persist toggles, inputs and saved stars in localStorage */
  $$('[data-persist]').forEach(function (el) {
    var v = store.get(el.id);
    if (v !== null) { if (el.type === 'checkbox') el.checked = v === '1'; else el.value = v; }
    el.addEventListener('change', function () { store.set(el.id, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value); });
    el.addEventListener('input', function () { if (el.type !== 'checkbox') store.set(el.id, el.value); });
  });
  $$('.save-btn').forEach(function (b) {
    var id = b.dataset.id;
    b.setAttribute('aria-pressed', AX.watch.has(id));
    b.addEventListener('click', function () {
      var now = !AX.watch.has(id);
      if (now) AX.watch.add(id); else AX.watch.remove(id);
      $$('.save-btn[data-id="' + id + '"]').forEach(function (x) { x.setAttribute('aria-pressed', now); });
      if (window.AX && AX.refreshAlerts) AX.refreshAlerts();
      toast(now ? 'Added to your watchlist' : 'Removed from your watchlist');
    });
  });

  /* "/" focuses search */
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    var s = $('[data-search]') || $('.global-search input'); if (s) { e.preventDefault(); s.focus(); }
  });

  /* Profit calculator */
  var calc = $('#calculator');
  if (calc) {
    var f = ['buy', 'sell', 'ship', 'fees', 'tax', 'other'];
    var num = function (id) { return Math.max(0, parseFloat(document.getElementById('c-' + id).value) || 0); };
    var out = function (k, t, cls) { var e = $('[data-out="' + k + '"]', calc); if (!e) return; e.textContent = t; if (cls !== undefined) e.className = cls; };
    var unitsEl = document.getElementById('c-units');
    var cImg = document.getElementById('c-img');
    var vatBtn = document.getElementById('c-vat15');
    var setThumb = function (imgVal) {
      if (!cImg) return;
      cImg.src = window.AX && AX.imgSrc ? AX.imgSrc({ img: imgVal || 'phone' }) : 'assets/images/' + (imgVal || 'phone') + '.jpg';
    };
    var readState = function () {
      var v = {}; f.forEach(function (k) { v[k] = num(k); });
      var invest = v.buy + v.ship + v.fees + v.tax + v.other;
      var profit = v.sell - invest;
      var margin = v.sell ? profit / v.sell * 100 : 0;
      var roi = invest ? profit / invest * 100 : 0;
      var units = unitsEl ? Math.max(1, Math.floor(parseFloat(unitsEl.value) || 1)) : 1;
      return { v: v, invest: invest, profit: profit, margin: margin, roi: roi, units: units, name: ($('[data-out="product"]', calc) || {}).textContent || 'Custom deal' };
    };
    var compute = function () {
      var s = readState(), v = s.v, invest = s.invest, profit = s.profit, margin = s.margin, roi = s.roi, units = s.units;
      var cls = profit < 0 ? 'neg' : 'pos';
      out('investment', money(invest));
      out('profit', money(profit), cls);
      out('margin', margin.toFixed(2) + '%', cls); out('roi', roi.toFixed(2) + '%', cls);
      out('breakeven', money(invest));
      out('units-n', units); out('units-n2', units); out('total-invest', money(invest * units)); out('total-profit', money(profit * units), cls);
      $('.result.main', calc).classList.toggle('loss', profit < 0);
      $('[data-out="verdict"]', calc).textContent = !invest || !v.sell ? 'Enter a purchase and selling price to see the result.'
        : profit < 0 ? 'This deal loses ' + money(-profit) + ' per unit. Selling at ' + money(invest) + ' or more breaks even.'
        : roi >= 15 ? 'Strong opportunity: ' + roi.toFixed(1) + '% return on every birr invested.'
        : roi >= 8 ? 'Healthy return, but check price stability before buying in volume.'
        : 'Thin margin: small price moves or extra fees could erase this profit.';
      f.forEach(function (k) { if (k !== 'sell') { var seg = $('[data-seg="' + k + '"]', calc); if (seg) seg.style.setProperty('--w', (invest ? v[k] / invest * 100 : 0) + '%'); } });
      f.forEach(function (k) { if (k !== 'sell') { out('amt-' + k, money(v[k])); out('pct-' + k, (invest ? v[k] / invest * 100 : 0).toFixed(0) + '%'); } });
      out('amt-total', money(invest)); out('units-label', units === 1 ? 'unit' : 'units');
      var pct = v.sell ? (v.fees / v.sell * 100).toFixed(1) : '0.0';
      out('fee-pct', pct + '% of selling price');
    };
    f.forEach(function (k) { document.getElementById('c-' + k).addEventListener('input', compute); });
    if (unitsEl) unitsEl.addEventListener('input', compute);
    $('form', calc).addEventListener('submit', function (e) { e.preventDefault(); });
    var qs = new URLSearchParams(location.search);
    f.forEach(function (k) { if (qs.has(k)) document.getElementById('c-' + k).value = qs.get(k); });
    var title = qs.get('name');
    if (title) {
      $('[data-out="product"]').textContent = title;
      var matched = (window.AX && AX.products ? AX.products() : []).filter(function (p) {
        return title.indexOf(p.short || p.name) > -1 || title.indexOf(p.name) > -1;
      })[0];
      if (matched) setThumb(matched.img);
    }
    /* Opened from a real offer (buy + sell in the link): prices are fixed, only the quantity can change. */
    if (qs.has('buy') && qs.has('sell')) {
      calc.classList.add('is-locked');
      f.forEach(function (k) {
        var el = document.getElementById('c-' + k);
        el.readOnly = true; el.tabIndex = -1; el.setAttribute('aria-readonly', 'true'); el.removeAttribute('data-persist');
        var fld = el.closest('.field'); if (fld) fld.classList.add('is-locked');
      });
      if (vatBtn) vatBtn.hidden = true;
      ['[data-example]', '[data-reset]'].forEach(function (q) { var b = $(q, calc); if (b) b.hidden = true; });
      var pick = document.getElementById('c-load'); if (pick) pick.hidden = true;
      var head = $('.page-head p'); if (head) head.textContent = 'Live offer pricing in ETB. Adjust the quantity to see your total investment and profit for the order.';
      var hd = $('.calc-head > div', calc);
      if (hd) hd.insertAdjacentHTML('beforeend', '<span class="lock-note"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Prices are set by the supplier offer</span>');
      var ca = $('.calc-actions', calc); if (ca) ca.hidden = true;
    }
    if (vatBtn) {
      vatBtn.addEventListener('click', function () {
        var buy = num('buy');
        document.getElementById('c-tax').value = Math.round(buy * 0.15);
        store.set('c-tax', document.getElementById('c-tax').value);
        compute();
        toast('Applied 15% VAT on purchase price');
      });
    }
    $('[data-reset]', calc).addEventListener('click', function () {
      f.forEach(function (k) { var el = document.getElementById('c-' + k); el.value = el.dataset.default || ''; store.set(el.id, el.value); });
      if (unitsEl) { unitsEl.value = 1; store.set('c-units', '1'); }
      $('[data-out="product"]').textContent = 'Custom product';
      setThumb('box');
      compute();
    });
    $('[data-example]', calc).addEventListener('click', function () {
      var ex = { buy: 72000, sell: 83200, ship: 2400, fees: 3200, tax: 0, other: 800 };
      f.forEach(function (k) { var el = document.getElementById('c-' + k); el.value = ex[k]; store.set(el.id, el.value); });
      $('[data-out="product"]').textContent = 'Samsung Galaxy S24 (example)';
      setThumb('phone');
      compute();
    });

    /* Saved deal scenarios & quick actions */
    var dealsWrap = $('#saved-deals'), dealsList = $('#saved-deals-list');
    function renderDeals() {
      if (!dealsWrap || !dealsList || !window.AX || !AX.deals) return;
      var list = AX.deals.all();
      dealsWrap.hidden = !list.length;
      dealsList.innerHTML = list.map(function (d) {
        var cls = d.profit >= 0 ? 'pos' : 'neg';
        return '<article class="deal-card"><header><div><strong>' + AX.fmt.esc(d.name) + '</strong><br><small class="muted">' + d.units + ' unit' + (d.units > 1 ? 's' : '') + ' · ' + AX.fmt.ago(d.at) + '</small></div>' +
          '<button class="icon-btn" type="button" data-del-deal="' + AX.fmt.esc(d.id) + '" aria-label="Delete saved scenario" style="width:30px;height:30px"><svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>' +
          '<dl><div><dt>Buy + Costs</dt><dd>' + money(d.invest) + '</dd></div><div><dt>Net profit</dt><dd class="' + cls + '">' + money(d.profit) + '</dd></div><div><dt>ROI</dt><dd class="' + cls + '">' + d.roi.toFixed(1) + '%</dd></div></dl>' +
          '<footer><button class="btn btn-secondary btn-sm" type="button" data-load-deal="' + AX.fmt.esc(d.id) + '" style="flex:1">Load into calculator</button></footer></article>';
      }).join('');
      $$('[data-load-deal]', dealsList).forEach(function (b) {
        b.addEventListener('click', function () {
          if (calc.classList.contains('is-locked')) { location.href = 'calculator.html'; return; }
          var d = AX.deals.all().filter(function (x) { return x.id === b.dataset.loadDeal; })[0];
          if (!d) return;
          f.forEach(function (k) { var el = document.getElementById('c-' + k); el.value = d[k] || 0; store.set(el.id, el.value); });
          if (unitsEl) { unitsEl.value = d.units || 1; store.set('c-units', unitsEl.value); }
          $('[data-out="product"]').textContent = d.name;
          compute();
          toast('Loaded scenario: ' + d.name);
        });
      });
      $$('[data-del-deal]', dealsList).forEach(function (b) {
        b.addEventListener('click', function () { AX.deals.remove(b.dataset.delDeal); renderDeals(); toast('Scenario removed'); });
      });
    }
    var saveDealBtn = $('[data-save-deal]', calc);
    if (saveDealBtn && window.AX && AX.deals) {
      saveDealBtn.addEventListener('click', function () {
        var s = readState();
        if (!s.invest && !s.v.sell) { toast('Enter prices before saving a scenario'); return; }
        AX.deals.save(Object.assign({ name: s.name, invest: s.invest, profit: s.profit, roi: s.roi, units: s.units }, s.v));
        renderDeals();
        toast('Saved scenario to your browser');
      });
    }
    var logPurchBtn = $('[data-log-purchase]', calc);
    if (logPurchBtn && window.AX && AX.addTransaction) {
      logPurchBtn.addEventListener('click', function () {
        var s = readState();
        if (!s.v.buy) { toast('Enter a purchase price to record a purchase'); return; }
        var totalCost = -Math.round((s.v.buy + s.v.ship) * s.units);
        var cleanName = s.name.replace(/\s*\(example\)\s*$/i, '').split(' via ')[0].trim() || 'Custom product';
        var marketName = s.name.indexOf(' via ') > -1 ? s.name.split(' via ').pop().trim() : 'Direct Supplier';
        AX.addTransaction({
          date: new Date().toISOString().slice(0, 10),
          product: cleanName,
          pid: '',
          type: 'Purchase',
          market: marketName,
          units: s.units,
          amount: totalCost,
          status: 'Pending'
        });
        toast('Recorded purchase of ' + s.units + ' × ' + cleanName + ' (' + money(Math.abs(totalCost)) + ')');
      });
    }
    var copyDealBtn = $('[data-copy-deal]', calc);
    if (copyDealBtn) {
      copyDealBtn.addEventListener('click', function () {
        var s = readState();
        var txt = [
          'ArbitrageX Deal Summary: ' + s.name,
          'Units: ' + s.units,
          'Sell price: ' + money(s.v.sell) + ' / unit',
          'Investment: ' + money(s.invest) + ' / unit (Total: ' + money(s.invest * s.units) + ')',
          'Net profit: ' + money(s.profit) + ' / unit (Total: ' + money(s.profit * s.units) + ')',
          'ROI: ' + s.roi.toFixed(2) + '% | Margin: ' + s.margin.toFixed(2) + '%'
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(function () { toast('Deal summary copied to clipboard'); }, function () { toast('Could not access clipboard'); });
        } else {
          toast('Summary ready: ' + money(s.profit * s.units) + ' total profit');
        }
      });
    }
    renderDeals();
    compute();
  }
})();
