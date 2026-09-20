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
  paymentMethod: z.enum(['visa', 'mastercard', 'paypal', 'apple_pay', 'qris']).default('visa'),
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
  status: z.enum([
    'pending',
    'paid',
    'blending',
    'ready_for_dispatch',
    'out_for_delivery',
    'delivered',
    'cancelled'
  ]),
  estimatedDeliveryTime: z.string().optional(),
  courierId: z.string().optional(),
  adminOverride: z.boolean().optional()
});

export const claimOrderSchema = z.object({
  courierId: z.string().min(1, 'Courier ID is required')
});

export const claimBatchOrdersSchema = z.object({
  orderIds: z.array(z.string()).min(1, 'At least one order ID is required'),
  courierId: z.string().min(1, 'Courier ID is required'),
  courierName: z.string().optional()
});

export const cancelOrderSchema = z.object({
  reason: z.string().optional(),
  adminOverride: z.boolean().optional().default(false)
});

export const toggleStockSchema = z.object({
  isActive: z.boolean()
});

export const productSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  categoryId: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  imageUrl: z.string(),
  calories: z.string().optional(),
  tags: z.array(z.string()).optional(),
  sizes: z.array(
    z.object({
      sizeName: z.string(),
      price: z.number().positive(),
      isDefault: z.boolean().optional(),
      isAvailable: z.boolean().optional()
    })
  ).min(1, 'At least one size is required')
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
export type ClaimOrderInput = z.infer<typeof claimOrderSchema>;
export type ClaimBatchOrdersInput = z.infer<typeof claimBatchOrdersSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type CancelOrderInput = z.infer<typeof cancelOrderSchema>;
export type ToggleStockInput = z.infer<typeof toggleStockSchema>;
