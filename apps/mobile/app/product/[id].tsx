import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft, Star, Droplets, Minus, Plus, ShoppingBag, ShieldCheck, Heart } from 'lucide-react-native';
import { MOCK_PRODUCTS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = MOCK_PRODUCTS.find((p) => p.id === id) || MOCK_PRODUCTS[0];

  const [selectedSizeName, setSelectedSizeName] = useState(
    product.sizes.find((s) => s.isDefault)?.sizeName || product.sizes[0]?.sizeName || '16 oz'
  );
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const addItem = useCartStore((state) => state.addItem);
  const itemCount = useCartStore((state) => state.getItemCount());

  const currentSizeObj = product.sizes.find((s) => s.sizeName === selectedSizeName) || product.sizes[0];
  const unitPrice = currentSizeObj ? currentSizeObj.price : 6.50;
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      size: selectedSizeName,
      price: unitPrice,
      quantity,
      imageUrl: product.imageUrl,
      calories: product.calories
    });
    router.push('/cart');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Navbar */}
      <View style={styles.topNav}>
        <TouchableOpacity style={styles.navCircleBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#131B2E" />
        </TouchableOpacity>

        <Text style={styles.navTitle} numberOfLines={1}>
          {product.name}
        </Text>

        <View style={styles.navActions}>
          <TouchableOpacity
            style={styles.navCircleBtn}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Heart size={20} color={isFavorite ? '#E11D48' : '#131B2E'} fill={isFavorite ? '#E11D48' : 'none'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.navCircleBtn}
            onPress={() => router.push('/cart')}
          >
            <ShoppingBag size={20} color="#131B2E" />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Large Hero Bottle Image */}
        <View style={styles.heroImageWrapper}>
          <Image source={{ uri: product.imageUrl }} style={styles.heroImg} resizeMode="contain" />
          <View style={styles.ratingFloating}>
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <Text style={styles.ratingFloatingText}>{product.rating} (128 reviews)</Text>
          </View>
        </View>

        {/* Product Details Section */}
        <View style={styles.detailContainer}>
          <View style={styles.tagStrip}>
            {product.tags.map((t, idx) => (
              <View key={idx} style={styles.tagPill}>
                <Text style={styles.tagPillText}>{t}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.productTitle}>{product.name}</Text>
          <Text style={styles.productTagline}>{product.tagline || '100% Pure Botanical Elixir'}</Text>

          <Text style={styles.description}>{product.description}</Text>

          {/* Botanical Ingredients */}
          {product.ingredients && product.ingredients.length > 0 && (
            <View style={styles.ingredientsBox}>
              <Text style={styles.ingredientsHeader}>LIVING INGREDIENTS</Text>
              <View style={styles.ingredientChips}>
                {product.ingredients.map((ing, idx) => (
                  <View key={idx} style={styles.ingChip}>
                    <Text style={styles.ingChipText}>{ing}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Bottle Size Selector */}
          <Text style={styles.sectionHeading}>SELECT BOTTLE SIZE</Text>
          <View style={styles.sizeSelectorRow}>
            {product.sizes.map((s) => {
              const isSelected = selectedSizeName === s.sizeName;
              return (
                <TouchableOpacity
                  key={s.id}
                  style={[styles.sizeOption, isSelected && styles.sizeOptionSelected]}
                  onPress={() => setSelectedSizeName(s.sizeName)}
                >
                  <Text style={[styles.sizeOptionName, isSelected && styles.sizeOptionNameSelected]}>
                    {s.sizeName}
                  </Text>
                  <Text style={[styles.sizeOptionPrice, isSelected && styles.sizeOptionPriceSelected]}>
                    {formatCurrency(s.price)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Quantity Stepper */}
          <View style={styles.stepperSection}>
            <Text style={styles.sectionHeading}>QUANTITY</Text>
            <View style={styles.stepperContainer}>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={18} color="#306C00" />
              </TouchableOpacity>
              <Text style={styles.stepperValue}>{quantity}</Text>
              <TouchableOpacity
                style={styles.stepperBtn}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Plus size={18} color="#306C00" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Floating Add to Cart Bottom Bar */}
      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.bottomBarTotalLabel}>TOTAL PRICE</Text>
          <Text style={styles.bottomBarTotalVal}>{formatCurrency(totalPrice)}</Text>
        </View>

        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.88}
          onPress={handleAddToCart}
        >
          <ShoppingBag size={20} color="#FFFFFF" />
          <Text style={styles.addToCartBtnText}>Add to Cart • {formatCurrency(totalPrice)}</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8FF'
  },
  topNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3FF'
  },
  navCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAF5',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#5EAA2B',
    borderRadius: 9999,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700'
  },
  navTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#131B2E',
    maxWidth: '50%'
  },
  navActions: {
    flexDirection: 'row',
    gap: 8
  },
  scrollBody: {
    paddingBottom: 110
  },
  heroImageWrapper: {
    width: '100%',
    height: 320,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  heroImg: {
    width: '80%',
    height: '80%'
  },
  ratingFloating: {
    position: 'absolute',
    bottom: 16,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3
  },
  ratingFloatingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#131B2E'
  },
  detailContainer: {
    paddingHorizontal: 20,
    paddingTop: 20
  },
  tagStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10
  },
  tagPill: {
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999
  },
  tagPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#4B8C20'
  },
  productTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: -0.5
  },
  productTagline: {
    fontSize: 14,
    color: '#5EAA2B',
    fontWeight: '600',
    marginTop: 4,
    marginBottom: 12
  },
  description: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
    marginBottom: 20
  },
  ingredientsBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  ingredientsHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: '#306C00',
    letterSpacing: 1,
    marginBottom: 10
  },
  ingredientChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  ingChip: {
    backgroundColor: '#F8FAF5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#E1F2D7'
  },
  ingChipText: {
    fontSize: 12,
    color: '#131B2E',
    fontWeight: '500'
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: 0.8,
    marginBottom: 12
  },
  sizeSelectorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24
  },
  sizeOption: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EAEDFF'
  },
  sizeOptionSelected: {
    borderColor: '#5EAA2B',
    backgroundColor: '#F2F9ED'
  },
  sizeOptionName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#131B2E'
  },
  sizeOptionNameSelected: {
    color: '#306C00'
  },
  sizeOptionPrice: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
    fontWeight: '600'
  },
  sizeOptionPriceSelected: {
    color: '#5EAA2B'
  },
  stepperSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    borderRadius: 9999,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 16
  },
  stepperBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepperValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#306C00'
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#EAEDFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.1,
    shadowRadius: 18,
    elevation: 8
  },
  bottomBarTotalLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 0.5
  },
  bottomBarTotalVal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#306C00'
  },
  addToCartBtn: {
    height: 52,
    paddingHorizontal: 22,
    borderRadius: 9999,
    backgroundColor: '#5EAA2B',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5
  },
  addToCartBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700'
  }
});
