import type { Product, Store, Spot, SkateEvent } from './types';

// --- Datos de Muestra ---

let products: Product[] = [
  {
    id: 'deck-001',
    name: 'Nebula Pro Deck',
    description: '8.25" deck with a cosmic graphic. Built for performance and style.',
    price: 65.0,
    baseCost: 30.0,
    desiredProfit: 23.11,
    imageId: 'deck-nebula',
    imageUrl: [],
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
    imageId: 'deck-street',
    imageUrl: [],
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
    imageId: 'deck-cruiser',
    imageUrl: [],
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
    baseCost: 15.0,
    desiredProfit: 13.61,
    imageId: 'wheels-vortex',
    imageUrl: [],
    category: 'Skateboards',
    subCategory: 'Ruedas',
    stock: 3,
    status: 'active',
    hotOfferUntil: (() => { const d = new Date(); d.setHours(d.getHours() + 24); return d.toISOString(); })(),
  },
  {
    id: 'wheels-002',
    name: 'Gummy Cruiser Wheels',
    description: 'Soft 60mm 78a wheels for a buttery smooth ride on any surface.',
    price: 40.0,
    baseCost: 18.0,
    desiredProfit: 14.75,
    imageId: 'wheels-cruiser',
    imageUrl: [],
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
    imageId: 'trucks-titanium',
    imageUrl: [],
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
    imageId: 'trucks-standard',
    imageUrl: [],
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
    imageId: 'bearings-speed',
    imageUrl: [],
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
    imageId: 'griptape-clear',
    imageUrl: [],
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
    imageId: 'hardware-kit',
    imageUrl: [],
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
    imageId: 'skate-tool',
    imageUrl: [],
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
    imageId: 'bushings-medium',
    imageUrl: [],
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
    imageId: 'hoodie-classic',
    imageUrl: [],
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
    imageId: 'hat-skatelife',
    imageUrl: [],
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
    imageId: 'pants-cargo',
    imageUrl: [],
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
    imageId: 'shorts-chino',
    imageUrl: [],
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
    imageId: 'socks-crew',
    imageUrl: [],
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
    imageId: 'shoes-vulcanized',
    imageUrl: [],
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
    imageId: 'helmet-protec',
    imageUrl: [],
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
    imageId: 'pads-elbow',
    imageUrl: [],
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
    imageId: 'pads-knee',
    imageUrl: [],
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
    imageId: 'pads-kit',
    imageUrl: [],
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
    imageId: 'kids-deck',
    imageUrl: [],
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
    imageId: 'kids-helmet',
    imageUrl: [],
    category: 'Niños',
    subCategory: 'Cascos para Niños',
    stock: 12,
    status: 'active',
  }
];

const stores: Store[] = [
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

let spots: Spot[] = [
    {
      id: 'spot-001',
      name: 'Venice Beach Skatepark',
      description: 'Legendario parque de patinaje frente a la playa, conocido por su icónico diseño de piscina y su vibrante escena callejera.',
      address: '1800 Ocean Front Walk, Venice, CA 90291',
      imageId: 'spot-venice-beach',
    },
    {
      id: 'spot-002',
      name: 'The Berrics',
      description: 'Un skatepark cubierto privado y de renombre mundial propiedad de los patinadores profesionales Steve Berra y Eric Koston.',
      address: '2535 E 12th St, Los Angeles, CA 90021',
      imageId: 'spot-the-berrics',
    },
    {
      id: 'spot-003',
      name: 'Burnside Skatepark',
      description: 'Un famoso parque de patinaje DIY (hazlo tú mismo) bajo el puente Burnside, construido por patinadores para patinadores.',
      address: 'SE 2nd Ave, Portland, OR 97232',
      imageId: 'spot-burnside',
    }
  ];

let skateEvents: SkateEvent[] = [
    {
      id: 'event-001',
      name: 'Vans Park Series World Championships',
      description: 'El campeonato mundial oficial de patinaje en parque, con los mejores patinadores del mundo.',
      address: 'Salt Lake City, UT',
      date: '2024-09-07',
      imageId: 'event-vans-series',
    },
    {
      id: 'event-002',
      name: 'Tampa Pro',
      description: 'Una de las competiciones de patinaje callejero más prestigiosas y antiguas del mundo.',
      address: 'Skatepark of Tampa, 4215 E. Columbus Dr, Tampa, FL 33605',
      date: '2025-03-22',
      imageId: 'event-tampa-pro',
    },
    {
      id: 'event-003',
      name: 'Go Skateboarding Day',
      description: 'Una celebración mundial anual del patinaje, con eventos locales, quedadas y sesiones en todo el mundo.',
      address: 'En todo el mundo',
      date: '2025-06-21',
      imageId: 'event-go-skate-day',
    }
  ];

// --- Funciones de Acceso a Datos (Listas para Backend) ---

export async function getProducts(): Promise<Product[]> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/products')
  return products;
}

export async function findProduct(id?: string): Promise<Product | undefined> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/products/${id}')
  if (!id) return undefined;
  return products.find((p) => p.id === id);
}

export async function getSpots(): Promise<Spot[]> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/spots')
  return spots;
}

export async function getSkateEvents(): Promise<SkateEvent[]> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/skateEvents')
  return skateEvents;
}

// --- Funciones de Mutación de Datos (Listas para Backend) ---

export async function updateProduct(
  id: string,
  updatedData: Partial<Product>
): Promise<Product> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/products/${id}', { method: 'PUT', ... })
  console.log('Simulando actualización de producto:', id, updatedData);
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    // Asegurarse de que hotOfferUntil se maneje correctamente
    const hotOfferUntil =
      typeof updatedData.hotOfferUntil === 'string'
        ? updatedData.hotOfferUntil
        : updatedData.hotOfferUntil instanceof Date
        ? updatedData.hotOfferUntil.toISOString()
        : products[index].hotOfferUntil;

    products[index] = { ...products[index], ...updatedData, id, hotOfferUntil };
  } else {
    const newProduct = { ...updatedData, id } as Product;
    products.push(newProduct);
  }
  return products.find((p) => p.id === id)!;
}

export async function deleteProduct(id: string): Promise<void> {
  // TODO: Reemplazar con llamada a la API: fetch('http://tu-backend/api/products/${id}', { method: 'DELETE' })
  console.log('Simulando eliminación de producto:', id);
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products.splice(index, 1);
  }
}

export async function updateSpot(
  id: string,
  updatedData: Partial<Spot>
): Promise<Spot> {
  // TODO: Reemplazar con llamada a la API
  console.log('Simulando actualización de spot:', id, updatedData);
  const index = spots.findIndex((s) => s.id === id);
  if (index !== -1) {
    spots[index] = { ...spots[index], ...updatedData, id };
  } else {
    spots.push({ ...updatedData, id } as Spot);
  }
  return spots.find((s) => s.id === id)!;
}

export async function deleteSpot(id: string): Promise<void> {
  // TODO: Reemplazar con llamada a la API
  console.log('Simulando eliminación de spot:', id);
  const index = spots.findIndex((s) => s.id === id);
  if (index !== -1) {
    spots.splice(index, 1);
  }
}

export async function updateEvent(
  id: string,
  updatedData: Partial<SkateEvent>
): Promise<SkateEvent> {
  // TODO: Reemplazar con llamada a la API
  console.log('Simulando actualización de evento:', id, updatedData);
  const index = skateEvents.findIndex((e) => e.id === id);
  if (index !== -1) {
    skateEvents[index] = { ...skateEvents[index], ...updatedData, id };
  } else {
    skateEvents.push({ ...updatedData, id } as SkateEvent);
  }
  return skateEvents.find((e) => e.id === id)!;
}

export async function deleteEvent(id: string): Promise<void> {
  // TODO: Reemplazar con llamada a la API
  console.log('Simulando eliminación de evento:', id);
  const index = skateEvents.findIndex((e) => e.id === id);
  if (index !== -1) {
    skateEvents.splice(index, 1);
  }
}

// Exportar los datos de muestra para que puedan ser importados directamente si es necesario
export { products, stores, spots, skateEvents };
