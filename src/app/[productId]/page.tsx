'use client';

import { useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { findProduct } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { AiRecommendations } from '@/components/ai-recommendations';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetailPage() {
  const params = useParams();
  const { productId } = params;
  const { addToCart } = useCart();
  const { addProductToHistory } = useViewingHistory();

  const product = typeof productId === 'string' ? findProduct(productId) : undefined;

  useEffect(() => {
    if (product) {
      addProductToHistory(product.id);
    }
  }, [product, addProductToHistory]);

  if (!product) {
    notFound();
  }

  const placeholder = PlaceHolderImages.find((p) => p.id === product.imageId);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-lg"
        >
          <Image
            src={placeholder?.imageUrl ?? `https://picsum.photos/seed/${product.id}/600/800`}
            alt={product.name}
            width={800}
            height={1067}
            className="w-full h-auto object-cover"
            data-ai-hint={placeholder?.imageHint}
            priority
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <p className="text-sm font-bold uppercase tracking-widest text-accent mb-2">{product.category}</p>
          <h1 className="text-4xl font-headline font-bold text-foreground sm:text-5xl mb-4">
            {product.name}
          </h1>
          <p className="text-4xl font-bold text-accent mb-6">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>
          <Button size="lg" onClick={() => addToCart(product)} className="w-full sm:w-auto">
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </motion.div>
      </div>

      <div className="mt-16 md:mt-24">
        <AiRecommendations />
      </div>
    </div>
  );
}
