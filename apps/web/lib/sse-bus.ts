/**
 * Server-Sent Events (SSE) Pub/Sub Bus for Real-Time Multiplatform Sync
 */

export interface SSEEventMessage {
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

type ClientController = ReadableStreamDefaultController<Uint8Array>;

class SSEBus {
  private clients: Set<ClientController> = new Set();
  private heartbeatTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.startHeartbeat();
  }

  private startHeartbeat() {
    if (this.heartbeatTimer) return;
    // Send a heartbeat ping every 15s to keep connections alive through proxies
    this.heartbeatTimer = setInterval(() => {
      this.broadcast('ping', { ok: true });
    }, 15000);
  }

  public register(controller: ClientController) {
    this.clients.add(controller);
  }

  public unregister(controller: ClientController) {
    this.clients.delete(controller);
  }

  public getClientCount(): number {
    return this.clients.size;
  }

  /**
   * Broadcast an event message to all connected clients.
   */
  public broadcast(type: SSEEventMessage['type'], data: any) {
    const message: SSEEventMessage = {
      type,
      data,
      timestamp: Date.now()
    };

    const payload = `event: ${type}\ndata: ${JSON.stringify(message)}\n\n`;
    const encoded = new TextEncoder().encode(payload);

    const deadClients: ClientController[] = [];

    this.clients.forEach((controller) => {
      try {
        controller.enqueue(encoded);
      } catch (err) {
        deadClients.push(controller);
      }
    });

    // Clean up closed or broken client connections
    deadClients.forEach((dead) => {
      this.clients.delete(dead);
    });
  }
}

// Global singleton instance
const globalForSSE = globalThis as unknown as { sseBus?: SSEBus };
export const sseBus = globalForSSE.sseBus || new SSEBus();
if (process.env.NODE_ENV !== 'production') {
  globalForSSE.sseBus = sseBus;
}
