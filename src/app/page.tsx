'use client';

import { products } from '@/lib/data';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { useMemo } from 'react';
import type { Product } from '@/lib/types';
import { ProductCarousel } from '@/components/product-carousel';
import { HeroCarousel } from '@/components/hero-carousel';

export default function Home() {
  const { viewingHistory } = useViewingHistory();

  const mostViewedProducts = useMemo(() => {
    const productViewCounts = viewingHistory.reduce((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sortedViewedIds = Object.keys(productViewCounts).sort(
      (a, b) => productViewCounts[b] - productViewCounts[a]
    );

    let popularProducts: Product[] = sortedViewedIds
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined);

    if (popularProducts.length < 4) {
      const otherProducts = products.filter(p => !sortedViewedIds.includes(p.id));
      popularProducts = [...popularProducts, ...otherProducts.slice(0, 4 - popularProducts.length)];
    }
    
    return popularProducts.slice(0, 4);

  }, [viewingHistory]);

  const decks = products.filter((p) => p.subCategory === 'Decks');
  const wheels = products.filter((p) => p.subCategory === 'Ruedas');
  const trucks = products.filter((p) => p.subCategory === 'Trucks');
  
  const clothingAndShoes = useMemo(() => {
    return products
      .filter((p) => p.category === 'Ropa' || p.category === 'Calzados')
      .sort(() => 0.5 - Math.random());
  }, []);
  
  const shoes = products.filter((p) => p.category === 'Calzados');

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <HeroCarousel />

      <section id="products" className="space-y-16 mt-16">
        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Populares
          </h2>
          <ProductCarousel products={mostViewedProducts} />
        </div>
        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Decks
          </h2>
          <ProductCarousel products={decks} />
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Ruedas
          </h2>
          <ProductCarousel products={wheels} />
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Trucks
          </h2>
          <ProductCarousel products={trucks} />
        </div>
        
        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Ropa
          </h2>
          <ProductCarousel products={clothingAndShoes} />
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Calzados
          </h2>
          <ProductCarousel products={shoes} />
        </div>
      </section>
    </div>
  );
}
