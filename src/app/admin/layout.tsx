'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Package, ShoppingCart, LayoutDashboard, MapPin, CalendarDays, Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const isAdmin = user?.email === 'alfredojesus.albornoz@gmail.com';

  useEffect(() => {
    if (!isUserLoading && !isAdmin) {
      router.replace('/');
    }
  }, [user, isUserLoading, isAdmin, router]);

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/orders', label: 'Órdenes', icon: ShoppingCart },
    { href: '/admin/products', label: 'Productos', icon: Package },
    { href: '/admin/spots', label: 'Spots', icon: MapPin },
    { href: '/admin/events', label: 'Eventos', icon: CalendarDays },
  ];

  const NavContent = ({ isSheet = false }: { isSheet?: boolean }) => (
    <nav className="flex flex-col gap-2 p-4">
      <h2 className="text-xl font-bold mb-4">Admin</h2>
      {menuItems.map((item) => {
        const isActive = pathname.startsWith(item.href) && (item.href !== '/admin' || pathname === '/admin');
        const LinkComponent = (
          <Link
            href={item.href}
            className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                isActive && "bg-muted text-primary"
            )}
            onClick={() => isSheet && setIsSheetOpen(false)}
            >
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );

        if (isSheet) {
          return (
            <SheetClose asChild key={item.href}>
              {LinkComponent}
            </SheetClose>
          )
        }
        
        return <div key={item.href}>{LinkComponent}</div>;
      })}
    </nav>
  );

  if (isUserLoading || !isAdmin) {
    return (
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 mt-16">
        <div className="space-y-4">
          <Skeleton className="h-10 w-1/4" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] pt-16">
      <aside className="w-64 flex-shrink-0 border-r border-border bg-card hidden md:block">
        <NavContent />
      </aside>
      <main className="flex-1 overflow-x-hidden">
        <div className="p-4 sm:p-6 lg:p-8">
            <header className="md:hidden flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">Admin</h1>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-6 w-6" />
                            <span className="sr-only">Abrir menú de navegación</span>
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="p-0 w-64">
                       <NavContent isSheet={true} />
                    </SheetContent>
                </Sheet>
            </header>
            {children}
        </div>
      </main>
    </div>
  );
}
