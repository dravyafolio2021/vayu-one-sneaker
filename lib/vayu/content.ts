export const VAYU = {
  name: "VAYU One",
  price: 6499,
  compareNote: "Big-brand runners cost ₹9,000–12,000",
  emi: "or ₹1,083/month for 6 months",
  productHandle: "vayu-one",
  frames: { count: 120, path: (i: number) => `/vayu/frames/t${String(i).padStart(3, "0")}.webp` },
};

export const PERKS = [
  { title: "Free size exchange", body: "Wrong size? We swap it within 48 hours, no questions." },
  { title: "30-day wear test", body: "Walk in them for a month. Not for you, full refund." },
  { title: "Cash on delivery", body: "Pay when they reach your door, anywhere in India." },
];

export const COLOURWAYS = [
  { id: "chalk", name: "Chalk", note: "Saffron heel clip, gum sole", image: "/vayu/hero.webp", swatch: "#e9e4da" },
  { id: "slate", name: "Monsoon Slate", note: "Teal heel clip, dark sole", image: "/vayu/colour-a.webp", swatch: "#5d6166" },
  { id: "night", name: "Night Shift", note: "All black, saffron clip", image: "/vayu/colour-b.webp", swatch: "#1d1c1b" },
] as const;

export const SIZES = [6, 7, 8, 9, 10, 11] as const;

export const DAY = [
  {
    time: "8:40 am",
    title: "The metro sprint",
    body: "Platform 2, doors closing. A foam midsole that springs back, so the run doesn't land in your knees.",
    image: "/vayu/metro.webp",
  },
  {
    time: "1:15 pm",
    title: "Eight hours under a desk",
    body: "Smart enough for the office, soft enough to forget you're wearing them. The knit breathes when the AC doesn't.",
    image: "/vayu/office.webp",
  },
  {
    time: "7:30 pm",
    title: "The walk home in the rain",
    body: "Wet tiles, puddles, metro stairs. Siped gum rubber grips, and the knit sheds water instead of drinking it.",
    image: "/vayu/street.webp",
  },
];

export const LAYERS = [
  { label: "01", title: "Water-repellent knit", body: "Engineered knit with a repellent finish. Breathes in May, sheds rain in July." },
  { label: "02", title: "Saffron heel clip", body: "Translucent TPU cradle that locks the heel so it doesn't slip on stairs." },
  { label: "03", title: "Rebound foam, 32 mm heel", body: "Soft on landing, springy on push-off. Shaped with one wave groove for flex." },
  { label: "04", title: "Siped gum outsole", body: "Hexagon grip pods with deep sipes under the forefoot for wet roads." },
];

export const OBJECTIONS = [
  { q: "What if the size is wrong?", a: "Use the fit finder below: it converts from the brand you already wear. If it's still off, we exchange it free within 48 hours." },
  { q: "Will they survive a Mumbai monsoon?", a: "The knit has a water-repellent finish and dries in about 40 minutes. The gum outsole is siped for wet tiles." },
  { q: "Are they comfortable for a full day?", a: "A 32 mm rebound foam heel, a soft sockliner and a knit that stretches with your foot. Wear them for 30 days to decide." },
  { q: "Why not just buy a big brand?", a: "Comparable big-brand runners cost ₹9,000–12,000. VAYU sells direct, so you pay for the shoe, not the ad campaign." },
  { q: "How long will they last?", a: "Rated for 600–800 km of walking, with a 6-month warranty against sole separation and seam failure." },
  { q: "Can I pay on delivery?", a: "Yes. Cash on delivery is available across India, and UPI or card if you prefer." },
];

export const COMPARE = {
  columns: ["VAYU One", "Big-brand runner", "Budget sneaker"],
  rows: [
    ["Price", "₹6,499", "₹9,000–12,000", "₹1,500–2,500"],
    ["Rain-ready upper", "Water-repellent knit", "Mesh, soaks through", "Synthetic, traps heat"],
    ["Wet-road grip", "Siped gum rubber", "Varies by model", "Hard rubber, slips"],
    ["Size help before you buy", "Brand-to-brand fit finder", "Generic size chart", "None"],
    ["Wrong size", "Free exchange in 48 h", "Return, then reorder", "Often no returns"],
  ],
};

export const FAQ = [
  { q: "Do they run true to size?", a: "VAYU follows UK sizing. Nike and ASICS wearers usually go half a size up, which the fit finder handles for you." },
  { q: "Can I wash them?", a: "Remove the insole and laces, hand-wash the upper with mild soap and air-dry away from direct sun." },
  { q: "How fast is delivery?", a: "Metro cities in 2–3 days, the rest of India in 4–6 days." },
  { q: "Is VAYU a real brand?", a: "No. VAYU is a concept by Claraverse to show how a CRO-led, agent-ready sneaker store is built. Nothing here is for sale." },
];

export const CRO_NOTES: Record<string, { principle: string; detail: string; moves: string }> = {
  hero: {
    principle: "Name the job, show the price, remove the risk",
    detail: "The product turns as you scroll, so the first screen is the shoe from every angle. Price and three risk reversals appear before any feature copy.",
    moves: "Bounce rate, scroll depth",
  },
  day: {
    principle: "Sell the day, not the spec sheet",
    detail: "Three moments every city commuter recognises. Each one quietly answers a fear: knee impact, office looks, wet roads.",
    moves: "Time on page, emotional fit",
  },
  anatomy: {
    principle: "Prove quality you can't touch online",
    detail: "Pulling the shoe apart replaces 'premium materials' with four specific parts and numbers.",
    moves: "Trust, add-to-cart rate",
  },
  rain: {
    principle: "Demonstrate the claim",
    detail: "Water beading off the knit in slow motion is more believable than the word 'water-repellent'.",
    moves: "Objection removal for monsoon buyers",
  },
  fit: {
    principle: "Kill the #1 reason shoes get returned",
    detail: "Size is the top reason footwear comes back. A brand-to-brand converter gives a size with a reason, and the trace shows exactly how it was worked out.",
    moves: "Return rate, add-to-cart confidence",
  },
  buy: {
    principle: "One decision at a time",
    detail: "Colour, then size, then one button. The size from the fit finder is pre-selected, and the price never changes as you choose.",
    moves: "Add-to-cart rate",
  },
  objections: {
    principle: "Say the doubt out loud",
    detail: "Each card is a real reason people abandon a footwear cart, answered with something checkable on this page.",
    moves: "Checkout starts",
  },
};
