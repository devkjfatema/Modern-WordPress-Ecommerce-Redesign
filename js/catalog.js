// Data layer replicating src/data/catalog.ts

const HERO = "./assets/a699404b-fd47-486a-95b6-103525eb5049.jpg";
const SHAKER = "./assets/6208e4da-f80d-4c13-becf-ea45a55104c5.jpg";
const MODERN = "./assets/fd96175b-fd7a-49d9-8d02-5fa8c0ac54b7.jpg";
const CRAFT = "./assets/c6729bff-ecd5-47d8-91cd-c10e766f6f33.jpg";
const PRODUCT = "./assets/bcc2078b-436e-409b-9d54-47dcac50a13e.jpg";

export const IMAGES = { HERO, SHAKER, MODERN, CRAFT, PRODUCT };

export const collections = [
  { slug: 'shaker', name: 'Heritage Shaker', tagline: 'Timeless framed craftsmanship', image: SHAKER },
  { slug: 'modern', name: 'Contour Handleless', tagline: 'Seamless contemporary lines', image: MODERN },
  { slug: 'signature', name: 'Signature Reserve', tagline: 'Our finest bespoke joinery', image: PRODUCT }
];

const FINISHES = [
  { name: 'Midnight Navy', hex: '#1e2a44' },
  { name: 'Graphite', hex: '#2f333a' },
  { name: 'Warm Oak', hex: '#b1885a' },
  { name: 'Alabaster', hex: '#e6e1d6' }
];

export const products = [
  {
    id: 'p1', slug: 'ashford-island', name: 'Ashford Marble Island', collection: 'signature', style: 'Island',
    material: 'Solid Oak & Marble', priceFrom: 6800, image: PRODUCT, images: [PRODUCT, HERO, SHAKER],
    blurb: 'A statement kitchen island in solid oak with a waterfall marble top and hand-fitted brass hardware.',
    finishes: FINISHES, featured: true,
    specs: [
      { label: 'Construction', value: 'Dovetailed solid oak carcass' },
      { label: 'Worktop', value: 'Calacatta marble, 40mm' },
      { label: 'Hardware', value: 'Solid brass, hand-polished' },
      { label: 'Lead time', value: '8–10 weeks bespoke' }
    ]
  },
  {
    id: 'p2', slug: 'belgrave-shaker', name: 'Belgrave Shaker Run', collection: 'shaker', style: 'Base Run',
    material: 'Painted Tulipwood', priceFrom: 4200, image: SHAKER, images: [SHAKER, HERO, PRODUCT],
    blurb: 'Classic in-frame shaker cabinetry, hand-painted to order with a full complement of brass cup handles.',
    finishes: FINISHES, featured: true,
    specs: [
      { label: 'Construction', value: 'In-frame, mortise & tenon' },
      { label: 'Finish', value: 'Hand-painted, 5-coat' },
      { label: 'Hardware', value: 'Antique brass cup pulls' },
      { label: 'Lead time', value: '7–9 weeks bespoke' }
    ]
  },
  {
    id: 'p3', slug: 'meridian-tall', name: 'Meridian Tall Larder', collection: 'modern', style: 'Larder',
    material: 'Matte Lacquer', priceFrom: 5100, image: MODERN, images: [MODERN, HERO, PRODUCT],
    blurb: 'A floor-to-ceiling handleless larder with integrated lighting and soft-close everything.',
    finishes: FINISHES, featured: true,
    specs: [
      { label: 'Construction', value: 'Handleless J-pull' },
      { label: 'Finish', value: 'Matte lacquer, 7-layer' },
      { label: 'Lighting', value: 'Integrated warm LED' },
      { label: 'Lead time', value: '9–11 weeks bespoke' }
    ]
  },
  {
    id: 'p4', slug: 'harlow-wall', name: 'Harlow Wall Cabinet', collection: 'shaker', style: 'Wall Unit',
    material: 'Painted Ash', priceFrom: 1900, image: HERO, images: [HERO, SHAKER, PRODUCT],
    blurb: 'Glazed shaker wall cabinets with adjustable shelving and discreet under-cabinet lighting.',
    finishes: FINISHES,
    specs: [
      { label: 'Construction', value: 'In-frame glazed' },
      { label: 'Glass', value: 'Clear toughened' },
      { label: 'Hardware', value: 'Brass knobs' },
      { label: 'Lead time', value: '6–8 weeks bespoke' }
    ]
  },
  {
    id: 'p5', slug: 'atlas-base', name: 'Atlas Handleless Base', collection: 'modern', style: 'Base Run',
    material: 'Matte Lacquer', priceFrom: 3600, image: PRODUCT, images: [PRODUCT, MODERN, HERO],
    blurb: 'Precision handleless base cabinets with continuous grooved rails for a truly seamless facade.',
    finishes: FINISHES,
    specs: [
      { label: 'Construction', value: 'True handleless' },
      { label: 'Drawers', value: 'Blum Legrabox' },
      { label: 'Finish', value: 'Matte lacquer' },
      { label: 'Lead time', value: '8–10 weeks bespoke' }
    ]
  },
  {
    id: 'p6', slug: 'regent-dresser', name: 'Regent Display Dresser', collection: 'signature', style: 'Dresser',
    material: 'Solid Walnut', priceFrom: 7400, image: SHAKER, images: [SHAKER, PRODUCT, HERO],
    blurb: 'A heirloom-grade freestanding dresser in solid walnut with fluted glass and brass gallery rail.',
    finishes: FINISHES,
    specs: [
      { label: 'Construction', value: 'Solid walnut, hand-cut' },
      { label: 'Glass', value: 'Fluted reeded' },
      { label: 'Hardware', value: 'Brass gallery rail' },
      { label: 'Lead time', value: '10–12 weeks bespoke' }
    ]
  }
];

export function getProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(n) {
  return '$' + n.toLocaleString('en-US');
}
