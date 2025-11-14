import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/20">
            <CheckCircle className="h-10 w-10 text-accent" />
          </div>
          <CardTitle className="mt-4 text-3xl font-headline">¡Gracias por tu compra!</CardTitle>
          <CardDescription className="mt-2 text-lg text-muted-foreground">Tu pedido ha sido realizado con éxito.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="mb-6">Hemos enviado un correo de confirmación con los detalles de tu pedido. ¡Estarás patinando en poco tiempo!</p>
          <Button asChild size="lg">
            <Link href="/">Seguir Comprando</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
