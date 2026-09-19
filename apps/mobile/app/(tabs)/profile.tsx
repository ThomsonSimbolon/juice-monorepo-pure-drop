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
import {
  MapPin,
  CreditCard,
  Bell,
  Leaf,
  ShieldCheck,
  ChevronRight,
  LogOut,
  Sparkles
} from 'lucide-react-native';
import { MOCK_USER } from '@juice/shared';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Nourishment Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* User Card */}
        <View style={styles.userCard}>
          <Image source={{ uri: MOCK_USER.avatarUrl! }} style={styles.userAvatar} />
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.userName}>{MOCK_USER.fullName}</Text>
              <ShieldCheck size={16} color="#5EAA2B" />
            </View>
            <Text style={styles.userEmail}>{MOCK_USER.email}</Text>
            <View style={styles.pointsBadge}>
              <Sparkles size={12} color="#306C00" />
              <Text style={styles.pointsBadgeText}>{MOCK_USER.rewardPoints} Vitality Points</Text>
            </View>
          </View>
        </View>

        {/* Dietary Preferences */}
        <View style={styles.sectionBox}>
          <Text style={styles.sectionHeader}>BOTANICAL PREFERENCES</Text>
          <View style={styles.chipsRow}>
            {['Cold-Pressed Only', '100% Organic', 'Gluten-Free', 'Dairy-Free', 'No Added Sugar'].map((pref, i) => (
              <View key={i} style={styles.prefChip}>
                <Leaf size={12} color="#5EAA2B" />
                <Text style={styles.prefChipText}>{pref}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <MapPin size={18} color="#5EAA2B" />
              <Text style={styles.menuTitle}>Saved Delivery Addresses</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <CreditCard size={18} color="#5EAA2B" />
              <Text style={styles.menuTitle}>Payment Methods & Cards</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/subscriptions')}>
            <View style={styles.menuLeft}>
              <Leaf size={18} color="#5EAA2B" />
              <Text style={styles.menuTitle}>My Cleanse & Smoothie Subscriptions</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          <TouchableOpacity style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <Bell size={18} color="#5EAA2B" />
              <Text style={styles.menuTitle}>Delivery Notifications</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* Monorepo Architecture Badge */}
        <View style={styles.techInfoCard}>
          <Text style={styles.techTitle}>PureDrop Multiplatform Engine</Text>
          <Text style={styles.techDesc}>
            Expo SDK 51 • React Native • Turborepo • Next.js 14 • MySQL via Prisma ORM • 100% TypeScript Shared Logic
          </Text>
        </View>

        {/* Log Out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => router.replace('/')}
        >
          <LogOut size={18} color="#E11D48" />
          <Text style={styles.logoutBtnText}>Log Out & Return to Welcome</Text>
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
  scrollBody: {
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 16,
    paddingBottom: 40
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    gap: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 2
  },
  userAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#E1F2D7'
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#131B2E'
  },
  userEmail: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E1F2D7',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    gap: 4,
    marginTop: 8
  },
  pointsBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#306C00'
  },
  sectionBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '800',
    color: '#5EAA2B',
    letterSpacing: 0.8,
    marginBottom: 10
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  prefChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAF5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: '#E1F2D7',
    gap: 6
  },
  prefChipText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#414939'
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 6,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#131B2E'
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F2F3FF',
    marginHorizontal: 18
  },
  techInfoCard: {
    backgroundColor: '#F2F9ED',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E1F2D7'
  },
  techTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#306C00',
    marginBottom: 4
  },
  techDesc: {
    fontSize: 11,
    color: '#54634E',
    lineHeight: 16
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F2',
    borderRadius: 9999,
    paddingVertical: 14,
    gap: 8,
    marginTop: 8
  },
  logoutBtnText: {
    color: '#E11D48',
    fontSize: 14,
    fontWeight: '700'
  }
});
