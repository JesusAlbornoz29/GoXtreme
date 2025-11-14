'use client';

import { products } from '@/lib/data';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { useMemo } from 'react';
import type { Product } from '@/lib/types';
import { ProductCarousel } from '@/components/product-carousel';
import { HeroCarousel } from '@/components/hero-carousel';
import { HotOfferCarousel } from '@/components/hot-offer-carousel';

export default function Home() {
  const { viewingHistory } = useViewingHistory();

  const activeProducts = useMemo(() => products.filter(p => p.status === 'active' && p.stock > 0), []);

  const hotOffers = useMemo(() => {
    const now = new Date();
    return activeProducts.filter(p => 
      (p.hotOfferUntil && new Date(p.hotOfferUntil) > now) || p.stock <= 5
    );
  }, [activeProducts]);


  const mostViewedProducts = useMemo(() => {
    const productViewCounts = viewingHistory.reduce((acc, id) => {
      acc[id] = (acc[id] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sortedViewedIds = Object.keys(productViewCounts).sort(
      (a, b) => productViewCounts[b] - productViewCounts[a]
    );

    let popularProducts: Product[] = sortedViewedIds
      .map((id) => activeProducts.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined);

    if (popularProducts.length < 4) {
      const otherProducts = activeProducts.filter(p => !sortedViewedIds.includes(p.id));
      popularProducts = [...popularProducts, ...otherProducts.slice(0, 4 - popularProducts.length)];
    }
    
    return popularProducts.slice(0, 4);

  }, [viewingHistory, activeProducts]);

  const decks = activeProducts.filter((p) => p.subCategory === 'Decks');
  const wheels = activeProducts.filter((p) => p.subCategory === 'Ruedas');
  const trucks = activeProducts.filter((p) => p.subCategory === 'Trucks');
  
  const clothingAndShoes = useMemo(() => {
    return activeProducts
      .filter((p) => p.category === 'Ropa' || p.category === 'Calzados')
      .sort(() => 0.5 - Math.random());
  }, [activeProducts]);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <HeroCarousel />

      <section id="products" className="space-y-16 mt-16">
        {hotOffers.length > 0 && (
          <div>
            <h2 className="text-3xl font-headline font-bold text-destructive mb-6 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>
              Ofertas Hot
            </h2>
            <HotOfferCarousel products={hotOffers} />
          </div>
        )}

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
      </section>
    </div>
  );
}
