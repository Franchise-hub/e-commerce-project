(function () {
  "use strict";

  /* =======================================================
     SETTINGS: change these to your real details
     ======================================================= */
  var WHATSAPP_NUMBER = window.STORM_CONFIG.whatsappNumber;
  var CART_KEY = "storm_lagos_cart_v1";

  var PRODUCTS = window.STORM_CONFIG.products;
  var CAT_LABEL = { hoodie: "Hoodie", cap: "Cap", sneaker: "Sneakers", tee: "Tee" };

  /* =======================================================
     HELPERS
     ======================================================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function naira(n) { return "₦" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function photo(id, w) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=80"; }
  function byId(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var waBase = "https://wa.me/" + WHATSAPP_NUMBER;

  $$("a[data-wa]").forEach(function (a) { a.setAttribute("href", waBase); });
  $("#year").textContent = new Date().getFullYear();

  /* Images: swap in real src from data-photo; hide broken ones so the outlined fallback shows */
  function wireImg(img) {
    var id = img.getAttribute("data-photo");
    if (id) { img.src = photo(id, img.closest(".th") ? 300 : 900); img.removeAttribute("data-photo"); }
    img.addEventListener("error", function () { img.style.display = "none"; });
  }

  /* =======================================================
     PRODUCT GRID
     ======================================================= */
  var grid = $("#grid");
  grid.innerHTML = PRODUCTS.map(function (p, i) {
    return '' +
      '<article class="card" data-cat="' + p.cat + '" data-id="' + p.id + '">' +
        '<div class="tilt-wrap"><div class="tilt">' +
          '<div class="media" data-label="' + CAT_LABEL[p.cat] + '">' +
            '<img class="i1" data-photo="' + p.imgs[0] + '" alt="' + p.name + ' front" loading="lazy" decoding="async" width="900" height="1125">' +
            '<img class="i2" data-photo="' + p.imgs[1] + '" alt="" loading="lazy" decoding="async" width="900" height="1125">' +
            '<span class="code">STL-' + pad2(p.id) + '</span>' +
            (p.id % 2 ? '<span class="flag">New</span>' : '') +
          '</div>' +
        '</div></div>' +
        '<div class="info"><div><h3>' + p.name + '</h3><p class="cat">' + CAT_LABEL[p.cat] + '</p></div><p class="price">' + naira(p.price) + '</p></div>' +
        '<button class="add" type="button" data-add="' + p.id + '">Add to cart</button>' +
      '</article>';
  }).join("");
  $$("img[data-photo]").forEach(wireImg);

  /* Filter */
  var chips = $$(".chip-f");
  var shown = $("#shown");
  function applyFilter(f) {
    var n = 0, v = 0;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-f") === f)); });
    $$(".card", grid).forEach(function (c) {
      var show = f === "all" || c.getAttribute("data-cat") === f;
      c.hidden = !show;
      c.classList.toggle("off", show && (v++ % 2 === 1));
      if (show) n++;
    });
    shown.textContent = "Showing " + n + " of " + PRODUCTS.length;
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.getAttribute("data-f")); }); });
  $$("[data-filter-link]").forEach(function (a) {
    a.addEventListener("click", function () { applyFilter(a.getAttribute("data-filter-link")); });
  });
  applyFilter("all");

  /* 3D tilt on product cards */
  if (fine && !reduce) {
    $$(".card", grid).forEach(function (card) {
      var tilt = $(".tilt", card);
      card.addEventListener("pointermove", function (e) {
        var r = card.querySelector(".media").getBoundingClientRect();
        var px = clamp((e.clientX - r.left) / r.width - .5, -.6, .6);
        var py = clamp((e.clientY - r.top) / r.height - .5, -.6, .6);
        tilt.classList.add("live");
        tilt.style.transform = "rotateY(" + (px * 16).toFixed(2) + "deg) rotateX(" + (-py * 16).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () {
        tilt.classList.remove("live");
        tilt.style.transform = "";
      });
    });
  }

  /* =======================================================
     CART (localStorage)
     ======================================================= */
  var cart = [];
  try {
    var raw = JSON.parse(localStorage.getItem(CART_KEY));
    if (Array.isArray(raw)) {
      cart = raw.filter(function (l) { return l && byId(l.id) && l.qty > 0; })
                .map(function (l) { return { id: l.id, qty: clamp(Math.floor(l.qty), 1, 99) }; });
    }
  } catch (e) { cart = []; }
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage blocked */ } }

  var drawer = $("#drawer"), scrim = $("#scrim"), linesEl = $("#lines"), emptyEl = $("#empty");
  var navCount = $("#navCount"), drawerCount = $("#drawerCount"), totalEl = $("#total"), checkout = $("#checkout");
  var opener = null;

  function totals() {
    var qty = 0, sum = 0;
    cart.forEach(function (l) { var p = byId(l.id); qty += l.qty; sum += p.price * l.qty; });
    return { qty: qty, sum: sum };
  }

  function renderCart(flashId) {
    var t = totals();
    navCount.textContent = t.qty;
    drawerCount.textContent = "(" + t.qty + ")";
    totalEl.textContent = naira(t.sum);
    emptyEl.classList.toggle("show", !cart.length);
    linesEl.hidden = !cart.length;

    linesEl.innerHTML = cart.map(function (l) {
      var p = byId(l.id);
      return '' +
        '<li class="line' + (l.id === flashId ? " flash" : "") + '" data-id="' + p.id + '">' +
          '<div class="l-thumb"><img data-photo="' + p.imgs[0] + '" alt="" width="168" height="210"></div>' +
          '<div class="l-main">' +
            '<div class="l-row"><h3>' + p.name + '</h3><span class="price">' + naira(p.price * l.qty) + '</span></div>' +
            '<span class="l-cat">' + CAT_LABEL[p.cat] + ' &middot; ' + naira(p.price) + ' each</span>' +
            '<div class="l-ctl">' +
              '<div class="qty" role="group" aria-label="Quantity for ' + p.name + '">' +
                '<button type="button" data-dec="' + p.id + '" aria-label="Decrease quantity">&minus;</button>' +
                '<output aria-live="polite">' + l.qty + '</output>' +
                '<button type="button" data-inc="' + p.id + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button class="l-remove" type="button" data-remove="' + p.id + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</li>';
    }).join("");
    $$("img[data-photo]", linesEl).forEach(wireImg);

    /* WhatsApp order text */
    if (cart.length) {
      var msg = "Hello STORM LAGOS, I'd like to order:\n" + cart.map(function (l) {
        var p = byId(l.id);
        return "- " + l.qty + " x " + p.name + " (" + naira(p.price) + " each)";
      }).join("\n") + "\nTotal: " + naira(t.sum);
      checkout.setAttribute("href", waBase + "?text=" + encodeURIComponent(msg));
      checkout.setAttribute("aria-disabled", "false");
    } else {
      checkout.setAttribute("href", "#");
      checkout.setAttribute("aria-disabled", "true");
    }
  }

  function setQty(id, qty) {
    var l = cart.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    if (qty < 1) cart = cart.filter(function (x) { return x.id !== id; });
    else l.qty = clamp(qty, 1, 99);
    saveCart();
    renderCart();
  }

  function addToCart(id) {
    var l = cart.filter(function (x) { return x.id === id; })[0];
    if (l) l.qty = clamp(l.qty + 1, 1, 99); else cart.push({ id: id, qty: 1 });
    saveCart();
    renderCart(id);
    navCount.classList.add("bump");
    setTimeout(function () { navCount.classList.remove("bump"); }, 300);
    openCart(document.activeElement);
  }

  function openCart(from) {
    opener = from || $("#cartBtn");
    drawer.removeAttribute("inert");
    drawer.classList.add("open");
    scrim.classList.add("open");
    document.documentElement.classList.add("locked");
    setTimeout(function () { $("#closeCart").focus(); }, 50);
  }
  function closeCart() {
    drawer.classList.remove("open");
    scrim.classList.remove("open");
    drawer.setAttribute("inert", "");
    document.documentElement.classList.remove("locked");
    if (opener && document.contains(opener)) opener.focus();
  }

  grid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-add]");
    if (b) addToCart(Number(b.getAttribute("data-add")));
  });
  linesEl.addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]"), rem = e.target.closest("[data-remove]");
    var line;
    if (inc) { line = cart.filter(function (x) { return x.id === Number(inc.getAttribute("data-inc")); })[0]; setQty(line.id, line.qty + 1); }
    else if (dec) { line = cart.filter(function (x) { return x.id === Number(dec.getAttribute("data-dec")); })[0]; setQty(line.id, line.qty - 1); }
    else if (rem) setQty(Number(rem.getAttribute("data-remove")), 0);
  });
  $("#cartBtn").addEventListener("click", function () { openCart(this); });
  $("#closeCart").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  $("#emptyShop").addEventListener("click", closeCart);
  checkout.addEventListener("click", function (e) { if (checkout.getAttribute("aria-disabled") === "true") e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    if (!drawer.classList.contains("open")) return;
    if (e.key === "Escape") { closeCart(); return; }
    if (e.key === "Tab") { /* keep focus inside the drawer */
      var f = $$("button, a[href]", drawer).filter(function (el) { return !el.hidden && el.offsetParent !== null && el.getAttribute("aria-disabled") !== "true"; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  /* Keep several tabs in sync */
  window.addEventListener("storage", function (e) {
    if (e.key !== CART_KEY) return;
    try { cart = JSON.parse(e.newValue) || []; } catch (err) { cart = []; }
    renderCart();
  });
  renderCart();

  /* =======================================================
     FIT-TO-WIDTH GIANT TYPE
     ======================================================= */
  var fitEls = $$("[data-fit]");
  function fit() {
    fitEls.forEach(function (el) {
      var inner = el.firstElementChild;
      el.style.fontSize = "100px";
      var w = inner.getBoundingClientRect().width;
      var target = el.clientWidth;
      if (w > 0 && target > 0) el.style.fontSize = (100 * target / w).toFixed(2) + "px";
    });
    /* Tie hero art to the real height of the STORM wordmark (cap height ~ .7em) */
    var hw = $("#heroWord");
    if (hw) $("#hero").style.setProperty("--word-h", (parseFloat(hw.style.fontSize) * .7).toFixed(1) + "px");
  }
  var fitQueued = false;
  function queueFit() { if (fitQueued) return; fitQueued = true; requestAnimationFrame(function () { fitQueued = false; fit(); }); }
  window.addEventListener("resize", queueFit);
  fit();

  /* Entrance: letters rise, red block and cards wipe in */
  var readyDone = false;
  function ready() { if (readyDone) return; readyDone = true; fit(); requestAnimationFrame(function () { document.documentElement.classList.add("ready"); }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready); else ready();
  setTimeout(ready, 1600);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", queueFit);

  /* =======================================================
     MARQUEES (speed up with scroll velocity)
     ======================================================= */
  var marquees = $$(".marquee").map(function (el) {
    var track = $(".m-track", el), set = $(".m-set", el);
    $$("img[data-photo]", el).forEach(wireImg);
    var m = { el: el, track: track, set: set, x: 0, w: 0, dir: Number(el.getAttribute("data-dir")) || 1, speed: Number(el.getAttribute("data-speed")) || 80 };
    m.measure = function () {
      while (track.children.length > 1) track.removeChild(track.lastChild);
      m.w = set.getBoundingClientRect().width;
      if (!m.w) return;
      var need = Math.ceil(window.innerWidth * 2 / m.w) + 1;
      for (var i = 0; i < need; i++) {
        var c = set.cloneNode(true);
        $$("img[data-photo]", c).forEach(wireImg);
        track.appendChild(c);
      }
    };
    return m;
  });
  function measureMarquees() { marquees.forEach(function (m) { m.measure(); }); }
  measureMarquees();
  window.addEventListener("resize", function () { clearTimeout(measureMarquees.t); measureMarquees.t = setTimeout(measureMarquees, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureMarquees);

  /* =======================================================
     FLOATING CARDS (follow cursor / tilt)
     ======================================================= */
  var scopes = $$("[data-float-scope]").map(function (el) {
    var s = { el: el, tx: 0, ty: 0, cx: 0, cy: 0, visible: false, floats: $$(".float", el).map(function (f) { return { el: f, d: Number(f.getAttribute("data-depth")) || 20 }; }) };
    if (fine && !reduce) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        s.tx = clamp((e.clientX - r.left) / r.width - .5, -.5, .5) * 2;
        s.ty = clamp((e.clientY - r.top) / r.height - .5, -.5, .5) * 2;
      });
      el.addEventListener("pointerleave", function () { s.tx = 0; s.ty = 0; });
    }
    return s;
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { scopes.forEach(function (s) { if (s.el === en.target) s.visible = en.isIntersecting; }); });
    }, { rootMargin: "100px" });
    scopes.forEach(function (s) { io.observe(s.el); });
  } else scopes.forEach(function (s) { s.visible = true; });

  /* Scroll-driven kinetic rows */
  var rows = $$("[data-scroll-x]").map(function (el) { return { el: el, k: Number(el.getAttribute("data-scroll-x")) || 0.1 }; });

  /* =======================================================
     CURSOR
     ======================================================= */
  var cursor = $("#cursor");
  var mx = -100, my = -100, cx = -100, cy = -100;
  if (fine) {
    document.body.classList.add("has-cursor");
    document.addEventListener("pointermove", function (e) {
      mx = e.clientX; my = e.clientY;
      cursor.classList.add("show");
      var t = e.target;
      var prod = t.closest && t.closest(".media, .float");
      var link = t.closest && t.closest("a, button, select, input, [role='button']");
      cursor.classList.toggle("is-product", !!prod);
      cursor.classList.toggle("is-link", !prod && !!link);
    });
    document.addEventListener("pointerleave", function () { cursor.classList.remove("show"); });
    document.addEventListener("mouseleave", function () { cursor.classList.remove("show"); });
  }

  /* =======================================================
     MAIN LOOP
     ======================================================= */
  var lastT = performance.now(), lastY = window.scrollY, vel = 0;
  function frame(t) {
    var dt = Math.min(.05, (t - lastT) / 1000) || .016;
    lastT = t;
    var y = window.scrollY;
    vel += (((y - lastY) / dt) - vel) * .12;
    lastY = y;

    /* marquees */
    if (!reduce) {
      var boost = Math.min(Math.abs(vel) * .45, 1500);
      var skew = clamp(-vel * .006, -7, 7);
      for (var i = 0; i < marquees.length; i++) {
        var m = marquees[i];
        if (!m.w) continue;
        m.x -= m.dir * (m.speed + boost) * dt;
        if (m.x <= -m.w) m.x += m.w;
        if (m.x > 0) m.x -= m.w;
        m.track.style.transform = "translate3d(" + m.x.toFixed(1) + "px,0,0) skewX(" + skew.toFixed(2) + "deg)";
      }
    }

    /* floating cards */
    if (fine && !reduce) {
      for (var j = 0; j < scopes.length; j++) {
        var s = scopes[j];
        if (!s.visible) continue;
        var dx = s.tx - s.cx, dy = s.ty - s.cy;
        if (Math.abs(dx) < .0005 && Math.abs(dy) < .0005) continue;
        s.cx += dx * .08; s.cy += dy * .08;
        for (var k = 0; k < s.floats.length; k++) {
          var f = s.floats[k];
          f.el.style.setProperty("--tx", (s.cx * f.d).toFixed(1) + "px");
          f.el.style.setProperty("--ty", (s.cy * f.d).toFixed(1) + "px");
          f.el.style.setProperty("--ry", (s.cx * 14).toFixed(2) + "deg");
          f.el.style.setProperty("--rx", (-s.cy * 12).toFixed(2) + "deg");
        }
      }
    }

    /* kinetic rows */
    if (!reduce) {
      var vh = window.innerHeight;
      for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var b = row.el.parentNode.getBoundingClientRect();
        if (b.bottom < -200 || b.top > vh + 200) continue;
        var p = (vh - b.top) / (vh + b.height);
        row.el.style.transform = "translate3d(" + ((p - .5) * row.k * window.innerWidth * 2).toFixed(1) + "px,0,0)";
      }
    }

    /* cursor */
    if (fine) {
      cx += (mx - cx) * .3; cy += (my - cy) * .3;
      cursor.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* Home link: scroll to top without leaving a hash behind */
  $$('a[href="#top"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  });
})();
