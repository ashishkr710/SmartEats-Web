'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Phone, CreditCard, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/features/cart/store/cart.store';
import { useOrderStore } from '@/features/orders/store/order.store';
import { useAuthStore } from '@/features/auth/store/auth.store';
import { Order } from '@/features/orders/types/order.types';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, restaurantId, restaurantName, getSubtotal, getDeliveryFee, getTax, getTotal, clearCart } = useCartStore();
  const addOrder = useOrderStore((s) => s.addOrder);
  const user = useAuthStore((s) => s.user);

  const [name, setName] = useState(user?.name || 'Ashish Kumar');
  const [phone, setPhone] = useState('(555) 321-7890');
  const [address, setAddress] = useState('742 Evergreen Terrace, Apt 4B, Cityville');
  const [instructions, setInstructions] = useState('Please leave at the front doorstep');
  const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'CASH'>('CARD');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const tax = getTax();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-md text-center space-y-4">
        <h2 className="text-2xl font-bold">No active cart items</h2>
        <Button onClick={() => router.push('/')}>Return Home</Button>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) {
      toast.error('Please fill in all required delivery fields.');
      return;
    }

    setIsSubmitting(true);

    const newOrder: Order = {
      id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: name,
      customerPhone: phone,
      restaurantId: restaurantId || 'rest-1',
      restaurantName: restaurantName || 'Artisan Pizza Lab',
      restaurantAddress: '452 S Olive St, Downtown',
      deliveryAddress: address,
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        selectedOptions: (i.selectedOptions || []).map((o) => o.name),
      })),
      subtotal,
      deliveryFee,
      tax,
      total,
      status: 'PENDING',
      estimatedDeliveryMin: 25,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTimeout(() => {
      addOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      toast.success('Order placed successfully!');
      router.push(`/orders/${newOrder.id}`);
    }, 1200);
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl space-y-8">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Checkout</h1>
        <p className="text-sm text-muted-foreground mt-1">Complete your order details below</p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Delivery & Payment Details Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Section */}
          <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" /> Delivery Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1.5">
                <label className="font-semibold text-xs text-muted-foreground">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-xs text-muted-foreground">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-sm">
              <label className="font-semibold text-xs text-muted-foreground">Street Address & Apartment *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5 text-sm">
              <label className="font-semibold text-xs text-muted-foreground">Delivery Instructions (Optional)</label>
              <input
                type="text"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Gate code, dropoff location..."
                className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Payment Section */}
          <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" /> Payment Method
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <label
                onClick={() => setPaymentMethod('CARD')}
                className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                  paymentMethod === 'CARD' ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border'
                }`}
              >
                <CreditCard className="h-5 w-5 text-primary" />
                <div>
                  <h4 className="font-bold text-sm">Credit / Debit Card</h4>
                  <p className="text-[11px] text-muted-foreground">Stripe Secure Pay</p>
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('CASH')}
                className={`p-4 rounded-2xl border flex items-center gap-3 cursor-pointer transition-all ${
                  paymentMethod === 'CASH' ? 'border-primary bg-primary/5 ring-2 ring-primary/20' : 'border-border'
                }`}
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <h4 className="font-bold text-sm">Cash on Delivery</h4>
                  <p className="text-[11px] text-muted-foreground">Pay upon receipt</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary & Submit Button */}
        <div className="p-6 rounded-3xl border border-border bg-card shadow-lg space-y-6">
          <h3 className="text-xl font-bold tracking-tight">Order Breakdown</h3>

          <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
            {items.map((i) => (
              <div key={i.id} className="flex justify-between text-xs">
                <span>{i.quantity}x {i.name}</span>
                <span className="font-semibold">${(i.price * i.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t pt-4 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-foreground font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="text-foreground font-medium">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span className="text-foreground font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-foreground pt-2 border-t">
              <span>Total Due</span>
              <span className="text-lg text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-primary to-orange-500 text-white font-extrabold py-3 rounded-xl shadow-md text-base"
          >
            {isSubmitting ? 'Processing Order...' : `Place Order • $${total.toFixed(2)}`}
          </Button>

          <p className="text-[11px] text-center text-muted-foreground">
            By placing your order you agree to SmartEats Terms of Service.
          </p>
        </div>
      </form>
    </div>
  );
}
