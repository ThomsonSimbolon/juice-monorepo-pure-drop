import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { router } from 'expo-router';
import {
  Search,
  SlidersHorizontal,
  Bell,
  ArrowRight,
  Plus,
  Star,
  ShoppingBag,
  Droplets,
  Zap,
  Calendar
} from 'lucide-react-native';
import { MOCK_PRODUCTS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('juices');
  const [searchQuery, setSearchQuery] = useState('');
  const addItem = useCartStore((state) => state.addItem);
  const itemCount = useCartStore((state) => state.getItemCount());

  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeCategory === 'all') return matchesSearch;
    if (activeCategory === 'juices') return matchesSearch && p.categoryId === 'cat_juices';
    if (activeCategory === 'smoothies') return matchesSearch && p.categoryId === 'cat_smoothies';
    if (activeCategory === 'shots') return matchesSearch && p.categoryId === 'cat_shots';
    return matchesSearch;
  });

  const handleQuickAdd = (product: typeof MOCK_PRODUCTS[0]) => {
    const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
    addItem({
      productId: product.id,
      name: product.name,
      size: defaultSize ? defaultSize.sizeName : '16 oz',
      price: defaultSize ? defaultSize.price : 6.50,
      quantity: 1,
      imageUrl: product.imageUrl,
      calories: product.calories
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top App Bar */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqfN-r5AjCfEaBRkGLooYtobk-RtBVYo6-GAMl0bsLwvd3fCwXURqgKmEHz_6hZt78UUeA1ffc7VKNH68Ar-5b5GJ5Y6p0vDW5hXU2xfAD5R_etR2StdzEhr8gjELTCvse7XAJCYicKECX72Ulp1aERCUXNwLVHNNmKJDJ73FXrc2ck5Tlx1SWpJTngbx4bgCJTAsiQSSbMIqANFOTUWKfSxaqJqZ8o5TssJ5AovUHJDmj6IPD7ztr'
            }}
            style={styles.logoImg}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>PureDrop</Text>
        </View>

        <View style={styles.barActions}>
          <TouchableOpacity
            style={styles.cartButton}
            onPress={() => router.push('/cart')}
          >
            <ShoppingBag size={20} color="#131B2E" />
            {itemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv'
            }}
            style={styles.avatar}
          />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* User Greeting */}
        <View style={styles.greetingRow}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={styles.greetingTitle}>Hi, Emma</Text>
              <Text style={{ fontSize: 24 }}>👋</Text>
            </View>
            <Text style={styles.greetingSub}>Ready to recharge today?</Text>
          </View>

          <TouchableOpacity style={styles.notificationBtn}>
            <Bell size={20} color="#131B2E" />
            <View style={styles.notiDot} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <Search size={20} color="#5EAA2B" style={styles.searchIcon} />
          <TextInput
            placeholder="Search juices & smoothies..."
            placeholderTextColor="#717A67"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.filterBtn}>
            <SlidersHorizontal size={16} color="#5EAA2B" />
          </TouchableOpacity>
        </View>

        {/* Hero Promo Banner */}
        <View style={styles.heroPromo}>
          <View style={styles.promoTextCol}>
            <View style={styles.promoBadge}>
              <Droplets size={12} color="#FFFFFF" />
              <Text style={styles.promoBadgeText}>COLD-PRESSED DAILY</Text>
            </View>
            <Text style={styles.promoHeadline}>Rise. Refresh. Recharge.</Text>
            <Text style={styles.promoSubhead}>100% natural, living raw botanicals & pure vitality.</Text>
            <TouchableOpacity
              style={styles.promoActionBtn}
              activeOpacity={0.88}
              onPress={() => router.push('/(tabs)/menu')}
            >
              <Text style={styles.promoActionText}>Order Now</Text>
              <ArrowRight size={16} color="#306C00" />
            </TouchableOpacity>
          </View>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj9nNdOF0vLYtXGP5IvKycChkSllkEtD0gAGwrnDecj6cAGPwGDvcZASsPr9MqxBywO9ep35_iFVt8WX9YxWGUES5YSaF0AibKk2mOnvMuhjQVr3ukFAJGRcW4azIarupBIDllKBCjq_L0hO2qYPtbhnlrzv3JhFc5yckgx1obFdIpWG1-5a3PM5qOhAjWf27S_itjVb1f0Wegx8FWBNEfUIrgVNfPFJHWrYPS7qJ_wdXKgcalvkz'
            }}
            style={styles.heroBottleImg}
            resizeMode="contain"
          />
        </View>

        {/* Cleanse Shortcut Card */}
        <TouchableOpacity
          style={styles.cleanseShortcut}
          activeOpacity={0.85}
          onPress={() => router.push('/cleanse')}
        >
          <View style={styles.cleanseLeft}>
            <View style={styles.cleanseIconPill}>
              <Zap size={18} color="#5EAA2B" />
            </View>
            <View>
              <Text style={styles.cleanseTitle}>Detox & Cleanse Programs</Text>
              <Text style={styles.cleanseSub}>1, 3 & 5 Day organic reset programs</Text>
            </View>
          </View>
          <View style={styles.cleanseBadge}>
            <Text style={styles.cleanseBadgeText}>Up to 20% Off</Text>
          </View>
        </TouchableOpacity>

        {/* Subscription Builder Shortcut Card */}
        <TouchableOpacity
          style={[styles.cleanseShortcut, { marginTop: 10, borderColor: '#5EAA2B', backgroundColor: '#F2F9ED' }]}
          activeOpacity={0.85}
          onPress={() => router.push('/subscriptions')}
        >
          <View style={styles.cleanseLeft}>
            <View style={[styles.cleanseIconPill, { backgroundColor: '#5EAA2B' }]}>
              <Calendar size={18} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.cleanseTitle}>Weekly Smoothie Club</Text>
              <Text style={styles.cleanseSub}>Dawn auto-delivery • 10% auto-savings</Text>
            </View>
          </View>
          <View style={[styles.cleanseBadge, { backgroundColor: '#5EAA2B' }]}>
            <Text style={[styles.cleanseBadgeText, { color: '#FFFFFF' }]}>Join Club</Text>
          </View>
        </TouchableOpacity>

        {/* Category Pills */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/menu')}>
            <Text style={styles.sectionAction}>Explore All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
          {[
            { id: 'juices', label: 'Juices', icon: '💧' },
            { id: 'smoothies', label: 'Smoothies', icon: '🍓' },
            { id: 'shots', label: 'Shots', icon: '⚡' },
            { id: 'all', label: 'All', icon: '🌿' }
          ].map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryCard, isActive && styles.categoryCardActive]}
                onPress={() => setActiveCategory(cat.id)}
              >
                <View style={[styles.catIconCircle, isActive && styles.catIconCircleActive]}>
                  <Text style={{ fontSize: 20 }}>{cat.icon}</Text>
                </View>
                <Text style={[styles.catLabel, isActive && styles.catLabelActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Popular Picks (2-Column Grid) */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Picks</Text>
          <Text style={styles.sectionSubtitle}>Handcrafted daily</Text>
        </View>

        <View style={styles.productGrid}>
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
            return (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                activeOpacity={0.92}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <View style={styles.productImgContainer}>
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={styles.productImg}
                    resizeMode="cover"
                  />
                  <View style={styles.sizeChip}>
                    <Text style={styles.sizeChipText}>{defaultSize?.sizeName || '16 oz'}</Text>
                  </View>
                  <View style={styles.productRating}>
                    <Star size={10} color="#F59E0B" fill="#F59E0B" />
                    <Text style={styles.productRatingText}>{product.rating}</Text>
                  </View>
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={1}>
                    {product.name}
                  </Text>
                  <Text style={styles.productCal}>{product.calories || '110 kcal'}</Text>

                  <View style={styles.priceRow}>
                    <Text style={styles.priceText}>
                      {formatCurrency(defaultSize?.price || 6.50)}
                    </Text>
                    <TouchableOpacity
                      style={styles.quickAddBtn}
                      onPress={(e) => {
                        e.stopPropagation();
                        handleQuickAdd(product);
                      }}
                    >
                      <Plus size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3FF'
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  logoImg: {
    width: 28,
    height: 28
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#306C00',
    letterSpacing: -0.5
  },
  barActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8FAF5',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  cartBadge: {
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
  cartBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700'
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#E1F2D7'
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 32
  },
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 16
  },
  greetingTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#131B2E',
    letterSpacing: -0.5
  },
  greetingSub: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2
  },
  notificationBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
    position: 'relative'
  },
  notiDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#5EAA2B'
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 9999,
    paddingHorizontal: 16,
    height: 52,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 2,
    marginBottom: 18
  },
  searchIcon: {
    marginRight: 10
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#131B2E'
  },
  filterBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center'
  },
  heroPromo: {
    backgroundColor: '#306C00',
    borderRadius: 24,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#306C00',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 6,
    marginBottom: 16,
    overflow: 'hidden'
  },
  promoTextCol: {
    flex: 1,
    paddingRight: 8
  },
  promoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999,
    gap: 4,
    marginBottom: 6
  },
  promoBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5
  },
  promoHeadline: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
    lineHeight: 22
  },
  promoSubhead: {
    color: '#D7E8CD',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 12,
    lineHeight: 16
  },
  promoActionBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6
  },
  promoActionText: {
    color: '#306C00',
    fontSize: 13,
    fontWeight: '700'
  },
  heroBottleImg: {
    width: 100,
    height: 120
  },
  cleanseShortcut: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 20
  },
  cleanseLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },
  cleanseIconPill: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center'
  },
  cleanseTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  cleanseSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2
  },
  cleanseBadge: {
    backgroundColor: '#FFE4E6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999
  },
  cleanseBadgeText: {
    color: '#E11D48',
    fontSize: 10,
    fontWeight: '700'
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#131B2E',
    letterSpacing: -0.3
  },
  sectionAction: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5EAA2B'
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#64748B'
  },
  categoryScroll: {
    gap: 12,
    paddingBottom: 16
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    minWidth: 80,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2
  },
  categoryCardActive: {
    backgroundColor: '#5EAA2B'
  },
  catIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E1F2D7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6
  },
  catIconCircleActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)'
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#131B2E'
  },
  catLabelActive: {
    color: '#FFFFFF'
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14
  },
  productCard: {
    width: '47.5%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    overflow: 'hidden',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3
  },
  productImgContainer: {
    width: '100%',
    height: 140,
    position: 'relative'
  },
  productImg: {
    width: '100%',
    height: '100%'
  },
  sizeChip: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999
  },
  sizeChipText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#131B2E'
  },
  productRating: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 9999,
    gap: 3
  },
  productRatingText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#131B2E'
  },
  productInfo: {
    padding: 12
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#131B2E'
  },
  productCal: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8
  },
  priceText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#306C00'
  },
  quickAddBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#5EAA2B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3
  }
});
