/* Pakwaan main logic: home, shop, product, menus, cart, checkout,
   tracking, wishlist, FAQ, contact, newsletter. */
(function () {
  "use strict";

  var toastTimer = null;

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) { return; }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }

  /* Translation helper: t() lives in ui.js (loaded before main.js). */
  function tr(key, fallback) {
    return (typeof window.t === "function") ? window.t(key) : fallback;
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function badgeHtml(p) {
    if (p.badge === "Chef's Pick") { return '<span class="badge badge-chef">Chef\'s Pick</span>'; }
    if (p.badge === "Bestseller") { return '<span class="badge badge-best">Bestseller</span>'; }
    return "";
  }

  function spiceClass(spice) {
    if (spice === "Hot") { return "spice spice-hot"; }
    if (spice === "Medium") { return "spice spice-medium"; }
    return "spice spice-mild";
  }

  function vegDot(p) {
    return p.veg
      ? '<span class="veg-dot" title="Vegetarian"></span>Veg'
      : '<span class="nonveg-dot" title="Non-vegetarian"></span>Non-veg';
  }

  function wishBtn(p, large) {
    var active = Wishlist.has(p.slug) ? " active" : "";
    var cls = large ? "wish-btn wish-btn-large" : "wish-btn";
    var label = Wishlist.has(p.slug) ? tr("btn.saved_wish", "Saved to Wishlist") : tr("btn.save_wish", "Save to Wishlist");
    return '<button type="button" class="' + cls + active + '" data-wish="' + p.slug + '" aria-label="' + label + '">' +
      (large ? (Wishlist.has(p.slug) ? "♥ " + tr("btn.saved_wish", "Saved to Wishlist") : "♡ " + tr("btn.save_wish", "Save to Wishlist")) : "♥") + '</button>';
  }

  function cardHtml(p) {
    return '' +
      '<article class="card">' +
        '<div class="card-img-wrap">' +
          '<a href="product.html?id=' + p.slug + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
          badgeHtml(p) + wishBtn(p, false) +
        '</div>' +
        '<div class="card-body">' +
          '<div class="card-cat">' + esc(p.category) + '</div>' +
          '<h3><a href="product.html?id=' + p.slug + '">' + esc(p.name) + '</a></h3>' +
          '<p class="card-desc">' + esc(p.desc) + '</p>' +
          '<div class="card-meta"><span class="stars">' + starString(p.rating) + ' ' + p.rating.toFixed(1) + '</span><span>' + esc(p.prep) + '</span></div>' +
          '<div class="card-meta"><span style="font-size:12.5px">' + vegDot(p) + '</span><span class="' + spiceClass(p.spice) + '">' + esc(p.spice) + '</span></div>' +
          '<div class="card-foot">' +
            '<span class="price">' + formatPrice(p.price) + '</span>' +
          '</div>' +
          '<div style="margin-top:12px"><button class="btn btn-small btn-block" data-add="' + p.slug + '">' + tr("btn.add", "Add to Cart") + '</button></div>' +
        '</div>' +
      '</article>';
  }

  function menuItemHtml(p) {
    return '' +
      '<div class="menu-item">' +
        '<a href="product.html?id=' + p.slug + '"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
        '<div>' +
          '<h3><a href="product.html?id=' + p.slug + '">' + esc(p.name) + '</a></h3>' +
          '<p class="menu-desc">' + esc(p.desc) + '</p>' +
          '<div class="menu-meta"><span class="stars">' + starString(p.rating) + ' ' + p.rating.toFixed(1) + ' (' + p.reviews + ' reviews)</span><span>' + vegDot(p) + '</span><span>' + esc(p.prep) + '</span><span class="' + spiceClass(p.spice) + '">' + esc(p.spice) + '</span></div>' +
        '</div>' +
        '<div class="menu-price"><span class="price">' + formatPrice(p.price) + '</span><button class="btn btn-small" data-add="' + p.slug + '">' + tr("btn.add", "Add to Cart") + '</button></div>' +
      '</div>';
  }

  /* ---------- Global ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    // Brand from one central config
    document.querySelectorAll(".js-brand").forEach(function (el) { el.textContent = BRAND.name; });
    document.querySelectorAll(".js-tagline").forEach(function (el) { el.textContent = BRAND.tagline; });
    document.querySelectorAll(".js-urdu").forEach(function (el) { el.textContent = BRAND.urduTagline; });
    document.querySelectorAll(".js-phone").forEach(function (el) { el.textContent = BRAND.phone; });
    document.querySelectorAll(".js-email").forEach(function (el) { el.textContent = BRAND.email; });
    document.querySelectorAll(".js-address").forEach(function (el) { el.textContent = BRAND.address; });
    document.querySelectorAll(".js-hours").forEach(function (el) { el.textContent = BRAND.hours; });

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () { nav.classList.toggle("open"); });
    }

    document.addEventListener("click", function (e) {
      var addBtn = e.target.closest("[data-add]");
      if (addBtn) {
        var p = getProduct(addBtn.getAttribute("data-add"));
        if (p) { Cart.add(p.slug, 1); showToast(p.name + " added to cart"); }
        return;
      }
      var wish = e.target.closest("[data-wish]");
      if (wish) {
        var slug = wish.getAttribute("data-wish");
        var wp = getProduct(slug);
        var added = Wishlist.toggle(slug);
        wish.classList.toggle("active", added);
        if (wish.classList.contains("wish-btn-large")) {
          wish.textContent = added ? "♥ " + tr("btn.saved_wish", "Saved to Wishlist") : "♡ " + tr("btn.save_wish", "Save to Wishlist");
        }
        if (wp) { showToast(added ? wp.name + " saved to wishlist" : wp.name + " removed from wishlist"); }
      }
    });

    initHome();
    initShop();
    initProduct();
    initMenuPages();
    initCartPage();
    initCheckout();
    initTrack();
    initWishlistPage();
    initFaq();
    initContact();
    initNewsletter();
    initCombo();
  });

  /* ---------- Home ---------- */
  function initHome() {
    var picksEl = document.getElementById("chefs-picks");
    if (picksEl) {
      var picks = PRODUCTS.filter(function (p) { return p.badge === "Chef's Pick"; });
      picksEl.innerHTML = picks.map(cardHtml).join("");
    }

    var bestEl = document.getElementById("bestsellers");
    if (bestEl) {
      var best = PRODUCTS.filter(function (p) { return p.badge === "Bestseller"; });
      bestEl.innerHTML = best.map(cardHtml).join("");
    }

    // Recently viewed
    var recentWrap = document.getElementById("recently-viewed-wrap");
    var recentEl = document.getElementById("recently-viewed");
    if (recentWrap && recentEl) {
      var slugs = Recent.get();
      if (slugs.length > 0) {
        recentWrap.style.display = "block";
        recentEl.innerHTML = slugs.map(function (s) { return cardHtml(getProduct(s)); }).join("");
      }
    }

    // Today's deal countdown to midnight
    var cd = document.getElementById("deal-countdown");
    if (cd) {
      var special = getProduct("beef-nihari");
      var specialName = document.getElementById("deal-name");
      if (special && specialName) {
        specialName.textContent = special.name + " at " + formatPrice(special.price);
      }
      function tick() {
        var now = new Date();
        var midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        var diff = Math.max(0, midnight - now);
        var h = Math.floor(diff / 3600000);
        var m = Math.floor((diff % 3600000) / 60000);
        var s = Math.floor((diff % 60000) / 1000);
        function pad(n) { return (n < 10 ? "0" : "") + n; }
        cd.textContent = pad(h) + ":" + pad(m) + ":" + pad(s);
      }
      tick();
      setInterval(tick, 1000);
    }
  }

  /* ---------- Shop ---------- */
  function initShop() {
    var grid = document.getElementById("product-grid");
    if (!grid) { return; }
    var searchInput = document.getElementById("search-input");
    var sortSelect = document.getElementById("sort-select");
    var note = document.getElementById("results-note");
    var catChips = document.querySelectorAll("[data-filter]");
    var vegChips = document.querySelectorAll("[data-veg]");
    var spiceChips = document.querySelectorAll("[data-spice]");

    var params = new URLSearchParams(window.location.search);
    var activeCat = params.get("cat") || "All";
    var activeVeg = "All";
    var activeSpice = "All";

    function render() {
      var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      var sort = sortSelect ? sortSelect.value : "featured";
      var list = PRODUCTS.filter(function (p) {
        var inCat = activeCat === "All" || p.category === activeCat;
        var inVeg = activeVeg === "All" || (activeVeg === "Veg" ? p.veg : !p.veg);
        var inSpice = activeSpice === "All" || p.spice === activeSpice;
        var inSearch = !q || (p.name + " " + p.desc + " " + p.category).toLowerCase().indexOf(q) !== -1;
        return inCat && inVeg && inSpice && inSearch;
      });
      if (sort === "price-asc") { list.sort(function (a, b) { return a.price - b.price; }); }
      else if (sort === "price-desc") { list.sort(function (a, b) { return b.price - a.price; }); }
      else if (sort === "rating") { list.sort(function (a, b) { return b.rating - a.rating; }); }

      if (list.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h3>No dishes found</h3><p>Try a different search or filter.</p></div>';
      } else {
        grid.innerHTML = list.map(cardHtml).join("");
      }
      if (note) {
        note.textContent = list.length + (list.length === 1 ? " dish" : " dishes") +
          (activeCat !== "All" ? " in " + activeCat : "") +
          (activeVeg !== "All" ? " (" + activeVeg + ")" : "") +
          (activeSpice !== "All" ? " (" + activeSpice + " spice)" : "") +
          (q ? ' matching "' + q + '"' : "");
      }
    }

    function bindChips(chips, getVal, setVal) {
      chips.forEach(function (chip) {
        if (chip.getAttribute(getVal) === setVal()) { chip.classList.add("active"); }
        chip.addEventListener("click", function () {
          setVal(chip.getAttribute(getVal));
          chips.forEach(function (c) { c.classList.remove("active"); });
          chip.classList.add("active");
          render();
        });
      });
    }
    bindChips(catChips, "data-filter", function (v) { if (v !== undefined) { activeCat = v; } return activeCat; });
    bindChips(vegChips, "data-veg", function (v) { if (v !== undefined) { activeVeg = v; } return activeVeg; });
    bindChips(spiceChips, "data-spice", function (v) { if (v !== undefined) { activeSpice = v; } return activeSpice; });

    if (searchInput) { searchInput.addEventListener("input", render); }
    if (sortSelect) { sortSelect.addEventListener("change", render); }
    render();
  }

  /* ---------- Product detail ---------- */
  function initProduct() {
    var root = document.getElementById("product-detail");
    if (!root) { return; }
    var params = new URLSearchParams(window.location.search);
    var p = getProduct(params.get("id") || "");
    if (!p) {
      root.innerHTML = '<div class="empty-state"><h3>Dish not found</h3><p><a href="shop.html">Back to the shop</a> to browse the full menu.</p></div>';
      document.title = "Dish not found : " + BRAND.name;
      return;
    }
    document.title = p.name + " : " + BRAND.name;
    Recent.add(p.slug);

    var qty = 1;
    var reviewsHtml = p.sampleReviews.map(function (r) {
      return '<div class="review-card"><span class="stars">' + starString(5) + '</span><p>"' + esc(r.text) + '"</p><footer>' + esc(r.name) + '</footer></div>';
    }).join("");

    root.innerHTML = '' +
      '<div><img class="main-img" src="' + p.img + '" alt="' + esc(p.name) + '"></div>' +
      '<div class="pd-info">' +
        '<div class="card-cat">' + esc(p.category) + '</div>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<div class="pd-rating"><span class="stars">' + starString(p.rating) + '</span><span>' + p.rating.toFixed(1) + ' (' + p.reviews + ' reviews)</span><span>' + vegDot(p) + '</span></div>' +
        '<p class="pd-desc">' + esc(p.desc) + '</p>' +
        '<div class="pd-facts">' +
          '<div class="pd-fact"><b>' + esc(p.prep) + '</b><span>' + tr("pd.prep", "Prep time") + '</span></div>' +
          '<div class="pd-fact"><b>' + esc(p.spice) + '</b><span>' + tr("pd.spice", "Spice level") + '</span></div>' +
          '<div class="pd-fact"><b>' + esc(p.category) + '</b><span>' + tr("pd.category", "Category") + '</span></div>' +
        '</div>' +
        '<div class="pd-ingredients"><h3>' + tr("pd.ingredients", "Ingredients") + '</h3><ul>' +
          p.ingredients.map(function (ing) { return "<li>" + esc(ing) + "</li>"; }).join("") +
        '</ul></div>' +
        '<div class="nutrition-box"><h3>' + tr("pd.nutrition", "Nutrition (approximate)") + '</h3>' +
          '<div class="nutrition-row"><div><b>' + p.cal + '</b><span>' + tr("pd.calories", "Calories") + '</span></div>' +
          '<div><b>' + p.protein + ' g</b><span>' + tr("pd.protein", "Protein") + '</span></div></div>' +
          '<p class="nutrition-note">' + tr("pd.per_serving", "Approximate values per serving.") + '</p></div>' +
        '<div class="pd-buy">' +
          '<span class="price">' + formatPrice(p.price) + '</span>' +
          '<div class="qty-control"><button type="button" id="qty-minus" aria-label="Decrease quantity">-</button><span id="qty-value">1</span><button type="button" id="qty-plus" aria-label="Increase quantity">+</button></div>' +
          '<button class="btn btn-green" id="pd-add">' + tr("btn.add", "Add to Cart") + '</button>' +
          wishBtn(p, true) +
        '</div>' +
        '<p style="margin-top:14px;font-size:13.5px;color:var(--muted)">' + tr("pd.delivery_note", "Free delivery on orders above Rs 1,500. Use code DASTAR10 for 10% off.") + '</p>' +
        '<div style="margin-top:22px"><h3 style="font-size:19px;margin-bottom:4px">' + tr("pd.reviews", "What customers say") + '</h3><div class="review-list">' + reviewsHtml + '</div></div>' +
      '</div>';

    var qtyEl = document.getElementById("qty-value");
    document.getElementById("qty-minus").addEventListener("click", function () {
      if (qty > 1) { qty--; qtyEl.textContent = qty; }
    });
    document.getElementById("qty-plus").addEventListener("click", function () {
      if (qty < 20) { qty++; qtyEl.textContent = qty; }
    });
    document.getElementById("pd-add").addEventListener("click", function () {
      Cart.add(p.slug, qty);
      showToast(qty + " x " + p.name + " added to cart");
    });

    var relEl = document.getElementById("related-grid");
    if (relEl) {
      var related = PRODUCTS.filter(function (x) { return x.category === p.category && x.slug !== p.slug; });
      if (related.length < 3) {
        PRODUCTS.forEach(function (x) {
          if (related.length < 3 && x.slug !== p.slug && related.indexOf(x) === -1) { related.push(x); }
        });
      }
      relEl.innerHTML = related.slice(0, 3).map(cardHtml).join("");
    }
  }

  /* ---------- Breakfast / Lunch menu pages ---------- */
  function initMenuPages() {
    var listEl = document.getElementById("menu-list");
    if (!listEl) { return; }
    var cat = listEl.getAttribute("data-category");
    var items = PRODUCTS.filter(function (p) { return p.category === cat; });
    listEl.innerHTML = items.map(menuItemHtml).join("");
    var countEl = document.getElementById("menu-count");
    if (countEl) { countEl.textContent = items.length + " dishes, made fresh to order"; }
  }

  /* ---------- Build your own combo ---------- */
  var COMBO_DRINKS = ["sweet-lassi", "mango-lassi", "doodh-patti", "kashmiri-chai"];
  var COMBO_DESSERTS = ["gajar-ka-halwa", "kheer", "gulab-jamun", "zarda"];

  function initCombo() {
    var root = document.getElementById("combo-builder");
    if (!root) { return; }
    var mains = PRODUCTS.filter(function (p) { return p.category === "Lunch"; });
    var drinks = COMBO_DRINKS.map(getProduct).filter(Boolean);
    var desserts = COMBO_DESSERTS.map(getProduct).filter(Boolean);
    var sel = { main: mains[0].slug, drink: drinks[0].slug, dessert: desserts[0].slug };
    var summaryEl = document.getElementById("combo-summary");
    var addBtn = document.getElementById("combo-add");

    function optionHtml(p, slot) {
      return '<button type="button" class="combo-option" data-slot="' + slot + '" data-slug="' + p.slug + '">' +
        '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
        '<span><b>' + esc(p.name) + '</b><span class="price">' + formatPrice(p.price) + '</span></span>' +
      '</button>';
    }

    function markSelected() {
      root.querySelectorAll(".combo-option").forEach(function (btn) {
        var slot = btn.getAttribute("data-slot");
        btn.classList.toggle("selected", btn.getAttribute("data-slug") === sel[slot]);
      });
    }

    function bundlePrice() {
      var original = getProduct(sel.main).price + getProduct(sel.drink).price + getProduct(sel.dessert).price;
      var price = Math.round(original * 0.9);
      return { original: original, price: price, saved: original - price };
    }

    function renderSummary() {
      if (!summaryEl) { return; }
      var main = getProduct(sel.main);
      var drink = getProduct(sel.drink);
      var dessert = getProduct(sel.dessert);
      var b = bundlePrice();
      summaryEl.innerHTML = '<h2>' + tr("combo.your_combo", "Your Combo") + '</h2>' +
        '<div class="summary-row"><span>' + esc(main.name) + '</span><span>' + formatPrice(main.price) + '</span></div>' +
        '<div class="summary-row"><span>' + esc(drink.name) + '</span><span>' + formatPrice(drink.price) + '</span></div>' +
        '<div class="summary-row"><span>' + esc(dessert.name) + '</span><span>' + formatPrice(dessert.price) + '</span></div>' +
        '<div class="summary-row"><span>' + tr("combo.original", "Original price") + '</span><span><s>' + formatPrice(b.original) + '</s></span></div>' +
        '<div class="summary-row"><span>' + tr("combo.you_save", "You save") + '</span><span>- ' + formatPrice(b.saved) + '</span></div>' +
        '<div class="summary-row total"><span>' + tr("combo.bundle_price", "Bundle price") + '</span><span>' + formatPrice(b.price) + '</span></div>';
    }

    function renderOptions() {
      var mEl = document.getElementById("combo-mains");
      var dEl = document.getElementById("combo-drinks");
      var sEl = document.getElementById("combo-desserts");
      if (mEl) { mEl.innerHTML = mains.map(function (p) { return optionHtml(p, "main"); }).join(""); }
      if (dEl) { dEl.innerHTML = drinks.map(function (p) { return optionHtml(p, "drink"); }).join(""); }
      if (sEl) { sEl.innerHTML = desserts.map(function (p) { return optionHtml(p, "dessert"); }).join(""); }
      markSelected();
      renderSummary();
    }

    root.addEventListener("click", function (e) {
      var opt = e.target.closest(".combo-option");
      if (!opt) { return; }
      sel[opt.getAttribute("data-slot")] = opt.getAttribute("data-slug");
      markSelected();
      renderSummary();
    });

    if (addBtn) {
      addBtn.addEventListener("click", function () {
        var main = getProduct(sel.main);
        var drink = getProduct(sel.drink);
        var dessert = getProduct(sel.dessert);
        var b = bundlePrice();
        var bundle = {
          slug: "bundle-" + Date.now(),
          name: "My Combo: " + main.name + " + " + drink.name + " + " + dessert.name,
          price: b.price,
          img: main.img,
          category: "Combos",
          badge: "My Combo",
          spice: main.spice,
          prep: "30 min",
          rating: 5,
          reviews: 0,
          veg: main.veg && drink.veg && dessert.veg,
          desc: "Your own combo: " + main.name + " with " + drink.name + " and " + dessert.name + ", with a 10% bundle discount.",
          ingredients: main.ingredients.concat(drink.ingredients, dessert.ingredients),
          sampleReviews: []
        };
        saveBundle(bundle);
        Cart.add(bundle.slug, 1);
        showToast("Your combo was added to the cart");
      });
    }

    renderOptions();
  }

  /* ---------- Cart page ---------- */
  function initCartPage() {
    var listEl = document.getElementById("cart-items");
    if (!listEl) { return; }
    var summaryEl = document.getElementById("cart-summary");

    function render() {
      var items = Cart.items();
      var t = Cart.totals();

      if (items.length === 0) {
        listEl.innerHTML = '<div class="empty-state"><h3>Your cart is empty</h3><p>Add some dishes from the menu and they will show up here.</p><p style="margin-top:16px"><a class="btn" href="shop.html">' + tr("btn.browse", "Browse the Menu") + '</a></p></div>';
      } else {
        listEl.innerHTML = items.map(function (it) {
          return '' +
            '<div class="cart-item">' +
              '<a href="product.html?id=' + it.product.slug + '"><img src="' + it.product.img + '" alt="' + esc(it.product.name) + '"></a>' +
              '<div>' +
                '<h3><a href="product.html?id=' + it.product.slug + '">' + esc(it.product.name) + '</a></h3>' +
                '<div class="unit-price">' + formatPrice(it.product.price) + ' each</div>' +
                '<div style="margin-top:8px;display:flex;gap:12px;align-items:center">' +
                  '<div class="qty-control"><button type="button" data-dec="' + it.product.slug + '" aria-label="Decrease quantity">-</button><span>' + it.qty + '</span><button type="button" data-inc="' + it.product.slug + '" aria-label="Increase quantity">+</button></div>' +
                  '<button class="remove-link" data-remove="' + it.product.slug + '">' + tr("btn.remove", "Remove") + '</button>' +
                '</div>' +
              '</div>' +
              '<div class="line-total">' + formatPrice(it.product.price * it.qty) + '</div>' +
            '</div>';
        }).join("");
      }

      var promoRow = "";
      if (t.discount > 0) {
        promoRow = '<div class="summary-row"><span>' + tr("sum.promo", "Promo (DASTAR10)") + '</span><span>- ' + formatPrice(t.discount) + '</span></div>';
      }
      var deliveryCell = t.subtotal === 0 ? formatPrice(0)
        : (t.delivery === 0 ? '<span class="free">FREE</span>' : formatPrice(t.delivery));
      var remaining = Math.max(0, FREE_DELIVERY_LIMIT - t.subtotal);
      var pct = t.subtotal === 0 ? 0 : Math.min(100, Math.round(t.subtotal / FREE_DELIVERY_LIMIT * 100));
      var progressHtml = "";
      if (t.subtotal > 0) {
        progressHtml = '<div class="delivery-progress">' +
          '<div class="dp-label">' + (remaining > 0
            ? 'Add <b>' + formatPrice(remaining) + '</b> more for free delivery'
            : '<b>Free delivery unlocked</b>') + '</div>' +
          '<div class="dp-track"><div class="dp-fill" style="width:' + pct + '%"></div></div>' +
        '</div>';
      }
      var note = "";
      if (t.subtotal > 0 && remaining > 0) {
        note = '<div class="free-delivery-note">Add ' + formatPrice(remaining) + ' more for free delivery.</div>';
      } else if (t.subtotal > 0) {
        note = '<div class="free-delivery-note">You have unlocked free delivery.</div>';
      }

      summaryEl.innerHTML = note + progressHtml +
        '<h2>' + tr("sum.title", "Order Summary") + '</h2>' +
        '<div class="summary-row"><span>' + tr("sum.subtotal", "Subtotal") + '</span><span>' + formatPrice(t.subtotal) + '</span></div>' +
        promoRow +
        '<div class="summary-row"><span>' + tr("sum.delivery", "Delivery") + '</span><span>' + deliveryCell + '</span></div>' +
        '<div class="summary-row total"><span>' + tr("sum.total", "Total") + '</span><span>' + formatPrice(t.total) + '</span></div>' +
        '<div class="promo-box"><input type="text" id="promo-input" placeholder="Promo code" value="' + (Cart.promoApplied() ? PROMO_CODE : "") + '"><button class="btn btn-small" id="promo-apply" type="button">' + tr("btn.apply", "Apply") + '</button></div>' +
        '<div class="promo-msg" id="promo-msg">' + (Cart.promoApplied() ? "DASTAR10 applied: 10% off." : "") + '</div>' +
        '<a class="btn btn-green btn-block" id="go-checkout" href="checkout.html"' + (items.length === 0 ? ' style="pointer-events:none;opacity:0.5"' : "") + '>' + tr("btn.checkout", "Proceed to Checkout") + '</a>';

      var promoInput = document.getElementById("promo-input");
      var promoBtn = document.getElementById("promo-apply");
      var promoMsg = document.getElementById("promo-msg");
      promoBtn.addEventListener("click", function () {
        if (Cart.applyPromo(promoInput.value)) {
          promoMsg.textContent = "DASTAR10 applied: 10% off.";
          promoMsg.className = "promo-msg ok";
          render();
        } else {
          promoMsg.textContent = "Invalid promo code. Try DASTAR10.";
          promoMsg.className = "promo-msg err";
        }
      });
    }

    listEl.addEventListener("click", function (e) {
      var inc = e.target.closest("[data-inc]");
      var dec = e.target.closest("[data-dec]");
      var rem = e.target.closest("[data-remove]");
      if (inc) {
        var cart = Cart.get();
        Cart.setQty(inc.getAttribute("data-inc"), (cart[inc.getAttribute("data-inc")] || 0) + 1);
        render();
      } else if (dec) {
        var slug = dec.getAttribute("data-dec");
        var cart2 = Cart.get();
        Cart.setQty(slug, (cart2[slug] || 1) - 1);
        render();
      } else if (rem) {
        Cart.remove(rem.getAttribute("data-remove"));
        showToast("Item removed from cart");
        render();
      }
    });

    render();
  }

  /* ---------- Checkout ---------- */
  function initCheckout() {
    var form = document.getElementById("checkout-form");
    if (!form) { return; }
    var summaryEl = document.getElementById("checkout-summary");
    var items = Cart.items();
    var t = Cart.totals();

    if (items.length === 0) {
      form.innerHTML = '<div class="empty-state"><h3>Your cart is empty</h3><p>Add dishes first, then come back to checkout.</p><p style="margin-top:16px"><a class="btn" href="shop.html">Browse the Menu</a></p></div>';
      if (summaryEl) { summaryEl.style.display = "none"; }
      return;
    }

    if (summaryEl) {
      var rows = items.map(function (it) {
        return '<div class="summary-row"><span>' + esc(it.product.name) + ' x ' + it.qty + '</span><span>' + formatPrice(it.product.price * it.qty) + '</span></div>';
      }).join("");
      var disc = t.discount > 0 ? '<div class="summary-row"><span>Promo (DASTAR10)</span><span>- ' + formatPrice(t.discount) + '</span></div>' : "";
      summaryEl.innerHTML = '<h2>Your Order</h2>' + rows +
        '<div class="summary-row"><span>Subtotal</span><span>' + formatPrice(t.subtotal) + '</span></div>' + disc +
        '<div class="summary-row"><span>Delivery</span><span>' + (t.delivery === 0 ? "FREE" : formatPrice(t.delivery)) + '</span></div>' +
        '<div class="summary-row total"><span>Total</span><span>' + formatPrice(t.total) + '</span></div>';
    }

    var addressField = document.getElementById("field-address");
    var addressInput = document.getElementById("address");
    form.querySelectorAll('input[name="fulfilment"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var isDelivery = form.querySelector('input[name="fulfilment"]:checked').value === "delivery";
        addressField.style.display = isDelivery ? "block" : "none";
        if (!isDelivery) { addressField.classList.remove("invalid"); }
      });
    });
    form.querySelectorAll('input[name="payment"]').forEach(function (r) {
      r.addEventListener("change", function () {
        var note = document.getElementById("online-note");
        if (note) {
          note.style.display = form.querySelector('input[name="payment"]:checked').value === "online" ? "block" : "none";
        }
      });
    });

    function setInvalid(id, bad) {
      var f = document.getElementById("field-" + id);
      if (f) { f.classList.toggle("invalid", bad); }
      return !bad;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name").value.trim();
      var phone = document.getElementById("phone").value.trim();
      var address = addressInput.value.trim();
      var fulfilment = form.querySelector('input[name="fulfilment"]:checked').value;
      var payment = form.querySelector('input[name="payment"]:checked').value;
      var slotDayEl = form.querySelector('input[name="slot-day"]:checked');
      var slotTimeEl = form.querySelector('input[name="slot-time"]:checked');
      var slot = {
        day: slotDayEl ? slotDayEl.value : "Today",
        time: slotTimeEl ? slotTimeEl.value : "6:00 - 9:00 PM"
      };

      var ok = true;
      ok = setInvalid("name", name.length < 3) && ok;
      var digits = phone.replace(/[^0-9]/g, "");
      ok = setInvalid("phone", !(digits.length >= 10 && digits.length <= 13)) && ok;
      if (fulfilment === "delivery") {
        ok = setInvalid("address", address.length < 8) && ok;
      }

      if (!ok) { return; }

      var orderId = "DS-" + Math.floor(1000 + Math.random() * 9000);
      var order = {
        id: orderId,
        name: name,
        phone: phone,
        address: fulfilment === "delivery" ? address : "Pickup from " + BRAND.name + " kitchen",
        fulfilment: fulfilment,
        payment: payment,
        slot: slot,
        status: "Received",
        items: items.map(function (it) { return { slug: it.product.slug, name: it.product.name, price: it.product.price, qty: it.qty }; }),
        totals: t,
        placedAt: new Date().toISOString()
      };
      var orders = [];
      try { orders = JSON.parse(localStorage.getItem("pakwaan-orders") || "[]"); } catch (err) { orders = []; }
      orders.push(order);
      localStorage.setItem("pakwaan-orders", JSON.stringify(orders));
      Cart.clear();

      var confirmEl = document.getElementById("order-confirmation");
      var wrap = document.getElementById("checkout-wrap");
      if (confirmEl && wrap) {
        document.getElementById("confirm-order-id").textContent = orderId;
        document.getElementById("confirm-name").textContent = name;
        document.getElementById("confirm-fulfilment").textContent = fulfilment === "delivery" ? "Home delivery" : "Pickup";
        document.getElementById("confirm-payment").textContent = payment === "cod" ? "Cash on Delivery" : "Online Payment";
        var confirmSlot = document.getElementById("confirm-slot");
        if (confirmSlot) { confirmSlot.textContent = slot.day + ", " + slot.time; }
        document.getElementById("confirm-total").textContent = formatPrice(t.total);
        document.getElementById("confirm-eta").textContent = fulfilment === "delivery" ? "Your food will arrive in about 45 minutes." : "Your order will be ready for pickup in about 30 minutes.";
        var trackLink = document.getElementById("confirm-track-link");
        if (trackLink) { trackLink.href = "track.html?id=" + orderId; }
        wrap.style.display = "none";
        confirmEl.style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  /* ---------- Order tracking ---------- */
  function orderStatus(order) {
    var placed = new Date(order.placedAt).getTime();
    var mins = (Date.now() - placed) / 60000;
    if (mins < 15) { return "Received"; }
    if (mins < 30) { return "Preparing"; }
    if (mins < 60) { return "On the way"; }
    return "Delivered";
  }

  function getOrder(id) {
    try {
      var orders = JSON.parse(localStorage.getItem("pakwaan-orders") || "[]");
      for (var i = 0; i < orders.length; i++) {
        if (orders[i].id === id) { return orders[i]; }
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  function initTrack() {
    var form = document.getElementById("track-form");
    if (!form) { return; }
    var resultEl = document.getElementById("track-result");

    function render(order) {
      var status = orderStatus(order);
      order.status = status;
      var steps = [
        { name: "Received", text: "Your order is confirmed and the kitchen has it." },
        { name: "Preparing", text: "Our chefs are cooking your food fresh." },
        { name: "On the way", text: "Your rider has picked up the order." },
        { name: "Delivered", text: "Enjoy your meal. Thank you for ordering." }
      ];
      var currentIdx = steps.findIndex(function (s) { return s.name === status; });
      var stepsHtml = steps.map(function (s, i) {
        var cls = i < currentIdx ? "track-step done" : (i === currentIdx ? "track-step current" : "track-step");
        var mark = i <= currentIdx ? "✓" : (i + 1);
        return '<div class="' + cls + '"><div class="track-dot">' + mark + '</div><div><h3>' + s.name + '</h3><p>' + s.text + '</p></div></div>';
      }).join("");
      var itemsHtml = order.items.map(function (it) {
        return '<div class="summary-row"><span>' + esc(it.name) + ' x ' + it.qty + '</span><span>' + formatPrice(it.price * it.qty) + '</span></div>';
      }).join("");
      resultEl.innerHTML = '' +
        '<div class="summary-card" style="position:static;max-width:640px;margin:0 auto 24px">' +
          '<h2>Order ' + esc(order.id) + '</h2>' +
          '<div class="summary-row"><span>Customer</span><span>' + esc(order.name) + '</span></div>' +
          '<div class="summary-row"><span>Status</span><span><b>' + status + '</b></span></div>' +
          '<div class="summary-row"><span>' + (order.fulfilment === "delivery" ? "Delivery to" : "Pickup") + '</span><span>' + esc(order.address) + '</span></div>' +
          (order.slot ? '<div class="summary-row"><span>Delivery slot</span><span>' + esc(order.slot.day) + ", " + esc(order.slot.time) + '</span></div>' : "") +
          itemsHtml +
          '<div class="summary-row total"><span>Total</span><span>' + formatPrice(order.totals.total) + '</span></div>' +
        '</div>' +
        '<div class="track-steps">' + stepsHtml + '</div>';
      resultEl.style.display = "block";
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = document.getElementById("track-id").value.trim().toUpperCase();
      var order = getOrder(id);
      if (!order) {
        resultEl.innerHTML = '<div class="empty-state"><h3>Order not found</h3><p>Check the order ID from your confirmation, for example DS-4821. Orders are saved in this browser only.</p></div>';
        resultEl.style.display = "block";
        return;
      }
      render(order);
    });

    var params = new URLSearchParams(window.location.search);
    var preId = params.get("id");
    if (preId) {
      document.getElementById("track-id").value = preId;
      var order = getOrder(preId.toUpperCase());
      if (order) { render(order); }
    }
  }

  /* ---------- Wishlist page ---------- */
  function initWishlistPage() {
    var grid = document.getElementById("wishlist-grid");
    if (!grid) { return; }
    function render() {
      var slugs = Wishlist.get();
      if (slugs.length === 0) {
        grid.innerHTML = '<div class="empty-state"><h3>Your wishlist is empty</h3><p>Tap the heart on any dish to save it here for later.</p><p style="margin-top:16px"><a class="btn" href="shop.html">Browse the Menu</a></p></div>';
        return;
      }
      grid.innerHTML = slugs.map(function (s) { return cardHtml(getProduct(s)); }).join("");
    }
    grid.addEventListener("click", function (e) {
      var wish = e.target.closest("[data-wish]");
      if (wish) {
        Wishlist.remove(wish.getAttribute("data-wish"));
        render();
      }
    });
    render();
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    var list = document.querySelector(".faq-list");
    if (!list) { return; }
    list.addEventListener("click", function (e) {
      var q = e.target.closest(".faq-q");
      if (!q) { return; }
      q.parentElement.classList.toggle("open");
    });
  }

  /* ---------- Contact ---------- */
  function initContact() {
    var form = document.getElementById("contact-form");
    if (!form) { return; }
    function setInvalid(id, bad) {
      var f = document.getElementById("field-" + id);
      if (f) { f.classList.toggle("invalid", bad); }
      return !bad;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("c-name").value.trim();
      var email = document.getElementById("c-email").value.trim();
      var msg = document.getElementById("c-message").value.trim();
      var ok = true;
      ok = setInvalid("c-name", name.length < 3) && ok;
      ok = setInvalid("c-email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) && ok;
      ok = setInvalid("c-message", msg.length < 10) && ok;
      if (!ok) { return; }
      var box = document.getElementById("contact-success");
      if (box) { box.classList.add("show"); }
      form.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Newsletter (footer, every page) ---------- */
  function initNewsletter() {
    var form = document.getElementById("newsletter-form");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("newsletter-email");
      var msg = document.getElementById("newsletter-msg");
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = "Please enter a valid email address.";
        msg.className = "news-msg err";
        return;
      }
      var list = [];
      try { list = JSON.parse(localStorage.getItem("pakwaan-newsletter") || "[]"); } catch (err) { list = []; }
      if (list.indexOf(email) === -1) { list.push(email); }
      localStorage.setItem("pakwaan-newsletter", JSON.stringify(list));
      msg.textContent = "Thank you. You are subscribed to the " + BRAND.name + " newsletter.";
      msg.className = "news-msg ok";
      input.value = "";
    });
  }
})();
