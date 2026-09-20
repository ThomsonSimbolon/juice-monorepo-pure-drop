import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert
} from 'react-native';
import { router } from 'expo-router';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Clock,
  ArrowRight,
  RefreshCw,
  Gift
} from 'lucide-react-native';

export default function SubscriptionsScreen() {
  const [planType, setPlanType] = useState<'weekly' | 'monthly'>('weekly');
  const [renewalDay, setRenewalDay] = useState('Monday');
  const [timeSlot, setTimeSlot] = useState('06:00 - 07:30 AM (Dawn)');
  const [subscribed, setSubscribed] = useState(false);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const handleSubscribe = () => {
    setSubscribed(true);
    Alert.alert(
      'Subscription Activated! 🌱',
      `Your ${
        planType === 'weekly' ? 'Weekly Botanical Club' : 'Monthly Rejuvenation Club'
      } is confirmed. First batch will arrive on ${renewalDay} at ${timeSlot}. Order SUB-JS-1092 generated.`,
      [{ text: 'View Rewards & Pass', onPress: () => router.replace('/(tabs)/rewards') }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#131B2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Subscription Builder</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Hero Banner */}
        <View style={styles.heroCard}>
          <View style={styles.badgeRow}>
            <View style={styles.badgePill}>
              <Sparkles size={12} color="#5EAA2B" />
              <Text style={styles.badgeText}>AUTO-DELIVERED CHILLED</Text>
            </View>
            <View style={styles.discountChip}>
              <Text style={styles.discountChipText}>SAVE 10% EVERY CYCLE</Text>
            </View>
          </View>

          <Text style={styles.heroHeadline}>The Botanical Ritual</Text>
          <Text style={styles.heroSub}>
            Set your dawn delivery schedule once. Cold-pressed organic juices and recovery smoothies arrive reliably at your door.
          </Text>
        </View>

        {/* Plan Type Selector (Weekly vs Monthly) */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>1. Select Subscription Frequency</Text>

          <View style={styles.planCardsRow}>
            {/* Weekly Plan */}
            <TouchableOpacity
              style={[
                styles.planCard,
                planType === 'weekly' && styles.planCardActive
              ]}
              onPress={() => setPlanType('weekly')}
              activeOpacity={0.88}
            >
              <View style={styles.planCardHeader}>
                <Text style={styles.planName}>Weekly Club</Text>
                {planType === 'weekly' && <CheckCircle2 size={18} color="#5EAA2B" />}
              </View>
              <Text style={styles.planPrice}>Rp 240.000</Text>
              <Text style={styles.planSub}>/ week (6 fresh bottles)</Text>
              <View style={styles.planBadge}>
                <Text style={styles.planBadgeText}>Most Flexible</Text>
              </View>
            </TouchableOpacity>

            {/* Monthly Plan */}
            <TouchableOpacity
              style={[
                styles.planCard,
                planType === 'monthly' && styles.planCardActive
              ]}
              onPress={() => setPlanType('monthly')}
              activeOpacity={0.88}
            >
              <View style={styles.planCardHeader}>
                <Text style={styles.planName}>Monthly Reset</Text>
                {planType === 'monthly' && <CheckCircle2 size={18} color="#5EAA2B" />}
              </View>
              <Text style={styles.planPrice}>Rp 990.000</Text>
              <Text style={styles.planSub}>/ month (24 bottles)</Text>
              <View style={[styles.planBadge, { backgroundColor: '#E1F2D7' }]}>
                <Text style={[styles.planBadgeText, { color: '#306C00' }]}>Best Value</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Delivery Day Picker */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Calendar size={18} color="#5EAA2B" />
            <Text style={styles.sectionTitle}>2. Choose Dawn Delivery Day</Text>
          </View>

          <View style={styles.daysRow}>
            {days.map((day) => {
              const isSelected = renewalDay === day;
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.dayPill, isSelected && styles.dayPillActive]}
                  onPress={() => setRenewalDay(day)}
                >
                  <Text style={[styles.dayPillText, isSelected && styles.dayPillTextActive]}>
                    {day.slice(0, 3)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.timeSlotBox}>
            <Clock size={16} color="#306C00" />
            <Text style={styles.timeSlotText}>Dawn Window: {timeSlot}</Text>
          </View>
        </View>

        {/* Member Perks Checklist */}
        <View style={styles.perksCard}>
          <Text style={styles.perksCardTitle}>Subscriber Perks Included:</Text>
          <View style={styles.perkItem}>
            <CheckCircle2 size={16} color="#5EAA2B" />
            <Text style={styles.perkItemText}>10% recurring discount applied automatically</Text>
          </View>
          <View style={styles.perkItem}>
            <CheckCircle2 size={16} color="#5EAA2B" />
            <Text style={styles.perkItemText}>Complimentary insulated cooler carrier on 1st drop</Text>
          </View>
          <View style={styles.perkItem}>
            <CheckCircle2 size={16} color="#5EAA2B" />
            <Text style={styles.perkItemText}>Zero commitment: pause, change bottles, or cancel anytime</Text>
          </View>
          <View style={styles.perkItem}>
            <CheckCircle2 size={16} color="#5EAA2B" />
            <Text style={styles.perkItemText}>Earn +1 Vitality point per Rp 1.000 every renewal cycle</Text>
          </View>
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.subscribeBtn}
          activeOpacity={0.88}
          onPress={handleSubscribe}
        >
          <Text style={styles.subscribeBtnText}>
            {subscribed ? 'Manage Subscription' : `Start ${renewalDay} Routine • ${planType === 'weekly' ? 'Rp 240.000/mgg' : 'Rp 990.000/bln'}`}
          </Text>
          <ArrowRight size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          Auto-renews every {renewalDay} at 20:00 PM H-1. Secured via QRIS / Payment Gateway token.
        </Text>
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
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#163800'
  },
  discountChip: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999
  },
  discountChipText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800'
  },
  heroHeadline: {
    fontSize: 24,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: -0.5
  },
  heroSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
    lineHeight: 19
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
    alignItems: 'center',
    gap: 8,
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#131B2E',
    marginBottom: 12
  },
  planCardsRow: {
    flexDirection: 'row',
    gap: 12
  },
  planCard: {
    flex: 1,
    backgroundColor: '#F8FAF5',
    borderRadius: 18,
    padding: 14,
    borderWidth: 2,
    borderColor: '#EAEDFF'
  },
  planCardActive: {
    borderColor: '#5EAA2B',
    backgroundColor: '#F2F9ED'
  },
  planCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6
  },
  planName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  planPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#306C00'
  },
  planSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 10
  },
  planBadge: {
    backgroundColor: '#EAEDFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
    alignSelf: 'flex-start'
  },
  planBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#414939'
  },
  daysRow: {
    flexDirection: 'row',
    gap: 8
  },
  dayPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: '#F8FAF5',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#EAEDFF'
  },
  dayPillActive: {
    backgroundColor: '#5EAA2B',
    borderColor: '#5EAA2B'
  },
  dayPillText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B'
  },
  dayPillTextActive: {
    color: '#FFFFFF'
  },
  timeSlotBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#E1F2D7',
    padding: 12,
    borderRadius: 14,
    marginTop: 14
  },
  timeSlotText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#163800'
  },
  perksCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 2,
    gap: 10
  },
  perksCardTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#131B2E',
    marginBottom: 4
  },
  perkItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10
  },
  perkItemText: {
    fontSize: 12,
    color: '#414939',
    flex: 1,
    lineHeight: 16
  },
  subscribeBtn: {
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
  subscribeBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700'
  },
  footerNote: {
    fontSize: 11,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4
  }
});
