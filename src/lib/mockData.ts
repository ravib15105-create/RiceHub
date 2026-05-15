import { RiceProduct, MarketPrice } from '../types';

export const MOCK_PRICES: MarketPrice[] = [
  { id: '1', category: 'Basmati Rice', price: 4200, change: 2.5, location: 'Hyderabad', timestamp: Date.now() },
  { id: '2', category: 'Sona Masuri', price: 3100, change: -1.2, location: 'Miryalaguda', timestamp: Date.now() },
  { id: '3', category: 'Telangana Sona', price: 3450, change: 1.8, location: 'Nizamabad', timestamp: Date.now() },
  { id: '4', category: 'Samba Masuri', price: 3600, change: 0.5, location: 'Suryapet', timestamp: Date.now() },
  { id: '5', category: 'Boiled Rice', price: 2800, change: -0.8, location: 'Warangal', timestamp: Date.now() },
  { id: '6', category: 'Kolam Rice', price: 3300, change: 1.2, location: 'Karimnagar', timestamp: Date.now() },
];

export const MOCK_PRODUCTS: RiceProduct[] = [
  {
    id: 'p1',
    vendorId: 'v1',
    name: 'Divine Aged Basmati',
    description: 'Long grain, aromatic basmati aged for 24 months. Perfect for special biryanis.',
    category: 'Basmati',
    brand: 'Royal Basmati',
    ageOfRice: '24 Months',
    variants: [
      { weight: '1 KG', price: 120, stock: 500 },
      { weight: '5 KG', price: 550, stock: 200 },
      { weight: '10 KG', price: 1050, stock: 100 }
    ],
    images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800'],
    isPremium: true,
    rating: 4.9,
    reviewCount: 124,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'p2',
    vendorId: 'v2',
    name: 'Organic Sona Masoori',
    description: 'Medium grain white rice from organic farms. Daily staple with unique flavor.',
    category: 'Sonamasoori',
    brand: 'Earth Harvest',
    ageOfRice: '12 Months',
    variants: [
      { weight: '5 KG', price: 350, stock: 1000 },
      { weight: '25 KG', price: 1600, stock: 150 }
    ],
    images: ['https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800'],
    isPremium: false,
    rating: 4.5,
    reviewCount: 89,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'p3',
    vendorId: 'v1',
    name: 'Premium HMT Kolam',
    description: 'Super fine quality Kolam rice. Excellent for daily cooking and easy digestion.',
    category: 'Kolam',
    brand: 'Stone Mill',
    ageOfRice: '18 Months',
    variants: [
      { weight: '10 KG', price: 650, stock: 300 },
      { weight: '25 KG', price: 1550, stock: 80 }
    ],
    images: ['https://images.unsplash.com/photo-1590080875515-8a0a861cf869?auto=format&fit=crop&q=80&w=800'],
    isPremium: true,
    rating: 4.7,
    reviewCount: 210,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'p4',
    vendorId: 'v3',
    name: 'Nutri-Rich Brown Rice',
    description: 'Whole grain brown rice, high in fiber and nutrients. Best for health conscious people.',
    category: 'Brown',
    brand: 'NutriChoice',
    variants: [
      { weight: '1 KG', price: 95, stock: 400 },
      { weight: '5 KG', price: 450, stock: 150 }
    ],
    images: ['https://images.unsplash.com/photo-1590080874088-eec64895b423?auto=format&fit=crop&q=80&w=800'],
    isPremium: false,
    rating: 4.2,
    reviewCount: 56,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: 'p5',
    vendorId: 'v4',
    name: 'Diabetic Friendly Sona',
    description: 'Low GI rice developed for sugar control. Keeps you full and healthy.',
    category: 'Diabetic',
    brand: 'HealthFirst',
    variants: [
      { weight: '5 KG', price: 480, stock: 200 }
    ],
    images: ['https://images.unsplash.com/photo-1590080875515-8a0a861cf869?auto=format&fit=crop&q=80&w=800'],
    isPremium: false,
    rating: 4.6,
    reviewCount: 78,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
];
