# Design Brief — Eco-Sync

## Direction

Eco-Sync — Premium tech ecosystem for sustainable wearables with animated, nature-inspired digital interface.

## Tone

Sophisticated, energetic authenticity. Deep forest-navy backdrop with vibrant teal and emerald accents reflects eco-consciousness and tech confidence combined.

## Differentiation

Animated hero with flowing geometric particles and gradient text (teal→emerald), color-coded live metrics dashboard (amber battery, teal WiFi, emerald carbon), 3D product showcase gallery.

## Color Palette

| Token           | OKLCH              | Role                        |
| --------------- | ------------------ | --------------------------- |
| background      | 0.145 0.016 255    | Deep forest-navy base       |
| foreground      | 0.93 0.01 260      | Light text, high contrast   |
| card            | 0.18 0.018 255     | Elevated card surfaces      |
| primary         | 0.68 0.16 190      | Vibrant teal accent, CTAs   |
| secondary       | 0.21 0.025 160     | Sage accent, supporting UI  |
| accent          | 0.62 0.14 150      | Emerald highlights, success |
| muted           | 0.21 0.025 255     | Muted backgrounds, dividers |
| destructive     | 0.55 0.22 25       | Red/coral, error states     |
| chart-1         | 0.68 0.16 190      | Teal data visualization     |
| chart-2         | 0.62 0.14 150      | Emerald data visualization  |
| chart-3         | 0.65 0.18 85       | Amber/gold data viz         |

## Typography

- Display: Space Grotesk — Tech-forward, geometric heroic headlines
- Body: DM Sans — Clean, accessible, readable at all sizes
- Scale: Hero 5xl-7xl bold tracking-tight, h2 3xl-5xl bold, label sm uppercase, body base

## Elevation & Depth

Color-tinted subtle shadows (teal/emerald glow) create depth without heaviness. Card layering via background brightness. Elevation hierarchy: background < card < elevated.

## Structural Zones

| Zone    | Background       | Border            | Notes                                      |
| ------- | ---------------- | ----------------- | ------------------------------------------ |
| Header  | card (0.18)      | border (0.28)     | Subtle top border, minimal elevation       |
| Hero    | background (0.145) | —               | Full viewport, animated particles, gradient text |
| Metrics | secondary (0.21) | border teal      | Three indicator cards, color-coded labels  |
| Gallery | background (0.145) | —               | Product cards with subtle borders, hover lift |
| Footer  | card (0.18)      | border (0.28)     | Subtle top border, spacious padding        |

## Spacing & Rhythm

Section gaps 4rem, card padding 1.5rem, micro-spacing 0.25rem. Alternating card density (product cards tight, hero spacious) creates visual rhythm.

## Component Patterns

- Buttons: Medium radius (8-12px), teal primary, gradient hover, smooth transition
- Cards: Medium radius, card background, subtle teal/green border, shadow-elevated
- Badge: Rounded, secondary background, foreground text
- Metrics: Flex row, 3-card layout, icon + label + value, color-coded labels

## Motion

- Entrance: Slide-up 0.5s ease-out on page load
- Hover: Shadow lift + scale 1.02 transform, 0.3s smooth
- Decorative: Floating particles 3s ease-in-out loop, pulse-glow on primary elements 2s infinite

## Constraints

- No gradients as full backgrounds; use only for text/accent accents
- Minimize decoration; maximize information clarity
- Maintain high contrast for accessibility (AA+)
- Dark mode primary; light mode optional

## Signature Detail

Gradient text (teal→emerald) on hero headline with floating geometric particle animation creates memorable, premium entrance experience that reinforces eco-tech positioning.
