// PETGAS Theme Configuration
// Modern glassmorphism design with green environmental palette

export const theme = {
  // Color Palette
  colors: {
    primary: '#11914b',
    secondary: '#7cda24', 
    accent: '#0a4b2a',
    
    // Background Colors
    backgroundLight: '#f7fbf8',
    backgroundDark: '#0a1a0f',
    
    // Text Colors
    textPrimary: '#333333',
    textSecondary: '#4a6b57',
    textLight: '#ffffff',
    textMuted: '#718096',
    
    // Glass Effects
    glassBackground: 'rgba(255, 255, 255, 0.1)',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    glassBackgroundDark: 'rgba(0, 0, 0, 0.1)',
    glassBorderDark: 'rgba(0, 0, 0, 0.2)',
    
    // Status Colors
    success: '#4CAF50',
    warning: '#FFC107',
    error: '#F44336',
    info: '#2196F3',
    
    // Gradients
    gradientPrimary: 'linear-gradient(135deg, #11914B, #7CDA24)',
    gradientSecondary: 'linear-gradient(135deg, #0a4b2a, #11914B)',
    gradientHero: 'linear-gradient(135deg, rgba(10,75,42,.75) 0%, rgba(17,145,75,.75) 40%, rgba(124,218,36,.75) 100%)',
    gradientMarquee: 'linear-gradient(45deg, #1a5f2f, #2ecc71, #f1c40f, #e67e22)',
  },

  // Typography
  typography: {
    fontFamilyPrimary: "'Montserrat', sans-serif",
    fontFamilySecondary: "'Poppins', sans-serif",
    fontFamilyBody: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    
    // Font Sizes
    fontSizes: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem', // 36px
      '5xl': '3rem',    // 48px
      '6xl': '3.75rem', // 60px
    },
    
    // Font Weights
    fontWeights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900,
    },
    
    // Line Heights
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.6,
      loose: 1.8,
    },
  },

  // Spacing System
  spacing: {
    xs: '0.25rem',   // 4px
    sm: '0.5rem',    // 8px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
    '4xl': '6rem',   // 96px
    '5xl': '8rem',   // 128px
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '4px',
    base: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    full: '9999px',
  },

  // Shadows
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.05)',
    base: '0 4px 6px rgba(0, 0, 0, 0.1)',
    md: '0 8px 15px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 30px rgba(0, 0, 0, 0.15)',
    xl: '0 20px 40px rgba(0, 0, 0, 0.2)',
    glass: '0 8px 32px rgba(0, 0, 0, 0.1)',
    glow: '0 0 20px rgba(17, 145, 75, 0.3)',
  },

  // Transitions
  transitions: {
    fast: 'all 0.15s ease',
    base: 'all 0.3s ease',
    slow: 'all 0.5s ease',
    bounce: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },

  // Breakpoints
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Z-Index Scale
  zIndex: {
    hide: -1,
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },

  // Component Specific Styles
  components: {
    // Header
    header: {
      height: '60px',
      marqueeHeight: '50px',
      backdropBlur: 'blur(12px)',
      backgroundColor: 'rgba(0, 0, 0, 0.25)',
      scrolledBackgroundColor: 'rgba(0, 0, 0, 0.85)',
    },

    // Cards
    card: {
      padding: '30px',
      borderRadius: '16px',
      backdropBlur: 'blur(10px)',
      hoverTransform: 'translateY(-8px)',
    },

    // Buttons
    button: {
      borderRadius: '999px',
      padding: '12px 24px',
      fontWeight: 700,
      transition: 'all 0.3s ease',
    },

    // Forms
    form: {
      inputPadding: '12px 16px',
      inputBorderRadius: '10px',
      inputBorder: '1px solid #e2efe7',
      inputFocusBorder: '#11914B',
      inputFocusShadow: '0 0 0 4px rgba(17, 145, 75, 0.12)',
    },
  },

  // Animation Keyframes
  animations: {
    gradientBG: `
      @keyframes gradientBG {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
    `,
    float: `
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
      }
    `,
    pulse: `
      @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(124, 218, 36, 0.4); }
        70% { box-shadow: 0 0 0 8px rgba(124, 218, 36, 0); }
        100% { box-shadow: 0 0 0 0 rgba(124, 218, 36, 0); }
      }
    `,
    marquee: `
      @keyframes marquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }
    `,
  },
};

export type Theme = typeof theme;

// Styled-components theme provider type
declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}