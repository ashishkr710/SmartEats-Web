'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, Phone, CheckCircle2, Truck, Utensils, Navigation, AlertCircle } from 'lucide-react';
import { useOrderStore } from '@/features/orders/store/order.store';
import { OrderStatus } from '@/features/orders/types/order.types';
import { Button } from '@/components/ui/button';

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const getOrderById = useOrderStore((s) => s.getOrderById);
  const order = getOrderById(resolvedParams.id);

  // Simulated live driver movement coordinates
  const [driverProgress, setDriverProgress] = useState(65);

  useEffect(() => {
    const interval = setInterval(() => {
      setDriverProgress((prev) => (prev >= 95 ? 65 : prev + 2));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 max-w-md text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
        <h2 className="text-2xl font-bold">Order Not Found</h2>
        <Button asChild>
          <Link href="/orders">Back to Orders</Link>
        </Button>
      </div>
    );
  }

  const steps: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'PENDING', label: 'Order Received', desc: 'Sent to restaurant' },
    { status: 'ACCEPTED', label: 'Order Confirmed', desc: 'Restaurant accepted' },
    { status: 'PREPARING', label: 'In Kitchen', desc: 'Chef is cooking your meal' },
    { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', desc: 'Driver is on the way' },
    { status: 'DELIVERED', label: 'Delivered', desc: 'Enjoy your meal!' },
  ];

  const currentStepIndex = steps.findIndex((s) => s.status === order.status);
  const activeStep = currentStepIndex >= 0 ? currentStepIndex : 3;

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b pb-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" asChild className="rounded-full">
            <Link href="/orders">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Order #{order.id}</h1>
            <p className="text-xs text-muted-foreground">From {order.restaurantName}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-muted-foreground block">Estimated Arrival</span>
          <span className="text-lg font-extrabold text-primary flex items-center gap-1 justify-end">
            <Clock className="h-4 w-4" /> {order.estimatedDeliveryMin} mins
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Status Stepper & Driver Map */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status Stepper Bar */}
          <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-6">
            <h3 className="font-bold text-lg">Live Delivery Status</h3>

            <div className="relative flex items-center justify-between px-2">
              {/* Line background */}
              <div className="absolute left-6 right-6 top-5 h-1 bg-muted z-0" />
              <div
                className="absolute left-6 top-5 h-1 bg-gradient-to-r from-primary to-orange-500 z-0 transition-all duration-500"
                style={{ width: `${(activeStep / (steps.length - 1)) * 90}%` }}
              />

              {steps.map((step, idx) => {
                const isCompleted = idx <= activeStep;
                const isCurrent = idx === activeStep;

                return (
                  <div key={step.status} className="relative z-10 flex flex-col items-center text-center space-y-2">
                    <div
                      className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                        isCompleted
                          ? 'bg-gradient-to-tr from-primary to-orange-500 text-white ring-4 ring-primary/20'
                          : 'bg-muted text-muted-foreground'
                      } ${isCurrent ? 'scale-110' : ''}`}
                    >
                      {isCompleted ? <CheckCircle2 className="h-5 w-5" /> : idx + 1}
                    </div>
                    <div className="hidden sm:block">
                      <span className={`text-xs font-bold block ${isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-time Map Simulation Card */}
          <div className="p-6 rounded-3xl border border-border bg-card shadow-lg space-y-4 overflow-hidden relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="h-5 w-5 text-primary animate-spin" />
                <h3 className="font-bold text-base">Live Driver GPS Location</h3>
              </div>
              <span className="text-xs bg-emerald-500/10 text-emerald-600 font-bold px-2.5 py-1 rounded-full border border-emerald-500/20">
                WebSocket Live
              </span>
            </div>

            {/* Stylized Map Canvas View */}
            <div className="h-56 w-full rounded-2xl bg-slate-900 relative overflow-hidden flex items-center justify-center p-4 border border-white/10">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Simulated Map Route Line */}
              <div className="absolute left-12 right-12 top-1/2 h-1 bg-orange-500/30 rounded-full" />

              {/* Restaurant Marker */}
              <div className="absolute left-10 top-1/2 -translate-y-1/2 text-center space-y-1 z-10">
                <div className="h-10 w-10 rounded-full bg-slate-800 border-2 border-orange-500 text-orange-400 flex items-center justify-center shadow-lg">
                  <Utensils className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-slate-300 font-bold block bg-slate-950/80 px-2 py-0.5 rounded-full">
                  Kitchen
                </span>
              </div>

              {/* Driver Live Marker */}
              <div
                className="absolute top-1/2 -translate-y-1/2 text-center space-y-1 z-20 transition-all duration-1000 ease-out"
                style={{ left: `${driverProgress}%` }}
              >
                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-primary to-orange-500 text-white flex items-center justify-center shadow-2xl animate-bounce">
                  <Truck className="h-6 w-6" />
                </div>
                <span className="text-[10px] text-white font-bold block bg-primary px-2 py-0.5 rounded-full shadow-md whitespace-nowrap">
                  {order.driverName || 'Michael Vance'}
                </span>
              </div>

              {/* Destination Marker */}
              <div className="absolute right-10 top-1/2 -translate-y-1/2 text-center space-y-1 z-10">
                <div className="h-10 w-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-slate-300 font-bold block bg-slate-950/80 px-2 py-0.5 rounded-full">
                  Your Home
                </span>
              </div>
            </div>

            {/* Driver Contact Bar */}
            {order.driverName && (
              <div className="p-4 rounded-2xl bg-muted/50 border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center">
                    {order.driverName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{order.driverName}</h4>
                    <p className="text-xs text-muted-foreground">Your SmartEats Driver</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-xl flex items-center gap-1.5 border-primary/30 text-primary">
                  <Phone className="h-4 w-4" /> Call Driver
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Receipt & Delivery Info */}
        <div className="p-6 rounded-3xl border border-border bg-card shadow-lg space-y-6">
          <h3 className="text-xl font-bold tracking-tight">Order Receipt</h3>

          <div className="space-y-3 border-b pb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-xs">
                <span>{item.quantity}x {item.name}</span>
                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-medium text-foreground">${order.deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span className="font-medium text-foreground">${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-foreground pt-2 border-t">
              <span>Total Paid</span>
              <span className="text-lg text-primary">${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t pt-4 space-y-2 text-xs">
            <span className="font-bold text-muted-foreground block">Deliver to:</span>
            <p className="text-foreground font-medium">{order.deliveryAddress}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
