'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X, ChevronDown, User as UserIcon, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { usePathname } from 'next/navigation';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useUser, useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { collection } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const SkateboardingIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m12 16.5-5-3-1-1" />
    <path d="m12 16.5 5-3 1-1" />
    <path d="M3 10.4a2 2 0 0 1 2-1.93" />
    <path d="M19 8.47a2 2 0 0 1 2 1.93" />
    <path d="m5 8.57 14-3.1" />
    <path d="M6 13.5v-2.2" />
    <path d="m18 11.3-3.8-2.6" />
    <circle cx="7.5" cy="18.5" r="2.5" />
    <circle cx="16.5" cy="18.5" r="2.5" />
  </svg>
);

const mainCategories = ['Skateboards', 'Ropa', 'Accesorios', 'Niños'];

export function Header() {
  const { cartCount } = useCart();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  
  const firestore = useFirestore();
  const productsQuery = useMemoFirebase(() => collection(firestore, 'products'), [firestore]);
  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(productsQuery);

  const subCategoriesByCategory = useMemo(() => {
    if (!products) return {};
    const allCategories = [...new Set(products.map((p) => p.category))];
    const subCats = allCategories.reduce(
        (acc, category) => {
          acc[category] = [
            ...new Set(
              products
                .filter((p) => p.category === category && p.subCategory)
                .map((p) => p.subCategory)
            ),
          ].sort();
          return acc;
        },
        {} as Record<string, string[]>
      );
    
    // Custom grouping
    subCats['Ropa'] = [...(subCats['Ropa'] || []), ...(subCats['Calzados'] || [])].sort();
    subCats['Accesorios'] = [...(subCats['Accesorios'] || []), ...(subCats['Protecciones'] || [])].sort();

    return subCats;
  }, [products]);


  const isAdmin = user?.email === 'alfredojesus.albornoz@gmail.com';

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error al cerrar sesión: ", error);
    }
  };

  const UserMenu = () => {
    if (isUserLoading) {
        return <Skeleton className="h-8 w-8 rounded-full" />;
    }

    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                <AvatarFallback>{user.displayName?.[0]}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem disabled>
              <div className="flex flex-col">
                <span className="font-medium">{user.displayName}</span>
                <span className="text-xs text-muted-foreground">{user.email}</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {isAdmin && (
              <DropdownMenuItem asChild>
                <Link href="/admin">Admin</Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Cerrar Sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <Button asChild variant="outline">
        <Link href="/login">
            <UserIcon className="mr-2 h-4 w-4" />
            Login
        </Link>
      </Button>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <SkateboardingIcon className="h-8 w-8 text-accent" />
          <span className="text-2xl font-bold font-headline tracking-tighter">
            GoXtreme
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/"
            className={cn(
              'text-sm font-medium transition-colors hover:text-accent',
              pathname === '/' ? 'text-accent' : 'text-muted-foreground'
            )}
          >
            Inicio
          </Link>
          {mainCategories.map((category) => (
            <DropdownMenu key={category}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-sm font-medium text-muted-foreground hover:text-accent data-[state=open]:text-accent px-0"
                  disabled={isLoadingProducts || !subCategoriesByCategory[category] || subCategoriesByCategory[category].length === 0}
                >
                  {category}
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {isLoadingProducts ? (
                    <DropdownMenuItem disabled>Cargando...</DropdownMenuItem>
                ) : (
                  subCategoriesByCategory[category]?.map((subCategory) => (
                    <DropdownMenuItem key={subCategory} asChild>
                      <Link href={`/search?q=${encodeURIComponent(subCategory)}`}>
                        {subCategory}
                      </Link>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          <Link
            href="/store-locator"
            className={cn(
              'text-sm font-medium transition-colors hover:text-accent',
              pathname === '/store-locator'
                ? 'text-accent'
                : 'text-muted-foreground'
            )}
          >
            Tiendas
          </Link>
        </nav>

        <div className="flex items-center gap-4">
           <UserMenu />
          <Link href="/cart" passHref>
            <Button variant="ghost" size="icon" aria-label="Abrir carrito de compras">
              <div className="relative">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                    {cartCount}
                  </span>
                )}
              </div>
            </Button>
          </Link>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <SkateboardingIcon className="h-8 w-8 text-accent" />
                    <span className="text-2xl font-bold font-headline tracking-tighter">
                      GoXtreme
                    </span>
                  </Link>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-6 w-6" />
                      <span className="sr-only">Cerrar menú</span>
                    </Button>
                  </SheetTrigger>
                </div>
                <nav className="flex flex-col gap-4 p-4 mt-4 overflow-y-auto">
                  <Link
                    href="/"
                    className={cn(
                      'text-lg font-medium transition-colors hover:text-accent',
                      pathname === '/' ? 'text-accent' : 'text-foreground'
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Inicio
                  </Link>
                  {mainCategories.map((category) => (
                    <div key={category}>
                      <h3 className="font-bold text-muted-foreground mb-2 mt-4">
                        {category}
                      </h3>
                      {subCategoriesByCategory[category]?.map((subCategory) => (
                        <Link
                          key={subCategory}
                          href={`/search?q=${encodeURIComponent(subCategory)}`}
                          className="block text-lg font-medium transition-colors hover:text-accent text-foreground py-1"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subCategory}
                        </Link>
                      ))}
                    </div>
                  ))}
                  <Link
                    href="/store-locator"
                    className={cn(
                      'text-lg font-medium transition-colors hover:text-accent pt-4 border-t mt-4',
                      pathname === '/store-locator'
                        ? 'text-accent'
                        : 'text-foreground'
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Tiendas
                  </Link>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
