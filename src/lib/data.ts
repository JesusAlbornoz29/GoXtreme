import { collection, doc, getDoc, getDocs, setDoc, deleteDoc, updateDoc, writeBatch, Timestamp } from 'firebase/firestore';
import { firestore } from '@/firebase/init'; // Assuming you have an initialized firestore instance
import type { Product, Store, Spot, SkateEvent } from './types';

// The local data is now only for seeding purposes
const initialProducts: Product[] = [
  {
    id: 'deck-001',
    name: 'Nebula Pro Deck',
    description: '8.25" deck with a cosmic graphic. Built for performance and style.',
    price: 65.0,
    baseCost: 30.0,
    desiredProfit: 23.11,
    imageUrls: ['https://images.unsplash.com/photo-1761069234574-202d63c52ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxza2F0ZWJvYXJkJTIwc3BhY2V8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks',
    stock: 15,
    status: 'active',
  },
  {
    id: 'deck-002',
    name: 'Street Ripper Deck',
    description: 'A durable 8.0" deck perfect for street skating and technical tricks.',
    price: 59.99,
    baseCost: 28.0,
    desiredProfit: 21.14,
    imageUrls: ['https://images.unsplash.com/photo-1727501201006-39e28cfc16fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZWJvYXJkJTIwZ3JhZmZpdGl8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks',
    stock: 20,
    status: 'active',
  },
  {
    id: 'deck-003',
    name: 'Bamboo Cruiser Deck',
    description: 'A flexible and eco-friendly longboard deck for smooth cruising.',
    price: 75.0,
    baseCost: 35.0,
    desiredProfit: 26.48,
    imageUrls: ['https://images.unsplash.com/photo-1615225502559-842cbc296205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxsb25nYm9hcmQlMjB3b29kfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Decks',
    stock: 10,
    status: 'active',
  },
  {
    id: 'wheels-001',
    name: 'Vortex Swirl Wheels',
    description: '54mm 99a wheels with a unique swirl effect. Ideal for park and street.',
    price: 35.0,
    salePrice: 29.99,
    hotOfferUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    baseCost: 15.0,
    desiredProfit: 13.61,
    imageUrls: ['https://images.unsplash.com/photo-1761772913892-16e3a7f67ed6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxza2F0ZWJvYXJkJTIwd2hlZWxzfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Ruedas',
    stock: 30,
    status: 'active',
  },
  {
    id: 'wheels-002',
    name: 'Gummy Cruiser Wheels',
    description: 'Soft 60mm 78a wheels for a buttery smooth ride on any surface.',
    price: 40.0,
    baseCost: 18.0,
    desiredProfit: 14.75,
    imageUrls: ['https://images.unsplash.com/photo-1588192821314-9564419477c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxsb25nYm9hcmQlMjB3aGVlbHN8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Ruedas',
    stock: 25,
    status: 'active',
  },
  {
    id: 'trucks-001',
    name: 'Titanium Light Trucks',
    description: 'Ultra-lightweight and strong trucks for maximum pop and control.',
    price: 80.0,
    baseCost: 40.0,
    desiredProfit: 25.57,
    imageUrls: ['https://images.unsplash.com/photo-1579100572316-67a895fb8fec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxza2F0ZWJvYXJkJTIwdHJ1Y2t8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Trucks',
    stock: 12,
    status: 'active',
  },
  {
    id: 'trucks-002',
    name: 'Standard Issue Trucks',
    description: 'Reliable and sturdy trucks that are perfect for any setup.',
    price: 50.0,
    baseCost: 25.0,
    desiredProfit: 15.9,
    imageUrls: ['https://images.unsplash.com/photo-1557266454-9be2926ea971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxza2F0ZWJvYXJkJTIwcGFydHN8ZW58MHx8fHwxNzYzMTU1MTYwfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Trucks',
    stock: 0,
    status: 'paused',
  },
  {
    id: 'bearings-001',
    name: 'Speed Demon Bearings',
    description: 'High-precision ABEC-9 bearings for unmatched speed and durability.',
    price: 25.0,
    baseCost: 10.0,
    desiredProfit: 10.49,
    imageUrls: ['https://images.unsplash.com/photo-1683308743837-e6ba8cdeb60a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiZWFyaW5ncyUyMG1ldGFsfGVufDB8fHx8MTc2MzE1NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Rulemanes',
    stock: 50,
    status: 'active',
  },
  {
    id: 'griptape-001',
    name: 'Crystal Clear Griptape',
    description: "Transparent griptape to show off your deck's top graphic.",
    price: 15.0,
    baseCost: 5.0,
    desiredProfit: 7.3,
    imageUrls: ['https://images.unsplash.com/photo-1632757254102-da9db045b98a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxncmlwdGFwZSUyMHNrYXRlYm9hcmR8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Lija',
    stock: 40,
    status: 'active',
  },
  {
    id: 'hardware-001',
    name: 'Pro Hardware Kit',
    description: '1" Allen key hardware set in black. Includes 8 bolts and nuts.',
    price: 5.0,
    baseCost: 1.0,
    desiredProfit: 3.1,
    imageUrls: ['https://images.unsplash.com/photo-1638502230589-a20908215540?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxza2F0ZWJvYXJkJTIwaGFyZHdhcmV8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Tornillos',
    stock: 100,
    status: 'active',
  },
  {
    id: 'tool-001',
    name: 'All-in-One Skate Tool',
    description: 'The only tool you need to assemble and maintain your board.',
    price: 20.0,
    baseCost: 8.0,
    desiredProfit: 8.36,
    imageUrls: ['https://images.unsplash.com/photo-1666602707815-dad6d842f03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZWJvYXJkJTIwdG9vbHxlbnwwfHx8fDE3NjMxNTU1MTN8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Accesorios',
    subCategory: 'Herramientas',
    stock: 30,
    status: 'active',
  },
  {
    id: 'bushings-001',
    name: 'Responsive Bushings',
    description: 'Medium hardness bushings for a perfect balance of stability and turn.',
    price: 12.0,
    baseCost: 4.0,
    desiredProfit: 5.84,
    imageUrls: ['https://images.unsplash.com/photo-1598545344458-9051d118856d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxza2F0ZWJvYXJkJTIwYnVzaGluZ3N8ZW58MHx8fHwxNzYzMTU1NTEzfDA&ixlib-rb-4.1.0&q=80&w=1080'],
    category: 'Skateboards',
    subCategory: 'Bujes',
    stock: 50,
    status: 'active',
  },
  {
    id: 'hoodie-001',
    name: 'GoXtreme Classic Hoodie',
    description: 'A comfortable and stylish hoodie with the GoXtreme logo.',
    price: 45.0,
    baseCost: 20.0,
    desiredProfit: 16.89,
    imageUrls: ['https://images.unsplash.com/photo-1589978432146-4eaa79f5ea31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZSUyMGhvb2RpZXxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Buzos',
    stock: 25,
    status: 'active',
  },
  {
    id: 'hat-001',
    name: 'Skate Life Cap',
    description: 'A classic snapback cap to complete your look.',
    price: 22.0,
    baseCost: 8.0,
    desiredProfit: 10.03,
    imageUrls: ['https://images.unsplash.com/photo-1683115765456-6f087826bd26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxza2F0ZSUyMGNhcHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib-rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Gorros',
    stock: 35,
    status: 'active',
  },
  {
    id: 'pants-001',
    name: 'Cargo Skate Pants',
    description: 'Durable and comfortable cargo pants with extra pockets.',
    price: 55.0,
    baseCost: 25.0,
    desiredProfit: 20.1,
    imageUrls: ['https://images.unsplash.com/photo-1602517904087-9f801e5a648d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxza2F0ZSUyMHBhbnRzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib-rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Pantalones',
    stock: 20,
    status: 'active',
  },
  {
    id: 'shorts-001',
    name: 'Chino Skate Shorts',
    description: 'Comfortable and stylish chino shorts for warmer days.',
    price: 40.0,
    baseCost: 18.0,
    desiredProfit: 14.75,
    imageUrls: ['https://images.unsplash.com/photo-1644785968593-f7a279c51a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxza2F0ZSUyMHNob3J0c3xlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Shorts',
    stock: 15,
    status: 'active',
  },
  {
    id: 'socks-001',
    name: 'Crew Skate Socks',
    description: 'Cushioned crew socks for extra comfort and support.',
    price: 12.0,
    baseCost: 4.0,
    desiredProfit: 5.84,
    imageUrls: ['https://images.unsplash.com/photo-1565058534214-93bee6c0c7b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxza2F0ZSUyMHNvY2tzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Ropa',
    subCategory: 'Medias',
    stock: 60,
    status: 'active',
  },
  {
    id: 'shoes-001',
    name: 'Vulcanized Skate Shoes',
    description: 'Classic skate shoes with a vulcanized sole for great board feel.',
    price: 70.0,
    baseCost: 32.0,
    desiredProfit: 25.41,
    imageUrls: ['https://images.unsplash.com/photo-1585665843505-87326133a7a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxza2F0ZSUyMHNob2VzfGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Calzados',
    subCategory: 'Zapatillas',
    stock: 18,
    status: 'active',
  },
  {
    id: 'helmet-001',
    name: 'Pro-Tec Certified Helmet',
    description: 'A certified helmet for maximum protection.',
    price: 50.0,
    baseCost: 22.0,
    desiredProfit: 18.93,
    imageUrls: ['https://images.unsplash.com/photo-1647269600917-6e505fdc6bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxza2F0ZSUyMGhlbG1ldHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Cascos',
    stock: 22,
    status: 'active',
  },
  {
    id: 'pads-elbow-001',
    name: 'Elbow Pads',
    description: 'Durable elbow pads for all levels of skaters.',
    price: 25.0,
    baseCost: 10.0,
    desiredProfit: 10.49,
    imageUrls: ['https://images.unsplash.com/photo-1652354989460-ecccd5644412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxlbGJvdyUyMHBhZHN8ZW58MHx8fHwxNzYzMTU2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Coderas',
    stock: 15,
    status: 'active',
  },
  {
    id: 'pads-knee-001',
    name: 'Knee Pads',
    description: 'High-impact knee pads for park and vert skating.',
    price: 30.0,
    baseCost: 12.0,
    desiredProfit: 12.62,
    imageUrls: ['https://images.unsplash.com/photo-1561541262-9906ede3d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxrbmVlJTIwcGFkc3xlbnwwfHx8fDE3NjMwNTA5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Rodilleras',
    stock: 17,
    status: 'active',
  },
  {
    id: 'pads-kit-001',
    name: 'Complete Pad Set',
    description: 'A full set of knee pads, elbow pads, and wrist guards.',
    price: 60.0,
    baseCost: 28.0,
    desiredProfit: 21.14,
    imageUrls: ['https://images.unsplash.com/photo-1746711781927-ad8f77b43939?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwcm90ZWN0aXZlJTIwZ2VhcnxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib-rb-4.1.0&q=80&w=1080'],
    category: 'Protecciones',
    subCategory: 'Kit Completo',
    stock: 10,
    status: 'active',
  },
  {
    id: 'kids-deck-001',
    name: 'Mini Ripper Deck',
    description: 'A smaller 7.5" deck perfect for young skaters.',
    price: 49.99,
    baseCost: 24.0,
    desiredProfit: 16.96,
    imageUrls: ['https://images.unsplash.com/photo-1675163918119-fd3e38feaea2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxraWRzJTIwc2thdGVib2FyZHxlbnwwfHx8fDE3NjMxNTYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Niños',
    subCategory: 'Skateboards para Niños',
    stock: 8,
    status: 'active',
  },
  {
    id: 'kids-helmet-001',
    name: 'Junior Certified Helmet',
    description: 'A certified helmet for a secure fit for kids.',
    price: 40.0,
    baseCost: 18.0,
    desiredProfit: 14.75,
    imageUrls: ['https://images.unsplash.com/photo-1606301267109-4c3fa7d41615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxraWRzJTIwaGVsbWV0fGVufDB8fHx8MTc2MzE1NjM1OHww&ixlib=rb-4.1.0&q=80&w=1080'],
    category: 'Niños',
    subCategory: 'Cascos para Niños',
    stock: 12,
    status: 'active',
  }
];

const initialStores: Store[] = [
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

const initialSpots: Spot[] = [
    {
      id: 'spot-001',
      name: 'Venice Beach Skatepark',
      description: 'Legendario parque de patinaje frente a la playa, conocido por su icónico diseño de piscina y su vibrante escena callejera.',
      address: '1800 Ocean Front Walk, Venice, CA 90291',
      imageUrl: 'https://images.unsplash.com/photo-1544283838-03cc7a133333?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 'spot-002',
      name: 'The Berrics',
      description: 'Un skatepark cubierto privado y de renombre mundial propiedad de los patinadores profesionales Steve Berra y Eric Koston.',
      address: '2535 E 12th St, Los Angeles, CA 90021',
      imageUrl: 'https://images.unsplash.com/photo-1599691884523-9457a41aa69b?q=80&w=2070&auto=format=fit=crop'
    },
    {
      id: 'spot-003',
      name: 'Burnside Skatepark',
      description: 'Un famoso parque de patinaje DIY (hazlo tú mismo) bajo el puente Burnside, construido por patinadores para patinadores.',
      address: 'SE 2nd Ave, Portland, OR 97232',
      imageUrl: 'https://images.unsplash.com/photo-1559676953-4809d3751772?q=80&w=2070&auto=format=fit=crop'
    }
  ];

const initialSkateEvents: SkateEvent[] = [
    {
      id: 'event-001',
      name: 'Vans Park Series World Championships',
      description: 'El campeonato mundial oficial de patinaje en parque, con los mejores patinadores del mundo.',
      address: 'Salt Lake City, UT',
      date: '2024-09-07',
      imageUrl: 'https://images.unsplash.com/photo-1636532448557-985a9SA14F1c?q=80&w=2070&auto=format=fit=crop'
    },
    {
      id: 'event-002',
      name: 'Tampa Pro',
      description: 'Una de las competiciones de patinaje callejero más prestigiosas y antiguas del mundo.',
      address: 'Skatepark of Tampa, 4215 E. Columbus Dr, Tampa, FL 33605',
      date: '2025-03-22',
      imageUrl: 'https://images.unsplash.com/photo-1522855110943-448d674b7fad?q=80&w=2070&auto=format=fit=crop'
    },
    {
      id: 'event-003',
      name: 'Go Skateboarding Day',
      description: 'Una celebración mundial anual del patinaje, con eventos locales, quedadas y sesiones en todo el mundo.',
      address: 'En todo el mundo',
      date: '2025-06-21',
      imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format=fit=crop'
    }
  ];

// --- Seeding function ---
export async function seedDatabase() {
  const productsRef = collection(firestore, 'products');
  const productsSnapshot = await getDocs(productsRef);
  if (productsSnapshot.empty) {
    const batch = writeBatch(firestore);
    initialProducts.forEach(product => {
      const docRef = doc(productsRef, product.id);
      batch.set(docRef, product);
    });
    await batch.commit();
    console.log('Database seeded with initial products.');
  }

  const spotsRef = collection(firestore, 'spots');
  const spotsSnapshot = await getDocs(spotsRef);
  if (spotsSnapshot.empty) {
    const batch = writeBatch(firestore);
    initialSpots.forEach(spot => {
        const docRef = doc(spotsRef, spot.id);
        batch.set(docRef, spot);
    });
    await batch.commit();
    console.log('Database seeded with initial spots.');
  }

  const eventsRef = collection(firestore, 'skateEvents');
  const eventsSnapshot = await getDocs(eventsRef);
  if (eventsSnapshot.empty) {
    const batch = writeBatch(firestore);
    initialSkateEvents.forEach(event => {
        const docRef = doc(eventsRef, event.id);
        batch.set(docRef, event);
    });
    await batch.commit();
    console.log('Database seeded with initial skate events.');
  }
}

// --- Product Management ---

export async function getProducts(): Promise<Product[]> {
    const productsCollection = collection(firestore, 'products');
    const productsSnapshot = await getDocs(productsCollection);
    const productList = productsSnapshot.docs.map(doc => {
      const data = doc.data();
      // Firestore Timestamps need to be converted to string for consistency
      if (data.hotOfferUntil instanceof Timestamp) {
        data.hotOfferUntil = data.hotOfferUntil.toDate().toISOString();
      }
      return { id: doc.id, ...data } as Product;
    });
    return productList;
}

export async function findProduct(id?: string): Promise<Product | undefined> {
  if (!id) return undefined;
  const docRef = doc(firestore, 'products', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    const data = docSnap.data();
    if (data.hotOfferUntil instanceof Timestamp) {
      data.hotOfferUntil = data.hotOfferUntil.toDate().toISOString();
    }
    return { id: docSnap.id, ...data } as Product;
  }
  return undefined;
}

export async function updateProduct(id: string, updatedData: Partial<Product>): Promise<Product | null> {
  const docRef = doc(firestore, 'products', id);
  await setDoc(docRef, updatedData, { merge: true });
  const updatedDoc = await getDoc(docRef);
  if (updatedDoc.exists()) {
      return { id: updatedDoc.id, ...updatedDoc.data() } as Product;
  }
  return null;
}

export async function deleteProduct(id: string): Promise<void> {
  const docRef = doc(firestore, 'products', id);
  await deleteDoc(docRef);
}

export async function updateProductStock(items: { id: string, quantity: number }[]): Promise<void> {
    const batch = writeBatch(firestore);
    items.forEach(item => {
        const docRef = doc(firestore, 'products', item.id);
        // This is not perfectly transactional without reading first,
        // for a real app, use a transaction to read and then write.
        // For this demo, we'll fetch and update.
        // This is simplified and should be done in a transaction in a real app
        getDoc(docRef).then(docSnap => {
            if (docSnap.exists()) {
                const currentStock = docSnap.data().stock || 0;
                const newStock = Math.max(0, currentStock - item.quantity);
                const updateData: {stock: number, status?: 'paused'} = { stock: newStock };
                if (newStock === 0) {
                    updateData.status = 'paused';
                }
                batch.update(docRef, updateData);
            }
        })
    });
    // This isn't ideal as the getDocs are async. A cloud function transaction would be better.
    // For now, let's commit what we can. A better approach is needed for production.
    // The logic is moved inside the admin page for simplicity of transactions for now.
}


// --- Spots Management ---
export async function getSpots(): Promise<Spot[]> {
    const spotsCollection = collection(firestore, 'spots');
    const spotsSnapshot = await getDocs(spotsCollection);
    return spotsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Spot));
}

export async function updateSpot(id: string, updatedData: Partial<Spot>): Promise<Spot> {
  const docRef = doc(firestore, 'spots', id);
  await setDoc(docRef, updatedData, { merge: true });
  return { id, ...updatedData } as Spot;
}

export async function deleteSpot(id: string): Promise<void> {
  await deleteDoc(doc(firestore, 'spots', id));
}


// --- Events Management ---
export async function getSkateEvents(): Promise<SkateEvent[]> {
    const eventsCollection = collection(firestore, 'skateEvents');
    const eventsSnapshot = await getDocs(eventsCollection);
    return eventsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SkateEvent));
}
export async function updateEvent(id: string, updatedData: Partial<SkateEvent>): Promise<SkateEvent> {
  const docRef = doc(firestore, 'skateEvents', id);
  await setDoc(docRef, updatedData, { merge: true });
  return { id, ...updatedData } as SkateEvent;
}

export async function deleteEvent(id: string): Promise<void> {
  await deleteDoc(doc(firestore, 'skateEvents', id));
}


// --- Store data is still local as it's not managed by admin ---
export const stores: Store[] = initialStores;
