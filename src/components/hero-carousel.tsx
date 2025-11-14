'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Autoplay from 'embla-carousel-autoplay';

const heroItems = [
  {
    id: 'hero-1',
    imageId: 'hero-image-1',
    title: 'GoXtreme Collection',
    subtitle: 'Hand-picked gear for the ultimate skate experience.',
    buttonText: 'Explore Now',
    buttonLink: '/#products',
  },
  {
    id: 'hero-2',
    imageId: 'hero-image-2',
    title: 'New Arrivals',
    subtitle: 'Fresh decks, wheels, and more just dropped.',
    buttonText: 'Shop New',
    buttonLink: '/search?q=Decks',
  },
  {
    id: 'hero-3',
    imageId: 'hero-image-3',
    title: 'Outlet Sale',
    subtitle: 'Up to 50% off on selected items. Get them while they last!',
    buttonText: 'View Deals',
    buttonLink: '/search?q=ruedas',
  },
];

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false })
  );

  return (
    <Carousel
      opts={{ loop: true }}
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.play}
    >
      <CarouselContent>
        {heroItems.map((item) => {
          const heroImage = PlaceHolderImages.find((p) => p.id === item.imageId);
          return (
            <CarouselItem key={item.id}>
              <div className="relative h-[60vh] w-full overflow-hidden rounded-lg">
                <Image
                  src={
                    heroImage?.imageUrl ??
                    `https://picsum.photos/seed/${item.id}/1200/600`
                  }
                  alt={item.title}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage?.imageHint}
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 md:p-12">
                  <h1 className="text-4xl font-headline font-bold text-white sm:text-5xl md:text-6xl tracking-tight">
                    {item.title}
                  </h1>
                  <p className="mt-4 max-w-2xl text-lg text-slate-200">
                    {item.subtitle}
                  </p>
                  <Button asChild size="lg" className="mt-6">
                    <Link href={item.buttonLink}>{item.buttonText}</Link>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
    </Carousel>
  );
}
