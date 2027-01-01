export type BagCategory =
  | 'All Bags'
  | 'Totes'
  | 'Crossbody'
  | 'Clutches'
  | 'Evening';

export type BagMaterial =
  | 'Full-Grain Leather'
  | 'Suede'
  | 'Woven Raffia';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc';

export type SilhouetteVariant =
  | 'structured-tote'
  | 'mini-crossbody'
  | 'pleated-clutch'
  | 'saddle-bag'
  | 'raffia-tote'
  | 'evening-minaudiere'
  | 'east-west-baguette'
  | 'bucket-tote';

export interface ColorVariant {
  name: string;
  hex: string;
  filterGroup: 'Espresso' | 'Cognac' | 'Sand' | 'Obsidian' | 'Olive';
  /** True when the primary ES-imported studio photo depicts this exact colorway */
  isPhotoMatch?: boolean;
}

export interface Bag {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  craftsmanshipNotes: string;
  category: Exclude<BagCategory, 'All Bags'>;
  secondaryCategories?: Array<Exclude<BagCategory, 'All Bags'>>;
  material: BagMaterial;
  price: number;
  colors: ColorVariant[];
  image?: string;
  imagePosition?: string;
  silhouette: SilhouetteVariant;
  dimensions: string;
  strapDrop: string;
  weight: string;
  capacity: string;
  hardware: string;
  origin: string;
  editionNote?: string;
  featuredRank: number;
  inStock: boolean;
}

export interface CartItem {
  key: string;
  bagId: string;
  selectedColor: string;
  quantity: number;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface OrderReceipt {
  orderId: string;
  placedAt: string;
  items: Array<{
    name: string;
    selectedColor: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  promoCode?: string;
  paymentMethod: 'Card' | 'Apple Pay' | 'Express Link';
  shippingDetails: ShippingDetails;
}

export interface FilterState {
  category: BagCategory;
  materials: BagMaterial[];
  colorGroup: ColorVariant['filterGroup'] | null;
}
