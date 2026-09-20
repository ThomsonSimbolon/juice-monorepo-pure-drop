import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { claimOrderSchema } from '@juice/shared';
import { serverStore } from '@/lib/server-store';
import { sseBus } from '@/lib/sse-bus';

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const validation = claimOrderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { courierId } = validation.data;
    const courierName = (body as any).courierName || 'Courier Driver';

    // 1. If order exists in serverStore, prioritize live store atomic claim
    const liveOrder = serverStore.getOrderById(params.id);
    if (liveOrder) {
      if (liveOrder.status !== 'ready_for_dispatch') {
        return NextResponse.json(
          {
            success: false,
            error: `Dispatch Conflict: Status pesanan adalah '${liveOrder.status}', harus 'ready_for_dispatch' untuk dapat dijemput kurir.`
          },
          { status: 409 }
        );
      }

      if (liveOrder.courierId && liveOrder.courierId !== courierId) {
        return NextResponse.json(
          {
            success: false,
            error: `Dispatch Conflict: Pesanan ini sudah diambil oleh kurir lain (${liveOrder.courierName || liveOrder.courierId}).`
          },
          { status: 409 }
        );
      }

      const updated = serverStore.claimOrder(params.id, courierId, courierName);

      // Best effort mirror to Prisma if DB is running
      try {
        await prisma.order.update({
          where: { id: params.id },
          data: {
            courierId,
            status: 'out_for_delivery',
            estimatedDeliveryTime: '15-20 min'
          }
        });
      } catch (e) {}

      // Broadcast order claimed event via SSE
      sseBus.broadcast('order:claimed', updated);

      return NextResponse.json({
        success: true,
        source: 'live_store',
        data: updated
      });
    }

    // 2. Otherwise try Prisma atomic updateMany
    try {
      const claimResult = await prisma.order.updateMany({
        where: {
          id: params.id,
          courierId: null,
          status: 'ready_for_dispatch'
        },
        data: {
          courierId,
          status: 'out_for_delivery',
          estimatedDeliveryTime: '15-20 min'
        }
      });

      if (claimResult.count === 0) {
        return NextResponse.json(
          {
            success: false,
            error:
              'Dispatch Conflict: Pesanan ini telah diambil oleh kurir lain atau belum siap dijemput.'
          },
          { status: 409 }
        );
      }

      const updatedOrder = await prisma.order.findUnique({
        where: { id: params.id },
        include: {
          items: { include: { product: true } },
          user: true,
          courier: true
        }
      });

      return NextResponse.json({
        success: true,
        source: 'mysql_atomic',
        data: updatedOrder
      });
    } catch (dbErr: any) {
      return NextResponse.json({ success: false, error: dbErr.message }, { status: 500 });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
