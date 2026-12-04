/* Pakwaan wishlist and recently viewed, both in localStorage. */
var WISHLIST_KEY = "pakwaan-wishlist";
var RECENT_KEY = "pakwaan-recent";

var Wishlist = {
  get: function () {
    try {
      var raw = localStorage.getItem(WISHLIST_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return list.filter(function (slug) { return !!getProduct(slug); });
    } catch (e) {
      return [];
    }
  },

  has: function (slug) {
    return Wishlist.get().indexOf(slug) !== -1;
  },

  toggle: function (slug) {
    var list = Wishlist.get();
    var i = list.indexOf(slug);
    if (i === -1) { list.push(slug); } else { list.splice(i, 1); }
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    Wishlist.updateBadge();
    return i === -1;
  },

  remove: function (slug) {
    var list = Wishlist.get().filter(function (s) { return s !== slug; });
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    Wishlist.updateBadge();
  },

  updateBadge: function () {
    var badges = document.querySelectorAll("[data-wishlist-count]");
    var n = Wishlist.get().length;
    badges.forEach(function (b) {
      b.textContent = n;
      b.style.display = n > 0 ? "inline-block" : "none";
    });
  }
};

var Recent = {
  get: function () {
    try {
      var raw = localStorage.getItem(RECENT_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return list.filter(function (slug) { return !!getProduct(slug); });
    } catch (e) {
      return [];
    }
  },

  add: function (slug) {
    var list = Recent.get().filter(function (s) { return s !== slug; });
    list.unshift(slug);
    list = list.slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list));
  }
};

document.addEventListener("DOMContentLoaded", function () {
  Wishlist.updateBadge();
});
