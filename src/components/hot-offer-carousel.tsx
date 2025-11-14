'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { HotOfferCard } from './hot-offer-card';
import type { Product } from '@/lib/types';

interface HotOfferCarouselProps {
  products: Product[];
}

export function HotOfferCarousel({ products }: HotOfferCarouselProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: products.length > 3,
      }}
      className="w-full"
    >
      <CarouselContent>
        {products.map((product) => (
          <CarouselItem key={product.id} className="sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <div className="p-1 h-full">
              <HotOfferCard product={product} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="flex -left-4 text-yellow-400 border-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300" />
      <CarouselNext className="flex -right-4 text-yellow-400 border-yellow-400 hover:bg-yellow-400/10 hover:text-yellow-300" />
    </Carousel>
  );
}

    