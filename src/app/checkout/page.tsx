'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { doc, runTransaction, getFirestore } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

const formSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  email: z.string().email('Dirección de correo electrónico inválida.'),
  address: z.string().min(5, 'La dirección es demasiado corta.'),
  city: z.string().min(2, 'La ciudad es demasiado corta.'),
  zip: z.string().regex(/^\d{5}$/, 'Código postal inválido.'),
  card: z.string().regex(/^\d{16}$/, 'Número de tarjeta inválido.'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Fecha de caducidad inválida (MM/AA).'),
  cvc: z.string().regex(/^\d{3,4}$/, 'CVC inválido.'),
});

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const firestore = useFirestore();

  useEffect(() => {
    if (cartItems.length === 0) {
      router.replace('/cart');
    }
  }, [cartItems, router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      address: '',
      city: '',
      zip: '',
      card: '',
      expiry: '',
      cvc: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log('Formulario Enviado:', values);
    
    try {
      await runTransaction(firestore, async (transaction) => {
        for (const item of cartItems) {
          const productRef = doc(firestore, 'products', item.id);
          const productDoc = await transaction.get(productRef);

          if (!productDoc.exists()) {
            throw new Error(`Producto ${item.name} no encontrado.`);
          }

          const newStock = productDoc.data().stock - item.quantity;
          if (newStock < 0) {
            throw new Error(`Stock insuficiente para ${item.name}.`);
          }

          const updateData: { stock: number, status?: 'paused' } = { stock: newStock };
          if (newStock === 0) {
            updateData.status = 'paused';
          }
          
          transaction.update(productRef, updateData);
        }
      });

      console.log('Stock actualizado correctamente.');
      clearCart();
      router.push('/order-confirmation');

    } catch (e) {
      console.error("Error en la transacción de la orden: ", e);
      alert("Hubo un error al procesar tu pedido. Por favor, inténtalo de nuevo.");
      // Aquí podrías mostrar un toast de error
    }
  }
  
  if (cartItems.length === 0) {
    return null; // o un spinner de carga
  }

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-4xl">
      <h1 className="text-4xl font-headline font-bold text-accent mb-8 text-center">Finalizar Compra</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <Card>
          <CardHeader>
            <CardTitle>Envío y Pago</CardTitle>
            <CardDescription>Introduce tus datos para completar la compra.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Nombre Completo</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem><FormLabel>Dirección</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="city" render={({ field }) => (
                    <FormItem><FormLabel>Ciudad</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="zip" render={({ field }) => (
                    <FormItem><FormLabel>Código Postal</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="card" render={({ field }) => (
                  <FormItem><FormLabel>Número de Tarjeta</FormLabel><FormControl><Input placeholder="•••• •••• •••• ••••" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                 <div className="grid grid-cols-2 gap-4">
                  <FormField control={form.control} name="expiry" render={({ field }) => (
                    <FormItem><FormLabel>Caducidad</FormLabel><FormControl><Input placeholder="MM/AA" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="cvc" render={({ field }) => (
                    <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="•••" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? 'Procesando...' : `Pagar $${cartTotal.toFixed(2)}`}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div>
          <h2 className="text-2xl font-headline mb-4">Resumen del Pedido</h2>
            <Card>
                <CardContent className="p-6 space-y-4">
                    {cartItems.map(item => (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                            <span className="font-semibold">{item.name} <span className="text-muted-foreground">x {item.quantity}</span></span>
                            <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    <div className="border-t border-border my-4"></div>
                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
