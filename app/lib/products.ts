import type { Product, ProductDetails } from '@/app/types/product';

/**
 * Core product data shared across the application
 */
export const products: Product[] = [
  {
    id: '1',
    name: 'Hydrating Serum',
    description: 'Deep hydration with hyaluronic acid and vitamin E for radiant, plump skin.',
    price: '$49.99',
    icon: '💧'
  },
  {
    id: '2',
    name: 'Vitamin C Brightening Cream',
    description: 'Illuminating formula that evens skin tone and reduces dark spots.',
    price: '$54.99',
    icon: '✨'
  },
  {
    id: '3',
    name: 'Gentle Cleansing Foam',
    description: 'pH-balanced cleanser that purifies without stripping natural oils.',
    price: '$29.99',
    icon: '🧼'
  },
  {
    id: '4',
    name: 'Night Repair Complex',
    description: 'Advanced retinol formula for overnight skin renewal and rejuvenation.',
    price: '$64.99',
    icon: '🌙'
  }
];

/**
 * Detailed product information for product detail pages
 */
export const productDetails: Record<string, ProductDetails> = {
  '1': {
    id: '1',
    name: 'Hydrating Serum',
    description: 'Deep hydration with hyaluronic acid and vitamin E for radiant, plump skin.',
    price: '$49.99',
    icon: '💧',
    longDescription: 'Our Hydrating Serum is a lightweight, fast-absorbing formula designed to deliver intense moisture deep into your skin. Powered by multi-weight hyaluronic acid, this serum attracts and retains moisture, leaving your skin looking plump, smooth, and radiant. Enriched with vitamin E and botanical extracts, it provides antioxidant protection while restoring your skin\'s natural moisture barrier.',
    ingredients: [
      'Hyaluronic Acid (Multi-Weight)',
      'Vitamin E',
      'Glycerin',
      'Aloe Vera Extract',
      'Green Tea Extract',
      'Panthenol (Pro-Vitamin B5)',
      'Allantoin'
    ],
    benefits: [
      'Provides deep, long-lasting hydration',
      'Plumps and smooths fine lines',
      'Enhances skin elasticity and firmness',
      'Suitable for all skin types',
      'Non-comedogenic and oil-free',
      'Antioxidant protection against environmental damage'
    ],
    howToUse: 'Apply 2-3 drops to clean, dry skin morning and evening. Gently press into face and neck until fully absorbed. Follow with your favorite moisturizer. Can be used alone or layered under other serums.',
    size: '30ml / 1.0 fl oz'
  },
  '2': {
    id: '2',
    name: 'Vitamin C Brightening Cream',
    description: 'Illuminating formula that evens skin tone and reduces dark spots.',
    price: '$54.99',
    icon: '✨',
    longDescription: 'Transform your complexion with our Vitamin C Brightening Cream, a powerful yet gentle formula that illuminates and evens skin tone. Featuring stable L-Ascorbic Acid at an optimal concentration, this cream targets dark spots, hyperpigmentation, and dullness while boosting collagen production. The lightweight texture absorbs quickly, leaving skin with a luminous, healthy glow.',
    ingredients: [
      'L-Ascorbic Acid (Vitamin C) 15%',
      'Niacinamide (Vitamin B3)',
      'Alpha Arbutin',
      'Ferulic Acid',
      'Vitamin E',
      'Licorice Root Extract',
      'Kojic Acid'
    ],
    benefits: [
      'Brightens and evens skin tone',
      'Reduces appearance of dark spots and hyperpigmentation',
      'Boosts collagen production',
      'Provides antioxidant protection',
      'Improves skin texture and radiance',
      'Protects against environmental stressors'
    ],
    howToUse: 'Apply a pea-sized amount to clean, dry skin every morning. Gently massage into face and neck, avoiding the eye area. Allow to absorb for 1-2 minutes before applying sunscreen. Start with every other day if you have sensitive skin.',
    size: '50ml / 1.7 fl oz'
  },
  '3': {
    id: '3',
    name: 'Gentle Cleansing Foam',
    description: 'pH-balanced cleanser that purifies without stripping natural oils.',
    price: '$29.99',
    icon: '🧼',
    longDescription: 'Experience the perfect balance of deep cleansing and gentle care with our Gentle Cleansing Foam. This pH-balanced formula effectively removes makeup, dirt, and impurities while maintaining your skin\'s natural protective barrier. The rich, creamy foam rinses clean without leaving residue, making it ideal for daily use on all skin types, including sensitive skin.',
    ingredients: [
      'Coconut-Derived Cleansing Agents',
      'Chamomile Extract',
      'Cucumber Extract',
      'Glycerin',
      'Aloe Vera',
      'Panthenol',
      'Allantoin'
    ],
    benefits: [
      'Gently removes makeup and impurities',
      'Maintains skin\'s natural pH balance',
      'Soothes and calms sensitive skin',
      'Non-stripping, hydrating formula',
      'Suitable for morning and evening use',
      'Free from sulfates and harsh detergents'
    ],
    howToUse: 'Wet face with lukewarm water. Pump 1-2 times into hands and work into a rich lather. Gently massage onto face in circular motions for 30-60 seconds. Rinse thoroughly with water and pat dry. Use morning and evening as the first step in your skincare routine.',
    size: '150ml / 5.0 fl oz'
  },
  '4': {
    id: '4',
    name: 'Night Repair Complex',
    description: 'Advanced retinol formula for overnight skin renewal and rejuvenation.',
    price: '$64.99',
    icon: '🌙',
    longDescription: 'Unlock your skin\'s nighttime renewal potential with our Night Repair Complex. This advanced formula combines encapsulated retinol with nourishing peptides and botanical oils to accelerate cell turnover, reduce the appearance of fine lines, and improve skin texture while you sleep. The time-release technology minimizes irritation while maximizing results.',
    ingredients: [
      'Encapsulated Retinol 0.5%',
      'Peptide Complex',
      'Bakuchiol',
      'Squalane',
      'Jojoba Oil',
      'Ceramides',
      'Niacinamide'
    ],
    benefits: [
      'Reduces fine lines and wrinkles',
      'Accelerates cell renewal and turnover',
      'Improves skin texture and tone',
      'Minimizes pores and blemishes',
      'Boosts collagen and elastin production',
      'Time-release formula for reduced irritation'
    ],
    howToUse: 'Apply to clean, dry skin in the evening only. Start by using 2-3 times per week, gradually increasing to nightly use as tolerated. Avoid the eye area. Always use SPF 30+ during the day when using retinol products. Not recommended during pregnancy or breastfeeding.',
    size: '30ml / 1.0 fl oz'
  }
};

/**
 * Get a product by ID
 * @param id - Product ID
 * @returns Product details or undefined if not found
 */
export function getProductById(id: string): ProductDetails | undefined {
  return productDetails[id];
}

/**
 * Get all product IDs for static generation
 * @returns Array of product IDs
 */
export function getAllProductIds(): string[] {
  return Object.keys(productDetails);
}
