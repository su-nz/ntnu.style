---
name: ntnu-style
description: Apply the National Taiwan Normal University (NTNU / 國立臺灣師範大學 / 師大) brand design system to web/UI work. Use when building or restyling any NTNU-branded page, component, slide, email, or graphic, or whenever the user asks for "師大風格 / NTNU style / 台師大 / Normal University" visuals — covers colors, typography, the 校徽 emblem + calligraphic wordmark lockup, the signature woven pixel-mosaic band, components, and do/don't rules.
---

# NTNU Style (師大風格)

Apply National Taiwan Normal University's official Visual Identity System to web/UI/graphic work. The full spec lives in **[ntnu.design.md](../../../ntnu.design.md)** (design.md format); the ready-to-use tokens are in **[tokens/ntnu-tokens.css](../../../tokens/ntnu-tokens.css)** and **[tokens/tailwind.ntnu.cjs](../../../tokens/tailwind.ntnu.cjs)**.

## How to use this skill
1. **Read `ntnu.design.md` first** — it is the source of truth for tokens, components, and rules. Reference token names (`{colors.primary}`, `{rounded.sm}`, `mosaic-band`) rather than re-deriving hex/px.
2. **Wire in the tokens**: import `tokens/ntnu-tokens.css` (CSS variables) or add `tokens/tailwind.ntnu.cjs` as a Tailwind preset. Don't hand-copy hex into components.
3. **Match the section rhythm**: utility-strip → maroon masthead → white body → cloud/fog band → charcoal or maroon slab → charcoal footer.
4. For Traditional Chinese UI use a Gothic (Source Han Sans TC / Noto Sans TC); for Latin use Helvetica Neue (substitute Arial / Inter).

## Core tokens (cheat-sheet)
- **NTNU Maroon** `#93272c` (Pantone 7622 C) — the lone signal: masthead bar, primary CTA, links, mosaic weave, emblem
- **NTNU Navy** `#003865` (Pantone 2955 C) — approved secondary
- **Ink** `#2d2926` (Pantone Black C, warm near-black) · **Bright Red** `#ba0c2f` (gradient partner)
- **Neutrals** (Cool Gray ladder): cloud `#f5f5f4` · fog `#e6e6e3` · mist `#c8c9c7` · steel `#a7a8aa` · charcoal `#53565a`
- **Radius**: buttons/inputs 4px · cards 8px · feature tiles/photos 12px · **emblem only is a full circle**
- **Type**: Helvetica Neue (Arial/Inter) + Minion Pro serif + Source Han Sans TC; English wordmark = Helvetica Neue Condensed Bold

## Non-negotiable brand rules
- The **校徽 emblem** (circular 木鐸-bell medallion + 師大) and the **brush-calligraphy wordmark** 國立臺灣師範大學 are **fixed supplied assets** — place them, never redraw, re-type, re-space, recolor, distort, or box them. Keep clear space around the lockup.
- Maroon emblem + black wordmark on light surfaces; **reversed white** lockup on maroon/navy/charcoal grounds.
- The **`mosaic-band`** (woven maroon/cool-gray pixel lattice) is the hero motif: anchor it to a page edge, seam, banner-tip, or hero field on the modular grid — never tile it behind running text.
- Keep maroon scarce and deliberate; the 28-color **faculty palette** is for academic-unit color-coding ONLY, never the core surface.
- The **lion mascot** is a separate spirit/sports sub-brand voice — never beside the formal emblem lockup or in the masthead.

## Asset provenance
Derived from the official 132-page NTNU Visual Identity System (`asset/NTNU_VIS_all_20240905.pdf`, gitignored for size) and www.ntnu.edu.tw. NTNU brand image assets are NOT hosted in this repo (copyright). Obtain the official emblem and calligraphic wordmark vector files from NTNU's identity system for production use: https://pr.ntnu.edu.tw/identification/ . "NTNU", 國立臺灣師範大學, the 校徽 emblem, and the wordmark are trademarks/copyright of NTNU; this is an unofficial reference (see LICENSE).
