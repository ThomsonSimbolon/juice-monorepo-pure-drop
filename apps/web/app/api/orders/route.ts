import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { createOrderSchema } from '@juice/shared';
import { serverStore } from '@/lib/server-store';
import { sseBus } from '@/lib/sse-bus';

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: { product: true }
        },
        user: true
      },
      orderBy: { createdAt: 'desc' }
    });
    if (orders && orders.length > 0) {
      return NextResponse.json({ success: true, source: 'mysql', data: orders });
    }
  } catch (error) {
    // MySQL offline or unseeded, use serverStore
  }

  // Fallback to live serverStore
  return NextResponse.json({
    success: true,
    source: 'live-store',
    data: serverStore.getOrders()
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = createOrderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { items, deliveryAddress, deliveryType, paymentMethod, userId } = validation.data;

    // 1. Create in serverStore (instant live updates across KDS, Courier, Admin)
    const newLiveOrder = serverStore.createOrder({
      items,
      deliveryAddress,
      deliveryType,
      paymentMethod,
      userId
    });

    // 2. Also persist to Prisma if database is connected
    try {
      await prisma.order.create({
        data: {
          id: newLiveOrder.id,
          userId: userId || 'usr_emma_default',
          orderNumber: newLiveOrder.orderNumber,
          paymentReference: newLiveOrder.paymentReference,
          subtotal: newLiveOrder.subtotal,
          deliveryFee: newLiveOrder.deliveryFee,
          discount: 0,
          totalAmount: newLiveOrder.totalAmount,
          deliveryAddress,
          deliveryType,
          paymentMethod,
          paymentStatus: 'paid',
          status: 'paid',
          estimatedDeliveryTime: '20-30 min',
          items: {
            create: items.map((i) => ({
              productId: i.productId,
              sizeName: i.sizeName,
              quantity: i.quantity,
              unitPrice: i.unitPrice,
              totalPrice: i.unitPrice * i.quantity
            }))
          }
        }
      });
    } catch (dbErr) {
      // Prisma write non-blocking
    }

    // 3. Broadcast to all connected clients (KDS chime, Courier, Admin) instantly
    sseBus.broadcast('order:created', newLiveOrder);

    return NextResponse.json({
      success: true,
      source: 'live-store',
      data: newLiveOrder
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
