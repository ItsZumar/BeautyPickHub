export type Product = {
  id: number;
  name: string;
  subtitle: string;
  price: number;
  category: "Skincare" | "Makeup" | "Haircare" | "Self-care";
  tag?: string;
  gradient: string;
  dotGradient: string;
  description: string;
  benefits: string[];
  ingredients: string;
  size: string;
  rating: number;
  reviews: number;
};

export const products: Product[] = [
  {
    id: 1, name: "Radiance Serum", subtitle: "Vitamin C · Niacinamide", price: 48,
    category: "Skincare", tag: "Best Seller",
    gradient: "from-violet-100 to-purple-50", dotGradient: "from-violet-300 to-purple-300",
    description: "A brightening powerhouse that visibly evens skin tone and boosts radiance from the very first use. Lightweight, fast-absorbing, and packed with 15% stabilised Vitamin C and 5% Niacinamide to target dark spots, refine pores, and strengthen the skin barrier.",
    benefits: ["Brightens & evens skin tone", "Minimises dark spots & hyperpigmentation", "Refines pores", "Strengthens skin barrier"],
    ingredients: "Ascorbic Acid 15%, Niacinamide 5%, Hyaluronic Acid, Ferulic Acid, Vitamin E, Aloe Vera Extract",
    size: "30 ml", rating: 4.9, reviews: 2140,
  },
  {
    id: 2, name: "Hydra Boost Cream", subtitle: "Hyaluronic Acid · Aloe", price: 38,
    category: "Skincare", tag: "New",
    gradient: "from-pink-100 to-fuchsia-50", dotGradient: "from-pink-300 to-fuchsia-300",
    description: "An ultra-rich yet weightless moisturiser that delivers 72-hour hydration. Multi-weight Hyaluronic Acid draws moisture deep into the skin, while Aloe Vera calms and soothes for a plump, dewy finish that lasts all day.",
    benefits: ["72-hour deep hydration", "Plumps & smooths fine lines", "Calms redness & sensitivity", "Non-greasy, fast-absorbing"],
    ingredients: "Hyaluronic Acid (3 molecular weights), Aloe Barbadensis Leaf Juice, Ceramide NP, Panthenol, Squalane, Shea Butter",
    size: "50 ml", rating: 4.8, reviews: 1876,
  },
  {
    id: 3, name: "Gentle Cleansing Foam", subtitle: "Rose Water · Ceramides", price: 24,
    category: "Skincare", tag: "Popular",
    gradient: "from-sky-100 to-blue-50", dotGradient: "from-sky-300 to-blue-300",
    description: "A pillowy, sulphate-free foam cleanser that melts away makeup, SPF, and impurities without stripping the skin. Infused with Bulgarian Rose Water and skin-identical Ceramides to cleanse, calm, and restore your barrier in one gentle step.",
    benefits: ["Sulphate & fragrance free", "Removes makeup & SPF", "Restores moisture barrier", "Suitable for sensitive skin"],
    ingredients: "Rosa Damascena (Rose) Water, Ceramide NP, Ceramide AP, Glycerin, Allantoin, Green Tea Extract",
    size: "150 ml", rating: 4.7, reviews: 983,
  },
  {
    id: 4, name: "Petal Toning Mist", subtitle: "Rosewater · Green Tea", price: 32,
    category: "Skincare",
    gradient: "from-indigo-100 to-violet-50", dotGradient: "from-indigo-300 to-violet-300",
    description: "A refreshing facial mist that balances, tones, and preps your skin for the next step in your routine. Antioxidant-rich Green Tea paired with soothing Bulgarian Rosewater tightens pores and leaves a dewy, porcelain finish.",
    benefits: ["Balances skin pH", "Tightens & refines pores", "Antioxidant protection", "Use morning & evening"],
    ingredients: "Rosa Damascena Water, Camellia Sinensis (Green Tea) Leaf Extract, Witch Hazel, Glycerin, Centella Asiatica",
    size: "100 ml", rating: 4.6, reviews: 754,
  },
  {
    id: 5, name: "Velvet Lip Tint", subtitle: "Sheer · Buildable Colour", price: 22,
    category: "Makeup", tag: "New",
    gradient: "from-pink-100 to-rose-50", dotGradient: "from-pink-300 to-rose-300",
    description: "A sheer-to-buildable lip tint that delivers a soft wash of petal-pink colour with a moisturising, velvet finish. Enriched with Jojoba Oil and Vitamin E to keep lips soft, supple, and never dry.",
    benefits: ["Sheer to buildable coverage", "All-day moisture", "Non-sticky finish", "Cruelty-free & vegan"],
    ingredients: "Jojoba Seed Oil, Vitamin E, Castor Oil, Shea Butter, Natural Pigments",
    size: "4 g", rating: 4.7, reviews: 612,
  },
  {
    id: 6, name: "Dewy Setting Mist", subtitle: "Glycerin · Aloe Vera", price: 28,
    category: "Makeup", tag: "Fan Fave",
    gradient: "from-fuchsia-100 to-pink-50", dotGradient: "from-fuchsia-300 to-pink-300",
    description: "Lock in your look with a weightless mist that sets makeup and gives skin an instant dewy glow. Glycerin and Aloe Vera hydrate throughout the day while a micro-fine spray binds makeup for up to 16 hours of wear.",
    benefits: ["Sets makeup for 16 hours", "Instant dewy glow", "Hydrates throughout the day", "Refreshes mid-day"],
    ingredients: "Aloe Barbadensis Leaf Juice, Glycerin, Sodium PCA, Cucumber Extract, Rose Petal Extract",
    size: "75 ml", rating: 4.8, reviews: 1420,
  },
  {
    id: 7, name: "Soft Glow Highlighter", subtitle: "Pearl · Vitamin E", price: 36,
    category: "Makeup",
    gradient: "from-violet-100 to-pink-50", dotGradient: "from-violet-200 to-pink-200",
    description: "A finely-milled, buildable highlighter that adds an ethereal pearl glow to cheekbones, brow bones, and inner corners. The buttery formula blends seamlessly and never looks glittery or overdone.",
    benefits: ["Buildable pearl luminosity", "Finely milled, no glitter", "Blends seamlessly", "Suitable for all skin tones"],
    ingredients: "Mica, Silica, Vitamin E, Jojoba Esters, Dimethicone, Synthetic Fluorphlogopite",
    size: "8 g", rating: 4.6, reviews: 489,
  },
  {
    id: 8, name: "Cloud Foundation", subtitle: "SPF 30 · Lightweight", price: 52,
    category: "Makeup", tag: "Best Seller",
    gradient: "from-sky-100 to-violet-50", dotGradient: "from-sky-200 to-violet-200",
    description: "A cloud-light liquid foundation with SPF 30 that blurs imperfections and unifies skin tone for a natural, second-skin finish. Breathable, buildable, and comfortable for 12-hour wear.",
    benefits: ["SPF 30 broad-spectrum", "12-hour wear", "Buildable to medium coverage", "Natural second-skin finish"],
    ingredients: "Zinc Oxide, Titanium Dioxide, Hyaluronic Acid, Niacinamide, Glycerin, Dimethicone",
    size: "30 ml", rating: 4.9, reviews: 3201,
  },
  {
    id: 9, name: "Silk Repair Mask", subtitle: "Keratin · Argan Oil", price: 42,
    category: "Haircare", tag: "Best Seller",
    gradient: "from-indigo-100 to-sky-50", dotGradient: "from-indigo-300 to-sky-300",
    description: "An intensive weekly treatment mask that rebuilds damaged hair fibres from within. Hydrolysed Keratin repairs breaks and split ends while Argan Oil seals the cuticle, leaving hair visibly stronger, smoother, and mirror-glossy.",
    benefits: ["Repairs & strengthens bonds", "Eliminates frizz", "Mirror-like shine", "Color-safe formula"],
    ingredients: "Hydrolysed Keratin, Argan Oil, Panthenol, Amino Acids, Silk Proteins, Camellia Sinensis Extract",
    size: "200 ml", rating: 4.9, reviews: 1670,
  },
  {
    id: 10, name: "Scalp Refresh Serum", subtitle: "Peppermint · Biotin", price: 38,
    category: "Haircare",
    gradient: "from-sky-100 to-indigo-50", dotGradient: "from-sky-300 to-indigo-300",
    description: "A targeted scalp serum that stimulates circulation, balances oil production, and creates the ideal environment for healthy hair growth. Peppermint awakens the scalp while Biotin strengthens hair from root to tip.",
    benefits: ["Stimulates hair growth", "Balances scalp oil", "Reduces hair fall", "Tingling, refreshing sensation"],
    ingredients: "Mentha Piperita (Peppermint) Oil, Biotin, Caffeine, Niacinamide, Zinc PCA, Salicylic Acid 0.5%",
    size: "50 ml", rating: 4.7, reviews: 892,
  },
  {
    id: 11, name: "Blush Dry Shampoo", subtitle: "Rice Starch · Rose", price: 20,
    category: "Haircare", tag: "New",
    gradient: "from-pink-100 to-violet-50", dotGradient: "from-pink-200 to-violet-200",
    description: "A weightless dry shampoo powered by Rice Starch that absorbs excess oil and adds fresh volume without residue. Delicate Rose fragrance leaves hair smelling clean and beautifully scented.",
    benefits: ["Zero white residue", "Absorbs oil instantly", "Boosts volume & texture", "Light rose scent"],
    ingredients: "Oryza Sativa (Rice) Starch, Rosa Canina Flower Extract, Silica, Butane, Isobutane",
    size: "150 ml", rating: 4.5, reviews: 441,
  },
  {
    id: 12, name: "Lavender Bath Soak", subtitle: "Dead Sea Salt · Lavender", price: 30,
    category: "Self-care", tag: "Popular",
    gradient: "from-violet-100 to-indigo-50", dotGradient: "from-violet-300 to-indigo-300",
    description: "Turn bath time into a ritual with this mineral-rich soak. Dead Sea Salt draws out toxins and relieves tension, while pure Lavender Essential Oil calms the nervous system for a deeply restorative, spa-like experience.",
    benefits: ["Relieves muscle tension", "Deep detox & purification", "Promotes restful sleep", "Softens & smooths skin"],
    ingredients: "Dead Sea Salt, Lavandula Angustifolia (Lavender) Oil, Magnesium Sulphate, Sweet Almond Oil, Vitamin E",
    size: "300 g", rating: 4.8, reviews: 1130,
  },
  {
    id: 13, name: "Rose Body Butter", subtitle: "Shea · Rosehip Oil", price: 34,
    category: "Self-care",
    gradient: "from-pink-100 to-fuchsia-50", dotGradient: "from-pink-300 to-fuchsia-200",
    description: "A luxuriously thick body butter that melts on contact and absorbs without greasiness. Unrefined Shea Butter provides deep, lasting moisture, while Rosehip Oil fades scars, stretch marks, and uneven tone for silky-smooth skin.",
    benefits: ["24-hour deep moisture", "Fades scars & stretch marks", "Non-greasy formula", "Delicate rose scent"],
    ingredients: "Butyrospermum Parkii (Shea) Butter, Rosa Canina (Rosehip) Seed Oil, Mango Butter, Jojoba Oil, Vitamin C",
    size: "200 ml", rating: 4.7, reviews: 876,
  },
  {
    id: 14, name: "Calm Facial Oil", subtitle: "Jojoba · Blue Tansy", price: 58,
    category: "Skincare", tag: "Luxury",
    gradient: "from-blue-100 to-sky-50", dotGradient: "from-blue-300 to-sky-300",
    description: "A calming, balancing facial oil perfect for sensitive and reactive skin. Rare Blue Tansy provides powerful anti-inflammatory relief while Jojoba mimics the skin's natural sebum for a perfectly balanced, nourished complexion.",
    benefits: ["Calms redness & rosacea", "Balances oil production", "Deep nourishment", "Suitable for sensitive skin"],
    ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Tanacetum Annuum (Blue Tansy) Oil, Sea Buckthorn, Rosehip Oil, Vitamin E",
    size: "30 ml", rating: 4.9, reviews: 567,
  },
  {
    id: 15, name: "Pillow Mist", subtitle: "Chamomile · Lavender", price: 26,
    category: "Self-care", tag: "Fan Fave",
    gradient: "from-violet-100 to-pink-50", dotGradient: "from-violet-200 to-pink-200",
    description: "A dreamy bedtime ritual in a bottle. Mist onto your pillow and pulse points to help your mind unwind and drift into a deeper, more restful sleep. Pure Chamomile and Lavender essential oils work in harmony to quiet the mind.",
    benefits: ["Promotes deep sleep", "Reduces bedtime anxiety", "Long-lasting calming scent", "100% natural fragrance"],
    ingredients: "Aqua, Lavandula Angustifolia Oil, Chamomilla Recutita Extract, Alcohol Denat., Valerian Root Extract",
    size: "100 ml", rating: 4.8, reviews: 2034,
  },
  {
    id: 16, name: "Nourish Hair Oil", subtitle: "Coconut · Sweet Almond", price: 44,
    category: "Haircare",
    gradient: "from-fuchsia-100 to-violet-50", dotGradient: "from-fuchsia-200 to-violet-200",
    description: "A lightweight, non-greasy hair oil that tames frizz, adds brilliant shine, and deeply conditions from root to tip. Use as a pre-wash treatment, overnight mask, or finishing serum for effortlessly lustrous hair every day.",
    benefits: ["Tames frizz & flyaways", "Brilliant shine & softness", "Use pre-wash or as finish", "No greasy residue"],
    ingredients: "Cocos Nucifera (Coconut) Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Argan Oil, Vitamin E, Camellia Oil",
    size: "100 ml", rating: 4.7, reviews: 723,
  },
];

export const categories = ["Skincare", "Makeup", "Haircare", "Self-care"] as const;

export const priceRanges = [
  { label: "Under $25",   min: 0,   max: 25  },
  { label: "$25 – $40",   min: 25,  max: 40  },
  { label: "$40 – $60",   min: 40,  max: 60  },
  { label: "Over $60",    min: 60,  max: Infinity },
] as const;
