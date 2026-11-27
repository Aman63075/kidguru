# ✦ Kidguru — Kids Learning Worksheets & Practice Books

A modern, mobile-first, high-converting Direct-to-Consumer (D2C) e-commerce website for children's learning worksheets, activity sheets, and spiral-bound practice books (Ages 2 to 8+ / Nursery to Class 5).

---

## 📁 Project Structure

```
kidguru/
├── index.html          # Semantic HTML5 homepage & catalog
├── css/
│   └── style.css       # Design tokens, mobile-first responsive layout & animations
├── js/
│   ├── data.js         # Complete 4-way taxonomy, products, bundles & reviews
│   └── app.js          # Cart, 4-way filter, preview modal & WhatsApp checkout
└── README.md           # Setup, customization & deployment guide
```

---

## ✨ Features Included

1. **4-Way Discovery Engine (NEP 2020 Aligned):**
   * **By Class:** Play Group, Nursery, LKG, UKG, Class 1, Class 2.
   * **By Age:** 2–3 yrs, 3–4 yrs, 4–5 yrs, 5–6 yrs, 6–7 yrs, 7+ yrs.
   * **By Subject:** Hindi (स्वर/व्यंजन/मात्रा), English (A-Z/Phonics/CVC), Maths, EVS / GK, Art & Activity, Rhymes & Poems.
   * **By Format:** Instant Printable PDF vs. Spiral-Bound Printed Physical Books.

2. **Full Product Ladder:**
   * **🎁 Lead Magnet:** 20 Free Worksheets Starter Pack.
   * **🔥 ₹49 Mini Packs (50 Sheets):** ABC Writing, Hindi Swar-Vyanjan, Numbers 1–100.
   * **🎓 Class Complete Packs (200–300 Sheets):** Nursery, LKG, UKG, Class 1–2.
   * **🧒 Mega Bundle:** "My First Learning Bundle" (230 Sheets) with 6-subject breakdown and 42% discount showcase.
   * **📦 Printed Practice Books:** Thick 100 GSM non-bleed paper with doorstep courier delivery.

3. **📱 Mobile-First Experience:**
   * App-like Sticky Bottom Bar (`Home`, `By Class`, `Free 20`, `Cart`).
   * Touch-friendly horizontal swipeable category chips.
   * Smooth drawer cart and interactive sample worksheet preview modal.

4. **🛒 Checkout & Order Flow:**
   * Real-time live search with instant debounced filtering.
   * Interactive sample worksheet preview modal with multi-page sample view.
   * Cart drawer with quantity step buttons (`+` / `-`), coupon code support (`WELCOME50`, `FIRST10`).
   * Automatic courier address prompt if physical books are in the cart.
   * **1-Click WhatsApp Order Confirmation:** Formats an itemized bill, total, discount, and address directly into WhatsApp.

---

## ⚙️ How to Customize

### 1. Change WhatsApp Phone Number
Open `js/data.js` and edit the top configuration object:
```javascript
const WHATSAPP_CONFIG = {
  phoneNumber: "919900011392", // Replace with your 10-digit WhatsApp business number with country code (91)
  defaultGreeting: "Hello Kidguru! 👋",
  businessName: "Kidguru Learning"
};
```

### 2. Add or Edit Products
Open `js/data.js` and add items to the `PRODUCTS` array following this schema:
```javascript
{
  id: "my-new-pack",
  name: "My New Worksheet Pack",
  price: 99,
  originalPrice: 149,
  sheets: "50 Worksheets",
  format: "PDF Download", // or "Printed Book"
  classes: ["Nursery", "LKG"],
  ages: ["3–4 Years"],
  subjects: ["English"],
  tag: "New Launch",
  emoji: "🌟",
  tint: "#fff4cf",
  shortDesc: "Short description of the worksheets pack.",
  curriculumSkills: ["Fine Motor", "Phonics"],
  highlights: ["Feature 1", "Feature 2"]
}
```

---

## 🚀 How to Host & Go Live

### Option A: Free Hosting on Netlify / Vercel (Recommended)
1. Go to [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).
2. Drag and drop the `kidguru` folder directly into the Netlify dashboard.
3. Your website will be live in 10 seconds with a free HTTPS URL (e.g. `kidguru.netlify.app`).
4. You can connect your custom domain (e.g. `kidguru.in`) in Domain Settings.

### Option B: GitHub Pages
1. Push this folder to a GitHub repository.
2. In Repository Settings → **Pages** → select `main` branch → `/ (root)` → Save.
3. Your site will be live at `https://<your-username>.github.io/<repo-name>`.

### Option C: Any cPanel / Shared Web Hosting
1. Zip the files inside `kidguru/`.
2. Upload and extract into your hosting's `public_html` directory.
