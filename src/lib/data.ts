import type { Product, Store } from './types';

export const products: Product[] = [
  {
    id: 'deck-001',
    name: 'Nebula Pro Deck',
    description: '8.25" deck with a cosmic graphic. Built for performance and style.',
    price: 65.0,
    imageId: 'deck-nebula',
    category: 'Decks',
  },
  {
    id: 'deck-002',
    name: 'Street Ripper Deck',
    description: 'A durable 8.0" deck perfect for street skating and technical tricks.',
    price: 59.99,
    imageId: 'deck-street',
    category: 'Decks',
  },
  {
    id: 'deck-003',
    name: 'Bamboo Cruiser Deck',
    description: 'A flexible and eco-friendly longboard deck for smooth cruising.',
    price: 75.0,
    imageId: 'deck-cruiser',
    category: 'Decks',
  },
  {
    id: 'wheels-001',
    name: 'Vortex Swirl Wheels',
    description: '54mm 99a wheels with a unique swirl effect. Ideal for park and street.',
    price: 35.0,
    imageId: 'wheels-vortex',
    category: 'Wheels',
  },
  {
    id: 'wheels-002',
    name: 'Gummy Cruiser Wheels',
    description: 'Soft 60mm 78a wheels for a buttery smooth ride on any surface.',
    price: 40.0,
    imageId: 'wheels-cruiser',
    category: 'Wheels',
  },
  {
    id: 'trucks-001',
    name: 'Titanium Light Trucks',
    description: 'Ultra-lightweight and strong trucks for maximum pop and control.',
    price: 80.0,
    imageId: 'trucks-titanium',
    category: 'Trucks',
  },
  {
    id: 'trucks-002',
    name: 'Standard Issue Trucks',
    description: 'Reliable and sturdy trucks that are perfect for any setup.',
    price: 50.0,
    imageId: 'trucks-standard',
    category: 'Trucks',
  },
  {
    id: 'bearings-001',
    name: 'Speed Demon Bearings',
    description: 'High-precision ABEC-9 bearings for unmatched speed and durability.',
    price: 25.0,
    imageId: 'bearings-speed',
    category: 'Bearings',
  },
];

export const stores: Store[] = [
    {
      id: 'store-001',
      name: 'GoXtreme Downtown',
      address: '123 Skate St',
      city: 'Los Angeles, CA',
      zip: '90001',
      phone: '(213) 555-1234',
      hours: 'Mon-Sat: 10am - 8pm, Sun: 11am - 6pm',
    },
    {
      id: 'store-002',
      name: 'GoXtreme Venice Beach',
      address: '456 Boardwalk Ave',
      city: 'Venice, CA',
      zip: '90291',
      phone: '(310) 555-5678',
      hours: 'Mon-Sun: 9am - 9pm',
    },
    {
      id: 'store-003',
      name: 'GoXtreme Brooklyn',
      address: '789 Grindhouse Rd',
      city: 'Brooklyn, NY',
      zip: '11201',
      phone: '(718) 555-9012',
      hours: 'Mon-Sat: 11am - 7pm, Sun: Closed',
    },
  ];

  export function findProduct(id?: string): Product | undefined {
    return products.find(p => p.id === id);
  }
