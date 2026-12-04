/* Pakwaan product catalogue: 28 dishes.
   Prices in PKR. Images are local files in assets/img/ (Creative Commons
   photos found through Openverse; combo photos reuse a matching dish photo).
   veg: true means vegetarian. Each product carries 2 short sample reviews.
   cal / protein are APPROXIMATE values per serving, shown on product pages. */
const PRODUCTS = [
  {
    slug: "halwa-puri",
    name: "Halwa Puri",
    price: 350,
    category: "Breakfast",
    badge: "Bestseller",
    spice: "Mild",
    prep: "20 min",
    rating: 4.8,
    reviews: 214,
    cal: 620,
    protein: 10,
    veg: true,
    img: "assets/img/halwa-puri.jpg",
    desc: "The classic Sunday breakfast: fluffy fried puris served with sweet semolina halwa and spicy chickpea curry.",
    ingredients: ["Whole wheat flour", "Semolina (sooji)", "Chickpeas", "Sugar", "Ghee", "Cardamom", "Green chillies", "Coriander"],
    sampleReviews: [
      { name: "Ayesha R.", text: "Tastes exactly like the halwa puri from my childhood Sundays. The puri was soft and the halwa perfectly sweet." },
      { name: "Bilal M.", text: "Ordered for the whole family, everyone loved it. Arrived hot and fresh." }
    ]
  },
  {
    slug: "aloo-paratha",
    name: "Aloo Paratha",
    price: 250,
    category: "Breakfast",
    badge: "",
    spice: "Medium",
    prep: "15 min",
    rating: 4.7,
    reviews: 186,
    cal: 420,
    protein: 8,
    veg: true,
    img: "assets/img/aloo-paratha.jpg",
    desc: "Golden griddle-fried flatbread stuffed with spiced mashed potatoes, served with white butter and pickles.",
    ingredients: ["Whole wheat flour", "Potatoes", "Green chillies", "Coriander", "Cumin", "White butter", "Mango pickle", "Yogurt"],
    sampleReviews: [
      { name: "Fatima S.", text: "The filling is generous and well spiced. Best paratha I have had outside home." },
      { name: "Hassan K.", text: "Crispy outside, soft inside. The white butter on top makes it complete." }
    ]
  },
  {
    slug: "anda-bhurji",
    name: "Anda Bhurji",
    price: 220,
    category: "Breakfast",
    badge: "",
    spice: "Medium",
    prep: "10 min",
    rating: 4.6,
    reviews: 142,
    cal: 310,
    protein: 16,
    veg: false,
    img: "assets/img/anda-bhurji.jpg",
    desc: "Soft scrambled eggs tossed with onions, tomatoes and green chillies, cooked in desi ghee and served with bread.",
    ingredients: ["Eggs", "Onions", "Tomatoes", "Green chillies", "Desi ghee", "Turmeric", "Coriander", "Bread"],
    sampleReviews: [
      { name: "Usman T.", text: "Quick, filling and full of flavour. My regular breakfast order now." },
      { name: "Maryam A.", text: "Not too oily, nicely spiced. The bread was fresh and warm." }
    ]
  },
  {
    slug: "siri-paye",
    name: "Siri Paye",
    price: 550,
    category: "Breakfast",
    badge: "Chef's Pick",
    spice: "Hot",
    prep: "45 min",
    rating: 4.9,
    reviews: 168,
    cal: 680,
    protein: 38,
    veg: false,
    img: "assets/img/siri-paye.jpg",
    desc: "Slow-cooked trotters in a rich, sticky gravy, simmered overnight the old Lahori way and finished with ginger and lemon.",
    ingredients: ["Goat trotters", "Onions", "Ginger", "Garlic", "Garam masala", "Green chillies", "Lemon", "Coriander"],
    sampleReviews: [
      { name: "Ahmed Z.", text: "The gravy is thick and the meat falls off the bone. Proper Lahori style." },
      { name: "Zainab N.", text: "Worth every rupee. Ordered twice this week already." }
    ]
  },
  {
    slug: "chana-chaat",
    name: "Chana Chaat",
    price: 200,
    category: "Breakfast",
    badge: "",
    spice: "Medium",
    prep: "10 min",
    rating: 4.5,
    reviews: 121,
    cal: 280,
    protein: 11,
    veg: true,
    img: "assets/img/chana-chaat.jpg",
    desc: "Warm chickpeas tossed with chopped onion, tomato, tamarind and chaat masala. Light, tangy and full of flavour.",
    ingredients: ["Chickpeas", "Onion", "Tomato", "Tamarind", "Chaat masala", "Green chillies", "Lemon", "Coriander"],
    sampleReviews: [
      { name: "Sana I.", text: "Tangy and fresh, the tamarind balance is just right." },
      { name: "Omar F.", text: "Light but satisfying. Great with a doodh patti." }
    ]
  },
  {
    slug: "doodh-patti",
    name: "Doodh Patti",
    price: 150,
    category: "Breakfast",
    badge: "",
    spice: "Mild",
    prep: "10 min",
    rating: 4.7,
    reviews: 238,
    cal: 160,
    protein: 6,
    veg: true,
    img: "assets/img/doodh-patti.jpg",
    desc: "Slow-brewed milky tea, simmered low and slow with cardamom until thick, creamy and perfectly sweet.",
    ingredients: ["Full cream milk", "Black tea", "Cardamom", "Sugar", "Cinnamon"],
    sampleReviews: [
      { name: "Hina J.", text: "Thick, creamy and not too sweet. The best doodh patti in the city." },
      { name: "Ali R.", text: "Arrived piping hot. Perfect with paratha." }
    ]
  },
  {
    slug: "keema-paratha",
    name: "Keema Paratha",
    price: 320,
    category: "Breakfast",
    badge: "Bestseller",
    spice: "Medium",
    prep: "15 min",
    rating: 4.7,
    reviews: 132,
    cal: 480,
    protein: 18,
    veg: false,
    img: "assets/img/keema-paratha.jpg",
    desc: "Flaky whole wheat paratha stuffed with spiced minced beef, pan-fried in ghee and served with yogurt and pickle.",
    ingredients: ["Whole wheat flour", "Minced beef", "Onions", "Green chillies", "Garam masala", "Ghee", "Yogurt", "Pickle"],
    sampleReviews: [
      { name: "Bilal M.", text: "The keema filling is juicy and the paratha stays crisp. Excellent." },
      { name: "Ayesha R.", text: "A proper filling breakfast. Loved the pickle on the side." }
    ]
  },
  {
    slug: "kashmiri-chai",
    name: "Kashmiri Chai",
    price: 180,
    category: "Breakfast",
    badge: "",
    spice: "Mild",
    prep: "15 min",
    rating: 4.8,
    reviews: 149,
    cal: 140,
    protein: 5,
    veg: true,
    img: "assets/img/kashmiri-chai.jpg",
    desc: "Pink salted tea brewed with green tea leaves, milk and crushed nuts. A warm, comforting Kashmiri classic.",
    ingredients: ["Green tea leaves", "Milk", "Salt", "Baking soda", "Almonds", "Pistachios", "Cardamom"],
    sampleReviews: [
      { name: "Fatima S.", text: "Beautiful pink colour and the nutty flavour is lovely. A real treat." },
      { name: "Hassan K.", text: "Tastes like the chai from my grandmother's house. Highly recommended." }
    ]
  },
  {
    slug: "chicken-biryani",
    name: "Chicken Biryani",
    price: 450,
    category: "Lunch",
    badge: "Bestseller",
    spice: "Medium",
    prep: "30 min",
    rating: 4.9,
    reviews: 342,
    cal: 560,
    protein: 24,
    veg: false,
    img: "assets/img/chicken-biryani.jpg",
    desc: "Fragrant basmati layered with masala chicken, saffron and fried onions, sealed and slow-steamed on dum. Served with raita.",
    ingredients: ["Basmati rice", "Chicken", "Yogurt", "Saffron", "Fried onions", "Mint", "Biryani masala", "Raita"],
    sampleReviews: [
      { name: "Usman T.", text: "The best biryani I have ordered online. The masala is rich and the rice is perfect." },
      { name: "Maryam A.", text: "Generous portion, chicken is tender and the raita is fresh." }
    ]
  },
  {
    slug: "beef-nihari",
    name: "Beef Nihari",
    price: 750,
    category: "Lunch",
    badge: "Chef's Pick",
    spice: "Hot",
    prep: "60 min",
    rating: 4.9,
    reviews: 287,
    cal: 640,
    protein: 34,
    veg: false,
    img: "assets/img/beef-nihari.jpg",
    desc: "Our signature slow-cooked beef shank stew, simmered for hours until the meat falls apart, finished with ginger, lemon and fresh coriander.",
    ingredients: ["Beef shank", "Wheat flour", "Nihari masala", "Ginger", "Garlic", "Green chillies", "Lemon", "Coriander"],
    sampleReviews: [
      { name: "Ahmed Z.", text: "Slow-cooked to perfection. The meat melts and the gravy is incredible." },
      { name: "Zainab N.", text: "This is the dish I recommend to everyone. Nothing else comes close." }
    ]
  },
  {
    slug: "chicken-karahi",
    name: "Chicken Karahi",
    price: 850,
    category: "Lunch",
    badge: "Chef's Pick",
    spice: "Hot",
    prep: "35 min",
    rating: 4.8,
    reviews: 264,
    cal: 590,
    protein: 36,
    veg: false,
    img: "assets/img/chicken-karahi.jpg",
    desc: "Wok-tossed chicken cooked in desi ghee with fresh tomatoes, ginger and green chillies, served straight from the karahi.",
    ingredients: ["Chicken", "Tomatoes", "Desi ghee", "Ginger", "Green chillies", "Garam masala", "Coriander", "Butter"],
    sampleReviews: [
      { name: "Omar F.", text: "Rich, spicy and the desi ghee flavour comes through beautifully." },
      { name: "Sana I.", text: "Tastes like a dhaba karahi, in the best way. The naan pairing is perfect." }
    ]
  },
  {
    slug: "daal-chawal",
    name: "Daal Chawal",
    price: 300,
    category: "Lunch",
    badge: "",
    spice: "Mild",
    prep: "25 min",
    rating: 4.6,
    reviews: 178,
    cal: 420,
    protein: 14,
    veg: true,
    img: "assets/img/daal-chawal.jpg",
    desc: "Comfort food at its best: yellow lentils tempered with garlic and cumin, served over steamed basmati with salad and pickle.",
    ingredients: ["Moong and masoor daal", "Basmati rice", "Garlic", "Cumin", "Turmeric", "Green chillies", "Salad", "Pickle"],
    sampleReviews: [
      { name: "Hina J.", text: "Simple food done right. The tarka is spot on." },
      { name: "Ali R.", text: "Light, healthy and honestly delicious. My go-to lunch." }
    ]
  },
  {
    slug: "chapli-kabab",
    name: "Chapli Kabab",
    price: 550,
    category: "Lunch",
    badge: "",
    spice: "Hot",
    prep: "20 min",
    rating: 4.7,
    reviews: 203,
    cal: 520,
    protein: 28,
    veg: false,
    img: "assets/img/chapli-kabab.jpg",
    desc: "Flat, fiery Peshawari kababs of spiced minced beef with tomato and pomegranate, pan-fried crisp at the edges.",
    ingredients: ["Minced beef", "Tomato", "Pomegranate seeds", "Green chillies", "Coriander", "Chapli masala", "Egg", "Naan"],
    sampleReviews: [
      { name: "Bilal M.", text: "Crispy edges, juicy centre, and the pomegranate gives it a lovely bite." },
      { name: "Fatima S.", text: "Proper Peshawari flavour. Spicy in a good way." }
    ]
  },
  {
    slug: "seekh-kabab",
    name: "Seekh Kabab",
    price: 600,
    category: "Lunch",
    badge: "",
    spice: "Medium",
    prep: "25 min",
    rating: 4.8,
    reviews: 195,
    cal: 480,
    protein: 30,
    veg: false,
    img: "assets/img/seekh-kabab.jpg",
    desc: "Hand-pressed minced meat skewers grilled over charcoal until smoky and juicy, served with mint chutney and naan.",
    ingredients: ["Minced beef", "Onion", "Green chillies", "Coriander", "Garam masala", "Charcoal smoke", "Mint chutney", "Naan"],
    sampleReviews: [
      { name: "Ahmed Z.", text: "Smoky, juicy and the mint chutney is fresh. Great kababs." },
      { name: "Ayesha R.", text: "You can taste the charcoal. Best seekh kabab for delivery." }
    ]
  },
  {
    slug: "beef-biryani",
    name: "Beef Biryani",
    price: 550,
    category: "Lunch",
    badge: "Bestseller",
    spice: "Medium",
    prep: "35 min",
    rating: 4.8,
    reviews: 226,
    cal: 620,
    protein: 26,
    veg: false,
    img: "assets/img/beef-biryani.jpg",
    desc: "Slow-braised beef folded into saffron basmati with fried onions and mint, steamed on dum and served with raita and salad.",
    ingredients: ["Basmati rice", "Beef", "Yogurt", "Saffron", "Fried onions", "Mint", "Biryani masala", "Raita"],
    sampleReviews: [
      { name: "Usman T.", text: "The beef is tender and the rice is fragrant. A step above regular biryani." },
      { name: "Zainab N.", text: "Rich and filling. The whole family enjoyed it." }
    ]
  },
  {
    slug: "chicken-malai-boti",
    name: "Chicken Malai Boti",
    price: 700,
    category: "Lunch",
    badge: "Chef's Pick",
    spice: "Mild",
    prep: "30 min",
    rating: 4.8,
    reviews: 187,
    cal: 540,
    protein: 34,
    veg: false,
    img: "assets/img/chicken-malai-boti.jpg",
    desc: "Creamy, melt-in-the-mouth chicken cubes marinated in cream, cheese and white pepper, grilled over charcoal.",
    ingredients: ["Chicken", "Cream", "Cheese", "White pepper", "Green chillies", "Ginger", "Charcoal smoke", "Mint chutney"],
    sampleReviews: [
      { name: "Maryam A.", text: "So soft and creamy, even my kids loved it. Not spicy at all." },
      { name: "Hassan K.", text: "The charred edges with the creamy marinade are a perfect match." }
    ]
  },
  {
    slug: "palak-paneer",
    name: "Palak Paneer",
    price: 400,
    category: "Lunch",
    badge: "",
    spice: "Mild",
    prep: "25 min",
    rating: 4.6,
    reviews: 143,
    cal: 380,
    protein: 16,
    veg: true,
    img: "assets/img/palak-paneer.jpg",
    desc: "Soft paneer cubes simmered in a smooth spinach gravy with garlic, cream and garam masala. Served with naan.",
    ingredients: ["Spinach", "Paneer", "Cream", "Garlic", "Ginger", "Garam masala", "Tomatoes", "Naan"],
    sampleReviews: [
      { name: "Sana I.", text: "Creamy spinach and soft paneer. A proper vegetarian main, not an afterthought." },
      { name: "Omar F.", text: "Fresh and flavourful. The naan was warm and soft." }
    ]
  },
  {
    slug: "mix-sabzi",
    name: "Mix Sabzi",
    price: 350,
    category: "Lunch",
    badge: "",
    spice: "Mild",
    prep: "20 min",
    rating: 4.5,
    reviews: 118,
    cal: 260,
    protein: 8,
    veg: true,
    img: "assets/img/mix-sabzi.jpg",
    desc: "Seasonal vegetables cooked together in a light tomato and cumin gravy, finished with fresh coriander. Served with roti.",
    ingredients: ["Potatoes", "Carrots", "Peas", "Cauliflower", "Tomatoes", "Cumin", "Turmeric", "Coriander", "Roti"],
    sampleReviews: [
      { name: "Hina J.", text: "Fresh vegetables, light masala. Feels like home cooking." },
      { name: "Ali R.", text: "A nice change from meat dishes. Good value for money." }
    ]
  },
  {
    slug: "sweet-lassi",
    name: "Sweet Lassi",
    price: 180,
    category: "Drinks & Desserts",
    badge: "",
    spice: "Mild",
    prep: "5 min",
    rating: 4.7,
    reviews: 156,
    cal: 220,
    protein: 8,
    veg: true,
    img: "assets/img/sweet-lassi.jpg",
    desc: "Thick, creamy yogurt drink churned with sugar and a hint of cardamom, served chilled with a malai topping.",
    ingredients: ["Yogurt", "Sugar", "Cardamom", "Malai", "Ice"],
    sampleReviews: [
      { name: "Fatima S.", text: "Thick and creamy with a lovely malai layer on top." },
      { name: "Bilal M.", text: "Ice cold and refreshing. Perfect after biryani." }
    ]
  },
  {
    slug: "gajar-ka-halwa",
    name: "Gajar Ka Halwa",
    price: 250,
    category: "Drinks & Desserts",
    badge: "Bestseller",
    spice: "Mild",
    prep: "30 min",
    rating: 4.8,
    reviews: 174,
    cal: 340,
    protein: 6,
    veg: true,
    img: "assets/img/gajar-ka-halwa.jpg",
    desc: "Slow-cooked red carrots reduced in milk and ghee, finished with nuts and cardamom. The winter dessert of every desi home.",
    ingredients: ["Red carrots", "Full cream milk", "Sugar", "Desi ghee", "Cardamom", "Almonds", "Pistachios"],
    sampleReviews: [
      { name: "Ayesha R.", text: "Rich, warm and full of nuts. Tastes homemade." },
      { name: "Usman T.", text: "The best gajar ka halwa I have had from any restaurant." }
    ]
  },
  {
    slug: "mango-lassi",
    name: "Mango Lassi",
    price: 220,
    category: "Drinks & Desserts",
    badge: "Bestseller",
    spice: "Mild",
    prep: "5 min",
    rating: 4.8,
    reviews: 167,
    cal: 240,
    protein: 7,
    veg: true,
    img: "assets/img/mango-lassi.jpg",
    desc: "Ripe mangoes blended with thick yogurt, a touch of sugar and cardamom. Sweet, thick and ice cold.",
    ingredients: ["Mangoes", "Yogurt", "Sugar", "Cardamom", "Ice"],
    sampleReviews: [
      { name: "Zainab N.", text: "Real mango flavour, not syrup. Thick and refreshing." },
      { name: "Hassan K.", text: "My kids ask for this every single day now." }
    ]
  },
  {
    slug: "kheer",
    name: "Kheer",
    price: 200,
    category: "Drinks & Desserts",
    badge: "",
    spice: "Mild",
    prep: "20 min",
    rating: 4.7,
    reviews: 139,
    cal: 290,
    protein: 7,
    veg: true,
    img: "assets/img/kheer.jpg",
    desc: "Slow-simmered rice pudding with milk, cardamom and saffron, topped with sliced almonds and pistachios.",
    ingredients: ["Rice", "Full cream milk", "Sugar", "Cardamom", "Saffron", "Almonds", "Pistachios"],
    sampleReviews: [
      { name: "Maryam A.", text: "Creamy and delicate, with just the right sweetness." },
      { name: "Ahmed Z.", text: "Served chilled and fresh. A lovely end to the meal." }
    ]
  },
  {
    slug: "gulab-jamun",
    name: "Gulab Jamun",
    price: 250,
    category: "Drinks & Desserts",
    badge: "Bestseller",
    spice: "Mild",
    prep: "15 min",
    rating: 4.8,
    reviews: 183,
    cal: 320,
    protein: 5,
    veg: true,
    img: "assets/img/gulab-jamun.jpg",
    desc: "Soft, warm milk-solid dumplings soaked in rose and cardamom syrup. Two pieces per serving.",
    ingredients: ["Khoya", "Flour", "Sugar syrup", "Rose water", "Cardamom", "Pistachios"],
    sampleReviews: [
      { name: "Sana I.", text: "Soft, warm and syrupy. Exactly how gulab jamun should be." },
      { name: "Omar F.", text: "Melt in the mouth. Ordered an extra portion next time." }
    ]
  },
  {
    slug: "zarda",
    name: "Zarda",
    price: 230,
    category: "Drinks & Desserts",
    badge: "",
    spice: "Mild",
    prep: "25 min",
    rating: 4.6,
    reviews: 112,
    cal: 360,
    protein: 5,
    veg: true,
    img: "assets/img/zarda.jpg",
    desc: "Golden sweet rice cooked with sugar, ghee and food colour, studded with nuts, ashrafi and khoya.",
    ingredients: ["Basmati rice", "Sugar", "Desi ghee", "Almonds", "Pistachios", "Ashrafi", "Khoya", "Cardamom"],
    sampleReviews: [
      { name: "Hina J.", text: "Beautifully coloured and fragrant. The khoya on top is generous." },
      { name: "Ali R.", text: "Sweet but balanced. A festive dessert done well." }
    ]
  },
  {
    slug: "samosa-chaat",
    name: "Samosa Chaat",
    price: 250,
    category: "Snacks",
    badge: "Chef's Pick",
    spice: "Medium",
    prep: "15 min",
    rating: 4.7,
    reviews: 158,
    cal: 420,
    protein: 10,
    veg: true,
    img: "assets/img/samosa-chaat.jpg",
    desc: "Crushed crispy samosas layered with chickpeas, yogurt, tamarind and mint chutneys, topped with sev and onions.",
    ingredients: ["Samosa", "Chickpeas", "Yogurt", "Tamarind chutney", "Mint chutney", "Onion", "Sev", "Chaat masala"],
    sampleReviews: [
      { name: "Bilal M.", text: "Crunchy, tangy and creamy all at once. Addictive." },
      { name: "Fatima S.", text: "The chutneys are fresh and the samosa stays crisp. Great snack." }
    ]
  },
  {
    slug: "dahi-bhalla",
    name: "Dahi Bhalla",
    price: 280,
    category: "Snacks",
    badge: "",
    spice: "Mild",
    prep: "15 min",
    rating: 4.6,
    reviews: 127,
    cal: 300,
    protein: 9,
    veg: true,
    img: "assets/img/dahi-bhalla.jpg",
    desc: "Soft lentil dumplings soaked in chilled yogurt, drizzled with tamarind and mint chutneys and a sprinkle of chaat masala.",
    ingredients: ["Urad daal", "Yogurt", "Tamarind chutney", "Mint chutney", "Chaat masala", "Cumin", "Coriander"],
    sampleReviews: [
      { name: "Ayesha R.", text: "Soft bhallas and cool yogurt. Light and refreshing." },
      { name: "Usman T.", text: "Perfectly balanced sweet and tangy flavours." }
    ]
  },
  {
    slug: "family-deal",
    name: "Family Deal: Biryani + Kabab + Drinks",
    price: 1499,
    category: "Combos",
    badge: "Bestseller",
    spice: "Medium",
    prep: "40 min",
    rating: 4.9,
    reviews: 96,
    cal: 2400,
    protein: 90,
    veg: false,
    img: "assets/img/family-deal.jpg",
    desc: "Feeds 4 to 5 people: a full chicken biryani tray, 4 seekh kababs, raita, salad and 2 sweet lassis. The whole family dinner in one box.",
    ingredients: ["Chicken biryani", "Seekh kabab", "Raita", "Salad", "Sweet lassi", "Naan"],
    sampleReviews: [
      { name: "Ahmed Z.", text: "One box fed the whole family and everyone was happy. Great value." },
      { name: "Zainab N.", text: "Ordered for a family dinner, everything arrived hot and on time." }
    ]
  },
  {
    slug: "breakfast-combo",
    name: "Breakfast Combo for Two",
    price: 799,
    category: "Combos",
    badge: "Chef's Pick",
    spice: "Mild",
    prep: "25 min",
    rating: 4.8,
    reviews: 88,
    cal: 1100,
    protein: 30,
    veg: true,
    img: "assets/img/breakfast-combo.jpg",
    desc: "Breakfast for two: 2 halwa puri plates, 2 aloo parathas, 1 chana chaat and 2 doodh patti. A full desi morning, shared.",
    ingredients: ["Halwa puri", "Aloo paratha", "Chana chaat", "Doodh patti", "White butter", "Pickle"],
    sampleReviews: [
      { name: "Maryam A.", text: "The perfect weekend breakfast for two. Everything tasted fresh." },
      { name: "Hassan K.", text: "Great variety in one combo. The doodh patti was the highlight." }
    ]
  }
];

const FREE_DELIVERY_LIMIT = 1500;
const DELIVERY_FEE = 150;
const PROMO_CODE = "DASTAR10";
const PROMO_DISCOUNT = 0.10;

/* Build-your-own combo bundles: a bundle is saved in localStorage and then
   behaves like a normal product everywhere (cart, checkout, tracking). */
var BUNDLE_KEY = "pakwaan-bundles";

function saveBundle(b) {
  try {
    var all = JSON.parse(localStorage.getItem(BUNDLE_KEY) || "{}");
    all[b.slug] = b;
    localStorage.setItem(BUNDLE_KEY, JSON.stringify(all));
  } catch (e) { /* storage unavailable */ }
}

function getBundle(slug) {
  try {
    var all = JSON.parse(localStorage.getItem(BUNDLE_KEY) || "{}");
    return all[slug] || null;
  } catch (e) {
    return null;
  }
}

function getProduct(slug) {
  var p = PRODUCTS.find(function (x) { return x.slug === slug; });
  if (p) { return p; }
  return getBundle(slug) || undefined;
}

function formatPrice(n) {
  return "Rs " + n.toLocaleString("en-PK");
}

function starString(rating) {
  var full = Math.round(rating);
  var stars = "";
  for (var i = 0; i < 5; i++) {
    stars += (i < full) ? "★" : "☆";
  }
  return stars;
}
