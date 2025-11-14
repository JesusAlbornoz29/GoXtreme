'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const isAdmin = user?.email === 'alfredojesus.albornoz@gmail.com';

  useEffect(() => {
    // Si la autenticación ha terminado y el usuario no es admin, redirigir.
    if (!isUserLoading && !isAdmin) {
      router.replace('/');
    }
  }, [user, isUserLoading, isAdmin, router]);

  // Mientras se verifica el usuario, muestra un esqueleto de carga.
  if (isUserLoading || !isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <Skeleton className="h-10 w-1/4" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  // Si es admin, muestra el contenido de la página de admin.
  return <>{children}</>;
}
