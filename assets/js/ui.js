/* Pakwaan UI: dark mode toggle, Urdu/English toggle and Surprise Me.
   Loaded BEFORE main.js so main.js can use t() when it renders pages.
   Choices persist in localStorage. */
(function () {
  "use strict";

  var I18N = {
    en: {
      "nav.home": "Home", "nav.shop": "Shop", "nav.breakfast": "Breakfast",
      "nav.lunch": "Lunch", "nav.combo": "Build a Combo", "nav.track": "Track Order",
      "nav.wishlist": "Wishlist", "nav.about": "About", "nav.faq": "FAQ",
      "nav.contact": "Contact", "nav.cart": "Cart",
      "hero.order": "Order Now", "hero.explore": "Explore Breakfast",
      "btn.surprise": "Surprise Me: Aaj kya khaun?",
      "head.chefs": "Chef's Picks", "head.categories": "Categories",
      "head.bestsellers": "Bestsellers", "head.recent": "Recently Viewed",
      "head.how": "How It Works", "head.reviews": "What Our Customers Say",
      "head.related": "Related Dishes", "head.shop": "Shop All Dishes",
      "head.breakfast": "Breakfast Menu", "head.lunch": "Lunch Menu",
      "head.story": "Our Story", "head.cart": "Your Cart",
      "head.checkout": "Checkout", "head.track": "Track Your Order",
      "head.wishlist": "My Wishlist", "head.faq": "Frequently Asked Questions",
      "head.contact": "Contact Us", "head.combo": "Build Your Own Combo",
      "btn.add": "Add to Cart", "btn.checkout": "Proceed to Checkout",
      "btn.subscribe": "Subscribe", "btn.place": "Place Order",
      "btn.track": "Track Order", "btn.apply": "Apply",
      "btn.browse": "Browse the Menu", "btn.save_wish": "Save to Wishlist",
      "btn.saved_wish": "Saved to Wishlist", "btn.remove": "Remove",
      "sum.title": "Order Summary", "sum.subtotal": "Subtotal",
      "sum.delivery": "Delivery", "sum.total": "Total",
      "sum.promo": "Promo (DASTAR10)",
      "pd.nutrition": "Nutrition (approximate)", "pd.prep": "Prep time",
      "pd.spice": "Spice level", "pd.category": "Category",
      "pd.ingredients": "Ingredients", "pd.reviews": "What customers say",
      "pd.calories": "Calories", "pd.protein": "Protein",
      "pd.per_serving": "Approximate values per serving.",
      "pd.delivery_note": "Free delivery on orders above Rs 1,500. Use code DASTAR10 for 10% off.",
      "combo.pick_main": "Pick your main", "combo.pick_drink": "Pick your drink",
      "combo.pick_dessert": "Pick your dessert", "combo.your_combo": "Your Combo",
      "combo.bundle_price": "Bundle price", "combo.you_save": "You save",
      "combo.add": "Add My Combo to Cart", "combo.original": "Original price",
      "combo.note": "Pick one dish from each column. The 10% bundle discount is applied automatically."
    },
    ur: {
      "nav.home": "ہوم", "nav.shop": "دکان", "nav.breakfast": "ناشتہ",
      "nav.lunch": "دوپہر کا کھانا", "nav.combo": "کمبو بنائیں", "nav.track": "آرڈر دیکھیں",
      "nav.wishlist": "پسندیدہ", "nav.about": "ہمارے بارے میں", "nav.faq": "سوالات",
      "nav.contact": "رابطہ", "nav.cart": "ٹوکری",
      "hero.order": "ابھی آرڈر کریں", "hero.explore": "ناشتہ دیکھیں",
      "btn.surprise": "سرپرائز: آج کیا کھاؤں؟",
      "head.chefs": "شیف کی پسند", "head.categories": "اقسام",
      "head.bestsellers": "مقبول ترین", "head.recent": "حال ہی میں دیکھی گئی",
      "head.how": "طریقہ کار", "head.reviews": "گاہکوں کی رائے",
      "head.related": "ملتے جلتے کھانے", "head.shop": "تمام کھانے",
      "head.breakfast": "ناشتے کا مینیو", "head.lunch": "دوپہر کے کھانے کا مینیو",
      "head.story": "ہماری کہانی", "head.cart": "آپ کی ٹوکری",
      "head.checkout": "چیک آؤٹ", "head.track": "اپنا آرڈر دیکھیں",
      "head.wishlist": "میری پسندیدہ فہرست", "head.faq": "عام سوالات",
      "head.contact": "ہم سے رابطہ کریں", "head.combo": "اپنا کمبو بنائیں",
      "btn.add": "ٹوکری میں ڈالیں", "btn.checkout": "چیک آؤٹ کریں",
      "btn.subscribe": "سبسکرائب کریں", "btn.place": "آرڈر کریں",
      "btn.track": "آرڈر دیکھیں", "btn.apply": "لگائیں",
      "btn.browse": "مینیو دیکھیں", "btn.save_wish": "پسندیدہ میں محفوظ کریں",
      "btn.saved_wish": "پسندیدہ میں محفوظ ہے", "btn.remove": "ہٹائیں",
      "sum.title": "آرڈر کا خلاصہ", "sum.subtotal": "مجموعی رقم",
      "sum.delivery": "ڈیلیوری", "sum.total": "کل رقم",
      "sum.promo": "پرومو (DASTAR10)",
      "pd.nutrition": "غذائیت (تقریبی)", "pd.prep": "تیاری کا وقت",
      "pd.spice": "مرچ مصالحہ", "pd.category": "قسم",
      "pd.ingredients": "اجزاء", "pd.reviews": "گاہکوں کی رائے",
      "pd.calories": "کیلوریز", "pd.protein": "پروٹین",
      "pd.per_serving": "فی سرونگ تقریبی اقدار۔",
      "pd.delivery_note": "Rs 1,500 سے زائد کے آرڈر پر مفت ڈیلیوری۔ 10% رعایت کے لیے DASTAR10 استعمال کریں۔",
      "combo.pick_main": "اپنا مرکزی کھانا چنیں", "combo.pick_drink": "اپنا مشروب چنیں",
      "combo.pick_dessert": "اپنی میٹھی چیز چنیں", "combo.your_combo": "آپ کا کمبو",
      "combo.bundle_price": "کمبو کی قیمت", "combo.you_save": "آپ کی بچت",
      "combo.add": "میرا کمبو ٹوکری میں ڈالیں", "combo.original": "اصل قیمت",
      "combo.note": "ہر کالم سے ایک ڈش چنیں۔ 10% کمبو رعایت خود بخود لگ جاتی ہے۔"
    }
  };

  function getLang() {
    try {
      var l = localStorage.getItem("pakwaan-lang");
      return l === "ur" ? "ur" : "en";
    } catch (e) {
      return "en";
    }
  }

  function t(key) {
    var lang = getLang();
    if (I18N[lang] && I18N[lang][key]) { return I18N[lang][key]; }
    if (I18N.en[key]) { return I18N.en[key]; }
    return key;
  }
  window.t = t;

  function applyLang() {
    var lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (!v || v === el.getAttribute("data-i18n")) { return; }
      for (var i = 0; i < el.childNodes.length; i++) {
        var n = el.childNodes[i];
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          var lead = n.nodeValue.match(/^\s*/)[0];
          var trail = n.nodeValue.match(/\s*$/)[0];
          n.nodeValue = lead + v + trail;
          return;
        }
      }
      if (!el.querySelector("*")) { el.textContent = v; }
    });
    var lt = document.getElementById("lang-toggle");
    if (lt) { lt.textContent = lang === "ur" ? "EN" : "اردو"; }
  }

  /* ---------- Dark mode ---------- */
  function isDark() {
    try { return localStorage.getItem("pakwaan-theme") === "dark"; } catch (e) { return false; }
  }

  function applyTheme() {
    var dark = isDark();
    document.documentElement.classList.toggle("dark", dark);
    var btn = document.getElementById("theme-toggle");
    if (btn) { btn.textContent = dark ? "☀ Light" : "☾ Dark"; }
  }

  function toggleTheme() {
    try {
      localStorage.setItem("pakwaan-theme", isDark() ? "light" : "dark");
    } catch (e) { /* storage unavailable */ }
    applyTheme();
  }

  /* ---------- Surprise Me: Aaj kya khaun? ---------- */
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initSurprise() {
    var btn = document.getElementById("surprise-btn");
    if (!btn || typeof PRODUCTS === "undefined") { return; }
    btn.addEventListener("click", function () {
      if (btn.disabled) { return; }
      var pick = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
      if (reducedMotion) {
        window.location.href = "product.html?id=" + pick.slug;
        return;
      }
      btn.disabled = true;
      btn.classList.add("surprise-shake");
      var steps = 0;
      var iv = setInterval(function () {
        var r = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
        btn.textContent = r.name;
        steps++;
        if (steps >= 12) {
          clearInterval(iv);
          btn.classList.remove("surprise-shake");
          btn.textContent = pick.name;
          setTimeout(function () {
            window.location.href = "product.html?id=" + pick.slug;
          }, 350);
        }
      }, 90);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    applyLang();
    initSurprise();
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) { themeBtn.addEventListener("click", toggleTheme); }
    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        try {
          localStorage.setItem("pakwaan-lang", getLang() === "ur" ? "en" : "ur");
        } catch (e) { /* storage unavailable */ }
        applyLang();
        window.location.reload();
      });
    }
  });
})();
