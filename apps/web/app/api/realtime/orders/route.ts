import { NextRequest } from 'next/server';
import { sseBus } from '@/lib/sse-bus';
import { serverStore } from '@/lib/server-store';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      // 1. Register client to global SSE bus
      sseBus.register(controller);

      // 2. Send initial snapshot of all orders immediately upon connecting
      const initialOrders = serverStore.getOrders();
      const initialMessage = {
        type: 'initial',
        data: initialOrders,
        timestamp: Date.now()
      };
      const initialPayload = `event: initial\ndata: ${JSON.stringify(initialMessage)}\n\n`;
      controller.enqueue(encoder.encode(initialPayload));

      // 3. Handle client disconnection
      request.signal.addEventListener('abort', () => {
        sseBus.unregister(controller);
        try {
          controller.close();
        } catch {}
      });
    },
    cancel(controller) {
      sseBus.unregister(controller);
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no' // Prevent Nginx reverse proxy from buffering SSE
    }
  });
}
