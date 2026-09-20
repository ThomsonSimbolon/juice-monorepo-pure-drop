import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { z } from 'zod';
import { serverStore } from '@/lib/server-store';

const redeemSchema = z.object({
  userId: z.string().optional().default('usr_emma_default'),
  customerName: z.string().optional().default('Emma Watson'),
  pointsToRedeem: z.number().int().positive('Poin harus bernilai positif'),
  voucherCode: z.string().min(1, 'Kode voucher diperlukan'),
  voucherTitle: z.string().min(1, 'Nama voucer diperlukan')
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = redeemSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { userId, customerName, pointsToRedeem, voucherCode, voucherTitle } = validation.data;

    // 1. Try atomic database transaction if Prisma is online
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId }
      });

      if (user) {
        if (user.rewardPoints < pointsToRedeem) {
          return NextResponse.json(
            {
              success: false,
              error: `Saldo poin tidak mencukupi. Anda memiliki ${user.rewardPoints} poin, butuh ${pointsToRedeem} poin.`
            },
            { status: 400 }
          );
        }

        const [updatedUser, log] = await prisma.$transaction([
          prisma.user.update({
            where: { id: userId },
            data: { rewardPoints: { decrement: pointsToRedeem } }
          }),
          prisma.rewardLog.create({
            data: {
              userId,
              pointsDelta: -pointsToRedeem,
              reason: `Penukaran Voucer ${voucherTitle} (${voucherCode})`
            }
          })
        ]);

        serverStore.redeemRewardPoints(
          customerName,
          pointsToRedeem,
          `Penukaran Voucer ${voucherTitle} (${voucherCode})`
        );

        return NextResponse.json({
          success: true,
          source: 'mysql',
          message: `Berhasil menukarkan ${pointsToRedeem} poin untuk ${voucherTitle}.`,
          remainingPoints: updatedUser.rewardPoints,
          voucherCode
        });
      }
    } catch (dbErr) {
      console.warn('Prisma offline, executing in serverStore fallback');
    }

    // 2. ServerStore fallback
    serverStore.redeemRewardPoints(
      customerName,
      pointsToRedeem,
      `Penukaran Voucer ${voucherTitle} (${voucherCode})`
    );

    return NextResponse.json({
      success: true,
      source: 'live-store',
      message: `Berhasil menukarkan ${pointsToRedeem} poin untuk ${voucherTitle}.`,
      voucherCode
    });
  } catch (err: any) {
    console.error('Redeem reward points error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
