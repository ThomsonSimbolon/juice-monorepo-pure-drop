import { NextResponse } from 'next/server';
import { prisma } from '@juice/db';
import { MOCK_PRODUCTS } from '@juice/shared';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');

  try {
    // Try fetching from MySQL database via Prisma
    const where: any = { isActive: true };
    if (category && category !== 'all') {
      where.category = { slug: category };
    }
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } }
      ];
    }

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        sizes: true
      },
      orderBy: { createdAt: 'desc' }
    });

    if (products && products.length > 0) {
      return NextResponse.json({ success: true, source: 'mysql', data: products });
    }
  } catch (error) {
    console.warn('MySQL not reachable, serving fallback catalog data');
  }

  // Graceful fallback to shared catalog data
  let filtered = MOCK_PRODUCTS;
  if (category && category !== 'all') {
    filtered = filtered.filter((p) => p.categoryId?.includes(category));
  }
  if (search) {
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
  }

  return NextResponse.json({ success: true, source: 'mock_fallback', data: filtered });
}
