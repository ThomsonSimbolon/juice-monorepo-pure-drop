import { Category, Product, CleansePlan, UserProfile } from './types';

export const MOCK_USER: UserProfile = {
  id: 'usr_emma_default',
  email: 'emma.wellness@example.com',
  fullName: 'Emma Watson',
  phone: '+62 812-3456-7890',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv',
  rewardPoints: 320,
  defaultAddress: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
  role: 'customer'
};

export const MOCK_CATEGORIES: Category[] = [
  { id: 'cat_juices', name: 'Juices', slug: 'juices', icon: 'water_drop', sortOrder: 1, isActive: true },
  { id: 'cat_smoothies', name: 'Smoothies', slug: 'smoothies', icon: 'blender', sortOrder: 2, isActive: true },
  { id: 'cat_cleanse', name: 'Cleanse Plans', slug: 'cleanse', icon: 'eco', sortOrder: 3, isActive: true },
  { id: 'cat_shots', name: 'Shots', slug: 'shots', icon: 'bolt', sortOrder: 4, isActive: true },
  { id: 'cat_bowls', name: 'Bowls', slug: 'bowls', icon: 'bowl_rice', sortOrder: 5, isActive: true }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod_green_vitality',
    categoryId: 'cat_juices',
    name: 'Green Vitality Juice',
    tagline: 'Deep detox & alkalizing morning energy',
    description: 'Crisp, raw, cold-pressed green juice packed with nutrient-dense botanical greens and fresh lemon ginger lift. Handcrafted daily for cellular glow and vitality.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
    rating: 4.9,
    calories: '110 kcal',
    tags: ['Cold-Pressed', '100% Organic', 'Raw', 'Detox'],
    isActive: true,
    ingredients: ['Organic Spinach', 'Celery', 'Green Apple', 'Lime', 'Ginger', 'Parsley'],
    sizes: [
      { id: 'size_gv_12', productId: 'prod_green_vitality', sizeName: '12 oz', price: 35000, isDefault: false },
      { id: 'size_gv_16', productId: 'prod_green_vitality', sizeName: '16 oz', price: 45000, isDefault: true },
      { id: 'size_gv_20', productId: 'prod_green_vitality', sizeName: '20 oz', price: 55000, isDefault: false }
    ]
  },
  {
    id: 'prod_acai_power',
    categoryId: 'cat_smoothies',
    name: 'Acai Power Smoothie',
    tagline: 'High-protein antioxidant recovery blend',
    description: 'Wild harvested Brazilian acai whipped with organic blueberries, plant protein, creamy almond butter, and potassium-rich bananas.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrugQcYg_RnO-nQrKN61sNw0xX4D3-FTaYbETTkMUfcZZZxaZCak9Tud9bXlKfIQbjQPD7ar1_IBJiZGnntvmA3rvyrfFb5QI1PD4XWdAiG2cF84OB2q9NcrQzaTAy8UxREom-lDp4_lf0r8y5kc3peYt8cQp7-icgSCuevjanW0ZWaycuiaqPEOSDEuXHseS35g4Wi56iNETHNoAgYXiITa-XIoHaDgKl8ORPVbaCR0k2vBQpxI1',
    rating: 5.0,
    calories: '280 kcal',
    tags: ['High Protein', 'Antioxidant', 'Dairy-Free'],
    isActive: true,
    ingredients: ['Organic Acai', 'Banana', 'Blueberry', 'Hemp Protein', 'Almond Butter'],
    sizes: [
      { id: 'size_ap_12', productId: 'prod_acai_power', sizeName: '12 oz', price: 38000, isDefault: false },
      { id: 'size_ap_16', productId: 'prod_acai_power', sizeName: '16 oz', price: 48000, isDefault: true },
      { id: 'size_ap_20', productId: 'prod_acai_power', sizeName: '20 oz', price: 58000, isDefault: false }
    ]
  },
  {
    id: 'prod_golden_glow',
    categoryId: 'cat_juices',
    name: 'Golden Glow Turmeric',
    tagline: 'Anti-inflammatory immune protection',
    description: 'Cold-pressed root elixir blending organic turmeric, crisp sweet carrots, Valencia orange, and fiery Peruvian ginger with a pinch of black pepper.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlnd6j-waWrH1_Nw9FG0EYIwQG_dNHK3pAegr0Cq8tqja-KOlrDaWriFOvmvTA0dxW1FwGAZP_VXEXtCW0msufEp7_ASy-t6YRqpReMb9lgvAKSUtYZgTIew8T6TlXO1RXW2P_HJFHDLFgxTGuMz7hJjyDBbQhDI1aavseQQxlppad5zdTDnvyz274EE2HnFiiv3bJIN26lJl_k5DsivOBlS2dTS-NeVh2DjRZoFdus8mWiVfSN7-8',
    rating: 4.8,
    calories: '135 kcal',
    tags: ['Immunity', 'Cold-Pressed', 'Raw Roots'],
    isActive: true,
    ingredients: ['Fresh Turmeric Root', 'Carrot', 'Orange', 'Ginger', 'Cayenne'],
    sizes: [
      { id: 'size_gg_12', productId: 'prod_golden_glow', sizeName: '12 oz', price: 35000, isDefault: false },
      { id: 'size_gg_16', productId: 'prod_golden_glow', sizeName: '16 oz', price: 45000, isDefault: true },
      { id: 'size_gg_20', productId: 'prod_golden_glow', sizeName: '20 oz', price: 55000, isDefault: false }
    ]
  },
  {
    id: 'prod_berry_hydrate',
    categoryId: 'cat_smoothies',
    name: 'Berry Hydrate Smoothie',
    tagline: 'Hydrating watermelon mint refresher',
    description: 'Electrolyte-loaded organic watermelon and sweet ripe strawberries paired with crisp garden mint and pure raw young coconut water.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvNG9KJIdGW08Q3DG7dc-8cHOwpfbZbAcHV2gzyTLZ4hfSZ-ulo7da3DELMuPeWmfeW9EXOD1QOlADgWIpEBwUadwi29zu_87yera7351rVjsB-0qhP_qL5FgOOfgp1caBcO-n4oIMC1x36fvVQKlzB7P2ld8yoSZw2LFAB3jCctgchBiMi5ge-H2tzqeh5jtbAoeG8pGIn-BuMiKbi-6Uqdo0z7ZKPuE-4qs8rNhujfg-uJFhES24',
    rating: 4.9,
    calories: '160 kcal',
    tags: ['Hydration', 'Refresher', 'Electrolytes'],
    isActive: true,
    ingredients: ['Strawberries', 'Watermelon', 'Coconut Water', 'Mint', 'Lime'],
    sizes: [
      { id: 'size_bh_12', productId: 'prod_berry_hydrate', sizeName: '12 oz', price: 38000, isDefault: false },
      { id: 'size_bh_16', productId: 'prod_berry_hydrate', sizeName: '16 oz', price: 48000, isDefault: true },
      { id: 'size_bh_20', productId: 'prod_berry_hydrate', sizeName: '20 oz', price: 58000, isDefault: false }
    ]
  },
  {
    id: 'prod_dragon_punch',
    categoryId: 'cat_smoothies',
    name: 'Dragon Punch Bowl Elixir',
    tagline: 'Vibrant pink pitaya & tropical mango',
    description: 'Vibrant fuchsia dragon fruit blended with tropical Alphonso mango, passionfruit juice, and unsweetened coconut milk.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj9nNdOF0vLYtXGP5IvKycChkSllkEtD0gAGwrnDecj6cAGPwGDvcZASsPr9MqxBywO9ep35_iFVt8WX9YxWGUES5YSaF0AibKk2mOnvMuhjQVr3ukFAJGRcW4azIarupBIDllKBCjq_L0hO2qYPtbhnlrzv3JhFc5yckgx1obFdIpWG1-5a3PM5qOhAjWf27S_itjVb1f0Wegx8FWBNEfUIrgVNfPFJHWrYPS7qJ_wdXKgcalvkz',
    rating: 4.9,
    calories: '210 kcal',
    tags: ['Tropical', 'Vitamins A & C', 'Vegan'],
    isActive: true,
    ingredients: ['Red Pitaya Dragonfruit', 'Mango', 'Pineapple', 'Coconut Milk', 'Chia Seeds'],
    sizes: [
      { id: 'size_dp_12', productId: 'prod_dragon_punch', sizeName: '12 oz', price: 40000, isDefault: false },
      { id: 'size_dp_16', productId: 'prod_dragon_punch', sizeName: '16 oz', price: 50000, isDefault: true },
      { id: 'size_dp_20', productId: 'prod_dragon_punch', sizeName: '20 oz', price: 60000, isDefault: false }
    ]
  },
  {
    id: 'prod_ginger_immunity_shot',
    categoryId: 'cat_shots',
    name: 'Fiery Ginger Immunity Shot',
    tagline: 'Potent concentrated boost',
    description: '2 oz pure powerhouse shot of wild cold-pressed ginger root, fresh lemon juice, turmeric extract, and a pinch of fiery cayenne.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlnd6j-waWrH1_Nw9FG0EYIwQG_dNHK3pAegr0Cq8tqja-KOlrDaWriFOvmvTA0dxW1FwGAZP_VXEXtCW0msufEp7_ASy-t6YRqpReMb9lgvAKSUtYZgTIew8T6TlXO1RXW2P_HJFHDLFgxTGuMz7hJjyDBbQhDI1aavseQQxlppad5zdTDnvyz274EE2HnFiiv3bJIN26lJl_k5DsivOBlS2dTS-NeVh2DjRZoFdus8mWiVfSN7-8',
    rating: 5.0,
    calories: '35 kcal',
    tags: ['Immunity', 'High Potency', 'Pure Cold-Pressed'],
    isActive: true,
    ingredients: ['Ginger Root', 'Lemon', 'Turmeric', 'Cayenne', 'Oil of Oregano'],
    sizes: [
      { id: 'size_gs_2', productId: 'prod_ginger_immunity_shot', sizeName: '2 oz', price: 25000, isDefault: true },
      { id: 'size_gs_4', productId: 'prod_ginger_immunity_shot', sizeName: '4 oz', price: 35000, isDefault: false }
    ]
  }
];

export const MOCK_CLEANSE_PLANS: CleansePlan[] = [
  {
    id: 'cleanse_1_day',
    title: '1 Day Reset Cleanse',
    durationDays: 1,
    bottleCount: 6,
    price: 299000,
    tagline: 'Weekend digestive reboot and metabolic kickstart.',
    isPopular: false,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc',
    isActive: true
  },
  {
    id: 'cleanse_3_day',
    title: '3 Day Deep Glow Cleanse',
    durationDays: 3,
    bottleCount: 18,
    price: 799000,
    tagline: 'Deep cellular detox, relieves bloat and restores radiant skin glow.',
    isPopular: true,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj9nNdOF0vLYtXGP5IvKycChkSllkEtD0gAGwrnDecj6cAGPwGDvcZASsPr9MqxBywO9ep35_iFVt8WX9YxWGUES5YSaF0AibKk2mOnvMuhjQVr3ukFAJGRcW4azIarupBIDllKBCjq_L0hO2qYPtbhnlrzv3JhFc5yckgx1obFdIpWG1-5a3PM5qOhAjWf27S_itjVb1f0Wegx8FWBNEfUIrgVNfPFJHWrYPS7qJ_wdXKgcalvkz',
    isActive: true
  },
  {
    id: 'cleanse_5_day',
    title: '5 Day Total Rejuvenation',
    durationDays: 5,
    bottleCount: 30,
    price: 1299000,
    tagline: 'Complete biological cleanse, mental clarity, and deep gut restoration.',
    isPopular: false,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrugQcYg_RnO-nQrKN61sNw0xX4D3-FTaYbETTkMUfcZZZxaZCak9Tud9bXlKfIQbjQPD7ar1_IBJiZGnntvmA3rvyrfFb5QI1PD4XWdAiG2cF84OB2q9NcrQzaTAy8UxREom-lDp4_lf0r8y5kc3peYt8cQp7-icgSCuevjanW0ZWaycuiaqPEOSDEuXHseS35g4Wi56iNETHNoAgYXiITa-XIoHaDgKl8ORPVbaCR0k2vBQpxI1',
    isActive: true
  }
];
