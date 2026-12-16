/* MJ Fashion — shared helpers: cart (localStorage), toasts, notices */
(function () {
  var KEY = 'cart';
  var MJ = (window.MJ = {});

  MJ.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  MJ.money = function (n) {
    return '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  };

  MJ.getCart = function () {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(c) ? c : [];
    } catch (e) { return []; }
  };

  MJ.updateBadge = function (bump) {
    var n = MJ.getCart().length;
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      if (bump) {
        el.classList.remove('is-bump');
        void el.offsetWidth;
        el.classList.add('is-bump');
      }
    });
  };

  MJ.saveCart = function (cart, bump) {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    MJ.updateBadge(bump);
  };

  /* Group repeated items into {name, price, image, qty} rows */
  MJ.groups = function (cart) {
    var map = {}, order = [];
    cart.forEach(function (it) {
      var k = it.name + '|' + Number(it.price);
      if (!map[k]) { map[k] = { name: it.name, price: Number(it.price), image: it.image || '', qty: 0 }; order.push(k); }
      map[k].qty += 1;
    });
    return order.map(function (k) { return map[k]; });
  };

  MJ.total = function (cart) {
    return cart.reduce(function (s, it) { return s + Number(it.price); }, 0);
  };

  /* opts: { action: {label, href | onClick}, duration } */
  MJ.toast = function (message, opts) {
    opts = opts || {};
    var box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      box.className = 'toasts';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    var t = document.createElement('div');
    t.className = 'toast-mj';
    var span = document.createElement('span');
    span.textContent = message;
    t.appendChild(span);
    if (opts.action) {
      var a = document.createElement(opts.action.href ? 'a' : 'button');
      if (opts.action.href) a.href = opts.action.href; else { a.type = 'button'; a.className = 'toast-mj__act'; }
      a.textContent = opts.action.label;
      if (opts.action.onClick) a.addEventListener('click', function () { opts.action.onClick(); t.remove(); });
      t.appendChild(a);
    }
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, opts.duration || (opts.action ? 6000 : 2800));
  };

  /* Add to cart buttons (home + search) */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.add-cart');
    if (btn) {
      e.preventDefault();
      var cart = MJ.getCart();
      cart.push({
        name: btn.dataset.name || 'Item',
        price: btn.dataset.price || '0',
        image: btn.dataset.image || '',
        addedAt: new Date().toISOString()
      });
      MJ.saveCart(cart, true);
      MJ.toast((btn.dataset.name || 'Item') + ' added to cart', { action: { label: 'View cart', href: '/cart/' } });
      return;
    }
    var close = e.target.closest('[data-dismiss]');
    if (close) {
      var n = close.closest('.notice');
      if (n) n.remove();
    }
  });

  MJ.updateBadge();
})();
