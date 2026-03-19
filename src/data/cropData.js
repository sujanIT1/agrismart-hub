// cropData.js — Static crop suggestion data for AgriSmart Hub

export const cropOptions = [
  { value: "wheat",     label: "🌾 Wheat" },
  { value: "rice",      label: "🌾 Rice" },
  { value: "maize",     label: "🌽 Maize / Corn" },
  { value: "tomato",    label: "🍅 Tomato" },
  { value: "potato",    label: "🥔 Potato" },
  { value: "mustard",   label: "🟡 Mustard" },
  { value: "sugarcane", label: "🎋 Sugarcane" },
  { value: "onion",     label: "🧅 Onion" },
];

export const seasonOptions = [
  { value: "spring", label: "🌸 Spring (March – May)" },
  { value: "summer", label: "☀️ Summer (June – August)" },
  { value: "autumn", label: "🍂 Autumn (September – November)" },
  { value: "winter", label: "❄️ Winter (December – February)" },
];

export const cropDatabase = {
  wheat: {
    name: "Wheat",
    emoji: "🌾",
    bestSeasons: ["winter", "spring"],
    soilType: "Loamy, well-drained",
    waterNeeds: "Moderate (450–650 mm/season)",
    growthDuration: "100–120 days",
    fertilizers: [
      {
        name: "Urea (N source)",
        amount: "120–150 kg/hectare",
        timing: "Split: 50% at sowing, 50% at first irrigation",
        tip: "Urea boosts early vegetative growth and tillering.",
      },
      {
        name: "DAP (Di-ammonium Phosphate)",
        amount: "60–80 kg/hectare",
        timing: "All at sowing as basal dose",
        tip: "Phosphorus supports root development in early stages.",
      },
      {
        name: "Muriate of Potash (MoP)",
        amount: "40 kg/hectare",
        timing: "At sowing",
        tip: "Potassium improves grain quality and drought resistance.",
      },
    ],
    advice: [
      "Sow seeds at 5–6 cm depth for optimal germination.",
      "Ensure field is free of weeds during the first 40 days (critical period).",
      "Apply the first irrigation 20–25 days after sowing (crown root initiation stage).",
      "Use certified, disease-resistant seed varieties for best yield.",
      "Harvest when grain moisture content drops to 12–14%.",
    ],
  },

  rice: {
    name: "Rice",
    emoji: "🌾",
    bestSeasons: ["summer", "autumn"],
    soilType: "Clay or clay-loam (water-retentive)",
    waterNeeds: "High (1200–2000 mm/season)",
    growthDuration: "90–150 days",
    fertilizers: [
      {
        name: "Urea",
        amount: "100–120 kg/hectare",
        timing: "3 splits: at transplanting, tillering, panicle initiation",
        tip: "Split application reduces nitrogen loss through leaching.",
      },
      {
        name: "Single Super Phosphate (SSP)",
        amount: "50 kg/hectare",
        timing: "Full dose as basal before transplanting",
        tip: "Phosphorus is key for early root establishment in flooded paddies.",
      },
      {
        name: "Zinc Sulphate",
        amount: "25 kg/hectare",
        timing: "Basal application every 3 years",
        tip: "Zinc deficiency ('khaira disease') is common in paddy soils.",
      },
    ],
    advice: [
      "Maintain 5 cm standing water in the field during vegetative stage.",
      "Transplant 25–30 day old seedlings at 2–3 per hill, 20×15 cm spacing.",
      "Drain water 10 days before harvest to help uniform ripening.",
      "Monitor for brown planthopper and blast disease during humid periods.",
      "Use System of Rice Intensification (SRI) to reduce water use by up to 40%.",
    ],
  },

  maize: {
    name: "Maize / Corn",
    emoji: "🌽",
    bestSeasons: ["spring", "summer"],
    soilType: "Deep, well-drained sandy loam",
    waterNeeds: "Moderate (500–800 mm/season)",
    growthDuration: "80–110 days",
    fertilizers: [
      {
        name: "NPK 20:20:0",
        amount: "250 kg/hectare",
        timing: "Basal at sowing",
        tip: "Balanced N and P at start drives strong early growth.",
      },
      {
        name: "Urea top-dress",
        amount: "100 kg/hectare",
        timing: "At knee-high stage (30–35 days)",
        tip: "Critical for tasseling and grain fill phases.",
      },
    ],
    advice: [
      "Plant seeds 4–5 cm deep, spacing 60×25 cm (row × plant).",
      "Maize is sensitive to waterlogging — ensure proper drainage.",
      "Control fall armyworm early; inspect undersides of leaves regularly.",
      "Intercrop with beans for nitrogen fixation and better land use.",
      "Harvest when husks are dry and kernels dent (hard dough stage).",
    ],
  },

  tomato: {
    name: "Tomato",
    emoji: "🍅",
    bestSeasons: ["spring", "autumn"],
    soilType: "Sandy loam, rich in organic matter",
    waterNeeds: "Moderate, consistent (600–1200 mm/season)",
    growthDuration: "60–80 days from transplant",
    fertilizers: [
      {
        name: "Compost / FYM",
        amount: "20–25 tonnes/hectare",
        timing: "Incorporate 2–3 weeks before transplanting",
        tip: "Organic matter improves soil structure and water retention.",
      },
      {
        name: "NPK 12:32:16",
        amount: "150 kg/hectare",
        timing: "Basal at transplanting",
        tip: "High phosphorus ratio supports root and flower development.",
      },
      {
        name: "Calcium Nitrate",
        amount: "5 g/litre (foliar spray)",
        timing: "Every 2 weeks from fruit set",
        tip: "Prevents blossom end rot, a common calcium-deficiency problem.",
      },
    ],
    advice: [
      "Transplant seedlings in the evening or on a cloudy day to reduce transplant shock.",
      "Stake or cage plants when 30 cm tall to support fruit weight.",
      "Remove suckers (side shoots in leaf axils) for indeterminate varieties.",
      "Water at soil level — avoid wetting foliage to prevent fungal disease.",
      "Rotate tomatoes with non-solanaceous crops every 2–3 seasons.",
    ],
  },

  potato: {
    name: "Potato",
    emoji: "🥔",
    bestSeasons: ["winter", "spring"],
    soilType: "Loose, well-drained sandy loam",
    waterNeeds: "Moderate (400–600 mm/season)",
    growthDuration: "70–120 days",
    fertilizers: [
      {
        name: "NPK 15:15:15",
        amount: "300 kg/hectare",
        timing: "Half at planting, half at earthing up",
        tip: "Balanced nutrition is critical for tuber bulking.",
      },
      {
        name: "Potassium Sulphate",
        amount: "100 kg/hectare",
        timing: "At planting",
        tip: "Sulphate form preferred to avoid chloride toxicity.",
      },
    ],
    advice: [
      "Use certified, disease-free seed tubers — never plant tubers from the market.",
      "Plant in ridges 60–75 cm apart, 30 cm between plants.",
      "Earth up plants when 20–25 cm tall to prevent greening of tubers.",
      "Stop irrigation 2 weeks before harvest to allow skin to set.",
      "Store in cool, dark, well-ventilated conditions to prevent sprouting.",
    ],
  },

  mustard: {
    name: "Mustard",
    emoji: "🟡",
    bestSeasons: ["winter"],
    soilType: "Well-drained loamy soil",
    waterNeeds: "Low–Moderate (300–450 mm/season)",
    growthDuration: "90–110 days",
    fertilizers: [
      {
        name: "Urea",
        amount: "65 kg/hectare",
        timing: "Half at sowing, half at first irrigation",
        tip: "Mustard has moderate nitrogen needs compared to cereals.",
      },
      {
        name: "SSP",
        amount: "375 kg/hectare",
        timing: "Full basal dose at sowing",
        tip: "Sulphur from SSP improves oil content of mustard seeds.",
      },
    ],
    advice: [
      "Sow seeds thinly (5 kg/ha) at 1–1.5 cm depth in rows 30 cm apart.",
      "Thin plants to 15 cm spacing after 15 days for better branching.",
      "Apply one irrigation at branching stage if rainfall is insufficient.",
      "Watch for aphids on shoot tips — use neem-based spray if needed.",
      "Harvest when 75% of pods turn golden-yellow.",
    ],
  },

  sugarcane: {
    name: "Sugarcane",
    emoji: "🎋",
    bestSeasons: ["spring", "summer"],
    soilType: "Deep, well-drained loamy soil",
    waterNeeds: "High (1500–2500 mm/season)",
    growthDuration: "10–12 months",
    fertilizers: [
      {
        name: "Urea",
        amount: "250–300 kg/hectare",
        timing: "3 splits: at planting, 45 days, 90 days",
        tip: "Sugarcane is a heavy nitrogen feeder over its long season.",
      },
      {
        name: "SSP",
        amount: "375 kg/hectare",
        timing: "Full basal",
        tip: "Phosphorus supports early root development and ratoon recovery.",
      },
    ],
    advice: [
      "Plant 2–3 budded setts at 25–30 cm depth in furrows 90 cm apart.",
      "Apply trash mulch between rows to conserve moisture and suppress weeds.",
      "Earthing up at 90–120 days prevents lodging (crop falling over).",
      "Harvest ratoon (re-growth) crop for 2–3 subsequent seasons.",
      "Test juice Brix reading — harvest when ≥18° for maximum sugar recovery.",
    ],
  },

  onion: {
    name: "Onion",
    emoji: "🧅",
    bestSeasons: ["autumn", "winter"],
    soilType: "Fertile sandy loam with good drainage",
    waterNeeds: "Moderate (350–550 mm/season)",
    growthDuration: "90–130 days from transplant",
    fertilizers: [
      {
        name: "FYM (Farm Yard Manure)",
        amount: "20 tonnes/hectare",
        timing: "3 weeks before transplanting",
        tip: "Organic matter is essential for bulb development.",
      },
      {
        name: "NPK 10:26:26",
        amount: "200 kg/hectare",
        timing: "Basal",
        tip: "High P and K ratio supports bulb size and shelf life.",
      },
    ],
    advice: [
      "Raise seedlings in nursery beds (8 weeks) before transplanting.",
      "Transplant at 15×10 cm spacing in late afternoon to reduce stress.",
      "Stop irrigation 10–15 days before harvest for better curing.",
      "Thrips are the major pest — monitor early and use sticky yellow traps.",
      "Cure harvested onions in shade for 2 weeks to extend storage life.",
    ],
  },
};
