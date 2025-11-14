'use client';

import { products } from '@/lib/data';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { useMemo } from 'react';
import type { Product } from '@/lib/types';
import { ProductCarousel } from '@/components/product-carousel';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
       <div className="relative mb-16 h-[60vh] w-full overflow-hidden rounded-lg">
        <Image
          src={heroImage?.imageUrl ?? `https://picsum.photos/seed/hero/1200/600`}
          alt="Skateboarder at sunset"
          fill
          className="object-cover"
          data-ai-hint={heroImage?.imageHint}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12">
          <h1 className="text-4xl font-headline font-bold text-white sm:text-5xl md:text-6xl tracking-tight">
            GoXtreme Collection
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            Hand-picked gear for the ultimate skate experience.
          </p>
           <Button asChild size="lg" className="mt-6">
            <Link href="/#products">Explore Now</Link>
          </Button>
        </div>
      </div>

      <section id="products" className="space-y-16">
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
      </section>
    </div>
  );
}