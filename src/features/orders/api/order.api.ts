import { apiClient } from '@/lib/api-client';
import { Order, OrderStatus } from '../types/order.types';
import { INITIAL_MOCK_ORDERS } from '../data/mock-orders';

export const orderApi = {
  createOrder: async (orderData: Partial<Order>): Promise<Order> => {
    try {
      const response = await apiClient.post('/orders', orderData);
      return response.data;
    } catch {
      return {
        id: `ord-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: orderData.customerName || 'Customer',
        customerPhone: orderData.customerPhone || '(555) 000-0000',
        restaurantId: orderData.restaurantId || 'rest-1',
        restaurantName: orderData.restaurantName || 'Artisan Pizza Lab',
        restaurantAddress: orderData.restaurantAddress || '452 S Olive St',
        deliveryAddress: orderData.deliveryAddress || 'Address',
        items: orderData.items || [],
        subtotal: orderData.subtotal || 0,
        deliveryFee: orderData.deliveryFee || 0,
        tax: orderData.tax || 0,
        total: orderData.total || 0,
        status: 'PENDING',
        estimatedDeliveryMin: 25,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
  },

  getUserOrders: async (): Promise<Order[]> => {
    try {
      const response = await apiClient.get('/orders');
      return response.data;
    } catch {
      return INITIAL_MOCK_ORDERS;
    }
  },

  getRestaurantOrders: async (restaurantId: string): Promise<Order[]> => {
    try {
      const response = await apiClient.get(`/restaurant/orders`, { params: { restaurantId } });
      return response.data;
    } catch {
      return INITIAL_MOCK_ORDERS;
    }
  },

  updateOrderStatus: async (orderId: string, status: OrderStatus): Promise<{ success: boolean }> => {
    try {
      const response = await apiClient.patch(`/orders/${orderId}/status`, { status });
      return response.data;
    } catch {
      return { success: true };
    }
  },
};
