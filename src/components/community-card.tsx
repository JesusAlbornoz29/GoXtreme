'use client';

import Image from 'next/image';
import type { Spot, SkateEvent } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, CalendarDays } from 'lucide-react';
import { motion } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type CommunityCardProps = {
  item: Spot | SkateEvent;
};

function isEvent(item: Spot | SkateEvent): item is SkateEvent {
  return 'date' in item;
}

export function CommunityCard({ item }: CommunityCardProps) {
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  const eventDate = isEvent(item) ? new Date(item.date) : null;
  const formattedDate = eventDate ? new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(eventDate) : null;

  const image = PlaceHolderImages.find(p => p.id === item.imageId);
  const imageUrl = image?.imageUrl ?? `https://picsum.photos/seed/${item.id}/800/600`;
  const imageHint = image?.imageHint ?? 'skateboarding';

  return (
    <motion.div variants={cardVariants}>
      <Card className="h-full flex flex-col overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/50">
        <CardHeader className="p-0 relative">
          <div className="block overflow-hidden aspect-[16/9]">
            <Image
              src={imageUrl}
              alt={item.name}
              fill
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              data-ai-hint={imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col">
          <CardTitle className="font-headline text-2xl mb-2 group-hover:text-accent transition-colors">
            {item.name}
          </CardTitle>
          <CardDescription className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">
            {item.description}
          </CardDescription>
          
          <div className="space-y-3 mt-auto text-sm">
            {isEvent(item) && formattedDate && (
                <div className="flex items-center gap-3 text-muted-foreground">
                    <CalendarDays className="h-4 w-4 flex-shrink-0 text-accent" />
                    <span>{formattedDate}</span>
                </div>
            )}
            <div className="flex items-start gap-3 text-muted-foreground">
              <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-accent" />
              <span>{item.address}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
