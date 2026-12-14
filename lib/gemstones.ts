import vaultData from './vault-data.json';
import { IMAGES } from './images';

export type GemstoneCert = 'GIA' | 'AGL' | 'IGI';

export type GemstoneType =
  | 'Emerald'
  | 'Sapphire'
  | 'Ruby'
  | 'Alexandrite'
  | 'Spinel'
  | 'Tsavorite Garnet'
  | 'Hessonite Garnet'
  | 'Morganite'
  | 'Paraiba'
  | 'Padparadscha'
  | 'Tanzanite'
  | 'Aquamarine'
  | 'Diamond';

export type GemstoneShape =
  | 'Emerald Cut'
  | 'Oval'
  | 'Cushion'
  | 'Pear'
  | 'Radiant'
  | 'Asscher'
  | 'Trillion'
  | 'Round';

export interface Gemstone {
  sku: string;
  title: string;
  type: GemstoneType;
  shape: GemstoneShape;
  carat: number;
  origin: string;
  treatment: string;
  cert: GemstoneCert;
  priceUsd: number;
  dimensionsMm: string;
  clarityGrade: string;
  colorGrade: string;
  img: string;
  tagline: string;
}

export interface PresetJewelryItem {
  id: string;
  sku: string;
  title: string;
  category: 'Rings' | 'Pendants' | 'Earrings';
  gemstoneType: GemstoneType;
  metal: 'Platinum 950' | '18K Yellow Gold' | '18K Rose Gold';
  caratTotal: string;
  cert: GemstoneCert;
  priceUsd: number;
  img: string;
  description: string;
}

/**
 * 18 certified gemstones spanning all 13 GemsNY signature species.
 * Every gemstone maps to its own distinct studio photograph.
 */
export const GEMSTONES: Gemstone[] = [
  {
    sku: 'ZMB-EM-1042',
    title: '2.48 ct Zambian Muzo-Green Emerald',
    type: 'Emerald',
    shape: 'Emerald Cut',
    carat: 2.48,
    origin: 'Kagem Mine, Zambia',
    treatment: 'Insignificant / Minor Oil',
    cert: 'GIA',
    priceUsd: 14800,
    dimensionsMm: '8.62 × 6.84 × 4.91 mm',
    clarityGrade: 'Eye-Clean Conservatory',
    colorGrade: 'Vivid Botanical Green',
    img: IMAGES.emeraldHero,
    tagline: 'Velvety bluish-green saturation with crisp hall-of-mirrors step facets.',
  },
  {
    sku: 'ZMB-EM-1088',
    title: '3.12 ct Heritage Vivid Cushion Emerald',
    type: 'Emerald',
    shape: 'Cushion',
    carat: 3.12,
    origin: 'Kagem Mine, Zambia',
    treatment: 'Minor Cedarwood Oil',
    cert: 'AGL',
    priceUsd: 19500,
    dimensionsMm: '9.15 × 8.10 × 5.72 mm',
    clarityGrade: 'VVS Natural Jardin',
    colorGrade: 'Royal Muzo-Tone Green',
    img: IMAGES.emeraldCushion,
    tagline: 'Deep forest glow in a classic soft-cornered antique cushion silhouette.',
  },
  {
    sku: 'ZMB-EM-1065',
    title: '2.95 ct Asscher Step Zambian Emerald',
    type: 'Emerald',
    shape: 'Asscher',
    carat: 2.95,
    origin: 'Kagem Mine, Zambia',
    treatment: 'Minor Cedarwood Oil',
    cert: 'AGL',
    priceUsd: 17200,
    dimensionsMm: '8.35 × 8.28 × 5.65 mm',
    clarityGrade: 'Eye-Clean Conservatory',
    colorGrade: 'Vivid Pine-Muzo Green',
    img: IMAGES.emeraldAsscherStep,
    tagline: 'Square Royal Asscher symmetry casting concentric botanical reflections.',
  },
  {
    sku: 'ZMB-HG-9011',
    title: '4.10 ct Ceylon Cinnamon Oval Hessonite Garnet',
    type: 'Hessonite Garnet',
    shape: 'Oval',
    carat: 4.10,
    origin: 'Ratnapura, Sri Lanka',
    treatment: '100% Unheated Natural',
    cert: 'GIA',
    priceUsd: 3850,
    dimensionsMm: '10.85 × 8.60 × 5.90 mm',
    clarityGrade: 'Loupe-Clean Honey Silk',
    colorGrade: 'Warm Cinnamon Amber Orange',
    img: IMAGES.hessoniteGarnetOval,
    tagline: 'Classic spiced honey-orange Ceylon grossular garnet with warm caramel fire.',
  },
  {
    sku: 'ZMB-AX-9102',
    title: '1.85 ct Brazilian Color-Change Oval Alexandrite',
    type: 'Alexandrite',
    shape: 'Oval',
    carat: 1.85,
    origin: 'Hematita, Brazil',
    treatment: '100% Untreated Natural',
    cert: 'GIA',
    priceUsd: 26500,
    dimensionsMm: '7.90 × 6.20 × 4.15 mm',
    clarityGrade: 'Eye-Clean VVS2',
    colorGrade: 'Teal-Green to Plum Purple (85% Shift)',
    img: IMAGES.alexandriteOval,
    tagline: 'Phenomenal crisp green crystal under daylight transforming to raspberry velvet under candlelight.',
  },
  {
    sku: 'ZMB-SN-9204',
    title: '2.68 ct Mahenge Neon Pink-Red Cushion Spinel',
    type: 'Spinel',
    shape: 'Cushion',
    carat: 2.68,
    origin: 'Mahenge, Tanzania',
    treatment: '100% Unheated Natural',
    cert: 'AGL',
    priceUsd: 13900,
    dimensionsMm: '8.45 × 7.60 × 5.10 mm',
    clarityGrade: 'IF (Loupe Clean)',
    colorGrade: 'Electric Neon Pink-Red',
    img: IMAGES.spinelMahengePink,
    tagline: 'Intense unheated octahedral luster delivering bright crimson-pink fire.',
  },
  {
    sku: 'ZMB-TS-9308',
    title: '2.42 ct Vivid Spring-Green Trillion Tsavorite Garnet',
    type: 'Tsavorite Garnet',
    shape: 'Trillion',
    carat: 2.42,
    origin: 'Merelani, East Africa',
    treatment: '100% Unheated Natural',
    cert: 'GIA',
    priceUsd: 9200,
    dimensionsMm: '8.75 × 8.60 × 5.20 mm',
    clarityGrade: 'Loupe-Clean VVS1',
    colorGrade: 'Electric Mint-Emerald Green',
    img: IMAGES.tsavoriteGarnetTrillion,
    tagline: 'Zero-inclusion vanadium-rich green garnet with higher refractive dispersion than emerald.',
  },
  {
    sku: 'ZMB-MG-9405',
    title: '4.65 ct Peach-Blush Antique Cushion Morganite',
    type: 'Morganite',
    shape: 'Cushion',
    carat: 4.65,
    origin: 'Minas Gerais, Brazil',
    treatment: 'Minor Gentle Heat',
    cert: 'IGI',
    priceUsd: 3450,
    dimensionsMm: '10.60 × 9.85 × 6.40 mm',
    clarityGrade: 'Flawless Water Clarity',
    colorGrade: 'Soft Peach-Rose Blossom',
    img: IMAGES.morganiteCushion,
    tagline: 'Luminous blush salmon-pink beryl proportioned for romantic halo or solitaire settings.',
  },
  {
    sku: 'ZMB-RB-2041',
    title: '2.15 ct Mozambique Pigeon-Blood Oval Ruby',
    type: 'Ruby',
    shape: 'Oval',
    carat: 2.15,
    origin: 'Montepuez, Mozambique',
    treatment: 'Unheated (No Heat)',
    cert: 'GIA',
    priceUsd: 24800,
    dimensionsMm: '8.40 × 6.55 × 4.30 mm',
    clarityGrade: 'VVS Fine Rutile Silk',
    colorGrade: 'Pigeon Blood Red',
    img: IMAGES.rubyOval,
    tagline: 'Electric chromium fluorescence and pure velvet crimson heart.',
  },
  {
    sku: 'ZMB-RB-2048',
    title: '1.78 ct Montepuez Crimson Cushion Ruby',
    type: 'Ruby',
    shape: 'Cushion',
    carat: 1.78,
    origin: 'Montepuez, Mozambique',
    treatment: 'Unheated (No Heat)',
    cert: 'AGL',
    priceUsd: 16400,
    dimensionsMm: '7.52 × 6.84 × 4.45 mm',
    clarityGrade: 'Eye-Clean Transparent',
    colorGrade: 'Deep Royal Crimson',
    img: IMAGES.rubyCushionUnheated,
    tagline: 'Antique pillow-cushion ruby with intense cherry-crimson saturation.',
  },
  {
    sku: 'ZMB-SP-3011',
    title: '3.42 ct Ceylon Royal Blue Oval Sapphire',
    type: 'Sapphire',
    shape: 'Oval',
    carat: 3.42,
    origin: 'Ratnapura, Sri Lanka',
    treatment: 'Unheated (No Heat)',
    cert: 'AGL',
    priceUsd: 21400,
    dimensionsMm: '9.64 × 7.52 × 5.18 mm',
    clarityGrade: 'Loupe-Clean VVS1',
    colorGrade: 'Royal Cornflower Blue',
    img: IMAGES.sapphireRoyal,
    tagline: 'Balanced silk-velvet luster displaying rich indigo-cornflower depth.',
  },
  {
    sku: 'ZMB-SP-3025',
    title: '2.84 ct Ceylon Emerald-Cut Velvet Sapphire',
    type: 'Sapphire',
    shape: 'Emerald Cut',
    carat: 2.84,
    origin: 'Sri Lanka (Ceylon)',
    treatment: 'Unheated (No Heat)',
    cert: 'GIA',
    priceUsd: 18600,
    dimensionsMm: '8.95 × 7.12 × 5.10 mm',
    clarityGrade: 'IF (Loupe Clean)',
    colorGrade: 'Velvet Royal Blue',
    img: IMAGES.sapphireEmeraldCut,
    tagline: 'Precision architectural step-cut sapphire with crisp geometric light return.',
  },
  {
    sku: 'ZMB-PB-4012',
    title: '1.64 ct Copper-Bearing Pear Paraiba',
    type: 'Paraiba',
    shape: 'Pear',
    carat: 1.64,
    origin: 'Mavuco, Mozambique',
    treatment: 'Minor Gentle Heat',
    cert: 'GIA',
    priceUsd: 17600,
    dimensionsMm: '8.90 × 6.02 × 4.15 mm',
    clarityGrade: 'VVS Type III Transparent',
    colorGrade: 'Neon Electric Lagoon',
    img: IMAGES.paraibaPear,
    tagline: 'Unmistakable neon cyan glow driven by trace natural copper.',
  },
  {
    sku: 'ZMB-PD-5011',
    title: '2.30 ct Lotus Oval Padparadscha Sapphire',
    type: 'Padparadscha',
    shape: 'Oval',
    carat: 2.30,
    origin: 'Sri Lanka (Ceylon)',
    treatment: 'Unheated (No Heat)',
    cert: 'GIA',
    priceUsd: 18200,
    dimensionsMm: '8.75 × 6.90 × 4.45 mm',
    clarityGrade: 'Eye-Clean VVS2',
    colorGrade: 'Pinkish-Orange Sunrise Lotus',
    img: IMAGES.padparadschaOval,
    tagline: 'Rare twilight equilibrium of soft lotus blossom pink and warm tangerine.',
  },
  {
    sku: 'ZMB-TZ-6011',
    title: '5.40 ct AAA Violet-Blue Radiant Tanzanite',
    type: 'Tanzanite',
    shape: 'Radiant',
    carat: 5.40,
    origin: 'Merelani Hills, Tanzania',
    treatment: 'Standard Gentle Heat',
    cert: 'GIA',
    priceUsd: 6800,
    dimensionsMm: '11.20 × 9.10 × 6.45 mm',
    clarityGrade: 'IF (Loupe Clean)',
    colorGrade: 'Vivid Block-D Violet Blue',
    img: IMAGES.tanzaniteRadiant,
    tagline: 'Intense trichroic violet flashes across crisp precision radiant facets.',
  },
  {
    sku: 'ZMB-AQ-7011',
    title: '6.25 ct Santa Maria Step-Cut Aquamarine',
    type: 'Aquamarine',
    shape: 'Emerald Cut',
    carat: 6.25,
    origin: 'Minas Gerais, Brazil',
    treatment: 'Unheated / Natural',
    cert: 'IGI',
    priceUsd: 6200,
    dimensionsMm: '12.40 × 9.60 × 6.70 mm',
    clarityGrade: 'Flawless Water Clarity',
    colorGrade: 'Deep Santa Maria Sea Blue',
    img: IMAGES.aquamarineEmerald,
    tagline: 'Architectural step-cut aquamarine with mirror-bright oceanic brilliance.',
  },
  {
    sku: 'ZMB-DM-8011',
    title: '2.54 ct Type IIa Oval Diamond Solitaire',
    type: 'Diamond',
    shape: 'Oval',
    carat: 2.54,
    origin: 'Botswana Provenance',
    treatment: '100% Untreated Natural',
    cert: 'GIA',
    priceUsd: 34900,
    dimensionsMm: '10.65 × 7.55 × 4.72 mm',
    clarityGrade: 'VVS1 · No Bowtie',
    colorGrade: 'D Colorless (Type IIa)',
    img: IMAGES.diamondOvalSolitaire,
    tagline: 'Exceptional optical purity set in 18k champagne gold solitaire styling.',
  },
  {
    sku: 'ZMB-DM-8019',
    title: '2.05 ct E-IF Emerald-Cut Diamond Ring',
    type: 'Diamond',
    shape: 'Emerald Cut',
    carat: 2.05,
    origin: 'Canada Provenance',
    treatment: '100% Untreated Natural',
    cert: 'GIA',
    priceUsd: 29400,
    dimensionsMm: '8.52 × 6.14 × 4.02 mm',
    clarityGrade: 'IF (Internally Flawless)',
    colorGrade: 'E Colorless',
    img: IMAGES.diamondEmeraldCutRing,
    tagline: 'Platinum architectural three-stone ring flanked by matched tapered baguettes.',
  },
];

export const PRESET_JEWELRY: PresetJewelryItem[] = [
  {
    id: 'JWL-RG-501',
    sku: 'ZMB-EM-1042',
    title: 'The Kagem Sovereign Emerald Ring',
    category: 'Rings',
    gemstoneType: 'Emerald',
    metal: '18K Yellow Gold',
    caratTotal: '2.48 ct Center · 0.45 ctw Baguettes',
    cert: 'GIA',
    priceUsd: 16450,
    img: IMAGES.bespokeEmeraldRing,
    description:
      'Architectural 18K champagne gold mount cradling an octagonal Kagem Muzo-green emerald.',
  },
  {
    id: 'JWL-RG-502',
    sku: 'ZMB-SP-3011',
    title: 'Ceylon Sapphire French-Cut Halo Ring',
    category: 'Rings',
    gemstoneType: 'Sapphire',
    metal: 'Platinum 950',
    caratTotal: '3.42 ct Unheated Sapphire · 0.42 ctw Halo',
    cert: 'AGL',
    priceUsd: 24350,
    img: IMAGES.sapphireHaloRing,
    description:
      'Hand-forged Platinum 950 cathedral halo framing an unheated royal cornflower Ceylon sapphire.',
  },
  {
    id: 'JWL-PD-601',
    sku: 'ZMB-EM-1042',
    title: 'Zambian Emerald & Pear Diamond Pendant',
    category: 'Pendants',
    gemstoneType: 'Emerald',
    metal: '18K Yellow Gold',
    caratTotal: '2.10 ct Emerald · 0.35 ct Pear Diamond',
    cert: 'GIA',
    priceUsd: 11800,
    img: IMAGES.emeraldDiamondPendant,
    description:
      'Delicate 18-inch diamond-cut 18K yellow gold chain with a bezel pear diamond bail.',
  },
  {
    id: 'JWL-ER-701',
    sku: 'ZMB-SP-3011',
    title: 'Ceylon Sapphire & Marquise Diamond Earrings',
    category: 'Earrings',
    gemstoneType: 'Sapphire',
    metal: 'Platinum 950',
    caratTotal: '3.60 ctw Matched Sapphires · 0.85 ctw Diamonds',
    cert: 'AGL',
    priceUsd: 17900,
    img: IMAGES.sapphireDropEarrings,
    description:
      'Matched unheated Ceylon oval sapphires articulated beneath floral marquise diamond clusters.',
  },
  {
    id: 'JWL-RG-503',
    sku: 'ZMB-DM-8019',
    title: 'Architectural Emerald-Cut Diamond Trilogy',
    category: 'Rings',
    gemstoneType: 'Diamond',
    metal: 'Platinum 950',
    caratTotal: '2.05 ct E-IF Center · 0.50 ctw Baguettes',
    cert: 'GIA',
    priceUsd: 31250,
    img: IMAGES.diamondEmeraldCutRing,
    description:
      'Internally flawless step-cut center diamond balanced with matched tapered baguette shoulders.',
  },
  {
    id: 'JWL-RG-504',
    sku: 'ZMB-DM-8011',
    title: 'Type IIa Cathedral Oval Solitaire',
    category: 'Rings',
    gemstoneType: 'Diamond',
    metal: '18K Yellow Gold',
    caratTotal: '2.54 ct D-VVS1 Natural Diamond',
    cert: 'GIA',
    priceUsd: 36550,
    img: IMAGES.diamondOvalSolitaire,
    description:
      'Slim knife-edge 18K gold band elevating a zero-bowtie D-colorless oval solitaire.',
  },
];

export const VAULT_BY_GEM = vaultData.gemTabs;
export const VAULT_BY_SHAPE = vaultData.shapeTabs;

export interface GemSpeciesGuide {
  slug: string;
  type: GemstoneType | 'All';
  displayName: string;
  mohs: string;
  refractiveIndex: string;
  primaryOrigins: string;
  summary: string;
}

export const SPECIES_DIRECTORY: GemSpeciesGuide[] = [
  {
    slug: 'all',
    type: 'All',
    displayName: 'All Certified Loose Gemstones',
    mohs: '6.5 – 10.0',
    refractiveIndex: '1.57 – 2.42',
    primaryOrigins: 'Zambia, Sri Lanka, Mozambique, Tanzania, Brazil',
    summary:
      'Filter our entire GIA, AGL, and IGI certified vault spanning all 13 flagship varieties by shape, carat weight, clarity, origin disclosure, and budget.',
  },
  {
    slug: 'emerald',
    type: 'Emerald',
    displayName: 'Natural Zambian Emeralds',
    mohs: '7.5 – 8.0',
    refractiveIndex: '1.576 – 1.582',
    primaryOrigins: 'Kagem Mine, Zambia',
    summary:
      'Valued for deep bluish-green chromium saturation and superior crystal transparency, graded transparently for cedarwood oil clarity enhancement.',
  },
  {
    slug: 'sapphire',
    type: 'Sapphire',
    displayName: 'Natural Ceylon Sapphires',
    mohs: '9.0',
    refractiveIndex: '1.762 – 1.770',
    primaryOrigins: 'Ratnapura, Sri Lanka (Ceylon)',
    summary:
      'Velvety unheated royal cornflower and deep sapphire blues graded independently by GIA and AGL.',
  },
  {
    slug: 'ruby',
    type: 'Ruby',
    displayName: 'Natural Unheated Rubies',
    mohs: '9.0',
    refractiveIndex: '1.762 – 1.770',
    primaryOrigins: 'Montepuez, Mozambique & Mogok',
    summary:
      'Collector-grade unheated corundum exhibiting pure pigeon-blood crimson luminescence and natural rutile silk.',
  },
  {
    slug: 'alexandrite',
    type: 'Alexandrite',
    displayName: 'Natural Color-Change Alexandrite',
    mohs: '8.5',
    refractiveIndex: '1.746 – 1.755',
    primaryOrigins: 'Hematita, Brazil & East Africa',
    summary:
      'One of nature’s rarest pleochroic chrysoberyls displaying vivid teal-green under daylight and rich raspberry-plum under incandescent light.',
  },
  {
    slug: 'spinel',
    type: 'Spinel',
    displayName: 'Natural Mahenge & Unheated Spinel',
    mohs: '8.0',
    refractiveIndex: '1.718',
    primaryOrigins: 'Mahenge, Tanzania & Luc Yen',
    summary:
      'Brilliantly refractive singly-periodic gemstone prized by connoisseurs for vivid pinkish-red glow and 100% untreated durability.',
  },
  {
    slug: 'tsavorite-garnet',
    type: 'Tsavorite Garnet',
    displayName: 'Natural Tsavorite Green Garnet',
    mohs: '7.0 – 7.5',
    refractiveIndex: '1.734 – 1.744',
    primaryOrigins: 'Merelani & Tsavo, East Africa',
    summary:
      'Untreated vanadium-colored green garnet offering intense dispersion, crystal clarity, and vivid spring-emerald tone.',
  },
  {
    slug: 'hessonite-garnet',
    type: 'Hessonite Garnet',
    displayName: 'Natural Hessonite Garnet',
    mohs: '7.0 – 7.5',
    refractiveIndex: '1.734 – 1.759',
    primaryOrigins: 'Ratnapura, Sri Lanka & East Africa',
    summary:
      'Known as the Cinnamon Stone in classic gemology, Ceylon Hessonite Garnet exhibits rich honey-to-spiced-amber tones with zero thermal treatment.',
  },
  {
    slug: 'morganite',
    type: 'Morganite',
    displayName: 'Natural Peach-Blush Morganite',
    mohs: '7.5 – 8.0',
    refractiveIndex: '1.577 – 1.583',
    primaryOrigins: 'Minas Gerais, Brazil & Madagascar',
    summary:
      'Romantic rose-peach beryl sibling to emerald and aquamarine, luminous inside champagne and rose gold bridal mounts.',
  },
  {
    slug: 'paraiba',
    type: 'Paraiba',
    displayName: 'Copper-Bearing Paraiba Tourmaline',
    mohs: '7.0 – 7.5',
    refractiveIndex: '1.624 – 1.644',
    primaryOrigins: 'Mavuco, Mozambique & Paraiba, Brazil',
    summary:
      'Electric neon cyan-turquoise luminescence driven by trace copper and manganese crystal chemistry.',
  },
  {
    slug: 'padparadscha',
    type: 'Padparadscha',
    displayName: 'Lotus Padparadscha Sapphires',
    mohs: '9.0',
    refractiveIndex: '1.762 – 1.770',
    primaryOrigins: 'Sri Lanka & Madagascar',
    summary:
      'Named after the sacred lotus blossom for its coveted balance of delicate pink and warm sunset orange.',
  },
  {
    slug: 'tanzanite',
    type: 'Tanzanite',
    displayName: 'Merelani Block-D Tanzanite',
    mohs: '6.5 – 7.0',
    refractiveIndex: '1.691 – 1.700',
    primaryOrigins: 'Merelani Hills, Tanzania',
    summary:
      'Sourced exclusively from the foothills of Mount Kilimanjaro with bold trichroic violet-blue depth.',
  },
  {
    slug: 'aquamarine',
    type: 'Aquamarine',
    displayName: 'Santa Maria Aquamarine',
    mohs: '7.5 – 8.0',
    refractiveIndex: '1.577 – 1.583',
    primaryOrigins: 'Minas Gerais, Brazil',
    summary:
      'Architectural eye-clean sea-blue beryl prized for crisp emerald-cut and Asscher facets.',
  },
  {
    slug: 'diamond',
    type: 'Diamond',
    displayName: 'Type IIa Natural Diamonds',
    mohs: '10.0',
    refractiveIndex: '2.417',
    primaryOrigins: 'Botswana & Canada',
    summary:
      'GIA triple-verified colorless Type IIa diamonds selected for minimal bowtie and crisp architectural scintillation.',
  },
];

export function gemTypeToSlug(type: string): string {
  const normalized = type.trim().toLowerCase();
  const match = SPECIES_DIRECTORY.find(
    (s) => s.type.toLowerCase() === normalized || s.slug === normalized
  );
  if (match) return match.slug;
  return normalized.replace(/\s+/g, '-');
}

export function getSpeciesGuideBySlug(slug: string): GemSpeciesGuide {
  const clean = slug.trim().toLowerCase();
  return SPECIES_DIRECTORY.find((s) => s.slug === clean) ?? SPECIES_DIRECTORY[0];
}

export const HEIRLOOM_SHOWCASE = PRESET_JEWELRY.slice(0, 4).map((p) => ({
  sku: p.sku,
  type: p.gemstoneType,
  title: p.title,
  subtitle: `${p.caratTotal} · ${p.metal}`,
  priceUsd: p.priceUsd,
  img: p.img,
}));

export const JOURNAL_GUIDES = [
  {
    id: 'zambian-vs-colombian',
    title: 'Zambian vs. Colombian Emeralds: Iron, Clarity & Color Under Daylight',
    readTime: '6 min read',
    summary:
      'Why Kagem-mined Zambian emeralds deliver exceptional crystal transparency alongside cool bluish-green brilliance.',
    paragraphs: [
      'Formed deeper within metamorphic biotite schist over 500 million years ago, Zambian emeralds naturally incorporate trace vanadium alongside chromium and iron. This mineral signature produces crisp structural crystal lattices with noticeably higher intrinsic clarity than carbonate-hosted stones.',
      'Unlike oil-heavy fractures often associated with heavily included material, conservatory-grade Kagem crystals frequently earn GIA or AGL "Insignificant" to "Minor" clarity enhancement grades while displaying an unmistakable forest-emerald saturation.',
      'Every loose emerald in the Zambial Vault ships with independent two-lab provenance verification, 360-degree daylight macro photography, and our Fifth Avenue Atelier bespoke setting guarantee.',
    ],
  },
  {
    id: 'clarity-treatments-guide',
    title: 'Reading GIA & AGL Origin Reports: Understanding Minor Oil vs. Unheated Stones',
    readTime: '5 min read',
    summary:
      'A collector benchmark for decoding emerald cedarwood oil tiers, ruby/sapphire heat disclosure, and lab grading consistency.',
    paragraphs: [
      'Independent laboratory reports distinguish natural geological origin from post-mining treatments. For corundum (ruby and sapphire), "No Indications of Heating" commands strong collector premiums due to rarity at saturation.',
      'For natural beryl emeralds, gentle cedarwood resin infusion has been standard lapidary practice since antiquity to harmonize microscopic surface fissures. Knowing the threshold between Insignificant (F1), Minor (F2), and Moderate preserves long-term liquidity and insurance accuracy.',
    ],
  },
  {
    id: 'bespoke-proportions',
    title: 'Commissioning an Heirloom Ring: Proportions, Claw Geometry & Metal Tone',
    readTime: '4 min read',
    summary:
      'How setting metal warmth, gallery airflow, and side-diamond taper affect colored gemstone brightness.',
    paragraphs: [
      'A deep green emerald, warm cinnamon Hessonite garnet, or fiery Montepuez ruby gains richness against 18K yellow gold prongs, whereas Platinum 950 elevates crisp icy-blue sapphires, aquamarines, and Paraiba tourmalines.',
      'Before any metal is cast, our CAD jewelers calibrate pavilion seat angles to preserve under-gallery light transmission and allow safe ultrasonic cleaning decisions tailored to each mineral species.',
    ],
  },
];
