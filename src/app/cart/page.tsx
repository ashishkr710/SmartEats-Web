'use client';

import Link from 'next/link';
import { ShoppingBag, Trash2, ArrowRight, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { useCartStore } from '@/features/cart/store/cart.store';
import { Button } from '@/components/ui/button';

export default function CartPage() {
  const {
    items,
    restaurantName,
    updateQuantity,
    removeItem,
    clearCart,
    getSubtotal,
    getDeliveryFee,
    getTax,
    getTotal,
  } = useCartStore();

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const tax = getTax();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-lg text-center space-y-6">
        <div className="h-24 w-24 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Your Cart is Empty</h2>
          <p className="text-muted-foreground text-sm">
            Looks like you haven't added any items yet. Explore top places and add your favorite meals!
          </p>
        </div>
        <Button asChild size="lg" className="bg-gradient-to-r from-primary to-orange-500 text-white font-semibold rounded-xl px-8">
          <Link href="/">Browse Restaurants</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl space-y-8">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Your Order Cart</h1>
          {restaurantName && (
            <p className="text-sm text-muted-foreground mt-0.5">
              Ordering from <span className="font-semibold text-foreground">{restaurantName}</span>
            </p>
          )}
        </div>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-destructive hover:bg-destructive/10">
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl border border-border bg-card shadow-xs flex gap-4 items-center justify-between"
            >
              <img
                src={item.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80'}
                alt={item.name}
                className="h-20 w-20 rounded-xl object-cover shrink-0"
              />

              <div className="flex-1 space-y-1">
                <h3 className="font-bold text-base">{item.name}</h3>
                {item.selectedOptions && item.selectedOptions.length > 0 && (
                  <p className="text-xs text-muted-foreground">
                    {item.selectedOptions.map((o) => o.name).join(', ')}
                  </p>
                )}
                <span className="font-extrabold text-sm text-primary block">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-muted rounded-xl p-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="h-7 w-7 rounded-lg bg-background text-foreground font-bold flex items-center justify-center hover:bg-card text-sm"
                  >
                    -
                  </button>
                  <span className="font-bold text-xs px-1">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="h-7 w-7 rounded-lg bg-background text-foreground font-bold flex items-center justify-center hover:bg-card text-sm"
                  >
                    +
                  </button>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.id)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}

          <Button variant="outline" asChild className="rounded-xl">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" /> Continue Shopping
            </Link>
          </Button>
        </div>

        {/* Order Summary */}
        <div className="p-6 rounded-3xl border border-border bg-card shadow-lg space-y-6 sticky top-24">
          <h3 className="text-xl font-bold tracking-tight">Order Summary</h3>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Delivery Fee</span>
              <span className="font-semibold text-foreground">
                {deliveryFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Estimated Tax (8%)</span>
              <span className="font-semibold text-foreground">${tax.toFixed(2)}</span>
            </div>

            {subtotal < 35 && (
              <p className="text-xs text-orange-600 bg-orange-500/10 p-2.5 rounded-xl flex items-center gap-1.5 font-medium">
                <Sparkles className="h-4 w-4 shrink-0" />
                Add ${(35 - subtotal).toFixed(2)} more for FREE Delivery!
              </p>
            )}

            <div className="pt-4 border-t flex justify-between text-base font-extrabold">
              <span>Total</span>
              <span className="text-xl text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            asChild
            size="lg"
            className="w-full bg-gradient-to-r from-primary to-orange-500 text-white font-bold py-3 rounded-xl shadow-md"
          >
            <Link href="/checkout" className="flex items-center justify-center gap-2">
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>

          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Encrypted 256-bit Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
}
