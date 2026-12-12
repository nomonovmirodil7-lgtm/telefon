// ============================================================================
// PHONE LUXE — PREMIUM NEON SMARTPHONE STORE (VANILLA JAVASCRIPT)
// ============================================================================

const FALLBACK_PHONE_IMG = "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80";

const COLOR_HEX = {
  "Black": "#181A20",
  "Blue": "#2563EB",
  "Silver": "#E2E8F0",
  "Gold": "#D4AF37",
  "Purple": "#A855F7"
};

// 36 Smartphones across Apple, Samsung, Xiaomi, and Other Major Brands
const SMARTPHONES = [
  {
    id: 1,
    name: "iPhone 17 Pro Max",
    brand: "Apple",
    price: 1199,
    oldPrice: 1299,
    discount: 8,
    rating: 4.9,
    popularity: 99,
    newest: 36,
    isNew: true,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Silver", "Gold", "Blue"],
    colorGroup: "Silver",
    collections: ["New Arrivals", "Best Selling", "Trending", "iPhone Collection", "Flagship Smartphones"],
    display: '6.9" Super Retina XDR OLED, 120Hz ProMotion',
    camera: "48MP Fusion Main + 48MP Ultra Wide + 8x Optical-Quality Telephoto",
    battery: "Up to 39 hrs video playback • USB-C",
    processor: "Apple A19 Pro (6-core CPU, 6-core GPU)",
    os: "iOS 26",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 2,
    name: "iPhone 17 Pro",
    brand: "Apple",
    price: 999,
    oldPrice: 1099,
    discount: 9,
    rating: 4.9,
    popularity: 95,
    newest: 35,
    isNew: true,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Blue", "Silver", "Gold"],
    colorGroup: "Blue",
    collections: ["New Arrivals", "Best Selling", "Trending", "iPhone Collection", "Flagship Smartphones"],
    display: '6.3" Super Retina XDR OLED, 120Hz ProMotion',
    camera: "Pro Camera System with 48MP Main & Telephoto Zoom",
    battery: "All-day battery • Fast USB-C Charging",
    processor: "Apple A19 Pro Chip",
    os: "iOS 26",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 3,
    name: "iPhone 17",
    brand: "Apple",
    price: 799,
    oldPrice: 849,
    discount: 6,
    rating: 4.8,
    popularity: 92,
    newest: 34,
    isNew: true,
    isBestSeller: false,
    ram: "8GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["New Arrivals", "Trending", "iPhone Collection"],
    display: '6.3" Super Retina XDR OLED, 120Hz ProMotion, Ceramic Shield 2',
    camera: "48MP Dual Fusion (48MP Main + 48MP Ultra Wide) + 18MP Front",
    battery: "Up to 30 hrs video playback • IP68 • Wi-Fi 7",
    processor: "Apple A19 Chip",
    os: "iOS 26",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 4,
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    price: 1099,
    oldPrice: 1199,
    discount: 8,
    rating: 4.9,
    popularity: 94,
    newest: 26,
    isNew: false,
    isBestSeller: true,
    ram: "8GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Gold", "Black", "Silver"],
    colorGroup: "Gold",
    collections: ["Best Selling", "iPhone Collection", "Flagship Smartphones", "Special Offers"],
    display: '6.9" Super Retina XDR OLED, 120Hz ProMotion',
    camera: "48MP Fusion + 48MP Ultra Wide + 5x Telephoto",
    battery: "Up to 33 hrs video playback • USB-C",
    processor: "Apple A18 Pro Chip",
    os: "iOS",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 5,
    name: "iPhone 16 Pro",
    brand: "Apple",
    price: 899,
    oldPrice: 999,
    discount: 10,
    rating: 4.8,
    popularity: 89,
    newest: 25,
    isNew: false,
    isBestSeller: false,
    ram: "8GB",
    storageOptions: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Black", "Silver", "Gold"],
    colorGroup: "Black",
    collections: ["iPhone Collection", "Flagship Smartphones", "Special Offers"],
    display: '6.3" Super Retina XDR OLED, 120Hz ProMotion',
    camera: "48MP Fusion + 48MP Ultra Wide + 5x Telephoto",
    battery: "Up to 27 hrs video playback • USB-C",
    processor: "Apple A18 Pro Chip",
    os: "iOS",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 6,
    name: "iPhone 16",
    brand: "Apple",
    price: 699,
    oldPrice: 799,
    discount: 13,
    rating: 4.7,
    popularity: 87,
    newest: 24,
    isNew: false,
    isBestSeller: true,
    ram: "8GB",
    storageOptions: ["128GB", "256GB", "512GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["Best Selling", "iPhone Collection", "Special Offers"],
    display: '6.1" Super Retina XDR OLED',
    camera: "48MP Fusion Main + 12MP Ultra Wide",
    battery: "Up to 22 hrs video playback • USB-C",
    processor: "Apple A18 Chip",
    os: "iOS",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 7,
    name: "Galaxy S26 Ultra",
    brand: "Samsung",
    price: 1299,
    oldPrice: 1399,
    discount: 7,
    rating: 5.0,
    popularity: 100,
    newest: 33,
    isNew: true,
    isBestSeller: true,
    ram: "16GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Purple", "Blue", "Black", "Silver"],
    colorGroup: "Purple",
    collections: ["New Arrivals", "Best Selling", "Trending", "Samsung Collection", "Flagship Smartphones", "Gaming Phones"],
    display: '6.9" Dynamic LTPO AMOLED 2X (1440 x 3120), 1–120Hz, Privacy Display',
    camera: "200MP Wide (F1.4, OIS) + 50MP Periscope 5x + 10MP 3x + 50MP Ultra-Wide",
    battery: "5,000 mAh • 60W Wired • 25W Wireless",
    processor: "Snapdragon 8 Elite Gen 5 For Galaxy (3nm)",
    os: "Android 16 (One UI 8.5)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 8,
    name: "Galaxy S26+",
    brand: "Samsung",
    price: 999,
    oldPrice: 1079,
    discount: 7,
    rating: 4.8,
    popularity: 90,
    newest: 32,
    isNew: true,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["New Arrivals", "Samsung Collection", "Flagship Smartphones"],
    display: '6.7" Dynamic AMOLED 2X, 120Hz',
    camera: "50MP Wide + 12MP Ultra-Wide + 10MP Telephoto",
    battery: "4,900 mAh • Fast Charging",
    processor: "Flagship Galaxy Octa-Core Processor",
    os: "Android (One UI)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 9,
    name: "Galaxy S26",
    brand: "Samsung",
    price: 799,
    oldPrice: 859,
    discount: 7,
    rating: 4.8,
    popularity: 88,
    newest: 31,
    isNew: true,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["128GB", "256GB", "512GB"],
    colors: ["Silver", "Black", "Blue"],
    colorGroup: "Silver",
    collections: ["New Arrivals", "Best Selling", "Samsung Collection"],
    display: '6.3" Dynamic AMOLED 2X, 120Hz',
    camera: "50MP Wide + 12MP Ultra-Wide + 10MP Telephoto",
    battery: "4,300 mAh • Fast Charging",
    processor: "Flagship Galaxy Octa-Core Processor",
    os: "Android (One UI)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 10,
    name: "Galaxy Z Fold",
    brand: "Samsung",
    price: 1799,
    oldPrice: 1899,
    discount: 5,
    rating: 4.9,
    popularity: 93,
    newest: 30,
    isNew: true,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Black", "Silver", "Blue"],
    colorGroup: "Black",
    collections: ["New Arrivals", "Trending", "Samsung Collection", "Foldable Phones", "Flagship Smartphones"],
    display: "Dual AMOLED Foldable Main + Cover Display, 120Hz",
    camera: "Triple Rear Camera System + Cover & Under-Display Cameras",
    battery: "Dual-Cell Foldable Battery • Fast Wired & Wireless Charging",
    processor: "Snapdragon Flagship Processor",
    os: "Android (Galaxy One UI)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 11,
    name: "Galaxy Z Flip",
    brand: "Samsung",
    price: 999,
    oldPrice: 1099,
    discount: 9,
    rating: 4.8,
    popularity: 91,
    newest: 29,
    isNew: false,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Purple", "Gold", "Black"],
    colorGroup: "Purple",
    collections: ["Best Selling", "Trending", "Samsung Collection", "Foldable Phones", "Special Offers"],
    display: "Foldable AMOLED Main Screen + FlexWindow Cover Display",
    camera: "Dual Rear Camera System with FlexCam Hands-Free Framing",
    battery: "Compact Foldable Battery • Fast Charging",
    processor: "Snapdragon Flagship Processor",
    os: "Android (Galaxy One UI)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 12,
    name: "Galaxy S25 Ultra",
    brand: "Samsung",
    price: 1099,
    oldPrice: 1299,
    discount: 15,
    rating: 4.9,
    popularity: 94,
    newest: 22,
    isNew: false,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Black", "Silver", "Blue"],
    colorGroup: "Black",
    collections: ["Best Selling", "Samsung Collection", "Flagship Smartphones", "Special Offers"],
    display: '6.9" Dynamic AMOLED 2X, 120Hz, S Pen Included',
    camera: "200MP Main + 50MP Ultra-Wide + 50MP 5x + 10MP 3x",
    battery: "5,000 mAh • 45W Fast Charging",
    processor: "Snapdragon 8 Elite For Galaxy",
    os: "Android 15 (One UI 7)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 13,
    name: "Xiaomi 17 Ultra",
    brand: "Xiaomi",
    price: 1299,
    oldPrice: 1449,
    discount: 10,
    rating: 4.9,
    popularity: 97,
    newest: 28,
    isNew: true,
    isBestSeller: true,
    ram: "16GB",
    storageOptions: ["512GB", "1TB"],
    colors: ["Black", "Silver", "Gold"],
    colorGroup: "Black",
    collections: ["New Arrivals", "Best Selling", "Trending", "Xiaomi Collection", "Flagship Smartphones"],
    display: 'Xiaomi HyperRGB LTPO OLED (2608 x 1200), 1–120Hz, up to 3500 nits',
    camera: "Leica 1-inch Light Fusion 1050L + Leica 200MP 75–100mm Mechanical Optical Zoom + 50MP Ultra-Wide",
    battery: "6,000 mAh (typ) Xiaomi Surge Battery • USB 3.2 Gen 2",
    processor: "Snapdragon 8 Elite Gen 5 Series Flagship Platform",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 14,
    name: "Xiaomi 17 Pro",
    brand: "Xiaomi",
    price: 949,
    oldPrice: 1049,
    discount: 10,
    rating: 4.8,
    popularity: 88,
    newest: 27,
    isNew: true,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Silver", "Black", "Purple"],
    colorGroup: "Silver",
    collections: ["New Arrivals", "Xiaomi Collection", "Flagship Smartphones"],
    display: "LTPO AMOLED 120Hz High-Brightness Display",
    camera: "Leica-Tuned Triple Camera System",
    battery: "High-Density Silicon-Carbon Battery • HyperCharge",
    processor: "Flagship Snapdragon Processor",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1567581935884-334972355ca6?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1567581935884-334972355ca6?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 15,
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    price: 1099,
    oldPrice: 1299,
    discount: 15,
    rating: 4.9,
    popularity: 92,
    newest: 20,
    isNew: false,
    isBestSeller: true,
    ram: "16GB",
    storageOptions: ["512GB", "1TB"],
    colors: ["Black", "Silver"],
    colorGroup: "Black",
    collections: ["Best Selling", "Xiaomi Collection", "Flagship Smartphones", "Special Offers"],
    display: '6.73" WQHD+ AMOLED, 1–120Hz',
    camera: "Leica Quad Camera with 1-inch Main & Periscope Telephoto",
    battery: "High-Capacity Surge Battery • Fast Wired & Wireless",
    processor: "Snapdragon 8 Elite",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 16,
    name: "Redmi Note Series",
    brand: "Xiaomi",
    price: 299,
    oldPrice: 349,
    discount: 14,
    rating: 4.6,
    popularity: 86,
    newest: 19,
    isNew: false,
    isBestSeller: true,
    ram: "8GB",
    storageOptions: ["128GB", "256GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["Best Selling", "Xiaomi Collection", "Budget Smartphones", "Special Offers"],
    display: '6.67" AMOLED Display, 120Hz',
    camera: "High-Resolution Main Camera + Ultra-Wide",
    battery: "5,000+ mAh Battery • Fast Charging",
    processor: "MediaTek / Snapdragon Mid-Range Octa-Core",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1533228100845-08145b01de14?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533228100845-08145b01de14?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 17,
    name: "Redmi Note Pro",
    brand: "Xiaomi",
    price: 399,
    oldPrice: 449,
    discount: 11,
    rating: 4.7,
    popularity: 89,
    newest: 21,
    isNew: true,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Purple", "Black", "Gold"],
    colorGroup: "Purple",
    collections: ["New Arrivals", "Best Selling", "Xiaomi Collection", "Budget Smartphones"],
    display: '6.67" 1.5K CrystalRes AMOLED, 120Hz',
    camera: "OIS Main Camera + Ultra-Wide + Macro",
    battery: "High-Capacity Battery • Turbo Charging",
    processor: "Dimensity / Snapdragon Performance Chipset",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 18,
    name: "POCO Series",
    brand: "Xiaomi",
    price: 449,
    oldPrice: 529,
    discount: 15,
    rating: 4.7,
    popularity: 85,
    newest: 18,
    isNew: false,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Gold", "Black"],
    colorGroup: "Gold",
    collections: ["Xiaomi Collection", "Gaming Phones", "Budget Smartphones", "Special Offers"],
    display: '6.67" Flow AMOLED, 120Hz',
    camera: "64MP / 50MP OIS Main Camera System",
    battery: "5,000 mAh Battery • 67W Turbo Charge",
    processor: "High-FPS Gaming Octa-Core Processor",
    os: "Xiaomi HyperOS for POCO",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 19,
    name: "Google Pixel 10 Pro",
    brand: "Google",
    price: 999,
    oldPrice: 1099,
    discount: 9,
    rating: 4.9,
    popularity: 93,
    newest: 23,
    isNew: true,
    isBestSeller: true,
    ram: "16GB",
    storageOptions: ["128GB", "256GB", "512GB", "1TB"],
    colors: ["Blue", "Silver", "Black"],
    colorGroup: "Blue",
    collections: ["New Arrivals", "Best Selling", "Trending", "Flagship Smartphones"],
    display: "Super Actua LTPO OLED, 1–120Hz",
    camera: "Pro Triple Camera with Super Res Zoom & AI Computational Photography",
    battery: "All-Day Battery • Fast Wired & Wireless Charging",
    processor: "Google Tensor G5 + Titan M2 Security",
    os: "Android (Google Pixel)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 20,
    name: "Google Pixel 10",
    brand: "Google",
    price: 799,
    oldPrice: 849,
    discount: 6,
    rating: 4.8,
    popularity: 88,
    newest: 17,
    isNew: true,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["128GB", "256GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["New Arrivals", "Trending"],
    display: "Actua OLED Display, 120Hz",
    camera: "Dual Camera System with Google AI Photo & Magic Editor",
    battery: "All-Day Battery • Fast Charging",
    processor: "Google Tensor G5 + Titan M2",
    os: "Android (Google Pixel)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 21,
    name: "OnePlus 15",
    brand: "OnePlus",
    price: 899,
    oldPrice: 999,
    discount: 10,
    rating: 4.8,
    popularity: 90,
    newest: 16,
    isNew: true,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Black", "Purple"],
    colorGroup: "Black",
    collections: ["New Arrivals", "Trending", "Gaming Phones", "Flagship Smartphones", "Special Offers"],
    display: "ProXDR LTPO AMOLED, 120Hz",
    camera: "Hasselblad-Tuned Triple Camera System",
    battery: "High-Capacity Battery • SUPERVOOC Fast Charge",
    processor: "Flagship Snapdragon Processor",
    os: "OxygenOS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 22,
    name: "Nothing Phone",
    brand: "Nothing",
    price: 599,
    oldPrice: 679,
    discount: 12,
    rating: 4.7,
    popularity: 89,
    newest: 15,
    isNew: false,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["128GB", "256GB", "512GB"],
    colors: ["Silver", "Black"],
    colorGroup: "Silver",
    collections: ["Best Selling", "Trending", "Special Offers"],
    display: '6.7" Flexible LTPO AMOLED, 120Hz, Glyph Interface',
    camera: "Dual 50MP Camera System with True Lens Engine",
    battery: "5,000 mAh Battery • Fast Charging",
    processor: "Snapdragon Octa-Core Processor",
    os: "Nothing OS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 23,
    name: "Huawei Pura Series",
    brand: "Huawei",
    price: 1049,
    oldPrice: 1199,
    discount: 13,
    rating: 4.8,
    popularity: 84,
    newest: 14,
    isNew: false,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Gold", "Black", "Silver"],
    colorGroup: "Gold",
    collections: ["Flagship Smartphones", "Special Offers"],
    display: "LTPO OLED High-Resolution Display, 1–120Hz",
    camera: "XMAGE Ultra Chroma Retractable Main + Telephoto",
    battery: "High-Density Battery • SuperCharge Wired & Wireless",
    processor: "Kirin Flagship Octa-Core Chipset",
    os: "EMUI / HarmonyOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 24,
    name: "Honor Magic Series",
    brand: "Honor",
    price: 949,
    oldPrice: 1099,
    discount: 14,
    rating: 4.8,
    popularity: 83,
    newest: 13,
    isNew: false,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Purple", "Black"],
    colorGroup: "Purple",
    collections: ["Flagship Smartphones", "Special Offers"],
    display: "Quad-Curved LTPO OLED, 1–120Hz, High PWM Dimming",
    camera: "Falcon Multi-Camera Array with Periscope Telephoto",
    battery: "Silicon-Carbon Battery • SuperCharge",
    processor: "Snapdragon Flagship Processor",
    os: "MagicOS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 25,
    name: "Vivo X Series",
    brand: "Vivo",
    price: 999,
    oldPrice: 1129,
    discount: 12,
    rating: 4.9,
    popularity: 86,
    newest: 12,
    isNew: false,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Blue", "Black"],
    colorGroup: "Blue",
    collections: ["Trending", "Flagship Smartphones"],
    display: "8T LTPO AMOLED Display, 120Hz",
    camera: "ZEISS Co-Engineered Imaging + APO Telephoto",
    battery: "BlueVolt High-Capacity Battery • FlashCharge",
    processor: "Flagship MediaTek Dimensity / Snapdragon Chipset",
    os: "Funtouch OS / OriginOS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 26,
    name: "Oppo Find Series",
    brand: "Oppo",
    price: 979,
    oldPrice: 1099,
    discount: 11,
    rating: 4.8,
    popularity: 82,
    newest: 11,
    isNew: false,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Silver", "Black"],
    colorGroup: "Silver",
    collections: ["Flagship Smartphones"],
    display: "Ultra-Bright ProXDR AMOLED, 120Hz",
    camera: "Hasselblad Master Camera System with Periscope Lens",
    battery: "High-Capacity Battery • SUPERVOOC Charging",
    processor: "Flagship Octa-Core Processor",
    os: "ColorOS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1585399000684-d2f72660f092?auto=format&fit=crop&w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1585399000684-d2f72660f092?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 27,
    name: "iPhone 17 Pro Max 1TB Studio",
    brand: "Apple",
    price: 1599,
    oldPrice: 1699,
    discount: 6,
    rating: 5.0,
    popularity: 91,
    newest: 23,
    isNew: true,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["1TB", "512GB"],
    colors: ["Black", "Silver"],
    colorGroup: "Black",
    collections: ["New Arrivals", "iPhone Collection", "Flagship Smartphones"],
    display: '6.9" Super Retina XDR OLED, 120Hz ProMotion',
    camera: "48MP Fusion + 48MP Ultra Wide + Telephoto • 4K Dolby Vision",
    battery: "Up to 39 hrs video playback • USB-C",
    processor: "Apple A19 Pro Chip",
    os: "iOS 26",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 28,
    name: "iPhone 16 Plus",
    brand: "Apple",
    price: 799,
    oldPrice: 899,
    discount: 11,
    rating: 4.8,
    popularity: 84,
    newest: 10,
    isNew: false,
    isBestSeller: false,
    ram: "8GB",
    storageOptions: ["128GB", "256GB", "512GB"],
    colors: ["Blue", "Silver"],
    colorGroup: "Blue",
    collections: ["iPhone Collection", "Special Offers"],
    display: '6.7" Super Retina XDR OLED',
    camera: "48MP Fusion Main + 12MP Ultra Wide",
    battery: "Up to 27 hrs video playback • USB-C",
    processor: "Apple A18 Chip",
    os: "iOS",
    warranty: "1-Year Limited Apple Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 29,
    name: "Galaxy S26 Ultra 1TB Creator",
    brand: "Samsung",
    price: 1519,
    oldPrice: 1659,
    discount: 8,
    rating: 5.0,
    popularity: 92,
    newest: 22,
    isNew: true,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["1TB", "512GB"],
    colors: ["Silver", "Black"],
    colorGroup: "Silver",
    collections: ["New Arrivals", "Samsung Collection", "Flagship Smartphones", "Gaming Phones"],
    display: '6.9" Dynamic LTPO AMOLED 2X, 1–120Hz, Privacy Display',
    camera: "200MP Wide (F1.4) + 50MP Periscope 5x + 10MP 3x + 50MP Ultra-Wide",
    battery: "5,000 mAh • 60W Wired • 25W Wireless",
    processor: "Snapdragon 8 Elite Gen 5 For Galaxy",
    os: "Android 16 (One UI 8.5)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (1–2 Business Days)",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 30,
    name: "Galaxy A56 5G",
    brand: "Samsung",
    price: 449,
    oldPrice: 499,
    discount: 10,
    rating: 4.7,
    popularity: 81,
    newest: 9,
    isNew: false,
    isBestSeller: true,
    ram: "8GB",
    storageOptions: ["128GB", "256GB"],
    colors: ["Blue", "Black", "Silver"],
    colorGroup: "Blue",
    collections: ["Best Selling", "Samsung Collection", "Budget Smartphones"],
    display: "Super AMOLED Display, 120Hz",
    camera: "Triple Rear Camera with OIS Main Sensor",
    battery: "5,000 mAh Battery • Fast Charging",
    processor: "Exynos Octa-Core 5G Processor",
    os: "Android (One UI)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 31,
    name: "Xiaomi 17 Ultra Leica Kit Edition",
    brand: "Xiaomi",
    price: 1399,
    oldPrice: 1549,
    discount: 10,
    rating: 4.9,
    popularity: 90,
    newest: 21,
    isNew: true,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["1TB", "512GB"],
    colors: ["Black", "Gold"],
    colorGroup: "Black",
    collections: ["New Arrivals", "Xiaomi Collection", "Flagship Smartphones"],
    display: "Xiaomi HyperRGB LTPO OLED, 1–120Hz, up to 3500 nits",
    camera: "Leica 1-inch Light Fusion 1050L + Leica 200MP 75–100mm Optical Zoom",
    battery: "6,000 mAh (typ) Xiaomi Surge Battery",
    processor: "Snapdragon 8 Elite Gen 5 Series Flagship Platform",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–4 Business Days)",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 32,
    name: "Redmi Note 14 Pro+",
    brand: "Xiaomi",
    price: 349,
    oldPrice: 399,
    discount: 13,
    rating: 4.7,
    popularity: 85,
    newest: 8,
    isNew: false,
    isBestSeller: true,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Purple", "Black"],
    colorGroup: "Purple",
    collections: ["Best Selling", "Xiaomi Collection", "Budget Smartphones", "Special Offers"],
    display: '6.67" 1.5K Curved AMOLED, 120Hz',
    camera: "High-Res Main Camera with OIS + Ultra-Wide",
    battery: "High-Capacity Battery • HyperCharge",
    processor: "Snapdragon / Dimensity Mid-Range Chipset",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1567581935884-334972355ca6?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1567581935884-334972355ca6?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 33,
    name: "POCO F7 Pro",
    brand: "Xiaomi",
    price: 499,
    oldPrice: 579,
    discount: 14,
    rating: 4.8,
    popularity: 86,
    newest: 7,
    isNew: true,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Silver", "Black"],
    colorGroup: "Silver",
    collections: ["New Arrivals", "Xiaomi Collection", "Gaming Phones", "Budget Smartphones"],
    display: "120Hz AMOLED Display",
    camera: "Dual Camera with OIS Main Sensor",
    battery: "High-Capacity Battery • Fast Charging",
    processor: "Performance Snapdragon Chipset",
    os: "Xiaomi HyperOS",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 34,
    name: "Google Pixel 10 Pro XL",
    brand: "Google",
    price: 1199,
    oldPrice: 1299,
    discount: 8,
    rating: 4.9,
    popularity: 88,
    newest: 6,
    isNew: true,
    isBestSeller: false,
    ram: "16GB",
    storageOptions: ["256GB", "512GB", "1TB"],
    colors: ["Black", "Silver"],
    colorGroup: "Black",
    collections: ["New Arrivals", "Flagship Smartphones"],
    display: '6.8" Super Actua LTPO OLED, 1–120Hz',
    camera: "Pro Triple Camera with Telephoto & Night Sight",
    battery: "Large All-Day Battery • Fast Wired & Wireless Charging",
    processor: "Google Tensor G5 + Titan M2",
    os: "Android (Google Pixel)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Free Insured Express Shipping (2–3 Business Days)",
    image: "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 35,
    name: "OnePlus 13R",
    brand: "OnePlus",
    price: 599,
    oldPrice: 649,
    discount: 8,
    rating: 4.7,
    popularity: 80,
    newest: 5,
    isNew: false,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB", "512GB"],
    colors: ["Blue", "Black"],
    colorGroup: "Blue",
    collections: ["Gaming Phones", "Special Offers"],
    display: '6.78" LTPO AMOLED, 120Hz',
    camera: "50MP Main + Telephoto + Ultra-Wide",
    battery: "6,000 mAh Battery • Fast Charging",
    processor: "Snapdragon Performance Chipset",
    os: "OxygenOS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80"]
  },
  {
    id: 36,
    name: "Nothing Phone (2a) Plus",
    brand: "Nothing",
    price: 399,
    oldPrice: 449,
    discount: 11,
    rating: 4.7,
    popularity: 82,
    newest: 4,
    isNew: false,
    isBestSeller: false,
    ram: "12GB",
    storageOptions: ["256GB"],
    colors: ["Silver", "Black"],
    colorGroup: "Silver",
    collections: ["Budget Smartphones", "Trending", "Special Offers"],
    display: '6.7" AMOLED, 120Hz, Glyph Interface',
    camera: "Dual 50MP Rear + 50MP Front Camera",
    battery: "5,000 mAh Battery • 50W Fast Charging",
    processor: "MediaTek Dimensity 7350 Pro",
    os: "Nothing OS (Android)",
    warranty: "1-Year Manufacturer Warranty",
    shipping: "Standard Insured Shipping (3–5 Business Days)",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    gallery: ["https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80"]
  }
];

// 10 Smartphone Accessory Categories / Items
const ACCESSORIES = [
  { id: 101, name: "AirPods Pro (USB-C)", category: "AirPods", price: 249, oldPrice: 279, rating: 4.9, image: "https://images.unsplash.com/photo-1600294093593-767461ab9d0f?auto=format&fit=crop&w=700&q=80" },
  { id: 102, name: "Galaxy Buds3 Pro", category: "Wireless Earbuds", price: 249, oldPrice: 269, rating: 4.8, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80" },
  { id: 103, name: "Apple Watch Ultra", category: "Smart Watches", price: 799, oldPrice: 849, rating: 4.9, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=700&q=80" },
  { id: 104, name: "20,000mAh Magnetic Power Bank", category: "Power Banks", price: 89, oldPrice: 109, rating: 4.7, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=80" },
  { id: 105, name: "Aramid Fiber MagSafe Case", category: "Phone Cases", price: 59, oldPrice: 75, rating: 4.8, image: "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=700&q=80" },
  { id: 106, name: "9H Sapphire Glass Screen Protector", category: "Screen Protectors", price: 39, oldPrice: 49, rating: 4.7, image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=700&q=80" },
  { id: 107, name: "Qi2 15W Wireless Charging Stand", category: "Wireless Chargers", price: 79, oldPrice: 99, rating: 4.8, image: "https://images.unsplash.com/photo-1586816824972-1f0210b62918?auto=format&fit=crop&w=700&q=80" },
  { id: 108, name: "100W GaN Dual USB-C Fast Charger", category: "Fast Chargers", price: 69, oldPrice: 85, rating: 4.8, image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80" },
  { id: 109, name: "Braided 240W USB-C Cable (2m)", category: "USB-C Cables", price: 29, oldPrice: 39, rating: 4.7, image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=700&q=80" },
  { id: 110, name: "Studio ANC Wireless Headphones", category: "Headphones", price: 299, oldPrice: 349, rating: 4.9, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80" }
];

const BRANDS_LIST = [
  { name: "Apple", note: "iPhone 17 & 16" },
  { name: "Samsung", note: "Galaxy S26 & Z Series" },
  { name: "Xiaomi", note: "17 Ultra, Redmi & POCO" },
  { name: "Google", note: "Pixel 10 Series" },
  { name: "OnePlus", note: "Flagship & R Series" },
  { name: "Nothing", note: "Glyph Design" },
  { name: "Huawei", note: "Pura XMAGE" },
  { name: "Honor", note: "Magic Series" },
  { name: "Vivo", note: "X Series Optics" },
  { name: "Oppo", note: "Find Series" }
];

let appState = {
  cart: JSON.parse(localStorage.getItem("phoneluxe_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("phoneluxe_wishlist")) || [1, 7, 13],
  theme: localStorage.getItem("phoneluxe_theme") || "neon",
  user: JSON.parse(localStorage.getItem("phoneluxe_user")) || null,
  filters: {
    search: "",
    brand: "All",
    category: "All",
    price: "All",
    ram: "All",
    storage: "All",
    color: "All",
    rating: 0,
    sort: "newest"
  }
};

function saveAppState() {
  localStorage.setItem("phoneluxe_cart", JSON.stringify(appState.cart));
  localStorage.setItem("phoneluxe_wishlist", JSON.stringify(appState.wishlist));
  localStorage.setItem("phoneluxe_theme", appState.theme);
  localStorage.setItem("phoneluxe_user", JSON.stringify(appState.user));
}

function money(val) {
  return "$" + Number(val).toLocaleString("en-US");
}

function notify(msg) {
  const wrap = document.getElementById("toastContainer");
  const item = document.createElement("div");
  item.className = "toast";
  item.innerHTML = `<span style="color:var(--cyan)">⚡</span><span>${msg}</span>`;
  wrap.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    setTimeout(() => item.remove(), 260);
  }, 2900);
}

function renderBrands() {
  const strip = document.getElementById("brandsStrip");
  strip.innerHTML = BRANDS_LIST.map(b => `
    <div class="brand-card ${appState.filters.brand === b.name ? "active" : ""}" onclick="setBrandFilter('${b.name}')">
      <strong>${b.name}</strong>
      <span>${b.note}</span>
    </div>
  `).join("");
}

function setBrandFilter(brandName) {
  appState.filters.brand = appState.filters.brand === brandName ? "All" : brandName;
  document.getElementById("brandFilter").value = appState.filters.brand;
  renderBrands();
  renderPhones();
}

function getFilteredPhones() {
  let list = [...SMARTPHONES];
  const f = appState.filters;

  if (f.search.trim()) {
    const q = f.search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.processor.toLowerCase().includes(q) ||
      p.camera.toLowerCase().includes(q)
    );
  }
  if (f.brand !== "All") list = list.filter(p => p.brand === f.brand);
  if (f.category !== "All") list = list.filter(p => p.collections.includes(f.category));
  if (f.price !== "All") {
    const [min, max] = f.price.split("-").map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }
  if (f.ram !== "All") list = list.filter(p => p.ram === f.ram);
  if (f.storage !== "All") list = list.filter(p => p.storageOptions.includes(f.storage));
  if (f.color !== "All") list = list.filter(p => p.colorGroup === f.color || p.colors.includes(f.color));
  if (f.rating > 0) list = list.filter(p => p.rating >= f.rating);

  switch (f.sort) {
    case "price-asc": list.sort((a, b) => a.price - b.price); break;
    case "price-desc": list.sort((a, b) => b.price - a.price); break;
    case "popularity": list.sort((a, b) => b.popularity - a.popularity); break;
    case "discount-desc": list.sort((a, b) => b.discount - a.discount); break;
    default: list.sort((a, b) => b.newest - a.newest); break;
  }

  return list;
}

function renderPhones() {
  const grid = document.getElementById("phonesGrid");
  const countEl = document.getElementById("catalogCountText");
  const items = getFilteredPhones();

  countEl.innerHTML = `Showing <strong>${items.length}</strong> of ${SMARTPHONES.length} smartphones`;

  if (!items.length) {
    grid.innerHTML = `
      <div class="glass-card" style="grid-column:1/-1;padding:42px;text-align:center;">
        <h3 style="font-family:var(--font-tech);margin-bottom:8px;">No Smartphones Match Selected Filters</h3>
        <p style="color:var(--muted);margin-bottom:16px;">Try resetting or widening your brand, RAM, storage, color, or price filters.</p>
        <button class="btn-primary-neon" onclick="resetAllFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(phone => {
    const wished = appState.wishlist.includes(phone.id);
    const defaultStorage = phone.storageOptions[0];
    const defaultColor = phone.colors[0];

    return `
      <article class="phone-card">
        <div class="phone-img-box">
          <div class="card-top-badges">
            <span class="disc-badge">-${phone.discount}%</span>
            ${phone.isNew ? '<span class="tag-new">NEW ARRIVAL</span>' : ""}
            ${phone.isBestSeller ? '<span class="tag-best">BEST SELLER</span>' : ""}
          </div>
          <button class="wish-btn-card ${wished ? "active" : ""}" onclick="toggleWish(${phone.id})" title="Wishlist" aria-label="Wishlist">
            ${wished ? "♥" : "♡"}
          </button>
          <img
            src="${phone.image}"
            alt="${phone.name}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMG}';"
          />
          <button class="quick-view-hover" onclick="openPhoneDetails(${phone.id})">Quick View</button>
        </div>

        <div class="phone-body">
          <div class="phone-meta-row">
            <span class="phone-brand">${phone.brand}</span>
            <span class="phone-rating">★ ${phone.rating.toFixed(1)}</span>
          </div>
          <h3 class="phone-name" onclick="openPhoneDetails(${phone.id})">${phone.name}</h3>
          <div class="phone-specs-mini">
            <span>${phone.ram} RAM</span>
            <span>${phone.storageOptions.join(" / ")}</span>
          </div>
          <div class="color-swatches" title="Available colors: ${phone.colors.join(", ")}">
            ${phone.colors.map(c => `<span class="swatch-dot" style="background:${COLOR_HEX[c] || "#64748B"}"></span>`).join("")}
          </div>
          <div class="phone-price-row">
            <span class="price-now">${money(phone.price)}</span>
            <span class="price-was">${money(phone.oldPrice)}</span>
          </div>
          <div class="card-btns">
            <button class="btn-cart-add" onclick="addPhoneToCart(${phone.id}, '${defaultColor}', '${defaultStorage}')">+ Add to Cart</button>
            <button class="btn-spec-view" onclick="openPhoneDetails(${phone.id})">Details</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderAccessories() {
  const grid = document.getElementById("accessoriesGrid");
  grid.innerHTML = ACCESSORIES.map(acc => `
    <article class="acc-card">
      <div class="acc-img">
        <img src="${acc.image}" alt="${acc.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMG}';" />
      </div>
      <div class="acc-body">
        <span class="acc-cat">${acc.category}</span>
        <h4>${acc.name}</h4>
        <div style="font-size:0.78rem;color:var(--gold);margin-bottom:8px;">★ ${acc.rating.toFixed(1)}</div>
        <div class="acc-foot">
          <span class="acc-price">${money(acc.price)}</span>
          <button class="btn-cart-add" onclick="addAccessoryToCart(${acc.id})">+ Add</button>
        </div>
      </div>
    </article>
  `).join("");
}

function addPhoneToCart(id, color, storage, buyNow = false) {
  const phone = SMARTPHONES.find(p => p.id === id);
  if (!phone) return;

  const key = `${phone.id}-${color}-${storage}`;
  const found = appState.cart.find(item => item.key === key);
  if (found) {
    found.qty += 1;
  } else {
    appState.cart.push({
      key,
      id: phone.id,
      type: "phone",
      name: `${phone.name} (${storage}, ${color})`,
      brand: phone.brand,
      price: phone.price,
      oldPrice: phone.oldPrice,
      image: phone.image,
      qty: 1
    });
  }
  saveAppState();
  updateCartDrawer();
  notify(`${phone.name} (${storage}) added to cart`);
  if (buyNow) {
    openDrawer("cartDrawer");
  }
}

function addAccessoryToCart(accId) {
  const acc = ACCESSORIES.find(a => a.id === accId);
  if (!acc) return;

  const key = `acc-${acc.id}`;
  const found = appState.cart.find(item => item.key === key);
  if (found) {
    found.qty += 1;
  } else {
    appState.cart.push({
      key,
      id: acc.id,
      type: "accessory",
      name: acc.name,
      brand: acc.category,
      price: acc.price,
      oldPrice: acc.oldPrice,
      image: acc.image,
      qty: 1
    });
  }
  saveAppState();
  updateCartDrawer();
  notify(`${acc.name} added to cart`);
}

function changeCartQty(key, delta) {
  const idx = appState.cart.findIndex(item => item.key === key);
  if (idx === -1) return;
  appState.cart[idx].qty += delta;
  if (appState.cart[idx].qty <= 0) appState.cart.splice(idx, 1);
  saveAppState();
  updateCartDrawer();
}

function removeCartItem(key) {
  appState.cart = appState.cart.filter(item => item.key !== key);
  saveAppState();
  updateCartDrawer();
}

function updateCartDrawer() {
  const count = appState.cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartDrawerCount").textContent = count;

  const list = document.getElementById("cartItemsList");
  if (!appState.cart.length) {
    list.innerHTML = `<p style="color:var(--muted);text-align:center;margin-top:36px;">Your cart is empty.</p>`;
    document.getElementById("cartTotalPrice").textContent = "$0";
    document.getElementById("cartDiscountAmount").textContent = "$0";
    return;
  }

  let total = 0;
  let savings = 0;

  list.innerHTML = appState.cart.map(item => {
    const sub = item.price * item.qty;
    const oldSub = (item.oldPrice || item.price) * item.qty;
    total += sub;
    savings += Math.max(0, oldSub - sub);
    return `
      <div class="cart-row-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='${FALLBACK_PHONE_IMG}'" />
        <div class="cart-row-info">
          <small style="color:var(--cyan);font-weight:700;">${item.brand}</small>
          <h4>${item.name}</h4>
          <div style="font-weight:700;margin-top:2px;">${money(sub)}</div>
          <div class="qty-bar">
            <button class="qty-btn" onclick="changeCartQty('${item.key}', -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeCartQty('${item.key}', 1)">+</button>
            <button class="btn-text-action" style="margin-left:8px;font-size:0.75rem;" onclick="removeCartItem('${item.key}')">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("cartTotalPrice").textContent = money(total);
  document.getElementById("cartDiscountAmount").textContent = "-" + money(savings);
}

function toggleWish(id) {
  const phone = SMARTPHONES.find(p => p.id === id);
  if (!phone) return;
  if (appState.wishlist.includes(id)) {
    appState.wishlist = appState.wishlist.filter(x => x !== id);
    notify(`Removed ${phone.name} from wishlist`);
  } else {
    appState.wishlist.push(id);
    notify(`Added ${phone.name} to wishlist`);
  }
  saveAppState();
  updateWishlistDrawer();
  renderPhones();
}

function updateWishlistDrawer() {
  document.getElementById("wishlistCount").textContent = appState.wishlist.length;
  document.getElementById("wishlistDrawerCount").textContent = appState.wishlist.length;

  const list = document.getElementById("wishlistItemsList");
  if (!appState.wishlist.length) {
    list.innerHTML = `<p style="color:var(--muted);text-align:center;margin-top:36px;">No items saved in wishlist yet.</p>`;
    return;
  }

  list.innerHTML = appState.wishlist.map(id => {
    const p = SMARTPHONES.find(item => item.id === id);
    if (!p) return "";
    return `
      <div class="cart-row-item">
        <img src="${p.image}" alt="${p.name}" onerror="this.src='${FALLBACK_PHONE_IMG}'" />
        <div class="cart-row-info">
          <small style="color:var(--purple);font-weight:700;">${p.brand}</small>
          <h4>${p.name}</h4>
          <div style="font-weight:700;margin-bottom:8px;">${money(p.price)}</div>
          <div style="display:flex;gap:8px;">
            <button class="btn-outline-glow" onclick="addPhoneToCart(${p.id}, '${p.colors[0]}', '${p.storageOptions[0]}')">Add to Cart</button>
            <button class="btn-text-action" onclick="toggleWish(${p.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Product Details & Quick View Modal
function openPhoneDetails(id) {
  const phone = SMARTPHONES.find(p => p.id === id);
  if (!phone) return;

  let selectedColor = phone.colors[0];
  let selectedStorage = phone.storageOptions[0];
  const modal = document.getElementById("productModal");
  const body = document.getElementById("productModalBody");

  body.innerHTML = `
    <button class="modal-close" onclick="closeProductModal()">✕</button>
    <div class="detail-grid">
      <div>
        <img id="modalMainImg" class="main-detail-img" src="${phone.gallery[0]}" alt="${phone.name}" onerror="this.src='${FALLBACK_PHONE_IMG}'" />
        <div class="thumb-row">
          ${phone.gallery.map((gUrl, i) => `
            <button class="thumb-btn ${i === 0 ? "active" : ""}" onclick="switchModalThumb(this, '${gUrl}')">
              <img src="${gUrl}" alt="${phone.name} view ${i + 1}" onerror="this.src='${FALLBACK_PHONE_IMG}'" />
            </button>
          `).join("")}
        </div>
      </div>

      <div>
        <span class="eyebrow">${phone.brand} • ${phone.collections.join(" • ")}</span>
        <h2 style="font-family:var(--font-tech);font-size:1.55rem;margin-bottom:8px;">${phone.name}</h2>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
          <span class="price-now" style="font-size:1.4rem;">${money(phone.price)}</span>
          <span class="price-was">${money(phone.oldPrice)}</span>
          <span class="disc-badge">-${phone.discount}% OFF</span>
          <span class="phone-rating">★ ${phone.rating.toFixed(1)}</span>
        </div>

        <div class="variant-group">
          <span class="variant-label">Color Finish: <strong id="selectedColorText" style="color:var(--white);">${selectedColor}</strong></span>
          <div class="variant-opts" id="modalColorOpts">
            ${phone.colors.map((c, idx) => `
              <button class="var-chip ${idx === 0 ? "selected" : ""}" onclick="pickModalColor(this, '${c}')">${c}</button>
            `).join("")}
          </div>
        </div>

        <div class="variant-group">
          <span class="variant-label">Storage Capacity: <strong id="selectedStorageText" style="color:var(--white);">${selectedStorage}</strong></span>
          <div class="variant-opts" id="modalStorageOpts">
            ${phone.storageOptions.map((s, idx) => `
              <button class="var-chip ${idx === 0 ? "selected" : ""}" onclick="pickModalStorage(this, '${s}')">${s}</button>
            `).join("")}
          </div>
        </div>

        <table class="spec-table">
          <tr><td>RAM</td><td><strong>${phone.ram}</strong></td></tr>
          <tr><td>Display</td><td>${phone.display}</td></tr>
          <tr><td>Camera</td><td>${phone.camera}</td></tr>
          <tr><td>Battery</td><td>${phone.battery}</td></tr>
          <tr><td>Processor</td><td>${phone.processor}</td></tr>
          <tr><td>Operating System</td><td>${phone.os}</td></tr>
          <tr><td>Warranty</td><td>${phone.warranty}</td></tr>
          <tr><td>Delivery</td><td>${phone.shipping}</td></tr>
        </table>

        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-primary-neon" onclick="addPhoneToCart(${phone.id}, document.getElementById('selectedColorText').textContent, document.getElementById('selectedStorageText').textContent);closeProductModal();">Add to Cart</button>
          <button class="btn-secondary-neon" onclick="addPhoneToCart(${phone.id}, document.getElementById('selectedColorText').textContent, document.getElementById('selectedStorageText').textContent, true);closeProductModal();">Buy Now</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add("open");
}

function switchModalThumb(btn, url) {
  document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("modalMainImg").src = url;
}

function pickModalColor(btn, color) {
  document.querySelectorAll("#modalColorOpts .var-chip").forEach(c => c.classList.remove("selected"));
  btn.classList.add("selected");
  document.getElementById("selectedColorText").textContent = color;
}

function pickModalStorage(btn, storage) {
  document.querySelectorAll("#modalStorageOpts .var-chip").forEach(s => s.classList.remove("selected"));
  btn.classList.add("selected");
  document.getElementById("selectedStorageText").textContent = storage;
}

function closeProductModal() {
  document.getElementById("productModal").classList.remove("open");
}

function openDrawer(id) {
  document.getElementById("backdrop").classList.add("open");
  document.getElementById(id).classList.add("open");
}

function closeAllDrawers() {
  document.getElementById("backdrop").classList.remove("open");
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("wishlistDrawer").classList.remove("open");
  document.getElementById("mobileDrawer").classList.remove("open");
}

function resetAllFilters() {
  appState.filters = {
    search: "",
    brand: "All",
    category: "All",
    price: "All",
    ram: "All",
    storage: "All",
    color: "All",
    rating: 0,
    sort: "newest"
  };
  document.getElementById("catalogSearchInput").value = "";
  document.getElementById("headerSearchInput").value = "";
  document.getElementById("brandFilter").value = "All";
  document.getElementById("categoryFilter").value = "All";
  document.getElementById("priceFilter").value = "All";
  document.getElementById("ramFilter").value = "All";
  document.getElementById("storageFilter").value = "All";
  document.getElementById("colorFilter").value = "All";
  document.getElementById("ratingFilter").value = "0";
  document.getElementById("sortFilter").value = "newest";

  document.querySelectorAll(".c-pill").forEach(p => p.classList.toggle("active", p.dataset.collection === "All"));
  renderBrands();
  renderPhones();
  notify("All filters reset");
}

function runStatsCounters() {
  document.querySelectorAll(".counter").forEach(el => {
    const target = Number(el.dataset.target);
    let curr = 0;
    const step = Math.max(1, Math.ceil(target / 36));
    const t = setInterval(() => {
      curr += step;
      if (curr >= target) {
        el.textContent = target;
        clearInterval(t);
      } else {
        el.textContent = curr;
      }
    }, 30);
  });
}

function initHeroTilt() {
  const stage = document.getElementById("phone3dStage");
  const frame = document.getElementById("phone3dFrame");
  if (!stage || !frame) return;
  stage.addEventListener("mousemove", e => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
  });
  stage.addEventListener("mouseleave", () => {
    frame.style.transform = "rotateY(0deg) rotateX(0deg)";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.setAttribute("data-theme", appState.theme);
  renderBrands();
  renderPhones();
  renderAccessories();
  updateCartDrawer();
  updateWishlistDrawer();
  initHeroTilt();

  setTimeout(() => {
    document.getElementById("loaderScreen").classList.add("done");
    runStatsCounters();
  }, 650);

  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 24);
  });

  // Search Toggle & Live Search
  const searchBar = document.getElementById("headerSearchBar");
  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    searchBar.classList.toggle("open");
    if (searchBar.classList.contains("open")) document.getElementById("headerSearchInput").focus();
  });
  document.getElementById("searchCloseBtn").addEventListener("click", () => searchBar.classList.remove("open"));

  const applySearch = val => {
    appState.filters.search = val;
    document.getElementById("headerSearchInput").value = val;
    document.getElementById("catalogSearchInput").value = val;
    renderPhones();
  };
  document.getElementById("headerSearchInput").addEventListener("input", e => applySearch(e.target.value));
  document.getElementById("catalogSearchInput").addEventListener("input", e => applySearch(e.target.value));

  // Filter Select Listeners
  document.getElementById("brandFilter").addEventListener("change", e => {
    appState.filters.brand = e.target.value;
    renderBrands();
    renderPhones();
  });
  document.getElementById("categoryFilter").addEventListener("change", e => {
    appState.filters.category = e.target.value;
    document.querySelectorAll(".c-pill").forEach(p => p.classList.toggle("active", p.dataset.collection === e.target.value));
    renderPhones();
  });
  document.getElementById("priceFilter").addEventListener("change", e => { appState.filters.price = e.target.value; renderPhones(); });
  document.getElementById("ramFilter").addEventListener("change", e => { appState.filters.ram = e.target.value; renderPhones(); });
  document.getElementById("storageFilter").addEventListener("change", e => { appState.filters.storage = e.target.value; renderPhones(); });
  document.getElementById("colorFilter").addEventListener("change", e => { appState.filters.color = e.target.value; renderPhones(); });
  document.getElementById("ratingFilter").addEventListener("change", e => { appState.filters.rating = Number(e.target.value); renderPhones(); });
  document.getElementById("sortFilter").addEventListener("change", e => { appState.filters.sort = e.target.value; renderPhones(); });

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("resetTopBtn").addEventListener("click", resetAllFilters);

  // Collection Pills & Showcase Tiles
  document.querySelectorAll(".c-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".c-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      appState.filters.category = pill.dataset.collection;
      document.getElementById("categoryFilter").value = pill.dataset.collection;
      renderPhones();
    });
  });

  document.querySelectorAll(".showcase-tile").forEach(tile => {
    tile.addEventListener("click", () => {
      const col = tile.dataset.jumpCol;
      appState.filters.category = col;
      document.getElementById("categoryFilter").value = col;
      document.querySelectorAll(".c-pill").forEach(p => p.classList.toggle("active", p.dataset.collection === col));
      renderPhones();
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Header Brand Shortcuts (iPhone, Samsung, Xiaomi)
  document.querySelectorAll("[data-nav-brand]").forEach(link => {
    link.addEventListener("click", () => {
      const b = link.dataset.navBrand;
      appState.filters.brand = b;
      document.getElementById("brandFilter").value = b;
      renderBrands();
      renderPhones();
      closeAllDrawers();
    });
  });

  // Theme Toggle
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    appState.theme = appState.theme === "neon" ? "gold" : "neon";
    document.documentElement.setAttribute("data-theme", appState.theme);
    saveAppState();
    notify(`Switched to ${appState.theme === "neon" ? "Neon Cyberpunk" : "Gold Luxury"} theme`);
  });

  // Drawers & Mobile Menu
  document.getElementById("cartOpenBtn").addEventListener("click", () => openDrawer("cartDrawer"));
  document.getElementById("wishlistOpenBtn").addEventListener("click", () => openDrawer("wishlistDrawer"));
  document.getElementById("closeCartDrawer").addEventListener("click", closeAllDrawers);
  document.getElementById("closeWishlistDrawer").addEventListener("click", closeAllDrawers);
  document.getElementById("backdrop").addEventListener("click", closeAllDrawers);

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mobileDrawer").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  });
  document.getElementById("closeMobileDrawer").addEventListener("click", closeAllDrawers);
  document.querySelectorAll(".mobile-link").forEach(l => l.addEventListener("click", closeAllDrawers));

  // Demo Checkout
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!appState.cart.length) {
      notify("Your cart is empty");
      return;
    }
    appState.cart = [];
    saveAppState();
    updateCartDrawer();
    closeAllDrawers();
    notify("Demo checkout complete (no real payment processed).");
  });

  // Modal Backdrop Close
  document.getElementById("productModal").addEventListener("click", e => {
    if (e.target.id === "productModal") closeProductModal();
  });

  // Demo Auth Modal
  const authModal = document.getElementById("authModal");
  if (appState.user) document.getElementById("authBtnLabel").textContent = appState.user.name;
  document.getElementById("authOpenBtn").addEventListener("click", () => authModal.classList.add("open"));
  document.getElementById("closeAuthModal").addEventListener("click", () => authModal.classList.remove("open"));
  authModal.addEventListener("click", e => { if (e.target === authModal) authModal.classList.remove("open"); });

  let tabMode = "login";
  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      tabMode = tab.dataset.tab;
      document.getElementById("authNameWrap").style.display = tabMode === "register" ? "block" : "none";
      document.getElementById("authSubmitBtn").textContent = tabMode === "register" ? "Create Demo Account" : "Sign In (Demo)";
    });
  });

  document.getElementById("authForm").addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("authEmail").value.trim();
    const nameVal = document.getElementById("authName").value.trim();
    const display = (tabMode === "register" && nameVal) ? nameVal : email.split("@")[0];
    appState.user = { name: display, email };
    saveAppState();
    document.getElementById("authBtnLabel").textContent = display;
    authModal.classList.remove("open");
    notify(`Signed in as ${display} (Demo)`);
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => btn.parentElement.classList.toggle("active"));
  });

  // Contact & Newsletter Validation
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    e.target.reset();
    notify("Message submitted in demo mode.");
  });

  document.getElementById("newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const val = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    if (!valid) {
      notify("Please enter a valid email address.");
      return;
    }
    emailInput.value = "";
    notify("Subscribed to PHONE LUXE updates.");
  });
});
