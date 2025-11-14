'use client';

import { useEffect, useState, useMemo } from 'react';
import { useCart } from '@/hooks/use-cart';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { getProductRecommendations, type ProductRecommendationOutput } from '@/ai/flows/product-recommendation';
import { findProduct } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductCard } from './product-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';

export function AiRecommendations({ currentProductId }: { currentProductId?: string }) {
  const { cartItems } = useCart();
  const { viewingHistory } = useViewingHistory();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const firestore = useFirestore();
  const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(productsQuery);

  const memoizedCartItems = useMemo(() => cartItems.map(item => ({ productId: item.id, quantity: item.quantity })), [cartItems]);
  const memoizedViewingHistory = useMemo(() => viewingHistory.map(id => ({ productId: id })), [viewingHistory]);

  useEffect(() => {
    if (isLoadingProducts || !products) return;

    async function fetchRecs() {
      setLoading(true);
      try {
        if (memoizedCartItems.length === 0 && memoizedViewingHistory.length === 0) {
            const availableProducts = products.filter(p => p.id !== currentProductId && p.status === 'active');
            const randomRecs = [...availableProducts].sort(() => 0.5 - Math.random()).slice(0, 4);
            setRecommendations(randomRecs);
            return;
        }

        const recsOutput: ProductRecommendationOutput = await getProductRecommendations({
          cartItems: memoizedCartItems,
          viewingHistory: memoizedViewingHistory,
        });
        
        const recommendedProducts = recsOutput
          .map(rec => products.find(p => p.id === rec.productId))
          .filter((p): p is Product => p !== undefined && p.id !== currentProductId && p.status === 'active')
          .slice(0, 4); // Limit to 4 recommendations

        setRecommendations(recommendedProducts);
      } catch (error) {
        console.error("Failed to get AI recommendations:", error);
        setRecommendations([]);
      } finally {
        setLoading(false);
      }
    }

    fetchRecs();
  }, [memoizedCartItems, memoizedViewingHistory, products, isLoadingProducts, currentProductId]);

  if (loading || isLoadingProducts) {
    return (
      <div className="mt-16">
        <h2 className="text-3xl font-headline text-accent mb-8 text-center">También te podría gustar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-headline text-accent mb-8 text-center">También te podría gustar</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recommendations.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
