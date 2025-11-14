'use client';

import { useCollection, useMemoFirebase } from '@/firebase';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { useMemo } from 'react';
import type { Product, Spot, SkateEvent } from '@/lib/types';
import { ProductCarousel } from '@/components/product-carousel';
import { HeroCarousel } from '@/components/hero-carousel';
import { HotOfferCarousel } from '@/components/hot-offer-carousel';
import { Zap, MapPin, CalendarDays } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CommunityCard } from '@/components/community-card';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { viewingHistory } = useViewingHistory();
  const firestore = useFirestore();

  const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(productsQuery);

  const spotsQuery = useMemoFirebase(() => collection(firestore, 'spots'), [firestore]);
  const { data: spots, isLoading: isLoadingSpots } = useCollection<Spot>(spotsQuery);

  const eventsQuery = useMemoFirebase(() => collection(firestore, 'skateEvents'), [firestore]);
  const { data: skateEvents, isLoading: isLoadingEvents } = useCollection<SkateEvent>(eventsQuery);

  const activeProducts = useMemo(() => products?.filter(p => p.status === 'active' && p.stock > 0) || [], [products]);

  const hotOffers = useMemo(() => {
    const now = new Date();
    return activeProducts.filter(p => {
      const offerUntil = p.hotOfferUntil ? (p.hotOfferUntil as any).toDate ? (p.hotOfferUntil as any).toDate() : new Date(p.hotOfferUntil as string) : null;
      return (offerUntil && offerUntil > now && p.salePrice) || (p.stock > 0 && p.stock <= 5);
    });
  }, [activeProducts]);


  const mostViewedProducts = useMemo(() => {
    if (!activeProducts.length) return [];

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
  
  const ProductSkeletons = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[400px] w-full rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <HeroCarousel />

      <section id="products" className="space-y-16 mt-16">
        {isLoadingProducts ? <ProductSkeletons /> : hotOffers.length > 0 && (
          <div>
            <h2 className="text-3xl font-headline font-bold text-yellow-400 mb-6 flex items-center gap-2">
              <Zap className="h-8 w-8" />
              Ofertas Relámpago
            </h2>
            <HotOfferCarousel products={hotOffers} />
          </div>
        )}

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Populares
          </h2>
          {isLoadingProducts ? <ProductSkeletons /> : <ProductCarousel products={mostViewedProducts} />}
        </div>
        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Decks
          </h2>
          {isLoadingProducts ? <ProductSkeletons /> : <ProductCarousel products={decks} />}
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Ruedas
          </h2>
          {isLoadingProducts ? <ProductSkeletons /> : <ProductCarousel products={wheels} />}
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Trucks
          </h2>
          {isLoadingProducts ? <ProductSkeletons /> : <ProductCarousel products={trucks} />}
        </div>
        
        <div>
          <h2 className="text-3xl font-headline font-bold text-accent mb-6">
            Ropa
          </h2>
          {isLoadingProducts ? <ProductSkeletons /> : <ProductCarousel products={clothingAndShoes} />}
        </div>
      </section>

      <section id="community" className="mt-24">
          <h2 className="text-3xl font-headline font-bold text-accent mb-8 text-center">
              Comunidad GoXtreme
          </h2>
          <Tabs defaultValue="spots" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                  <TabsTrigger value="spots">
                      <MapPin className="mr-2 h-4 w-4"/>
                      Spots
                  </TabsTrigger>
                  <TabsTrigger value="events">
                      <CalendarDays className="mr-2 h-4 w-4"/>
                      Eventos
                  </TabsTrigger>
              </TabsList>
              <TabsContent value="spots" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {isLoadingSpots ? [...Array(3)].map((_, i) => <Skeleton key={i} className="h-96 w-full"/>) : spots?.map(spot => (
                          <CommunityCard key={spot.id} item={spot} />
                      ))}
                  </div>
              </TabsContent>
              <TabsContent value="events" className="mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {isLoadingEvents ? [...Array(3)].map((_, i) => <Skeleton key={i} className="h-96 w-full"/>) : skateEvents?.map(event => (
                          <CommunityCard key={event.id} item={event} />
                      ))}
                  </div>
              </TabsContent>
          </Tabs>
      </section>
    </div>
  );
}
