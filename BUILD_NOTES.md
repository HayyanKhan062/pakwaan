# Pakwaan: Build Notes

Static e-commerce food portal for the CSC417 E-Commerce final project (50 marks, due 6 Dec 2026).
No build step, no backend. All state (cart, wishlist, orders, recently viewed, newsletter)
lives in the browser's localStorage. The site is deployed from this folder to GitHub Pages:
https://hayyankhan062.github.io/pakwaan/ (repo https://github.com/HayyanKhan062/pakwaan).

## Brand

- Name: **Pakwaan**
- Tagline: Har pakwaan, ghar jaisa
- Secondary line (Urdu): گھر کا کھانا، اب آن لائن
- Brand is centralized in `assets/js/config.js` (the `BRAND` constant). The header,
  footer, titles and dynamic text read from it, so a future rename is one edit
  there plus the static `<title>` tags.
- Folder name `pakwaan/` (renamed from `dastarkhwan/` on 4 Dec 2026, same day as the brand rename).

## Pages (all return HTTP 200 from a local server)

| Page | Path | What it does |
|---|---|---|
| Home | `index.html` | Hero, today's deal countdown to midnight, today's special, chef's picks, 5 category tiles, bestsellers, recently viewed, how it works, testimonials |
| Shop | `shop.html` | All 28 dishes, live search, category filters, veg/non-veg filter, spice filter, sort by price and rating |
| Product detail | `product.html?id=<slug>` | Big image, description, ingredients, spice level, prep time, rating and review count, 2 sample customer reviews, approximate nutrition (calories and protein per serving), quantity selector, add to cart, wishlist heart, related products |
| Breakfast Menu | `breakfast.html` | Full breakfast menu with prices (8 dishes) |
| Lunch Menu | `lunch.html` | Full lunch menu with prices (10 dishes) |
| Build a Combo | `combo.html` | Pick 1 main, 1 drink, 1 dessert from the real menu; live bundle price with 10% off; adds to cart as one item |
| Cart | `cart.html` | Quantity +/- and remove, subtotal, delivery fee (free above Rs 1500, else Rs 150), promo code DASTAR10 for 10% off, free-delivery progress bar, totals |
| Checkout | `checkout.html` | Order form (name, phone, address, delivery/pickup, COD or online), delivery slot picker (today/tomorrow, 12-2, 2-4, 6-9), validation, order confirmation with generated order ID like DS-4821 and the chosen slot, order saved in localStorage |
| Track Order | `track.html` | Enter an order ID, see the status timeline: Received, Preparing, On the way, Delivered, plus the delivery slot when one was chosen |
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
- `assets/js/products.js`: the 28-product catalogue and helpers, including
  approximate nutrition (calories and protein per serving) and bundle support
  (`saveBundle()` / `getBundle()`, stored under `pakwaan-bundles`).
- `assets/js/cart.js`: cart in localStorage, promo code, totals.
- `assets/js/wishlist.js`: wishlist and recently viewed in localStorage.
- `assets/js/ui.js`: dark mode toggle, Urdu/English toggle with a full
  English/Urdu dictionary, Surprise Me shuffle, all persisted in localStorage.
- `assets/js/animations.js`: scroll reveals, animated counters, fly-to-cart,
  badge pop, button ripple, toasts, tracking fill line, checkout success
  animation, header shrink, back-to-top button, carousel arrows.
- `assets/js/main.js`: all page logic, including the combo builder
  (`initCombo()`), delivery slot handling and nutrition rendering.
- `assets/vendor/animate.min.css`: animate.css v4.1.1 vendored, MIT licence
  header intact, self-hosted (no CDN anywhere on the site).
- `assets/css/animations.css`: custom keyframes and motion rules.
- `assets/css/design.css`: desi pattern, section flourishes, carousel, combo
  builder, nutrition box, dark mode palette, footer extras, small-screen fixes.
- `assets/img/favicon.svg`: saffron square with a brown "P".
- `assets/img/`: 30 local JPEGs (28 dishes plus hero and a generic fallback),
  all real Creative Commons food photos found through the Openverse API.
  Sources and licences are recorded in `assets/img/manifest.json`.
  Combo photos reuse a matching dish photo (family deal uses the biryani photo,
  breakfast combo uses the halwa puri photo).

## Animation system (added 4 Dec 2026)

Source repos (top GitHub animation libraries, researched 4 Dec 2026):
animate-css/animate.css, 83,101 stars, cross-browser CSS animation library;
michalsnik/aos, 28,046 stars, animate-on-scroll library. No top-tier
food-template repo exists, so the system follows animate.css plus the AOS
scroll-reveal pattern, all self-hosted, no CDN.

- Page load: body fade-in on every page.
- Hero: staggered entrance (eyebrow fadeInDown, headline fadeInUp, Urdu line
  fadeIn, lead, buttons, stats, hero image zoomIn, hero tag).
- Scroll reveals (AOS-style, IntersectionObserver): sections, product cards
  with stagger, menu items, feature cards, testimonials, FAQ, info cards.
- Hover: product cards lift with shadow plus image zoom, buttons lift, nav
  links underline slide.
- Add to cart: the dish image flies to the cart icon, the cart badge pops
  (bounce) and a toast slides in.
- Wishlist heart: heartBeat pop on click.
- Animated counters: home stats (28 dishes, 4.8 rating, 45 min) count up
  when visible.
- Deal banner: countdown timer pulses, banner has a subtle shimmer.
- Buttons: press scale plus ripple on click.
- Toast notifications: slide-in for cart, wishlist, newsletter and checkout.
- Home marquee strip: scrolling strip of dish names and offers (pure CSS).
- Order tracking: animated progress with a pulsing current step and a
  filling connector line.
- Sticky header: shrinks and gains shadow on scroll.
- Checkout success: animated check (zoomIn) with the order ID popping in.
- FAQ accordion: smooth open and close.
- Images: fade in on load.
- Back-to-top button that fades in after scrolling.
- `prefers-reduced-motion` is respected: animations are disabled or
  minimised for users who set it.

## Design polish (added 4 Dec 2026)

Same colours and fonts, nothing rebranded: a subtle desi paisley/jaali SVG
pattern in the hero background and as section dividers; section headings
with an Urdu word accent and a saffron flourish underline; richer cards
(softer layered shadows, larger radii, gradient primary buttons); chef's
picks turned into a horizontal scrolling carousel with arrows; footer extras
with delivery areas, opening hours and payment badges as text (Cash on
Delivery, JazzCash, Easypaisa). Two small pre-existing glitches were fixed
along the way: the search box "Search" label overlapping its placeholder
text, and the footer grid overflowing by 29px at phone width (newsletter
form min-content; fixed with min-width: 0).

## Unique features (added 4 Dec 2026, all working, no fake data)

- **Build your own combo** (`combo.html`): pick 1 main (10 lunch dishes),
  1 drink (4) and 1 dessert (4) from the real catalogue. Bundle price is
  live at 10 percent off the sum (for example Beef Nihari 750 + Sweet Lassi
  180 + Gajar Ka Halwa 250 = Rs 1,180, bundle Rs 1,062, save Rs 118) and the
  bundle is added to the cart as one item, so it flows through checkout and
  tracking unchanged.
- **Surprise Me (Aaj kya khaun?)** on the home page: shuffles through random
  dish names, then opens the chosen dish's detail page.
- **Dark mode** toggle in the header, persisted in localStorage
  (`pakwaan-theme`), with the full palette adapted, not just inverted.
- **Urdu/English toggle** in the header, persisted in localStorage
  (`pakwaan-lang`); switches navigation, buttons and section headings
  between English and Urdu script from a dictionary in `ui.js`.
- **Delivery slot picker** at checkout: today or tomorrow plus 12:00-2:00 PM,
  2:00-4:00 PM or 6:00-9:00 PM, stored on the order and shown on the
  confirmation and on the Track Order page.
- **Nutrition info** on every product page: approximate calories and protein
  per serving, labelled as approximate.

## Verification done (4 Dec 2026, animation/design/features pass)

- `node --check` passes on all 7 JS files.
- Served with `python3 -m http.server 8123` and curled: all 13 pages, the
  vendor CSS, the new CSS/JS files and the favicon return HTTP 200.
- Playwright feature check (`shot-tool/feature-check.js`): all 13 pages load
  with zero console or page errors; dark mode applies and persists; Urdu
  toggle translates the nav and persists; Surprise Me navigates to a product
  page; nutrition box shows (Chicken Biryani 560 cal); add to cart shows
  the badge and toast; combo price math verified (Rs 1,180 original, Rs 1,062
  bundle, Rs 118 saved) and the bundle appears in the cart; checkout slot
  picker stores the slot and the Track Order page shows it; no horizontal
  overflow at 390px width on index, shop, combo and checkout (0px).
- Screenshots: all 13 pages re-shot with `shot-tool/shots.js` (settle wait
  raised to 2600ms so entrance animations finish) and visually inspected
  (home, shop, product, combo); every PNG has a real size.
- Report rebuilt: `CSC417_ECom_Final_Project_Pakwaan_SP25-BCS-062.pdf`,
  18 pages, Letter, 3,979,888 bytes, with the combo page as Figure 6 and all
  figures renumbered to 13.
- Deployed: commit 9fe66f8 pushed to
  https://github.com/HayyanKhan062/pakwaan.git; live site
  https://hayyankhan062.github.io/pakwaan/ returns HTTP 200 and the vendored
  animate.min.css, combo.html, ui.js, animations.js and design.css all serve
  HTTP 200 from GitHub Pages.
- Earlier verification (original build):
- `node --check` passes on all 5 JS files.
- Served with `python3 -m http.server` and curled: all 12 pages, the CSS and all
  5 JS files, and all 30 images return HTTP 200.
- Cart math tested in Node with a localStorage stub: subtotal, free delivery
  above Rs 1500, Rs 150 below it, DASTAR10 10% off, quantity changes and remove
  all compute correctly (for example 2 biryani + 1 nihari = Rs 1650 with free
  delivery; with DASTAR10 the total is Rs 1485).
- Checked the site pages, CSS and JS: no em-dash character, no emojis, no remaining
  mention of the old brand name in the site itself, no remote image URLs (fonts
  are self-hosted). Star ratings use text stars and the wishlist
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
