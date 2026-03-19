# 🌾 AgriSmart Hub

A beginner-friendly web application for farmers — featuring smart crop suggestions, fertilizer recommendations, and a local marketplace. Built with **React.js + Vite**.

---

## 📁 Project Structure

```
agrismart-hub/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json          ← Vercel SPA routing config
├── netlify.toml         ← Netlify SPA routing config
└── src/
    ├── main.jsx         ← App entry point
    ├── App.jsx          ← Root component + page routing
    ├── App.css          ← Global styles & CSS variables
    ├── components/
    │   ├── Navbar.jsx   ← Responsive navigation bar
    │   └── Navbar.css
    ├── pages/
    │   ├── Home.jsx         ← Hero, stats, features, CTA
    │   ├── Home.css
    │   ├── CropSuggestions.jsx  ← Form + fertilizer results
    │   ├── CropSuggestions.css
    │   ├── Marketplace.jsx      ← Product grid with filters
    │   └── Marketplace.css
    └── data/
        ├── cropData.js      ← Static crop + fertilizer JSON
        └── marketData.js    ← Static marketplace products JSON
```

---

## 🚀 Run Locally (Step-by-Step)

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher installed
- A terminal / command prompt

### Steps

```bash
# 1. Go into the project folder
cd agrismart-hub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open your browser and go to: **http://localhost:5173**

That's it! The app will hot-reload whenever you edit a file.

---

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `dist/` folder with optimized static files ready to deploy.

To preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Deploy to Vercel (Recommended — Free)

### Option A: Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# From inside the project folder, run:
vercel

# Follow the prompts:
# - Set up and deploy? → Yes
# - Which scope? → Your personal account
# - Link to existing project? → No
# - Project name? → agrismart-hub (or any name)
# - Directory? → ./ (press Enter)
# - Override settings? → No

# Vercel will give you a live URL instantly! 🎉
```

### Option B: Vercel Dashboard (no CLI)

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click **"Add New Project"**
3. Import your GitHub repository (push your code to GitHub first)
4. Vercel auto-detects Vite — just click **Deploy**
5. Your site is live in ~60 seconds!

> The `vercel.json` file is already included to handle client-side routing correctly.

---

## ☁️ Deploy to Netlify (Alternative — Also Free)

### Option A: Drag & Drop (easiest!)

```bash
# First build the project
npm run build
```

Then:
1. Go to [netlify.com](https://netlify.com) and sign up (free)
2. Drag and drop the **`dist/`** folder onto the Netlify dashboard
3. Done — you get a live URL immediately!

### Option B: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

> The `netlify.toml` file is already included and handles SPA routing.

---

## ✨ Features

| Feature | Details |
|---|---|
| **Home Page** | Hero section, stats bar, feature cards, CTA |
| **Crop Suggestions** | Select crop + season → get fertilizer plan + planting tips |
| **Marketplace** | 12 demo products with search, category filter, sort, contact |
| **Responsive** | Works on mobile, tablet, and desktop |
| **No backend** | Fully static — all data is in `src/data/` |

## 🌱 Crops Covered
Wheat, Rice, Maize, Tomato, Potato, Mustard, Sugarcane, Onion

## 🛒 Marketplace Categories
Vegetables, Grains, Fruits, Seeds & Inputs

---

## 🔧 How to Customize

### Add a new crop
Open `src/data/cropData.js` and add an entry to both `cropOptions` and `cropDatabase`:

```js
// In cropOptions array:
{ value: "garlic", label: "🧄 Garlic" },

// In cropDatabase object:
garlic: {
  name: "Garlic",
  emoji: "🧄",
  bestSeasons: ["winter", "autumn"],
  soilType: "Sandy loam, well-drained",
  waterNeeds: "Low (250–350 mm/season)",
  growthDuration: "120–150 days",
  fertilizers: [
    {
      name: "NPK 10:26:26",
      amount: "150 kg/hectare",
      timing: "At planting as basal dose",
      tip: "High K improves bulb size and storage quality.",
    },
  ],
  advice: [
    "Plant cloves 5 cm deep, pointed end up.",
    "Space 15 cm between plants in rows 20 cm apart.",
  ],
},
```

### Add a marketplace product
Open `src/data/marketData.js` and add an object to the `products` array:

```js
{
  id: 13,
  name: "Fresh Garlic",
  category: "Vegetables",
  price: 180,
  unit: "kg",
  seller: "Himalayan Farm, Mustang",
  rating: 4.7,
  reviews: 14,
  badge: "Organic",
  badgeColor: "#52b788",
  available: "100 kg",
  emoji: "🧄",
  description: "Aromatic white garlic, naturally dried.",
},
```

### Change colors / theme
Edit the CSS variables at the top of `src/App.css`:

```css
:root {
  --green-deep:  #1a3a2a;   /* dark background/text */
  --green-mid:   #2d6a4f;   /* buttons, accents */
  --green-fresh: #52b788;   /* highlights */
  --gold:        #d4a017;   /* accent color */
  --cream:       #fdf8f0;   /* page background */
}
```

---

## 📄 License
MIT — free to use, modify, and share.

---

*Built with ❤️ using React + Vite. Perfect for your CV portfolio with a live demo link!*
