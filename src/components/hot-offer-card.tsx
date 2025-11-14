'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { useCart } from '@/hooks/use-cart';
import { motion } from 'framer-motion';
import { Badge } from './ui/badge';
import { useEffect, useState } from 'react';
import { CountdownTimer } from './countdown-timer';
import { Zap } from 'lucide-react';


type HotOfferCardProps = {
  product: Product;
};

export function HotOfferCard({ product }: HotOfferCardProps) {
  const { addToCart } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const primaryImageUrl = product.imageUrls?.[0] ?? `https://picsum.photos/seed/${product.id}/600/800`;
  
  const isTimedSale = product.hotOfferUntil && new Date(product.hotOfferUntil) > new Date() && product.salePrice;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const displayPrice = isTimedSale ? product.salePrice! : product.price;

  return (
    <motion.div variants={cardVariants}>
      <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 border-yellow-500/50 hover:border-yellow-400 hover:shadow-2xl hover:shadow-yellow-400/20">
        <CardHeader className="p-0 relative">
          <Link href={`/${product.id}`} className="block overflow-hidden">
            <Image
              src={primaryImageUrl}
              alt={product.name}
              width={600}
              height={800}
              className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
          </Link>
          <div className="absolute top-2 left-2">
            <Zap className="h-8 w-8 text-yellow-300 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]" fill="currentColor"/>
          </div>
          {isTimedSale && isClient && (
            <div className="absolute bottom-2 right-2">
               <CountdownTimer expiryTimestamp={product.hotOfferUntil!} />
            </div>
          )}
        </CardHeader>
        <CardContent className="p-4 flex-grow bg-yellow-500/5">
          {isLowStock && !isTimedSale && <Badge variant="destructive" className="mb-2">¡ÚLTIMAS UNIDADES!</Badge>}
          {isTimedSale && <Badge className="mb-2 bg-yellow-400 text-black">¡OFERTA RELÁMPAGO!</Badge>}
          
          <CardTitle className="font-headline text-2xl mb-2">
            <Link href={`/${product.id}`} className="hover:text-yellow-400 transition-colors">
              {product.name}
            </Link>
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center bg-yellow-500/5">
          {isTimedSale ? (
              <div className="flex flex-col items-start">
                  <p className="text-sm text-muted-foreground line-through">
                      Antes: ${product.price.toFixed(2)}
                  </p>
                  <p className="text-2xl font-bold text-yellow-400">
                      Ahora: ${displayPrice.toFixed(2)}
                  </p>
              </div>
          ) : (
              <p className="text-xl font-bold text-yellow-400">${displayPrice.toFixed(2)}</p>
          )}
          <Button onClick={() => addToCart(product)} className="bg-yellow-400 text-black hover:bg-yellow-500">
            Añadir
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

    