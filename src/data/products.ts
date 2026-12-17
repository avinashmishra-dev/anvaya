import modHeroImg from '../assets/mod-hero.jpg';
import catMalasImg from '../assets/cat-malas.jpg';
import catRudrakshaImg from '../assets/cat-rudraksha.jpg';
import modEnergyStoneImg from '../assets/mod-energy-stone.jpg';
import prodKarungaliBraceletImg from '../assets/prod-karungali-bracelet.jpg';
import prodRudrakshStrandImg from '../assets/prod-rudraksh-strand.jpg';
import prodNeelamImg from '../assets/prod-neelam.jpg';
import prodCitrinePendantImg from '../assets/prod-citrine-pendant.jpg';
import prodSphatikImg from '../assets/prod-sphatik.jpg';
import catBraceletsImg from '../assets/cat-bracelets.jpg';

import type { CategoryId, CategoryInfo, Product } from '../types/product';

export const BRAND_MEDIA = {
  hero: modHeroImg,
  story: catMalasImg,
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'energy-stone',
    name: 'Energy Stone',
    shortLabel: 'Energy Stone',
    description: 'Minimalist crystal and stone wearables designed for modern daily balance.',
    image: modEnergyStoneImg,
  },
  {
    id: 'karungali',
    name: 'Karungali',
    shortLabel: 'Karungali',
    description: 'Sleek matte-black ebony wood bracelets and strands for contemporary styling.',
    image: catMalasImg,
  },
  {
    id: 'rudraksh',
    name: 'Rudraksh',
    shortLabel: 'Rudraksh',
    description: 'Refined Himalayan Rudraksh wearables crafted for today’s wardrobe.',
    image: catRudrakshaImg,
  },
];

export const PRODUCTS: Product[] = [
  // Energy Stone (3)
  {
    id: 'amethyst-calm-bracelet',
    slug: 'amethyst-calm-bracelet',
    name: 'Amethyst Calm Bracelet',
    categoryId: 'energy-stone',
    categoryName: 'Energy Stone',
    price: 1290,
    originalPrice: 1490,
    shortDescription: 'Deep violet natural amethyst beads styled for effortless everyday wristwear.',
    detailedDescription:
      'Designed to pair cleanly with a watch or solo minimalist cuffs, this Amethyst Calm Bracelet brings subtle colour and composed energy to workdays and evenings alike.',
    images: [modEnergyStoneImg, prodSphatikImg],
    specifications: [
      { label: 'Stone', value: 'Natural Amethyst (Demo)' },
      { label: 'Bead Size', value: '8 mm' },
      { label: 'Fit', value: 'Stretchable Artisan Cord (7–7.5 in)' },
    ],
    featured: true,
    traditionNote: 'A modern wearable for quiet focus between meetings.',
  },
  {
    id: 'sunela-golden-citrine',
    slug: 'sunela-golden-citrine',
    name: 'Citrine Solitaire Pendant',
    categoryId: 'energy-stone',
    categoryName: 'Energy Stone',
    price: 1450,
    shortDescription: 'Warm honey-amber crystal pendant with clean contemporary proportions.',
    detailedDescription:
      'Glowing with sunlit amber tones, this Citrine Solitaire Pendant layers effortlessly over crisp linen shirts or casual knits.',
    images: [prodCitrinePendantImg, modEnergyStoneImg],
    specifications: [
      { label: 'Stone', value: 'Natural Citrine (Demo)' },
      { label: 'Hue', value: 'Warm Honey Amber' },
      { label: 'Finish', value: 'Hand-polished Faceted' },
    ],
    featured: true,
  },
  {
    id: 'tiger-eye-grounding-bracelet',
    slug: 'tiger-eye-grounding-bracelet',
    name: 'Tiger Eye Minimalist Bracelet',
    categoryId: 'energy-stone',
    categoryName: 'Energy Stone',
    price: 990,
    shortDescription: 'Chatoyant golden-brown Tiger Eye beads crafted for modern daily wear.',
    detailedDescription:
      'Warm bands of amber and espresso shimmer across each natural Tiger Eye bead, designed with clean proportions for contemporary styling.',
    images: [catBraceletsImg, modEnergyStoneImg],
    specifications: [
      { label: 'Stone', value: 'Natural Golden Tiger Eye' },
      { label: 'Bead Size', value: '8 mm' },
      { label: 'Fit', value: 'Stretchable Artisan Cord' },
    ],
  },

  // Karungali (3)
  {
    id: 'karungali-matte-bracelet',
    slug: 'karungali-matte-bracelet',
    name: 'Karungali Matte Bracelet',
    categoryId: 'karungali',
    categoryName: 'Karungali',
    price: 890,
    originalPrice: 1150,
    shortDescription: 'Sleek matte-black ebony wood wristwear built for modern minimalists.',
    detailedDescription:
      'Turned from dense, naturally dark Karungali (ebony) wood, this matte bracelet pairs effortlessly with monochrome outfits, smartwatches, and tailored sleeves.',
    images: [prodKarungaliBraceletImg, modHeroImg],
    specifications: [
      { label: 'Material', value: 'Natural Karungali (Ebony Wood)' },
      { label: 'Bead Size', value: '8 mm' },
      { label: 'Finish', value: 'Unpolished Matte' },
    ],
    featured: true,
    traditionNote: 'Understated black wood styling rooted in South Indian heritage.',
  },
  {
    id: 'karungali-108-strand',
    slug: 'karungali-108-strand',
    name: 'Karungali 108 Urban Mala',
    categoryId: 'karungali',
    categoryName: 'Karungali',
    price: 1390,
    originalPrice: 1500,
    shortDescription: 'Hand-knotted 108-bead Karungali necklace designed to wear long or layered.',
    detailedDescription:
      'Crafted for both quiet meditation and contemporary layering, this 108-bead Karungali strand balances lightweight comfort with crisp dark texture.',
    images: [catMalasImg, prodKarungaliBraceletImg],
    specifications: [
      { label: 'Bead Count', value: '108 + 1 Guru Bead' },
      { label: 'Material', value: 'Natural Karungali Wood' },
      { label: 'Bead Size', value: '8 mm' },
    ],
    featured: true,
  },
  {
    id: 'karungali-quartz-duo',
    slug: 'karungali-quartz-duo',
    name: 'Karungali & Quartz Bracelet',
    categoryId: 'karungali',
    categoryName: 'Karungali',
    price: 1190,
    shortDescription: 'Contrast bracelet pairing matte Karungali wood with cool clear quartz.',
    detailedDescription:
      'A modern monochrome contrast piece combining dark Karungali beads with translucent clear quartz accents.',
    images: [prodSphatikImg, catMalasImg],
    specifications: [
      { label: 'Materials', value: 'Karungali Wood & Clear Quartz' },
      { label: 'Bead Size', value: '8 mm' },
      { label: 'Fit', value: 'Stretchable Artisan Cord' },
    ],
  },

  // Rudraksh (3)
  {
    id: 'everyday-rudraksh-cord',
    slug: 'everyday-rudraksh-cord',
    name: 'Everyday 5-Mukhi Rudraksh',
    categoryId: 'rudraksh',
    categoryName: 'Rudraksh',
    price: 599,
    originalPrice: 790,
    shortDescription: 'Clean, lightweight 5-Mukhi Rudraksh wearable on a minimalist dark cord.',
    detailedDescription:
      'Designed for effortless daily wear under or over a collar, this Everyday 5-Mukhi Rudraksh brings a grounded, modern silhouette to a timeless bead.',
    images: [catRudrakshaImg, catMalasImg],
    specifications: [
      { label: 'Type', value: '5-Mukhi Rudraksh (Demo)' },
      { label: 'Bead Diameter', value: '14–16 mm' },
      { label: 'Cord', value: 'Adjustable Minimalist Cord' },
    ],
    featured: true,
    traditionNote: 'Simple, breathable, and made for everyday wardrobes.',
  },
  {
    id: 'rudraksh-silver-wrist-strand',
    slug: 'rudraksh-silver-wrist-strand',
    name: 'Rudraksh Modern Wrist Strand',
    categoryId: 'rudraksh',
    categoryName: 'Rudraksh',
    price: 1150,
    originalPrice: 1350,
    shortDescription: 'Structured 5-Mukhi Rudraksh bracelet tailored for contemporary casual wear.',
    detailedDescription:
      'Symmetrical Himalayan Rudraksh beads strung for a clean, structured fit that sits comfortably beside a timepiece.',
    images: [prodRudrakshStrandImg, catBraceletsImg],
    specifications: [
      { label: 'Type', value: '5-Mukhi Rudraksh (Demo)' },
      { label: 'Origin Reference', value: 'Nepal' },
      { label: 'Fit', value: 'Stretchable Artisan Cord' },
    ],
    featured: true,
  },
  {
    id: 'gauri-shankar-rudraksha',
    slug: 'gauri-shankar-rudraksha',
    name: 'Gauri Shankar Pendant',
    categoryId: 'rudraksh',
    categoryName: 'Rudraksh',
    price: 1490,
    shortDescription: 'Naturally conjoined twin Rudraksh pendant with understated modern finish.',
    detailedDescription:
      'A rare naturally joined Rudraksh silhouette presented on a clean cord for collectors and mindful daily wear.',
    images: [prodNeelamImg, catRudrakshaImg],
    specifications: [
      { label: 'Type', value: 'Gauri Shankar Twin Bead (Demo)' },
      { label: 'Bead Size', value: '20–22 mm' },
      { label: 'Finish', value: 'Untreated Natural Surface' },
    ],
  },
];

export function getCategoryById(id: string | undefined): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

export function getProductById(id: string | undefined): Product | undefined {
  return PRODUCTS.find((p) => p.id === id || p.slug === id);
}

export function getProductsByCategory(categoryId: CategoryId | 'all'): Product[] {
  if (categoryId === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.categoryId !== product.categoryId && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
