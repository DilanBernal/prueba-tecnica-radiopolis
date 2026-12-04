---
name: "Radiopolis Eventos"
description: "Warm, minimalist internal application design system for Radiopolis Eventos with terracotta accents, cream surfaces, and Inter typography."
---

## Overview

Radiopolis Eventos is an internal corporate web application designed for clarity, warmth, and focus. The interface uses a **Minimalist** aesthetic: generous whitespace, a restrained warm-neutral palette anchored by a terracotta accent, crisp hairline borders, and clean Inter typography without gradients or decorative clutter.

## Colors

The palette pairs warm cream and pure white surfaces with deep espresso text and a signature terracotta accent (`#C87941`). Borders use a soft warm sand (`#E8DDD3`) to separate surfaces gently.

- **Canvas (`#FAF7F2`):** Full-screen warm cream background.
- **Surface (`#FFFFFF`):** Elevated card and container surface.
- **Terracota (`#C87941`):** Brand accent used for primary actions and key iconography, with `#AE642E` for hover states.
- **Text (`#2D241E` / `#6B5D52`):** Espresso brown for primary headings and body copy; muted taupe for secondary labels, helper notes, and footers.

```yaml
colors:
  canvas: "#FAF7F2"
  surface: "#FFFFFF"
  surface-pill: "#F3ECE3"
  avatar-warm: "#E8C9A8"
  on-surface: "#2D241E"
  on-surface-muted: "#6B5D52"
  terracota: "#C87941"
  terracota-hover: "#AE642E"
  terracota-tint: "#FFEDE4"
  border-warm: "#E8DDD3"
  status-ready: "#7A9E7E"
  status-preparing: "#D9A441"
  surface-white: "#FFFFFF"
  danger-warm: "#B85C4A"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

All text uses **Inter** across headings, body copy, and UI labels. Headings use semibold (`600`) weight for clear hierarchy, while body copy and supporting metadata use regular (`400`) weight.

```yaml
typography:
  headline-lg:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.3px
  headline-page:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-compact:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  label-xs:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0px
```

## Layout & Spacing

The layout favors centered, single-column focus for authentication and utility flows (max-width `400px` for focused forms) and a clean `1200px` max-width container for broader workspace views. Spacing follows a `4px` base step with generous internal card padding (`40px` for auth cards, `20px` for list cards) and `12px` button padding.

```yaml
spacing:
  xs: 4px
  sm: 8px
  pill-x: 10px
  md: 12px
  lg: 16px
  card-compact: 20px
  xl: 24px
  2xl: 32px
  card: 40px
  section: 48px
```

## Elevation & Depth

Hierarchy relies on surface contrast (`#FFFFFF` cards over `#FAF7F2` canvas), crisp `1px` warm borders (`#E8DDD3`), and very subtle warm ambient shadows (`0 2px 8px rgba(45, 36, 30, 0.04)`). Do not use gradients, glassmorphism, backdrop blurs, or heavy drop shadows.

## Shapes

Corners are crisp and understated: `8px` on cards and containers, `6px` on buttons, `4px` on form inputs, and `12px` on status and area pills.

```yaml
rounded:
  xs: 4px
  sm: 6px
  DEFAULT: 8px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and restrained. State changes on buttons (hover background shift) transition smoothly without layout shifts. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is written in clear, direct Spanish suitable for an internal corporate tool.

- **Tone of voice:** Calm, concise, and professional. Avoid exclamation marks, marketing buzzwords, or unnecessary instructions.
- **Capitalisation:** Sentence case for headings, subtitles, buttons, and helper text (`Accede con tu cuenta corporativa`, `Continuar con Google`).
- **Button labels:** Clear action phrases (`Continuar con Google`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use inline linear SVGs (`stroke-width: 1.5` or `1.75`) for brand and UI icons.
- **Don't** use gradients, background blurs, or decorative illustrations.
- **Don't** add unrequested fields, links, or secondary actions to focused auth views.
