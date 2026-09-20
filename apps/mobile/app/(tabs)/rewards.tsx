import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { Sparkles, QrCode, Smartphone, RefreshCw, UserPlus, Gift, Calendar, CheckCircle2, ArrowRight } from 'lucide-react-native';
import { router } from 'expo-router';

export default function RewardsScreen() {
  const [activeTab, setActiveTab] = useState<'points' | 'subscriptions'>('points');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Loyalty & Subscriptions</Text>
      </View>

      {/* Switcher Tabs */}
      <View style={styles.tabSwitcher}>
        <TouchableOpacity
          style={[styles.switchTab, activeTab === 'points' && styles.switchTabActive]}
          onPress={() => setActiveTab('points')}
        >
          <Text style={[styles.switchTabText, activeTab === 'points' && styles.switchTabTextActive]}>
            Vitality Points
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.switchTab, activeTab === 'subscriptions' && styles.switchTabActive]}
          onPress={() => setActiveTab('subscriptions')}
        >
          <Text style={[styles.switchTabText, activeTab === 'subscriptions' && styles.switchTabTextActive]}>
            Smoothie Club
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {activeTab === 'points' ? (
          <>
            {/* Top Points Balance Card */}
            <View style={styles.pointsCard}>
              <View style={styles.pointsCardTop}>
                <View style={styles.memberBadge}>
                  <Sparkles size={14} color="#F59E0B" />
                  <Text style={styles.memberBadgeText}>GOLD HERBALIST MEMBER</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <QrCode size={16} color="rgba(255,255,255,0.8)" />
                  <Text style={styles.passActiveText}>Pass Active</Text>
                </View>
              </View>

              <Text style={styles.balanceLabel}>Your Vitality Points</Text>
              <View style={styles.balanceRow}>
                <Text style={styles.balanceNumber}>320</Text>
                <Text style={styles.balanceUnit}>Pts</Text>
              </View>

              {/* Progress Meter */}
              <View style={styles.progressHeader}>
                <Text style={styles.progressSub}>80 pts until next Free Juice voucher</Text>
                <Text style={styles.progressTarget}>400 Pts Target</Text>
              </View>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '80%' }]} />
              </View>
            </View>

            {/* Ways to Earn */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Ways to Earn</Text>
              <Text style={styles.sectionTag}>FAST TRACK</Text>
            </View>

            <View style={styles.actionList}>
              <View style={styles.actionItem}>
                <View style={styles.actionIcon}>
                  <Smartphone size={20} color="#306C00" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionTitle}>Order on App</Text>
                  <Text style={styles.actionDesc}>Earn vitality points on all juices & bowls</Text>
                </View>
                <View style={styles.pointsPill}>
                  <Text style={styles.pointsPillText}>+1 pt / Rp 1.000</Text>
                </View>
              </View>

              <View style={styles.actionItem}>
                <View style={styles.actionIcon}>
                  <RefreshCw size={20} color="#306C00" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionTitle}>Return Clean Glass Bottles</Text>
                  <Text style={styles.actionDesc}>Drop sanitized empties in-store</Text>
                </View>
                <View style={styles.pointsPill}>
                  <Text style={styles.pointsPillText}>+25 pts / bottle</Text>
                </View>
              </View>

              <View style={styles.actionItem}>
                <View style={styles.actionIcon}>
                  <UserPlus size={20} color="#306C00" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionTitle}>Invite a Wellness Friend</Text>
                  <Text style={styles.actionDesc}>Share organic juice regimens</Text>
                </View>
                <View style={[styles.pointsPill, { backgroundColor: '#5EAA2B' }]}>
                  <Text style={[styles.pointsPillText, { color: '#FFFFFF' }]}>+100 pts</Text>
                </View>
              </View>
            </View>

            {/* Available Vouchers to Redeem */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Redeem Vouchers</Text>
            </View>

            <View style={styles.voucherList}>
              <View style={styles.voucherCard}>
                <View style={styles.voucherLeft}>
                  <Gift size={20} color="#5EAA2B" />
                  <View>
                    <Text style={styles.voucherTitle}>Rp 25.000 Off Instant Coupon</Text>
                    <Text style={styles.voucherCost}>Cost: 500 Points (Need 180 pts)</Text>
                  </View>
                </View>
                <TouchableOpacity style={[styles.redeemBtn, { opacity: 0.5 }]} disabled>
                  <Text style={styles.redeemBtnText}>500 Pts</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.voucherCard}>
                <View style={styles.voucherLeft}>
                  <Gift size={20} color="#5EAA2B" />
                  <View>
                    <Text style={styles.voucherTitle}>Free 16 oz Smoothie Voucher</Text>
                    <Text style={styles.voucherCost}>Cost: 750 Points (Regular 16 oz)</Text>
                  </View>
                </View>
                <TouchableOpacity style={[styles.redeemBtn, { opacity: 0.5 }]} disabled>
                  <Text style={styles.redeemBtnText}>750 Pts</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        ) : (
          /* Subscriptions View */
          <View style={styles.subContainer}>
            <View style={styles.subHeroCard}>
              <Calendar size={32} color="#5EAA2B" style={{ marginBottom: 10 }} />
              <Text style={styles.subHeroTitle}>Weekly Botanical Club</Text>
              <Text style={styles.subHeroDesc}>
                Fresh cold-pressed juices & smoothies delivered every Monday morning to fuel your high-performance week.
              </Text>

              <View style={styles.perkRow}>
                <CheckCircle2 size={16} color="#5EAA2B" />
                <Text style={styles.perkText}>10% auto-discount on all scheduled bottles</Text>
              </View>
              <View style={styles.perkRow}>
                <CheckCircle2 size={16} color="#5EAA2B" />
                <Text style={styles.perkText}>Free eco-friendly cooler bag + glass bottles</Text>
              </View>
              <View style={styles.perkRow}>
                <CheckCircle2 size={16} color="#5EAA2B" />
                <Text style={styles.perkText}>Pause or skip anytime with 1 tap</Text>
              </View>

              <View style={styles.subPriceBox}>
                <Text style={styles.subPriceVal}>Rp 240.000</Text>
                <Text style={styles.subPriceFreq}>/ week (6 bottles)</Text>
              </View>

              <TouchableOpacity
                style={styles.subCtaBtn}
                onPress={() => router.push('/subscriptions')}
              >
                <Text style={styles.subCtaText}>
                  Open Full Subscription Builder
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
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
  tabSwitcher: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: '#FFFFFF'
  },
  switchTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9999,
    alignItems: 'center',
    backgroundColor: '#F8FAF5'
  },
  switchTabActive: {
    backgroundColor: '#5EAA2B'
  },
  switchTabText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B'
  },
  switchTabTextActive: {
    color: '#FFFFFF'
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 40
  },
  pointsCard: {
    backgroundColor: '#306C00',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#306C00',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 5,
    marginBottom: 24
  },
  pointsCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  memberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6
  },
  memberBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5
  },
  passActiveText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 11,
    fontWeight: '600'
  },
  balanceLabel: {
    color: '#D7E8CD',
    fontSize: 13,
    fontWeight: '600'
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginVertical: 4
  },
  balanceNumber: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: '800'
  },
  balanceUnit: {
    color: '#F59E0B',
    fontSize: 18,
    fontWeight: '700'
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 6
  },
  progressSub: {
    color: '#FAF8FF',
    fontSize: 11
  },
  progressTarget: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '700'
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden'
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#8BDB57',
    borderRadius: 4
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#131B2E'
  },
  sectionTag: {
    fontSize: 10,
    fontWeight: '800',
    color: '#5EAA2B',
    letterSpacing: 0.8
  },
  actionList: {
    gap: 10,
    marginBottom: 24
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    gap: 12,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center'
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  actionDesc: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2
  },
  pointsPill: {
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999
  },
  pointsPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#306C00'
  },
  voucherList: {
    gap: 10
  },
  voucherCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  voucherLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1
  },
  voucherTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  voucherCost: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2
  },
  redeemBtn: {
    backgroundColor: '#5EAA2B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999
  },
  redeemBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700'
  },
  subContainer: {
    paddingVertical: 8
  },
  subHeroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3
  },
  subHeroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#131B2E',
    marginBottom: 6
  },
  subHeroDesc: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 20
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    marginBottom: 8
  },
  perkText: {
    fontSize: 13,
    color: '#131B2E'
  },
  subPriceBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
    marginVertical: 20
  },
  subPriceVal: {
    fontSize: 32,
    fontWeight: '800',
    color: '#306C00'
  },
  subPriceFreq: {
    fontSize: 14,
    color: '#64748B'
  },
  subCtaBtn: {
    width: '100%',
    height: 52,
    borderRadius: 9999,
    backgroundColor: '#5EAA2B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4
  },
  subCtaText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700'
  }
});
