/**
 * Bill of Materials (BOM) Auto-Deduction Engine for Cold-Pressed Juices & Smoothies
 */

export interface IngredientInventoryItem {
  id: string;
  name: string;
  category: 'raw_produce' | 'packaging' | 'superfood';
  unit: string;
  stock: number;
  lowThreshold: number;
  isAvailable: boolean;
}

export interface BOMRecipeRequirement {
  ingredientId: string;
  quantityPerUnit: number;
}

export interface ProductRecipe {
  productId: string;
  name: string;
  requirements: BOMRecipeRequirement[];
}

// Master Raw Ingredients & Packaging Inventory
export const INITIAL_INGREDIENTS: IngredientInventoryItem[] = [
  { id: 'ing_kale', name: 'Organic Lacinato Kale', category: 'raw_produce', unit: 'kg', stock: 24.5, lowThreshold: 5.0, isAvailable: true },
  { id: 'ing_green_apple', name: 'Granny Smith Green Apples', category: 'raw_produce', unit: 'pcs', stock: 85, lowThreshold: 15, isAvailable: true },
  { id: 'ing_ginger', name: 'Fresh Fiji Ginger Root', category: 'raw_produce', unit: 'kg', stock: 8.2, lowThreshold: 2.0, isAvailable: true },
  { id: 'ing_lemon', name: 'Organic Eureka Lemons', category: 'raw_produce', unit: 'pcs', stock: 65, lowThreshold: 12, isAvailable: true },
  { id: 'ing_orange', name: 'Valencia Juicing Oranges', category: 'raw_produce', unit: 'pcs', stock: 110, lowThreshold: 25, isAvailable: true },
  { id: 'ing_pineapple', name: 'Golden Sweet Pineapple', category: 'raw_produce', unit: 'pcs', stock: 35, lowThreshold: 8, isAvailable: true },
  { id: 'ing_acai', name: 'Brazilian Wild Acai Puree', category: 'superfood', unit: 'kg', stock: 14.0, lowThreshold: 3.0, isAvailable: true },
  { id: 'ing_blueberry', name: 'Organic Blueberries', category: 'raw_produce', unit: 'kg', stock: 11.5, lowThreshold: 2.5, isAvailable: true },
  { id: 'ing_banana', name: 'Cavendish Bananas', category: 'raw_produce', unit: 'pcs', stock: 95, lowThreshold: 20, isAvailable: true },
  { id: 'ing_almond_milk', name: 'Housemade Raw Almond Milk', category: 'superfood', unit: 'L', stock: 28.0, lowThreshold: 6.0, isAvailable: true },
  { id: 'bottle_12oz', name: '12 oz Glass Bottle & Cap', category: 'packaging', unit: 'pcs', stock: 120, lowThreshold: 30, isAvailable: true },
  { id: 'bottle_16oz', name: '16 oz Glass Bottle & Cap', category: 'packaging', unit: 'pcs', stock: 245, lowThreshold: 50, isAvailable: true },
  { id: 'bottle_20oz', name: '20 oz Glass Bottle & Cap', category: 'packaging', unit: 'pcs', stock: 175, lowThreshold: 40, isAvailable: true }
];

// Product BOM Recipes
export const PRODUCT_RECIPES: Record<string, BOMRecipeRequirement[]> = {
  // Green Vitality / Detox Green
  prod_green_vitality: [
    { ingredientId: 'ing_kale', quantityPerUnit: 0.15 },
    { ingredientId: 'ing_green_apple', quantityPerUnit: 1 },
    { ingredientId: 'ing_ginger', quantityPerUnit: 0.01 },
    { ingredientId: 'ing_lemon', quantityPerUnit: 0.5 }
  ],
  // Tropical Sun / Golden Glow
  prod_golden_glow: [
    { ingredientId: 'ing_orange', quantityPerUnit: 2 },
    { ingredientId: 'ing_pineapple', quantityPerUnit: 0.25 },
    { ingredientId: 'ing_ginger', quantityPerUnit: 0.01 }
  ],
  // Acai Power / Berry Blast
  prod_acai_power: [
    { ingredientId: 'ing_acai', quantityPerUnit: 0.1 },
    { ingredientId: 'ing_blueberry', quantityPerUnit: 0.05 },
    { ingredientId: 'ing_banana', quantityPerUnit: 1 },
    { ingredientId: 'ing_almond_milk', quantityPerUnit: 0.15 }
  ]
};

class BOMInventoryEngine {
  private ingredients: Map<string, IngredientInventoryItem> = new Map();

  constructor() {
    INITIAL_INGREDIENTS.forEach((item) => {
      this.ingredients.set(item.id, { ...item });
    });
  }

  public getIngredients(): IngredientInventoryItem[] {
    return Array.from(this.ingredients.values());
  }

  public getLowStockItems(): IngredientInventoryItem[] {
    return Array.from(this.ingredients.values()).filter(
      (item) => item.stock <= item.lowThreshold
    );
  }

  /**
   * Deducts ingredients and bottle packaging when an order starts blending.
   */
  public deductForOrder(items: Array<{ productId?: string; sizeName: string; quantity: number }>): {
    deducted: Array<{ name: string; amount: number; remaining: number }>;
    warnings: string[];
  } {
    const deductedList: Array<{ name: string; amount: number; remaining: number }> = [];
    const warnings: string[] = [];

    for (const item of items) {
      const qty = item.quantity || 1;

      // 1. Deduct packaging bottle
      let bottleId = 'bottle_16oz';
      if (item.sizeName.includes('12')) bottleId = 'bottle_12oz';
      else if (item.sizeName.includes('20')) bottleId = 'bottle_20oz';

      const bottle = this.ingredients.get(bottleId);
      if (bottle) {
        bottle.stock = Math.max(0, bottle.stock - qty);
        if (bottle.stock <= 0) bottle.isAvailable = false;
        deductedList.push({ name: bottle.name, amount: qty, remaining: bottle.stock });

        if (bottle.stock <= bottle.lowThreshold) {
          warnings.push(`Stok ${bottle.name} menipis! Sisa ${bottle.stock} pcs.`);
        }
      }

      // 2. Deduct recipe produce & superfoods
      const recipe = item.productId ? PRODUCT_RECIPES[item.productId] : null;
      if (recipe) {
        for (const req of recipe) {
          const ing = this.ingredients.get(req.ingredientId);
          if (ing) {
            const deductAmount = req.quantityPerUnit * qty;
            ing.stock = Math.max(0, Math.round((ing.stock - deductAmount) * 100) / 100);
            if (ing.stock <= 0) ing.isAvailable = false;
            deductedList.push({ name: ing.name, amount: deductAmount, remaining: ing.stock });

            if (ing.stock <= ing.lowThreshold) {
              warnings.push(`Bahan baku ${ing.name} menipis! Sisa ${ing.stock} ${ing.unit}.`);
            }
          }
        }
      }
    }

    return { deducted: deductedList, warnings };
  }

  /**
   * Restock an ingredient or packaging item (e.g. daily delivery).
   */
  public restock(ingredientId: string, amount: number): boolean {
    const item = this.ingredients.get(ingredientId);
    if (!item) return false;
    item.stock += amount;
    item.isAvailable = item.stock > 0;
    return true;
  }
}

// Global singleton
const globalForBOM = globalThis as unknown as { bomEngine?: BOMInventoryEngine };
export const bomEngine = globalForBOM.bomEngine || new BOMInventoryEngine();
if (process.env.NODE_ENV !== 'production') {
  globalForBOM.bomEngine = bomEngine;
}
