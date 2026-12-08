/* =========================================================
   OLOV FOOD — menyu va sozlamalar (sayt + admin uchun umumiy)
   Admin paneldagi o'zgarishlar localStorage orqali shu qiymatlar
   ustiga yoziladi (pastdagi applyOverrides).
   ========================================================= */

// Rasmlar public/assets/img ichida. Topilmasa, Img komponenti Unsplash'dagi asl nusxasini yuklaydi.
export const img = (id) => `assets/img/${id}.jpg`;
export const remoteImg = (src) => {
  const m = /assets\/img\/(.+)\.jpg$/.exec(src || "");
  return m ? `https://images.unsplash.com/photo-${m[1]}?auto=format&fit=crop&w=640&h=640&q=75` : null;
};

export const CATEGORIES = [
  { id: "burger", name: "Burgerlar", icon: "🍔", img: img("1568901346375-23c9450c58cd") },
  { id: "pizza", name: "Pitsa", icon: "🍕", img: img("1628840042765-356cda07504e") },
  { id: "lavash", name: "Lavash", icon: "🌯", img: img("1626700051175-6818013e1d4f") },
  { id: "chicken", name: "Tovuq", icon: "🍗", img: img("1567620832903-9fc6debc209f") },
  { id: "hotdog", name: "Hot-dog", icon: "🌭", img: img("1541214113241-21578d2d9b62") },
  { id: "snack", name: "Sneklar", icon: "🍟", img: img("1573080496219-bb080dd4f877") },
  { id: "drink", name: "Ichimlik", icon: "🥤", img: img("1622483767028-3f66f32aef97") },
  { id: "dessert", name: "Desert", icon: "🍩", img: img("1551024601-bec78aea704b") },
];
export const catIcon = (cat) => (CATEGORIES.find((c) => c.id === cat) || { icon: "🍔" }).icon;
export const catName = (cat) => (CATEGORIES.find((c) => c.id === cat) || { name: cat }).name;

// Kategoriya bo'yicha qo'shimcha tanlovlar (taom oynasida chiqadi)
export const OPTIONS = {
  burger: {
    sizes: [{ id: "std", name: "Oddiy", add: 0 }, { id: "xl", name: "XL (+1 kotlet)", add: 14000 }],
    extras: [{ id: "cheese", name: "Qo'shimcha cheddar", add: 4000 }, { id: "jalapeno", name: "Jalapeño", add: 3000 }, { id: "bacon", name: "Mol bekoni", add: 7000 }, { id: "egg", name: "Tuxum", add: 3000 }],
  },
  pizza: {
    sizes: [{ id: "25", name: "25 sm", add: -12000 }, { id: "30", name: "30 sm", add: 0 }, { id: "35", name: "35 sm", add: 16000 }],
    extras: [{ id: "cheese", name: "Pishloqli bort", add: 9000 }, { id: "mush", name: "Qo'ziqorin", add: 5000 }, { id: "olive", name: "Zaytun", add: 4000 }],
  },
  lavash: {
    sizes: [{ id: "std", name: "Oddiy", add: 0 }, { id: "big", name: "Katta", add: 8000 }],
    extras: [{ id: "cheese", name: "Pishloq", add: 4000 }, { id: "spicy", name: "Achchiq sous", add: 0 }, { id: "fries", name: "Ichida fri", add: 3000 }],
  },
  chicken: { extras: [{ id: "garlic", name: "Sarimsoqli sous", add: 3000 }, { id: "bbq", name: "BBQ sous", add: 3000 }, { id: "cheese", name: "Pishloqli sous", add: 4000 }] },
  hotdog: { extras: [{ id: "cheese", name: "Pishloq", add: 3000 }, { id: "onion", name: "Qovurilgan piyoz", add: 2000 }] },
  snack: { sizes: [{ id: "m", name: "O'rta", add: 0 }, { id: "l", name: "Katta", add: 6000 }], extras: [{ id: "ketchup", name: "Ketchup", add: 2000 }, { id: "cheese", name: "Pishloqli sous", add: 4000 }] },
  drink: { sizes: [{ id: "s", name: "0.5 L", add: 0 }, { id: "l", name: "1 L", add: 6000 }], extras: [{ id: "ice", name: "Muz bilan", add: 0 }] },
  dessert: {},
};

// badge: "hit" | "new" | "hot"
export const DEFAULT_PRODUCTS = [
  { id: "burger-classic", cat: "burger", name: "Classic Burger", desc: "Mol go'shti kotleti, cheddar, pomidor, salat bargi va OLOV sousi.", price: 32000, weight: "260 g", kcal: 610, rating: 4.8, badge: "hit", img: img("1568901346375-23c9450c58cd") },
  { id: "burger-double", cat: "burger", name: "Olov Double", desc: "Ikki qavat mol go'shti, ikki barobar cheddar, karamellangan piyoz.", price: 48000, weight: "380 g", kcal: 940, rating: 4.9, badge: "hit", img: img("1553979459-d2229ba7433b") },
  { id: "burger-bbq", cat: "burger", name: "BBQ Bacon Burger", desc: "Dudlangan mol bekoni, BBQ sousi, piyoz halqalari va cheddar.", price: 44000, weight: "320 g", kcal: 820, rating: 4.7, badge: "new", img: img("1550547660-d9450f859349") },
  { id: "burger-chicken", cat: "burger", name: "Crispy Chicken", desc: "Qarsildoq tovuq filesi, kole-slou va sarimsoqli mayonez.", price: 36000, weight: "280 g", kcal: 640, rating: 4.6, img: img("1606755962773-d324e0a13086") },
  { id: "burger-fire", cat: "burger", name: "Fire Burger", desc: "Jalapeño, chili sousi va pepper jack pishlog'i. Faqat jasurlar uchun!", price: 42000, weight: "300 g", kcal: 720, rating: 4.8, badge: "hot", img: img("1571091718767-18b5b1457add") },

  { id: "pizza-pepperoni", cat: "pizza", name: "Pepperoni", desc: "Mol pepperonisi, mozzarella va firma pomidor sousi.", price: 69000, weight: "30 sm", kcal: 1680, rating: 4.9, badge: "hit", img: img("1628840042765-356cda07504e") },
  { id: "pizza-margarita", cat: "pizza", name: "Margarita", desc: "Mozzarella, pomidor va yangi rayhon. Klassika.", price: 55000, weight: "30 sm", kcal: 1420, rating: 4.7, img: img("1574071318508-1cdbab80d002") },
  { id: "pizza-4cheese", cat: "pizza", name: "4 Pishloq", desc: "Mozzarella, cheddar, parmezan va dor blyu.", price: 74000, weight: "30 sm", kcal: 1760, rating: 4.8, badge: "new", img: img("1513104890138-7c749659a591") },

  { id: "lavash-classic", cat: "lavash", name: "Lavash Classic", desc: "Mol go'shti, pomidor, bodring, chips va maxfiy sous.", price: 34000, weight: "350 g", kcal: 690, rating: 4.8, badge: "hit", img: img("1626700051175-6818013e1d4f") },
  { id: "lavash-cheese", cat: "lavash", name: "Pishloqli Lavash", desc: "Tovuq go'shti, ikki xil pishloq va sarimsoqli sous.", price: 37000, weight: "370 g", kcal: 740, rating: 4.7, img: img("1529006557810-274b9b2fc783") },
  { id: "shaurma", cat: "lavash", name: "Shaurma Olov", desc: "Grilda pishgan tovuq, tandir noni, qizil karam va sous.", price: 30000, weight: "320 g", kcal: 580, rating: 4.6, img: img("1561651823-34feb02250e4") },

  { id: "wings-hot", cat: "chicken", name: "Achchiq Qanotchalar", desc: "8 dona buffalo qanotchalar, sarimsoqli sous bilan.", price: 45000, weight: "8 dona", kcal: 760, rating: 4.8, badge: "hot", img: img("1567620832903-9fc6debc209f") },
  { id: "strips", cat: "chicken", name: "Tovuq Strips", desc: "6 dona qarsildoq tovuq bo'lakchalari va BBQ sousi.", price: 38000, weight: "6 dona", kcal: 540, rating: 4.7, img: img("1562967914-608f82629710") },
  { id: "bucket", cat: "chicken", name: "Olov Bucket", desc: "12 bo'lak qovurilgan tovuq — butun oila uchun.", price: 115000, weight: "12 dona", kcal: 2400, rating: 4.9, badge: "new", img: img("1626082927389-6cd097cdc6ec") },

  { id: "hotdog-classic", cat: "hotdog", name: "Classic Hot-dog", desc: "Mol sosiskasi, xantal, ketchup va qovurilgan piyoz.", price: 22000, weight: "200 g", kcal: 420, rating: 4.5, img: img("1541214113241-21578d2d9b62") },
  { id: "hotdog-cheese", cat: "hotdog", name: "Cheese Dog", desc: "Mol sosiskasi, eritilgan cheddar va jalapeño.", price: 26000, weight: "230 g", kcal: 510, rating: 4.6, badge: "new", img: img("1619740455993-9e612b1af08a") },

  { id: "fries", cat: "snack", name: "Kartoshka Fri", desc: "Oltin rangli, qarsildoq, dengiz tuzi bilan.", price: 16000, weight: "180 g", kcal: 380, rating: 4.8, badge: "hit", img: img("1573080496219-bb080dd4f877") },
  { id: "nuggets", cat: "snack", name: "Naggets", desc: "9 dona tovuq naggetsi, ikki xil sous bilan.", price: 24000, weight: "9 dona", kcal: 450, rating: 4.6, img: img("1562967916-eb82221dfb92") },
  { id: "onion-rings", cat: "snack", name: "Piyoz Halqalari", desc: "Xamirda qovurilgan qarsildoq piyoz halqalari.", price: 18000, weight: "150 g", kcal: 360, rating: 4.5, img: img("1639024471283-03518883512d") },

  { id: "cola", cat: "drink", name: "Coca-Cola", desc: "Muzdek salqin klassika.", price: 9000, weight: "0.5 L", kcal: 210, rating: 4.9, img: img("1622483767028-3f66f32aef97") },
  { id: "lemonade", cat: "drink", name: "Uy Limonadi", desc: "Limon, yalpiz va zanjabil. Tabiiy, shakarsiz.", price: 15000, weight: "0.4 L", kcal: 60, rating: 4.7, badge: "new", img: img("1621263764928-df1444c5e859") },
  { id: "milkshake", cat: "drink", name: "Milksheyk", desc: "Vanil, shokolad yoki qulupnay — tanlov sizda.", price: 22000, weight: "0.4 L", kcal: 480, rating: 4.8, img: img("1572490122747-3968b75cc699") },

  { id: "donut", cat: "dessert", name: "Donat", desc: "Shokolad glazuri va rang-barang sepma bilan.", price: 12000, weight: "1 dona", kcal: 300, rating: 4.6, img: img("1551024601-bec78aea704b") },
  { id: "cheesecake", cat: "dessert", name: "Cheesecake", desc: "Nyu-York uslubidagi cheesecake, rezavor sousi bilan.", price: 25000, weight: "150 g", kcal: 420, rating: 4.8, img: img("1533134242443-d4fd215305ad") },
];

// Kombo yig'uvchi: har guruhdan bittadan tanlanadi, jami narxdan chegirma
export const COMBO = {
  discount: 15,
  groups: [
    { id: "main", name: "Asosiy", items: ["burger-classic", "burger-double", "burger-fire", "lavash-classic", "hotdog-cheese"] },
    { id: "side", name: "Gazak", items: ["fries", "nuggets", "onion-rings"] },
    { id: "drink", name: "Ichimlik", items: ["cola", "lemonade", "milkshake"] },
  ],
};

export const DEFAULT_PROMO_CODES = {
  OLOV10: { type: "percent", value: 10, label: "−10%" },
  FIRE20: { type: "percent", value: 20, label: "−20%", min: 200000 },
  BEPUL: { type: "delivery", label: "Bepul yetkazish" },
};
export const PROMO_CODES = { ...DEFAULT_PROMO_CODES };

export const DEFAULT_DELIVERY = { fee: 12000, freeFrom: 150000, minOrder: 30000 };
export const DELIVERY = { ...DEFAULT_DELIVERY };

// Yangi buyurtmalar bot serveri (Cloudflare Worker, bot/ papkasi) orqali egasining Telegram chatiga boradi.
// Bot kaliti saytda YO'Q — u faqat Worker sirlarida saqlanadi. api — Worker manzili (bo'sh bo'lsa, yuborilmaydi).
export const TELEGRAM = { api: "https://olov-food-bot.opus-market-api.workers.dev", username: "olovfoodbot" };

// Olov Bonus: har buyurtmadan keshbek; bonus bilan buyurtmaning ko'pi bilan maxShare foizini to'lash mumkin
export const BONUS = { rate: 5, maxShare: 50 };

// Omad g'ildiragi — kuniga bir marta. weight: tushish ehtimoli (kattasi — tez-tez tushadi)
export const WHEEL_PRIZES = [
  { label: "−5%", type: "promo", code: "OMAD5", weight: 22 },
  { label: "+3 000", sub: "bonus", type: "bonus", value: 3000, weight: 20 },
  { label: "Bepul", sub: "yetkazish", type: "promo", code: "OMADYOL", weight: 14 },
  { label: "−10%", type: "promo", code: "OMAD10", weight: 12 },
  { label: "+5 000", sub: "bonus", type: "bonus", value: 5000, weight: 14 },
  { label: "−15%", type: "promo", code: "OMAD15", weight: 5 },
  { label: "+10 000", sub: "bonus", type: "bonus", value: 10000, weight: 5 },
  { label: "−7%", type: "promo", code: "OMAD7", weight: 8 },
];
// G'ildirak kodlari admin promokodlaridan alohida — admin ro'yxatini o'zgartirsa ham ishlayveradi
export const WHEEL_PROMOS = {
  OMAD5: { type: "percent", value: 5, label: "−5% (omad)" },
  OMAD7: { type: "percent", value: 7, label: "−7% (omad)" },
  OMAD10: { type: "percent", value: 10, label: "−10% (omad)" },
  OMAD15: { type: "percent", value: 15, label: "−15% (omad)" },
  OMADYOL: { type: "delivery", label: "Bepul yetkazish (omad)" },
};

// Qishki mavsum: from..until oralig'ida sayt qishki ko'rinishda, sale'dagi taomlar arzonlashadi,
// codes — mavsum promokodlari (admin ro'yxatidan alohida, xuddi g'ildirak kodlaridek)
export const SEASON = {
  from: "2026-12-01T00:00:00+05:00",
  until: "2027-01-08T00:00:00+05:00",
  newYear: "2027-01-01T00:00:00+05:00",
  sale: { bucket: 25, "pizza-pepperoni": 20, "burger-double": 20, "wings-hot": 15, milkshake: 30, cheesecake: 25 },
  codes: {
    YANGIYIL: { type: "percent", value: 25, label: "−25% Yangi yil", min: 200000 },
    QISH15: { type: "percent", value: 15, label: "−15% qishki" },
    QORBOBO: { type: "delivery", label: "Bepul yetkazish (Qorbobo)" },
  },
};
export const seasonOn = (now = Date.now()) => now >= Date.parse(SEASON.from) && now < Date.parse(SEASON.until);

// open/close: "HH:MM"; yopilish vaqti ochilishdan kichik bo'lsa — yarim tundan keyin yopiladi
// region — xaritadagi viloyat (src/shared/uzmap.js dagi id), lat/lon — xaritadagi nuqta
export const BRANCHES = [
  { id: "markaz", name: "OLOV Markaz", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Markaz", address: "Amir Temur ko'chasi, 1", phone: "+998 90 123 45 67", open: "10:00", close: "03:00", lat: 41.3111, lon: 69.2797, perks: ["Ochiq oshxona", "Drive-thru", "Wi-Fi"] },
  { id: "chilonzor", name: "OLOV Chilonzor", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Chilonzor", address: "Bunyodkor shoh ko'chasi, 42", phone: "+998 90 123 45 68", open: "09:00", close: "02:00", lat: 41.2756, lon: 69.2034, perks: ["Bolalar burchagi", "Avtoturargoh"] },
  { id: "sergeli", name: "OLOV Sergeli", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Sergeli", address: "Yangi Sergeli ko'chasi, 7", phone: "+998 90 123 45 69", open: "10:00", close: "00:00", lat: 41.2264, lon: 69.2186, perks: ["Yozgi terassa"] },
  { id: "yunusobod", name: "OLOV Yunusobod", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Yunusobod", address: "Amir Temur shoh ko'chasi, 108", phone: "+998 90 123 45 70", open: "10:00", close: "02:00", lat: 41.3640, lon: 69.2870, perks: ["Drive-thru", "Wi-Fi"] },
  { id: "ulugbek", name: "OLOV Mirzo Ulug'bek", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Mirzo Ulug'bek", address: "Buyuk Ipak Yo'li ko'chasi, 63", phone: "+998 90 123 45 71", open: "10:00", close: "01:00", lat: 41.3340, lon: 69.3350, perks: ["Avtoturargoh"] },
  { id: "yakkasaroy", name: "OLOV Yakkasaroy", region: "toshkent", city: "Toshkent", area: "Toshkent sh., Yakkasaroy", address: "Shota Rustaveli ko'chasi, 22", phone: "+998 90 123 45 72", open: "10:00", close: "00:00", lat: 41.2900, lon: 69.2600, perks: ["Wi-Fi"] },
  { id: "chirchiq", name: "OLOV Chirchiq", region: "toshvil", city: "Chirchiq", area: "Toshkent viloyati, Chirchiq", address: "Amir Temur ko'chasi, 40", phone: "+998 90 123 45 73", open: "10:00", close: "23:00", lat: 41.4689, lon: 69.5822, perks: ["Avtoturargoh"] },
  { id: "olmaliq", name: "OLOV Olmaliq", region: "toshvil", city: "Olmaliq", area: "Toshkent viloyati, Olmaliq", address: "Navoiy ko'chasi, 15", phone: "+998 90 123 45 74", open: "10:00", close: "23:00", lat: 40.8447, lon: 69.5983, perks: ["Bolalar burchagi"] },
  { id: "samarqand", name: "OLOV Registon", region: "samarqand", city: "Samarqand", area: "Samarqand, Registon", address: "Registon ko'chasi, 12", phone: "+998 90 123 45 75", open: "09:00", close: "01:00", lat: 39.6548, lon: 66.9757, perks: ["Yozgi terassa", "Wi-Fi"] },
  { id: "samarqand2", name: "OLOV Universitet", region: "samarqand", city: "Samarqand", area: "Samarqand, Universitet xiyoboni", address: "Universitet xiyoboni, 5", phone: "+998 90 123 45 76", open: "10:00", close: "00:00", lat: 39.6600, lon: 66.9400, perks: ["Talabalar uchun chegirma"] },
  { id: "buxoro", name: "OLOV Buxoro", region: "buxoro", city: "Buxoro", area: "Buxoro", address: "Navoiy shoh ko'chasi, 18", phone: "+998 90 123 45 77", open: "10:00", close: "00:00", lat: 39.7747, lon: 64.4286, perks: ["Yozgi terassa"] },
  { id: "andijon", name: "OLOV Andijon", region: "andijon", city: "Andijon", area: "Andijon", address: "Bobur shoh ko'chasi, 21", phone: "+998 90 123 45 78", open: "10:00", close: "00:00", lat: 40.7821, lon: 72.3442, perks: ["Drive-thru"] },
  { id: "asaka", name: "OLOV Asaka", region: "andijon", city: "Asaka", area: "Andijon viloyati, Asaka", address: "Amir Temur ko'chasi, 9", phone: "+998 90 123 45 79", open: "10:00", close: "23:00", lat: 40.6415, lon: 72.2387, perks: ["Avtoturargoh"] },
  { id: "fargona", name: "OLOV Farg'ona", region: "fargona", city: "Farg'ona", area: "Farg'ona", address: "Al-Farg'oniy ko'chasi, 30", phone: "+998 90 123 45 80", open: "10:00", close: "00:00", lat: 40.3864, lon: 71.7864, perks: ["Wi-Fi", "Bolalar burchagi"] },
  { id: "qoqon", name: "OLOV Qo'qon", region: "fargona", city: "Qo'qon", area: "Farg'ona viloyati, Qo'qon", address: "Istiqlol ko'chasi, 14", phone: "+998 90 123 45 81", open: "10:00", close: "23:00", lat: 40.5286, lon: 70.9425, perks: ["Yozgi terassa"] },
  { id: "namangan", name: "OLOV Namangan", region: "namangan", city: "Namangan", area: "Namangan", address: "Uychi ko'chasi, 11", phone: "+998 90 123 45 82", open: "10:00", close: "00:00", lat: 40.9983, lon: 71.6726, perks: ["Wi-Fi"] },
  { id: "qarshi", name: "OLOV Qarshi", region: "qashqa", city: "Qarshi", area: "Qashqadaryo, Qarshi", address: "Islom Karimov ko'chasi, 25", phone: "+998 90 123 45 83", open: "10:00", close: "23:00", lat: 38.8606, lon: 65.7891, perks: ["Avtoturargoh"] },
  { id: "termiz", name: "OLOV Termiz", region: "surxon", city: "Termiz", area: "Surxondaryo, Termiz", address: "At-Termiziy ko'chasi, 8", phone: "+998 90 123 45 84", open: "10:00", close: "23:00", lat: 37.2242, lon: 67.2783, perks: ["Yozgi terassa"] },
  { id: "urganch", name: "OLOV Urganch", region: "xorazm", city: "Urganch", area: "Xorazm, Urganch", address: "Al-Xorazmiy ko'chasi, 16", phone: "+998 90 123 45 85", open: "10:00", close: "23:00", lat: 41.5500, lon: 60.6333, perks: ["Wi-Fi"] },
  { id: "nukus", name: "OLOV Nukus", region: "qoraqalpoq", city: "Nukus", area: "Qoraqalpog'iston, Nukus", address: "Do'stlik guzari, 4", phone: "+998 90 123 45 86", open: "10:00", close: "23:00", lat: 42.4600, lon: 59.6100, perks: ["Avtoturargoh"] },
  { id: "navoiy", name: "OLOV Navoiy", region: "navoiy", city: "Navoiy", area: "Navoiy", address: "G'alaba shoh ko'chasi, 19", phone: "+998 90 123 45 87", open: "10:00", close: "23:00", lat: 40.0844, lon: 65.3792, perks: ["Drive-thru"] },
  { id: "jizzax", name: "OLOV Jizzax", region: "jizzax", city: "Jizzax", area: "Jizzax", address: "Sharof Rashidov ko'chasi, 6", phone: "+998 90 123 45 88", open: "10:00", close: "23:00", lat: 40.1158, lon: 67.8422, perks: ["Avtoturargoh"] },
  { id: "guliston", name: "OLOV Guliston", region: "sirdaryo", city: "Guliston", area: "Sirdaryo, Guliston", address: "Birlik ko'chasi, 3", phone: "+998 90 123 45 89", open: "10:00", close: "23:00", lat: 40.4897, lon: 68.7842, perks: ["Wi-Fi"] },
];

export const REVIEWS = [
  { name: "Aziz R.", area: "Chilonzor", stars: 5, dish: "burger-double", text: "Toshkentdagi eng shirali burger! Olov Double'ni bir marta yeb ko'rgandan keyin boshqasiga qaramayman." },
  { name: "Madina K.", area: "Yunusobod", stars: 5, dish: "pizza-pepperoni", text: "25 daqiqada yetib keldi, pitsa hali issiq edi. Payme orqali to'lash juda qulay." },
  { name: "Jasur T.", area: "Mirzo Ulug'bek", stars: 5, dish: "wings-hot", text: "Achchiq qanotchalar — ofisdagi hamma uchun har juma kuni buyurtma qilamiz. Sous zo'r!" },
  { name: "Dilnoza A.", area: "Sergeli", stars: 4, dish: "lavash-cheese", text: "Pishloqli lavash juda to'yimli. Faqat ba'zan kuryer biroz kechikadi, lekin taom baribir issiq." },
  { name: "Sardor M.", area: "Yakkasaroy", stars: 5, dish: "bucket", text: "Oilaviy kechaga Olov Bucket oldik — bolalar xursand. Kombo yig'ish funksiyasi juda qulay ekan." },
  { name: "Kamola U.", area: "Shayxontohur", stars: 5, dish: "milkshake", text: "Milksheyk qalin va mazali, desertlar ham yaxshi. Omad g'ildiragidan −10% yutdim 😄" },
  { name: "Otabek N.", area: "Olmazor", stars: 5, dish: "burger-fire", text: "Fire Burger haqiqatan ham olovdek! Achchiqni yaxshi ko'radiganlarga tavsiya qilaman." },
  { name: "Nilufar S.", area: "Mirobod", stars: 4, dish: "fries", text: "Fri har doim qarsildoq. Bonus tizimi yoqdi — har buyurtmadan keshbek tushib turadi." },
];
export const RATING = { avg: 4.9, count: 2340, dist: [86, 9, 3, 1, 1] }; // 5★ dan 1★ gacha, foizda

export const PAY_LOGOS = {
  click: "assets/pay/click.svg",
  payme: "assets/pay/payme.png",
  uzum: "assets/pay/uzum.png",
  uzcard: "assets/pay/uzcard.svg",
  humo: "assets/pay/humo.png",
  visa: "assets/pay/visa.png",
  mastercard: "assets/pay/mastercard.png",
};
export const LOGO_NAMES = { click: "Click", payme: "Payme", uzum: "Uzum", uzcard: "Uzcard", humo: "Humo", visa: "Visa", mastercard: "Mastercard" };

export const PAY_METHODS = [
  { id: "click", name: "Click", note: "Click ilovasi orqali", logos: ["click"] },
  { id: "payme", name: "Payme", note: "Payme ilovasi orqali", logos: ["payme"] },
  { id: "uzum", name: "Uzum Bank", note: "Uzum ilovasi orqali", logos: ["uzum"] },
  { id: "card", name: "Bank karta", note: "Uzcard · Humo · Visa · Mastercard", logos: ["uzcard", "humo", "visa", "mastercard"] },
  { id: "cash", name: "Naqd pul", note: "Kuryerga to'lash", logos: [] },
];

export const ORDER_FLOW = ["new", "cooking", "delivering", "done"];

// deal.mode: "auto" — har kuni boshqa taom, "fixed" — admin tanlagan taom (deal.id), "off" — o'chirilgan
export const DEFAULT_SETTINGS = {
  autoStatus: false, // demo rejim: holat vaqt bilan o'zi siljiydi. Haqiqiy buyurtmalarda o'chiq — holatni admin belgilaydi
  phone: "+998 90 123 45 67",
  open: "10:00",
  close: "03:00",
  announce: "🛵 30 daqiqada yetkazamiz · 150 000 so'mdan bepul",
  deal: { mode: "auto", id: null, percent: 20 },
  tips: true,
};
export const SETTINGS = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));

// Kuryerga choy puli variantlari (so'm)
export const TIP_OPTIONS = [0, 3000, 5000, 10000];

// Admin "Saytga chiqarish" tugmasi shu repoga config.json yozadi
export const GITHUB = { owner: "Javohir877", repo: "OLOV-FOOD", branch: "main", path: "config.json" };
