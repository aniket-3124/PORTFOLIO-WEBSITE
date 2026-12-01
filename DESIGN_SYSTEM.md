# ANIKET GUPTA — PORTFOLIO DESIGN SYSTEM

## 1. CREATIVE DIRECTION
- **Style:** Contemporary interior design editorial publication (architectural monograph aesthetic).
- **Tone:** Minimalist, warm, tactile, architectural, sophisticated, image-led.
- **Audience:** Architecture firms, interior design studios, real estate developers, private residential clients.
- **Rules:** No generic SaaS patterns, no neon, no glassmorphism, no gradients, no skill percentage bars, no gimmick custom cursors.

---

## 2. COLOR SYSTEM (60 / 30 / 10 RULE)

### 60% DOMINANT — Warm Limestone
- Primary: `#F3F0E9`
- Derived Tone 1: `#E7E2D8` (Surface / subtle borders / secondary containers)
- Derived Tone 2: `#D8D1C5` (Input borders / subtle dividers)

### 30% SECONDARY — Architectural Charcoal
- Primary: `#292A27`
- Derived Tone 1: `#454642` (Subtle text / captions)
- Derived Tone 2: `#656661` (Muted labels / metadata)
- Derived Tone 3: `#E8E8E5` (Subtle line divider on charcoal)

### 10% ACCENT — Muted Terracotta
- Primary: `#B56F52` (Primary CTA buttons, active markers, focal accents)
- Hover State: `#9D5E45`
- Subtle Surface: `#E6CFC4`

### Strict Color Constraints:
- No additional accent hues.
- No gradients or color overlays on architectural renders.
- Avoid pure white (`#FFFFFF`) and pure black (`#000000`).

---

## 3. TYPOGRAPHY SYSTEM

- **Display & Headings:** Space Grotesk (Weights: 400, 500, 600)
- **Body & Interface:** Inter (Weights: 400, 500, 600)

### Scale (Desktop / Mobile):
- **Display XL:** 88px / 48px (Line-height: 1.05)
- **Display L:** 64px / 40px (Line-height: 1.1)
- **H1:** 48px / 36px (Line-height: 1.15)
- **H2:** 36px / 28px (Line-height: 1.2)
- **H3:** 24px / 22px (Line-height: 1.3)
- **H4:** 20px / 18px (Line-height: 1.4)
- **Body Large:** 18px / 16px (Line-height: 1.6)
- **Body:** 16px / 15px (Line-height: 1.6)
- **Body Small:** 14px / 13px (Line-height: 1.55)
- **Label / Tag:** 12px / 12px (Uppercase, tracking: 0.08em)

---

## 4. GRID & SPACING SPECIFICATION

- **Desktop:** 12 columns, max-width 1320px, 60px side margins, 24px column gap. Section spacing: 120px–160px.
- **Tablet:** 8 columns, 32px side margins, 20px gutter. Section spacing: 80px–112px.
- **Mobile:** 4 columns, 20px side margins, 16px gutter. Section spacing: 64px–80px.
- **8px Base Spacing Scale:** 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 80px, 120px, 160px.

---

## 5. COMPONENT SPECIFICATIONS

### Buttons
- **Primary:** Height 52px, padding 0 24px, radius 2px, bg `#B56F52`, text `#F3F0E9`, Inter 14px 500. Hover: bg `#9D5E45`.
- **Secondary:** Height 52px, transparent, border 1px `#292A27`, text `#292A27`, radius 2px. Hover: bg `#292A27`, text `#F3F0E9`.
- **Text Link:** Transparent, subtle bottom underline indicator, touch target min 44x44px.

### Cards
- Radius: 0–2px.
- No dropshadows, no glassmorphism, no gradient overlays.
- Image-led container. Hover image scale: 1.02 (200–300ms transition).

### Before / After Component
- Aspect ratio: 16:9 preferred.
- 44px circular handle, accessible touch/mouse/keyboard slider.
- Zero color filters; exact visual alignment between before/after renders.

### Form Inputs
- Height 56px (Textarea min 160px), border 1px `#D8D1C5`, radius 2px, font Inter 16px.
- Focus: border `#B56F52`, visible focus ring. Always visible labels.

### Navigation
- Height: 76px sticky.
- Logo left: Space Grotesk 18px 500.
- Links right: Inter 13px 500, 32px gap, terracotta active indicator.
