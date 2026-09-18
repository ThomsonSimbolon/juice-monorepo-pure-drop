import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Trash2, Plus, Minus, Tag, Sparkles, ArrowRight, ShoppingBag } from 'lucide-react-native';
import { formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CartScreen() {
  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState('');

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const promoCode = useCartStore((state) => state.promoCode);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const removePromo = useCartStore((state) => state.removePromo);
  const clearCart = useCartStore((state) => state.clearCart);

  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getDiscount = useCartStore((state) => state.getDiscount);
  const getGrandTotal = useCartStore((state) => state.getGrandTotal);
  const getRewardPoints = useCartStore((state) => state.getRewardPoints);

  const subtotal = getSubtotal();
  const deliveryFee = getDeliveryFee();
  const discount = getDiscount();
  const grandTotal = getGrandTotal();
  const rewardPoints = getRewardPoints();

  const handleApplyPromo = () => {
    if (!promoInput) return;
    const success = applyPromo(promoInput);
    if (success) {
      setPromoMsg('Promo code applied successfully!');
      setPromoInput('');
    } else {
      setPromoMsg('Invalid promo code. Try PURE20 or FRESH10');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#131B2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Botanical Basket</Text>
        {items.length > 0 ? (
          <TouchableOpacity onPress={clearCart}>
            <Text style={styles.clearBtnText}>Clear</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <ShoppingBag size={56} color="#c0cab4" />
          <Text style={styles.emptyTitle}>Your Basket is Empty</Text>
          <Text style={styles.emptySub}>Add some fresh cold-pressed bottles to get started.</Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => router.replace('/(tabs)/menu')}
          >
            <Text style={styles.browseBtnText}>Browse Juices & Smoothies</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
          {/* Item List */}
          <View style={styles.itemList}>
            {items.map((item) => (
              <View key={item.id} style={styles.itemCard}>
                <Image source={{ uri: item.imageUrl }} style={styles.itemImg} resizeMode="cover" />

                <View style={styles.itemDetails}>
                  <View style={styles.itemNameRow}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <TouchableOpacity
                      onPress={() => removeItem(item.productId, item.size)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Trash2 size={16} color="#94A3B8" />
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.itemSize}>{item.size}</Text>

                  <View style={styles.itemBottomRow}>
                    <Text style={styles.itemPrice}>{formatCurrency(item.price * item.quantity)}</Text>

                    <View style={styles.stepperWrap}>
                      <TouchableOpacity
                        style={styles.stepperBtn}
                        onPress={() => updateQuantity(item.productId, item.size, -1)}
                      >
                        <Minus size={14} color="#306C00" />
                      </TouchableOpacity>
                      <Text style={styles.stepperText}>{item.quantity}</Text>
                      <TouchableOpacity
                        style={styles.stepperBtn}
                        onPress={() => updateQuantity(item.productId, item.size, 1)}
                      >
                        <Plus size={14} color="#306C00" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* Promo Code Card */}
          <View style={styles.promoCard}>
            <View style={styles.promoInputRow}>
              <Tag size={18} color="#5EAA2B" />
              <TextInput
                placeholder="Enter Promo Code (e.g. PURE20)"
                placeholderTextColor="#717A67"
                value={promoInput}
                onChangeText={setPromoInput}
                style={styles.promoInput}
                autoCapitalize="characters"
              />
              <TouchableOpacity style={styles.promoApplyBtn} onPress={handleApplyPromo}>
                <Text style={styles.promoApplyText}>Apply</Text>
              </TouchableOpacity>
            </View>

            {promoCode && (
              <View style={styles.activePromoChip}>
                <Text style={styles.activePromoText}>Active Promo: {promoCode} (20% Off)</Text>
                <TouchableOpacity onPress={removePromo}>
                  <Text style={styles.removePromoText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}

            {promoMsg ? <Text style={styles.promoMsg}>{promoMsg}</Text> : null}
          </View>

          {/* Loyalty Reward Preview */}
          <View style={styles.rewardBanner}>
            <Sparkles size={18} color="#5EAA2B" />
            <Text style={styles.rewardBannerText}>
              You will earn <Text style={{ fontWeight: '800', color: '#306C00' }}>+{rewardPoints} Points</Text> with this order!
            </Text>
          </View>

          {/* Breakdown Summary */}
          <View style={styles.breakdownCard}>
            <Text style={styles.breakdownTitle}>Order Summary</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryVal}>{formatCurrency(subtotal)}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Eco-Courier Delivery</Text>
              <Text style={styles.summaryVal}>{formatCurrency(deliveryFee)}</Text>
            </View>

            {discount > 0 && (
              <View style={styles.summaryRow}>
                <Text style={[styles.summaryLabel, { color: '#E11D48' }]}>Promo Discount</Text>
                <Text style={[styles.summaryVal, { color: '#E11D48' }]}>-{formatCurrency(discount)}</Text>
              </View>
            )}

            <View style={styles.divider} />

            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Estimated Total</Text>
              <Text style={styles.totalVal}>{formatCurrency(grandTotal)}</Text>
            </View>
          </View>

          {/* Proceed to Checkout Button */}
          <TouchableOpacity
            style={styles.checkoutBtn}
            activeOpacity={0.88}
            onPress={() => router.push('/checkout')}
          >
            <Text style={styles.checkoutBtnText}>Proceed to Checkout • {formatCurrency(grandTotal)}</Text>
            <ArrowRight size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8FF'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3FF'
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAF5',
    alignItems: 'center',
    justifyContent: 'center'
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#131B2E'
  },
  clearBtnText: {
    color: '#E11D48',
    fontSize: 14,
    fontWeight: '600'
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#131B2E',
    marginTop: 16
  },
  emptySub: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24
  },
  browseBtn: {
    backgroundColor: '#5EAA2B',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 9999
  },
  browseBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700'
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    paddingBottom: 40
  },
  itemList: {
    gap: 12,
    marginBottom: 18
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
    gap: 12
  },
  itemImg: {
    width: 80,
    height: 85,
    borderRadius: 14
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between'
  },
  itemNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  itemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#131B2E',
    flex: 1
  },
  itemSize: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2
  },
  itemBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: '#306C00'
  },
  stepperWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    borderRadius: 9999,
    paddingHorizontal: 4,
    paddingVertical: 2,
    gap: 10
  },
  stepperBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepperText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#306C00'
  },
  promoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  promoInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  promoInput: {
    flex: 1,
    fontSize: 13,
    color: '#131B2E'
  },
  promoApplyBtn: {
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999
  },
  promoApplyText: {
    color: '#306C00',
    fontSize: 12,
    fontWeight: '700'
  },
  activePromoChip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F9ED',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10
  },
  activePromoText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B8C20'
  },
  removePromoText: {
    fontSize: 11,
    color: '#E11D48',
    fontWeight: '600'
  },
  promoMsg: {
    fontSize: 12,
    color: '#5EAA2B',
    marginTop: 6
  },
  rewardBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 8,
    marginBottom: 18
  },
  rewardBannerText: {
    fontSize: 13,
    color: '#163800'
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
    marginBottom: 24
  },
  breakdownTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#131B2E',
    marginBottom: 14
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  summaryLabel: {
    fontSize: 13,
    color: '#64748B'
  },
  summaryVal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#131B2E'
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F3FF',
    marginVertical: 10
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#131B2E'
  },
  totalVal: {
    fontSize: 20,
    fontWeight: '800',
    color: '#306C00'
  },
  checkoutBtn: {
    height: 54,
    borderRadius: 9999,
    backgroundColor: '#5EAA2B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 6
  },
  checkoutBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  }
});
