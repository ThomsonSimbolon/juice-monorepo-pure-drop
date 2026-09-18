import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { createOrderSchema } from '@juice/shared';

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: {
          include: { product: true }
        },
        user: true
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, source: 'mysql', data: orders });
  } catch (error) {
    console.warn('MySQL not reachable, serving sample order');
    return NextResponse.json({
      success: true,
      source: 'mock',
      data: [
        {
          id: 'ord_sample_8821',
          orderNumber: 'JS-8821',
          subtotal: 13.00,
          deliveryFee: 2.50,
          discount: 0.00,
          totalAmount: 15.50,
          deliveryAddress: '742 Evergreen Terrace, Beverly Hills, CA 90210',
          deliveryType: 'asap',
          paymentMethod: 'apple_pay',
          paymentStatus: 'paid',
          status: 'blending',
          estimatedDeliveryTime: '20-30 min',
          createdAt: new Date().toISOString(),
          items: [
            {
              id: 'ord_item_1',
              sizeName: '16 oz',
              quantity: 2,
              unitPrice: 6.50,
              totalPrice: 13.00,
              product: {
                name: 'Green Vitality Juice',
                imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc'
              }
            }
          ]
        }
      ]
    });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = createOrderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { items, deliveryAddress, deliveryType, paymentMethod } = validation.data;
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const deliveryFee = 2.50;
    const totalAmount = subtotal + deliveryFee;
    const orderNumber = `JS-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const newOrder = await prisma.order.create({
        data: {
          userId: validation.data.userId || 'usr_emma_default',
          orderNumber,
          subtotal,
          deliveryFee,
          discount: 0,
          totalAmount,
          deliveryAddress,
          deliveryType,
          paymentMethod,
          paymentStatus: 'paid',
          status: 'pending',
          estimatedDeliveryTime: '20-30 min',
          items: {
            create: items.map((i) => ({
              productId: i.productId,
              sizeName: i.sizeName,
              quantity: i.quantity,
              unitPrice: i.unitPrice,
              totalPrice: i.unitPrice * i.quantity
            }))
          }
        },
        include: { items: true }
      });

      return NextResponse.json({ success: true, source: 'mysql', data: newOrder });
    } catch (dbErr) {
      console.warn('MySQL not reachable, returning simulated placed order');
      return NextResponse.json({
        success: true,
        source: 'simulated',
        data: {
          id: `ord_${Date.now()}`,
          orderNumber,
          subtotal,
          deliveryFee,
          totalAmount,
          deliveryAddress,
          deliveryType,
          paymentMethod,
          status: 'pending',
          estimatedDeliveryTime: '20-30 min'
        }
      });
    }
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
