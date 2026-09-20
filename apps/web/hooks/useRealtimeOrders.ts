'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export interface RealtimeOrderEvent {
  type:
    | 'initial'
    | 'order:created'
    | 'order:status_updated'
    | 'order:claimed'
    | 'orders:batch_updated'
    | 'orders:batch_claimed'
    | 'stock:updated'
    | 'ping';
  data: any;
  timestamp: number;
}

export function useRealtimeOrders(onNewPaidOrder?: (order: any) => void) {
  const [orders, setOrders] = useState<any[]>([]);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [lastEvent, setLastEvent] = useState<RealtimeOrderEvent | null>(null);

  const onNewPaidOrderRef = useRef(onNewPaidOrder);
  onNewPaidOrderRef.current = onNewPaidOrder;

  // Manual fallback fetch
  const fetchOrdersFallback = useCallback(async () => {
    try {
      const res = await fetch('/api/orders');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setOrders(json.data);
      }
    } catch (e) {
      console.warn('Fallback fetch failed:', e);
    }
  }, []);

  useEffect(() => {
    let eventSource: EventSource | null = null;
    let fallbackInterval: NodeJS.Timeout | null = null;
    let reconnectTimeout: NodeJS.Timeout | null = null;

    const connectSSE = () => {
      try {
        eventSource = new EventSource('/api/realtime/orders');

        eventSource.onopen = () => {
          setIsConnected(true);
          // If fallback interval is running, clear it
          if (fallbackInterval) {
            clearInterval(fallbackInterval);
            fallbackInterval = null;
          }
        };

        // Handle initial snapshot
        eventSource.addEventListener('initial', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            if (Array.isArray(parsed.data)) {
              setOrders(parsed.data);
            }
            setLastEvent(parsed);
          } catch (err) {
            console.error('Error parsing SSE initial event:', err);
          }
        });

        // Handle new order created
        eventSource.addEventListener('order:created', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            const newOrder = parsed.data;
            setOrders((prev) => {
              // Deduplicate
              const exists = prev.some((o) => o.id === newOrder.id);
              if (exists) return prev;
              return [newOrder, ...prev];
            });
            setLastEvent(parsed);

            // Trigger sound / notification callback if paid
            if (newOrder.status === 'paid' && onNewPaidOrderRef.current) {
              onNewPaidOrderRef.current(newOrder);
            }
          } catch (err) {
            console.error('Error parsing SSE order:created event:', err);
          }
        });

        // Handle order status update
        eventSource.addEventListener('order:status_updated', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            const updated = parsed.data;
            setOrders((prev) =>
              prev.map((o) => (o.id === updated.id || o.orderNumber === updated.orderNumber ? { ...o, ...updated } : o))
            );
            setLastEvent(parsed);
          } catch (err) {
            console.error('Error parsing SSE order:status_updated event:', err);
          }
        });

        // Handle order claimed by courier
        eventSource.addEventListener('order:claimed', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            const claimed = parsed.data;
            setOrders((prev) =>
              prev.map((o) => (o.id === claimed.id ? { ...o, ...claimed } : o))
            );
            setLastEvent(parsed);
          } catch (err) {
            console.error('Error parsing SSE order:claimed event:', err);
          }
        });

        // Handle batch order updates (e.g. batch blend or batch ready)
        eventSource.addEventListener('orders:batch_updated', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            const updatedBatch = parsed.data.orders as any[];
            if (Array.isArray(updatedBatch)) {
              setOrders((prev) =>
                prev.map((o) => {
                  const match = updatedBatch.find((u) => u.id === o.id || u.orderNumber === o.orderNumber);
                  return match ? { ...o, ...match } : o;
                })
              );
            }
            setLastEvent(parsed);
          } catch (err) {
            console.error('Error parsing SSE orders:batch_updated event:', err);
          }
        });

        // Handle batch orders claimed for multi-drop
        eventSource.addEventListener('orders:batch_claimed', (e: MessageEvent) => {
          try {
            const parsed = JSON.parse(e.data) as RealtimeOrderEvent;
            const claimedBatch = parsed.data.orders as any[];
            if (Array.isArray(claimedBatch)) {
              setOrders((prev) =>
                prev.map((o) => {
                  const match = claimedBatch.find((u) => u.id === o.id || u.orderNumber === o.orderNumber);
                  return match ? { ...o, ...match } : o;
                })
              );
            }
            setLastEvent(parsed);
          } catch (err) {
            console.error('Error parsing SSE orders:batch_claimed event:', err);
          }
        });

        eventSource.onerror = () => {
          setIsConnected(false);
          if (eventSource) {
            eventSource.close();
            eventSource = null;
          }

          // Start fallback polling if not already running
          if (!fallbackInterval) {
            fallbackInterval = setInterval(fetchOrdersFallback, 8000);
          }

          // Try to reconnect SSE after 3 seconds
          if (!reconnectTimeout) {
            reconnectTimeout = setTimeout(() => {
              reconnectTimeout = null;
              connectSSE();
            }, 3000);
          }
        };
      } catch (err) {
        setIsConnected(false);
        // Fallback to periodic poll if SSE is unsupported
        fetchOrdersFallback();
        fallbackInterval = setInterval(fetchOrdersFallback, 8000);
      }
    };

    connectSSE();

    return () => {
      if (eventSource) eventSource.close();
      if (fallbackInterval) clearInterval(fallbackInterval);
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
    };
  }, [fetchOrdersFallback]);

  return {
    orders,
    setOrders,
    isConnected,
    lastEvent,
    refetch: fetchOrdersFallback
  };
}
