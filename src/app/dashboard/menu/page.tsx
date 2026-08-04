'use client';

import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, CheckCircle2, AlertCircle, Image as ImageIcon, Sparkles } from 'lucide-react';
import { MOCK_RESTAURANTS } from '@/features/restaurants/data/mock-restaurants';
import { MenuItem } from '@/features/restaurants/types/restaurant.types';
import { restaurantApi } from '@/features/restaurants/api/restaurant.api';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function DashboardMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryName, setCategoryName] = useState('Signature Pizzas');
  const [price, setPrice] = useState('18.99');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    // Load menu items for primary restaurant
    const rest = MOCK_RESTAURANTS[0];
    setItems(rest.menuItems);
  }, []);

  const handleToggleAvailable = async (itemId: string, currentVal: boolean) => {
    const updated = items.map((i) => (i.id === itemId ? { ...i, isAvailable: !currentVal } : i));
    setItems(updated);

    try {
      await restaurantApi.updateMenuItemAvailability('rest-1', itemId, !currentVal);
      toast.success(!currentVal ? 'Item marked as Available' : 'Item marked as Sold Out');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) {
      toast.error('Please enter name and price');
      return;
    }

    const newItem: MenuItem = {
      id: `item-${Date.now()}`,
      restaurantId: 'rest-1',
      categoryId: 'cat-1',
      categoryName,
      name,
      description: description || 'Fresh artisan ingredients.',
      price: parseFloat(price) || 15.0,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      isAvailable: true,
    };

    setItems([...items, newItem]);
    setIsAddModalOpen(false);
    setName('');
    setDescription('');
    setImageUrl('');
    toast.success(`Created "${name}" in menu!`);
  };

  const handleDeleteItem = (itemId: string) => {
    setItems(items.filter((i) => i.id !== itemId));
    toast.success('Item deleted');
  };

  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter((i) => i.categoryName === selectedCategory);

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Menu Management</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage food categories, pricing, and live availability</p>
        </div>

        <Button onClick={() => setIsAddModalOpen(true)} className="bg-gradient-to-r from-primary to-orange-500 text-white font-bold rounded-xl shadow-md">
          <Plus className="h-4 w-4 mr-1.5" /> Add Menu Item
        </Button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['All', 'Signature Pizzas', 'Starters & Salads', 'Desserts & Drinks'].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted/60 text-muted-foreground hover:bg-muted'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-5 rounded-3xl border bg-card shadow-xs flex gap-4 items-center justify-between transition-all ${
              !item.isAvailable ? 'opacity-65 border-dashed bg-muted/20' : 'border-border'
            }`}
          >
            <img
              src={item.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80'}
              alt={item.name}
              className="h-20 w-20 rounded-2xl object-cover shrink-0"
            />

            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-base">{item.name}</h4>
                <span className="text-[10px] bg-muted px-2 py-0.5 rounded-md font-semibold text-muted-foreground">
                  {item.categoryName}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">{item.description}</p>
              <span className="font-extrabold text-sm text-primary block">${item.price.toFixed(2)}</span>
            </div>

            {/* Actions & Sold Out Switch */}
            <div className="flex flex-col items-end gap-3 shrink-0">
              <button
                onClick={() => handleToggleAvailable(item.id, item.isAvailable)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs ${
                  item.isAvailable
                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                    : 'bg-destructive/10 text-destructive border border-destructive/20'
                }`}
              >
                {item.isAvailable ? 'In Stock' : 'Sold Out'}
              </button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => handleDeleteItem(item.id)}
                className="text-muted-foreground hover:text-destructive h-8 w-8"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Item Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl max-w-lg w-full p-6 space-y-5 shadow-2xl">
            <h3 className="text-xl font-bold">Add New Menu Item</h3>

            <form onSubmit={handleAddItem} className="space-y-4 text-sm">
              <div className="space-y-1.5">
                <label className="font-semibold text-xs text-muted-foreground">Item Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Garlic Herb Focaccia"
                  className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-xs text-muted-foreground">Category</label>
                  <select
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="Signature Pizzas">Signature Pizzas</option>
                    <option value="Starters & Salads">Starters & Salads</option>
                    <option value="Desserts & Drinks">Desserts & Drinks</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-xs text-muted-foreground">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-xs text-muted-foreground">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ingredients and prep style..."
                  className="w-full h-20 p-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-xs text-muted-foreground">Image URL</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full h-10 px-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t">
                <Button variant="outline" type="button" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground font-bold">
                  Save Item
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
