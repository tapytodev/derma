---
version: 1
name: Derma Studio
description: Premium dermatology clinic — warm off-white, sage green, soft gold accents, editorial serif + clean sans
colors:
  primary: "#7A8F7A"
  secondary: "#B8956A"
  tertiary: "#C8D8D0"
  neutral: "#1F2421"
  surface: "#FAF7F2"
  surface-muted: "#F1ECE4"
  on-surface: "#1F2421"
  on-surface-muted: "#6B6661"
  outline: "#E3DCD0"
  error: "#B8473A"
typography:
  display-lg:
    family: "Cormorant Garamond"
    weight: 400
    size: "72px"
    line-height: "1.05"
    letter-spacing: "-0.02em"
  headline-lg:
    family: "Cormorant Garamond"
    weight: 400
    size: "48px"
    line-height: "1.1"
    letter-spacing: "-0.01em"
  headline-md:
    family: "Cormorant Garamond"
    weight: 500
    size: "32px"
    line-height: "1.2"
    letter-spacing: "0"
  body-lg:
    family: "Inter"
    weight: 400
    size: "18px"
    line-height: "1.6"
    letter-spacing: "0"
  body-md:
    family: "Inter"
    weight: 400
    size: "15px"
    line-height: "1.6"
    letter-spacing: "0"
  label-md:
    family: "Inter"
    weight: 500
    size: "12px"
    line-height: "1.2"
    letter-spacing: "0.14em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
---

## Overview

Derma Studio is a premium dermatology and medical aesthetics clinic. The visual system communicates clinical expertise without coldness: warm off-white surfaces, sage green primary, soft gold accents, and an editorial serif paired with a calm sans. Generous whitespace, restrained motion, no clichés (no DNA helix, no water droplets, no leaves on faces).

## Colors

The base is a warm cream (`{colors.surface}`) — never pure white — so the page feels softly lit rather than clinical. Primary actions and small accents use a muted sage green (`{colors.primary}`). Soft gold (`{colors.secondary}`) appears sparingly on dividers, small icons, and accent typography. Charcoal text (`{colors.on-surface}`) provides quiet contrast; never use pure black. Outlines (`{colors.outline}`) replace heavy borders.

## Typography

Headlines use Cormorant Garamond — a refined serif with elegant proportions — at light weights (400-500) for editorial calm. Body copy is Inter for clarity. Label text is uppercase Inter with wide tracking for clinical specificity.

## Layout

Generous whitespace. Asymmetric grids over centered stacks. Hero uses a split layout (text + portrait). Service cards use a calm 3-column grid with hairline dividers, not boxed shadows. Sections breathe — `{spacing.xl}` between major bands.

## Elevation & Depth

No shadows. Depth comes from hairline borders (`{colors.outline}`), warm surface contrast (`{colors.surface}` vs `{colors.surface-muted}`), and small typographic shifts. Cards are flat with 1px borders or no border at all.

## Shapes

Soft radii (`{rounded.md}` for cards, `{rounded.full}` for the WhatsApp button and pill badges). Buttons are pill-shaped or right-angled — consistent within a page.

## Do's and Don'ts

- Do use generous whitespace; let typography breathe.
- Do pair Cormorant serif headlines with Inter body.
- Do use sage and gold sparingly — accents, not dominant fills.
- Don't use drop shadows, glows, or floating cards.
- Don't use cliché imagery (DNA, water droplets, leaves on faces).
- Don't go full white — always the warm cream surface.
- Don't add heavy motion; subtle fades only.
