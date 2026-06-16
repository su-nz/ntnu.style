/**
 * NTNU 國立臺灣師範大學 — Tailwind theme preset
 * Source of truth: ntnu.design.md. Merge into your Tailwind config, e.g.:
 *
 *   // tailwind.config.js
 *   module.exports = { presets: [require('./tokens/tailwind.ntnu.cjs')], content: [...] }
 *
 * or spread `require('./tokens/tailwind.ntnu.cjs').theme.extend` into theme.extend.
 */
module.exports = {
  theme: {
    extend: {
      colors: {
        ntnu: {
          // Brand & accent
          maroon: '#93272c',        // Pantone 7622 C — primary
          'maroon-deep': '#6e1d22', // pressed / visited
          'red-bright': '#ba0c2f',  // Pantone 200 C — gradient partner
          'maroon-soft': '#f4e3e4', // pale tint surface
          navy: '#003865',          // Pantone 2955 C — secondary
          // Ink / text
          ink: '#2d2926',           // Pantone Black C — body ink
          'ink-deep': '#000000',
          // Surface / neutral (Cool Gray ladder)
          canvas: '#ffffff',
          cloud: '#f5f5f4',         // Cool Gray 1 C
          fog: '#e6e6e3',           // Cool Gray 2-3 C
          mist: '#c8c9c7',          // Cool Gray 3 C — mosaic tile
          steel: '#a7a8aa',         // Cool Gray 6 C — border
          graphite: '#75787b',      // Cool Gray 9 C — fine print
          charcoal: '#53565a',      // Cool Gray 11 C — dark slab / footer
          black6: '#25282a',        // Black 6 C
          // Ceremonial metallics
          gold: '#86754e',          // Pantone 874 C
          silver: '#8a8d8f',        // Pantone 877 C
        },
        // Auxiliary / faculty palette — sub-brand color-coding ONLY.
        // sRGB ≈ from VIS CMYK; verify against Pantone Bridge for print.
        faculty: {
          cream: '#fafad7', sand: '#f2d996', peach: '#ffb296', amber: '#deab26',
          orange: '#ff671f', red: '#d22730', rose: '#ba4f6e', wine: '#6c3257',
          periwinkle: '#8a8cbd', violet: '#4a30d1', lavender: '#ad8ff0',
          sage: '#ade087', lime: '#6eff29', olive: '#717800', mint: '#abdbbf',
          turquoise: '#54ffbd', teal: '#45b0bd', pine: '#0c4f38', slate: '#70b8c4',
          sky: '#008aeb', royal: '#1750e6', 'navy-deep': '#022164', bordeaux: '#6e2639',
        },
      },
      fontFamily: {
        // Helvetica Neue is proprietary; Arial is the official VIS substitute.
        sans: ['"Helvetica Neue"', 'Arial', 'Inter', '"Source Han Sans TC"', '"Noto Sans TC"', 'system-ui', 'sans-serif'],
        serif: ['"Minion Pro"', '"Source Serif 4"', '"Noto Serif TC"', 'Georgia', 'serif'],
        wordmark: ['"Helvetica Neue Condensed Bold"', '"Arial Narrow"', 'sans-serif'],
      },
      fontSize: {
        'display-xxl': ['64px', { lineHeight: '1.08', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-xl':  ['48px', { lineHeight: '1.10', letterSpacing: '-0.25px', fontWeight: '700' }],
        'display-lg':  ['36px', { lineHeight: '1.15', fontWeight: '700' }],
        'display-md':  ['28px', { lineHeight: '1.20', fontWeight: '500' }],
        'display-sm':  ['22px', { lineHeight: '1.25', fontWeight: '500' }],
        'display-xs':  ['18px', { lineHeight: '1.30', fontWeight: '500' }],
        'body-lg':     ['18px', { lineHeight: '1.60' }],
        'body-md':     ['16px', { lineHeight: '1.60' }],
        'caption-md':  ['14px', { lineHeight: '1.50' }],
        'caption-sm':  ['12px', { lineHeight: '1.40' }],
        'button-md':   ['15px', { lineHeight: '1.20', letterSpacing: '0.6px', fontWeight: '700' }],
      },
      borderRadius: {
        ntnu: '8px',          // default card
        'ntnu-sm': '4px',     // buttons / inputs
        'ntnu-md': '6px',
        'ntnu-lg': '8px',     // cards / rows
        'ntnu-xl': '12px',    // feature tiles / photos
        // emblem uses Tailwind's built-in `rounded-full`
      },
      spacing: {
        'ntnu-xxs': '4px', 'ntnu-xs': '8px', 'ntnu-sm': '12px', 'ntnu-md': '16px',
        'ntnu-lg': '20px', 'ntnu-xl': '24px', 'ntnu-xxl': '32px', 'ntnu-section': '80px',
      },
      boxShadow: {
        'ntnu-soft': '0 2px 8px rgba(45, 41, 38, 0.08)',
        'ntnu-modal': '0 8px 24px rgba(45, 41, 38, 0.14)',
      },
      backgroundImage: {
        'ntnu-gradient-mosaic': 'linear-gradient(90deg, #93272c, #ba0c2f)',
      },
    },
  },
}
