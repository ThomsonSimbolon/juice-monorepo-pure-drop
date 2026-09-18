import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, LogIn, Sparkles, Leaf, Star, ShieldCheck } from 'lucide-react-native';

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqfN-r5AjCfEaBRkGLooYtobk-RtBVYo6-GAMl0bsLwvd3fCwXURqgKmEHz_6hZt78UUeA1ffc7VKNH68Ar-5b5GJ5Y6p0vDW5hXU2xfAD5R_etR2StdzEhr8gjELTCvse7XAJCYicKECX72Ulp1aERCUXNwLVHNNmKJDJ73FXrc2ck5Tlx1SWpJTngbx4bgCJTAsiQSSbMIqANFOTUWKfSxaqJqZ8o5TssJ5AovUHJDmj6IPD7ztr'
              }}
              style={styles.logoIcon}
              resizeMode="contain"
            />
            <Text style={styles.logoText}>PureDrop</Text>
          </View>
          <View style={styles.badgePill}>
            <View style={styles.pulseDot} />
            <Text style={styles.badgeText}>COLD-PRESSED DAILY</Text>
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.imageWrapper}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy04jN3vEH52j6ZEu8ymbpNxaVrmiLpW0HMGVNniYaH9LJ9qtqvR7SSi_dV0tTtleATxyoGrIc7NEzXfRtNdP3qhd0mMe0ckOX7z7E7N6Zrz3f87bv10r94v_5XwV2AElsMWoCkZhcDamJFpjDnKGX_e86yg0e7zrvOjjlmTmuTV_2SiEQFoJ3SjTAAp5F9EHySIQn1Xs-yJgmQdVIwqG_EqX19CgVbt-Li79ktm2_jp2OYEATTJXq'
              }}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <View style={styles.ratingBadge}>
              <Star size={14} color="#F59E0B" fill="#F59E0B" />
              <Text style={styles.ratingText}>4.9 / 5.0</Text>
            </View>
            <View style={styles.batchPill}>
              <Leaf size={12} color="#5EAA2B" />
              <Text style={styles.batchText}>Batch No. 842 Fresh Bottled</Text>
            </View>
          </View>

          {/* Tags */}
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <ShieldCheck size={12} color="#5EAA2B" />
              <Text style={styles.tagText}>100% Raw Organic</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Never Heat Treated</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Zero Added Sugar</Text>
            </View>
          </View>
        </View>

        {/* Headline & Copy */}
        <View style={styles.copySection}>
          <View style={styles.subheadRow}>
            <View style={styles.indicatorBar} />
            <Text style={styles.subheadText}>THE BOTANICAL DAILY RITUAL</Text>
          </View>
          <Text style={styles.headline}>
            Fresh. Pure. <Text style={styles.highlightText}>You.</Text>
          </Text>
          <Text style={styles.bodyText}>
            Cold-pressed juices & living elixirs delivered chilled directly to your doorstep each dawn.
          </Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>15,000+</Text>
            <Text style={styles.statLabel}>Bottles Pressed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12 Local</Text>
            <Text style={styles.statLabel}>Partner Farms</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Glass Loop</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.88}
            onPress={() => router.replace('/(tabs)/home')}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
            <ArrowRight size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            activeOpacity={0.8}
            onPress={() => router.replace('/(tabs)/home')}
          >
            <LogIn size={18} color="#5EAA2B" />
            <Text style={styles.secondaryButtonText}>Log In</Text>
          </TouchableOpacity>
        </View>

        {/* Terms */}
        <Text style={styles.footerNote}>
          By continuing, you agree to our <Text style={{ color: '#5EAA2B', fontWeight: '600' }}>Terms of Nourishment</Text>.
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
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  logoIcon: {
    width: 34,
    height: 34
  },
  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#306C00',
    letterSpacing: -0.5
  },
  badgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 6
  },
  pulseDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#5EAA2B'
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#163800',
    letterSpacing: 0.5
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 14,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 4
  },
  imageWrapper: {
    width: '100%',
    height: 240,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative'
  },
  heroImage: {
    width: '100%',
    height: '100%'
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#131B2E'
  },
  batchPill: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4
  },
  batchText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#131B2E'
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#4B8C20'
  },
  copySection: {
    marginTop: 24
  },
  subheadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6
  },
  indicatorBar: {
    width: 20,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#5EAA2B'
  },
  subheadText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#5EAA2B',
    letterSpacing: 1
  },
  headline: {
    fontSize: 36,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: -1,
    lineHeight: 42
  },
  highlightText: {
    color: '#5EAA2B'
  },
  bodyText: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 22
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  statNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  statLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2
  },
  actions: {
    marginTop: 28,
    gap: 12
  },
  primaryButton: {
    height: 54,
    borderRadius: 9999,
    backgroundColor: '#5EAA2B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 6
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700'
  },
  secondaryButton: {
    height: 54,
    borderRadius: 9999,
    backgroundColor: '#E1F2D7',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },
  secondaryButtonText: {
    color: '#4B8C20',
    fontSize: 15,
    fontWeight: '700'
  },
  footerNote: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 18
  }
});
