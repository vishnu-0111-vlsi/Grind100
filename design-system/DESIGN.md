---
name: GRIND100
colors:
  surface: '#121319'
  surface-dim: '#121319'
  surface-bright: '#383940'
  surface-container-lowest: '#0d0e14'
  surface-container-low: '#1a1b21'
  surface-container: '#1e1f26'
  surface-container-high: '#292a30'
  surface-container-highest: '#34343b'
  on-surface: '#e3e1ea'
  on-surface-variant: '#b9cbb9'
  inverse-surface: '#e3e1ea'
  inverse-on-surface: '#2f3037'
  outline: '#849585'
  outline-variant: '#3b4b3d'
  surface-tint: '#00e478'
  primary: '#f1ffef'
  on-primary: '#003919'
  primary-container: '#00ff87'
  on-primary-container: '#007138'
  inverse-primary: '#006d36'
  secondary: '#d2bbff'
  on-secondary: '#3f008e'
  secondary-container: '#6001d1'
  on-secondary-container: '#c9aeff'
  tertiary: '#fffaf7'
  on-tertiary: '#3d2f00'
  tertiary-container: '#ffdb79'
  on-tertiary-container: '#795f01'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#60ff98'
  primary-fixed-dim: '#00e478'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#005227'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#ffe08d'
  tertiary-fixed-dim: '#e5c364'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#584400'
  background: '#121319'
  on-background: '#e3e1ea'
  surface-variant: '#34343b'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 44px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.03em
  display-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  title-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.03em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.75rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system powers GRIND100, a gamified competitive exam-prep coach built for ambitious students who thrive on measurable daily progress, streak accountability, and high-stakes focus. The interface evokes relentless momentum, precision, and nocturnal focus—eliminating visual clutter so learners can lock into timed drills, track mastery, and respond to mentor feedback without distraction.

The visual language blends **High-Contrast / Bold** with **Minimalism**:
- **Pure dark surfaces** minimize eye strain during late-night study sessions while making neon telemetry pop.
- **Electric accents** signal state changes immediately—green for mastery and active streaks, purple for mentor mode and XP progression, and amber/crimson for overdue backlogs.
- **Sharp, high-craft geometry** and tabular numerals give every timer, score, and countdown the authority of a precision instrument.

## Colors

The palette is engineered for maximum legibility and immediate state recognition on OLED mobile screens.

- **Canvas & Surfaces:**
  - **Pure Black (`#050507`):** Primary app background and deep recessed containers.
  - **Deep Charcoal (`#0F1016`):** Standard card, sheet, and navigation bar surfaces.
  - **Elevated Charcoal (`#181A24`):** Interactive hover/pressed states and modal surfaces.
- **Accents:**
  - **Electric Neon Green (`#00FF87`):** Primary CTA buttons, active streak flames, mastery indicators, and completed progress rings. Pair with `#050507` text for accessible high-contrast buttons.
  - **Deep Purple (`#7C3AED` / `#9333EA`):** Mentor mode badges, XP gauges, and secondary interactive highlights.
- **Typography & Borders:**
  - **Crisp White (`#F8FAFC`):** Primary headings, body copy, and active metric values.
  - **Muted Slate (`#94A3B8`):** Secondary labels, timestamps, and inactive navigation items.
  - **Subtle Borders:** `rgba(248, 250, 252, 0.08)` for standard cards; `rgba(0, 255, 135, 0.25)` for active streak or mastery cards.
- **Semantic Alerts:**
  - **Warning Amber (`#F59E0B`):** Backlog warnings and approaching deadlines.
  - **Alert Crimson (`#EF4444`):** Roast alerts, broken streak warnings, and critical errors.

## Typography

The type system pairs **Space Grotesk** for bold, geometric display numerals and section headers with **Inter** for crisp, legible body copy and dense UI labels.

- **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to all timers, countdowns, XP counters, streak numbers, and score readouts so digits never jitter during live updates.
- **Mobile Scaling:** Display and large headline roles (`display-lg`, `headline-lg`) automatically step down to their `-mobile` variants below `768px` to preserve breathing room on narrow viewports.
- **Label Treatment:** Status pills and metric captions use `label-md` or `label-sm` in uppercase with slight positive tracking (`0.03em`–`0.04em`) for rapid scanning.

## Layout & Spacing

This design system uses a **fluid grid** optimized for mobile-first thumb reach and dense telemetry:

- **Mobile (`< 640px`):** 4-column fluid grid with `1rem` (`16px`) outer margins and `0.75rem` (`12px`) gutters. Primary actions sit in the bottom third of the viewport.
- **Tablet (`640px – 1024px`):** Expands to an 8-column fluid grid with `1.5rem` margins and `1rem` gutters, allowing side-by-side stat cards and split drill views.
- **Desktop (`> 1024px`):** 12-column fluid grid capped at `1200px` max content width, centered with `2rem` margins.
- **Spacing Rhythm:** Use `space-xs` (`4px`) and `space-sm` (`8px`) for tight internal groupings (e.g., icon-to-label, pill padding), `space-md` (`16px`) for standard card padding and vertical stack gaps, and `space-lg` (`24px`) to `space-xl` (`32px`) to separate major dashboard sections.

## Elevation & Depth

Hierarchy relies on **tonal layers** and **low-contrast 1px outlines** rather than heavy drop shadows, keeping the dark interface crisp and fast.

- **Tonal Surfaces:** Base canvas sits at `#050507`, standard cards at `#0F1016`, and elevated interactive sheets or popovers at `#181A24`.
- **1px Neon-Tinted & Ghost Borders:** Default cards use a `1px solid rgba(248, 250, 252, 0.08)` border. Active streak cards, selected drill modes, or focused inputs shift to `1px solid rgba(0, 255, 135, 0.35)` (or `rgba(124, 58, 237, 0.4)` for mentor mode).
- **Restrained Glow:** Avoid ambient shadows on standard cards. Reserve subtle neon outer glow (`0 0 16px rgba(0, 255, 135, 0.2)`) strictly for primary CTAs and active progress ring endpoints.

## Shapes

A **soft-sharp** shape language (`roundedness: 1`, `0.25rem` base radius) balances technical precision with modern mobile ergonomics:

- **Cards & Containers:** Use `rounded-lg` (`0.5rem`) for standard stat cards and `rounded-xl` (`0.75rem`) for bottom sheets and hero quest cards.
- **Buttons & Inputs:** Use `0.5rem` (`rounded-lg`) for sharp, intentional touch targets.
- **Status Pills & Progress Rings:** Use full pill rounding (`9999px`) for status pills, streak badges, and circular progress indicators to contrast cleanly against the sharper card geometry.

## Components

- **Buttons:**
  - *Primary CTA:* Solid `#00FF87` fill, `#050507` bold `label-lg` text, `0.5rem` radius, `48px` minimum height.
  - *Secondary / Mentor:* `#181A24` fill with `1px solid rgba(124, 58, 237, 0.5)` border and `#F8FAFC` text.
  - *Ghost / Destructive:* Transparent fill with `#94A3B8` text (or `#EF4444` for roast/reset actions).
- **Status Pills & Chips:** Full-pill (`9999px`) containers with `space-xs` vertical and `space-sm` horizontal padding. Use `10%` opacity tinted backgrounds (`rgba(0, 255, 135, 0.12)` for mastery, `rgba(245, 158, 11, 0.12)` for backlog, `rgba(239, 68, 68, 0.12)` for roast alerts) paired with matching `1px` borders and `label-sm` text.
- **Cards:** `#0F1016` background, `0.5rem` radius, `space-md` (`16px`) padding, and `1px solid rgba(248, 250, 252, 0.08)` border.
- **Progress Rings & XP Gauges:** Circular SVG rings with `#181A24` track, `#00FF87` (mastery) or `#7C3AED` (XP) stroke with rounded linecaps, and centered `Space Grotesk` tabular numerals.
- **Lists:** Clean vertical stacks separated by `1px solid rgba(248, 250, 252, 0.06)` dividers, `48px` minimum row height, and right-aligned tabular metrics.
- **Input Fields:** `#050507` recessed fill, `1px solid rgba(248, 250, 252, 0.12)` border, `0.5rem` radius, shifting to `#00FF87` border on focus.
- **Checkboxes & Radio Buttons:** `20px` targets with `#181A24` fill and `1px solid rgba(248, 250, 252, 0.2)` border; checked states fill with `#00FF87` and a `#050507` checkmark.