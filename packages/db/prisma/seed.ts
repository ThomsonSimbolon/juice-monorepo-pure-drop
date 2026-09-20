import { PrismaClient, Role, OrderStatus, DeliveryType, PaymentMethod, PaymentStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding MySQL Database for Juice & Smoothie Monorepo...');

  // 1. Seed Customer User (Emma Watson)
  const user = await prisma.user.upsert({
    where: { email: 'emma.wellness@example.com' },
    update: {},
    create: {
      id: 'usr_emma_default',
      email: 'emma.wellness@example.com',
      fullName: 'Emma Watson',
      phone: '+1 (555) 234-5678',
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYSTwcFIlua6BJT8nVXIY4wkYM0a9dyKRm4NhJWbCDoA-8PcaqqKpk7MrgJRzbneIb3Oa5Pn8FhNi9tCq03gXAYP0YY5a7HbRrVsJzkdYWMqwEybVbmBRFUAZBMyjLzWaq5-gyh2xTApUOr9X9k_lxYNRO5MF7a-Nl3o8JfChkm25Rwp_373UCNw6TIf_tIFfHRABMl41uT5KNiZpEUWlPIaM9nvpLtuzWPicTJWI0Qjf6Qppjuwjv',
      rewardPoints: 320,
      defaultAddress: '742 Evergreen Terrace, Beverly Hills, CA 90210',
      role: Role.customer
    }
  });
  console.log(`✅ Customer seeded: ${user.fullName} (${user.email})`);

  // 2. Seed Admin User
  await prisma.user.upsert({
    where: { email: 'admin@puresip.com' },
    update: {},
    create: {
      id: 'usr_admin_default',
      email: 'admin@puresip.com',
      fullName: 'Store Admin',
      phone: '+1 (555) 999-0000',
      rewardPoints: 0,
      defaultAddress: 'PureSip Central Hub, Los Angeles, CA',
      role: Role.admin
    }
  });

  // 3. Seed Operator / Kitchen Barista (Dan Barista)
  await prisma.user.upsert({
    where: { email: 'operator@puresip.com' },
    update: {},
    create: {
      id: 'usr_operator_dan',
      email: 'operator@puresip.com',
      fullName: 'Dan Barista',
      phone: '+1 (555) 888-1234',
      rewardPoints: 0,
      defaultAddress: 'Kitchen Barista Station 1',
      role: Role.operator
    }
  });

  // 4. Seed Courier (Alex Rivera)
  const courier = await prisma.user.upsert({
    where: { email: 'alex.courier@puresip.com' },
    update: {},
    create: {
      id: 'usr_courier_alex',
      email: 'alex.courier@puresip.com',
      fullName: 'Alex Rivera',
      phone: '+1 (555) 777-5678',
      rewardPoints: 0,
      defaultAddress: 'Beverly Hills Dispatch Hub',
      role: Role.courier
    }
  });
  console.log(`✅ Courier seeded: ${courier.fullName} (${courier.email})`);

  // 5. Seed Categories
  const categoriesData = [
    { id: 'cat_juices', name: 'Juices', slug: 'juices', icon: 'water_drop', sortOrder: 1 },
    { id: 'cat_smoothies', name: 'Smoothies', slug: 'smoothies', icon: 'blender', sortOrder: 2 },
    { id: 'cat_cleanse', name: 'Cleanse Plans', slug: 'cleanse', icon: 'eco', sortOrder: 3 },
    { id: 'cat_shots', name: 'Shots', slug: 'shots', icon: 'bolt', sortOrder: 4 },
    { id: 'cat_bowls', name: 'Bowls', slug: 'bowls', icon: 'bowl_rice', sortOrder: 5 }
  ];

  for (const cat of categoriesData) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, icon: cat.icon, sortOrder: cat.sortOrder },
      create: { id: cat.id, name: cat.name, slug: cat.slug, icon: cat.icon, sortOrder: cat.sortOrder, isActive: true }
    });
  }
  console.log(`✅ ${categoriesData.length} categories seeded`);

  // 6. Seed Products and Sizes
  const productsData = [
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
      sizes: [
        { id: 'size_gv_12', sizeName: '12 oz', price: 35000, isDefault: false },
        { id: 'size_gv_16', sizeName: '16 oz', price: 45000, isDefault: true },
        { id: 'size_gv_20', sizeName: '20 oz', price: 55000, isDefault: false }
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
      sizes: [
        { id: 'size_ap_12', sizeName: '12 oz', price: 45000, isDefault: false },
        { id: 'size_ap_16', sizeName: '16 oz', price: 55000, isDefault: true },
        { id: 'size_ap_20', sizeName: '20 oz', price: 65000, isDefault: false }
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
      sizes: [
        { id: 'size_gg_12', sizeName: '12 oz', price: 38000, isDefault: false },
        { id: 'size_gg_16', sizeName: '16 oz', price: 48000, isDefault: true },
        { id: 'size_gg_20', sizeName: '20 oz', price: 58000, isDefault: false }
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
      sizes: [
        { id: 'size_bh_12', sizeName: '12 oz', price: 40000, isDefault: false },
        { id: 'size_bh_16', sizeName: '16 oz', price: 50000, isDefault: true },
        { id: 'size_bh_20', sizeName: '20 oz', price: 60000, isDefault: false }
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
      sizes: [
        { id: 'size_dp_12', sizeName: '12 oz', price: 45000, isDefault: false },
        { id: 'size_dp_16', sizeName: '16 oz', price: 55000, isDefault: true },
        { id: 'size_dp_20', sizeName: '20 oz', price: 65000, isDefault: false }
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
      sizes: [
        { id: 'size_gs_2', sizeName: '2 oz', price: 25000, isDefault: true },
        { id: 'size_gs_4', sizeName: '4 oz', price: 35000, isDefault: false }
      ]
    }
  ];

  for (const item of productsData) {
    const product = await prisma.product.upsert({
      where: { id: item.id },
      update: {
        name: item.name,
        tagline: item.tagline,
        description: item.description,
        imageUrl: item.imageUrl,
        rating: item.rating,
        calories: item.calories,
        tags: item.tags,
        categoryId: item.categoryId
      },
      create: {
        id: item.id,
        name: item.name,
        tagline: item.tagline,
        description: item.description,
        imageUrl: item.imageUrl,
        rating: item.rating,
        calories: item.calories,
        tags: item.tags,
        categoryId: item.categoryId,
        isActive: true
      }
    });

    for (const size of item.sizes) {
      await prisma.productSize.upsert({
        where: {
          productId_sizeName: {
            productId: product.id,
            sizeName: size.sizeName
          }
        },
        update: { price: size.price, isDefault: size.isDefault },
        create: {
          id: size.id,
          productId: product.id,
          sizeName: size.sizeName,
          price: size.price,
          isDefault: size.isDefault
        }
      });
    }
  }
  console.log(`✅ ${productsData.length} products with sizes seeded`);

  // 7. Seed Cleanse Plans
  const cleansePlans = [
    {
      id: 'cleanse_1_day',
      title: '1 Day Reset Cleanse',
      durationDays: 1,
      bottleCount: 6,
      price: 299000,
      tagline: 'Weekend digestive reboot and metabolic kickstart.',
      isPopular: false,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbXEmSRkqfJE01gxXGp3IkKjiCtjrwNbcMSIjc8wOOM1jGZnGPInkQ2-GlYj5y97To2VcQmnfAUhPjJFz6QwKO2f844yQ-1vH9Y3N3G09JUCeJNKnLJGXEdnnDiYK9w2FrgWOys-_P-hK9rPE0RJbUN8kyGVnMK_oGKXuHJgiEGwfKG8y1skUDp558J92vK1lmnRPO_wwFF4RqW_0TzI-ogptyn_9HNiuPwMNEEaTQynD9M8AmyGNc'
    },
    {
      id: 'cleanse_3_day',
      title: '3 Day Deep Glow Cleanse',
      durationDays: 3,
      bottleCount: 18,
      price: 799000,
      tagline: 'Deep cellular detox, relieves bloat and restores radiant skin glow.',
      isPopular: true,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkj9nNdOF0vLYtXGP5IvKycChkSllkEtD0gAGwrnDecj6cAGPwGDvcZASsPr9MqxBywO9ep35_iFVt8WX9YxWGUES5YSaF0AibKk2mOnvMuhjQVr3ukFAJGRcW4azIarupBIDllKBCjq_L0hO2qYPtbhnlrzv3JhFc5yckgx1obFdIpWG1-5a3PM5qOhAjWf27S_itjVb1f0Wegx8FWBNEfUIrgVNfPFJHWrYPS7qJ_wdXKgcalvkz'
    },
    {
      id: 'cleanse_5_day',
      title: '5 Day Total Rejuvenation',
      durationDays: 5,
      bottleCount: 30,
      price: 1299000,
      tagline: 'Complete biological cleanse, mental clarity, and deep gut restoration.',
      isPopular: false,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJrugQcYg_RnO-nQrKN61sNw0xX4D3-FTaYbETTkMUfcZZZxaZCak9Tud9bXlKfIQbjQPD7ar1_IBJiZGnntvmA3rvyrfFb5QI1PD4XWdAiG2cF84OB2q9NcrQzaTAy8UxREom-lDp4_lf0r8y5kc3peYt8cQp7-icgSCuevjanW0ZWaycuiaqPEOSDEuXHseS35g4Wi56iNETHNoAgYXiITa-XIoHaDgKl8ORPVbaCR0k2vBQpxI1'
    }
  ];

  for (const plan of cleansePlans) {
    await prisma.cleansePlan.upsert({
      where: { id: plan.id },
      update: plan,
      create: { ...plan, isActive: true }
    });
  }
  console.log(`✅ ${cleansePlans.length} cleanse plans seeded`);

  // 8. Seed Sample Order with Courier link
  const orderNumber = 'JS-8821';
  const existingOrder = await prisma.order.findUnique({ where: { orderNumber } });

  if (!existingOrder) {
    await prisma.order.create({
      data: {
        id: 'ord_sample_8821',
        userId: user.id,
        courierId: courier.id,
        orderNumber,
        subtotal: 90000,
        deliveryFee: 10000,
        discount: 0,
        totalAmount: 100000,
        deliveryAddress: 'Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan',
        deliveryType: DeliveryType.asap,
        paymentMethod: PaymentMethod.qris,
        paymentStatus: PaymentStatus.paid,
        status: OrderStatus.blending,
        estimatedDeliveryTime: '20-30 min',
        items: {
          create: [
            {
              id: 'ord_item_1',
              productId: 'prod_green_vitality',
              sizeName: '16 oz',
              quantity: 2,
              unitPrice: 45000,
              totalPrice: 90000
            }
          ]
        }
      }
    });
    console.log(`✅ Sample order ${orderNumber} seeded`);
  }

  // 9. Seed Reward Logs
  await prisma.rewardLog.createMany({
    data: [
      {
        id: 'rew_log_1',
        userId: user.id,
        pointsDelta: 100,
        reason: 'Order #JS-8821 Earn (Rp 1.000 = 1 Poin)'
      },
      {
        id: 'rew_log_2',
        userId: user.id,
        pointsDelta: 100,
        reason: 'Welcome Herbalist Bonus'
      }
    ],
    skipDuplicates: true
  });
  console.log('✅ Reward logs seeded');

  console.log('🎉 Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
