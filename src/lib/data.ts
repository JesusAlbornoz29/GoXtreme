import type { Product, Store } from './types';

export const products: Product[] = [
  {
    id: 'deck-001',
    name: 'Nebula Pro Deck',
    description: '8.25" deck with a cosmic graphic. Built for performance and style.',
    price: 65.0,
    imageUrls: ['https://images.unsplash.com/photo-1761069234574-202d63c52ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxza2F0ZWJvYXJkJTIwc3BhY2V8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'deck-002',
    name: 'Street Ripper Deck',
    description: 'A durable 8.0" deck perfect for street skating and technical tricks.',
    price: 59.99,
    imageUrls: ['https://images.unsplash.com/photo-1727501201006-39e28cfc16fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZWJvYXJkJTIwZ3JhZmZpdGl8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'deck-003',
    name: 'Bamboo Cruiser Deck',
    description: 'A flexible and eco-friendly longboard deck for smooth cruising.',
    price: 75.0,
    imageUrls: ['https://images.unsplash.com/photo-1615225502559-842cbc296205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxsb25nYm9hcmQlMjB3b29kfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks'
  },
  {
    id: 'wheels-001',
    name: 'Vortex Swirl Wheels',
    description: '54mm 99a wheels with a unique swirl effect. Ideal for park and street.',
    price: 35.0,
    imageUrls: ['https://images.unsplash.com/photo-1761772913892-16e3a7f67ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxza2F0ZWJvYXJkJTIwd2hlZWxzfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Ruedas'
  },
  {
    id: 'wheels-002',
    name: 'Gummy Cruiser Wheels',
    description: 'Soft 60mm 78a wheels for a buttery smooth ride on any surface.',
    price: 40.0,
    imageUrls: ['https://images.unsplash.com/photo-1588192821314-9564419477c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxsb25nYm9hcmQlMjB3aGVlbHN8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Ruedas'
  },
  {
    id: 'trucks-001',
    name: 'Titanium Light Trucks',
    description: 'Ultra-lightweight and strong trucks for maximum pop and control.',
    price: 80.0,
    imageUrls: ['https://images.unsplash.com/photo-1579100572316-67a895fb8fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxza2F0ZWJvYXJkJTIwdHJ1Y2t8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Trucks'
  },
  {
    id: 'trucks-002',
    name: 'Standard Issue Trucks',
    description: 'Reliable and sturdy trucks that are perfect for any setup.',
    price: 50.0,
    imageUrls: ['https://images.unsplash.com/photo-1557266454-9be2926ea971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxza2F0ZWJvYXJkJTIwcGFydHN8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Trucks'
  },
  {
    id: 'bearings-001',
    name: 'Speed Demon Bearings',
    description: 'High-precision ABEC-9 bearings for unmatched speed and durability.',
    price: 25.0,
    imageUrls: ['https://images.unsplash.com/photo-1683308743837-e6ba8cdeb60a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiZWFyaW5ncyUyMG1ldGFsfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Rulemanes'
  },
  {
    id: 'griptape-001',
    name: 'Crystal Clear Griptape',
    description: "Transparent griptape to show off your deck's top graphic.",
    price: 15.0,
    imageUrls: ['https://images.unsplash.com/photo-1632757254102-da9db045b98a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxncmlwdGFwZSUyMHNrYXRlYm9hcmR8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Lija'
  },
  {
    id: 'hardware-001',
    name: 'Pro Hardware Kit',
    description: '1" Allen key hardware set in black. Includes 8 bolts and nuts.',
    price: 5.0,
    imageUrls: ['https://images.unsplash.com/photo-1638502230589-a20908215540?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxza2F0ZWJvYXJkJTIwaGFyZHdhcmV8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Tornillos'
  },
  {
    id: 'tool-001',
    name: 'All-in-One Skate Tool',
    description: 'The only tool you need to assemble and maintain your board.',
    price: 20.0,
    imageUrls: ['https://images.unsplash.com/photo-1666602707815-dad6d842f03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZWJvYXJkJTIwdG9vbHxlbnwwfHx8fDE3NjMxNTU1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Herramientas'
  },
  {
    id: 'bushings-001',
    name: 'Responsive Bushings',
    description: 'Medium hardness bushings for a perfect balance of stability and turn.',
    price: 12.0,
    imageUrls: ['https://images.unsplash.com/photo-1598545344458-9051d118856d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxza2F0ZWJvYXJkJTIwYnVzaGluZ3N8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Bujes'
  },
  {
    id: 'hoodie-001',
    name: 'GoXtreme Classic Hoodie',
    description: 'A comfortable and stylish hoodie with the GoXtreme logo.',
    price: 45.0,
    imageUrls: ['https://images.unsplash.com/photo-1589978432146-4eaa79f5ea31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZSUyMGhvb2RpZXxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Buzos'
  },
  {
    id: 'hat-001',
    name: 'Skate Life Cap',
    description: 'A classic snapback cap to complete your look.',
    price: 22.0,
    imageUrls: ['https://images.unsplash.com/photo-1683115765456-6f087826bd26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxza2F0ZSUyMGNhcHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Gorros'
  },
  {
    id: 'pants-001',
    name: 'Cargo Skate Pants',
    description: 'Durable and comfortable cargo pants with extra pockets.',
    price: 55.0,
    imageUrls: ['https://images.unsplash.com/photo-1602517904087-9f801e5a648d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxza2F0ZSUyMHBhbnRzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Pantalones'
  },
  {
    id: 'shorts-001',
    name: 'Chino Skate Shorts',
    description: 'Comfortable and stylish chino shorts for warmer days.',
    price: 40.0,
    imageUrls: ['https://images.unsplash.com/photo-1644785968593-f7a279c51a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxza2F0ZSUyMHNob3J0c3xlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Shorts'
  },
  {
    id: 'socks-001',
    name: 'Crew Skate Socks',
    description: 'Cushioned crew socks for extra comfort and support.',
    price: 12.0,
    imageUrls: ['https://images.unsplash.com/photo-1565058534214-93bee6c0c7b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxza2F0ZSUyMHNvY2tzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Medias'
  },
  {
    id: 'shoes-001',
    name: 'Vulcanized Skate Shoes',
    description: 'Classic skate shoes with a vulcanized sole for great board feel.',
    price: 70.0,
    imageUrls: ['https://images.unsplash.com/photo-1585665843505-87326133a7a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxza2F0ZSUyMHNob2VzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Calzados',
    subCategory: 'Zapatillas'
  },
  {
    id: 'helmet-001',
    name: 'Pro-Tec Certified Helmet',
    description: 'A certified helmet for maximum protection.',
    price: 50.0,
    imageUrls: ['https://images.unsplash.com/photo-1647269600917-6e505fdc6bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZSUyMGhlbG1ldHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Cascos'
  },
  {
    id: 'pads-elbow-001',
    name: 'Elbow Pads',
    description: 'Durable elbow pads for all levels of skaters.',
    price: 25.0,
    imageUrls: ['https://images.unsplash.com/photo-1652354989460-ecccd5644412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxlbGJvdyUyMHBhZHN8ZW58MHx8fHwxNzYzMTU2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Coderas'
  },
  {
    id: 'pads-knee-001',
    name: 'Knee Pads',
    description: 'High-impact knee pads for park and vert skating.',
    price: 30.0,
    imageUrls: ['https://images.unsplash.com/photo-1561541262-9906ede3d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxrbmVlJTIwcGFkc3xlbnwwfHx8fDE3NjMwNTA5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Rodilleras'
  },
  {
    id: 'pads-kit-001',
    name: 'Complete Pad Set',
    description: 'A full set of knee pads, elbow pads, and wrist guards.',
    price: 60.0,
    imageUrls: ['https://images.unsplash.com/photo-1746711781927-ad8f77b43939?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwcm90ZWN0aXZlJTIwZ2VhcnxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Kit Completo'
  },
  {
    id: 'kids-deck-001',
    name: 'Mini Ripper Deck',
    description: 'A smaller 7.5" deck perfect for young skaters.',
    price: 49.99,
    imageUrls: ['https://images.unsplash.com/photo-1675163918119-fd3e38feaea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxraWRzJTIwc2thdGVib2FyZHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Niños',
    subCategory: 'Skateboards para Niños'
  },
  {
    id: 'kids-helmet-001',
    name: 'Junior Certified Helmet',
    description: 'A certified helmet for a secure fit for kids.',
    price: 40.0,
    imageUrls: ['https://images.unsplash.com/photo-1606301267109-4c3fa7d41615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxraWRzJTIwaGVsbWV0fGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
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
