import heroHandbag from '../assets/images/ithal_hero_handbag_1798788234220.jpg';
import aalokaTote from '../assets/images/bag_aaloka_tote_1798788234174.jpg';
import veyraCrossbody from '../assets/images/bag_veyra_crossbody_1798788235140.jpg';
import nilaClutch from '../assets/images/bag_nila_clutch_1798788236269.jpg';
import kavyaSaddle from '../assets/images/bag_kavya_saddle_1798788236966.jpg';
import miraRaffia from '../assets/images/bag_mira_raffia_1798788235120.jpg';
import {
  Bag,
  BagCategory,
  BagMaterial,
  ColorVariant,
} from '../types/bag';

export const HERO_HANDBAG_IMAGE = heroHandbag;

export const FREE_SHIPPING_THRESHOLD = 300;
export const STANDARD_SHIPPING_FEE = 18;

export const PROMO_CODES: Record<string, { rate: number; label: string }> = {
  ITHAL10: { rate: 0.1, label: '10% Welcome Privilege' },
};

export const BAG_CATEGORIES: BagCategory[] = [
  'All Bags',
  'Totes',
  'Crossbody',
  'Clutches',
  'Evening',
];

export const MATERIAL_OPTIONS: BagMaterial[] = [
  'Full-Grain Leather',
  'Suede',
  'Woven Raffia',
];

export const COLOR_FILTERS: Array<{
  group: ColorVariant['filterGroup'];
  label: string;
  hex: string;
}> = [
  { group: 'Cognac', label: 'Cognac', hex: '#9A6B4C' },
  { group: 'Espresso', label: 'Espresso', hex: '#3B2C26' },
  { group: 'Sand', label: 'Sand', hex: '#C6B39A' },
  { group: 'Obsidian', label: 'Obsidian', hex: '#1E1C1A' },
  { group: 'Olive', label: 'Olive', hex: '#5D614D' },
];

export function formatUSD(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function bagMatchesCategory(bag: Bag, category: BagCategory): boolean {
  if (category === 'All Bags') return true;
  if (bag.category === category) return true;
  return bag.secondaryCategories?.includes(category) ?? false;
}

export const BAGS: Bag[] = [
  {
    id: 'ith-bag-01',
    slug: 'the-aaloka-structured-tote',
    name: 'The Aaloka Structured Tote',
    subtitle: 'Architectural carryall in vegetable-tanned pebble leather',
    description:
      'Designed as a quiet daily anchor, The Aaloka balances crisp architectural side gussets with softly rolled handles that sit comfortably on the shoulder from morning briefings through evening transit.',
    craftsmanshipNotes:
      'Cut from single-hide Italian full-grain pebble leather with triple-coated hand-painted edges, suede-bonded interior walls, and custom brushed brass feet to preserve its structured base.',
    category: 'Totes',
    material: 'Full-Grain Leather',
    price: 540,
    colors: [
      { name: 'Warm Cognac', hex: '#9A6B4C', filterGroup: 'Cognac', isPhotoMatch: true },
      { name: 'Deep Espresso', hex: '#3A2A24', filterGroup: 'Espresso' },
      { name: 'Obsidian Black', hex: '#1F1D1B', filterGroup: 'Obsidian' },
    ],
    image: aalokaTote,
    imagePosition: '50% 45%',
    silhouette: 'structured-tote',
    dimensions: '38 × 27 × 14 cm (15 × 10.6 × 5.5 in)',
    strapDrop: '24 cm (9.5 in) shoulder drop',
    weight: '890 g',
    capacity: 'Fits 13-inch laptop, notebook, wallet, sunglasses & pouch',
    hardware: 'Brushed antique brass double-zip & studs',
    origin: 'Handcrafted in Ubrique, Spain',
    editionNote: 'Signature',
    featuredRank: 1,
    inStock: true,
  },
  {
    id: 'ith-bag-02',
    slug: 'the-veyra-mini-crossbody',
    name: 'The Veyra Mini Crossbody',
    subtitle: 'Envelope-flap silhouette with concealed magnetic lock',
    description:
      'Compact yet remarkably composed, The Veyra holds daily essentials behind a single geometric fold framed by a minimalist brushed gold clasp. Remove the adjustable strap to carry cleanly as an evening pouch.',
    craftsmanshipNotes:
      'Constructed with folded saddle seams and reinforced micro-suede lining. Every raw edge is beveled and sealed in four coats of matte tonal lacquer.',
    category: 'Crossbody',
    secondaryCategories: ['Evening'],
    material: 'Full-Grain Leather',
    price: 380,
    colors: [
      { name: 'Deep Espresso', hex: '#3B2F2B', filterGroup: 'Espresso', isPhotoMatch: true },
      { name: 'Burnished Cognac', hex: '#9A6B4C', filterGroup: 'Cognac' },
      { name: 'Desert Sand', hex: '#C5B096', filterGroup: 'Sand' },
    ],
    image: veyraCrossbody,
    imagePosition: '50% 52%',
    silhouette: 'mini-crossbody',
    dimensions: '20 × 15 × 7 cm (7.9 × 5.9 × 2.8 in)',
    strapDrop: '48–56 cm adjustable strap',
    weight: '410 g',
    capacity: 'Fits phone, card case, keys, compact mirror & lip balm',
    hardware: 'Custom brushed gold magnetic clasp',
    origin: 'Handcrafted in Florence, Italy',
    editionNote: 'New',
    featuredRank: 2,
    inStock: true,
  },
  {
    id: 'ith-bag-03',
    slug: 'the-nila-pleated-clutch',
    name: 'The Nila Pleated Clutch',
    subtitle: 'Softly gathered velvet-nap suede in a brass frame',
    description:
      'Sculpted to nest naturally against the palm, The Nila pairs cloud-soft pleated calf suede with a slim articulated antique brass clasp that snaps shut with reassuring precision.',
    craftsmanshipNotes:
      'Hand-pleated over wooden lasts to hold soft sculptural volume without rigid internal foam. Lined in warm alabaster cotton twill with one discreet interior slip pocket.',
    category: 'Clutches',
    secondaryCategories: ['Evening'],
    material: 'Suede',
    price: 340,
    colors: [
      { name: 'Warm Sand', hex: '#B9A38B', filterGroup: 'Sand', isPhotoMatch: true },
      { name: 'Espresso Suede', hex: '#40312B', filterGroup: 'Espresso' },
      { name: 'Muted Olive', hex: '#616650', filterGroup: 'Olive' },
    ],
    image: nilaClutch,
    imagePosition: '50% 55%',
    silhouette: 'pleated-clutch',
    dimensions: '26 × 15 × 9 cm (10.2 × 5.9 × 3.5 in)',
    strapDrop: 'Includes detachable 52 cm curb chain',
    weight: '340 g',
    capacity: 'Fits phone, cardholder, lipstick, compact & keys',
    hardware: 'Solid cast antique brass frame',
    origin: 'Handcrafted in Milan, Italy',
    editionNote: 'Limited Run',
    featuredRank: 3,
    inStock: true,
  },
  {
    id: 'ith-bag-04',
    slug: 'the-kavya-saddle-bag',
    name: 'The Kavya Saddle Bag',
    subtitle: 'Curved equestrian flap with contrasting suede gussets',
    description:
      'A quiet study in curved geometry. The Kavya pairs smooth vegetable-tanned chestnut leather across its sweeping flap with plush tonal suede side panels for tactile depth that softens over years of wear.',
    craftsmanshipNotes:
      'Each half-moon panel is skived by hand along the bend line and saddle-stitched with waxed linen thread for tensile longevity around the brass strap rings.',
    category: 'Crossbody',
    material: 'Full-Grain Leather',
    price: 460,
    colors: [
      { name: 'Chestnut Cognac', hex: '#93583B', filterGroup: 'Cognac', isPhotoMatch: true },
      { name: 'Obsidian Black', hex: '#1F1D1B', filterGroup: 'Obsidian' },
      { name: 'Sandstone', hex: '#C6B39A', filterGroup: 'Sand' },
    ],
    image: kavyaSaddle,
    imagePosition: '50% 54%',
    silhouette: 'saddle-bag',
    dimensions: '24 × 20 × 8.5 cm (9.4 × 7.9 × 3.3 in)',
    strapDrop: '44–54 cm adjustable shoulder & crossbody',
    weight: '520 g',
    capacity: 'Fits phone, continental wallet, earbuds, diary & keys',
    hardware: 'Antiqued brass D-rings and pin buckle',
    origin: 'Handcrafted in Ubrique, Spain',
    featuredRank: 4,
    inStock: true,
  },
  {
    id: 'ith-bag-05',
    slug: 'the-mira-woven-tote',
    name: 'The Mira Woven Tote',
    subtitle: 'Hand-braided natural raffia framed in espresso leather',
    description:
      'Light enough for coastal weekends yet poised enough for city cafés, The Mira pairs tightly crocheted palm raffia with structured espresso leather top handles and reinforced corner piping.',
    craftsmanshipNotes:
      'Each tote body requires twenty-eight hours of artisanal single-hook raffia weaving in Madagascar before being structured, leather-bound, and cotton-lined in our European atelier.',
    category: 'Totes',
    material: 'Woven Raffia',
    price: 420,
    colors: [
      { name: 'Natural / Espresso', hex: '#C8B391', filterGroup: 'Sand', isPhotoMatch: true },
      { name: 'Natural / Cognac', hex: '#AD835C', filterGroup: 'Cognac' },
    ],
    image: miraRaffia,
    imagePosition: '50% 45%',
    silhouette: 'raffia-tote',
    dimensions: '40 × 28 × 15 cm (15.7 × 11 × 5.9 in)',
    strapDrop: '23 cm (9 in) rolled leather handles',
    weight: '610 g',
    capacity: 'Fits 14-inch laptop, linen wrap, water bottle & wallet',
    hardware: 'Subtle brushed brass handle rivets',
    origin: 'Woven in Madagascar · Finished in Spain',
    editionNote: 'Seasonal',
    featuredRank: 5,
    inStock: true,
  },
  {
    id: 'ith-bag-06',
    slug: 'the-tara-evening-minaudiere',
    name: 'The Tara Evening Minaudière',
    subtitle: 'Slim sculptural hard-shell clutch with hidden bar clasp',
    description:
      'Tailored strictly for after-hours poise, The Tara balances razor-thin proportions in brushed obsidian calf suede framed by a whisper-fine burnished gold edge.',
    craftsmanshipNotes:
      'Wrapped over a featherweight brass chassis with seamless mitered corners and a satin-lined interior tailored for minimalist evening essentials.',
    category: 'Evening',
    secondaryCategories: ['Clutches'],
    material: 'Suede',
    price: 410,
    colors: [
      { name: 'Obsidian Suede', hex: '#23201E', filterGroup: 'Obsidian' },
      { name: 'Espresso Suede', hex: '#3D2E28', filterGroup: 'Espresso' },
      { name: 'Warm Sand', hex: '#C3AE94', filterGroup: 'Sand' },
    ],
    silhouette: 'evening-minaudiere',
    dimensions: '21 × 11.5 × 5 cm (8.3 × 4.5 × 2 in)',
    strapDrop: 'Concealed 54 cm fine snake chain',
    weight: '295 g',
    capacity: 'Fits large smartphone, slim card case & lipstick',
    hardware: 'Burnished gold concealed lift clasp',
    origin: 'Handcrafted in Milan, Italy',
    editionNote: 'New',
    featuredRank: 6,
    inStock: true,
  },
  {
    id: 'ith-bag-07',
    slug: 'the-saira-east-west-baguette',
    name: 'The Saira East-West Baguette',
    subtitle: 'Elongated shoulder silhouette with soft gusset taper',
    description:
      'Drawing from late-nineties architectural minimalism, The Saira hugs cleanly beneath the arm with an elongated east-west profile crafted in supple full-grain leather.',
    craftsmanshipNotes:
      'Built from two curved leather shells joined by a hand-creased piping rib so the bag retains crisp geometry even when lightly packed.',
    category: 'Evening',
    secondaryCategories: ['Crossbody'],
    material: 'Full-Grain Leather',
    price: 395,
    colors: [
      { name: 'Muted Olive', hex: '#585C49', filterGroup: 'Olive' },
      { name: 'Deep Espresso', hex: '#362823', filterGroup: 'Espresso' },
      { name: 'Burnished Cognac', hex: '#9A6B4C', filterGroup: 'Cognac' },
    ],
    silhouette: 'east-west-baguette',
    dimensions: '27 × 12.5 × 6.5 cm (10.6 × 4.9 × 2.6 in)',
    strapDrop: '22 cm shoulder drop (includes extender)',
    weight: '380 g',
    capacity: 'Fits phone, slim wallet, compact, keys & sunglasses',
    hardware: 'Low-profile matte brass top zipper',
    origin: 'Handcrafted in Florence, Italy',
    featuredRank: 7,
    inStock: true,
  },
  {
    id: 'ith-bag-08',
    slug: 'the-devika-bucket-tote',
    name: 'The Devika Bucket Tote',
    subtitle: 'Cinchable cylindrical carryall in supple woven raffia & leather',
    description:
      'Soft structure meets everyday capacity. The Devika features an airy woven raffia body anchored by a reinforced cognac leather base and a fluid suede-lined drawstring collar.',
    craftsmanshipNotes:
      'Hand-stitched base gusset prevents sagging while preserving natural tactile warmth along the upper woven collar.',
    category: 'Totes',
    secondaryCategories: ['Crossbody'],
    material: 'Woven Raffia',
    price: 445,
    colors: [
      { name: 'Sand / Cognac', hex: '#B89B76', filterGroup: 'Cognac' },
      { name: 'Natural / Espresso', hex: '#5B463A', filterGroup: 'Espresso' },
    ],
    silhouette: 'bucket-tote',
    dimensions: '25 × 29 × 16 cm (9.8 × 11.4 × 6.3 in)',
    strapDrop: '26–46 cm convertible handle & strap',
    weight: '560 g',
    capacity: 'Fits tablet, cosmetic pouch, bottle, wallet & sunglasses',
    hardware: 'Brushed antique brass grommets & keeper',
    origin: 'Woven in Madagascar · Finished in Spain',
    featuredRank: 8,
    inStock: true,
  },
];
