import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { router } from 'expo-router';
import { ArrowLeft, Sparkles, CheckCircle2, Star, Gift, ArrowRight } from 'lucide-react-native';
import { MOCK_CLEANSE_PLANS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function CleanseScreen() {
  const addItem = useCartStore((state) => state.addItem);

  const handleSelectCleanse = (plan: typeof MOCK_CLEANSE_PLANS[0]) => {
    addItem({
      productId: plan.id,
      name: plan.title,
      size: `${plan.durationDays} Day (${plan.bottleCount} bottles)`,
      price: plan.price,
      quantity: 1,
      imageUrl: plan.imageUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
      calories: 'Cleanse Plan'
    });
    router.push('/cart');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <ArrowLeft size={20} color="#131B2E" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detox & Cleanse Plans</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* Intro */}
        <View style={styles.introCard}>
          <Text style={styles.introHeading}>Cellular Reset Regimens</Text>
          <Text style={styles.introBody}>
            Formulated by holistic clinical nutritionists. Cold-pressed every dawn from certified organic living produce to give your digestive tract pure restorative rest.
          </Text>
        </View>

        {/* Cleanse Cards */}
        <View style={styles.cardList}>
          {MOCK_CLEANSE_PLANS.map((plan) => {
            const isPopular = plan.isPopular;
            return (
              <View
                key={plan.id}
                style={[styles.planCard, isPopular && styles.planCardFeatured]}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <View style={styles.featuredBadge}>
                    <Star size={12} color="#FFFFFF" fill="#FFFFFF" />
                    <Text style={styles.featuredBadgeText}>MOST POPULAR • $43 / DAY</Text>
                  </View>
                )}

                <View style={styles.planHeader}>
                  <View>
                    <Text style={styles.planTitle}>{plan.title}</Text>
                    <View style={styles.planSubRow}>
                      <Text style={styles.planPrice}>{formatCurrency(plan.price)}</Text>
                      <Text style={styles.planBottles}>• {plan.bottleCount} Bottles Total</Text>
                    </View>
                  </View>
                  <View style={styles.planIconWrap}>
                    <Sparkles size={24} color="#5EAA2B" />
                  </View>
                </View>

                <Text style={styles.planTagline}>{plan.tagline}</Text>

                {/* Protocol Inclusions */}
                <View style={styles.protocolBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <Gift size={14} color="#5EAA2B" />
                    <Text style={styles.protocolTitle}>Botanical Protocol Inclusions:</Text>
                  </View>
                  <Text style={styles.protocolItem}>• Daily morning Chia Seed Hydrator primer</Text>
                  <Text style={styles.protocolItem}>• Night herbal teas (Chamomile & Holy Basil)</Text>
                  <Text style={styles.protocolItem}>• Daily wellness journal & coaching guide</Text>
                </View>

                <TouchableOpacity
                  style={[styles.selectBtn, isPopular ? styles.selectBtnPrimary : styles.selectBtnSecondary]}
                  activeOpacity={0.88}
                  onPress={() => handleSelectCleanse(plan)}
                >
                  <Text style={[styles.selectBtnText, isPopular ? styles.selectBtnTextPrimary : styles.selectBtnTextSecondary]}>
                    Choose {plan.durationDays} Day Cleanse
                  </Text>
                  <ArrowRight size={18} color={isPopular ? '#FFFFFF' : '#306C00'} />
                </TouchableOpacity>
              </View>
            );
          })}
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
    paddingVertical: 18
  },
  introCard: {
    backgroundColor: '#E1F2D7',
    borderRadius: 20,
    padding: 18,
    marginBottom: 20
  },
  introHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#306C00',
    marginBottom: 6
  },
  introBody: {
    fontSize: 13,
    color: '#414939',
    lineHeight: 19
  },
  cardList: {
    gap: 20
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3
  },
  planCardFeatured: {
    borderWidth: 2,
    borderColor: '#5EAA2B',
    shadowOpacity: 0.16,
    shadowRadius: 24
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5EAA2B',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4,
    marginBottom: 12
  },
  featuredBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#131B2E'
  },
  planSubRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
    marginTop: 4
  },
  planPrice: {
    fontSize: 22,
    fontWeight: '800',
    color: '#306C00'
  },
  planBottles: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500'
  },
  planIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center'
  },
  planTagline: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    marginTop: 10,
    marginBottom: 14
  },
  protocolBox: {
    backgroundColor: '#F8FAF5',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16
  },
  protocolTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#131B2E'
  },
  protocolItem: {
    fontSize: 12,
    color: '#414939',
    lineHeight: 18
  },
  selectBtn: {
    height: 50,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  selectBtnPrimary: {
    backgroundColor: '#5EAA2B',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 4
  },
  selectBtnSecondary: {
    backgroundColor: '#E1F2D7'
  },
  selectBtnText: {
    fontSize: 14,
    fontWeight: '700'
  },
  selectBtnTextPrimary: {
    color: '#FFFFFF'
  },
  selectBtnTextSecondary: {
    color: '#306C00'
  }
});
