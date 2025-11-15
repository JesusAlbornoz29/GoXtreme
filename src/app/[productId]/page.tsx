'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { findProduct } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { useViewingHistory } from '@/hooks/use-viewing-history';
import { AiRecommendations } from '@/components/ai-recommendations';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductDetailPage() {
  const params = useParams();
  const { productId } = params;
  const { addToCart } = useCart();
  const { addProductToHistory } = useViewingHistory();

  const [product, setProduct] = useState<Product | undefined | null>(null);
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    async function fetchProduct() {
        if (typeof productId === 'string') {
            const fetchedProduct = await findProduct(productId);
            setProduct(fetchedProduct);
            if (fetchedProduct) {
              addProductToHistory(fetchedProduct.id);
            }
        }
    }
    fetchProduct();
  }, [productId, addProductToHistory]);

  useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  if (product === null) {
    return (
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <Skeleton className="w-full aspect-[3/4] rounded-lg" />
                <div className="flex flex-col justify-center space-y-4">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-10 w-1/3" />
                    <Skeleton className="h-24 w-full" />
                    <Skeleton className="h-12 w-48" />
                </div>
            </div>
        </div>
    );
  }

  if (product === undefined) {
    notFound();
  }
  
  const images = useMemo(() => {
    const foundImages: {url: string, hint: string}[] = [];
    if(product.imageId) {
      const mainImage = PlaceHolderImages.find(p => p.id === product.imageId);
      if(mainImage) {
        foundImages.push({ url: mainImage.imageUrl, hint: mainImage.imageHint });
      }
    }
    // Fallback for older data structure or if main image not in placeholders
    if (product.imageUrl && product.imageUrl.length > 0) {
      product.imageUrl.forEach(url => {
        if (url && !foundImages.some(fi => fi.url === url)) {
          foundImages.push({ url, hint: "skate product" });
        }
      });
    }
    return foundImages;
  }, [product.imageId, product.imageUrl]);

  const hasImages = images.length > 0;
  const hasVideo = product.videoUrl;

  const getYouTubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    if (match && match[2].length == 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    return null;
  };

  const videoEmbedUrl = hasVideo ? getYouTubeEmbedUrl(product.videoUrl!) : null;

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-lg"
        >
          {hasImages ? (
            <Carousel setApi={setApi} className="w-full">
              <CarouselContent>
                {images.map((img, index) => (
                  <CarouselItem key={index}>
                     <div className="aspect-[3/4] relative">
                        <Image
                            src={img.url}
                            alt={`${product.name} - image ${index + 1}`}
                            fill
                            className="object-cover rounded-lg"
                            priority={index === 0}
                            data-ai-hint={img.hint}
                        />
                     </div>
                  </CarouselItem>
                ))}
                {videoEmbedUrl && (
                  <CarouselItem>
                     <div className="aspect-[3/4] relative">
                        <iframe 
                            src={videoEmbedUrl}
                            title={product.name}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            className="w-full h-full rounded-lg"
                        ></iframe>
                    </div>
                  </CarouselItem>
                )}
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          ) : (
            <div className="w-full aspect-[3/4] bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Sin imagen</p>
            </div>
          )}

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
            Añadir al Carrito
          </Button>
        </motion.div>
      </div>

      <div className="mt-16 md:mt-24">
        <AiRecommendations currentProductId={product.id} />
      </div>
    </div>
  );
}
