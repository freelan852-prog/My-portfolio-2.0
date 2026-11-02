---
name: Cinematic Editorial Minimal
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f21'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#e4beb8'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#ab8984'
  outline-variant: '#5b403c'
  surface-tint: '#ffb4a9'
  primary: '#ffb4a9'
  on-primary: '#690002'
  primary-container: '#ff5544'
  on-primary-container: '#5c0001'
  inverse-primary: '#b81e17'
  secondary: '#c9c6c1'
  on-secondary: '#31312d'
  secondary-container: '#474743'
  on-secondary-container: '#b7b5af'
  tertiary: '#c8c5ca'
  on-tertiary: '#303033'
  tertiary-container: '#929094'
  on-tertiary-container: '#2a292d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad5'
  primary-fixed-dim: '#ffb4a9'
  on-primary-fixed: '#410001'
  on-primary-fixed-variant: '#930004'
  secondary-fixed: '#e5e2dc'
  secondary-fixed-dim: '#c9c6c1'
  on-secondary-fixed: '#1c1c18'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#e4e1e6'
  tertiary-fixed-dim: '#c8c5ca'
  on-tertiary-fixed: '#1b1b1e'
  on-tertiary-fixed-variant: '#47464a'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 5.5rem
    fontWeight: '600'
    lineHeight: '1.02'
    letterSpacing: -0.04em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 3rem
    fontWeight: '600'
    lineHeight: '1.08'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 3.5rem
    fontWeight: '500'
    lineHeight: '1.1'
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 2.25rem
    fontWeight: '500'
    lineHeight: '1.15'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 2.25rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  title-md:
    fontFamily: Space Grotesk
    fontSize: 1.125rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.65'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.01em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.1em
spacing:
  gutter: 1.5rem
  gutter-tablet: 1.25rem
  gutter-mobile: 1rem
  margin: 4rem
  margin-tablet: 2rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.75rem
  space-xl: 3rem
---

## Brand & Style
The design system establishes a cinematic editorial presence for an independent creative studio and digital craftsman. It projects deliberate precision, quiet confidence, and technical mastery. The aesthetic fuses minimalist European editorial layouts with modern high-performance web engineering.

Visual tension is created through alternating dark and light structural rhythms: dense midnight black canvases punctuated by expansive warm ivory sections. Dramatic typography scale shifts, crisp hairline grids, and precise editorial metadata (such as index numbering `01 /`, `02 /`) guide the user through a curated gallery-like portfolio experience. Vermilion red is deployed sparingly as a pinpoint focal accent—never decorative, always intentional.

## Colors
The palette relies on absolute contrast, tonal separation, and an unexpected warmth in inverted sections.

- **Primary Accent (`#E94335`):** Vermilion Red. Reserved for active states, vital navigational focus, subtle status pings, and index marks. Used with extreme restraint.
- **Secondary Surface (`#F5F2EC`):** Warm Ivory. Utilized for intentional visual interruptions—full-width editorial spreads, inverted feature cards, and high-impact pull quotes. When using this background, primary text switches to Deep Ink (`#111113`) with secondary text resolving to Slate Umber (`#555555`).
- **Surface Elevation (`#151518`):** Soft Charcoal. Sits immediately above the root canvas to define container structures, interactive modules, and card plates in dark contexts.
- **Canvas Base (`#0B0B0D`):** Midnight Black. The dark foundational field providing infinite visual depth.
- **Text & Hierarchy:** Pure White (`#FFFFFF`) commands primary titles, `#EAEAEA` drives extended narrative body copy within dark modes, and Muted Grey (`#929292`) governs technical metadata, dates, and column markers.
- **Structural Outlines (`#29292D`):** Border Grey. 1px hairline rules for defining structural boundaries without breaking atmospheric immersion.

## Typography
The typographic hierarchy balances dramatic editorial impact against utilitarian legibility.

- **Space Grotesk:** Drives all headline scales, section tags, index numbering, navigation anchors, and button labels. Display headlines (`headline-xl` and `headline-lg`) utilize tight tracking (`-0.03em` to `-0.04em`) and compact line heights to read as cohesive visual marks. Labels and index metadata utilize uppercase styling combined with generous tracking (`0.08em` to `0.1em`) to maintain clarity at micro scales.
- **Inter:** Reserved for long-form case study narratives, functional interface descriptions, lists, and input values. Generous body line heights (`1.6` to `1.65`) provide effortless vertical scanning across diverse viewport dimensions.

## Layout & Spacing
The layout follows a 12-column architectural grid with generous exterior margins that mimic physical luxury print publications.

- **Desktop (1200px+):** 12 columns with a fixed 1.5rem gutter and 4rem screen margins. Content maxes out at a standard structural container of 1440px, while hero titles and background panels bleed edge-to-edge.
- **Tablet (768px - 1199px):** 8 columns, 1.25rem gutter, 2rem margins. Multi-column editorial sidebars collapse into sequential stacked blocks.
- **Mobile (< 768px):** 4 columns, 1rem gutter, 1.25rem margins. All cards reflow to single-column spanning; vertical spacing scales down proportionally to preserve kinetic pacing.
- **Rhythm:** Spacing follows an 8-point base cadence. Generous section gaps (`4rem` to `8rem`) allow expansive white/black space around portfolio imagery, emphasizing the bespoke nature of individual works.

## Elevation & Depth
Depth is created through planar contrast and hair-thin framing rather than conventional volumetric drop shadows.

- **Planar Stacking:** Surfaces remain flat. Elevation level 0 sits on Midnight Black (`#0B0B0D`), elevating to Level 1 on Soft Charcoal (`#151518`), and Level 2 on elevated cards or modals via Warm Ivory (`#F5F2EC`) or highlighted Charcoal.
- **Hairline Framing:** All containers, split-screens, and grid modules are separated by a 1px solid border (`#29292D`). When over Warm Ivory backgrounds, the hairline border shifts to `#E0DDD6`.
- **Shadows:** Diffused drop shadows are omitted entirely. To detach floating panels or fixed navigation bars, apply an ultra-subtle backdrop blur (`backdrop-filter: blur(12px)`) alongside an 80% opacity fill of the background color and a bottom hairline border.

## Shapes
The design uses razor-sharp, zero-radius geometry across all core structural components, cards, inputs, and layout dividers.

Cards, images, interactive containers, and primary buttons feature `0px` border radius (`roundedness: 0`), reinforcing brutalist precision and architectural rigor. The single permitted departure from this rule is functional pill badging (`rounded-full`) exclusively used for secondary metadata chips, live status indicators, or category tags to create contrast against strictly rectangular grids.

## Components

### Buttons
- **Primary Action:** Sharp rectangular button with pure white background (`#FFFFFF`), ink-black typography (`#111113`, Space Grotesk, uppercase, bold), and 0px radius. Hover state inverts the surface to Vermilion Red (`#E94335`) with white text.
- **Secondary / Ghost:** Transparent background enclosed in a 1px border (`#29292D`). Typography in White (`#FFFFFF`). On hover, the border becomes `#FFFFFF` and the background subtly shifts to `#151518`.
- **Text Link:** Space Grotesk, uppercase label paired with a trailing directional arrow (`→`) or an editorial index (`01 /`). Hover triggers a smooth 2px shift right on the arrow, accompanied by a Vermilion Red color transition.

### Cards & Projects
- **Dark Project Plate:** Background in Soft Charcoal (`#151518`) framed by 1px `#29292D`. Features high-contrast photography cropped cleanly with zero radius. Includes top-aligned metadata headers displaying client, discipline, and year separated by hairline dividers.
- **Inverted Editorial Card:** Background in Warm Ivory (`#F5F2EC`), typography in Deep Ink (`#111113`) and Slate Umber (`#555555`), with 1px border `#E0DDD6`. Used to spotlight milestone case studies or executive summaries.

### Chips & Tags
- Compact height (24px - 28px). Border-radius can optionally be pill-shaped (`9999px`) to visually differentiate metadata from structural rectangles. Background is transparent with a 1px `#29292D` border, displaying uppercase `label-sm` Space Grotesk text in `#929292`.

### Lists & Tables
- Bordered horizontal rules (`1px solid #29292D`) separating entries. Each row presents an index number (`01 /`), project name in Space Grotesk, discipline metadata in Inter, and an interactive state that reveals a project preview thumbnail on desktop hover.

### Form Inputs
- Minimalist underline or boxed input with Soft Charcoal fill (`#151518`) and `#29292D` borders. Focused state shifts the border immediately to Pure White (`#FFFFFF`) or Vermilion Red (`#E94335`) without a halo or glow. Input typography sits in Inter `body-md` (`#FFFFFF`), with placeholder text set in `#929292`.

### Checkboxes & Radios
- Sharp 16px square modules. Checked state fills with Vermilion Red (`#E94335`) and an SVG hairline tick in Pure White. Unchecked states carry a 1px border in `#29292D` with an empty `#0B0B0D` center.