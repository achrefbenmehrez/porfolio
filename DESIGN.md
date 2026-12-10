---
name: Achref Ben Mehrez, portfolio
description: A full-stack engineer's work, shown as proof first and claims second.
colors:
  paper: "oklch(0.972 0.007 85)"
  paper-2: "oklch(0.945 0.009 82)"
  ink: "oklch(0.22 0.012 60)"
  muted: "oklch(0.45 0.012 60)"
  rule: "oklch(0.85 0.009 80)"
  signal: "oklch(0.52 0.19 33)"
  wash: "oklch(0.925 0.035 45)"
  on-signal: "oklch(0.985 0.006 85)"
  paper-dark: "oklch(0.185 0.01 60)"
  ink-dark: "oklch(0.94 0.008 85)"
  signal-dark: "oklch(0.75 0.15 42)"
  wash-dark: "oklch(0.27 0.035 40)"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 8vw, 6.5rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  shot: "8px"
  tile: "12px"
  panel: "16px"
  pill: "9999px"
spacing:
  section-tight: "64px"
  section-normal: "80px"
  section-loose: "96px"
  gutter: "40px"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  now-panel:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    rounded: "{rounded.panel}"
    padding: "28px"
  stage:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.panel}"
    padding: "48px"
  work-tile:
    backgroundColor: "{colors.paper-2}"
    rounded: "{rounded.tile}"
  contact-band:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.on-signal}"
    padding: "112px 32px"
---

# Design System: Achref Ben Mehrez, portfolio

## 1. Overview

**Creative North Star: "The Work Ledger"**

A ledger is plain paper, ruled lines and entries that can be checked. This site works the same way: warm paper, ink type and thin rules carry the facts. One vermilion signal marks the things a recruiter must not miss: the role, the "Right now" facts, the featured screenshots' ground and the contact band. Proof comes before claims. Product screenshots are the imagery, shown at their real size and never upscaled.

The reader is a recruiter or engineering manager on a laptop in daylight, deciding in under a minute. So the page is light, the hierarchy is blunt (an oversized name, then the role, then evidence) and every section can be skimmed by its first line. Density is medium: generous between sections, tight inside them.

It rejects the 3D "developer portfolio" template, gradient text, glass cards, skill percentage bars and stock testimonials (PRODUCT.md anti-references). It also avoids the editorial-magazine lane: no display serif, no italic headlines, no repeated uppercase micro-labels.

**Key Characteristics:**
- Warm paper and ink neutrals, all tinted toward hue 60–85; one vermilion accent.
- One grotesk family doing all the work through size and weight; mono only for stack lists.
- Screenshots on a tinted "stage" or in 16:10 tiles; no decorative illustration.
- Zero framework JavaScript at runtime; motion is one short entrance rise.

## 2. Colors: The Ledger Palette

Restrained neutrals with a single committed accent that appears in large, deliberate blocks rather than scattered highlights.

### Primary
- **Ledger Vermilion** (`oklch(0.52 0.19 33)`, dark: `oklch(0.75 0.15 42)`): the signal. Role scope in the hero, the "Right now" panel, the primary button, link underlines, list dashes, the contact band. Text on it uses **Paper White** (`on-signal`), checked for WCAG AA.

### Neutral
- **Warm Paper** (`paper`): page background. Never pure white.
- **Second Sheet** (`paper-2`): tile and screenshot backgrounds, one step darker than paper.
- **Ledger Ink** (`ink`): text and strong rules. Never pure black.
- **Pencil** (`muted`): secondary text, dates, stack lists. AA on paper.
- **Hairline** (`rule`): dividers and image borders.
- **Vermilion Wash** (`wash`): the ground behind featured screenshots and the flow tiles of projects without screenshots.

### Named Rules
**The Block Rule.** Vermilion appears as whole surfaces (panel, band, button) or as hairline accents, never as a mid-size tint sprinkled across cards.

**The Dark Twin Rule.** Every token has a dark value under `[data-theme="dark"]`; screenshots are dimmed to 90% brightness there so light UI does not glare.

## 3. Typography

**Display, headline, body:** Schibsted Grotesk (via `next/font`).
**Label:** Martian Mono, for stack lists only.

**Character:** a newspaper-grade grotesk, tight tracking at display sizes, plain at reading sizes. Hierarchy comes from size and weight, not from extra families.

### Hierarchy
- **Display** (700, `clamp(2.9rem, 8vw, 6.5rem)`, line-height 0.92, -0.045em): the name in the hero; case-study titles use the same treatment at up to 6rem.
- **Headline** (700, 1.875–2.25rem, -0.03em): section titles. Sticky in the left column on large screens, or full width above the work grid.
- **Title** (700, 1.25–1.5rem): project names, job titles.
- **Body** (400, 1.125rem, line-height 1.6): summaries and bullets, capped at 55–68ch.
- **Label** (Martian Mono 400, 0.75rem): stack lists joined with " · ". Never for headings or UI labels.

### Named Rules
**The No-Caps Rule.** No uppercase tracked labels. Small labels are sentence case, semibold.

**The Lead-In Rule.** A bullet that names a project starts with the name in bold; if a case study exists, the name links to it.

## 4. Elevation

Flat by default. Depth comes from tonal layers (paper, paper-2, wash) and hairline borders. The only shadow is on screenshots (`.shot`): a 1px contact shadow plus a soft, low drop (`0 20px 40px -24px`) so a screen reads as an object lying on the stage. Hover lifts screenshots by 4px or scales tile images by 3%; nothing else moves on hover.

### Named Rules
**The Paper Rule.** Surfaces never float. If something needs separation, use a tone step or a rule, not a shadow.

## 5. Components

### Buttons
- **Shape:** full pill, 48px tall, 24px horizontal padding.
- **Primary:** vermilion fill, paper text. Hover lowers opacity to 90%.
- **Secondary:** ink 1px outline on paper. Hover fills ink with paper text.
- **Focus:** 2px vermilion outline, 3px offset; switches to paper on vermilion surfaces.

### Now panel
- Vermilion block, 16px radius, 28px padding, items separated by 25% paper hairlines. The only card-like element in the hero, holding CV-backed facts.

### Stage (featured screenshots)
- Wash ground, 16px radius, 20–48px padding. A desktop shot plus an overlapping phone shot, or two phone shots side by side. Images are capped at their natural width.

### Work tiles
- Feature blocks on case pages alternate caption left/right on large screens; outcomes come straight after the problem.
- 16:10 image window, 12px radius, hairline border, image anchored to the top. Below: name with a vermilion arrow, tagline, summary, one outcome, stack. Projects without screenshots show their CV workflow as a numbered list on wash instead of an empty box.

### Lists and timelines
- Bullets are a 10px vermilion dash, not a disc. Long experience lists fold after three items with a native `<details>` "Show n more".

### Navigation
- Sticky header on large screens only. Text links at 44px minimum height, a CV download pill in ink, a language switch and a theme toggle as round 44px controls.

## 6. Do's and Don'ts

### Do:
- **Do** take every fact from cv.md; outcomes are written as plain sentences, never as giant numbers.
- **Do** show real product screenshots, blurring any personal data (patient names, photos, doctor names).
- **Do** keep body text at 55–68ch and vary section spacing (64 / 80 / 96px).
- **Do** use the same component for the same job across pages (Stage for covers, tiles for the index).
- **Do** check every new colour pair for WCAG AA in both themes.

### Don't:
- **Don't** add skill percentage bars, testimonials, client logos or invented metrics.
- **Don't** use gradient text, glass cards, side-stripe borders or the big-number "hero metric" layout.
- **Don't** add a 3D scene, particle background or scroll-jacking.
- **Don't** use em dashes in copy; use commas, colons or parentheses.
- **Don't** ship client-side React for decoration; the build strips the runtime and fails if a framework script remains.
