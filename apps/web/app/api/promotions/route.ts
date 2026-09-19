import { NextResponse } from 'next/server';
import { serverStore } from '@/lib/server-store';

export async function GET() {
  try {
    const coupons = serverStore.getCoupons();
    const rewardLogs = serverStore.getRewardLogs();
    return NextResponse.json({
      success: true,
      data: {
        coupons,
        rewardLogs
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newCoupon = serverStore.addCoupon(body);
    return NextResponse.json({ success: true, data: newCoupon });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'Missing coupon id' }, { status: 400 });
    }
    const updated = serverStore.toggleCouponActive(id);
    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
