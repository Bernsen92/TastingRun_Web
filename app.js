const SLICE_COLORS = [
  "#F5A623", "#D97724", "#E6C27A", "#8B5E3C",
  "#5FA8D3", "#90BE6D", "#E76F51", "#A8A29E"
];

const INGREDIENTS = [
  // Grains & Malts
  { id: "corn_dent", name: "Yellow Dent Corn", category: "GRAINS", notes: "Sweet, buttery, cornmeal", flavor: [8.5, 1.2, 1.0, 0.5, 2.0, 5.0], abv: 0.036, isSugar: false },
  { id: "corn_malted", name: "Malted Corn", category: "GRAINS", notes: "Rich honeyed corn, enzymatic", flavor: [9.0, 1.5, 1.2, 0.5, 2.8, 5.2], abv: 0.034, isSugar: false },
  { id: "rye_spiced", name: "Spiced Rye Grain", category: "GRAINS", notes: "Peppery, clove, baking spice", flavor: [2.5, 9.0, 1.0, 1.0, 2.2, 6.5], abv: 0.032, isSugar: false },
  { id: "rye_honey", name: "Honey Rye", category: "GRAINS", notes: "Mellow spice, toasted honey", flavor: [5.5, 7.2, 1.8, 0.5, 3.0, 5.8], abv: 0.033, isSugar: false },
  { id: "barley_malted", name: "Malted Barley", category: "GRAINS", notes: "Biscuit, cereal, enzymes", flavor: [4.5, 2.0, 1.5, 1.0, 2.5, 7.5], abv: 0.035, isSugar: false },
  { id: "barley_peated", name: "Peated Barley", category: "GRAINS", notes: "Earthy peat, medicinal smoke", flavor: [2.8, 3.5, 1.2, 9.2, 2.0, 8.0], abv: 0.034, isSugar: false },
  { id: "oats_flaked", name: "Flaked Oats", category: "GRAINS", notes: "Creamy, silky mouthfeel", flavor: [5.0, 1.0, 1.5, 0.2, 1.5, 6.0], abv: 0.031, isSugar: false },
  { id: "wheat_red", name: "Red Winter Wheat", category: "GRAINS", notes: "Soft bread, gentle sweetness", flavor: [6.8, 1.5, 1.2, 0.2, 2.2, 5.2], abv: 0.034, isSugar: false },
  // Shochu Starches & Koji
  { id: "sweet_potato", name: "Sweet Potato", category: "GRAINS", notes: "Earthy, honeyed sweetness & floral aroma (Imo Shochu)", flavor: [7.8, 1.8, 0.5, 0.4, 5.8, 7.2], abv: 0.022, isSugar: false },
  { id: "indica_rice", name: "Indica Rice", category: "GRAINS", notes: "Clean, crisp starch base with delicate floral lift", flavor: [5.2, 0.8, 0.2, 0.1, 4.2, 3.8], abv: 0.036, isSugar: false },
  { id: "white_koji", name: "White Koji", category: "GRAINS", notes: "Citric acidity, bright & crisp tropical notes", flavor: [4.5, 1.5, 0.1, 0.0, 6.5, 3.2], abv: 0.015, isSugar: false },
  { id: "yellow_koji", name: "Yellow Koji", category: "GRAINS", notes: "Fruity esters, mild sake-like sweetness", flavor: [6.2, 1.0, 0.3, 0.0, 7.8, 2.8], abv: 0.015, isSugar: false },
  { id: "black_koji", name: "Black Koji", category: "GRAINS", notes: "Deep umami, rich citrus & bold earthy backbone", flavor: [3.8, 2.8, 0.4, 0.5, 5.2, 8.2], abv: 0.015, isSugar: false },
  // Added Sugars & Syrups
  { id: "sugar_white", name: "White Sugar (Sucrose)", category: "SUGARS", notes: "Clean ABV & yield booster", flavor: [3.0, 0.2, 0.0, 0.0, 1.0, 0.0], abv: 0.046, isSugar: true },
  { id: "molasses_cane", name: "Cane Molasses", category: "SUGARS", notes: "Dark caramel, rum-like body", flavor: [8.8, 3.2, 2.5, 3.8, 6.5, 2.0], abv: 0.037, isSugar: true },
  { id: "honey_wild", name: "Raw Wildflower Honey", category: "SUGARS", notes: "Floral, wax, delicate sweetness", flavor: [9.2, 1.8, 1.5, 0.2, 7.0, 1.5], abv: 0.035, isSugar: true },
  { id: "sugar_brown", name: "Dark Brown Sugar", category: "SUGARS", notes: "Toffee, subtle molasses", flavor: [7.5, 1.8, 1.8, 1.5, 3.5, 0.5], abv: 0.044, isSugar: true },
  { id: "agave_blue", name: "Blue Agave Nectar", category: "SUGARS", notes: "Vegetal, citrus, peppery", flavor: [6.5, 4.2, 0.8, 1.5, 5.5, 6.8], abv: 0.038, isSugar: true },
  // Botanicals & Spice
  { id: "bot_juniper", name: "Juniper Berries", category: "BOTANICALS", notes: "Pine, resinous, gin backbone", flavor: [1.5, 6.5, 0.5, 0.5, 5.5, 7.0], abv: 0.0, isSugar: false },
  { id: "bot_coriander", name: "Coriander Seed", category: "BOTANICALS", notes: "Citrus zest, warm spice", flavor: [2.5, 6.0, 0.5, 0.0, 6.2, 3.5], abv: 0.0, isSugar: false },
  { id: "bot_orange", name: "Dried Orange Peel", category: "BOTANICALS", notes: "Bright citrus oil, bitter-sweet", flavor: [4.5, 2.8, 0.2, 0.0, 8.8, 1.0], abv: 0.0, isSugar: false },
  { id: "bot_angelica", name: "Angelica Root", category: "BOTANICALS", notes: "Earthy fixative, musky dry", flavor: [0.5, 3.5, 1.5, 0.5, 1.0, 9.0], abv: 0.0, isSugar: false }
];

const YEASTS = [
  { id: "DADY", label: "DADY — Distiller's Active Dry (18–22% ABV)", tol: 20, bonus: 1.0, offset: [0, 0.2, 0, 0, 0.4, 0.5] },
  { id: "SAFSPIRIT_M1", label: "SafSpirit M-1 — Whiskey (15% ABV)", tol: 15, bonus: 0.0, offset: [0.6, 0.3, 0.2, 0, 1.0, 0.8] },
  { id: "PREMIER_BLANC", label: "Premier Blanc — Champagne (18% ABV)", tol: 18, bonus: 0.5, offset: [-0.3, 0.2, 0, 0, 1.2, 0] },
  { id: "SAFSPIRIT_C70", label: "SafSpirit C-70 — Rum (16% ABV)", tol: 16, bonus: 0.3, offset: [0.8, 0.5, 0.2, 0, 1.8, 0.2] },
  { id: "TURBO_48", label: "Alcotec 48 — Turbo Yeast (20% ABV)", tol: 20, bonus: 2.0, offset: [-0.5, 0.8, -0.2, 0.4, -0.4, -0.3] }
];

const CHARS = [
  { id: "UNAGED", label: "Unaged / White Dog", factor: 0 },
  { id: "CHAR_1", label: "Char #1 (Light Toast)", factor: 0.5 },
  { id: "CHAR_2", label: "Char #2 (Medium)", factor: 0.75 },
  { id: "CHAR_3", label: "Char #3 (Alligator)", factor: 1.0 },
  { id: "CHAR_4", label: "Char #4 (Heavy Char)", factor: 1.3 }
];

const STILLS = [
  { id: "POT", label: "Copper Pot Still", eff: 0.12, ret: 1.15 },
  { id: "COLUMN", label: "Reflux / Column Still", eff: 0.15, ret: 0.75 },
  { id: "HYBRID", label: "Hybrid Pot-Column", eff: 0.135, ret: 1.0 }
];

const CLIMATES = [
  { id: "COOL", label: "Cool / Maritime (Scotland)", mult: 0.75 },
  { id: "INDOOR", label: "Indoor / Home (Climate-Controlled)", mult: 0.85 },
  { id: "MODERATE", label: "Moderate / Temperate", mult: 1.0 },
  { id: "HOT", label: "Hot & Humid (Kentucky/TX)", mult: 1.35 }
];

const ENZYMES = [
  { id: "NONE", label: "None (Standard Malt Conversion)", short: "None", mult: 1.00 },
  { id: "ALPHA", label: "High-Temp Alpha-Amylase (+8% Starch Conv.)", short: "Alpha-Amylase", mult: 1.08 },
  { id: "GLUCO", label: "Glucoamylase (+12% Dry Finish)", short: "Glucoamylase", mult: 1.12 },
  { id: "BOTH", label: "Alpha + Glucoamylase (+18% Full Conv.)", short: "Alpha + Gluco", mult: 1.18 },
  { id: "YELLOW_LABEL", label: "Yellow Label Angel Yeast (+22% Cold Conv.)", short: "Yellow Label", mult: 1.22 }
];

const MASH_THICKNESSES = [
  { id: "LIGHT", label: "Light — 2.0 lbs/gal (Easy Stirring)", short: "2.0 lbs/gal", ratio: 2.0 },
  { id: "STANDARD", label: "Standard — 2.6 lbs/gal (Classic)", short: "2.6 lbs/gal", ratio: 2.6 },
  { id: "HEAVY", label: "Heavy — 3.0 lbs/gal (High Gravity)", short: "3.0 lbs/gal", ratio: 3.0 },
  { id: "ULTRA", label: "Ultra-Thick — 3.5 lbs/gal (Max Yield)", short: "3.5 lbs/gal", ratio: 3.5 }
];

const PRESETS = [
  { name: "Kentucky Bourbon", style: "Straight Bourbon Style", entries: [["corn_dent", 68], ["rye_spiced", 18], ["barley_malted", 14]], aging: 4.5, proof: 102.4, charId: "CHAR_3" },
  { name: "Caribbean Rum", style: "Dark Cane Rum Style", entries: [["molasses_cane", 70], ["sugar_brown", 20], ["sugar_white", 10]], aging: 3.0, proof: 92, charId: "CHAR_2" },
  { name: "Tennessee Whiskey", style: "Lincoln County Style", entries: [["corn_dent", 80], ["rye_spiced", 8], ["barley_malted", 12]], aging: 4.0, proof: 90, charId: "CHAR_3" },
  { name: "Rye Whiskey", style: "High-Rye American Style", entries: [["rye_spiced", 65], ["corn_dent", 23], ["barley_malted", 12]], aging: 3.5, proof: 100, charId: "CHAR_3" },
  { name: "Single Malt", style: "Peated Single Malt Style", entries: [["barley_malted", 75], ["barley_peated", 25]], aging: 8.0, proof: 92, charId: "CHAR_1" },
  { name: "Botanical Gin", style: "Dry Botanical Gin Style", entries: [["barley_malted", 30], ["sugar_white", 58], ["bot_juniper", 7], ["bot_coriander", 3], ["bot_orange", 2]], aging: 0, proof: 94, charId: "UNAGED" },
  { name: "Shochu", style: "Japanese Honkaku Shochu", entries: [["sweet_potato", 60], ["indica_rice", 25], ["black_koji", 15]], aging: 0, proof: 50, charId: "UNAGED" }
];

const STORAGE_KEY = "tasting_run_saved_recipes_v1";

const state = {
  tab: "yield",
  presetIndex: 0,
  mashVolumeGal: 15,
  category: "GRAINS",
  entries: PRESETS[0].entries.map(([id, pct]) => ({ id, pct })),
  agingYears: PRESETS[0].aging,
  bottlingProof: PRESETS[0].proof,
  yeastId: "DADY",
  charId: PRESETS[0].charId,
  stillId: "POT",
  climateId: "HOT",
  enzymeId: "NONE",
  thicknessId: "STANDARD",
  yeastEstersBoost: 0.5,
  pendingDeleteId: null
};

const byIngredientId = (id) => INGREDIENTS.find((i) => i.id === id) || INGREDIENTS[0];
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const snapHalf = (v) => Math.round(v * 2) / 2;
const fmtPct = (v) => {
  const s = snapHalf(v);
  return Math.abs(s - Math.round(s)) < 0.01 ? `${Math.round(s)}%` : `${s.toFixed(1)}%`;
};

function loadSavedRecipes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveRecipesList(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function simulate() {
  const preset = PRESETS[state.presetIndex];
  const totalPct = Math.max(1, state.entries.reduce((acc, e) => acc + e.pct, 0));
  const thicknessObj = MASH_THICKNESSES.find((t) => t.id === state.thicknessId) || MASH_THICKNESSES[1];
  const enzymeObj = ENZYMES.find((en) => en.id === state.enzymeId) || ENZYMES[0];
  const totalGrainLbs = state.mashVolumeGal * thicknessObj.ratio;
  const base = [0, 0, 0, 0, 0, 0];
  let washAbv = 0;
  let sugarAbv = 0;

  for (const e of state.entries) {
    const ing = byIngredientId(e.id);
    const w = e.pct / totalPct;
    for (let i = 0; i < 6; i++) base[i] += ing.flavor[i] * w;
    const itemLbs = totalGrainLbs * w;
    const baseGain = (itemLbs / state.mashVolumeGal) * ing.abv * 100;
    const gain = ing.isSugar ? baseGain : baseGain * enzymeObj.mult;
    washAbv += gain;
    if (ing.isSugar) sugarAbv += gain;
  }

  const yeast = YEASTS.find((y) => y.id === state.yeastId) || YEASTS[0];
  const charObj = CHARS.find((c) => c.id === state.charId) || CHARS[0];
  const stillObj = STILLS.find((s) => s.id === state.stillId) || STILLS[0];
  const climateObj = CLIMATES.find((c) => c.id === state.climateId) || CLIMATES[0];

  const washAbvPercent = clamp(washAbv + yeast.bonus, 1, yeast.tol);
  const effYears = state.agingYears * climateObj.mult;
  const agingFactor = effYears > 0 && charObj.factor > 0 ? (Math.log(effYears + 1) / 2.2) * charObj.factor : 0;

  const proofScale = clamp(state.bottlingProof / 100, 0.75, 1.45);
  const flavor = [
    clamp((base[0] + agingFactor * 1.4 + yeast.offset[0]) * (0.9 + 0.1 * proofScale), 0, 10),
    clamp((base[1] + yeast.offset[1]) * proofScale, 0, 10),
    clamp(base[2] + agingFactor * 5.2 + yeast.offset[2], 0, 10),
    clamp(base[3] + agingFactor * 3.4 + yeast.offset[3], 0, 10),
    clamp((base[4] + state.yeastEstersBoost + yeast.offset[4]) * stillObj.ret, 0, 10),
    clamp(base[5] + yeast.offset[5], 0, 10)
  ];

  const pureAlc = state.mashVolumeGal * (washAbvPercent / 100);
  const proofAbv = Math.max(0.35, state.bottlingProof / 200);
  const heartsRatio = 0.62 * (stillObj.eff / 0.12);
  const finishedYieldGallons = (pureAlc * heartsRatio) / proofAbv;
  const lowWinesGallons = (pureAlc / 0.38) * 0.9;
  const feintsGallons = (pureAlc * (1 - heartsRatio)) / 0.55;
  const bottles750 = (finishedYieldGallons * 3785.41) / 750;

  const colorName = agingFactor <= 0.05 ? "Crystal Clear / White Dog"
    : agingFactor < 0.4 ? "Pale Straw / Gold"
    : agingFactor < 0.8 ? "Warm Amber / Honey"
    : "Rich Auburn / Deep Mahogany";

  const lead = flavor[0] >= 7.5 ? "Rich caramelized sweetness"
    : flavor[1] >= 7.5 ? "Bold peppery rye spice"
    : flavor[3] >= 7.0 ? "Deep campfire peat and char"
    : "Balanced cereal and grain backbone";
  const oakNote = state.agingYears > 0.5 && charObj.id !== "UNAGED"
    ? `layered with toasted vanilla and ${charObj.label.toLowerCase()} oak over ${state.agingYears.toFixed(1)} years`
    : "bright, unaged character highlighting raw mash aromatics";
  const yeastShort = yeast.label.split(" —")[0];
  const tastingNotes = `${preset.style} profile: ${lead}, ${oakNote}. Fermented with ${yeastShort} and bottled at ${state.bottlingProof.toFixed(1)} proof for a warm, lasting finish.`;

  return {
    styleLabel: preset.style,
    flavor,
    washAbvPercent,
    sugarAbvBoostPercent: sugarAbv,
    totalGrainLbs,
    waterGallons: state.mashVolumeGal * 0.83,
    lowWinesGallons,
    finishedYieldGallons,
    feintsGallons,
    bottles750,
    colorName,
    tastingNotes
  };
}

function renderPieSvg(entries, totalPct) {
  const r = 44;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const arcs = entries.map((e, idx) => {
    if (e.pct <= 0) return "";
    const len = (e.pct / 100) * c;
    const color = SLICE_COLORS[idx % SLICE_COLORS.length];
    const seg = `<circle cx="58" cy="58" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${len} ${c}" stroke-dashoffset="${-offset}" transform="rotate(-90 58 58)" />`;
    offset += len;
    return seg;
  }).join("");

  const balanced = Math.abs(totalPct - 100) < 0.05;
  return `
    <svg width="116" height="116" viewBox="0 0 116 116">
      <circle cx="58" cy="58" r="${r}" fill="none" stroke="#3A3127" stroke-width="18" />
      ${arcs}
      <text x="58" y="55" text-anchor="middle" fill="${balanced ? "#6BCB77" : "#F5A623"}" font-size="16" font-weight="700">${fmtPct(totalPct)}</text>
      <text x="58" y="70" text-anchor="middle" fill="#B8AA99" font-size="9">TOTAL</text>
    </svg>
  `;
}

function renderRadarSvg(flavor) {
  const labels = ["Sweet", "Spice", "Oak/Van", "Smoke", "Esters", "Grain"];
  const cx = 140, cy = 130, maxR = 88;
  const pts = flavor.map((v, i) => {
    const angle = (-Math.PI / 2) + (i * Math.PI * 2) / 6;
    const dist = (clamp(v, 0, 10) / 10) * maxR;
    return [cx + Math.cos(angle) * dist, cy + Math.sin(angle) * dist];
  });
  const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const rings = [0.33, 0.66, 1].map((m) => {
    const ringPts = labels.map((_, i) => {
      const a = (-Math.PI / 2) + (i * Math.PI * 2) / 6;
      return `${(cx + Math.cos(a) * maxR * m).toFixed(1)},${(cy + Math.sin(a) * maxR * m).toFixed(1)}`;
    }).join(" ");
    return `<polygon points="${ringPts}" fill="none" stroke="#3A3127" stroke-width="1" />`;
  }).join("");

  const axes = labels.map((lbl, i) => {
    const a = (-Math.PI / 2) + (i * Math.PI * 2) / 6;
    const x2 = cx + Math.cos(a) * maxR;
    const y2 = cy + Math.sin(a) * maxR;
    const lx = cx + Math.cos(a) * (maxR + 24);
    const ly = cy + Math.sin(a) * (maxR + 18);
    return `
      <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#3A3127" stroke-width="1" />
      <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="#F5EFE6" font-size="11">${lbl}</text>
    `;
  }).join("");

  return `
    <div class="radar-wrap">
      <svg width="280" height="260" viewBox="0 0 280 260">
        ${rings}
        ${axes}
        <polygon points="${poly}" fill="rgba(245, 166, 35, 0.32)" stroke="#F5A623" stroke-width="2.2" />
      </svg>
    </div>
  `;
}

function render() {
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === state.tab);
  });

  const sim = simulate();
  const preset = PRESETS[state.presetIndex];
  const isShochu = preset.name.toLowerCase() === "shochu";
  const container = document.getElementById("tab-content");

  if (state.tab === "yield") {
    container.innerHTML = `
      <section class="section-card">
        <div class="section-title">INPUT MASH VOLUME (1–55 GAL, ¼ GAL STEPS)</div>
        <div class="row-between">
          <div>
            <div class="big-value">${state.mashVolumeGal.toFixed(2)} Gallons</div>
            <div class="muted-text">${(state.mashVolumeGal * 3.78541).toFixed(1)} Liters</div>
          </div>
          <div class="row-gap">
            <button class="outline-btn" id="vol-minus">&minus;&frac14;</button>
            <button class="outline-btn" id="vol-plus">+&frac14;</button>
          </div>
        </div>
        <input type="range" id="vol-slider" min="1" max="55" step="0.25" value="${state.mashVolumeGal}" />
        <div class="muted-text">Est. Wash ABV: ${sim.washAbvPercent.toFixed(1)}% &bull; Water: ${sim.waterGallons.toFixed(1)} gal</div>
      </section>
      <section class="section-card">
        <div class="section-title">ESTIMATED FINISHED SPIRIT YIELD</div>
        <div class="big-value amber">${sim.finishedYieldGallons.toFixed(2)} Gallons</div>
        <div class="body-text">@ ${state.bottlingProof.toFixed(1)} Proof (~${sim.bottles750.toFixed(1)} &times; 750ml bottles)</div>
      </section>
      <section class="section-card">
        <div class="section-title">DISTILLATION FLOW PREDICTION</div>
        <div class="body-text">1. Fermenting Wash: ${state.mashVolumeGal.toFixed(2)} gal @ ${sim.washAbvPercent.toFixed(1)}% ABV</div>
        <div class="body-text">2. Low Wines (Stripping): ~${sim.lowWinesGallons.toFixed(2)} gal @ ~38% ABV</div>
        <div class="body-text" style="color:var(--amber-bright);font-weight:600">3. Finished Spirit (Hearts): ~${sim.finishedYieldGallons.toFixed(2)} gal @ ${state.bottlingProof.toFixed(1)} Proof</div>
        <div class="muted-text">4. Heads &amp; Tails (Feints): ~${sim.feintsGallons.toFixed(2)} gal</div>
      </section>
    `;
    document.getElementById("vol-minus").onclick = () => { state.mashVolumeGal = clamp(state.mashVolumeGal - 0.25, 1, 55); render(); };
    document.getElementById("vol-plus").onclick = () => { state.mashVolumeGal = clamp(state.mashVolumeGal + 0.25, 1, 55); render(); };
    document.getElementById("vol-slider").oninput = (e) => { state.mashVolumeGal = parseFloat(e.target.value); render(); };
    return;
  }

  if (state.tab === "mash") {
    const totalPct = state.entries.reduce((a, b) => a + b.pct, 0);
    const balanced = Math.abs(totalPct - 100) < 0.05;
    const rem = Math.max(0, 100 - totalPct);
    const catalog = INGREDIENTS.filter((i) => i.category === state.category);

    container.innerHTML = `
      <section class="section-card">
        <div class="section-title">STANDARDIZED SPIRIT PRESETS</div>
        <div class="chips-row">
          ${PRESETS.map((p, idx) => `<button class="chip-btn ${idx === state.presetIndex ? "active" : ""}" data-preset="${idx}">${p.name}</button>`).join("")}
        </div>
      </section>
      <section class="section-card">
        <div class="section-title">MASH BILL BREAKDOWN</div>
        <div class="pie-layout">
          ${renderPieSvg(state.entries, totalPct)}
          <div class="pie-legend">
            <div style="font-size:18px;font-weight:700">${state.mashVolumeGal.toFixed(2)} Gal Mash</div>
            <div style="font-size:12px;color:${balanced ? "var(--success-green)" : "var(--text-secondary)"}">${balanced ? "&#10003; Balanced at 100%" : `${fmtPct(rem)} remaining to allocate`}</div>
            ${state.entries.slice(0, 5).map((e, idx) => `
              <div class="legend-item">
                <span class="legend-dot" style="background:${SLICE_COLORS[idx % SLICE_COLORS.length]}"></span>
                <span>${byIngredientId(e.id).name} (${fmtPct(e.pct)})</span>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
      <section class="section-card">
        <div class="section-title">INGREDIENTS (${fmtPct(totalPct)} / 100%)</div>
        ${state.entries.map((e, idx) => {
          const ing = byIngredientId(e.id);
          const lbs = (e.pct / Math.max(1, totalPct)) * sim.totalGrainLbs;
          const color = SLICE_COLORS[idx % SLICE_COLORS.length];
          return `
            <div class="ingredient-item">
              <div class="row-between">
                <div class="row-gap">
                  <span class="legend-dot" style="background:${color}"></span>
                  <strong>${ing.name}</strong>
                </div>
                ${state.entries.length > 1 ? `<button class="icon-close remove-ing" data-id="${e.id}">&times;</button>` : ""}
              </div>
              <div class="muted-text">${ing.notes}</div>
              <div class="row-between">
                <span style="color:var(--amber-bright);font-weight:600;font-size:13px">${fmtPct(e.pct)} (${lbs.toFixed(1)} lbs)</span>
                <div class="row-gap">
                  <button class="outline-btn step-btn" data-id="${e.id}" data-delta="-0.5">&minus;&frac12;</button>
                  <button class="outline-btn step-btn" data-id="${e.id}" data-delta="0.5">+&frac12;</button>
                </div>
              </div>
              <input type="range" class="pct-slider" data-id="${e.id}" min="0" max="100" step="0.5" value="${e.pct}" />
            </div>
          `;
        }).join("")}
      </section>
      <section class="section-card">
        <div class="section-title">ADD INGREDIENTS BY CATEGORY</div>
        <div class="row-gap">
          ${["GRAINS", "SUGARS", "BOTANICALS"].map((cat) => `<button class="chip-btn ${state.category === cat ? "active" : ""}" data-cat="${cat}">${cat}</button>`).join("")}
        </div>
        ${catalog.map((ing) => `
          <div class="catalog-row">
            <div>
              <div style="font-size:13px">${ing.name}</div>
              <div class="muted-text">${ing.notes}</div>
            </div>
            <button class="link-btn add-ing" data-id="${ing.id}">+ Add</button>
          </div>
        `).join("")}
      </section>
      <section class="section-card">
        <div class="section-title">REAL-TIME IMPACT PREVIEW</div>
        <div class="row-between">
          <strong>Wash ABV: ${sim.washAbvPercent.toFixed(1)}%</strong>
          ${sim.sugarAbvBoostPercent > 0.1 ? `<span style="color:var(--success-green);font-size:12px">+${sim.sugarAbvBoostPercent.toFixed(1)}% from sugars</span>` : ""}
        </div>
        <div style="color:var(--amber-bright)">Est. Yield: ${sim.finishedYieldGallons.toFixed(2)} gal (~${sim.bottles750.toFixed(1)} bottles)</div>
      </section>
      <button class="primary-btn" id="btn-simulate">SIMULATE FLAVOR &amp; YIELD &rarr;</button>
    `;

    container.querySelectorAll("[data-preset]").forEach((el) => {
      el.onclick = () => {
        const idx = parseInt(el.dataset.preset, 10);
        const p = PRESETS[idx];
        state.presetIndex = idx;
        state.entries = p.entries.map(([id, pct]) => ({ id, pct }));
        state.agingYears = p.aging;
        state.charId = p.charId;
        state.bottlingProof = p.name.toLowerCase() === "shochu" ? clamp(p.proof, 30, 80) : clamp(p.proof, 80, 135);
        render();
      };
    });

    container.querySelectorAll(".step-btn").forEach((el) => {
      el.onclick = () => {
        updateEntryPct(el.dataset.id, getEntryPct(el.dataset.id) + parseFloat(el.dataset.delta));
        render();
      };
    });

    container.querySelectorAll(".pct-slider").forEach((el) => {
      el.oninput = (ev) => {
        updateEntryPct(el.dataset.id, parseFloat(ev.target.value));
        render();
      };
    });

    container.querySelectorAll(".remove-ing").forEach((el) => {
      el.onclick = () => {
        if (state.entries.length > 1) {
          state.entries = state.entries.filter((x) => x.id !== el.dataset.id);
          render();
        }
      };
    });

    container.querySelectorAll("[data-cat]").forEach((el) => {
      el.onclick = () => { state.category = el.dataset.cat; render(); };
    });

    container.querySelectorAll(".add-ing").forEach((el) => {
      el.onclick = () => {
        if (!state.entries.some((x) => x.id === el.dataset.id)) {
          const cur = state.entries.reduce((a, b) => a + b.pct, 0);
          const initPct = Math.min(5, snapHalf(Math.max(0, 100 - cur)));
          state.entries.push({ id: el.dataset.id, pct: initPct });
          render();
        }
      };
    });

    document.getElementById("btn-simulate").onclick = () => { state.tab = "results"; render(); };
    return;
  }

  if (state.tab === "process") {
    const minProof = isShochu ? 30 : 80;
    const maxProof = isShochu ? 80 : 135;
    state.bottlingProof = clamp(state.bottlingProof, minProof, maxProof);

    const yeast = YEASTS.find((y) => y.id === state.yeastId) || YEASTS[0];
    const charObj = CHARS.find((c) => c.id === state.charId) || CHARS[0];
    const stillObj = STILLS.find((s) => s.id === state.stillId) || STILLS[0];
    const climateObj = CLIMATES.find((c) => c.id === state.climateId) || CLIMATES[0];
    const enzymeObj = ENZYMES.find((en) => en.id === state.enzymeId) || ENZYMES[0];
    const thicknessObj = MASH_THICKNESSES.find((t) => t.id === state.thicknessId) || MASH_THICKNESSES[1];

    container.innerHTML = `
      <section class="section-card">
        <div class="section-title">MATURATION &amp; BOTTLING</div>
        <div class="body-text">Aging Time: ${state.agingYears.toFixed(1)} Years</div>
        <input type="range" id="aging-slider" min="0" max="15" step="0.5" value="${state.agingYears}" />
        <div class="body-text">Bottling Strength: ${state.bottlingProof.toFixed(1)} Proof (${(state.bottlingProof / 2).toFixed(1)}% ABV)${isShochu ? " &bull; Shochu (15%&ndash;40%)" : ""}</div>
        <input type="range" id="proof-slider" min="${minProof}" max="${maxProof}" step="0.5" value="${state.bottlingProof}" />
      </section>
      <div class="process-grid">
        <button class="process-tile" data-picker="YEAST">
          <span class="process-tile-title">YEAST STRAIN &rarr;</span>
          <span class="process-tile-value">${yeast.label.split(" —")[0]} (${yeast.tol}%)</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
        <button class="process-tile" data-picker="CHAR">
          <span class="process-tile-title">BARREL CHAR &rarr;</span>
          <span class="process-tile-value">${charObj.label}</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
        <button class="process-tile" data-picker="STILL">
          <span class="process-tile-title">STILL TYPE &rarr;</span>
          <span class="process-tile-value">${stillObj.label}</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
        <button class="process-tile" data-picker="CLIMATE">
          <span class="process-tile-title">CLIMATE &rarr;</span>
          <span class="process-tile-value">${climateObj.label.split(" (")[0]}</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
        <button class="process-tile" data-picker="ENZYME">
          <span class="process-tile-title">ENZYMES &rarr;</span>
          <span class="process-tile-value">${enzymeObj.short}</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
        <button class="process-tile" data-picker="THICKNESS">
          <span class="process-tile-title">MASH THICKNESS &rarr;</span>
          <span class="process-tile-value">${thicknessObj.short}</span>
          <span class="process-tile-sub">Tap to change</span>
        </button>
      </div>
    `;
    document.getElementById("aging-slider").oninput = (e) => { state.agingYears = parseFloat(e.target.value); render(); };
    document.getElementById("proof-slider").oninput = (e) => { state.bottlingProof = parseFloat(e.target.value); render(); };
    container.querySelectorAll("[data-picker]").forEach((el) => {
      el.onclick = () => openPicker(el.dataset.picker);
    });
    return;
  }

  container.innerHTML = `
    <section class="section-card">
      <div class="section-title">SPIRIT APPEARANCE</div>
      <div style="color:var(--amber-bright);font-weight:700;font-size:15px">${sim.styleLabel}</div>
      <div class="body-text">${sim.colorName}</div>
    </section>
    <section class="section-card">
      <div class="section-title">FLAVOR PROFILE RADAR CHART</div>
      ${renderRadarSvg(sim.flavor)}
    </section>
    <section class="section-card">
      <div class="section-title">TASTING NOTES</div>
      <div class="body-text">${sim.tastingNotes}</div>
    </section>
    <button class="primary-btn" id="btn-tweak">Tweak Mash Bill</button>
  `;
  document.getElementById("btn-tweak").onclick = () => { state.tab = "mash"; render(); };
}

function getEntryPct(id) {
  return (state.entries.find((e) => e.id === id) || { pct: 0 }).pct;
}

function updateEntryPct(id, requested) {
  const others = state.entries.filter((e) => e.id !== id).reduce((a, b) => a + b.pct, 0);
  const maxAllowed = snapHalf(Math.max(0, 100 - others));
  const clamped = clamp(snapHalf(requested), 0, maxAllowed);
  state.entries = state.entries.map((e) => (e.id === id ? { ...e, pct: clamped } : e));
}

function openPicker(type) {
  const modal = document.getElementById("picker-modal");
  const title = document.getElementById("picker-title");
  const list = document.getElementById("picker-options");

  let items = [];
  let selectedId = "";
  let onSelect = null;

  if (type === "YEAST") {
    title.textContent = "Select Yeast Strain";
    items = YEASTS.map((y) => ({ id: y.id, label: y.label }));
    selectedId = state.yeastId;
    onSelect = (id) => { state.yeastId = id; };
  } else if (type === "CHAR") {
    title.textContent = "Select Barrel Char";
    items = CHARS.map((c) => ({ id: c.id, label: c.label }));
    selectedId = state.charId;
    onSelect = (id) => { state.charId = id; };
  } else if (type === "STILL") {
    title.textContent = "Select Still Type";
    items = STILLS.map((s) => ({ id: s.id, label: s.label }));
    selectedId = state.stillId;
    onSelect = (id) => { state.stillId = id; };
  } else if (type === "CLIMATE") {
    title.textContent = "Select Warehouse Climate";
    items = CLIMATES.map((c) => ({ id: c.id, label: c.label }));
    selectedId = state.climateId;
    onSelect = (id) => { state.climateId = id; };
  } else if (type === "ENZYME") {
    title.textContent = "Select Enzyme Package";
    items = ENZYMES.map((en) => ({ id: en.id, label: en.label }));
    selectedId = state.enzymeId;
    onSelect = (id) => { state.enzymeId = id; };
  } else {
    title.textContent = "Select Mash Thickness";
    items = MASH_THICKNESSES.map((t) => ({ id: t.id, label: t.label }));
    selectedId = state.thicknessId;
    onSelect = (id) => { state.thicknessId = id; };
  }

  list.innerHTML = items.map((it) => `
    <button class="picker-option ${it.id === selectedId ? "selected" : ""}" data-id="${it.id}">${it.label}</button>
  `).join("");

  list.querySelectorAll(".picker-option").forEach((el) => {
    el.onclick = () => {
      onSelect(el.dataset.id);
      modal.classList.add("hidden");
      render();
    };
  });

  modal.classList.remove("hidden");
}

function renderSavedRecipes() {
  const list = document.getElementById("saved-recipes-list");
  const recipes = loadSavedRecipes();
  if (!recipes.length) {
    list.innerHTML = `<div class="muted-text">No saved recipes yet. Name your current mash bill above to keep it here for future tweaks.</div>`;
    return;
  }
  list.innerHTML = recipes.map((r) => `
    <div class="recipe-card">
      <div class="row-between">
        <strong style="color:var(--amber-bright);font-size:14px">${r.name}</strong>
        <button class="icon-close del-recipe" data-id="${r.id}">&times;</button>
      </div>
      <div class="muted-text">${r.mashVolumeGal.toFixed(2)} gal &bull; ${r.entries.length} ingredients &bull; ${r.agingYears.toFixed(1)} yr &bull; ${Math.round(r.bottlingProof)} proof</div>
      <button class="outline-btn load-recipe" data-id="${r.id}" style="width:100%">Load to Modify</button>
    </div>
  `).join("");

  list.querySelectorAll(".load-recipe").forEach((el) => {
    el.onclick = () => {
      const rec = loadSavedRecipes().find((x) => x.id === el.dataset.id);
      if (!rec) return;
      state.mashVolumeGal = clamp(rec.mashVolumeGal, 1, 55);
      state.entries = rec.entries.map(([id, pct]) => ({ id, pct }));
      state.agingYears = rec.agingYears;
      state.charId = rec.charId || "CHAR_3";
      state.stillId = rec.stillId || "POT";
      state.climateId = rec.climateId || "HOT";
      state.enzymeId = rec.enzymeId || "NONE";
      state.thicknessId = rec.thicknessId || "STANDARD";
      state.bottlingProof = rec.bottlingProof;
      document.getElementById("recipes-modal").classList.add("hidden");
      state.tab = "mash";
      render();
    };
  });

  list.querySelectorAll(".del-recipe").forEach((el) => {
    el.onclick = () => {
      const rec = loadSavedRecipes().find((x) => x.id === el.dataset.id);
      if (!rec) return;
      state.pendingDeleteId = rec.id;
      document.getElementById("confirm-message").textContent = `Are you sure you want to delete "${rec.name}"? This cannot be undone.`;
      document.getElementById("confirm-modal").classList.remove("hidden");
    };
  });
}

function finishSplash() {
  const splash = document.getElementById("splash-screen");
  const shell = document.getElementById("app-shell");
  if (!splash.classList.contains("hidden")) {
    splash.classList.add("hidden");
    shell.classList.remove("hidden");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("splash-video");
  video.volume = 0;
  video.muted = true;
  video.play().catch(() => {});
  video.addEventListener("ended", finishSplash);
  video.addEventListener("error", finishSplash);
  setTimeout(finishSplash, 3500);

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => { state.tab = btn.dataset.tab; render(); };
  });

  const recipesModal = document.getElementById("recipes-modal");
  const nameInput = document.getElementById("recipe-name-input");
  const saveBtn = document.getElementById("save-recipe-btn");

  document.getElementById("btn-recipes").onclick = () => {
    renderSavedRecipes();
    recipesModal.classList.remove("hidden");
  };
  document.getElementById("close-recipes-modal").onclick = () => recipesModal.classList.add("hidden");
  document.getElementById("done-recipes-btn").onclick = () => recipesModal.classList.add("hidden");

  nameInput.oninput = () => { saveBtn.disabled = !nameInput.value.trim(); };
  saveBtn.onclick = () => {
    const name = nameInput.value.trim();
    if (!name) return;
    const recipes = loadSavedRecipes();
    recipes.unshift({
      id: String(Date.now()),
      name,
      mashVolumeGal: state.mashVolumeGal,
      entries: state.entries.map((e) => [e.id, e.pct]),
      agingYears: state.agingYears,
      charId: state.charId,
      stillId: state.stillId,
      climateId: state.climateId,
      enzymeId: state.enzymeId,
      thicknessId: state.thicknessId,
      bottlingProof: state.bottlingProof
    });
    saveRecipesList(recipes);
    nameInput.value = "";
    saveBtn.disabled = true;
    renderSavedRecipes();
  };

  const pickerModal = document.getElementById("picker-modal");
  document.getElementById("close-picker-modal").onclick = () => pickerModal.classList.add("hidden");
  document.getElementById("close-picker-btn").onclick = () => pickerModal.classList.add("hidden");

  const confirmModal = document.getElementById("confirm-modal");
  document.getElementById("cancel-delete-btn").onclick = () => {
    state.pendingDeleteId = null;
    confirmModal.classList.add("hidden");
  };
  document.getElementById("confirm-delete-btn").onclick = () => {
    if (state.pendingDeleteId) {
      saveRecipesList(loadSavedRecipes().filter((r) => r.id !== state.pendingDeleteId));
      state.pendingDeleteId = null;
      renderSavedRecipes();
    }
    confirmModal.classList.add("hidden");
  };

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  render();
});
