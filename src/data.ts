import { Plan, Facility, Testimonial, GalleryImage } from './types';

export const BUSINESS_INFO = {
  name: 'BookWorm Library',
  tagline: 'Where Curiosity Meets Knowledge',
  location: 'Near PG College, Above Hero Agency, 3rd Floor, Sultanpur, Chamba, Himachal Pradesh, 176310',
  phone: '+919816402487',
  enquiryPhone: '9805630098',
  email: 'nitishkaushal17@gmail.com',
  openHours: '24×7 Open Always',
  formAction: 'https://formspree.io/f/mwvzdjnj',
};

export const FACILITIES: Facility[] = [
  {
    id: 'wifi',
    name: 'High-Speed WiFi',
    description: '1 Gbps ultra-fast, symmetric fiber network with multi-point router fallback.',
    iconName: 'Wifi',
  },
  {
    id: 'ac',
    name: 'AC Quiet chambers',
    description: 'Dual-climate multi-split air conditioners maintaining a peaceful, crisp study atmosphere.',
    iconName: 'Wind',
  },
  {
    id: 'cabins',
    name: 'Individual Cabins',
    description: 'Bespoke wooden carrels with customizable LED lamps, soft-felt padding, and personal power hubs.',
    iconName: 'BookOpen',
  },
  {
    id: 'silent',
    name: 'Strict Silent Zone',
    description: 'Zero-tolerance acoustics monitoring ensuring absolute freedom from digital or verbal noises.',
    iconName: 'VolumeX',
  },
  {
    id: 'seating',
    name: 'Ergonomic Support',
    description: 'Professional high-grade mesh pivot chairs with dynamic lumbar mesh, neck rest, and 3D arm adjustments.',
    iconName: 'Sparkles',
  },
  {
    id: 'backup',
    name: '24×7 Power Backup',
    description: 'Instant-relay dual diesel generators with sine-wave central UPS to prevent even millisecond drops.',
    iconName: 'Zap',
  },
  {
    id: 'lounge',
    name: 'Himalayan View Terrace',
    description: 'A luxurious open-air balcony lounge overlooking massive mountain vistas to de-stress.',
    iconName: 'Mountain',
  },
  {
    id: 'exams',
    name: 'Exam-Preparation Friendly',
    description: 'Specifically crafted layouts encouraging hyper-focus for rigorous UPSC, NEET, GATE, or HPPSC schedules.',
    iconName: 'Award',
  },
  {
    id: 'canteen',
    name: 'BookWorm Smart Café',
    description: 'Internal pantry serving hot tea, custom coffee, and energy bites directly to your study desk.',
    iconName: 'Coffee',
  },
];

export const PLANS: Plan[] = [
  {
    id: 'daily',
    name: 'Daily Pass',
    price: '₹100',
    period: 'day',
    description: 'Ideal for quick intensive revision sprints or travelers and remote workers visiting Chamba.',
    features: [
      '24×7 Space Access for 1 Day',
      'High-Speed 1 Gbps WiFi',
      'Premium Cabin Assignment',
      'Power Hub & LED Desk Light',
      'Complimentary Pure Water Hydration',
      'Access to Mountain Lounge',
    ],
  },
  {
    id: 'weekly',
    name: 'Weekly Pass',
    price: '₹600',
    period: 'week',
    description: 'Perfect for short-term project completions, intensive test series preparation, or trial periods.',
    features: [
      '7 Days Uninterrupted Access',
      'High-Speed 1 Gbps WiFi',
      'Dedicated Ergonomic Seating',
      'Personal Storage Locker Add-on',
      'Power Hub with Surge Protection',
      'Full Access to Terrace Lounge',
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly Pass',
    price: '₹2,000',
    period: 'month',
    description: 'Our most popular, high-value program chosen by successful civil services and engineering aspirants.',
    features: [
      '30 Days Unlimited 24×7 Access',
      'Premium Fully Partitioned Cabin',
      'Zero-Delay Power & Dedicated Desk Desk LED',
      'Complementary Lockers & Cabin Storage',
      'Priority Support Desk',
      'Full Unlimited Terrace Study Access',
    ],
    popular: true,
  },
  {
    id: 'custom',
    name: 'Custom Plan',
    price: 'Custom Pricing',
    period: 'flexible',
    description: 'Tailored desk leases, nocturnal study blocks, or corporate/group study desks configurations.',
    features: [
      'Negotiable Term Pricing',
      'Customized Work/Study Slot Hours',
      'Multi-desk reservations for partners',
      'Dedicated Bookshelf Section Allocation',
      'Special Long-Term Price Safeguards',
      'Direct Business Consultation Access',
    ],
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'gallery1',
    title: 'Executive Study Carrels',
    description: 'Individual numbered cabins showing ergonomic task chairs, integrated partitions, and cozy focus-inducing layout.',
    imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80',
    category: 'workspace',
  },
  {
    id: 'gallery2',
    title: 'The Central Book Shelf Corner',
    description: 'A tall wooden bookcase packed with reference materials, surrounded by clean polished tiles and plants.',
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
    category: 'workspace',
  },
  {
    id: 'gallery3',
    title: 'Himalayan Mountain Terrace',
    description: 'Outdoor open lounge terrace featuring majestic view of lush valleys and mountains of Chamba, Himachal Pradesh.',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    category: 'terrace',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Arjun Sen',
    role: 'Prepared for UPSC Indian Civil Services',
    content: 'BookWorm provided a completely distraction-free temple. The individual cabins, the 24×7 power back-up, and most importantly, the cool quiet breeze from the terrace saved my preparation year. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 't2',
    name: 'Kritika Sharma',
    role: 'Cracked HPPSC Administrative Exams',
    content: 'Studying for HPPSC requires immense discipline. BookWorm Library’s silent zone and comfortable chairs allowed me to study 10-12 hours straight without back pain. The Himalayan views from the lounge was the best break!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
  },
  {
    id: 't3',
    name: 'Rohan Kaushal',
    role: 'NEET Medical Aspirant',
    content: 'Absolutely beautiful. Being able to access high-speed WiFi at 2 AM was critical for my video lectures. The price is extremely reasonable given the luxury and standard they maintain in Sultanpur.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
  },
];
