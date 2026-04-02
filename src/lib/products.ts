export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  shortDesc: string;
  longDesc: string;
  material: string;
  origin: string;
  careNote: string;
  images: string[];
};

export const PRODUCTS: Product[] = [
  {
    slug: "muga-mekhela-chador",
    name: "Muga Mekhela Chador",
    subtitle: "The Golden Heirloom",
    shortDesc:
      "Handwoven in the world's only naturally golden silk — a regal two-piece drape from the looms of Sualkuchi.",
    longDesc:
      "The Muga Mekhela Chador is the most coveted garment in Assamese heritage. Woven on traditional pit looms by master weavers, each piece takes weeks of meticulous craftsmanship. The natural golden sheen of Muga silk deepens with every wash and wear, making it a garment that grows more beautiful with time. Passed from mother to daughter across generations, it carries the story of Assam's golden valleys and the hands that shaped them.",
    material: "100% Pure Muga Silk",
    origin: "Sualkuchi, Assam",
    careNote: "Dry clean only. Store folded in a muslin cloth away from direct sunlight.",
    images: [
      "/images/muga-mekhela-1.jpeg",
      "/images/muga-mekhela-2.jpeg",
      "/images/muga-mekhela-3.jpeg",
      "/images/muga-mekhela-4.jpeg",
    ],
  },
  {
    slug: "eri-silk-shawl",
    name: "Eri Silk Shawl",
    subtitle: "Warmth Woven in White",
    shortDesc:
      "The Ahimsa silk — spun without harming the silkworm, draped in the softest ivory warmth.",
    longDesc:
      "Eri silk is unique to Assam and northeast India, known for its distinctive thick, cottony texture and natural off-white hue. Unlike conventional silk, Eri is harvested after the silkworm completes its life cycle — earning it the name 'Ahimsa silk' or peace silk. The Eri Silk Shawl is handspun and handwoven by indigenous tribal weavers, preserving centuries of ecological wisdom in every thread.",
    material: "100% Pure Eri Silk",
    origin: "Majuli & Sivasagar, Assam",
    careNote: "Hand wash in cold water with mild soap. Do not wring. Dry in shade.",
    images: [
      "/images/eri-1 (1).jpeg",
      "/images/eri-1 (2).jpeg",
      "/images/eri-1 (3).jpeg",
      "/images/eri-1 (4).jpeg",
    ],
  },
  {
    slug: "paat-silk-dupatta",
    name: "Paat Silk Dupatta",
    subtitle: "The Luminous Weave",
    shortDesc:
      "Mulberry silk at its purest — a shimmering dupatta in the tradition of Assam's finest loom work.",
    longDesc:
      "Paat silk, derived from the mulberry silkworm, is Assam's most lustrous variety. Distinguished by its brilliant sheen and fluid drape, the Paat Silk Dupatta is woven with fine traditional motifs — peacocks, elephants, and geometric borders — that tell the story of Assamese decorative arts. Each dupatta is a collaboration between ancient pattern cards and the intuition of the weaver.",
    material: "100% Mulberry (Paat) Silk",
    origin: "Sualkuchi, Assam",
    careNote: "Dry clean recommended. Store flat to preserve the natural sheen.",
    images: [
      "/images/paat-silk.png",
      "/images/paat-silk.png",
      "/images/paat-silk.png",
    ],
  },
  {
    slug: "natural-dye-eri-stole",
    name: "Natural Dye Eri Stole",
    subtitle: "Colours from the Earth",
    shortDesc:
      "Eri silk stole dyed with forest botanicals — indigo, pomegranate, and turmeric from Assam's biodiversity.",
    longDesc:
      "This stole is a living palette. Woven from hand-spun Eri silk and dyed exclusively with plant-based pigments sourced from the forests of Assam, each piece emerges as a singular work of nature. Pomegranate rind yields warm amber, indigo from local plants creates deep blue-greens, and turmeric lends a golden warmth. No two stoles are identical — each carries the unique character of its natural dye bath.",
    material: "Eri Silk with Natural Botanical Dyes",
    origin: "Goalpara & Kamrup, Assam",
    careNote:
      "Hand wash in cold water separately. Slight natural colour variation is part of the character.",
    images: [
      "/images/eri-silk.png",
      "/images/section5-illustration.png",
      "/images/section4-illustration.png",
    ],
  },
  {
    slug: "muga-bridal-saree",
    name: "Muga Bridal Saree",
    subtitle: "Worn on the Most Sacred Day",
    shortDesc:
      "A full Muga silk saree with intricate border motifs — the definitive bridal garment of Assam.",
    longDesc:
      "In Assamese tradition, no bridal ensemble is complete without Muga. The Muga Bridal Saree from JUTHIKA is woven by senior master weavers incorporating traditional border motifs — Gokharu, Singha, and floral Jaapi patterns — that hold deep cultural significance. The six-yard golden drape reflects light like sunlight on water, embodying the idea that the wearer should glow from within.",
    material: "Pure Muga Silk, Handwoven with Zari accents",
    origin: "Sualkuchi, Assam",
    careNote: "Dry clean only. Wrap in tissue paper before storing.",
    images: [
      "/images/bridal1 (1).jpeg",
      "/images/bridal1 (2).jpeg",
      "/images/bridal1 (3).jpeg",
    ],
  },
  {
    slug: "handloom-silk-fabric",
    name: "Handloom Fabric Yardage",
    subtitle: "The Weaver's Gift to the Tailor",
    shortDesc:
      "Custom-cut Paat silk fabric by the metre — for those who wish to design their own heritage garment.",
    longDesc:
      "For the discerning wearer who values bespoke creation, JUTHIKA offers handloom Paat silk fabric sold by the metre. Each roll is woven in traditional patterns on pit looms in Sualkuchi's weaving villages, then inspected by hand for consistency of weave and thread. Whether you envision a blouse, a kurta, or a contemporary jacket, this fabric carries the authority of genuine Assamese handloom.",
    material: "Paat (Mulberry) Silk Fabric",
    origin: "Sualkuchi Weaving Cooperative, Assam",
    careNote: "Pre-wash before cutting. Dry clean finished garments.",
    images: [
      "/images/paat-silk.png",
      "/images/paat-silk.png",
      "/images/paat-silk.png",
    ],
  },
  {
    slug: "eri-heritage-wrap",
    name: "Eri Heritage Wrap",
    subtitle: "The Artisan's Embrace",
    shortDesc:
      "A large-format Eri silk wrap — undyed, unbleached, and entirely natural for everyday luxury.",
    longDesc:
      "The Eri Heritage Wrap celebrates the unadorned beauty of pure Eri silk in its most natural state. Left undyed to retain the silk's organic ivory character, this wrap is as versatile as it is beautiful — worn as a shawl, a stole, or a meditation blanket. Handspun by women weavers from the tribal communities of the Brahmaputra valley, each thread carries the heritage of an ancient craft in its simplest, most honest form.",
    material: "Undyed, Unbleached Pure Eri Silk",
    origin: "Dhemaji & Jorhat, Assam",
    careNote: "Hand wash gently. The natural texture softens beautifully with each wash.",
    images: [
      "/images/eri-silk.png",
      "/images/section5-illustration.png",
      "/images/muga-silk.png",
    ],
  },

  // ── Bridal Collection ────────────────────────────────────────────────────────
  {
    slug: "bridal-mekhela-set",
    name: "Bridal Mekhela Set",
    subtitle: "For the Sacred Union",
    shortDesc:
      "A full Muga Mekhela Chador set in heritage gold — the definitive Assamese bridal ensemble, woven for a lifetime.",
    longDesc:
      "Handwoven by Juthika's most senior master weavers, this Bridal Mekhela Set is designed for the Assamese bride who wishes to wear her heritage on the most important day of her life. The Mekhela (lower wrap) and Chador (upper drape) are woven together as a matched set — every border motif, every Gokharu diamond, every Sinhamukha medallion aligned perfectly across both pieces. The natural golden Muga silk deepens over years of wear, becoming an heirloom passed through generations.",
    material: "Pure Muga Silk with Zari border, matched two-piece set",
    origin: "Sualkuchi Master Weavers, Assam",
    careNote: "Dry clean only. Store each piece folded separately in acid-free tissue. Air every six months.",
    images: [
      "/images/bridal2 (1).jpg",
      "/images/bridal2 (2).jpg",
      "/images/bridal2 (3).jpg",
      "/images/bridal2 (4).jpg",
    ],
  },
  {
    slug: "paat-bridal-saree",
    name: "Paat Bridal Saree",
    subtitle: "Radiant as the Morning River",
    shortDesc:
      "Six yards of luminous Paat silk — fine as whispered silk, brilliant as river light, made for the bride who shimmers.",
    longDesc:
      "Woven on pit looms in Sualkuchi with the finest mulberry-fed Paat silk thread, this bridal saree is distinguished by its extraordinary sheerness and light-catching brilliance. Traditional Assamese motifs — the Kingkhap lotus border, paired peacocks, and the Saraswati Jaapi — frame the six-yard drape in a language of ancestral beauty. For the bride who wants the luminosity of silk without the weight of tradition holding her back.",
    material: "Pure Paat (Mulberry) Silk with traditional Kinkhab border",
    origin: "Sualkuchi, Assam",
    careNote: "Dry clean only. Do not fold the border. Store flat in a cotton cover.",
    images: [
      "/images/bridal3 (1).png",
      "/images/bridal3 (2).png",
      "/images/bridal3 (3).png",
      "/images/bridal3 (4).png",
    ],
  },
  {
    slug: "eri-bridal-shawl",
    name: "Eri Bridal Shawl",
    subtitle: "The Bride's First Warmth",
    shortDesc:
      "Ivory Eri silk in a full bridal shawl — worn over the shoulders as a blessing, woven as a keepsake.",
    longDesc:
      "In many Assamese communities, a fine Eri shawl is draped over the bride's shoulders by her mother just before she leaves the home — a gesture of blessing, warmth, and continuity. Our Eri Bridal Shawl is handspun and handwoven in a large format to honour this tradition. Left in its natural ivory and dyed only at the borders with plant-based saffron and turmeric, it pairs with any bridal ensemble while standing as a quietly sacred object in its own right.",
    material: "Handspun Eri Silk with natural-dye border",
    origin: "Majuli Island weavers, Assam",
    careNote: "Hand wash in cold water with mild soap. Press with a cool iron while slightly damp.",
    images: [
      "/images/bridal4 (1).png",
      "/images/bridal4 (2).png",
      "/images/bridal4 (3).png",
      "/images/bridal4 (4).png",
    ],
  },
  {
    slug: "muga-bridal-dupatta",
    name: "Muga Bridal Dupatta",
    subtitle: "A Veil of Living Gold",
    shortDesc:
      "A wide, heavily worked Muga dupatta — worn as a veil, a head covering, or draped over both shoulders for the ceremony.",
    longDesc:
      "This is not a dupatta for everyday wear — it is made for the ceremony. Woven with an unusually dense warp count that gives it a weightedness and presence, the Muga Bridal Dupatta features a full-field traditional Gokharu border on all four sides and a central Bihu-motif field. The gold deepens as it catches the light at different angles — worn as a veil, draped over the head for the Biya rituals, or carried folded on the shoulders, it photographs unlike any other silk.",
    material: "Heavy-weight Pure Muga Silk with full Gokharu border",
    origin: "Sualkuchi, Assam",
    careNote: "Dry clean only. Never fold along the border lines. Roll on a muslin-covered tube for storage.",
    images: [
      "/images/bridal2 (1).jpg",
      "/images/bridal2 (2).jpg",
      "/images/bridal2 (3).jpg",
    ],
  },
];

// ── Bridal slug registry ──────────────────────────────────────────────────────
export const BRIDAL_SLUGS = [
  "muga-bridal-saree",
  "bridal-mekhela-set",
  "paat-bridal-saree",
  "eri-bridal-shawl",
  "muga-bridal-dupatta",
] as const;
