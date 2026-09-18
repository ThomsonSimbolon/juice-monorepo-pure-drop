import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { MOCK_CLEANSE_PLANS } from '@juice/shared';

export async function GET() {
  try {
    const plans = await prisma.cleansePlan.findMany({
      where: { isActive: true },
      orderBy: { durationDays: 'asc' }
    });
    if (plans && plans.length > 0) {
      return NextResponse.json({ success: true, source: 'mysql', data: plans });
    }
  } catch (error) {
    console.warn('MySQL not reachable, serving fallback cleanse plans');
  }

  return NextResponse.json({ success: true, source: 'mock_fallback', data: MOCK_CLEANSE_PLANS });
}
