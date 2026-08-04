'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, Search, Star, Clock, ShoppingBag, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { restaurantApi } from '@/features/restaurants/api/restaurant.api';
import { Restaurant } from '@/features/restaurants/types/restaurant.types';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);

  const categories = ['All', 'Pizza', 'Healthy', 'Japanese', 'Burgers', 'Italian', 'Vegan'];

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await restaurantApi.getNearby(searchQuery, selectedCategory);
        setRestaurants(data);
      } catch {
        // Fallback handled in API
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col gap-10 pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-zinc-900 to-orange-950 text-white py-16 px-4 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent pointer-events-none" />
        <div className="container mx-auto max-w-5xl relative z-10 flex flex-col items-center text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-orange-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            <span>AI-Driven Food Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Delicious meals, <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">smartly delivered</span> to your doorstep.
          </h1>

          <p className="text-lg text-slate-300 max-w-2xl">
            Order from top local restaurants or let our natural language AI search find exactly what you crave.
          </p>

          {/* AI Search Shortcut Bar */}
          <div className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row items-center gap-2">
            <div className="relative flex-1 w-full flex items-center px-3">
              <Search className="h-5 w-5 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search restaurants, cuisines, or dishes..."
                className="w-full bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none py-2"
              />
            </div>
            <Button
              asChild
              className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 text-white font-medium px-6 py-2.5 rounded-xl shadow-lg hover:brightness-110"
            >
              <Link href={`/ai-search?q=${encodeURIComponent(searchQuery)}`}>
                <Sparkles className="h-4 w-4 mr-1.5" />
                <span>AI Search</span>
              </Link>
            </Button>
          </div>

          {/* Prompt Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-300">
            <span className="text-slate-400">Try AI prompts:</span>
            {["Spicy pizza under $20", "Organic salmon bowl", "Late night Japanese ramen"].map((prompt) => (
              <Link
                key={prompt}
                href={`/ai-search?q=${encodeURIComponent(prompt)}`}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
              >
                {prompt}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 md:px-8 space-y-8">
        {/* Category Pills Header */}
        <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 border-b">
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline-block">
            Showing {restaurants.length} places nearby
          </span>
        </div>

        {/* Feature Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-muted/30 border">
          <div className="flex items-center gap-3 p-2">
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500 font-bold">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Ultra Fast Delivery</h4>
              <p className="text-xs text-muted-foreground">Average 25 min dispatch</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 font-bold">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Quality Guaranteed</h4>
              <p className="text-xs text-muted-foreground">Verified high-rated kitchens</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-2">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 font-bold">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm">Smart AI Recommendations</h4>
              <p className="text-xs text-muted-foreground">Tailored to your dietary taste</p>
            </div>
          </div>
        </div>

        {/* Restaurant Cards Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Popular Restaurants</h2>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-64 rounded-2xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : restaurants.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-lg font-medium text-muted-foreground">No restaurants match your search.</p>
              <Button variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {restaurants.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  href={`/restaurant/${restaurant.id}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-xs hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  {/* Banner Header */}
                  <div className="relative h-44 w-full bg-slate-200 overflow-hidden">
                    <img
                      src={restaurant.bannerImage}
                      alt={restaurant.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {restaurant.featured && (
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-[11px] px-2.5 py-1 rounded-full shadow-md">
                        FEATURED
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white font-medium text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Clock className="h-3 w-3 text-orange-400" />
                      {restaurant.deliveryTimeMin}-{restaurant.deliveryTimeMax} min
                    </span>
                  </div>

                  {/* Details Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                          {restaurant.name}
                        </h3>
                        <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold text-xs px-2 py-0.5 rounded-md shrink-0">
                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          <span>{restaurant.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                        {restaurant.cuisine.join(' • ')}
                      </p>
                    </div>

                    <div className="pt-2 border-t flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {restaurant.deliveryFee === 0 ? (
                          <strong className="text-emerald-600">Free Delivery</strong>
                        ) : (
                          `$${restaurant.deliveryFee.toFixed(2)} delivery`
                        )}
                      </span>
                      <span className="flex items-center text-primary font-semibold group-hover:translate-x-1 transition-transform">
                        View Menu <ArrowRight className="h-3.5 w-3.5 ml-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
