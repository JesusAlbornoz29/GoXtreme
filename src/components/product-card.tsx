'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { useCart } from '@/hooks/use-cart';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const placeholder = PlaceHolderImages.find((p) => p.id === product.imageId);

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <motion.div variants={cardVariants}>
      <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/50">
        <CardHeader className="p-0">
          <Link href={`/${product.id}`} className="block overflow-hidden">
            <Image
              src={placeholder?.imageUrl ?? `https://picsum.photos/seed/${product.id}/600/800`}
              alt={product.name}
              width={600}
              height={800}
              className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-500 ease-in-out group-hover:scale-105"
              data-ai-hint={placeholder?.imageHint}
            />
          </Link>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="font-headline text-2xl mb-2">
            <Link href={`/${product.id}`} className="hover:text-accent transition-colors">
              {product.name}
            </Link>
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center">
          <p className="text-xl font-bold text-accent">${product.price.toFixed(2)}</p>
          <Button onClick={() => addToCart(product)} variant="outline">
            Añadir al Carrito
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
