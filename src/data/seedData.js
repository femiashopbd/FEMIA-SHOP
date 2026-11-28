/**
 * Initial Seed Data for FEMIA SHOP
 * Pre-populated with dynamic categories, 10 realistic Bangladeshi fashion & cosmetic products,
 * promotional banners, store settings, and sample orders for immediate demo & testing.
 */

export const FALLBACK_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80';

export const INITIAL_SETTINGS = {
  brandName: 'FEMIA SHOP',
  tagline: "Bangladesh's Trusted Women's Fashion & Beauty Destination",
  announcementText:
    'Free Delivery on orders above ৳2,000 | Cash on Delivery Available All Over Bangladesh',
  freeDeliveryThreshold: 2000,
  deliveryChargeInsideDhaka: 70,
  deliveryChargeOutsideDhaka: 130,
  bkashNumber: '01711-000000',
  nagadNumber: '01811-000000',
  rocketNumber: '01911-000000',
  supportPhone: '+880 1711-000000',
  supportEmail: 'care@femiashop.com.bd',
  storeAddress: 'House 24, Road 11, Banani, Dhaka-1213, Bangladesh',
  adminPin: '1234',
  lowStockThreshold: 6,
};

export const INITIAL_CATEGORIES = [
  {
    id: 'cat-womens-fashion',
    name: "Women's Fashion",
    slug: 'womens-fashion',
    icon: '👗',
    subCategories: ['3-Piece Suits', 'Gowns & Dresses', 'Modest Wear', 'Co-ord Sets'],
  },
  {
    id: 'cat-sarees-kurtis',
    name: 'Sarees & Kurtis',
    slug: 'sarees-kurtis',
    icon: '🥻',
    subCategories: ['Jamdani & Katan', 'Cotton Saree', 'Embroidered Kurti', 'Festive Wear'],
  },
  {
    id: 'cat-cosmetics',
    name: 'Cosmetics',
    slug: 'cosmetics',
    icon: '💄',
    subCategories: ['Lipsticks', 'Foundations & BB', 'Eye Makeup', 'Brushes & Tools'],
  },
  {
    id: 'cat-skincare',
    name: 'Skincare',
    slug: 'skincare',
    icon: '✨',
    subCategories: ['Serums', 'Sunscreens', 'Cleansers', 'Moisturizers'],
  },
  {
    id: 'cat-combo-offers',
    name: 'Combo Offers',
    slug: 'combo-offers',
    icon: '🎁',
    subCategories: ['Bridal & Festive Combos', 'Skincare Kits', 'Eid Specials'],
  },
];

export const HERO_BANNERS = [
  {
    id: 'banner-1',
    badge: 'NEW ARRIVAL • DHAKA TREND',
    title: 'Festive Lawn & Silk 3-Piece Collection',
    subtitle:
      'Handcrafted embroidery, breathable cotton lawn & pure chiffon dupatta. Cash on Delivery across 64 districts.',
    ctaText: 'Shop Fashion',
    targetCategory: 'womens-fashion',
    bgGradient: 'from-rose-900 via-rose-700 to-pink-600',
    image:
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'banner-2',
    badge: 'UP TO 35% OFF • K-BEAUTY & GLOW',
    title: 'Authentic Glow Serums & Velvet Lipsticks',
    subtitle:
      '100% genuine Korean & international skincare curated for Bangladeshi humid weather. Zero compromise on authenticity.',
    ctaText: 'Explore Beauty',
    targetCategory: 'cosmetics',
    bgGradient: 'from-slate-900 via-rose-950 to-amber-900',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'banner-3',
    badge: 'LIMITED FLASH DEALS',
    title: 'Heritage Jamdani & Boutique Kurtis',
    subtitle:
      'Elevate your everyday elegance with our signature boutique sarees and designer kurtis. Free delivery over ৳2,000!',
    ctaText: 'View Sarees & Kurtis',
    targetCategory: 'sarees-kurtis',
    bgGradient: 'from-amber-900 via-rose-800 to-rose-600',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
  },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Aarong Style Embroidered Cotton 3-Piece (Unstitched)',
    category: 'womens-fashion',
    subCategory: '3-Piece Suits',
    price: 2450,
    discountPrice: 1790,
    stock: 4,
    soldCount: 186,
    isFlashSale: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 64,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Crimson Rose', hex: '#E11D48' },
      { name: 'Emerald Green', hex: '#059669' },
      { name: 'Royal Navy', hex: '#1E3A8A' },
    ],
    image:
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
    description:
      'Premium 100% combed cotton lawn 3-piece featuring intricate floral thread embroidery on neckline and daman, paired with soft printed chiffon dupatta and solid cambric trouser fabric.',
    highlights: [
      'Pure breathable Swiss cotton lawn for BD summer',
      '2.5m Kameez, 2.5m Salwar, 2.25m Chiffon Dupatta',
      'Colorfast guarantee — no shrink after wash',
    ],
    reviews: [
      {
        id: 'rev-101',
        author: 'Nusrat Jahan',
        location: 'Mirpur, Dhaka',
        rating: 5,
        comment: 'Kaporer quality khub e bhalo! Exact chobir moto esheche.',
        date: '2026-11-20',
      },
      {
        id: 'rev-102',
        author: 'Tasnim Akter',
        location: 'Chattogram',
        rating: 5,
        comment: 'Fast delivery in 2 days, embroidery is gorgeous.',
        date: '2026-11-22',
      },
    ],
    createdAt: '2026-11-10T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Dhakai Half-Silk Jamdani Saree with Blouse Piece',
    category: 'sarees-kurtis',
    subCategory: 'Jamdani & Katan',
    price: 3800,
    discountPrice: 2850,
    stock: 5,
    soldCount: 142,
    isFlashSale: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 49,
    sizes: ['Free Size'],
    colors: [
      { name: 'Magenta Gold', hex: '#BE185D' },
      { name: 'Ivory Champagne', hex: '#F5E6C8' },
      { name: 'Teal Peacock', hex: '#0F766E' },
    ],
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    description:
      'Authentic weaver-crafted Dhakai half-silk Jamdani saree featuring classic geometric & floral zari motifs. Featherlight drape ideal for weddings, Pohela Boishakh, and Eid.',
    highlights: [
      '12 Haat full-length saree with running blouse piece',
      'Rich golden zari border with fine handloom finish',
      'Comes in signature Femia gift box',
    ],
    reviews: [
      {
        id: 'rev-201',
        author: 'Farhana Rahman',
        location: 'Dhanmondi, Dhaka',
        rating: 5,
        comment: 'Gifted to my mother and she loved the lightweight feel.',
        date: '2026-11-18',
      },
    ],
    createdAt: '2026-11-12T10:00:00Z',
  },
  {
    id: 'prod-3',
    name: 'Rosewood Matte Velvet Liquid Lipstick (Long-Stay 12H)',
    category: 'cosmetics',
    subCategory: 'Lipsticks',
    price: 750,
    discountPrice: 520,
    stock: 18,
    soldCount: 312,
    isFlashSale: true,
    isFeatured: true,
    rating: 4.9,
    reviewCount: 118,
    sizes: ['Standard (4.5ml)'],
    colors: [
      { name: '01 Rosewood', hex: '#B91C1C' },
      { name: '04 Nude Caramel', hex: '#B47B65' },
      { name: '07 Berry Crush', hex: '#9D174D' },
      { name: '11 Terracotta', hex: '#C2410C' },
    ],
    image:
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80',
    description:
      'Transfer-proof, weightless velvet matte liquid lipstick enriched with Vitamin E and Jojoba oil. Glides smoothly in one swipe without cracking or drying out lips.',
    highlights: [
      'Waterproof & mask-proof 12-hour wear',
      'Flattering shades curated for South Asian skin tones',
      'Paraben-free & dermatologically tested',
    ],
    reviews: [
      {
        id: 'rev-301',
        author: 'Sadia Afrin',
        location: 'Uttara, Dhaka',
        rating: 5,
        comment: '04 Nude Caramel is my everyday staple now! Zero dryness.',
        date: '2026-11-24',
      },
    ],
    createdAt: '2026-11-15T10:00:00Z',
  },
  {
    id: 'prod-4',
    name: '10% Niacinamide + Zinc Glass-Skin Brightening Serum',
    category: 'skincare',
    subCategory: 'Serums',
    price: 1350,
    discountPrice: 980,
    stock: 3,
    soldCount: 245,
    isFlashSale: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 87,
    sizes: ['30ml', '50ml'],
    colors: [{ name: 'Clear Formula', hex: '#F1F5F9' }],
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    description:
      'Fast-absorbing oil-control and pore-refining serum formulated with 10% Niacinamide, 1% Zinc PCA, and Hyaluronic Acid to visibly fade acne marks and boost natural radiance.',
    highlights: [
      'Non-sticky lightweight texture suited for humid weather',
      'Reduces dark spots, excess sebum & enlarged pores',
      '100% authentic sealed batch with QR verification',
    ],
    reviews: [
      {
        id: 'rev-401',
        author: 'Maliha Chowdhury',
        location: 'Sylhet',
        rating: 5,
        comment: 'Within 3 weeks my acne scars noticeably faded. Original product!',
        date: '2026-11-21',
      },
    ],
    createdAt: '2026-11-16T10:00:00Z',
  },
  {
    id: 'prod-5',
    name: 'Chikankari Georgette Designer Kurti with Inner',
    category: 'sarees-kurtis',
    subCategory: 'Embroidered Kurti',
    price: 1650,
    discountPrice: 1250,
    stock: 14,
    soldCount: 95,
    isFlashSale: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 38,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Blush Pink', hex: '#F472B6' },
      { name: 'Mint Pastel', hex: '#6EE7B7' },
      { name: 'Midnight Black', hex: '#1E293B' },
    ],
    image:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    description:
      'Elegant ready-to-wear Lucknowi Chikankari inspired georgette kurti with matching soft cotton inner lining. Perfect for university, office, and casual hangouts.',
    highlights: [
      'Ready-to-wear stitched perfection (42" length)',
      'Soft breathable inner attached',
      'Fine hand-finished mirror & thread accents',
    ],
    reviews: [],
    createdAt: '2026-11-17T10:00:00Z',
  },
  {
    id: 'prod-6',
    name: 'Floral Midi Wrap Dress — Soft Summer Crepe',
    category: 'womens-fashion',
    subCategory: 'Gowns & Dresses',
    price: 2100,
    discountPrice: 1590,
    stock: 11,
    soldCount: 74,
    isFlashSale: false,
    isFeatured: true,
    rating: 4.6,
    reviewCount: 29,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Ruby Blossom', hex: '#E11D48' },
      { name: 'Lavender Mist', hex: '#A78BFA' },
    ],
    image:
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
    description:
      'Flattering A-line midi wrap dress tailored from wrinkle-resistant soft Korean crepe. Features adjustable waist tie and flared ruffled hem.',
    highlights: [
      'Zero-iron wrinkle resistant fabric',
      'Adjustable waist belt for customized fit',
      'Modest neckline & full opaque lining',
    ],
    reviews: [],
    createdAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'prod-7',
    name: 'SPF 50+ PA++++ Invisible Dewy Rice Sunscreen',
    category: 'skincare',
    subCategory: 'Sunscreens',
    price: 1200,
    discountPrice: 890,
    stock: 22,
    soldCount: 198,
    isFlashSale: false,
    isFeatured: false,
    rating: 4.9,
    reviewCount: 76,
    sizes: ['50ml'],
    colors: [{ name: 'Zero White Cast', hex: '#FFFBEB' }],
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    description:
      'Ultra-lightweight chemical sunscreen infused with 30% Rice Extract and Probiotics. Leaves zero white cast, zero greasiness, and layers seamlessly under makeup.',
    highlights: [
      'Broad spectrum UVA/UVB SPF 50+ protection',
      'No white cast on deeper or medium skin tones',
      'Fragrance-free & soothing for sensitive skin',
    ],
    reviews: [
      {
        id: 'rev-701',
        author: 'Raisa Tabassum',
        location: 'Banani, Dhaka',
        rating: 5,
        comment: 'Best sunscreen for Dhaka heat! Absorbs in seconds.',
        date: '2026-11-23',
      },
    ],
    createdAt: '2026-11-19T10:00:00Z',
  },
  {
    id: 'prod-8',
    name: '12-Shade Rose Gold Eyeshadow & Highlighter Palette',
    category: 'cosmetics',
    subCategory: 'Eye Makeup',
    price: 1450,
    discountPrice: 1090,
    stock: 9,
    soldCount: 112,
    isFlashSale: false,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 44,
    sizes: ['Standard'],
    colors: [{ name: 'Rose & Champagne', hex: '#FDA4AF' }],
    image:
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
    description:
      'Highly pigmented 12-pan palette combining buttery mattes, foil shimmers, and a universal champagne highlighter. Create soft daytime looks or glam party eyes effortlessly.',
    highlights: [
      'Minimal fallout with intense single-swipe pigment',
      'Built-in HD vanity mirror inside sleek compact',
      'Suitable for both beginners & pro MUAs',
    ],
    reviews: [],
    createdAt: '2026-11-20T10:00:00Z',
  },
  {
    id: 'prod-9',
    name: 'Complete Glass-Skin Glow 3-Step Skincare Combo Box',
    category: 'combo-offers',
    subCategory: 'Skincare Kits',
    price: 3200,
    discountPrice: 2290,
    stock: 4,
    soldCount: 164,
    isFlashSale: true,
    isFeatured: true,
    rating: 5.0,
    reviewCount: 91,
    sizes: ['Full Combo Box'],
    colors: [{ name: 'All Skin Types', hex: '#FFE4E6' }],
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    description:
      'Save ৳910 with our best-selling daily routine! Includes Amino Gentle Cleanser (100ml), 10% Niacinamide Glow Serum (30ml), and Rice Dewy SPF 50+ Sunscreen (50ml) in a luxury gift box.',
    highlights: [
      'Qualifies automatically for FREE Nationwide Delivery!',
      'Complete AM/PM brightening & barrier repair routine',
      'Includes free satin scrunchie as a surprise gift',
    ],
    reviews: [
      {
        id: 'rev-901',
        author: 'Lamia Islam',
        location: 'Rajshahi',
        rating: 5,
        comment: 'Got free delivery too! Best value combo on Facebook.',
        date: '2026-11-25',
      },
    ],
    createdAt: '2026-11-22T10:00:00Z',
  },
  {
    id: 'prod-10',
    name: 'Luxury Satin Hijab & Modest Abaya Co-ord Set',
    category: 'womens-fashion',
    subCategory: 'Modest Wear',
    price: 2950,
    discountPrice: 2350,
    stock: 8,
    soldCount: 68,
    isFlashSale: false,
    isFeatured: false,
    rating: 4.8,
    reviewCount: 31,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Dusty Mauve', hex: '#9D6B7B' },
      { name: 'Olive Sage', hex: '#4D7C5D' },
      { name: 'Onyx Black', hex: '#0F172A' },
    ],
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    description:
      'Flowy Dubai Nida modest abaya dress paired with matching silky Medina-silk hijab and inner tie belt. Graceful silhouette with breathable drape for all-day comfort.',
    highlights: [
      'Includes matching hijab (72" x 28") & waist belt',
      'Non-see-through premium Dubai Nida fabric',
      'Eligible for Free Delivery nationwide',
    ],
    reviews: [],
    createdAt: '2026-11-23T10:00:00Z',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'FS-84920',
    customerName: 'Nusrat Jahan',
    phone: '01712345678',
    address: 'House 14, Road 6, Mirpur DOHS, Dhaka',
    zone: 'inside_dhaka',
    deliveryCharge: 70,
    paymentMethod: 'COD',
    senderMobile: '',
    trxId: '',
    items: [
      {
        productId: 'prod-1',
        name: 'Aarong Style Embroidered Cotton 3-Piece (Unstitched)',
        image:
          'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
        size: 'M',
        color: 'Crimson Rose',
        price: 1790,
        quantity: 1,
      },
    ],
    subtotal: 1790,
    total: 1860,
    status: 'Shipped',
    createdAt: '2026-11-26T14:20:00Z',
  },
  {
    id: 'FS-73105',
    customerName: 'Maliha Chowdhury',
    phone: '01819876543',
    address: 'Zindabazar Main Road, Sylhet Sadar, Sylhet',
    zone: 'outside_dhaka',
    deliveryCharge: 0,
    paymentMethod: 'bKash',
    senderMobile: '01819876543',
    trxId: 'BKA9X72LM4',
    items: [
      {
        productId: 'prod-9',
        name: 'Complete Glass-Skin Glow 3-Step Skincare Combo Box',
        image:
          'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
        size: 'Full Combo Box',
        color: 'All Skin Types',
        price: 2290,
        quantity: 1,
      },
    ],
    subtotal: 2290,
    total: 2290,
    status: 'Pending',
    createdAt: '2026-11-28T09:15:00Z',
  },
];
