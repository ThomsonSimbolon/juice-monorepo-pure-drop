import { OrderStatus, DeliveryType, PaymentMethod, PaymentStatus, Product, Order, CleansePlan } from '@juice/shared';
import { MOCK_PRODUCTS, MOCK_CLEANSE_PLANS } from '@juice/shared';

export interface LiveOrderItem {
  id: string;
  orderId: string;
  productId?: string;
  sizeName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  modifiers?: string[];
  product?: {
    id: string;
    name: string;
    imageUrl?: string;
    category?: string;
  };
}

export interface LiveOrder {
  id: string;
  orderNumber: string;
  paymentReference: string;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  deliveryAddress: string;
  deliveryType: DeliveryType;
  paymentMethod: PaymentMethod | string;
  paymentStatus: PaymentStatus | string;
  status: OrderStatus;
  estimatedDeliveryTime?: string;
  notes?: string;
  courierId?: string | null;
  courierName?: string | null;
  courierStatus?: 'Assigned' | 'Arrived' | 'Ready' | 'Delivering' | null;
  createdAt: string;
  updatedAt: string;
  user?: {
    fullName: string;
    email: string;
    phone?: string;
  };
  items: LiveOrderItem[];
}

export interface LiveSubscription {
  id: string;
  customerName: string;
  email: string;
  planType: 'weekly' | 'monthly';
  packTitle: string;
  priceRate: number;
  discountPercentage: number;
  status: 'active' | 'paused' | 'cancelled';
  renewalDay: string;
  nextBillingDate: string;
  createdAt: string;
}

export interface LiveCoupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minSpend: number;
  expiryDate: string;
  quota: number;
  claimedCount: number;
  isActive: boolean;
}

export interface LiveRewardLog {
  id: string;
  customerName: string;
  pointsDelta: number;
  reason: string;
  createdAt: string;
}

// Global server-side singleton state
class ServerStore {
  private orders: LiveOrder[] = [];
  private products: Product[] = [];
  private subscriptions: LiveSubscription[] = [];
  private coupons: LiveCoupon[] = [];
  private rewardLogs: LiveRewardLog[] = [];

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // Clone products from mock catalog
    this.products = JSON.parse(JSON.stringify(MOCK_PRODUCTS));

    // Seed realistic initial orders across 3 stages
    const now = Date.now();
    this.orders = [
      {
        id: 'ord_8824',
        orderNumber: 'JS-8824',
        paymentReference: 'ch_qris_98421b',
        subtotal: 145000,
        deliveryFee: 10000,
        discount: 0,
        totalAmount: 155000,
        deliveryAddress: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
        deliveryType: 'asap',
        paymentMethod: 'qris',
        paymentStatus: 'paid',
        status: 'paid',
        estimatedDeliveryTime: '20-30 min',
        createdAt: new Date(now - 75000).toISOString(),
        updatedAt: new Date(now - 75000).toISOString(),
        user: { fullName: 'Emma J.', email: 'emma.wellness@example.com', phone: '+62 812-2345-6789' },
        items: [
          {
            id: 'item_1',
            orderId: 'ord_8824',
            productId: 'prod_golden_glow',
            sizeName: '16 oz',
            quantity: 2,
            unitPrice: 45000,
            totalPrice: 90000,
            product: { id: 'prod_golden_glow', name: 'Tropical Sun Juice' }
          },
          {
            id: 'item_2',
            orderId: 'ord_8824',
            productId: 'prod_acai_power',
            sizeName: '20 oz',
            quantity: 1,
            unitPrice: 55000,
            totalPrice: 55000,
            modifiers: ['Less Ice'],
            product: { id: 'prod_acai_power', name: 'Peanut Power Protein' }
          }
        ]
      },
      {
        id: 'ord_8821',
        orderNumber: 'JS-8821',
        paymentReference: 'ch_qris_88217f',
        subtotal: 95000,
        deliveryFee: 10000,
        discount: 0,
        totalAmount: 105000,
        deliveryAddress: 'Jl. Sudirman Kav. 52-53, SCBD, Jakarta Selatan',
        deliveryType: 'asap',
        paymentMethod: 'qris',
        paymentStatus: 'paid',
        status: 'blending',
        estimatedDeliveryTime: '15-25 min',
        createdAt: new Date(now - 435000).toISOString(), // > 7 mins ago (Over SLA)
        updatedAt: new Date(now - 200000).toISOString(),
        user: { fullName: 'David Kim', email: 'david@example.com', phone: '+62 813-3456-7890' },
        items: [
          {
            id: 'item_3',
            orderId: 'ord_8821',
            productId: 'prod_green_vitality',
            sizeName: '20 oz',
            quantity: 1,
            unitPrice: 50000,
            totalPrice: 50000,
            modifiers: ['Extra Ginger', 'No Ice'],
            product: { id: 'prod_green_vitality', name: 'Green Glow Detox' }
          },
          {
            id: 'item_4',
            orderId: 'ord_8821',
            productId: 'prod_acai_power',
            sizeName: '16 oz',
            quantity: 1,
            unitPrice: 45000,
            totalPrice: 45000,
            product: { id: 'prod_acai_power', name: 'Berry Blast Antioxidant' }
          }
        ]
      },
      {
        id: 'ord_8819',
        orderNumber: 'JS-8819',
        paymentReference: 'ch_gopay_198234',
        subtotal: 90000,
        deliveryFee: 10000,
        discount: 0,
        totalAmount: 100000,
        deliveryAddress: 'Jl. Gunawarman No. 18, Jakarta Selatan',
        deliveryType: 'asap',
        paymentMethod: 'gopay',
        paymentStatus: 'paid',
        status: 'ready_for_dispatch',
        courierId: 'courier_budi_01',
        courierName: 'Budi',
        courierStatus: 'Ready',
        estimatedDeliveryTime: '10-15 min',
        createdAt: new Date(now - 200000).toISOString(),
        updatedAt: new Date(now - 60000).toISOString(),
        user: { fullName: 'Jessica P.', email: 'jessica@example.com', phone: '+62 815-5678-9012' },
        items: [
          {
            id: 'item_5',
            orderId: 'ord_8819',
            productId: 'prod_acai_power',
            sizeName: '16 oz',
            quantity: 2,
            unitPrice: 45000,
            totalPrice: 90000,
            product: { id: 'prod_acai_power', name: 'Berry Blast Antioxidant' }
          }
        ]
      }
    ];

    // Seed subscriptions
    this.subscriptions = [
      {
        id: 'sub_001',
        customerName: 'Emma Watson',
        email: 'emma.wellness@example.com',
        planType: 'weekly',
        packTitle: 'Weekly Smoothie Club (6 Bottles)',
        priceRate: 240000,
        discountPercentage: 10,
        status: 'active',
        renewalDay: 'Monday',
        nextBillingDate: '2026-09-22',
        createdAt: '2026-08-01'
      },
      {
        id: 'sub_002',
        customerName: 'Marcus Thorne',
        email: 'marcus.fit@example.com',
        planType: 'weekly',
        packTitle: 'Dawn Alkaline Green Detox',
        priceRate: 290000,
        discountPercentage: 10,
        status: 'active',
        renewalDay: 'Wednesday',
        nextBillingDate: '2026-09-24',
        createdAt: '2026-08-15'
      },
      {
        id: 'sub_003',
        customerName: 'Liam Gallagher',
        email: 'liam@example.com',
        planType: 'monthly',
        packTitle: '30-Day Total Gut Reset Program',
        priceRate: 990000,
        discountPercentage: 15,
        status: 'paused',
        renewalDay: '1st of Month',
        nextBillingDate: '2026-10-01',
        createdAt: '2026-07-20'
      }
    ];

    // Seed coupons
    this.coupons = [
      {
        id: 'c1',
        code: 'PURERESET15',
        type: 'percentage',
        value: 15,
        minSpend: 100000,
        expiryDate: '2026-10-31',
        quota: 500,
        claimedCount: 242,
        isActive: true
      },
      {
        id: 'c2',
        code: 'DETOX25K',
        type: 'fixed',
        value: 25000,
        minSpend: 150000,
        expiryDate: '2026-11-15',
        quota: 200,
        claimedCount: 88,
        isActive: true
      }
    ];

    // Seed reward logs
    this.rewardLogs = [
      {
        id: 'rl_1',
        customerName: 'Emma Watson',
        pointsDelta: 155,
        reason: 'Pemesanan #JS-8824 (+Rp 155.000 GMV)',
        createdAt: new Date(now - 75000).toISOString()
      },
      {
        id: 'rl_2',
        customerName: 'Alex Mercer',
        pointsDelta: 799,
        reason: 'Pemesanan Paket Cleanse #JS-8823 (+Rp 799.000)',
        createdAt: new Date(now - 3600000).toISOString()
      }
    ];
  }

  // --- ORDER METHODS ---
  public getOrders(): LiveOrder[] {
    return this.orders;
  }

  public getOrderById(id: string): LiveOrder | undefined {
    return this.orders.find((o) => o.id === id || o.orderNumber === id);
  }

  public createOrder(payload: {
    items: { productId: string; sizeName: string; quantity: number; unitPrice: number; name?: string }[];
    deliveryAddress: string;
    deliveryType?: DeliveryType;
    paymentMethod?: string;
    userId?: string;
    notes?: string;
  }): LiveOrder {
    const orderNumber = `JS-${Math.floor(1000 + Math.random() * 9000)}`;
    const subtotal = payload.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const deliveryFee = 10000;
    const totalAmount = subtotal + deliveryFee;
    const now = new Date().toISOString();

    const newOrder: LiveOrder = {
      id: `ord_${Date.now()}`,
      orderNumber,
      paymentReference: `ch_${payload.paymentMethod || 'qris'}_${Math.random().toString(36).substring(2, 9)}`,
      subtotal,
      deliveryFee,
      discount: 0,
      totalAmount,
      deliveryAddress: payload.deliveryAddress,
      deliveryType: payload.deliveryType || 'asap',
      paymentMethod: payload.paymentMethod || 'qris',
      paymentStatus: 'paid',
      status: 'paid', // Enters Kitchen KDS immediately as paid
      estimatedDeliveryTime: '20-30 min',
      notes: payload.notes,
      createdAt: now,
      updatedAt: now,
      user: {
        fullName: 'Emma Watson',
        email: 'emma.wellness@example.com',
        phone: '+62 812-2345-6789'
      },
      items: payload.items.map((i, idx) => ({
        id: `item_${Date.now()}_${idx}`,
        orderId: `ord_${Date.now()}`,
        productId: i.productId,
        sizeName: i.sizeName,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        totalPrice: i.unitPrice * i.quantity,
        product: {
          id: i.productId,
          name: i.name || 'Cold-Pressed Botanical'
        }
      }))
    };

    // Prepend so latest appears first
    this.orders.unshift(newOrder);

    // Append reward points log (+1 pt per Rp 1.000)
    const pts = Math.floor(Number(totalAmount || 0) / 1000);
    this.rewardLogs.unshift({
      id: `rl_${Date.now()}`,
      customerName: newOrder.user?.fullName || 'Customer',
      pointsDelta: pts,
      reason: `Pemesanan #${newOrder.orderNumber} (+Rp ${Number(totalAmount || 0).toLocaleString('id-ID')} GMV)`,
      createdAt: now
    });

    return newOrder;
  }

  public updateOrder(
    id: string,
    data: {
      status?: OrderStatus;
      paymentStatus?: PaymentStatus | string;
      courierId?: string | null;
      courierName?: string | null;
      courierStatus?: 'Assigned' | 'Arrived' | 'Ready' | 'Delivering' | null;
    }
  ): LiveOrder | undefined {
    const order = this.orders.find((o) => o.id === id || o.orderNumber === id);
    if (!order) return undefined;

    if (data.status) order.status = data.status;
    if (data.paymentStatus) order.paymentStatus = data.paymentStatus;
    if (data.courierId !== undefined) order.courierId = data.courierId;
    if (data.courierName !== undefined) order.courierName = data.courierName;
    if (data.courierStatus !== undefined) order.courierStatus = data.courierStatus;
    order.updatedAt = new Date().toISOString();

    return order;
  }

  public claimOrder(orderId: string, courierId: string, courierName: string): LiveOrder | null {
    const order = this.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
    if (!order) return null;

    // Atomic race condition check: can only claim if courierId is empty and ready_for_dispatch
    if (order.status !== 'ready_for_dispatch') return null;

    order.courierId = courierId;
    order.courierName = courierName;
    order.courierStatus = 'Delivering';
    order.status = 'out_for_delivery';
    order.updatedAt = new Date().toISOString();

    return order;
  }

  public claimBatchOrders(orderIds: string[], courierId: string, courierName: string): LiveOrder[] {
    const claimed: LiveOrder[] = [];
    for (const id of orderIds) {
      const order = this.claimOrder(id, courierId, courierName);
      if (order) claimed.push(order);
    }
    return claimed;
  }

  public batchUpdateStatus(orderIds: string[], status: OrderStatus): LiveOrder[] {
    const updatedList: LiveOrder[] = [];
    for (const id of orderIds) {
      const order = this.updateOrder(id, { status });
      if (order) updatedList.push(order);
    }
    return updatedList;
  }

  // --- PRODUCTS METHODS ---
  public getProducts(): Product[] {
    return this.products;
  }

  public toggleProductActive(productId: string): boolean {
    const p = this.products.find((prod) => prod.id === productId);
    if (!p) return false;
    p.isActive = !p.isActive;
    return p.isActive;
  }

  public toggleSizeAvailable(productId: string, sizeName: string): boolean {
    const p = this.products.find((prod) => prod.id === productId);
    if (!p) return false;
    const size = p.sizes.find((s) => s.sizeName === sizeName);
    if (!size) return false;
    size.isAvailable = size.isAvailable === undefined ? false : !size.isAvailable;
    return size.isAvailable;
  }

  public updateSizePrice(productId: string, sizeName: string, price: number): boolean {
    const p = this.products.find((prod) => prod.id === productId);
    if (!p) return false;
    const size = p.sizes.find((s) => s.sizeName === sizeName);
    if (!size) return false;
    size.price = price;
    return true;
  }

  public addProduct(product: Product): Product {
    this.products.unshift(product);
    return product;
  }

  // --- SUBSCRIPTIONS METHODS ---
  public getSubscriptions(): LiveSubscription[] {
    return this.subscriptions;
  }

  public updateSubscriptionStatus(id: string, status: 'active' | 'paused' | 'cancelled'): boolean {
    const sub = this.subscriptions.find((s) => s.id === id);
    if (!sub) return false;
    sub.status = status;
    return true;
  }

  // --- PROMOTIONS METHODS ---
  public getCoupons(): LiveCoupon[] {
    return this.coupons;
  }

  public addCoupon(coupon: LiveCoupon): LiveCoupon {
    this.coupons.unshift(coupon);
    return coupon;
  }

  public toggleCouponActive(id: string): boolean {
    const c = this.coupons.find((coup) => coup.id === id);
    if (!c) return false;
    c.isActive = !c.isActive;
    return c.isActive;
  }

  public getRewardLogs(): LiveRewardLog[] {
    return this.rewardLogs;
  }

  public creditOrderReward(orderNumber: string, customerName: string, amount: number): number {
    const pts = Math.floor(amount * 10);
    this.rewardLogs.unshift({
      id: `rl_${Date.now()}`,
      customerName: customerName || 'Emma Watson',
      pointsDelta: pts,
      reason: `Penyelesaian Pesanan #${orderNumber} (+$${amount.toFixed(2)} GMV)`,
      createdAt: new Date().toISOString()
    });
    return pts;
  }

  public redeemRewardPoints(customerName: string, points: number, reason: string): boolean {
    this.rewardLogs.unshift({
      id: `rl_${Date.now()}`,
      customerName: customerName || 'Emma Watson',
      pointsDelta: -Math.abs(points),
      reason,
      createdAt: new Date().toISOString()
    });
    return true;
  }
}

// Global server singleton to preserve state across hot reloads and server requests
declare global {
  var __globalServerStore: ServerStore | undefined;
}

export const serverStore: ServerStore =
  globalThis.__globalServerStore || (globalThis.__globalServerStore = new ServerStore());
