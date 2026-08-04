import { apiClient } from '@/lib/api-client';
import { MOCK_RESTAURANTS } from '../data/mock-restaurants';
import { Restaurant, MenuItem } from '../types/restaurant.types';

export const restaurantApi = {
  getNearby: async (search?: string, category?: string): Promise<Restaurant[]> => {
    try {
      const response = await apiClient.get('/restaurants/nearby', {
        params: { query: search, category },
      });
      return response.data;
    } catch {
      // Offline / API Gateway fallback
      let list = [...MOCK_RESTAURANTS];
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.cuisine.some((c) => c.toLowerCase().includes(q)) ||
            r.description.toLowerCase().includes(q)
        );
      }
      if (category && category !== 'All') {
        const cat = category.toLowerCase();
        list = list.filter((r) =>
          r.cuisine.some((c) => c.toLowerCase() === cat)
        );
      }
      return list;
    }
  },

  getById: async (id: string): Promise<Restaurant> => {
    try {
      const response = await apiClient.get(`/restaurants/${id}`);
      return response.data;
    } catch {
      const found = MOCK_RESTAURANTS.find((r) => r.id === id || r.slug === id);
      if (found) return found;
      return MOCK_RESTAURANTS[0];
    }
  },

  updateMenuItemAvailability: async (restaurantId: string, itemId: string, isAvailable: boolean) => {
    try {
      const response = await apiClient.patch(`/restaurants/${restaurantId}/menu/items/${itemId}`, {
        isAvailable,
      });
      return response.data;
    } catch {
      return { success: true, itemId, isAvailable };
    }
  },

  createMenuItem: async (restaurantId: string, itemData: Partial<MenuItem>) => {
    try {
      const response = await apiClient.post(`/restaurants/${restaurantId}/menu/items`, itemData);
      return response.data;
    } catch {
      return { id: `item-${Date.now()}`, restaurantId, ...itemData };
    }
  },
};
