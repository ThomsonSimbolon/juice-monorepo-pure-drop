import { NextResponse } from 'next/server';
import { serverStore } from '@/lib/server-store';
import { bomEngine } from '@/lib/inventory-bom';
import { sseBus } from '@/lib/sse-bus';
import { prisma } from '@juice/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, orderIds, courierId, courierName, items } = body;

    if (!orderIds || !Array.isArray(orderIds) || orderIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'orderIds array is required and must not be empty.' },
        { status: 400 }
      );
    }

    // 1. ACTION: BATCH BLENDING (Barista starts batch production of multiple orders)
    if (action === 'batch_blend') {
      const updatedOrders = serverStore.batchUpdateStatus(orderIds, 'blending');

      // Auto-deduct BOM ingredients if items provided, or gather items from orders
      let deductSummary = null;
      const itemsToDeduct = items || updatedOrders.flatMap((o) =>
        (o.items || []).map((i) => ({
          productId: i.productId,
          sizeName: i.sizeName,
          quantity: i.quantity
        }))
      );

      if (itemsToDeduct.length > 0) {
        deductSummary = bomEngine.deductForOrder(itemsToDeduct);
      }

      // Sync to Prisma (best effort)
      try {
        await prisma.order.updateMany({
          where: { id: { in: orderIds } },
          data: { status: 'blending' }
        });
      } catch {}

      // Broadcast event via SSE
      sseBus.broadcast('orders:batch_updated', {
        action: 'batch_blend',
        orderIds,
        orders: updatedOrders,
        deductSummary
      });

      return NextResponse.json({
        success: true,
        action: 'batch_blend',
        count: updatedOrders.length,
        orders: updatedOrders,
        deductSummary
      });
    }

    // 2. ACTION: BATCH READY (Barista finishes batch, moves orders to ready for pickup)
    if (action === 'batch_ready') {
      const updatedOrders = serverStore.batchUpdateStatus(orderIds, 'ready_for_dispatch');

      try {
        await prisma.order.updateMany({
          where: { id: { in: orderIds } },
          data: { status: 'ready_for_dispatch' }
        });
      } catch {}

      sseBus.broadcast('orders:batch_updated', {
        action: 'batch_ready',
        orderIds,
        orders: updatedOrders
      });

      return NextResponse.json({
        success: true,
        action: 'batch_ready',
        count: updatedOrders.length,
        orders: updatedOrders
      });
    }

    // 3. ACTION: BATCH CLAIM (Courier claims 2-4 orders for multi-drop delivery trip)
    if (action === 'batch_claim') {
      if (!courierId) {
        return NextResponse.json(
          { success: false, error: 'courierId is required for batch_claim.' },
          { status: 400 }
        );
      }

      const activeCourierName = courierName || 'Alex Rivera (Eco Cargo Bike #04)';
      const claimedOrders = serverStore.claimBatchOrders(orderIds, courierId, activeCourierName);

      try {
        await prisma.order.updateMany({
          where: { id: { in: orderIds } },
          data: {
            courierId,
            status: 'out_for_delivery',
            estimatedDeliveryTime: '15-25 min'
          }
        });
      } catch {}

      sseBus.broadcast('orders:batch_claimed', {
        courierId,
        courierName: activeCourierName,
        orderIds,
        claimedCount: claimedOrders.length,
        orders: claimedOrders
      });

      return NextResponse.json({
        success: true,
        action: 'batch_claim',
        count: claimedOrders.length,
        orders: claimedOrders
      });
    }

    return NextResponse.json(
      { success: false, error: `Invalid action '${action}'. Expected 'batch_blend', 'batch_ready', or 'batch_claim'.` },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
