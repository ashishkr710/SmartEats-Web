'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DollarSign, ShoppingBag, Star, TrendingUp, Sparkles, Clock, ArrowRight, Store } from 'lucide-react';
import { useOrderStore } from '@/features/orders/store/order.store';
import { Button } from '@/components/ui/button';

export default function DashboardOverviewPage() {
  const orders = useOrderStore((s) => s.orders);
  const [isOpen, setIsOpen] = useState(true);

  const activeOrdersCount = orders.filter((o) => o.status !== 'DELIVERED').length;
  const todaySales = orders.reduce((sum, o) => sum + o.total, 0) + 1420;

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Top Header & Store Status Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Restaurant Overview</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time kitchen metrics and AI business recommendations</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-muted-foreground">Kitchen Status:</span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 ${
              isOpen ? 'bg-emerald-500 text-white' : 'bg-destructive text-white'
            }`}
          >
            <Store className="h-4 w-4" />
            {isOpen ? 'OPEN FOR ORDERS' : 'PAUSED (CLOSED)'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Today's Revenue</span>
            <DollarSign className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="text-3xl font-extrabold text-foreground">${todaySales.toFixed(2)}</p>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-0.5">
            <TrendingUp className="h-3 w-3" /> +14.2% vs yesterday
          </span>
        </div>

        <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Active Orders</span>
            <ShoppingBag className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-3xl font-extrabold text-foreground">{activeOrdersCount}</p>
          <span className="text-[11px] text-muted-foreground">In preparation or delivery</span>
        </div>

        <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Average Rating</span>
            <Star className="h-5 w-5 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-3xl font-extrabold text-foreground">4.9 ★</p>
          <span className="text-[11px] text-muted-foreground">Based on 342 customer reviews</span>
        </div>

        <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-bold uppercase tracking-wider">Avg Prep Time</span>
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <p className="text-3xl font-extrabold text-foreground">14 min</p>
          <span className="text-[11px] text-emerald-600 font-semibold">2 min faster than target</span>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-primary/10 border border-orange-500/30 space-y-4">
        <div className="flex items-center gap-2 text-orange-600 font-bold text-base">
          <Sparkles className="h-5 w-5" />
          <span>SmartEats AI Kitchen Insights</span>
        </div>
        <p className="text-sm text-foreground leading-relaxed">
          <strong>Demand Alert:</strong> Natural language searches for <em>"Vegan Truffle & Mushrooms"</em> have increased by <strong>+35%</strong> in your zip code this week. Consider promoting your Truffle Wild Mushroom Pizza or creating a vegan variant to capture high-margin sales!
        </p>
        <div className="flex gap-3 pt-2">
          <Button asChild size="sm" className="bg-orange-500 text-white font-semibold rounded-xl">
            <Link href="/dashboard/menu">Manage Menu Items</Link>
          </Button>
        </div>
      </div>

      {/* Live Kanban Shortcut */}
      <div className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg">Kitchen Live Order Queue</h3>
            <p className="text-xs text-muted-foreground">Real-time tablet view for kitchen staff</p>
          </div>
          <Button asChild variant="outline" size="sm" className="rounded-xl">
            <Link href="/dashboard/orders" className="flex items-center gap-1">
              <span>Open Kanban View</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {orders.slice(0, 3).map((o) => (
            <div key={o.id} className="p-4 rounded-2xl border bg-muted/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Order #{o.id}</span>
                <span className="text-primary">{o.status}</span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {o.items.map((i) => i.name).join(', ')}
              </p>
              <span className="text-xs font-extrabold block text-foreground">${o.total.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
