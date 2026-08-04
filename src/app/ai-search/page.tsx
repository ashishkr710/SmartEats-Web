'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, Search, ArrowRight, Star, Clock, Bot, CheckCircle2 } from 'lucide-react';
import { aiApi, AISearchResult } from '@/features/ai-assistant/api/ai.api';
import { Button } from '@/components/ui/button';

function AISearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [prompt, setPrompt] = useState(initialQuery);
  const [result, setResult] = useState<AISearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (queryToSearch?: string) => {
    const query = queryToSearch || prompt;
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const res = await aiApi.search(query);
      setResult(res);
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
          <Bot className="h-4 w-4" />
          <span>SmartEats Natural Language Intent Engine</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-orange-500 to-amber-500 bg-clip-text text-transparent">
          Tell AI what you crave
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Type your hunger thoughts in plain English — e.g. "Spicy wood-fired pizza under $20 that delivers fast"
        </p>
      </div>

      {/* Input Box */}
      <div className="space-y-4">
        <div className="relative shadow-xl rounded-2xl bg-card border-2 border-primary/30 p-2">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full min-h-[100px] p-3 text-base sm:text-lg bg-transparent focus:outline-none resize-none placeholder:text-muted-foreground/60"
            placeholder="e.g., I want a healthy salmon grain bowl with organic ingredients under $18..."
          />
          <div className="flex items-center justify-between border-t border-border pt-2 px-2">
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Powered by SmartEats LLM
            </span>
            <Button
              onClick={() => handleSearch()}
              disabled={isLoading || !prompt.trim()}
              className="bg-gradient-to-r from-primary to-orange-500 text-white font-semibold rounded-xl px-6"
            >
              {isLoading ? 'Analyzing...' : 'Find Matches'}
            </Button>
          </div>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground font-medium">Quick Queries:</span>
          {[
            "Spicy wood-fired pizza under $20",
            "Vegan grain bowl with avocado",
            "Tonkotsu ramen for late night",
            "Crispy double smash burger",
          ].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                setPrompt(suggestion);
                handleSearch(suggestion);
              }}
              className="px-3 py-1 rounded-full text-xs border border-border bg-muted/50 hover:border-primary hover:text-foreground transition-colors"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* AI Analysis Result */}
      {result && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
          {/* Intent Banner */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-orange-500/10 via-primary/5 to-amber-500/10 border border-primary/20 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <CheckCircle2 className="h-5 w-5" />
              <span>AI Intent Analysis</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground font-medium">
              {result.aiExplanation}
            </p>
          </div>

          {/* Matches List */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight">AI Recommended Places ({result.recommendations.length})</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.recommendations.map((restaurant) => (
                <Link
                  key={restaurant.id}
                  href={`/restaurant/${restaurant.id}`}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="flex gap-4">
                    <img
                      src={restaurant.logoImage}
                      alt={restaurant.name}
                      className="h-16 w-16 rounded-xl object-cover border"
                    />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-base group-hover:text-primary transition-colors">
                          {restaurant.name}
                        </h4>
                        <span className="flex items-center text-xs font-bold text-amber-600">
                          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500 mr-0.5" />
                          {restaurant.rating}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-1">{restaurant.cuisine.join(' • ')}</p>
                      <p className="text-xs text-muted-foreground">{restaurant.description}</p>
                    </div>
                  </div>

                  <div className="border-t pt-3 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      {restaurant.deliveryTimeMin}-{restaurant.deliveryTimeMax} min
                    </span>
                    <span className="font-semibold text-primary flex items-center">
                      Explore Menu <ArrowRight className="h-3.5 w-3.5 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AISearchPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-12 text-center">Loading AI Search...</div>}>
      <AISearchContent />
    </Suspense>
  );
}
