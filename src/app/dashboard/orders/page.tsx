'use client';

import { useState } from 'react';
import { ShoppingBag, Clock, CheckCircle2, Printer, ChevronRight, AlertCircle, ArrowRight } from 'lucide-react';
import { useOrderStore } from '@/features/orders/store/order.store';
import { Order, OrderStatus } from '@/features/orders/types/order.types';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function KanbanOrdersPage() {
  const { orders, updateOrderStatus } = useOrderStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const columns: { title: string; status: OrderStatus[]; color: string }[] = [
    { title: 'New Orders', status: ['PENDING'], color: 'border-orange-500/50 bg-orange-500/5' },
    { title: 'Kitchen Preparing', status: ['ACCEPTED', 'PREPARING'], color: 'border-blue-500/50 bg-blue-500/5' },
    { title: 'Ready for Pickup', status: ['READY_FOR_PICKUP'], color: 'border-amber-500/50 bg-amber-500/5' },
    { title: 'Out / Delivered', status: ['OUT_FOR_DELIVERY', 'DELIVERED'], color: 'border-emerald-500/50 bg-emerald-500/5' },
  ];

  const handleAdvanceStatus = (orderId: string, currentStatus: OrderStatus) => {
    let nextStatus: OrderStatus = 'PREPARING';
    if (currentStatus === 'PENDING') nextStatus = 'ACCEPTED';
    else if (currentStatus === 'ACCEPTED') nextStatus = 'PREPARING';
    else if (currentStatus === 'PREPARING') nextStatus = 'READY_FOR_PICKUP';
    else if (currentStatus === 'READY_FOR_PICKUP') nextStatus = 'OUT_FOR_DELIVERY';

    updateOrderStatus(orderId, nextStatus);
    toast.success(`Order #${orderId} moved to ${nextStatus}`);
  };

  const handlePrintReceipt = (orderId: string) => {
    toast.info(`Printing receipt for Order #${orderId}...`);
  };

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Live Kitchen Display (Tablet View)</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time order status board for kitchen staff</p>
        </div>

        <span className="text-xs bg-emerald-500/10 text-emerald-600 font-bold px-3 py-1.5 rounded-full border border-emerald-500/20">
          ● Auto-Sync Active
        </span>
      </div>

      {/* Kanban Board Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {columns.map((col) => {
          const colOrders = orders.filter((o) => col.status.includes(o.status));

          return (
            <div key={col.title} className={`p-4 rounded-3xl border ${col.color} space-y-4 min-h-[500px]`}>
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="font-bold text-sm">{col.title}</h3>
                <span className="bg-background text-foreground font-extrabold text-xs px-2.5 py-0.5 rounded-full shadow-xs">
                  {colOrders.length}
                </span>
              </div>

              <div className="space-y-3">
                {colOrders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="p-4 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-primary">#{order.id}</span>
                      <span className="text-muted-foreground">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-sm">{order.customerName}</h4>
                      <div className="text-xs text-muted-foreground space-y-0.5">
                        {order.items.map((i) => (
                          <div key={i.id} className="flex justify-between">
                            <span>{i.quantity}x {i.name}</span>
                            <span className="font-semibold text-foreground">${(i.price * i.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t flex items-center justify-between gap-2">
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrintReceipt(order.id);
                        }}
                      >
                        <Printer className="h-3.5 w-3.5" />
                      </Button>

                      {order.status !== 'DELIVERED' && (
                        <Button
                          size="xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAdvanceStatus(order.id, order.status);
                          }}
                          className="bg-primary text-primary-foreground font-bold text-[11px] rounded-lg"
                        >
                          Next Step <ChevronRight className="h-3 w-3 ml-0.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-bold text-lg">Order #{selectedOrder.id}</h3>
                <p className="text-xs text-muted-foreground">{selectedOrder.customerName} • {selectedOrder.customerPhone}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedOrder(null)}>
                Close
              </Button>
            </div>

            <div className="space-y-2 text-xs">
              <span className="font-bold text-muted-foreground">Items Ordered:</span>
              {selectedOrder.items.map((i) => (
                <div key={i.id} className="flex justify-between p-2 rounded-xl bg-muted/50 font-medium">
                  <span>{i.quantity}x {i.name}</span>
                  <span>${(i.price * i.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-3 flex justify-between text-sm font-extrabold">
              <span>Total Paid</span>
              <span className="text-primary">${selectedOrder.total.toFixed(2)}</span>
            </div>

            <Button
              onClick={() => {
                handlePrintReceipt(selectedOrder.id);
                setSelectedOrder(null);
              }}
              className="w-full bg-gradient-to-r from-primary to-orange-500 text-white font-bold py-2.5 rounded-xl"
            >
              <Printer className="h-4 w-4 mr-2" /> Print Kitchen Ticket
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
