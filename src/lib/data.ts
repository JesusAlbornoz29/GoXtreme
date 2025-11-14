import type { Product, Store } from './types';

export const products: Product[] = [
  {
    id: 'deck-001',
    name: 'Nebula Pro Deck',
    description: '8.25" deck with a cosmic graphic. Built for performance and style.',
    price: 65.0,
    imageId: 'deck-nebula',
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'deck-002',
    name: 'Street Ripper Deck',
    description: 'A durable 8.0" deck perfect for street skating and technical tricks.',
    price: 59.99,
    imageId: 'deck-street',
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'deck-003',
    name: 'Bamboo Cruiser Deck',
    description: 'A flexible and eco-friendly longboard deck for smooth cruising.',
    price: 75.0,
    imageId: 'deck-cruiser',
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'wheels-001',
    name: 'Vortex Swirl Wheels',
    description: '54mm 99a wheels with a unique swirl effect. Ideal for park and street.',
    price: 35.0,
    imageId: 'wheels-vortex',
    category: 'Skateboards',
    subCategory: 'Ruedas'
  },
  {
    id: 'wheels-002',
    name: 'Gummy Cruiser Wheels',
    description: 'Soft 60mm 78a wheels for a buttery smooth ride on any surface.',
    price: 40.0,
    imageId: 'wheels-cruiser',
    category: 'Skateboards',
    subCategory: 'Ruedas'
  },
  {
    id: 'trucks-001',
    name: 'Titanium Light Trucks',
    description: 'Ultra-lightweight and strong trucks for maximum pop and control.',
    price: 80.0,
    imageId: 'trucks-titanium',
    category: 'Skateboards',
    subCategory: 'Trucks'
  },
  {
    id: 'trucks-002',
    name: 'Standard Issue Trucks',
    description: 'Reliable and sturdy trucks that are perfect for any setup.',
    price: 50.0,
    imageId: 'trucks-standard',
    category: 'Skateboards',
    subCategory: 'Trucks'
  },
  {
    id: 'bearings-001',
    name: 'Speed Demon Bearings',
    description: 'High-precision ABEC-9 bearings for unmatched speed and durability.',
    price: 25.0,
    imageId: 'bearings-speed',
    category: 'Accesorios',
    subCategory: 'Rulemanes'
  },
  {
    id: 'griptape-001',
    name: 'Crystal Clear Griptape',
    description: 'Transparent griptape to show off your deck\'s top graphic.',
    price: 15.0,
    imageId: 'griptape-clear',
    category: 'Accesorios',
    subCategory: 'Lija'
  },
  {
    id: 'hardware-001',
    name: 'Pro Hardware Kit',
    description: '1" Allen key hardware set in black. Includes 8 bolts and nuts.',
    price: 5.0,
    imageId: 'hardware-kit',
    category: 'Accesorios',
    subCategory: 'Tornillos'
  },
  {
    id: 'tool-001',
    name: 'All-in-One Skate Tool',
    description: 'The only tool you need to assemble and maintain your board.',
    price: 20.0,
    imageId: 'skate-tool',
    category: 'Accesorios',
    subCategory: 'Herramientas'
  },
  {
    id: 'bushings-001',
    name: 'Responsive Bushings',
    description: 'Medium hardness bushings for a perfect balance of stability and turn.',
    price: 12.0,
    imageId: 'bushings-medium',
    category: 'Skateboards',
    subCategory: 'Bujes'
  },
  {
    id: 'hoodie-001',
    name: 'GoXtreme Classic Hoodie',
    description: 'A comfortable and stylish hoodie with the GoXtreme logo.',
    price: 45.0,
    imageId: 'hoodie-classic',
    category: 'Ropa',
    subCategory: 'Buzos'
  },
  {
    id: 'hat-001',
    name: 'Skate Life Cap',
    description: 'A classic snapback cap to complete your look.',
    price: 22.0,
    imageId: 'hat-skatelife',
    category: 'Ropa',
    subCategory: 'Gorros'
  },
  {
    id: 'pants-001',
    name: 'Cargo Skate Pants',
    description: 'Durable and comfortable cargo pants with extra pockets.',
    price: 55.0,
    imageId: 'pants-cargo',
    category: 'Ropa',
    subCategory: 'Pantalones'
  },
  {
    id: 'shorts-001',
    name: 'Chino Skate Shorts',
    description: 'Comfortable and stylish chino shorts for warmer days.',
    price: 40.0,
    imageId: 'shorts-chino',
    category: 'Ropa',
    subCategory: 'Shorts'
  },
  {
    id: 'socks-001',
    name: 'Crew Skate Socks',
    description: 'Cushioned crew socks for extra comfort and support.',
    price: 12.0,
    imageId: 'socks-crew',
    category: 'Ropa',
    subCategory: 'Medias'
  },
  {
    id: 'shoes-001',
    name: 'Vulcanized Skate Shoes',
    description: 'Classic skate shoes with a vulcanized sole for great board feel.',
    price: 70.0,
    imageId: 'shoes-vulcanized',
    category: 'Calzados',
    subCategory: 'Zapatillas'
  },
  {
    id: 'helmet-001',
    name: 'Pro-Tec Certified Helmet',
    description: 'A certified helmet for maximum protection.',
    price: 50.0,
    imageId: 'helmet-protec',
    category: 'Protecciones',
    subCategory: 'Cascos'
  },
  {
    id: 'pads-elbow-001',
    name: 'Elbow Pads',
    description: 'Durable elbow pads for all levels of skaters.',
    price: 25.0,
    imageId: 'pads-elbow',
    category: 'Protecciones',
    subCategory: 'Coderas'
  },
  {
    id: 'pads-knee-001',
    name: 'Knee Pads',
    description: 'High-impact knee pads for park and vert skating.',
    price: 30.0,
    imageId: 'pads-knee',
    category: 'Protecciones',
    subCategory: 'Rodilleras'
  },
  {
    id: 'pads-kit-001',
    name: 'Complete Pad Set',
    description: 'A full set of knee pads, elbow pads, and wrist guards.',
    price: 60.0,
    imageId: 'pads-kit',
    category: 'Protecciones',
    subCategory: 'Kit Completo'
  },
  {
    id: 'kids-deck-001',
    name: 'Mini Ripper Deck',
    description: 'A smaller 7.5" deck perfect for young skaters.',
    price: 49.99,
    imageId: 'kids-deck',
    category: 'Niños',
    subCategory: 'Skateboards para Niños'
  },
  {
    id: 'kids-helmet-001',
    name: 'Junior Certified Helmet',
    description: 'A certified helmet designed for a secure fit for kids.',
    price: 40.0,
    imageId: 'kids-helmet',
    category: 'Niños',
    subCategory: 'Cascos para Niños'
  }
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
