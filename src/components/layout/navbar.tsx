'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sparkles, Utensils, LayoutDashboard, User, LogOut, Clock } from 'lucide-react';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { useCartStore } from '@/features/cart/store/cart.store';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuthStore();
  const cartItemCount = useCartStore((s) => s.getItemCount());

  const isDashboard = pathname?.startsWith('/dashboard');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
              <Utensils className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              SmartEats
            </span>
          </Link>

          {/* Nav Links */}
          {!isDashboard && (
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground">
              <Link
                href="/"
                className={`px-3 py-2 rounded-lg transition-colors hover:text-foreground ${
                  pathname === '/' ? 'text-foreground font-semibold bg-muted' : ''
                }`}
              >
                Explore
              </Link>
              <Link
                href="/ai-search"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors hover:text-foreground ${
                  pathname === '/ai-search' ? 'text-foreground font-semibold bg-muted' : ''
                }`}
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span>AI Search</span>
              </Link>
              <Link
                href="/orders"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors hover:text-foreground ${
                  pathname?.startsWith('/orders') ? 'text-foreground font-semibold bg-muted' : ''
                }`}
              >
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>Order Tracking</span>
              </Link>
            </nav>
          )}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          {/* Partner Portal button */}
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hidden sm:inline-flex items-center gap-1.5 border-primary/30 text-primary hover:bg-primary/5"
          >
            <Link href="/dashboard">
              <LayoutDashboard className="h-4 w-4" />
              <span>Partner Portal</span>
            </Link>
          </Button>

          {/* Cart Icon with badge */}
          {!isDashboard && (
            <Button
              variant="outline"
              size="sm"
              asChild
              className="relative border-border shadow-xs hover:border-primary/50"
            >
              <Link href="/cart" className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-primary" />
                <span className="hidden sm:inline font-medium">Cart</span>
                {cartItemCount > 0 && (
                  <span className="bg-primary text-primary-foreground font-bold text-xs rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </Button>
          )}

          {/* User Auth status */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex flex-col text-right">
                <span className="text-xs font-semibold leading-tight">{user?.name || 'User'}</span>
                <span className="text-[10px] text-muted-foreground capitalize">{user?.role || 'Customer'}</span>
              </div>
              <Button variant="ghost" size="icon" onClick={logout} title="Log out">
                <LogOut className="h-4 w-4 text-muted-foreground hover:text-destructive" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild className="bg-gradient-to-r from-primary to-orange-500 text-white font-medium">
                <Link href="/register">Sign up</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
