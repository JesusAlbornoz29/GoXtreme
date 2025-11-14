'use client';

import { useEffect, useState, useMemo } from 'react';
import { useCart } from '@/hooks/use-cart';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { getProductRecommendations, type ProductRecommendationOutput } from '@/ai/flows/product-recommendation';
import { findProduct, products } from '@/lib/data';
import type { Product } from '@/lib/types';
import { ProductCard } from './product-card';
import { Skeleton } from '@/components/ui/skeleton';

export function AiRecommendations() {
  const { cartItems } = useCart();
  const { viewingHistory } = useViewingHistory();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const memoizedCartItems = useMemo(() => cartItems.map(item => ({ productId: item.id, quantity: item.quantity })), [cartItems]);
  const memoizedViewingHistory = useMemo(() => viewingHistory.map(id => ({ productId: id })), [viewingHistory]);

  useEffect(() => {
    async function fetchRecs() {
      setLoading(true);
      try {
        if (memoizedCartItems.length === 0 && memoizedViewingHistory.length === 0) {
            // Pick 4 random products if no history
            const randomRecs = [...products].sort(() => 0.5 - Math.random()).slice(0, 4);
            setRecommendations(randomRecs);
            return;
        }

        const recsOutput: ProductRecommendationOutput = await getProductRecommendations({
          cartItems: memoizedCartItems,
          viewingHistory: memoizedViewingHistory,
        });
        
        const recommendedProducts = recsOutput
          .map(rec => findProduct(rec.productId))
          .filter((p): p is Product => p !== undefined)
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
  }, [memoizedCartItems, memoizedViewingHistory]);

  if (loading) {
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
