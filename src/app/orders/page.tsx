'use client';

import Link from 'next/link';
import { Clock, MapPin, ChevronRight, CheckCircle2, Truck, AlertCircle } from 'lucide-react';
import { useOrderStore } from '@/features/orders/store/order.store';
import { OrderStatus } from '@/features/orders/types/order.types';
import { Button } from '@/components/ui/button';

export default function OrdersListPage() {
  const orders = useOrderStore((s) => s.orders);

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'OUT_FOR_DELIVERY':
        return (
          <span className="flex items-center gap-1 bg-blue-500/10 text-blue-600 font-bold text-xs px-2.5 py-1 rounded-full border border-blue-500/20">
            <Truck className="h-3.5 w-3.5" /> Out for Delivery
          </span>
        );
      case 'PREPARING':
      case 'ACCEPTED':
        return (
          <span className="flex items-center gap-1 bg-orange-500/10 text-orange-600 font-bold text-xs px-2.5 py-1 rounded-full border border-orange-500/20">
            <Clock className="h-3.5 w-3.5" /> Kitchen Preparing
          </span>
        );
      case 'DELIVERED':
        return (
          <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-600 font-bold text-xs px-2.5 py-1 rounded-full border border-emerald-500/20">
            <CheckCircle2 className="h-3.5 w-3.5" /> Delivered
          </span>
        );
      default:
        return (
          <span className="flex items-center gap-1 bg-muted text-muted-foreground font-bold text-xs px-2.5 py-1 rounded-full">
            <AlertCircle className="h-3.5 w-3.5" /> {status}
          </span>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl space-y-8">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Your Orders</h1>
        <p className="text-sm text-muted-foreground mt-1">Track active deliveries and view order history</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-muted-foreground">You haven't placed any orders yet.</p>
          <Button asChild>
            <Link href="/">Explore Restaurants</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="group block p-6 rounded-3xl border border-border bg-card shadow-xs hover:shadow-lg transition-all hover:border-primary/40 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                <div className="space-y-0.5">
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                    {order.restaurantName}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    Order #{order.id} • {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div>{getStatusBadge(order.status)}</div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <p className="text-muted-foreground">
                    {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                  </p>
                  <p className="flex items-center text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 mr-1" /> {order.deliveryAddress}
                  </p>
                </div>

                <div className="flex items-center gap-4 shrink-0 font-bold text-sm">
                  <span>${order.total.toFixed(2)}</span>
                  <span className="text-primary flex items-center group-hover:translate-x-1 transition-transform">
                    Live Tracking <ChevronRight className="h-4 w-4 ml-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
