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
import {
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Bike,
  CheckCircle2
} from 'lucide-react-native';
import { formatCurrency } from '@juice/shared';

export default function OrdersScreen() {
  const [orderStatus, setOrderStatus] = useState<
    'paid' | 'blending' | 'ready_for_dispatch' | 'out_for_delivery' | 'delivered'
  >('blending');

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Active Delivery</Text>
        <View style={styles.liveTag}>
          <View style={styles.livePulse} />
          <Text style={styles.liveText}>LIVE TRACKING</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Active Order Card */}
        <View style={styles.orderCard}>
          <View style={styles.orderCardHeader}>
            <View>
              <Text style={styles.orderNum}>Order #JS-8821</Text>
              <Text style={styles.orderDate}>Today at 8:45 AM • 2 Items</Text>
            </View>
            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>
                {orderStatus === 'paid'
                  ? 'Confirmed'
                  : orderStatus === 'blending'
                  ? 'Blending Fresh'
                  : orderStatus === 'ready_for_dispatch'
                  ? 'Packed & Ready'
                  : orderStatus === 'out_for_delivery'
                  ? 'Out for Delivery'
                  : 'Delivered'}
              </Text>
            </View>
          </View>

          {/* Stepper Timeline */}
          <View style={styles.stepperRow}>
            {[
              { label: 'Confirmed', done: true },
              { label: 'Blending', done: orderStatus !== 'paid' },
              {
                label: 'Packed',
                done:
                  orderStatus === 'ready_for_dispatch' ||
                  orderStatus === 'out_for_delivery' ||
                  orderStatus === 'delivered'
              },
              {
                label: 'On Route',
                done: orderStatus === 'out_for_delivery' || orderStatus === 'delivered'
              },
              { label: 'Delivered', done: orderStatus === 'delivered' }
            ].map((step, idx) => (
              <View key={idx} style={styles.stepItem}>
                <View style={[styles.stepDot, step.done && styles.stepDotDone]}>
                  {step.done ? (
                    <CheckCircle2 size={12} color="#FFFFFF" />
                  ) : (
                    <View style={styles.stepDotInner} />
                  )}
                </View>
                <Text style={[styles.stepLabel, step.done && styles.stepLabelDone]}>
                  {step.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Estimated Arrival Banner */}
          <View style={styles.etaBanner}>
            <Clock size={20} color="#306C00" />
            <View style={{ flex: 1 }}>
              <Text style={styles.etaTitle}>Estimated Arrival: 18 - 24 Mins</Text>
              <Text style={styles.etaSub}>Cold-packed with zero-emission delivery</Text>
            </View>
          </View>
        </View>

        {/* Courier Info Card */}
        <View style={styles.courierCard}>
          <View style={styles.courierLeft}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv'
              }}
              style={styles.courierAvatar}
            />
            <View>
              <Text style={styles.courierName}>Alex Rivera</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <Bike size={14} color="#5EAA2B" />
                <Text style={styles.courierVehicle}>Eco E-Cargo Bike • ★ 4.98</Text>
              </View>
            </View>
          </View>

          <View style={styles.courierActions}>
            <TouchableOpacity style={styles.courierActionBtn}>
              <Phone size={18} color="#5EAA2B" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.courierActionBtn}>
              <MessageCircle size={18} color="#5EAA2B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Address Details */}
        <View style={styles.addressCard}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <MapPin size={20} color="#5EAA2B" style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={styles.addressTitle}>Delivery Address</Text>
              <Text style={styles.addressText}>Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan</Text>
              <Text style={styles.addressNote}>Drop off note: Leave at front gate hook</Text>
            </View>
          </View>
        </View>

        {/* Order Items Breakdown */}
        <View style={styles.itemsSummaryCard}>
          <Text style={styles.itemsCardHeading}>Ordered Items</Text>

          <View style={styles.itemSummaryRow}>
            <Text style={styles.itemSummaryName}>2x Green Vitality Juice (16 oz)</Text>
            <Text style={styles.itemSummaryPrice}>{formatCurrency(90000)}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.itemSummaryRow}>
            <Text style={styles.feeLabel}>Subtotal</Text>
            <Text style={styles.feeVal}>{formatCurrency(90000)}</Text>
          </View>
          <View style={styles.itemSummaryRow}>
            <Text style={styles.feeLabel}>Delivery Fee</Text>
            <Text style={styles.feeVal}>{formatCurrency(10000)}</Text>
          </View>
          <View style={styles.itemSummaryRow}>
            <Text style={styles.totalLabel}>Total Paid (QRIS)</Text>
            <Text style={styles.totalVal}>{formatCurrency(100000)}</Text>
          </View>
        </View>

        {/* Status Toggle simulator for user demo */}
        <View style={styles.demoControlBox}>
          <Text style={styles.demoControlLabel}>LIFECYCLE TESTER:</Text>
          <View style={styles.demoButtonsRow}>
            <TouchableOpacity
              style={[styles.demoBtn, orderStatus === 'paid' && styles.demoBtnActive]}
              onPress={() => setOrderStatus('paid')}
            >
              <Text style={styles.demoBtnText}>Paid</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.demoBtn, orderStatus === 'blending' && styles.demoBtnActive]}
              onPress={() => setOrderStatus('blending')}
            >
              <Text style={styles.demoBtnText}>Blend</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.demoBtn, orderStatus === 'ready_for_dispatch' && styles.demoBtnActive]}
              onPress={() => setOrderStatus('ready_for_dispatch')}
            >
              <Text style={styles.demoBtnText}>Ready</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.demoBtn, orderStatus === 'out_for_delivery' && styles.demoBtnActive]}
              onPress={() => setOrderStatus('out_for_delivery')}
            >
              <Text style={styles.demoBtnText}>Route</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.demoBtn, orderStatus === 'delivered' && styles.demoBtnActive]}
              onPress={() => setOrderStatus('delivered')}
            >
              <Text style={styles.demoBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3FF'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: -0.5
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6
  },
  livePulse: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#5EAA2B'
  },
  liveText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#163800',
    letterSpacing: 0.5
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 16,
    paddingBottom: 40
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18
  },
  orderNum: {
    fontSize: 18,
    fontWeight: '800',
    color: '#131B2E'
  },
  orderDate: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2
  },
  statusPill: {
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 9999
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#306C00'
  },
  stepperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    position: 'relative'
  },
  stepItem: {
    alignItems: 'center',
    flex: 1
  },
  stepDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EAEDFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6
  },
  stepDotDone: {
    backgroundColor: '#5EAA2B'
  },
  stepDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#64748B'
  },
  stepLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '600'
  },
  stepLabelDone: {
    color: '#131B2E',
    fontWeight: '700'
  },
  etaBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F9ED',
    padding: 12,
    borderRadius: 16,
    gap: 12
  },
  etaTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#163800'
  },
  etaSub: {
    fontSize: 11,
    color: '#4B8C20',
    marginTop: 1
  },
  courierCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2
  },
  courierLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  courierAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#E1F2D7'
  },
  courierName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#131B2E'
  },
  courierVehicle: {
    fontSize: 11,
    color: '#64748B'
  },
  courierActions: {
    flexDirection: 'row',
    gap: 10
  },
  courierActionBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center'
  },
  addressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  addressText: {
    fontSize: 13,
    color: '#414939',
    marginTop: 2
  },
  addressNote: {
    fontSize: 11,
    color: '#5EAA2B',
    marginTop: 4,
    fontStyle: 'italic'
  },
  itemsSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2
  },
  itemsCardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#131B2E',
    marginBottom: 12
  },
  itemSummaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6
  },
  itemSummaryName: {
    fontSize: 13,
    color: '#131B2E'
  },
  itemSummaryPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#131B2E'
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F3FF',
    marginVertical: 8
  },
  feeLabel: {
    fontSize: 12,
    color: '#64748B'
  },
  feeVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#131B2E'
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#131B2E'
  },
  totalVal: {
    fontSize: 16,
    fontWeight: '800',
    color: '#306C00'
  },
  demoControlBox: {
    backgroundColor: '#F8FAF5',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  demoControlLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#64748B',
    marginBottom: 8
  },
  demoButtonsRow: {
    flexDirection: 'row',
    gap: 8
  },
  demoBtn: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  demoBtnActive: {
    backgroundColor: '#5EAA2B',
    borderColor: '#5EAA2B'
  },
  demoBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#131B2E'
  }
});
