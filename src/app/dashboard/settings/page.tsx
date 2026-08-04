'use client';

import { useState } from 'react';
import { Store, MapPin, Phone, Clock, Save, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function DashboardSettingsPage() {
  const [storeName, setStoreName] = useState('Artisan Pizza Lab');
  const [phone, setPhone] = useState('(555) 234-8901');
  const [address, setAddress] = useState('452 S Olive St, Downtown, Cityville');
  const [description, setDescription] = useState('Neapolitan style wood-fired pizzas with organic sourdough and imported Italian mozzarella.');
  const [prepTimeMin, setPrepTimeMin] = useState('15');
  const [prepTimeMax, setPrepTimeMax] = useState('25');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Restaurant profile updated successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-extrabold tracking-tight">Store Profile Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage operating details, contact info, and kitchen delivery speed</p>
      </div>

      <form onSubmit={handleSave} className="p-6 rounded-3xl border border-border bg-card shadow-xs space-y-6">
        <div className="space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Store className="h-5 w-5 text-primary" /> Basic Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1.5">
              <label className="font-semibold text-xs text-muted-foreground">Restaurant Name</label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-xs text-muted-foreground">Contact Phone</label>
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
            <label className="font-semibold text-xs text-muted-foreground">Kitchen Address</label>
            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="space-y-1.5 text-sm">
            <label className="font-semibold text-xs text-muted-foreground">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-24 p-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            />
          </div>
        </div>

        <div className="border-t pt-6 space-y-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" /> Delivery & Dispatch Settings
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm max-w-md">
            <div className="space-y-1.5">
              <label className="font-semibold text-xs text-muted-foreground">Min Dispatch Time (min)</label>
              <input
                type="number"
                value={prepTimeMin}
                onChange={(e) => setPrepTimeMin(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-semibold text-xs text-muted-foreground">Max Dispatch Time (min)</label>
              <input
                type="number"
                value={prepTimeMax}
                onChange={(e) => setPrepTimeMax(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4 flex justify-end">
          <Button type="submit" className="bg-gradient-to-r from-primary to-orange-500 text-white font-bold rounded-xl px-6">
            <Save className="h-4 w-4 mr-2" /> Save Profile Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
