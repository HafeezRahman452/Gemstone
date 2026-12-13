import { IMAGES, resolveImage } from './images';
import vaultDataRaw from './vault-data.json';

export type GemType =
  | 'Ruby'
  | 'Sapphire'
  | 'Emerald'
  | 'Paraiba'
  | 'Padparadscha'
  | 'Tanzanite'
  | 'Aquamarine'
  | 'Peridot'
  | 'Diamond';

export type GemShape =
  | 'Oval'
  | 'Round'
  | 'Cushion'
  | 'Emerald'
  | 'Pear'
  | 'Marquise'
  | 'Asscher'
  | 'Radiant'
  | 'Princess'
  | 'Elongated Cushion';

export type LabCert = 'GIA' | 'AGL' | 'IGI';

export interface Gemstone {
  sku: string;
  order: number;
  title: string;
  type: GemType;
  shape: GemShape;
  carat: number;
  price: number;
  length: number;
  dimensions: string;
  cert: LabCert;
  certBadgeText: string;
  badgeLabel: string;
  badgeVariant: 'dark' | 'gold' | 'primary';
  origin: string;
  treatment: string;
  colorGrade: string;
  clarityGrade: string;
  unheated: boolean;
  video: boolean;
  quickShip: boolean;
  img: string;
  description: string;
}

export interface VaultItem {
  img: string;
  fit: string;
  meta: string;
  title: string;
  desc: string;
  price: string;
  priceNum: number;
  carat: number;
}

export const GEMSTONES: Gemstone[] = [
  {
    sku: 'AUR-GP85592',
    order: 1,
    title: '5.25 ct Natural Untreated Ruby – Oval',
    type: 'Ruby',
    shape: 'Oval',
    carat: 5.25,
    price: 11640,
    length: 10.42,
    dimensions: '10.42 × 8.15 mm',
    cert: 'AGL',
    certBadgeText: 'AGL Certified · Mozambique',
    badgeLabel: 'Unheated',
    badgeVariant: 'dark',
    origin: 'Mozambique',
    treatment: 'None (Unheated)',
    colorGrade: 'Vivid Pigeon Blood Red',
    clarityGrade: 'Eye Clean (Type II)',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.gem_pigeon_ruby,
    description:
      'Commanding unheated Mozambique ruby displaying glowing crimson saturation and balanced pavilion depth, accompanied by full AGL Prestige documentation.',
  },
  {
    sku: 'AUR-SA21297',
    order: 2,
    title: '2.45 ct Royal Blue Sapphire – Oval',
    type: 'Sapphire',
    shape: 'Oval',
    carat: 2.45,
    price: 4850,
    length: 8.12,
    dimensions: '8.12 × 6.04 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Ceylon · Unheated',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Sri Lanka (Ceylon)',
    treatment: 'None (Unheated)',
    colorGrade: 'Velvety Royal Blue',
    clarityGrade: 'VVS / Eye Clean',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.gem_blue_sapphire,
    description:
      'Finely proportioned Ceylon oval blue sapphire with silky cornflower-to-royal dispersion across both daylight and incandescent lighting.',
  },
  {
    sku: 'AUR-EM44190',
    order: 3,
    title: '2.18 ct Vivid Green Emerald – Emerald',
    type: 'Emerald',
    shape: 'Emerald',
    carat: 2.18,
    price: 6850,
    length: 8.4,
    dimensions: '8.40 × 6.52 mm',
    cert: 'AGL',
    certBadgeText: 'AGL Certified · Muzo, Colombia',
    badgeLabel: 'New',
    badgeVariant: 'primary',
    origin: 'Muzo, Colombia',
    treatment: 'Minor Cedar Oil',
    colorGrade: 'Vivid Muzo Green',
    clarityGrade: 'Jardin Fine Natural',
    unheated: false,
    video: true,
    quickShip: true,
    img: IMAGES.gem_emerald_cushion,
    description:
      'Architectural octagon step-cut Muzo emerald exhibiting warm bluish-green secondary flashes and open crystal transparency.',
  },
  {
    sku: 'AUR-PB15302',
    order: 4,
    title: '1.86 ct Neon Paraiba Tourmaline – Pear',
    type: 'Paraiba',
    shape: 'Pear',
    carat: 1.86,
    price: 12600,
    length: 9.34,
    dimensions: '9.34 × 6.18 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Copper-Bearing',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Brazil / Mozambique',
    treatment: 'Untreated Natural',
    colorGrade: 'Electric Windex Lagoon',
    clarityGrade: 'Eye Clean (SI1)',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.gem_paraiba_pear,
    description:
      'Trace copper and manganese ignite an unmistakable internal neon turquoise glow in this collector-grade pear-cut Paraiba tourmaline.',
  },
  {
    sku: 'AUR-PD99412',
    order: 5,
    title: '1.64 ct Padparadscha Sapphire – Oval',
    type: 'Padparadscha',
    shape: 'Oval',
    carat: 1.64,
    price: 7200,
    length: 7.55,
    dimensions: '7.55 × 5.88 mm',
    cert: 'IGI',
    certBadgeText: 'IGI Certified · Sri Lanka · Unheated',
    badgeLabel: 'IGI',
    badgeVariant: 'gold',
    origin: 'Ratnapura, Sri Lanka',
    treatment: 'None (Unheated)',
    colorGrade: 'Lotus Pink-Orange',
    clarityGrade: 'Loupe Clean',
    unheated: true,
    video: false,
    quickShip: false,
    img: IMAGES.gem_padparadscha_oval,
    description:
      'Equilibrium between delicate lotus pink and warm sunrise apricot defines this rare unheated Sri Lankan Padparadscha sapphire.',
  },
  {
    sku: 'AUR-TZ77201',
    order: 6,
    title: '4.12 ct Violet-Blue Tanzanite – Radiant',
    type: 'Tanzanite',
    shape: 'Radiant',
    carat: 4.12,
    price: 3680,
    length: 10.45,
    dimensions: '10.45 × 7.80 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Merelani, Tanzania',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Merelani, Tanzania',
    treatment: 'Gentle Thermal',
    colorGrade: 'Trichroic Violet-Blue',
    clarityGrade: 'VVS1 Loupe Clean',
    unheated: false,
    video: true,
    quickShip: true,
    img: IMAGES.gem_tanzanite_emerald,
    description:
      'High-crown radiant cut maximizing trichroic indigo, violet, and burgundy flashes from Northern Tanzania’s single-origin deposit.',
  },
  {
    sku: 'AUR-GP15535',
    order: 7,
    title: '6.42 ct Natural Untreated Ruby – Cushion',
    type: 'Ruby',
    shape: 'Cushion',
    carat: 6.42,
    price: 20360,
    length: 11.2,
    dimensions: '11.20 × 9.65 mm',
    cert: 'AGL',
    certBadgeText: 'Gübelin · Burma Hue · Unheated',
    badgeLabel: 'Unheated',
    badgeVariant: 'dark',
    origin: 'Mogok / Mozambique',
    treatment: 'None (Unheated)',
    colorGrade: 'Royal Pigeon Blood',
    clarityGrade: 'Eye Clean Rare',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.gem_pigeon_ruby,
    description:
      'Museum-caliber unheated cushion ruby featuring velvety antique-style facets and strong natural red UV fluorescence.',
  },
  {
    sku: 'AUR-SA88104',
    order: 8,
    title: '1.28 ct Cornflower Sapphire – Round',
    type: 'Sapphire',
    shape: 'Round',
    carat: 1.28,
    price: 1690,
    length: 6.45,
    dimensions: '6.45 × 6.42 mm',
    cert: 'IGI',
    certBadgeText: 'IGI Certified · Madagascar · Unheated',
    badgeLabel: 'IGI',
    badgeVariant: 'gold',
    origin: 'Ilakaka, Madagascar',
    treatment: 'None (Unheated)',
    colorGrade: 'Luminous Cornflower',
    clarityGrade: 'VVS / Eye Clean',
    unheated: true,
    video: false,
    quickShip: false,
    img: IMAGES.gem_blue_sapphire,
    description:
      'Precision-cut round brilliant blue sapphire engineered for lively scintillation in solitaire or three-stone heirloom rings.',
  },
  {
    sku: 'AUR-EM91042',
    order: 9,
    title: '3.10 ct Deep Forest Emerald – Cushion',
    type: 'Emerald',
    shape: 'Cushion',
    carat: 3.1,
    price: 9850,
    length: 9.15,
    dimensions: '9.15 × 8.05 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Zambia · Minor Oil',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Kagem, Zambia',
    treatment: 'Minor Cedar Oil',
    colorGrade: 'Deep Zambian Green',
    clarityGrade: 'Eye Clean Crystal',
    unheated: false,
    video: true,
    quickShip: true,
    img: IMAGES.gem_emerald_cushion,
    description:
      'Richly saturated Zambian cushion emerald boasting crisp high crystal clarity and saturated forest-velvet tone.',
  },
  {
    sku: 'AUR-AQ33108',
    order: 10,
    title: '3.45 ct Santa Maria Aquamarine – Emerald',
    type: 'Aquamarine',
    shape: 'Emerald',
    carat: 3.45,
    price: 4250,
    length: 10.1,
    dimensions: '10.10 × 7.40 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Minas Gerais, Brazil',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Minas Gerais, Brazil',
    treatment: 'Natural Unheated',
    colorGrade: 'Santa Maria Sea Blue',
    clarityGrade: 'Flawless Eye Clean',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.menu_gem_aquamarine_ring,
    description:
      'Rare deeply saturated Brazilian aquamarine cut in sweeping architectural step facets with mirror-like clarity.',
  },
  {
    sku: 'AUR-PR51204',
    order: 11,
    title: '4.10 ct Zabargad Peridot – Cushion',
    type: 'Peridot',
    shape: 'Cushion',
    carat: 4.1,
    price: 2190,
    length: 9.8,
    dimensions: '9.80 × 8.60 mm',
    cert: 'IGI',
    certBadgeText: 'IGI Certified · Zabargad Hue · Unheated',
    badgeLabel: 'IGI',
    badgeVariant: 'gold',
    origin: 'Pakistan / Red Sea',
    treatment: 'None (Unheated)',
    colorGrade: 'Olive-Lime Velvet',
    clarityGrade: 'Loupe Clean',
    unheated: true,
    video: false,
    quickShip: false,
    img: IMAGES.gem_peridot_upload,
    description:
      'High double-refraction cushion peridot radiating warm golden-olive and vibrant lime luster.',
  },
  {
    sku: 'AUR-DI70819',
    order: 12,
    title: '2.04 ct D-VVS1 Natural Diamond – Oval',
    type: 'Diamond',
    shape: 'Oval',
    carat: 2.04,
    price: 16950,
    length: 9.95,
    dimensions: '9.95 × 6.98 mm',
    cert: 'GIA',
    certBadgeText: 'GIA Certified · Ideal Symmetry · Type IIa',
    badgeLabel: 'GIA',
    badgeVariant: 'gold',
    origin: 'Botswana (Kimberly)',
    treatment: 'None (Natural)',
    colorGrade: 'D Colorless',
    clarityGrade: 'VVS1',
    unheated: true,
    video: true,
    quickShip: true,
    img: IMAGES.diamond_oval_solitaire_ring,
    description:
      'D-colorless optical symmetry oval diamond free of bow-tie shadowing, individually selected for high-jewelry commissions.',
  },
];

function parseVaultRecord(raw: {
  img: string;
  fit: string;
  meta: string;
  title: string;
  desc: string;
  price: string;
}): VaultItem {
  const caratMatch = raw.meta.match(/([\d.]+)\s*ct/i);
  const priceNum = Number(raw.price.replace(/[^0-9.]/g, '')) || 0;
  return {
    ...raw,
    img: resolveImage(raw.img),
    priceNum,
    carat: caratMatch ? Number(caratMatch[1]) : 1.8,
  };
}

export const VAULT_BY_GEM: Record<string, VaultItem[]> = Object.fromEntries(
  Object.entries(vaultDataRaw.gemVaultData).map(([k, list]) => [k, list.map(parseVaultRecord)])
);

export const VAULT_BY_SHAPE: Record<string, VaultItem[]> = Object.fromEntries(
  Object.entries(vaultDataRaw.shapeVaultData).map(([k, list]) => [k, list.map(parseVaultRecord)])
);

export const GEM_CUTOUTS = [
  { name: 'Emerald', img: IMAGES.gem_cutout_emerald },
  { name: 'Ruby', img: IMAGES.gem_cutout_ruby },
  { name: 'Sapphire', img: IMAGES.gem_cutout_sapphire },
  { name: 'Paraiba', img: IMAGES.gem_cutout_paraiba },
  { name: 'Tanzanite', img: IMAGES.gem_cutout_tanzanite },
  { name: 'Aquamarine', img: IMAGES.gem_cutout_aquamarine },
  { name: 'Padparadscha', img: IMAGES.gem_cutout_padparadscha },
  { name: 'Peridot', img: IMAGES.gem_cutout_peridot },
] as const;

export const SHAPE_CUTOUTS = [
  { name: 'Round', img: IMAGES.shape_cutout_round },
  { name: 'Oval', img: IMAGES.shape_cutout_oval },
  { name: 'Cushion', img: IMAGES.shape_cutout_cushion },
  { name: 'Emerald', img: IMAGES.shape_cutout_emerald },
  { name: 'Pear', img: IMAGES.shape_cutout_pear },
  { name: 'Marquise', img: IMAGES.shape_cutout_marquise },
  { name: 'Asscher', img: IMAGES.shape_cutout_asscher },
  { name: 'Radiant', img: IMAGES.shape_cutout_radiant },
] as const;

export const HEIRLOOM_SHOWCASE = {
  Sapphire: {
    index: '01.',
    label: 'Sapphire',
    img: IMAGES.bespoke_sapphire_lady,
    alt: 'Woman wearing a handcrafted 18k gold royal blue Ceylon sapphire ring',
    thumb: IMAGES.gem_cutout_sapphire,
    title: '2.45 Carat Royal Blue Ceylon Sapphire — Oval',
    price: 4850,
    eyebrow: 'Natural Sapphire',
    heading: 'Velvety Royal Blue',
    desc: 'Unheated Ceylon and Madagascar sapphires prized for saturated cornflower and royal blue depth, certified by GIA and Gübelin.',
    cta: 'Shop Sapphires',
    filterType: 'Sapphire',
  },
  Ruby: {
    index: '02.',
    label: 'Ruby',
    img: IMAGES.bespoke_ruby_lady,
    alt: 'Woman wearing a handcrafted 18k gold pigeon-blood Burmese ruby ring',
    thumb: IMAGES.gem_cutout_ruby,
    title: '1.52 Carat Pigeon’s Blood Ruby — Cushion',
    price: 9400,
    eyebrow: 'Natural Ruby',
    heading: 'Pigeon’s Blood Crimson',
    desc: 'Rare unheated Burmese and Mozambique rubies selected for glowing crimson fluorescence and balanced proportions.',
    cta: 'Shop Rubies',
    filterType: 'Ruby',
  },
  Emerald: {
    index: '03.',
    label: 'Emerald',
    img: IMAGES.bespoke_emerald_lady,
    alt: 'Woman wearing a handcrafted platinum three-stone oval Colombian emerald ring',
    thumb: IMAGES.gem_cutout_emerald,
    title: '9.9 Carat Natural Untreated Emerald — Oval',
    price: 10602,
    eyebrow: 'Natural Emerald',
    heading: 'Vivid Garden Green',
    desc: 'Lush greens full of natural character, chosen for colour and life, with every treatment clearly disclosed.',
    cta: 'Shop Emeralds',
    filterType: 'Emerald',
  },
} as const;

export const DIAMOND_SHAPES = [
  {
    name: 'Oval',
    cutout: IMAGES.shape_cutout_oval,
    ringImg: IMAGES.diamond_oval_solitaire_ring,
  },
  {
    name: 'Round',
    cutout: IMAGES.shape_cutout_round,
    ringImg: IMAGES.menu_eng_natural_diamond,
  },
  {
    name: 'Cushion',
    cutout: IMAGES.shape_cutout_cushion,
    ringImg: IMAGES.menu_diamonds_feature,
  },
  {
    name: 'Pear',
    cutout: IMAGES.shape_cutout_pear,
    ringImg: IMAGES.diamond_oval_solitaire_ring,
  },
  {
    name: 'Princess',
    cutout: IMAGES.shape_cutout_princess,
    ringImg: IMAGES.menu_eng_lab_diamond,
  },
  {
    name: 'Emerald',
    cutout: IMAGES.shape_cutout_white_emerald,
    ringImg: IMAGES.menu_eng_moissanite,
  },
  {
    name: 'Marquise',
    cutout: IMAGES.shape_cutout_marquise,
    ringImg: IMAGES.diamond_oval_solitaire_ring,
  },
  {
    name: 'Asscher',
    cutout: IMAGES.shape_cutout_asscher,
    ringImg: IMAGES.menu_band_eternity,
  },
  {
    name: 'Radiant',
    cutout: IMAGES.shape_cutout_radiant,
    ringImg: IMAGES.menu_eng_natural_diamond,
  },
  {
    name: 'Elongated Cushion',
    cutout: IMAGES.shape_cutout_elongated_cushion,
    ringImg: IMAGES.menu_diamonds_feature,
  },
] as const;

export const BIRTHSTONES = [
  { month: 'January', stone: 'Garnet', filterType: 'Ruby' },
  { month: 'February', stone: 'Amethyst', filterType: 'Tanzanite' },
  { month: 'March', stone: 'Aquamarine', filterType: 'Aquamarine' },
  { month: 'April', stone: 'Diamond', filterType: 'Diamond' },
  { month: 'May', stone: 'Emerald', filterType: 'Emerald' },
  { month: 'June', stone: 'Pearl', filterType: 'Sapphire' },
  { month: 'July', stone: 'Ruby', filterType: 'Ruby' },
  { month: 'August', stone: 'Peridot', filterType: 'Peridot' },
  { month: 'September', stone: 'Sapphire', filterType: 'Sapphire' },
  { month: 'October', stone: 'Tourmaline', filterType: 'Padparadscha' },
  { month: 'November', stone: 'Citrine', filterType: 'Padparadscha' },
  { month: 'December', stone: 'Tanzanite', filterType: 'Tanzanite' },
] as const;

export interface JournalGuide {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  heroImg: string;
  sections: { heading: string; body: string }[];
  relatedType: GemType;
}

export const JOURNAL_GUIDES: JournalGuide[] = [
  {
    id: 'paraiba-vs-aquamarine',
    category: 'Buying Guide',
    title: 'Paraiba vs. Aquamarine: Colour, Copper & Rarity',
    summary:
      'Why trace copper transforms tourmaline into an electric neon phenomenon—and how it compares to classic Santa Maria aquamarine.',
    readTime: '4 min read',
    heroImg: IMAGES.gem_paraiba_pear,
    relatedType: 'Paraiba',
    sections: [
      {
        heading: 'The Chemistry of Electric Neon Glow',
        body: 'Unlike iron-colored beryls, Paraiba tourmaline owes its unmistakable Windex-blue and lagoon-turquoise glow to trace amounts of copper and manganese acting as chromophores inside the crystal lattice.',
      },
      {
        heading: 'Comparing Daily Wear & Refraction',
        body: 'Aquamarine sits at 7.5–8 on the Mohs scale with calm, icy transparency. Paraiba exhibits higher birefringence, producing internal fire even in overcast light.',
      },
    ],
  },
  {
    id: 'unheated-ceylon-sapphires',
    category: 'Provenance',
    title: 'Understanding Unheated Ceylon Sapphires',
    summary:
      'How gemological laboratories verify natural, untreated corundum and why velvety cornflower hues command enduring value.',
    readTime: '5 min read',
    heroImg: IMAGES.gem_blue_sapphire,
    relatedType: 'Sapphire',
    sections: [
      {
        heading: 'Microscopic Silk Inclusions Tell the Origin Story',
        body: 'Fine intersecting rutile needles—known as silk—are dissolved when sapphires undergo high-temperature heat treatment. GIA, AGL, and Gübelin gemologists examine intact silk at 40x magnification to certify zero thermal alteration.',
      },
      {
        heading: 'Cornflower vs. Royal Blue Tone',
        body: 'Ratnapura and Elahera gravel deposits yield bright cornflower stones with violet undertones, while velvety royal blues hold high saturation without darkening under indoor lighting.',
      },
    ],
  },
  {
    id: 'emerald-cut-engagement-ring',
    category: 'Craftsmanship',
    title: 'Choosing an Emerald-Cut Engagement Ring',
    summary:
      'Step-cut proportions, clarity expectations in natural beryl, and prong geometries designed to protect every corner.',
    readTime: '6 min read',
    heroImg: IMAGES.bespoke_emerald_ring,
    relatedType: 'Emerald',
    sections: [
      {
        heading: 'Hall-of-Mirrors Length-to-Width Ratios',
        body: 'Classic Zambian and Colombian step-cut emeralds balance best between a 1.25 and 1.40 ratio, allowing crisp concentric light flashes rather than crushed-ice scintillation.',
      },
      {
        heading: 'Double-Claw & Half-Bezel Protection',
        body: 'Because bevelled step-cut corners can chip under sharp lateral impact, our atelier recommends double-claw platinum prongs or architectural corner-cap settings.',
      },
    ],
  },
];
