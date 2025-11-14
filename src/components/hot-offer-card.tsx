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

type HotOfferCardProps = {
  product: Product;
};

const FireIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
    </svg>
);


const CountdownTimer = () => {
    const calculateTimeLeft = () => {
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        
        const difference = +tomorrow - +now;
        
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        
        return timeLeft as { hours: number, minutes: number, seconds: number };
    }

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearTimeout(timer);
    });

    const formatTime = (time: number) => time.toString().padStart(2, '0');

    return (
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-black/50 px-2 py-1 rounded-full">
            <span>{formatTime(timeLeft.hours)}:</span>
            <span>{formatTime(timeLeft.minutes)}:</span>
            <span>{formatTime(timeLeft.seconds)}</span>
        </div>
    );
};


export function HotOfferCard({ product }: HotOfferCardProps) {
  const { addToCart } = useCart();

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const primaryImageUrl = product.imageUrls?.[0] ?? `https://picsum.photos/seed/${product.id}/600/800`;

  return (
    <motion.div variants={cardVariants}>
      <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 border-destructive/50 hover:border-destructive hover:shadow-2xl hover:shadow-destructive/20">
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
            <FireIcon className="h-8 w-8 text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] animate-pulse" style={{fill: 'orange'}}/>
          </div>
          <div className="absolute bottom-2 right-2">
             <CountdownTimer />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow bg-destructive/5">
          <Badge variant="destructive" className="mb-2">¡ÚLTIMAS UNIDADES!</Badge>
          <CardTitle className="font-headline text-2xl mb-2">
            <Link href={`/${product.id}`} className="hover:text-destructive transition-colors">
              {product.name}
            </Link>
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center bg-destructive/5">
          <p className="text-xl font-bold text-destructive">${product.price.toFixed(2)}</p>
          <Button onClick={() => addToCart(product)} variant="destructive">
            Añadir al Carrito
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
