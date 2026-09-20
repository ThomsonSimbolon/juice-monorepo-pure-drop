import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { updateOrderStatusSchema, calculateRewardPoints } from '@juice/shared';
import { serverStore } from '@/lib/server-store';
import { sseBus } from '@/lib/sse-bus';
import { bomEngine } from '@/lib/inventory-bom';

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

      // Bill of Materials (BOM) Auto-Deduction upon barista starting blending
      if (status === 'blending' && liveOrder.status !== 'blending') {
        const bomResult = bomEngine.deductForOrder(liveOrder.items || []);
        if (bomResult.warnings.length > 0) {
          sseBus.broadcast('stock:updated', { warnings: bomResult.warnings });
        }
      }

      const updatedLive = serverStore.updateOrder(params.id, {
        status: status as any,
        paymentStatus: status === 'cancelled' ? 'refunded' : undefined,
        courierId: courierId || undefined,
        courierName: courierId ? 'Budi (Motorbike #1)' : undefined
      });

      // Credit reward points (Rp 1.000 = 1 point) upon delivery completion
      if (status === 'delivered') {
        const amount = Number(liveOrder.totalAmount || 0);
        serverStore.creditOrderReward(liveOrder.orderNumber, liveOrder.user?.fullName || 'Customer', amount);
      }

      // 2. Also try update in Prisma with atomic transaction for reward points
      try {
        if (status === 'delivered') {
          const dbOrder = await prisma.order.findUnique({ where: { id: params.id } });
          if (dbOrder) {
            const points = calculateRewardPoints(Number(dbOrder.totalAmount));
            await prisma.$transaction([
              prisma.order.update({
                where: { id: params.id },
                data: {
                  status: 'delivered',
                  estimatedDeliveryTime: 'Delivered',
                  ...(courierId && { courierId })
                }
              }),
              prisma.user.update({
                where: { id: dbOrder.userId },
                data: { rewardPoints: { increment: points } }
              }),
              prisma.rewardLog.create({
                data: {
                  userId: dbOrder.userId,
                  pointsDelta: points,
                  reason: `Penyelesaian Pesanan #${dbOrder.orderNumber} (+$${Number(dbOrder.totalAmount).toFixed(2)} GMV)`
                }
              })
            ]);
          }
        } else {
          await prisma.order.update({
            where: { id: params.id },
            data: {
              status: status as any,
              ...(estimatedDeliveryTime && { estimatedDeliveryTime }),
              ...(courierId && { courierId })
            }
          });
        }
      } catch (e) {}

      // Broadcast real-time status update to KDS, Courier, and Customer
      sseBus.broadcast('order:status_updated', updatedLive);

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

      if (status === 'delivered') {
        const points = calculateRewardPoints(Number(existingOrder.totalAmount));
        const [updated] = await prisma.$transaction([
          prisma.order.update({
            where: { id: params.id },
            data: {
              status: 'delivered',
              estimatedDeliveryTime: 'Delivered',
              ...(courierId && { courierId })
            }
          }),
          prisma.user.update({
            where: { id: existingOrder.userId },
            data: { rewardPoints: { increment: points } }
          }),
          prisma.rewardLog.create({
            data: {
              userId: existingOrder.userId,
              pointsDelta: points,
              reason: `Penyelesaian Pesanan #${existingOrder.orderNumber} (+$${Number(existingOrder.totalAmount).toFixed(2)} GMV)`
            }
          })
        ]);

        sseBus.broadcast('order:status_updated', updated);
        return NextResponse.json({ success: true, source: 'mysql', data: updated });
      }

      const updated = await prisma.order.update({
        where: { id: params.id },
        data: {
          status: status as any,
          ...(estimatedDeliveryTime && { estimatedDeliveryTime }),
          ...(courierId && { courierId })
        }
      });

      sseBus.broadcast('order:status_updated', updated);
      return NextResponse.json({ success: true, source: 'mysql', data: updated });
    } catch (e: any) {
      return NextResponse.json({ success: false, error: e.message }, { status: 500 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
