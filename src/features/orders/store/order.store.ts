import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, OrderStatus } from '../types/order.types';
import { INITIAL_MOCK_ORDERS } from '../data/mock-orders';

interface OrderStore {
  orders: Order[];
  activeOrderId: string | null;
  addOrder: (newOrder: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrderById: (orderId: string) => Order | undefined;
  setActiveOrder: (orderId: string) => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: INITIAL_MOCK_ORDERS,
      activeOrderId: 'ord-9021',

      addOrder: (newOrder) => {
        set((state) => ({
          orders: [newOrder, ...state.orders],
          activeOrderId: newOrder.id,
        }));
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
          ),
        }));
      },

      getOrderById: (orderId) => {
        return get().orders.find((o) => o.id === orderId);
      },

      setActiveOrder: (orderId) => {
        set({ activeOrderId: orderId });
      },
    }),
    {
      name: 'smart-eats-orders',
    }
  )
);
