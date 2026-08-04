'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, Clock, MapPin, Phone, Plus, Check, ArrowLeft, Info, Flame, Leaf } from 'lucide-react';
import { restaurantApi } from '@/features/restaurants/api/restaurant.api';
import { Restaurant, MenuItem } from '@/features/restaurants/types/restaurant.types';
import { useCartStore } from '@/features/cart/store/cart.store';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function RestaurantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<{ name: string; price: number }[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(true);

  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await restaurantApi.getById(resolvedParams.id);
        setRestaurant(data);
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [resolvedParams.id]);

  if (loading || !restaurant) {
    return (
      <div className="container mx-auto px-4 py-12 text-center space-y-4">
        <div className="h-64 rounded-3xl bg-muted animate-pulse" />
        <p className="text-muted-foreground">Loading menu...</p>
      </div>
    );
  }

  const filteredItems = activeCategory === 'All'
    ? restaurant.menuItems
    : restaurant.menuItems.filter((item) => item.categoryName === activeCategory);

  const handleOpenItemModal = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedOptions([]);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (!selectedItem) return;

    addItem({
      menuItemId: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price,
      quantity,
      imageUrl: selectedItem.imageUrl,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      selectedOptions,
    });

    toast.success(`Added ${selectedItem.name} to cart!`);
    setSelectedItem(null);
  };

  return (
    <div className="pb-20">
      {/* Top Banner */}
      <div className="relative h-64 sm:h-80 w-full bg-slate-900 overflow-hidden">
        <img
          src={restaurant.bannerImage}
          alt={restaurant.name}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="absolute top-6 left-4 sm:left-8 z-10">
          <Button variant="secondary" size="sm" asChild className="rounded-full shadow-md backdrop-blur-md">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              <span>Back to Places</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Restaurant Header Info Card */}
      <div className="container mx-auto px-4 sm:px-8 -mt-24 relative z-10 space-y-8">
        <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row gap-6 items-start justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{restaurant.name}</h1>
              <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-xs px-2.5 py-1 rounded-full border border-emerald-500/20">
                Open Now
              </span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">{restaurant.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground pt-2">
              <span className="flex items-center gap-1 bg-amber-500/10 text-amber-600 font-bold px-2.5 py-1 rounded-lg">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                {restaurant.rating} ({restaurant.ratingCount} reviews)
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-primary" />
                {restaurant.deliveryTimeMin}-{restaurant.deliveryTimeMax} min delivery
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                {restaurant.address}
              </span>
            </div>
          </div>

          <div className="flex md:flex-col gap-3 w-full md:w-auto shrink-0 pt-2 border-t md:border-t-0 border-border">
            <div className="flex-1 md:flex-none p-3 rounded-2xl bg-muted/50 border text-center">
              <span className="text-xs text-muted-foreground block">Delivery Fee</span>
              <span className="font-bold text-sm text-foreground">
                {restaurant.deliveryFee === 0 ? 'Free' : `$${restaurant.deliveryFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex-1 md:flex-none p-3 rounded-2xl bg-muted/50 border text-center">
              <span className="text-xs text-muted-foreground block">Min Order</span>
              <span className="font-bold text-sm text-foreground">${restaurant.minOrder.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Menu Category Navigation */}
        <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-md py-3 border-b flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${
              activeCategory === 'All'
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
            }`}
          >
            All Items
          </button>
          {restaurant.menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                activeCategory === cat.name
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight">{activeCategory}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleOpenItemModal(item)}
                className="group cursor-pointer rounded-2xl border border-border bg-card p-4 shadow-xs hover:shadow-lg transition-all hover:border-primary/40 flex gap-4 items-center justify-between"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    {item.isPopular && (
                      <span className="flex items-center gap-0.5 bg-orange-500/10 text-orange-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        <Flame className="h-3 w-3 fill-orange-500" /> Popular
                      </span>
                    )}
                    {item.isVegan && (
                      <span className="flex items-center gap-0.5 bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        <Leaf className="h-3 w-3" /> Vegan
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>

                  <div className="flex items-center gap-3 pt-1">
                    <span className="font-extrabold text-base text-foreground">${item.price.toFixed(2)}</span>
                    {item.calories && (
                      <span className="text-[11px] text-muted-foreground">{item.calories} kcal</span>
                    )}
                  </div>
                </div>

                {/* Thumbnail & Add Button */}
                <div className="relative shrink-0">
                  <img
                    src={item.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=300&q=80'}
                    alt={item.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenItemModal(item);
                    }}
                    className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground p-2 rounded-xl shadow-md hover:scale-110 transition-transform"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Item Customization Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95">
            {selectedItem.imageUrl && (
              <div className="h-48 w-full bg-slate-100 overflow-hidden">
                <img src={selectedItem.imageUrl} alt={selectedItem.name} className="h-full w-full object-cover" />
              </div>
            )}
            <div className="p-6 space-y-5">
              <div>
                <h3 className="text-2xl font-bold">{selectedItem.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{selectedItem.description}</p>
                <span className="font-extrabold text-lg text-primary block mt-2">
                  ${selectedItem.price.toFixed(2)}
                </span>
              </div>

              {/* Option Groups */}
              {selectedItem.optionGroups && selectedItem.optionGroups.map((group) => (
                <div key={group.id} className="space-y-2 border-t pt-3">
                  <h4 className="font-semibold text-sm flex items-center justify-between">
                    <span>{group.name}</span>
                    {group.required && <span className="text-[10px] text-destructive font-bold">Required</span>}
                  </h4>
                  <div className="space-y-1.5">
                    {group.options.map((opt) => {
                      const isSelected = selectedOptions.some((o) => o.name === opt.name);
                      return (
                        <label
                          key={opt.name}
                          onClick={() => {
                            if (isSelected) {
                              setSelectedOptions(selectedOptions.filter((o) => o.name !== opt.name));
                            } else {
                              setSelectedOptions([...selectedOptions, opt]);
                            }
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                            isSelected ? 'border-primary bg-primary/5 font-semibold' : 'border-border hover:bg-muted'
                          }`}
                        >
                          <span>{opt.name}</span>
                          <span>{opt.price > 0 ? `+$${opt.price.toFixed(2)}` : 'Free'}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Quantity Controls */}
              <div className="flex items-center justify-between border-t pt-4">
                <div className="flex items-center gap-3 bg-muted rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-8 w-8 rounded-lg bg-background text-foreground font-bold flex items-center justify-center hover:bg-card"
                  >
                    -
                  </button>
                  <span className="font-bold text-sm px-2">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-8 w-8 rounded-lg bg-background text-foreground font-bold flex items-center justify-center hover:bg-card"
                  >
                    +
                  </button>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setSelectedItem(null)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddToCart} className="bg-gradient-to-r from-primary to-orange-500 text-white font-semibold">
                    Add ${((selectedItem.price + selectedOptions.reduce((s, o) => s + o.price, 0)) * quantity).toFixed(2)}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
