import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { updateOrderStatusSchema } from '@juice/shared';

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

    const { status, estimatedDeliveryTime } = validation.data;

    try {
      const updated = await prisma.order.update({
        where: { id: params.id },
        data: {
          status: status as any,
          ...(estimatedDeliveryTime && { estimatedDeliveryTime })
        }
      });
      return NextResponse.json({ success: true, source: 'mysql', data: updated });
    } catch (dbErr) {
      return NextResponse.json({
        success: true,
        source: 'simulated',
        data: { id: params.id, status, estimatedDeliveryTime }
      });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
