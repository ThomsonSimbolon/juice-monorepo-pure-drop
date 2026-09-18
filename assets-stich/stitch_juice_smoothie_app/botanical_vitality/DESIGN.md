---
name: Botanical Vitality
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#414939'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#717a67'
  outline-variant: '#c0cab4'
  surface-tint: '#306c00'
  primary: '#306c00'
  on-primary: '#ffffff'
  primary-container: '#5eaa2b'
  on-primary-container: '#163800'
  inverse-primary: '#8bdb57'
  secondary: '#54634e'
  on-secondary: '#ffffff'
  secondary-container: '#d7e8cd'
  on-secondary-container: '#596953'
  tertiary: '#855300'
  on-tertiary: '#ffffff'
  tertiary-container: '#d48700'
  on-tertiary-container: '#462a00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a6f870'
  primary-fixed-dim: '#8bdb57'
  on-primary-fixed: '#0a2100'
  on-primary-fixed-variant: '#225100'
  secondary-fixed: '#d7e8cd'
  secondary-fixed-dim: '#bbcbb2'
  on-secondary-fixed: '#121f0e'
  on-secondary-fixed-variant: '#3c4b37'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '800'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 10px
    fontWeight: '700'
    lineHeight: 12px
    letterSpacing: 0.04em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system expresses a vibrant, unadulterated botanical lifestyle. Designed for health-conscious, on-the-go individuals seeking cold-pressed juices, functional elixirs, and nutrient-dense smoothies, the visual language balances pure organic simplicity with energetic culinary delight.

The style pairs a crisp modern iOS layout with tactile, fluid botanical softness. Generous negative space mirrors the cleanliness of pure ingredients, while soft green ambient glows, generous continuous curves, and luminous fruit accents evoke freshness, dewiness, and living nutrition.

## Colors

The palette draws directly from living produce:
- **Primary (`#5EAA2B`):** Avocado leaf green, used for primary calls-to-action, key selection states, and brand highlights.
- **Deep Botanical (`#4B8C20`):** Grounded companion green for pressed states, high-contrast badges, and dark accents.
- **Secondary (`#E1F2D7`):** Dewy soft mint green for pill chips, card washes, secondary badges, and subtle callout containers.
- **Tertiary Citrus (`#F59E0B`):** Energizing citrus orange/yellow for boost tags, immune functional highlights, ratings, and active promotional banners.
- **Accent Berry Crimson (`#E11D48`):** Antioxidant berry pink/crimson for cold-pressed cleanse callouts, nutritional warnings, favorited states, and badge counters.
- **Neutral Ink (`#0F172A`):** Deep slate text delivering crisp legibility against pale backdrops.
- **Muted Neutral (`#64748B`):** Secondary slate for volume metrics, metadata, and inactive icons.
- **Backgrounds:** Pure crisp white (`#FFFFFF`) for elevated cards and sheets, anchored over a soft, tinted organic canvas (`#F8FAF5`).

## Typography

Plus Jakarta Sans governs the mobile typography with warm, geometric humanism. 

Display and headline styles carry tighter negative letter spacing to project premium editorial confidence. Body text maintains comfortable vertical rhythm to ensure effortless skimming of botanical ingredients, cleanse steps, and cold-pressed flavor profiles. Numerical values on prices and nutritional stats utilize semi-bold tabular figures for fast optical scanning in carts and order summaries.

## Layout & Spacing

The mobile layout adheres strictly to iOS human interface standards with a botanical breathing room:
- **Screen Margin:** 20px (`1.25rem`) fixed outer margins ensure product imagery and touch targets stay clear of edge gestures.
- **Card Padding:** Deep internal breathing room: 20px–24px horizontal and vertical padding for product detail containers.
- **Content Stacking:** Fluid single-column lists for customization flows, and dynamic 2-column grids (16px gutters) for juice browse screens.
- **Safe Area Insets:** Navigation and sticky ordering toolbars observe bottom notch areas with translucent white glass protection.

## Elevation & Depth

Visual hierarchy uses luminous organic diffuse lighting instead of dull grey drop shadows:
- **Surface Tier 0 (Canvas):** Base background tinted in warm organic cream `#F8FAF5`.
- **Surface Tier 1 (Cards & Modules):** Pure `#FFFFFF` surfaces lifted with organic leaf-tinted shadows: `0 8px 24px -4px rgba(94, 170, 43, 0.12)`.
- **Surface Tier 2 (Floating Cart Bar & Active Sheets):** Crisp `#FFFFFF` with `backdrop-filter: blur(20px)` and an ambient dual-layer shadow: `0 12px 36px -6px rgba(15, 23, 42, 0.08), 0 4px 16px 0 rgba(94, 170, 43, 0.08)`.
- **Pressed & Inset Surfaces:** Subtle inward border of `1px solid rgba(94, 170, 43, 0.15)` paired with a soft background wash of `#E1F2D7`.

## Shapes

The geometric signature uses deep, continuous curves reflecting sliced fruits, smooth river stones, and organic plant forms.

- **Product & Category Cards:** 24px to 32px rounded corners (`rounded-2xl` to `rounded-3xl`) creating a welcoming, friendly, soft-touch aesthetic.
- **Interactive Controls:** Full pill shapes (9999px border-radius) for all primary buttons, bottom action bars, chips, and counters.
- **Imagery Containers:** Enclosed in continuous squircle or organic rounded masks to complement juice bottle silhouettes.

## Components

- **Buttons:**
  - *Primary Button:* 9999px pill shape, solid `#5EAA2B` fill, pure white `#FFFFFF` bold typography, elevation with `0 6px 18px rgba(94, 170, 43, 0.28)`. Height 54px for comfortable thumb strike.
  - *Secondary Button:* Pill shape, `#E1F2D7` mint background, `#4B8C20` text, zero shadow.
  - *Add-to-Bag Stepper:* Pill-shaped counter capsule with `+` and `−` symbols in deep botanical green and an organic cream center.
- **Chips & Tags:**
  - *Dietary & Allergen Tags (e.g., Raw, USDA Organic, Cold-Pressed):* Compact 14px vertical height, 9999px radius, filled with `#E1F2D7` and `#4B8C20` text.
  - *Citrus Boost Badge:* Warm `#F59E0B` tint with high-contrast text for immunity shots and ginger boosters.
  - *Detox / Cleanse Highlight:* Berry `#E11D48` tag for seasonal or targeted cleanse regimens.
- **Cards:**
  - *Juice Product Card:* 28px border-radius, pure `#FFFFFF` background, leaf shadow elevation. Features high-res bottle cutouts overlapping the top edge, botanical title, volume specification, ingredient pills, and an instant floating `+` pill trigger.
- **Input Fields & Search:**
  - Search bar styled as a full pill (50px height), tinted in `#FFFFFF` with a `1px solid rgba(94, 170, 43, 0.15)` border and a botanical leaf search icon.
- **Lists & Modifiers:**
  - Customization sheets use rounded radio rows (e.g., "Almond Milk", "Oat Milk", "Coconut Water") bounded by 16px soft containers that shift to an organic `#E1F2D7` border and background when selected.
- **Nutritional Meter:**
  - Segmented macro and botanical ingredient bars styled with pill-rounded track ends, colored dynamically by ingredient profile (leaf green for greens, citrus yellow for roots, berry crimson for acai/beets).