'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2, ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AiRecommendations } from '@/components/ai-recommendations';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-headline font-bold text-accent mb-8">
        Tu Carrito
      </h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border rounded-lg">
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Tu carrito está vacío</h2>
          <p className="text-muted-foreground mb-6">Parece que todavía no has añadido nada a tu carrito.</p>
          <Button asChild>
            <Link href="/">Empezar a Comprar</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => {
              const image = PlaceHolderImages.find(p => p.id === item.imageId);
              const primaryImageUrl = image?.imageUrl ?? item.imageUrl?.[0] ?? `https://picsum.photos/seed/${item.id}/200/200`;
              
              return (
                <Card key={item.id} className="flex items-center p-4 overflow-hidden">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 overflow-hidden rounded-md mr-6 flex-shrink-0">
                    <Image
                      src={primaryImageUrl}
                      alt={item.name}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <Link href={`/${item.id}`} className="hover:text-accent">
                      <h3 className="font-headline text-xl sm:text-2xl mb-1">{item.name}</h3>
                    </Link>
                    <p className="text-muted-foreground text-sm mb-2">${item.price.toFixed(2)} cada uno</p>
                    <div className="flex items-center">
                      <Input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value, 10))}
                        className="w-20 h-9"
                        aria-label={`Cantidad para ${item.name}`}
                      />
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-bold text-lg mb-2">${(item.price * item.quantity).toFixed(2)}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeFromCart(item.id)}
                      aria-label={`Eliminar ${item.name} del carrito`}
                    >
                      <Trash2 className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartCount} productos)</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Envío</span>
                  <span>Gratis</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-xl">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild size="lg" className="w-full">
                  <Link href="/checkout">Proceder al Pago</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      )}

      <div className="mt-16 md:mt-24">
        <AiRecommendations />
      </div>
    </div>
  );
}
