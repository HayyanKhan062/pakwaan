# Pakwaan: Build Notes

Static e-commerce food portal for the CSC417 E-Commerce final project (50 marks, due 6 Dec 2026).
No build step, no backend. All state (cart, wishlist, orders, recently viewed, newsletter)
lives in the browser's localStorage. Deploy the `dastarkhwan/` folder as-is to Vercel.

## Brand

- Name: **Pakwaan**
- Tagline: Har pakwaan, ghar jaisa
- Secondary line (Urdu): گھر کا کھانا، اب آن لائن
- Brand is centralized in `assets/js/config.js` (the `BRAND` constant). The header,
  footer, titles and dynamic text read from it, so a future rename is one edit
  there plus the static `<title>` tags.
- Folder name `dastarkhwan/` predates the rename to Pakwaan and was kept as-is.

## Pages (all return HTTP 200 from a local server)

| Page | Path | What it does |
|---|---|---|
| Home | `index.html` | Hero, today's deal countdown to midnight, today's special, chef's picks, 5 category tiles, bestsellers, recently viewed, how it works, testimonials |
| Shop | `shop.html` | All 28 dishes, live search, category filters, veg/non-veg filter, spice filter, sort by price and rating |
| Product detail | `product.html?id=<slug>` | Big image, description, ingredients, spice level, prep time, rating and review count, 2 sample customer reviews, quantity selector, add to cart, wishlist heart, related products |
| Breakfast Menu | `breakfast.html` | Full breakfast menu with prices (8 dishes) |
| Lunch Menu | `lunch.html` | Full lunch menu with prices (10 dishes) |
| Cart | `cart.html` | Quantity +/- and remove, subtotal, delivery fee (free above Rs 1500, else Rs 150), promo code DASTAR10 for 10% off, free-delivery progress bar, totals |
| Checkout | `checkout.html` | Order form (name, phone, address, delivery/pickup, COD or online), validation, order confirmation with generated order ID like DS-4821, order saved in localStorage |
| Track Order | `track.html` | Enter an order ID, see the status timeline: Received, Preparing, On the way, Delivered |
| Wishlist | `wishlist.html` | Saved dishes (heart icon on cards and detail pages, localStorage) |
| Contact | `contact.html` | Contact form with validation and success message, address, phone, hours, map placeholder |
| About | `about.html` | The story of Pakwaan and why it is different |
| FAQ | `faq.html` | 8 questions and answers, tap to open |

## Products (28, prices in PKR)

Breakfast (8): Halwa Puri 350, Aloo Paratha 250, Anda Bhurji 220, Siri Paye 550,
Chana Chaat 200, Doodh Patti 150, Keema Paratha 320, Kashmiri Chai 180.

Lunch (10): Chicken Biryani 450, Beef Nihari 750, Chicken Karahi 850, Daal Chawal 300,
Chapli Kabab 550, Seekh Kabab 600, Beef Biryani 550, Chicken Malai Boti 700,
Palak Paneer 400, Mix Sabzi 350.

Drinks and Desserts (6): Sweet Lassi 180, Gajar Ka Halwa 250, Mango Lassi 220,
Kheer 200, Gulab Jamun 250, Zarda 230.

Snacks (2): Samosa Chaat 250, Dahi Bhalla 280.

Combos (2): Family Deal (Biryani + Kabab + Drinks) 1499, Breakfast Combo for Two 799.

17 dishes are vegetarian, 11 are non-veg. Every product has a description,
ingredients list, spice level, prep time, rating, review count and 2 sample reviews.

## Files

- `assets/css/style.css`: one shared stylesheet (cream #FFF7E6, deep brown #3E2723,
  saffron #F59E0B, leaf green #2E7D32; Playfair Display headings, Poppins body,
  Noto Nastaliq Urdu for the Urdu line; responsive down to phone width).
- `assets/js/config.js`: BRAND constant.
- `assets/js/products.js`: the 28-product catalogue and helpers.
- `assets/js/cart.js`: cart in localStorage, promo code, totals.
- `assets/js/wishlist.js`: wishlist and recently viewed in localStorage.
- `assets/js/main.js`: all page logic.
- `assets/img/`: 30 local JPEGs (28 dishes plus hero and a generic fallback),
  all real Creative Commons food photos found through the Openverse API.
  Sources and licences are recorded in `assets/img/manifest.json`.
  Combo photos reuse a matching dish photo (family deal uses the biryani photo,
  breakfast combo uses the halwa puri photo).

## Verification done

- `node --check` passes on all 5 JS files.
- Served with `python3 -m http.server` and curled: all 12 pages, the CSS and all
  5 JS files, and all 30 images return HTTP 200.
- Cart math tested in Node with a localStorage stub: subtotal, free delivery
  above Rs 1500, Rs 150 below it, DASTAR10 10% off, quantity changes and remove
  all compute correctly (for example 2 biryani + 1 nihari = Rs 1650 with free
  delivery; with DASTAR10 the total is Rs 1485).
- Checked the site pages, CSS and JS: no em-dash character, no emojis, no remaining
  mention of the old brand name in the site itself, no remote image URLs (the only
  external request is Google Fonts). Star ratings use text stars and the wishlist
  uses a text heart, as the brief requires those two icons. (This notes file
  mentions the old name once, in the Brand section above, for the record.)

## Known limits (by design, static site)

- No backend: orders, cart, wishlist and newsletter signups live only in the
  visitor's own browser, so an order placed on one device cannot be tracked
  from another device.
- Order status on the tracking page is derived from time since the order was
  placed (Received, then Preparing, then On the way, then Delivered).
- Phone number, email and street address are demo values in `assets/js/config.js`.
- Food photos are Creative Commons photos of the same dishes, not photos of
  this kitchen's actual food.
- The checkout does not process real payments. Online payment shows a note
  that payment details will be sent on WhatsApp.
