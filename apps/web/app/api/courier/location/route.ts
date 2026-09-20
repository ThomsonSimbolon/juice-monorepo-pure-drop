import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sseBus } from '@/lib/sse-bus';

const courierLocationSchema = z.object({
  orderId: z.string().optional().default('ord_8821'),
  courierId: z.string().optional().default('usr_courier_alex'),
  courierName: z.string().optional().default('Alex Rivera'),
  lat: z.number(),
  lng: z.number(),
  speedKmh: z.number().optional().default(20),
  headingDeg: z.number().optional().default(90),
  etaMinutes: z.number().optional().default(15),
  distanceMiles: z.number().optional().default(1.0)
});

// In-memory latest location cache
const latestCourierLocations: Record<string, any> = {};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = courierLocationSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const locationData = {
      ...validation.data,
      updatedAt: Date.now()
    };

    // Cache latest location per courier
    latestCourierLocations[locationData.courierId] = locationData;

    // Broadcast real-time location via SSE stream to customer order tracker
    sseBus.broadcast('courier:location' as any, locationData);

    return NextResponse.json({
      success: true,
      data: locationData
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    data: latestCourierLocations
  });
}
