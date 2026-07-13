import type { WatchProduct, Review, TimelineEvent, RelatedProduct, FAQ } from '../types'

export const luxuryWatch: WatchProduct = {
  id: 'LH-001',
  name: 'Chronograph Grand Complication',
  collection: 'Heritage Prestige',
  referenceNumber: 'HC-2024-001',
  basePrice: 85000,
  rating: 4.9,
  reviewCount: 234,
  images: [
    'https://images.unsplash.com/photo-1579283829882-94e4e658e8b8?w=1200&h=1200&fit=crop',
    'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=1200&h=1200&fit=crop',
    'https://images.unsplash.com/photo-1523875335684-f032aff67212?w=1200&h=1200&fit=crop',
    'https://images.unsplash.com/photo-1526385889217-3e6020dc95da?w=1200&h=1200&fit=crop',
  ],
  colors: [
    {
      id: 'black',
      name: 'Deep Black',
      hex: '#0a0a0a',
      image: 'https://images.unsplash.com/photo-1579283829882-94e4e658e8b8?w=600&h=600&fit=crop',
    },
    {
      id: 'silver',
      name: 'Silver',
      hex: '#c0c0c0',
      image: 'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=600&h=600&fit=crop',
    },
    {
      id: 'gold',
      name: 'Yellow Gold',
      hex: '#d4af37',
      image: 'https://images.unsplash.com/photo-1509941943102-1c11b1b9b0f6?w=600&h=600&fit=crop',
    },
    {
      id: 'rose',
      name: 'Rose Gold',
      hex: '#f4a460',
      image: 'https://images.unsplash.com/photo-1526385889217-3e6020dc95da?w=600&h=600&fit=crop',
    },
    {
      id: 'blue',
      name: 'Midnight Blue',
      hex: '#001f3f',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop',
    },
  ],
  straps: [
    {
      id: 'leather',
      name: 'Alligator Leather',
      material: 'Premium Alligator Leather',
      price: 0,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200&h=200&fit=crop',
    },
    {
      id: 'steel',
      name: 'Steel Bracelet',
      material: '904L Stainless Steel',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200&h=200&fit=crop',
    },
    {
      id: 'rubber',
      name: 'Rubber',
      material: 'Premium Sport Rubber',
      price: 800,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop',
    },
    {
      id: 'titanium',
      name: 'Titanium',
      material: 'Grade 5 Titanium',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=200&fit=crop',
    },
  ],
  sizes: [
    { id: 's40', diameter: 40, lug: 20 },
    { id: 's42', diameter: 42, lug: 22 },
    { id: 's44', diameter: 44, lug: 24 },
  ],
  description:
    'An icon of horological excellence, the Chronograph Grand Complication represents the pinnacle of Swiss watchmaking. Every detail, from the intricately finished movement to the perfectly polished case, speaks of uncompromising quality and precision. This masterpiece transcends time itself.',
  highlights: [
    'Swiss Made',
    'Automatic Movement',
    '100m Water Resistant',
    'Sapphire Crystal',
    '5 Years Warranty',
    'Co-Axial Escapement',
    'Chronometer Certified',
    'Shock Resistant',
  ],
  specifications: {
    movement: 'Automatic Co-Axial',
    caliber: 'HC-3000',
    frequency: '28,800 vph (4 Hz)',
    powerReserve: '72 hours',
    case: '904L Stainless Steel',
    caseMaterial: '904L Stainless Steel',
    caseDiameter: '42.0 mm',
    caseThickness: '14.25 mm',
    lugWidth: '22 mm',
    crystal: 'Sapphire Crystal with anti-reflective coating',
    dial: 'Silver with applied indices',
    waterResistance: '100 m (330 ft)',
    weight: '185 g',
    functions: [
      'Hours, minutes, seconds',
      'Chronograph',
      'Date window',
      'GMT function',
      'Tachometer scale',
      'Central chronograph hand',
    ],
  },
  story:
    'Born from decades of horological innovation, this timepiece embodies the philosophy of our master watchmakers. Each movement is assembled by hand, every component inspected with meticulous attention to detail. The result is a watch that not only tells time but tells a story of precision, heritage, and timeless elegance. Designed for those who appreciate true craftsmanship.',
  inStock: true,
  isNew: true,
  isBestseller: true,
}

export const reviews: Review[] = [
  {
    id: '1',
    author: 'James Mitchell',
    rating: 5,
    title: 'An absolute masterpiece',
    content:
      'The craftsmanship is impeccable. Every detail is perfect. The weight, the feel, the movement... simply exceptional. Worth every penny.',
    verified: true,
    date: '2024-01-15',
    helpful: 156,
  },
  {
    id: '2',
    author: 'Sarah Williams',
    rating: 5,
    title: 'Exceeded all expectations',
    content:
      'I was skeptical about the price point, but after owning this watch for three months, I understand completely. The finishing, the precision... it\'s art on the wrist.',
    verified: true,
    date: '2024-01-10',
    helpful: 98,
  },
  {
    id: '3',
    author: 'Robert Chen',
    rating: 4,
    title: 'Excellent watch, minor notes',
    content:
      'Beautiful timepiece with excellent materials and movement. Only minor concern is the leather strap could benefit from more conditioning options.',
    verified: true,
    date: '2024-01-05',
    helpful: 42,
  },
]

export const timeline: TimelineEvent[] = [
  {
    year: '1950s',
    title: 'Foundation',
    description: 'Our founders establish the atelier in the heart of Switzerland',
    icon: '🏛️',
  },
  {
    year: '1970s',
    title: 'Innovation',
    description: 'Revolutionary Co-Axial escapement technology developed',
    icon: '⚙️',
  },
  {
    year: '1995',
    title: 'Recognition',
    description: 'Receives multiple international horological awards',
    icon: '🏆',
  },
  {
    year: '2024',
    title: 'Legacy',
    description: 'Crafting the finest timepieces for discerning collectors worldwide',
    icon: '👑',
  },
]

export const relatedProducts: RelatedProduct[] = [
  {
    id: 'RP-001',
    name: 'Diving Specialist',
    image: 'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=400&h=400&fit=crop',
    price: 12500,
    collection: 'Professional',
    rating: 4.8,
  },
  {
    id: 'RP-002',
    name: 'Heritage Classic',
    image: 'https://images.unsplash.com/photo-1526385889217-3e6020dc95da?w=400&h=400&fit=crop',
    price: 8500,
    collection: 'Classic',
    rating: 4.7,
  },
  {
    id: 'RP-003',
    name: 'GMT Master Pro',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    price: 15000,
    collection: 'Professional',
    rating: 4.9,
  },
  {
    id: 'RP-004',
    name: 'Moonlight Edition',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop',
    price: 18000,
    collection: 'Prestige',
    rating: 5.0,
  },
]

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'What is the warranty period?',
    answer:
      'All our watches come with a comprehensive 5-year international warranty covering manufacturing defects and mechanical issues. Warranty also includes annual maintenance.',
  },
  {
    id: 'faq-2',
    question: 'How often should I service the watch?',
    answer:
      'We recommend professional servicing every 3-5 years depending on usage. Regular maintenance ensures optimal performance and longevity of your timepiece.',
  },
  {
    id: 'faq-3',
    question: 'Is this watch waterproof?',
    answer:
      'The watch is water-resistant to 100 meters (330 feet), suitable for swimming and snorkeling. However, it should not be used for diving without professional certification.',
  },
  {
    id: 'faq-4',
    question: 'How accurate is the movement?',
    answer:
      'With chronometer certification, the watch maintains accuracy to -4/+6 seconds per day under normal conditions. The Co-Axial escapement minimizes friction for superior precision.',
  },
  {
    id: 'faq-5',
    question: 'Can I change the strap?',
    answer:
      'Yes, all our watches feature interchangeable straps with standard quick-release mechanisms. We offer several premium strap options to customize your watch.',
  },
  {
    id: 'faq-6',
    question: 'Is international shipping available?',
    answer:
      'We offer complimentary express shipping worldwide for all orders. All watches are fully insured during transit and arrive with complete documentation.',
  },
]

export const recentlyViewed: RelatedProduct[] = [
  {
    id: 'RV-001',
    name: 'Chronograph Elegance',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    price: 9500,
    collection: 'Heritage',
    rating: 4.6,
  },
  {
    id: 'RV-002',
    name: 'Sport Titanium',
    image: 'https://images.unsplash.com/photo-1523170335684-f032aff67212?w=400&h=400&fit=crop',
    price: 14000,
    collection: 'Sport',
    rating: 4.7,
  },
]

export const breadcrumbs = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'Heritage Prestige', href: '/collections/heritage-prestige' },
  { label: 'Chronograph Grand Complication', href: '#' },
]
