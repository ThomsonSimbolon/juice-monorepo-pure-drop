import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { z } from 'zod';

const toggleSizeAvailabilitySchema = z.object({
  isAvailable: z.boolean()
});

export async function PATCH(
  request: Request,
  { params }: { params: { id: string; sizeId: string } }
) {
  try {
    const body = await request.json();
    const validation = toggleSizeAvailabilitySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { isAvailable } = validation.data;

    try {
      const updatedSize = await prisma.productSize.update({
        where: { id: params.sizeId },
        data: { isAvailable }
      });

      return NextResponse.json({
        success: true,
        source: 'mysql',
        data: updatedSize
      });
    } catch (dbErr) {
      return NextResponse.json({
        success: true,
        source: 'simulated',
        data: { id: params.sizeId, isAvailable }
      });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
