import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { updateOrderStatusSchema, calculateRewardPoints } from '@juice/shared';
import { serverStore } from '@/lib/server-store';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const order = serverStore.getOrderById(params.id);
  if (order) {
    return NextResponse.json({ success: true, data: order });
  }

  try {
    const dbOrder = await prisma.order.findUnique({
      where: { id: params.id },
      include: { items: { include: { product: true } }, user: true }
    });
    if (dbOrder) {
      return NextResponse.json({ success: true, data: dbOrder });
    }
  } catch (err) {}

  return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validation = updateOrderStatusSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { status, estimatedDeliveryTime, courierId, adminOverride } = validation.data;

    // 1. Update in serverStore
    const liveOrder = serverStore.getOrderById(params.id);

    if (liveOrder) {
      if (status === 'cancelled') {
        const nonCancellableStates = ['blending', 'ready_for_dispatch', 'out_for_delivery', 'delivered'];
        if (nonCancellableStates.includes(liveOrder.status) && !adminOverride) {
          return NextResponse.json(
            {
              success: false,
              error:
                'Cancellation rejected: Ingredients have already been blended. Only Super Admin can override.'
            },
            { status: 403 }
          );
        }
      }

      const updatedLive = serverStore.updateOrder(params.id, {
        status: status as any,
        paymentStatus: status === 'cancelled' ? 'refunded' : undefined,
        courierId: courierId || undefined,
        courierName: courierId ? 'Budi (Motorbike #1)' : undefined
      });

      // 2. Also try update in Prisma
      try {
        await prisma.order.update({
          where: { id: params.id },
          data: {
            status: status as any,
            ...(estimatedDeliveryTime && { estimatedDeliveryTime }),
            ...(courierId && { courierId })
          }
        });
      } catch (e) {}

      return NextResponse.json({
        success: true,
        source: 'live-store',
        data: updatedLive
      });
    }

    // If not in serverStore, attempt Prisma update
    try {
      const existingOrder = await prisma.order.findUnique({
        where: { id: params.id }
      });

      if (!existingOrder) {
        return NextResponse.json({ success: false, error: 'Order not found' }, { status: 404 });
      }

      const updated = await prisma.order.update({
        where: { id: params.id },
        data: {
          status: status as any,
          ...(estimatedDeliveryTime && { estimatedDeliveryTime }),
          ...(courierId && { courierId })
        }
      });

      return NextResponse.json({ success: true, source: 'mysql', data: updated });
    } catch (e: any) {
      return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
