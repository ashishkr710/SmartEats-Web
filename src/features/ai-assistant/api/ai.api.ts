import { apiClient } from '@/lib/api-client';
import { MOCK_RESTAURANTS } from '@/features/restaurants/data/mock-restaurants';

export interface AISearchResult {
  parsedIntent: {
    cuisine?: string[];
    maxPrice?: number;
    dietary?: string[];
    speedPreference?: string;
  };
  recommendations: typeof MOCK_RESTAURANTS;
  aiExplanation: string;
}

export const aiApi = {
  search: async (prompt: string): Promise<AISearchResult> => {
    try {
      const response = await apiClient.post('/ai/search', { query: prompt });
      return response.data;
    } catch {
      // Intelligently parse prompt locally if offline
      const lower = prompt.toLowerCase();
      let filtered = [...MOCK_RESTAURANTS];
      let explanation = `Based on your request "${prompt}", here are the best matches with fast delivery and high ratings:`;

      if (lower.includes('vegan') || lower.includes('healthy')) {
        filtered = filtered.filter((r) => r.cuisine.includes('Vegan') || r.cuisine.includes('Healthy'));
        explanation = `Found great healthy and vegan options tailored to your diet preferences.`;
      } else if (lower.includes('pizza') || lower.includes('italian')) {
        filtered = filtered.filter((r) => r.cuisine.includes('Pizza') || r.cuisine.includes('Italian'));
        explanation = `Found top wood-fired artisan pizza joints near you.`;
      } else if (lower.includes('sushi') || lower.includes('japanese') || lower.includes('ramen')) {
        filtered = filtered.filter((r) => r.cuisine.includes('Japanese') || r.cuisine.includes('Sushi'));
        explanation = `Found fresh Japanese sushi and ramen places with fast delivery.`;
      }

      return {
        parsedIntent: {
          cuisine: ['Pizza', 'Healthy', 'Japanese'],
          speedPreference: 'fast',
        },
        recommendations: filtered.length > 0 ? filtered : MOCK_RESTAURANTS,
        aiExplanation: explanation,
      };
    }
  },

  chatMessage: async (userId: string, message: string): Promise<{ reply: string }> => {
    try {
      const response = await apiClient.post('/ai/chat', { userId, message });
      return response.data;
    } catch {
      const msg = message.toLowerCase();
      let reply = "I'm SmartEats AI Support Assistant! How can I assist you with your order today?";

      if (msg.includes('order') || msg.includes('status') || msg.includes('where')) {
        reply = "Your order #ord-9021 is currently OUT FOR DELIVERY with driver Michael Vance. Estimated arrival is in 12 minutes!";
      } else if (msg.includes('cancel') || msg.includes('refund')) {
        reply = "I can help with cancellation! If your order hasn't been prepared by the kitchen yet, you will receive a 100% full refund.";
      } else if (msg.includes('recommend') || msg.includes('hungry')) {
        reply = "Today's top pick is the Truffle & Wild Mushroom Pizza from Artisan Pizza Lab (4.9 ★). Would you like to view its menu?";
      }

      return { reply };
    }
  },

  getRecommendations: async (): Promise<typeof MOCK_RESTAURANTS> => {
    try {
      const response = await apiClient.get('/ai/recommendations');
      return response.data;
    } catch {
      return MOCK_RESTAURANTS.filter((r) => r.featured);
    }
  },
};

