# PureSip / PureDrop • Multiplatform Juice & Smoothie Ordering System

> **Production-Grade Modern Monorepo Architecture**
> Built with TypeScript, React Native Expo SDK 51, Next.js 14 App Router, NativeWind & Tailwind CSS, and MySQL 8.0+ powered by Prisma ORM. Visual references directly aligned 1:1 with `assets-stich/` design system exports.

---

## Architecture Overview

```
juice-monorepo/
├── assets-stich/                     # Stitch.ai UI/UX Design System, tokens & screen references
│   ├── botanical_vitality/
│   ├── home_dashboard/
│   ├── menu_smoothies_catalog/
│   ├── product_detail_green_vitality/
│   ├── cleanse_detox_programs/
│   ├── cart_checkout/
│   └── subscriptions_rewards/
│
├── apps/
│   ├── mobile/                       # React Native • Expo SDK 51 • Expo Router • NativeWind
│   │   ├── app/
│   │   │   ├── index.tsx             # Pixel-perfect Onboarding ("Fresh. Pure. You.")
│   │   │   ├── (tabs)/
│   │   │   │   ├── home.tsx          # Home dashboard ("Hi, Emma 👋", search, promo card, 2-col picks)
│   │   │   │   ├── menu.tsx          # Living menu catalog with category filter pills
│   │   │   │   ├── orders.tsx        # Live order tracking with cargo bike courier updates
│   │   │   │   ├── rewards.tsx       # Vitality Points wallet (320 pts) & Smoothie Club subscription
│   │   │   │   └── profile.tsx       # User profile, botanical preferences & addresses
│   │   │   ├── product/[id].tsx      # Product detail, bottle size selector & floating cart bar
│   │   │   ├── cleanse.tsx           # 1-Day, 3-Day & 5-Day Cleanse programs
│   │   │   ├── cart.tsx              # Basket with steppers, promo code & breakdown
│   │   │   └── checkout.tsx          # Multi-step checkout with ASAP/Scheduled & Apple Pay
│   │   └── package.json
│   │
│   └── web/                          # Next.js 14+ App Router • Tailwind CSS
│       ├── app/
│       │   ├── (shop)/
│       │   │   ├── page.tsx          # Customer Storefront (Hero promo, quick categories, popular picks)
│       │   │   ├── menu/page.tsx     # Menu Catalog with search & size selection
│       │   │   ├── cleanse/page.tsx  # Cleanse programs & 6-bottle protocol guide
│       │   │   ├── cart/page.tsx     # Cart breakdown & promo verification
│       │   │   ├── checkout/page.tsx # Order placement & payment
│       │   │   └── orders/page.tsx   # Live order tracker & delivery proof modal
│       │   ├── (admin)/
│       │   │   └── admin/orders/     # Store Operator Kitchen Dispatcher dashboard
│       │   └── api/                  # Route handlers connecting to MySQL Prisma
│       │       ├── products/route.ts
│       │       ├── cleanse-plans/route.ts
│       │       └── orders/route.ts
│       └── package.json
│
├── packages/
│   ├── shared/                       # Shared Types, Zod Schemas, Pricing & Loyalty calculators
│   ├── store/                        # Shared Zustand store (`useCartStore.ts`)
│   └── db/                           # MySQL 8.0+ Database layer (Prisma ORM & Seed script)
│       ├── prisma/schema.prisma      # Prisma schema targeting MySQL
│       └── prisma/seed.ts            # Seed script for initial catalog & cleanse plans
│
├── package.json                      # pnpm workspaces root configuration
├── pnpm-workspace.yaml               # pnpm workspace definition
├── turbo.json                        # Turborepo task pipeline
└── tsconfig.base.json                # Shared TypeScript compiler options
```

---

## Design System Tokens (`assets-stich/`)

- **Primary Brand Green**: `#5EAA2B` (Hover/Active: `#4B8C20`, Tint: `#E1F2D7` / `#F2F9ED`)
- **Accent Berry**: `#E11D48`
- **Accent Citrus**: `#F59E0B`
- **Surfaces**: Canvas (`#F8FAF5` / `#FAF8FF`), Pure Card White (`#FFFFFF`)
- **Typography**: Plus Jakarta Sans
- **Radius**: Cards (24px `rounded-3xl`), Action Pills (9999px `rounded-full`)

---

## Prerequisites

- **Node.js**: `v18.0.0` or higher (Tested on Node `v22.22.1`)
- **pnpm**: `v9.0.0` or higher (Using pnpm workspaces, tested on pnpm `v10.32.1`)
- **MySQL Server**: `v8.0+` (Local MySQL or cloud provider such as PlanetScale, AWS RDS, or Railway)

---

## Getting Started

### 1. Install Dependencies
Run from the root directory using **pnpm**:
```bash
pnpm install
```

### 2. Configure MySQL Database
Copy `.env.example` to `.env` in the root directory (or customize `packages/db/.env`):
```bash
cp .env.example .env
```

Update your MySQL connection credentials:
```env
DATABASE_URL="mysql://root:@127.0.0.1:3306/juice_ordering_db"
```

Create the database in MySQL (if not already created):
```sql
CREATE DATABASE IF NOT EXISTS juice_ordering_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Generate Prisma Client & Push Schema to MySQL
```bash
# Generate typed Prisma client
pnpm --filter @juice/db db:generate

# Push schema directly to MySQL database
pnpm --filter @juice/db db:push

# Seed database with initial products, cleanse plans, and demo orders
pnpm --filter @juice/db db:seed
```

*(Note: If MySQL is not running locally during development, both Web and Mobile apps automatically fall back to the `@juice/shared` catalog dataset so you can preview the UI seamlessly).*

---

## Running Applications

### Start the Next.js 14 Web Application
```bash
pnpm --filter @juice/web dev
```
- Customer Storefront: **http://localhost:3000**
- Living Menu Catalog: **http://localhost:3000/menu**
- Cleanse Plans: **http://localhost:3000/cleanse**
- Cart & Checkout: **http://localhost:3000/cart**
- Live Order Tracker: **http://localhost:3000/orders**
- Store Operator Dispatcher: **http://localhost:3000/admin/orders**

### Start the React Native Expo Mobile App
```bash
pnpm --filter @juice/mobile start
```
Then press:
- `a` to open Android Emulator
- `i` to open iOS Simulator
- `w` to open in Web Browser
- Or scan the QR code with **Expo Go** on your physical phone.

---

## Verification & Type Safety

Run TypeScript compile check across all workspace packages:
```bash
pnpm turbo run check-types
```

Run linter:
```bash
pnpm turbo run lint
```
