import { NextResponse } from 'next/server';
import { serverStore } from '@/lib/server-store';

export async function GET() {
  try {
    const subs = serverStore.getSubscriptions();
    return NextResponse.json({ success: true, data: subs });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const updated = serverStore.updateSubscriptionStatus(id, status);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Subscription not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
