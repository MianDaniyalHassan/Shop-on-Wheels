// Demo data for the Shop on Wheels prototype.
// Technicians, shops and reviews are sample content for a class demo, not real people.

export const ISSUES = [
  { id: "screen", label: "Screen", long: "Cracked or dead screen", base: 3200 },
  { id: "battery", label: "Battery", long: "Battery drains fast", base: 2400 },
  { id: "charging", label: "Charging", long: "Won't charge / loose port", base: 1500 },
  { id: "water", label: "Water damage", long: "Phone got wet", base: 2600 },
  { id: "camera", label: "Camera", long: "Blurry or broken camera", base: 2800 },
  { id: "audio", label: "Speaker / mic", long: "No sound or mic not working", base: 1400 },
  { id: "software", label: "Software", long: "Slow, stuck or won't start", base: 1000 },
  { id: "back", label: "Back glass", long: "Cracked back panel", base: 1900 },
];

export const AREAS = ["Hafeez Center", "Hall Road", "Johar Town", "DHA", "Gulberg", "Model Town", "Township", "Iqbal Town"];

// Price multiplier by phone tier
export const MODELS = [
  { id: "infinix-hot", label: "Infinix Hot 40", tier: 1 },
  { id: "tecno-spark", label: "Tecno Spark 20", tier: 1 },
  { id: "redmi-13", label: "Redmi 13C", tier: 1 },
  { id: "samsung-a15", label: "Samsung Galaxy A15", tier: 1.25 },
  { id: "samsung-a35", label: "Samsung Galaxy A35", tier: 1.25 },
  { id: "vivo-y", label: "Vivo Y36", tier: 1.25 },
  { id: "oppo-a", label: "Oppo A78", tier: 1.25 },
  { id: "iphone-11", label: "iPhone 11", tier: 1.8 },
  { id: "iphone-13", label: "iPhone 13", tier: 2 },
  { id: "iphone-15", label: "iPhone 15", tier: 2.3 },
  { id: "samsung-s23", label: "Samsung Galaxy S23", tier: 2.2 },
];

export const VISITS = [
  { id: "shop", label: "Shop visit", note: "You take the phone to the shop", fee: 100, share: "70% of bookings" },
  { id: "home", label: "Home visit", note: "Technician comes to you", fee: 200, share: "20%" },
  { id: "urgent", label: "Urgent", note: "Late night, within 2 hours", fee: 300, share: "8%" },
  { id: "eid", label: "Eid / closed day", note: "When markets are closed", fee: 400, share: "2%" },
];

export const PARTS = [
  { id: "compatible", label: "Tested compatible part", note: "Checked before fitting", mult: 1 },
  { id: "original", label: "Original part", note: "Genuine brand part", mult: 1.45 },
];

const r = (name, rating, text, ago) => ({ name, rating, text, ago });

export const TECHNICIANS = [
  {
    id: "t1", name: "Usman Tariq", initials: "UT", shop: "Tariq Mobile Care", area: "Hafeez Center", km: 2.1,
    rating: 4.8, reviews: 126, years: 9, warranty: 90, priceMult: 1.05, next: "Today, 4:00 pm",
    since: "Jan 2026", specialties: ["screen", "battery", "back"],
    issues: ["screen", "battery", "charging", "camera", "back", "software"],
    reviewList: [
      r("Hamza", 5, "Screen changed in 40 minutes, price was exactly what the app showed.", "2 days ago"),
      r("Ayesha", 5, "Showed me the old part and the new one before fitting. Felt safe.", "1 week ago"),
      r("Bilal", 4, "Good work, had to wait 15 minutes past my slot.", "3 weeks ago"),
    ],
  },
  {
    id: "t2", name: "Fatima Noor", initials: "FN", shop: "Noor Phone Lab", area: "Johar Town", km: 1.4,
    rating: 4.9, reviews: 88, years: 6, warranty: 60, priceMult: 1.1, next: "Today, 6:00 pm",
    since: "Feb 2026", specialties: ["software", "water", "charging"],
    issues: ["screen", "battery", "charging", "water", "audio", "software"],
    reviewList: [
      r("Sana", 5, "Recovered my phone after it fell in water. Explained everything clearly.", "4 days ago"),
      r("Ali", 5, "Came home on time, fixed the charging port on the spot.", "2 weeks ago"),
    ],
  },
  {
    id: "t3", name: "Imran Butt", initials: "IB", shop: "Butt Cellular", area: "Hall Road", km: 4.6,
    rating: 4.6, reviews: 203, years: 14, warranty: 30, priceMult: 0.9, next: "Tomorrow, 11:00 am",
    since: "Jan 2026", specialties: ["screen", "charging", "audio"],
    issues: ["screen", "battery", "charging", "camera", "audio", "back", "software"],
    reviewList: [
      r("Usama", 5, "Cheapest quote I found and it was honest.", "5 days ago"),
      r("Mehak", 4, "Busy shop but the repair was fine.", "1 month ago"),
    ],
  },
  {
    id: "t4", name: "Ahmed Raza", initials: "AR", shop: "Raza Repairs", area: "DHA", km: 3.2,
    rating: 4.7, reviews: 64, years: 7, warranty: 90, priceMult: 1.2, next: "Today, 5:00 pm",
    since: "Mar 2026", specialties: ["camera", "screen", "back"],
    issues: ["screen", "battery", "camera", "water", "back", "software"],
    reviewList: [
      r("Zara", 5, "iPhone camera fixed with an original part, worth it.", "1 week ago"),
      r("Hassan", 4, "A bit pricey but 90 days warranty.", "2 weeks ago"),
    ],
  },
  {
    id: "t5", name: "Kashif Ali", initials: "KA", shop: "Gulberg Gadget Fix", area: "Gulberg", km: 2.8,
    rating: 4.5, reviews: 51, years: 5, warranty: 60, priceMult: 1.0, next: "Tomorrow, 10:00 am",
    since: "Mar 2026", specialties: ["battery", "charging"],
    issues: ["battery", "charging", "audio", "software"],
    reviewList: [
      r("Nimra", 5, "New battery, phone lasts all day again.", "6 days ago"),
      r("Faizan", 4, "Fair price, simple booking.", "3 weeks ago"),
    ],
  },
  {
    id: "t6", name: "Sadia Malik", initials: "SM", shop: "Malik Mobile Studio", area: "Model Town", km: 5.3,
    rating: 4.8, reviews: 72, years: 8, warranty: 60, priceMult: 1.0, next: "Today, 7:00 pm",
    since: "Feb 2026", specialties: ["screen", "water"],
    issues: ["screen", "battery", "charging", "water", "camera", "audio"],
    reviewList: [
      r("Rida", 5, "Very careful with my phone and explained the warranty.", "3 days ago"),
      r("Omer", 5, "Home visit was smooth, paid cash after.", "2 weeks ago"),
    ],
  },
  {
    id: "t7", name: "Waqas Javed", initials: "WJ", shop: "Javed Telecom", area: "Township", km: 6.9,
    rating: 4.4, reviews: 39, years: 4, warranty: 30, priceMult: 0.85, next: "Tomorrow, 1:00 pm",
    since: "Apr 2026", specialties: ["software", "charging"],
    issues: ["charging", "audio", "software", "battery"],
    reviewList: [r("Danish", 4, "Quick software fix at a low price.", "1 week ago")],
  },
  {
    id: "t8", name: "Hira Shah", initials: "HS", shop: "Shah Smart Repair", area: "Iqbal Town", km: 4.0,
    rating: 4.7, reviews: 45, years: 6, warranty: 90, priceMult: 1.1, next: "Today, 8:00 pm",
    since: "Apr 2026", specialties: ["back", "screen", "camera"],
    issues: ["screen", "camera", "back", "battery"],
    reviewList: [r("Maryam", 5, "Back glass looks brand new.", "5 days ago")],
  },
];

export const STATUSES = [
  { id: "booked", label: "Booked", note: "We sent your booking to the technician" },
  { id: "confirmed", label: "Confirmed", note: "Technician accepted the price and time" },
  { id: "received", label: "Phone received", note: "Technician checked the phone in front of you" },
  { id: "repairing", label: "Repairing", note: "Parts are being fitted and tested" },
  { id: "ready", label: "Ready", note: "Repair done and tested" },
  { id: "completed", label: "Completed", note: "Paid and handed back with warranty" },
];

export const getTech = (id) => TECHNICIANS.find((t) => t.id === id);
export const getIssue = (id) => ISSUES.find((i) => i.id === id);
export const getModel = (id) => MODELS.find((m) => m.id === id);
export const getVisit = (id) => VISITS.find((v) => v.id === id);
export const getPart = (id) => PARTS.find((p) => p.id === id);
