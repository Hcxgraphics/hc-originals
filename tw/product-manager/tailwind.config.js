const tailwind = {};
/** @type {import('tailwindcss').Config} */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'crimson-red': '#E50914',
        'crimson-dark': '#930007',
        'crimson-deep': '#410001',
        'crimson-glow': '#FF5447',
        'void-black': '#000000',
        'primary': '#E50914',
        'on-primary': '#FFFFFF',
        'surface': '#000000',
        'surface-container': '#141414',
        'on-surface': '#FFFFFF',
        'on-surface-muted': '#A88A85',
      },
      borderRadius: {
        'none': '0px',
        'sm': '2px',
        'DEFAULT': '4px',
        'md': '8px',
        'full': '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '48px',
        'stage-margin': '64px',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'sans-serif'],
        'headline': ['"Raleway"', 'sans-serif'],
        'wordmark': ['"Raleway"', 'sans-serif'],
        'body': ['"Raleway"', 'sans-serif'],
        'label': ['"Raleway"', 'sans-serif'],
        'mono': ['"Red Hat Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '72px', letterSpacing: '-0.5px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', letterSpacing: '-0.25px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '44px', letterSpacing: '2px', fontWeight: '600' }],
        'headline-lg-mobile': ['24px', { lineHeight: '32px', letterSpacing: '1.5px', fontWeight: '600' }],
        'wordmark-sm': ['18px', { lineHeight: '24px', letterSpacing: '10px', fontWeight: '500' }],
        'body-md': ['16px', { lineHeight: '24px', letterSpacing: '0.25px', fontWeight: '400' }],
        'label-md': ['13px', { lineHeight: '18px', letterSpacing: '1.5px', fontWeight: '600' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '400' }],
      },
      transitionDuration: {
        'bloom-emerge': '1400ms',
        'monogram-reveal': '1800ms',
        'light-sweep': '1600ms',
        'wordmark-enter': '1100ms',
      },
      transitionDelay: {
        'bloom-emerge': '300ms',
        'monogram-reveal': '700ms',
        'light-sweep': '1500ms',
        'wordmark-enter': '2800ms',
      },
      transitionTimingFunction: {
        'bloom-emerge': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'monogram-reveal': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'light-sweep': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'wordmark-enter': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;

module.exports = { ...globalThis.tailwind.config, content: ["./tw/product-manager/raw.html", "./components/Hero.tsx", "./components/TheEnd.tsx", "./data/heroes.ts"], plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")] };
