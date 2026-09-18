import { z } from 'zod';

export const cartItemSchema = z.object({
  id: z.string(),
  productId: z.string(),
  name: z.string(),
  size: z.string(),
  price: z.number().positive(),
  quantity: z.number().int().positive(),
  imageUrl: z.string().url().or(z.string()),
  calories: z.string().nullable().optional()
});

export const createOrderSchema = z.object({
  userId: z.string().optional(),
  deliveryAddress: z.string().min(5, 'Delivery address is required'),
  deliveryType: z.enum(['asap', 'scheduled']).default('asap'),
  paymentMethod: z.enum(['visa', 'paypal', 'apple_pay', 'qris']).default('visa'),
  promoCode: z.string().optional(),
  items: z.array(
    z.object({
      productId: z.string(),
      sizeName: z.string(),
      quantity: z.number().int().positive(),
      unitPrice: z.number().positive()
    })
  ).min(1, 'Order must contain at least one item')
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'blending', 'out_for_delivery', 'delivered', 'cancelled']),
  estimatedDeliveryTime: z.string().optional()
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
