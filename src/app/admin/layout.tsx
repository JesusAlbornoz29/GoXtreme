'use client';

import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Package, ShoppingCart, LayoutDashboard, MapPin, CalendarDays } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const isAdmin = user?.email === 'alfredojesus.albornoz@gmail.com';

  useEffect(() => {
    if (!isUserLoading && !isAdmin) {
      router.replace('/');
    }
  }, [user, isUserLoading, isAdmin, router]);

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

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/orders', label: 'Órdenes', icon: ShoppingCart },
    { href: '/admin/products', label: 'Productos', icon: Package },
    { href: '/admin/spots', label: 'Spots', icon: MapPin },
    { href: '/admin/events', label: 'Eventos', icon: CalendarDays },
  ]

  return (
    <div className="flex min-h-[calc(100vh-4rem)] pt-16">
      <aside className="w-64 flex-shrink-0 border-r border-border bg-card p-4">
        <h2 className="text-xl font-bold mb-4">Admin</h2>
        <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
                const isActive = pathname.startsWith(item.href) && (item.href !== '/admin' || pathname === '/admin');
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                            isActive && "bg-muted text-primary"
                        )}
                        >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                    </Link>
                )
            })}
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
            {children}
        </div>
      </main>
    </div>
  );
}
