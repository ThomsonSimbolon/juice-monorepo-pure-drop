import { NextResponse } from 'next/server';
import { bomEngine } from '@/lib/inventory-bom';
import { sseBus } from '@/lib/sse-bus';

export async function GET() {
  try {
    const items = bomEngine.getIngredients();
    const lowStock = bomEngine.getLowStockItems();
    return NextResponse.json({
      success: true,
      data: {
        ingredients: items,
        lowStockCount: lowStock.length,
        lowStockItems: lowStock
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { ingredientId, amount } = body;

    if (!ingredientId || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { success: false, error: 'ID bahan baku dan jumlah restock valid diperlukan.' },
        { status: 400 }
      );
    }

    const ok = bomEngine.restock(ingredientId, amount);
    if (!ok) {
      return NextResponse.json(
        { success: false, error: `Bahan baku ${ingredientId} tidak ditemukan.` },
        { status: 404 }
      );
    }

    const updatedItems = bomEngine.getIngredients();
    sseBus.broadcast('stock:updated', { restocked: ingredientId, amount });

    return NextResponse.json({
      success: true,
      message: `Berhasil menambahkan stok ${amount} unit.`,
      data: updatedItems
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
