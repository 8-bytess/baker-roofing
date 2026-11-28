# Forgeline Reference Website — UI/UX & Design Language Analysis

**Reference URL:** [https://forgeline.vercel.app/](https://forgeline.vercel.app/)  
**Analyzed At:** 2026-11-27  
**Artifacts Stored in:** `design/reference/screenshots/`

---

## 1. Overall Design Philosophy

Forgeline embraces an **architectural brutalist / modern industrial minimalism** aesthetic. Rather than typical consumer-grade rounded cards, playful gradients, or soft shadows, Forgeline evokes:
- **Raw strength & permanence:** Inspired by steel framing, concrete foundations, and precision engineering.
- **Editorial precision:** Heavy condensed display type contrasted with spacious, razor-sharp geometric body typography.
- **Zero fluff:** Content is presented with absolute intentionality. Every section has purpose, high contrast, and structural boundaries.
- **Micro-industrial details:** Numbered technical indices (e.g., `[ 01 ]`, `02/06`), technical grids, hairline borders (`1px solid rgba(22, 19, 15, 0.12)`), and razor-sharp rectangular geometry (`border-radius: 0px`).

---

## 2. Color Palette & Token System

| Role | Name | HEX Code | RGB | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas Primary** | Warm Plaster / Sandstone | `#EEEAE1` | `rgb(238, 234, 225)` | Main page background, light sections |
| **Text & Dark Canvas** | Forged Obsidian / Charcoal | `#16130F` | `rgb(22, 19, 15)` | Primary typography, dark inverted sections, solid buttons |
| **Accent Primary** | Molten Industrial Orange | `#FF4A1C` | `rgb(255, 74, 28)` | CTAs, active status indicators, highlight badges |
| **Accent Secondary**| Terracotta Warm Orange | `#FF7A57` | `rgb(255, 122, 87)` | Hover states, subtle accent tags |
| **Card / Surface Light**| Bone White | `#F7F4ED` | `rgb(247, 244, 237)` | Cards on light sections, input fills |
| **Card / Surface Dark** | Carbon Slate | `#2A2620` | `rgb(42, 38, 32)` | Feature cards on dark sections |
| **Border / Rule Light** | Muted Sand Line | `#D7D1C2` | `rgb(215, 209, 194)` | Section dividers, grid lines |
| **Muted Text** | Weathered Ash | `#575A61` | `rgb(87, 90, 97)` | Secondary body copy, technical labels, metadata |

---

## 3. Typography & Hierarchy

### Font Families
1. **Headings & Display:** `"Big Shoulders Display", sans-serif`
   - Heavy industrial aesthetic, condensed proportions, punchy and monumental.
2. **Body & UI Elements:** `"Hanken Grotesk", sans-serif`
   - Modern neo-grotesque, ultra-clean reading experience, neutral and highly legible.

### Typographic Hierarchy Scale
* **Hero Headline (H1):** `56px` to `72px`, Weight `800`, Line-height: `0.9` to `1.0`, Letter-spacing: `-0.02em`, Uppercase.
* **Section Heading (H2):** `38px` to `44px`, Weight `800`, Line-height: `0.95`, Uppercase.
* **Card / Service Title (H3):** `26px` to `30px`, Weight `800`, Line-height: `1.0`, Uppercase.
* **Subheaders & Labels:** `12px` to `14px`, Weight `700`, Letter-spacing: `0.08em`, Uppercase (often monospaced or bracketed `[ 01 ]`).
* **Body Text:** `16px` to `17px`, Weight `400`, Line-height: `1.6`, Letter-spacing: `-0.01em`, Color `#575A61` or `#16130F`.

---

## 4. Layout Structure & Spacing System

- **Container Width:** Max `1440px` with generous side gutters (`clamp(1.5rem, 5vw, 4rem)`).
- **Vertical Spacing:** Generous breathing room between sections (`80px` to `140px` padding top/bottom).
- **Grid Patterns:**
  - Asymmetric 2-column hero: Large left-aligned punchy headline + concise narrative paragraph with CTA on right or below.
  - Multi-column grid for services and project metrics (3-column desktop, 2-column tablet, 1-column mobile).
  - Explicit hairline separator lines creating distinct architectural zones rather than floating cards.

---

## 5. UI Elements & Interaction States

### Buttons & Interactive CTAs
- **Shape:** Strictly rectangular (`border-radius: 0px`).
- **Solid Button:** Background `#16130F`, text `#EEEAE1`, border `2px solid #16130F`.
  - Hover: Inverts to background `#FF4A1C` (Molten Orange) or `#EEEAE1` with black border/text, accompanied by smooth color shift (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Ghost Button:** Transparent background, `2px solid #16130F`, uppercase bold label.
  - Hover: Background fills `#16130F` with `#EEEAE1` text.
- **Nav CTA:** Fixed pill or sharp button with trailing micro-arrow (`→`) that glides slightly right on hover.

### Navigation Header
- Minimal sticky navigation bar with light frosted glass or solid `#EEEAE1` background.
- Clean wordmark logo with geometric icon.
- Uppercase navigational links with subtle underlines or dot indicators for active page.
- Direct contact/quote CTA prominent on the right.

### Footer Composition
- Inverted deep obsidian (`#16130F`) background.
- Large typographic sign-off, structured multi-column navigation, direct contact numbers, address, copyright, and subtle architectural badge.

---

## 6. Image Treatment & Visual Placement

- **Ratios:** 16:10 or 4:3 architectural aspect ratios.
- **Color Grading:** Controlled color temperature matching the canvas tones (warm earthy stone, charcoal slate, steel metallic, and subtle warm amber/orange accents).
- **Framing:** Razor-sharp corners (`0px` radius) with hairline borders or edge-to-edge full width within container columns.
- **Image Reveal:** Smooth translate/fade reveals or parallax depth on scroll.

---

## 7. Responsiveness & Breakpoints

- **Desktop (1440px+):** Grand scale headings, wide asymmetric columns, rich whitespace.
- **Laptop (1024px):** Adjusted font scales (`H1 ~ 48px`), 2 to 3 column grids maintained.
- **Tablet (768px):** Stacks complex multi-columns into balanced 2-column or full-width blocks; navigation converts to compact drawer or clean stacked bar.
- **Mobile (375px & 430px):**
  - Full-width hero with punchy condensed typography that avoids awkward line breaks.
  - Single-column cards with touch-friendly button targets (minimum `48px` tap target).
  - Clean drawer overlay menu triggered by minimal 2-bar burger toggle.
  - Zero horizontal overflow.

---

## 8. Key Reference Screenshots Catalog

All captured reference screenshots are stored in `design/reference/screenshots/`:
1. `01_desktop_fullpage.png` — Full desktop presentation
2. `02_header_nav.png` — Navigation bar and brand mark
3. `03_hero_section.png` — Hero section with H1 and primary CTA
4. `04_section_0.png` — Intro / statement section
5. `05_section_1.png` — Highlight numbers / ticker
6. `06_section_2.png` — Capabilities & services grid
7. `07_section_3.png` — Feature showcase & craftsmanship
8. `08_section_4.png` — Project portfolio showcase
9. `09_section_5.png` — Process phases & execution timeline
10. `10_footer.png` — Deep obsidian footer and architectural contact area
11. `11_tablet_fullpage.png` — Tablet responsive layout (768px)
12. `12_mobile_375_fullpage.png` — Mobile viewport layout (375px)
13. `13_mobile_430_fullpage.png` — Mobile viewport layout (430px)
