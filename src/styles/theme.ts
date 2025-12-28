
export const theme = {
  // Background layers
  bg: {
    base: '#0A0E13',      // Main app background
    panel: '#0F1318',     // Column backgrounds
    card: '#141821',      // Token card background
    cardHover: '#1A1F2A', // Card hover state
    modal: '#0F1318',     // Modal backgrounds
    overlay: 'rgba(0, 0, 0, 0.7)', // Modal overlay
  },

  // Text colors
  text: {
    primary: '#FFFFFF',   // Main text (token names, values)
    secondary: '#9CA3AF', // Secondary text (symbols, labels)
    tertiary: '#6B7280',  // Muted text (timestamps, hints)
    link: '#647DFA',      // Links and interactive text
  },

  // Accent colors
  accent: {
    blue: '#647DFA',      // Primary blue (buttons, selected)
    blueHover: '#7B8FFF', // Blue hover state
    green: '#22C55E',     // Positive values
    red: '#EF4444',       // Negative values
    yellow: '#F59E0B',    // Warnings, alerts
    purple: '#A855F7',    // Special badges
    cyan: '#06B6D4',      // Info badges
  },

  // Border colors
  border: {
    default: '#1F2937',   // Default borders
    hover: '#374151',     // Hover state
    active: '#647DFA',    // Active/selected state
    success: '#22C55E',   // Success borders
    error: '#EF4444',     // Error borders
  },

  // Badge colors
  badge: {
    new: {
      bg: 'rgba(34, 197, 94, 0.15)',
      text: '#22C55E',
      border: 'rgba(34, 197, 94, 0.3)',
    },
    verified: {
      bg: 'rgba(100, 125, 250, 0.15)',
      text: '#647DFA',
      border: 'rgba(100, 125, 250, 0.3)',
    },
    warning: {
      bg: 'rgba(245, 158, 11, 0.15)',
      text: '#F59E0B',
      border: 'rgba(245, 158, 11, 0.3)',
    },
  },

  // Platform badges (bottom-left of token cards)
  platform: {
    pump: '#22C55E',
    raydium: '#8B5CF6',
    moonshot: '#EC4899',
    jupiter: '#06B6D4',
    bonk: '#F59E0B',
  },

  // Shadows
  shadow: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4)',
    cardHover: '0 8px 20px rgba(100, 125, 250, 0.15)',
  },

  // Spacing (8px base)
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
  },

  // Border radius
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },

  // Typography
  fontSize: {
    xs: '11px',
    sm: '12px',
    base: '14px',
    lg: '16px',
    xl: '18px',
    '2xl': '24px',
  },

  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Transitions
  transition: {
    fast: '150ms ease',
    base: '200ms ease',
    slow: '300ms ease',
  },
} as const;

// Export as CSS variables for Tailwind
export const getCSSVariables = () => ({
  '--color-bg-base': theme.bg.base,
  '--color-bg-panel': theme.bg.panel,
  '--color-bg-card': theme.bg.card,
  '--color-bg-card-hover': theme.bg.cardHover,
  '--color-text-primary': theme.text.primary,
  '--color-text-secondary': theme.text.secondary,
  '--color-accent-blue': theme.accent.blue,
  '--color-accent-green': theme.accent.green,
  '--color-accent-red': theme.accent.red,
  '--color-border-default': theme.border.default,
});

// Type for theme
export type Theme = typeof theme;