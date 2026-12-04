/* Pakwaan cart: stored in localStorage as { slug: quantity } */
var CART_KEY = "pakwaan-cart";
var PROMO_KEY = "pakwaan-promo";

var Cart = {
  get: function () {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var data = raw ? JSON.parse(raw) : {};
      var clean = {};
      Object.keys(data).forEach(function (slug) {
        var q = parseInt(data[slug], 10);
        if (getProduct(slug) && q > 0) { clean[slug] = Math.min(q, 20); }
      });
      return clean;
    } catch (e) {
      return {};
    }
  },

  save: function (cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    Cart.updateBadge();
  },

  add: function (slug, qty) {
    var cart = Cart.get();
    qty = qty || 1;
    cart[slug] = Math.min((cart[slug] || 0) + qty, 20);
    Cart.save(cart);
  },

  setQty: function (slug, qty) {
    var cart = Cart.get();
    qty = parseInt(qty, 10);
    if (!qty || qty <= 0) { delete cart[slug]; }
    else { cart[slug] = Math.min(qty, 20); }
    Cart.save(cart);
  },

  remove: function (slug) {
    var cart = Cart.get();
    delete cart[slug];
    Cart.save(cart);
  },

  clear: function () {
    localStorage.removeItem(CART_KEY);
    localStorage.removeItem(PROMO_KEY);
    Cart.updateBadge();
  },

  count: function () {
    var cart = Cart.get();
    var n = 0;
    Object.keys(cart).forEach(function (slug) { n += cart[slug]; });
    return n;
  },

  items: function () {
    var cart = Cart.get();
    return Object.keys(cart).map(function (slug) {
      return { product: getProduct(slug), qty: cart[slug] };
    });
  },

  subtotal: function () {
    return Cart.items().reduce(function (sum, it) {
      return sum + it.product.price * it.qty;
    }, 0);
  },

  promoApplied: function () {
    return localStorage.getItem(PROMO_KEY) === PROMO_CODE;
  },

  applyPromo: function (code) {
    code = (code || "").trim().toUpperCase();
    if (code === PROMO_CODE) {
      localStorage.setItem(PROMO_KEY, PROMO_CODE);
      return true;
    }
    return false;
  },

  removePromo: function () {
    localStorage.removeItem(PROMO_KEY);
  },

  totals: function () {
    var subtotal = Cart.subtotal();
    var discount = Cart.promoApplied() ? Math.round(subtotal * PROMO_DISCOUNT) : 0;
    var delivery = 0;
    if (subtotal > 0) {
      delivery = subtotal >= FREE_DELIVERY_LIMIT ? 0 : DELIVERY_FEE;
    }
    var total = subtotal - discount + delivery;
    return { subtotal: subtotal, discount: discount, delivery: delivery, total: total };
  },

  updateBadge: function () {
    var badges = document.querySelectorAll("[data-cart-count]");
    var n = Cart.count();
    badges.forEach(function (b) {
      b.textContent = n;
      b.style.display = n > 0 ? "inline-block" : "none";
    });
  }
};

document.addEventListener("DOMContentLoaded", function () {
  Cart.updateBadge();
});
