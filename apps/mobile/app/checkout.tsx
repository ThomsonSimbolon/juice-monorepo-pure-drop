import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  TextInput
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react-native';
import { formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CheckoutScreen() {
  const [deliveryType, setDeliveryType] = useState<'asap' | 'scheduled'>('asap');
  const [address, setAddress] = useState('742 Evergreen Terrace, Beverly Hills, CA 90210');
  const [paymentMethod, setPaymentMethod] = useState<'apple_pay' | 'visa' | 'paypal'>('apple_pay');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getDiscount = useCartStore((state) => state.getDiscount);
  const getGrandTotal = useCartStore((state) => state.getGrandTotal);
  const getRewardPoints = useCartStore((state) => state.getRewardPoints);
  const clearCart = useCartStore((state) => state.clearCart);

  const grandTotal = getGrandTotal();
  const rewardPoints = getRewardPoints();

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      router.replace('/(tabs)/orders');
    }, 1800);
  };

  if (orderPlaced) {
    return (
      <SafeAreaView style={[styles.safeArea, styles.successContainer]}>
        <View style={styles.successCard}>
          <View style={styles.successIconCircle}>
            <CheckCircle2 size={48} color="#5EAA2B" />
          </View>
          <Text style={styles.successTitle}>Order Confirmed!</Text>
          <Text style={styles.successOrderNum}>Order #JS-8821</Text>
          <Text style={styles.successMessage}>
            Our juicers are already cold-pressing your botanical blends. Estimated delivery in 20-30 min.
          </Text>
          <View style={styles.pointsAwardedChip}>
            <Sparkles size={16} color="#5EAA2B" />
            <Text style={styles.pointsAwardedText}>+{rewardPoints} Loyalty Points Added!</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#131B2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Delivery Address */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <MapPin size={18} color="#5EAA2B" />
              <Text style={styles.sectionTitle}>Delivery Destination</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.changeLink}>Edit</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            style={styles.addressInput}
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        {/* Delivery Time Option */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Clock size={18} color="#5EAA2B" />
              <Text style={styles.sectionTitle}>Delivery Window</Text>
            </View>
          </View>

          <View style={styles.timePillsRow}>
            <TouchableOpacity
              style={[styles.timePill, deliveryType === 'asap' && styles.timePillActive]}
              onPress={() => setDeliveryType('asap')}
            >
              <Text style={[styles.timePillTitle, deliveryType === 'asap' && styles.timePillTitleActive]}>
                ASAP Delivery
              </Text>
              <Text style={[styles.timePillSub, deliveryType === 'asap' && styles.timePillSubActive]}>
                20 - 30 mins
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.timePill, deliveryType === 'scheduled' && styles.timePillActive]}
              onPress={() => setDeliveryType('scheduled')}
            >
              <Text style={[styles.timePillTitle, deliveryType === 'scheduled' && styles.timePillTitleActive]}>
                Scheduled Dawn
              </Text>
              <Text style={[styles.timePillSub, deliveryType === 'scheduled' && styles.timePillSubActive]}>
                Tomorrow 6:00 - 7:30 AM
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <CreditCard size={18} color="#5EAA2B" />
              <Text style={styles.sectionTitle}>Payment Method</Text>
            </View>
          </View>

          <View style={styles.paymentList}>
            {[
              { id: 'apple_pay', title: 'Apple Pay', desc: 'Default one-touch payment' },
              { id: 'visa', title: 'Visa •••• 4242', desc: 'Expires 08/28' },
              { id: 'paypal', title: 'PayPal', desc: 'emma.wellness@example.com' }
            ].map((p) => {
              const isSelected = paymentMethod === p.id;
              return (
                <TouchableOpacity
                  key={p.id}
                  style={[styles.paymentRow, isSelected && styles.paymentRowSelected]}
                  onPress={() => setPaymentMethod(p.id as any)}
                >
                  <View style={styles.payRadio}>
                    {isSelected && <View style={styles.payRadioInner} />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.payTitle}>{p.title}</Text>
                    <Text style={styles.payDesc}>{p.desc}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Guarantee Banner */}
        <View style={styles.guaranteeCard}>
          <ShieldCheck size={20} color="#5EAA2B" />
          <Text style={styles.guaranteeText}>
            Guaranteed cold & fresh upon arrival in insulated craft carriers with dry ice cooling.
          </Text>
        </View>

        {/* Place Order CTA */}
        <TouchableOpacity
          style={styles.placeOrderBtn}
          activeOpacity={0.88}
          onPress={handlePlaceOrder}
        >
          <Text style={styles.placeOrderBtnText}>
            Confirm & Pay {formatCurrency(grandTotal)}
          </Text>
          <ArrowRight size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </ScrollView>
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
  scrollBody: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
    paddingBottom: 40
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#131B2E'
  },
  changeLink: {
    fontSize: 13,
    color: '#5EAA2B',
    fontWeight: '600'
  },
  addressInput: {
    backgroundColor: '#F8FAF5',
    borderRadius: 12,
    padding: 12,
    fontSize: 13,
    color: '#131B2E',
    borderWidth: 1,
    borderColor: '#E1F2D7'
  },
  timePillsRow: {
    flexDirection: 'row',
    gap: 12
  },
  timePill: {
    flex: 1,
    backgroundColor: '#F8FAF5',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1.5,
    borderColor: '#EAEDFF'
  },
  timePillActive: {
    borderColor: '#5EAA2B',
    backgroundColor: '#F2F9ED'
  },
  timePillTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#131B2E'
  },
  timePillTitleActive: {
    color: '#306C00'
  },
  timePillSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2
  },
  timePillSubActive: {
    color: '#5EAA2B'
  },
  paymentList: {
    gap: 10
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F8FAF5',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  paymentRowSelected: {
    borderColor: '#5EAA2B',
    backgroundColor: '#F2F9ED'
  },
  payRadio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#5EAA2B',
    alignItems: 'center',
    justifyContent: 'center'
  },
  payRadioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#5EAA2B'
  },
  payTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#131B2E'
  },
  payDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1
  },
  guaranteeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#E1F2D7',
    borderRadius: 16,
    padding: 14
  },
  guaranteeText: {
    fontSize: 12,
    color: '#306C00',
    flex: 1,
    lineHeight: 16
  },
  placeOrderBtn: {
    height: 54,
    borderRadius: 9999,
    backgroundColor: '#5EAA2B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 8,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 16,
    elevation: 6
  },
  placeOrderBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  },
  successContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24
  },
  successCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 6
  },
  successIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#131B2E'
  },
  successOrderNum: {
    fontSize: 16,
    fontWeight: '700',
    color: '#5EAA2B',
    marginTop: 4,
    marginBottom: 12
  },
  successMessage: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20
  },
  pointsAwardedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F2F9ED',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    marginTop: 18
  },
  pointsAwardedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#306C00'
  }
});
