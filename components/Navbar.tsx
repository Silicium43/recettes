'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Utensils, ShoppingBag, ChefHat } from 'lucide-react';
import { useShoppingStore, useStore } from '@/store/useShoppingStore';

export function Navbar() {
  const pathname = usePathname();
  const meals = useStore(useShoppingStore, (state) => state.meals);
  const recipeCount = meals ? meals.length : 0;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-nonna-beige shadow-[0_-10px_30px_rgba(166,44,43,0.08)] tablecloth-border safe-p-bottom px-4 pt-3 pb-2 md:pb-6 rounded-t-[35px] border-t border-nonna-muted/10">
      <div className="mx-auto flex max-w-sm items-center justify-between relative px-6">
        
        <Link
          href="/"
          className={`group flex flex-col items-center gap-1 transition-all duration-300 ${
            pathname === '/' ? 'text-nonna-chianti scale-110' : 'text-nonna-muted hover:text-nonna-chianti/70'
          }`}
        >
          <div className="relative p-2 rounded-full">
            <Utensils className="h-6 w-6" strokeWidth={pathname === '/' ? 2.5 : 2} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Accueil</span>
        </Link>
        
        {/* Le macaron central style sceau/logo */}
        <div className="flex h-16 w-16 -translate-y-8 items-center justify-center rounded-full bg-nonna-chianti text-white shadow-warm border-[5px] border-nonna-dough pointer-events-none">
           <ChefHat className="h-7 w-7 opacity-90" />
        </div>

        <Link
          href="/courses"
          className={`group flex flex-col items-center gap-1 transition-all duration-300 relative ${
            pathname.startsWith('/courses') ? 'text-nonna-chianti scale-110' : 'text-nonna-muted hover:text-nonna-chianti/70'
          }`}
        >
          <div className="relative p-2 rounded-full">
            <ShoppingBag className="h-6 w-6" strokeWidth={pathname.startsWith('/courses') ? 2.5 : 2} />
            {recipeCount > 0 && (
              <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-nonna-olive text-[10px] font-bold text-white shadow-sm ring-2 ring-nonna-beige transform translate-x-1 -translate-y-1">
                {recipeCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider">Courses</span>
        </Link>

      </div>
    </nav>
  );
}
