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
import { Search, Plus, Star, ShoppingBag, ArrowLeft } from 'lucide-react-native';
import { MOCK_PRODUCTS, formatCurrency } from '@juice/shared';
import { useCartStore } from '@juice/store';

const FILTER_TAGS = ['All', 'Cold-Pressed', 'High Protein', 'Immunity', 'Hydration'];

export default function MenuScreen() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [search, setSearch] = useState('');
  const addItem = useCartStore((state) => state.addItem);
  const itemCount = useCartStore((state) => state.getItemCount());

  const filteredProducts = MOCK_PRODUCTS.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.ingredients?.some((ing) => ing.toLowerCase().includes(search.toLowerCase()));
    if (selectedTag === 'All') return matchesQuery;
    return matchesQuery && p.tags.includes(selectedTag);
  });

  const handleAddToCart = (product: typeof MOCK_PRODUCTS[0]) => {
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
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Living Menu</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/cart')}>
          <ShoppingBag size={20} color="#131B2E" />
          {itemCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{itemCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchBox}>
          <Search size={18} color="#5EAA2B" />
          <TextInput
            placeholder="Search by botanical or ingredient..."
            placeholderTextColor="#717A67"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tagsScroll}>
          {FILTER_TAGS.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <TouchableOpacity
                key={tag}
                style={[styles.tagPill, isActive && styles.tagPillActive]}
                onPress={() => setSelectedTag(tag)}
              >
                <Text style={[styles.tagText, isActive && styles.tagTextActive]}>{tag}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Product Cards List */}
        <View style={styles.productList}>
          {filteredProducts.map((product) => {
            const defaultSize = product.sizes.find((s) => s.isDefault) || product.sizes[0];
            return (
              <TouchableOpacity
                key={product.id}
                style={styles.card}
                activeOpacity={0.92}
                onPress={() => router.push(`/product/${product.id}`)}
              >
                <View style={styles.cardTop}>
                  <View style={styles.imgWrap}>
                    <Image source={{ uri: product.imageUrl }} style={styles.cardImg} resizeMode="cover" />
                    <View style={styles.imgSizePill}>
                      <Text style={styles.imgSizeText}>{defaultSize?.sizeName || '16 oz'}</Text>
                    </View>
                  </View>

                  <View style={styles.cardContent}>
                    <View style={styles.nameRow}>
                      <Text style={styles.prodName}>{product.name}</Text>
                      <View style={styles.ratingBox}>
                        <Star size={11} color="#F59E0B" fill="#F59E0B" />
                        <Text style={styles.ratingText}>{product.rating}</Text>
                      </View>
                    </View>

                    <Text style={styles.ingredientsText} numberOfLines={2}>
                      {product.ingredients?.join(', ') || product.description}
                    </Text>

                    <View style={styles.tagsContainer}>
                      {product.tags.slice(0, 2).map((t, idx) => (
                        <View key={idx} style={styles.dietTag}>
                          <Text style={styles.dietTagText}>{t}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>

                <View style={styles.cardBottom}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceMain}>{formatCurrency(defaultSize?.price || 6.50)}</Text>
                    <Text style={styles.priceSub}>/ bottle</Text>
                  </View>

                  <TouchableOpacity
                    style={styles.addBtn}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                  >
                    <Plus size={20} color="#FFFFFF" />
                  </TouchableOpacity>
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
  cartBtn: {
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
  scrollContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 9999,
    paddingHorizontal: 16,
    height: 50,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 2,
    gap: 10,
    marginBottom: 14
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#131B2E'
  },
  tagsScroll: {
    gap: 8,
    paddingBottom: 16
  },
  tagPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#EAEDFF'
  },
  tagPillActive: {
    backgroundColor: '#5EAA2B',
    borderColor: '#5EAA2B'
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#54634E'
  },
  tagTextActive: {
    color: '#FFFFFF'
  },
  productList: {
    gap: 16,
    marginTop: 6
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 14,
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 3
  },
  cardTop: {
    flexDirection: 'row',
    gap: 14
  },
  imgWrap: {
    width: 100,
    height: 115,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative'
  },
  cardImg: {
    width: '100%',
    height: '100%'
  },
  imgSizePill: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 9999
  },
  imgSizeText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#131B2E'
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between'
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  prodName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#131B2E',
    flex: 1,
    paddingRight: 6
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FAF8FF',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#131B2E'
  },
  ingredientsText: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 16,
    marginTop: 4
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8
  },
  dietTag: {
    backgroundColor: '#E1F2D7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 9999
  },
  dietTagText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4B8C20'
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F2F3FF'
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4
  },
  priceMain: {
    fontSize: 20,
    fontWeight: '800',
    color: '#306C00'
  },
  priceSub: {
    fontSize: 12,
    color: '#64748B'
  },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#5EAA2B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5EAA2B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3
  }
});
