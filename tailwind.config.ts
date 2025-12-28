import type { Config } from 'tailwindcss';
import { theme } from './src/styles/theme';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: theme.bg.base,
          panel: theme.bg.panel,
          card: theme.bg.card,
          'card-hover': theme.bg.cardHover,
          modal: theme.bg.modal,
        },
        text: {
          primary: theme.text.primary,
          secondary: theme.text.secondary,
          tertiary: theme.text.tertiary,
        },
        accent: {
          blue: theme.accent.blue,
          'blue-hover': theme.accent.blueHover,
          green: theme.accent.green,
          red: theme.accent.red,
          yellow: theme.accent.yellow,
          purple: theme.accent.purple,
          cyan: theme.accent.cyan,
        },
        border: {
          DEFAULT: theme.border.default,
          hover: theme.border.hover,
          active: theme.border.active,
        },
      },
      boxShadow: {
        'card-hover': theme.shadow.cardHover,
      },
      fontSize: theme.fontSize,
      fontWeight: theme.fontWeight,
    },
  },
  plugins: [],
};

export default config;