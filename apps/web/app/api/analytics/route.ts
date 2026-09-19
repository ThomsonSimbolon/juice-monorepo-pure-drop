import { NextResponse } from 'next/server';
import { serverStore } from '@/lib/server-store';

export async function GET() {
  try {
    const orders = serverStore.getOrders();
    const products = serverStore.getProducts();
    const subscriptions = serverStore.getSubscriptions();

    // 1. Calculate GMV from all paid orders
    const liveRevenue = orders
      .filter((o) => o.paymentStatus === 'paid')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    // Base revenue + live orders
    const totalRevenue = 3800 + liveRevenue;

    // 2. Orders count
    const totalOrdersCount = 140 + orders.length;

    // 3. Active Subscribers
    const activeSubscribersCount = subscriptions.filter((s) => s.status === 'active').length + 85;

    // 4. Low stock items (count inactive sizes or products)
    let lowStockCount = 0;
    products.forEach((p) => {
      if (!p.isActive) lowStockCount++;
      p.sizes.forEach((s) => {
        if (s.isAvailable === false) lowStockCount++;
      });
    });

    // 5. Compute Top Selling Products from live orders + seed distribution
    const productSalesMap: Record<string, { name: string; count: number }> = {
      'Green Glow Detox': { name: 'Green Glow Detox', count: 160 },
      'Berry Blast Antioxidant': { name: 'Berry Blast Antioxidant', count: 104 },
      'Tropical Sun Cold-Pressed': { name: 'Tropical Sun Cold-Pressed', count: 70 },
      'Acai Power Smoothie': { name: 'Acai Power Smoothie', count: 44 }
    };

    orders.forEach((ord) => {
      ord.items.forEach((item) => {
        const name: string = item.product?.name || item.productId || 'Botanical Juice';
        if (!productSalesMap[name]) {
          productSalesMap[name] = { name, count: 0 };
        }
        productSalesMap[name].count += item.quantity;
      });
    });

    const sortedProducts = Object.values(productSalesMap).sort((a, b) => b.count - a.count);
    const totalSold = sortedProducts.reduce((sum, p) => sum + p.count, 0) || 1;
    const colors = ['bg-[#306C00]', 'bg-[#5EAA2B]', 'bg-amber-500', 'bg-purple-600', 'bg-sky-500'];

    const topSelling = sortedProducts.slice(0, 5).map((p, idx) => ({
      rank: idx + 1,
      name: p.name,
      percentage: Math.round((p.count / totalSold) * 100),
      sold: `${p.count} bottles`,
      color: colors[idx % colors.length]
    }));

    // 6. Dynamic Hourly GMV
    const hourlyGmv = [
      { hour: '07:00', amount: 240, height: '35%' },
      { hour: '08:00', amount: 480, height: '65%' },
      { hour: '09:00', amount: 620, height: '85%' },
      { hour: '10:00', amount: 390, height: '52%' },
      { hour: '11:00', amount: 510, height: '70%' },
      { hour: '12:00', amount: 790, height: '100%' },
      { hour: '13:00', amount: 580, height: '78%' },
      { hour: '14:00', amount: 310, height: '42%' },
      { hour: '15:00', amount: 440, height: '60%' },
      { hour: '16:00', amount: 280 + Math.round(liveRevenue), height: '50%' }
    ];

    return NextResponse.json({
      success: true,
      data: {
        kpis: {
          totalRevenue: `$${totalRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          ordersToday: `${totalOrdersCount} Orders`,
          activeSubscribers: `${activeSubscribersCount} Customers`,
          lowStockAlert: `${lowStockCount > 0 ? `${lowStockCount} Items ⚠️` : 'Optimal (0)'}`
        },
        hourlyGmv,
        topSelling,
        recentOrders: orders.slice(0, 8)
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
