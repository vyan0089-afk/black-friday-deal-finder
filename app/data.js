// DealHound's deals. Each deal was read by the agent on 27 Nov 2026 (~13:30 UTC)
// from the deals source named on it. Every price below is stated by that
// source; the discount is computed from the two prices, never typed by hand.
// verdict: NEW LOW (all-time low per the source), STRONG (deepest cut tracked
// this season), ROUTINE (a standard seasonal cut, not a record).

export const CHECKED = "2026-11-27T13:30:00Z";
export const CHECKED_LABEL = "27 Nov 2026, 13:30 UTC";

export const deals = [
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", price: 149, was: 249, url: "https://www.amazon.com/dp/B0FQFB8FMG", checked: CHECKED, source: "9to5Toys, 27 Nov", verdict: "NEW LOW", evidence: "All-time low — $100 off, lowest price ever tracked." },
  { id: "airpods-max-2", title: "Apple AirPods Max 2", store: "Amazon", category: "Audio", price: 419, was: 549, url: "https://www.amazon.com/dp/B0GSS4SGZR", checked: CHECKED, source: "9to5Toys, 27 Nov", verdict: "STRONG", evidence: "$130 off the list price, down again today." },
  { id: "beats-360", title: "Beats 360 Wireless Over-Ear Headphones", store: "Amazon", category: "Audio", price: 249, was: 349, url: "https://www.amazon.com/dp/B0HBZPBVQJ", checked: CHECKED, source: "9to5Toys, 27 Nov", verdict: "NEW LOW", evidence: "All-time low on the brand-new model." },
  { id: "sony-xm5", title: "Sony WH-1000XM5 Noise-Cancelling Headphones", store: "Best Buy", category: "Audio", price: 169.99, was: 399.99, url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$230 off — the deepest cut on this model this season." },
  { id: "airtag-2", title: "Apple AirTag 2 (1-Pack)", store: "Amazon", category: "Smart home", price: 18, was: 29, url: "https://www.amazon.com/dp/B0GJTFXNRX", checked: CHECKED, source: "MacRumors + CNN, 27 Nov", verdict: "NEW LOW", evidence: "New all-time low, $5 below the previous low." },
  { id: "airtag-2-4pack", title: "Apple AirTag 2 (4-Pack)", store: "Amazon", category: "Smart home", price: 79, was: 99, url: "https://www.amazon.com/dp/B0GJTXVN9Z", checked: CHECKED, source: "CNN Underscored, 27 Nov", verdict: "STRONG", evidence: "Back to its best discount to date — $20 per tag." },
  { id: "watch-se-3", title: "Apple Watch SE 3 40mm GPS", store: "Amazon", category: "Wearables", price: 179, was: 249, url: "https://www.amazon.com/dp/B0HJ9ZNRKT", checked: CHECKED, source: "MacRumors, 27 Nov", verdict: "NEW LOW", evidence: "Record low — first discount on this model this season." },
  { id: "watch-series-12", title: "Apple Watch Series 12 42mm GPS", store: "Amazon", category: "Wearables", price: 299, was: 399, url: "https://www.amazon.com/dp/B0HJB63G4M", checked: CHECKED, source: "MacRumors, 27 Nov", verdict: "NEW LOW", evidence: "All-time low, $100 off." },
  { id: "macbook-air-m5", title: "Apple MacBook Air 13-inch M5 (16GB/512GB)", store: "Amazon", category: "Laptops", price: 1049, was: 1299, url: "https://www.amazon.com/dp/B0GR1JTFP8", checked: CHECKED, source: "9to5Toys, 27 Nov", verdict: "STRONG", evidence: "$250 off the base M5 Air." },
  { id: "macbook-neo", title: "Apple MacBook Neo 256GB", store: "Best Buy", category: "Laptops", price: 599, was: 699, url: "https://www.bestbuy.com/product/13-inch-macbook-neo-apple-a18-pro-chip-with-6core-cpu-and-5core-gpu-8gb-memory-256gb-ssd-silver/JJGCQYXSYR", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$100 off, dropped lower again in the main event." },
  { id: "macbook-pro-m6", title: "Apple MacBook Pro 14-inch M6 (16GB/1TB)", store: "Amazon", category: "Laptops", price: 1749, was: 1999, url: "https://www.amazon.com/dp/B0HPGSTXXX", checked: CHECKED, source: "MacRumors, 27 Nov", verdict: "NEW LOW", evidence: "All-time low on the entry M6 Pro." },
  { id: "hp-omnibook-5", title: "HP Omnibook 5 14-inch 2K OLED Touchscreen Laptop", store: "Best Buy", category: "Laptops", price: 449.99, was: 799.99, url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$350 off the OLED touchscreen laptop." },
  { id: "tcl-s4cf-65", title: "TCL 65-inch S4CF Series 4K Fire TV", store: "Best Buy", category: "TVs", price: 229.99, was: 469.99, url: "https://www.bestbuy.com/product/tcl-65-s4cf-series-4k-uhd-hdr-smart-tv-with-fire-tv-2026/J36QYTHZVP/sku/6687112", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "Doorbuster — $240 off the 65-inch 4K set." },
  { id: "insignia-qf55", title: "Insignia 55-inch QF Series QLED 4K TV", store: "Best Buy", category: "TVs", price: 169.99, was: 399.99, url: "https://www.bestbuy.com/product/insignia-55-class-qf-series-qled-4k-uhd-smart-fire-tv/J2FPJK97F5/sku/6616640", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "Doorbuster — $230 off the 55-inch QLED." },
  { id: "tcl-qm8cg-55", title: "TCL 55-inch QM8CG SQD-Mini LED 4K TV", store: "Best Buy", category: "TVs", price: 599.99, was: 1999.99, url: "https://www.bestbuy.com/product/tcl-55-class-qm8cg-series-4k-uhd-hdr-sqd-mini-led-smart-tv-with-google-tv-2026/J36QYTQW9K/sku/6687116", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "70% off — the biggest cut on this board." },
  { id: "pixel-11", title: "Google Pixel 11 256GB", store: "Best Buy", category: "Phones", price: 699, was: 899, url: "https://www.bestbuy.com/product/google-pixel-11-256gb-unlocked-obsidian/J39TC82XS9/sku/6684444", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$200 off the new Pixel." },
  { id: "galaxy-s26-ultra", title: "Samsung Galaxy S26 Ultra 256GB", store: "Best Buy", category: "Phones", price: 950, was: 1400, url: "https://www.bestbuy.com/product/samsung-galaxy-s26-ultra-256gb-unlocked-black/JJGRF36YGZ", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$450 off the flagship." },
  { id: "dyson-v9", title: "Dyson V9 Motorbar Cordless Vacuum", store: "Walmart", category: "Home", price: 270, was: 600, url: "https://www.walmart.com/ip/Dyson-V9-Motorbar-Cordless-Vacuum-Nickel-New/21316966979", checked: CHECKED, source: "CNN Underscored, 27 Nov", verdict: "STRONG", evidence: "Same $270 at Amazon and Best Buy — the biggest home markdown." },
  { id: "dyson-v8", title: "Dyson V8 Cyclone Cordless Vacuum", store: "Amazon", category: "Home", price: 299, was: 449, url: "https://www.amazon.com/dp/B0GT28CSYM", checked: CHECKED, source: "CNN Underscored, 27 Nov", verdict: "STRONG", evidence: "Best-value Dyson at $299; $300 at Walmart and Dyson." },
  { id: "dyson-v12", title: "Dyson V12 Detect Slim Cordless Vacuum", store: "Walmart", category: "Home", price: 399.99, was: 729.99, url: "https://www.walmart.com/ip/Dyson-V12-Detect-Slim-Cordless-Vacuum-Yellow-Nickel-New-Newest-Gen/20092957067", checked: CHECKED, source: "Passionate Penny Pincher, 27 Nov", verdict: "STRONG", evidence: "$330 off, the lowest Dyson V12 price found." },
  { id: "shark-powerdetect", title: "Shark PowerDetect 2-in-1 Robot Vacuum and Mop", store: "Walmart", category: "Home", price: 499.99, was: 999.99, url: "https://www.walmart.com/ip/Shark-PowerDetect-2-in-1-Robot-Vacuum-Mop-NeverTouch-Pro-Base-60-Day-Auto-Mop-Wash-Dry-RV2820ZE/17286861230", checked: CHECKED, source: "TechWithAI2, 27 Nov", verdict: "STRONG", evidence: "Exactly half price — $500 off." },
  { id: "roomba-105", title: "iRobot Roomba 105 Robot Vacuum", store: "Walmart", category: "Home", price: 189, was: 299.99, url: "https://www.walmart.com/ip/iRobot-Roomba-105-Vac-Robot-Vacuum-Self-Charging-Dock-Intense-Power-Lifting-Suction-LiDAR-Navigation-Carpet-Hard-Floors-Cleans-Neat-Rows-Model-Q31202/15693016874", checked: CHECKED, source: "TechWithAI2, 27 Nov", verdict: "STRONG", evidence: "LiDAR robot vacuum, $111 off." },
  { id: "bissell-cleanview", title: "Bissell CleanView Max Lift-Off Upright Vacuum", store: "Walmart", category: "Home", price: 149.99, was: 199.99, url: "https://www.walmart.com/ip/Bissell-CleanView-Pet-Proven-Max-Lift-Off-Vacuum-Cleaner-1-Each/17007206672", checked: CHECKED, source: "TechWithAI2, 27 Nov", verdict: "ROUTINE", evidence: "25% off — a standard seasonal cut, not a record." },
  { id: "apple-pencil-usbc", title: "Apple Pencil (USB-C)", store: "Best Buy", category: "Accessories", price: 49, was: 79, url: "https://www.bestbuy.com/product/apple-pencil-usb-c-white/JJGCQXK6ZJ/sku/6534870", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "Lowest price of the year on the Pencil." },
  { id: "yale-assure-2", title: "Yale Assure Lock 2 with Wi-Fi", store: "Best Buy", category: "Smart home", price: 175, was: 300, url: "https://www.bestbuy.com/product/yale-assure-lock-2-smart-lock-wi-fi-deadbolt-with-touchscreen-keypad--fingerprint-access-black-suede/J7684KXPLY/sku/6554595", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "STRONG", evidence: "$125 off the smart lock." },
  { id: "google-home-speaker", title: "2026 Google Home Speaker", store: "Best Buy", category: "Smart home", price: 80, was: 100, url: "https://www.bestbuy.com/product/google-home-speaker-smart-speaker-with-gemini-for-home-voice-assistant-and-360-degree-sound-jade/J39TC8JG7R", checked: CHECKED, source: "9to5Toys, 26 Nov", verdict: "NEW LOW", evidence: "All-time low on the new speaker." },
];

// Same product, compared across stores — prices read from the same sources.
export const comparisons = [
  { product: "Dyson V9 Motorbar Cordless Vacuum", rows: [
    { store: "Amazon", price: 270 }, { store: "Best Buy", price: 270 }, { store: "Walmart", price: 270 } ],
    note: "Same price at all three stores — buy where you have membership or credit." },
  { product: "Apple AirPods Pro 3", rows: [
    { store: "Amazon", price: 149 }, { store: "Walmart", price: 149 }, { store: "Best Buy", price: 149.99 } ],
    note: "Amazon and Walmart tie at $149; Best Buy is $0.99 more." },
  { product: "Apple AirTag 2 (1-Pack)", rows: [
    { store: "Amazon", price: 18 }, { store: "Best Buy", price: 18 } ],
    note: "A tie at $18 — the all-time low at both stores." },
  { product: "Dyson V8 Cyclone Cordless Vacuum", rows: [
    { store: "Amazon", price: 299 }, { store: "Walmart", price: 300 }, { store: "Dyson", price: 300 } ],
    note: "Amazon is cheapest by $1." },
];

export const CATEGORIES = ["All", "Audio", "Wearables", "Laptops", "TVs", "Phones", "Home", "Smart home", "Accessories"];
export const STORES = ["All", "Amazon", "Best Buy", "Walmart"];

export function discountOf(d) { return Math.round((1 - d.price / d.was) * 100); }
export function saveOf(d) { return d.was - d.price; }
export function money(n) {
  return "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toFixed(2));
}
