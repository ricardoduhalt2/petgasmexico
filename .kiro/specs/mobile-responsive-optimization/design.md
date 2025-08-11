# Design Document

## Overview

Esta especificación de diseño aborda la optimización completa de responsividad para dispositivos móviles (iPhone y iPad) de la página principal del sitio web PETGAS, manteniendo la compatibilidad y funcionalidad completa en desktop. El diseño se enfoca en crear una experiencia móvil nativa que aproveche las capacidades táctiles de los dispositivos iOS, mientras preserva la experiencia de escritorio existente.

## Architecture

### Componentes Afectados

1. **Responsive Breakpoint System**
   - Implementación de breakpoints específicos para iPhone y iPad
   - Sistema de detección de dispositivos y capacidades táctiles
   - Media queries optimizadas para diferentes densidades de pantalla

2. **Mobile Navigation System**
   - Header inteligente con comportamiento adaptativo
   - Menú móvil de pantalla completa con animaciones nativas
   - Navegación por gestos y accesibilidad táctil

3. **Touch-Optimized Slider**
   - Implementación de gestos swipe nativos
   - Controles táctiles optimizados
   - Auto-play inteligente con detección de interacción

4. **Responsive Layout System**
   - Grid system adaptativo para diferentes tamaños de pantalla
   - Componentes flexibles que se adaptan al contexto
   - Optimización de espaciado y tipografía

5. **Performance Optimization**
   - Lazy loading para imágenes y componentes
   - Optimización de recursos para conexiones móviles
   - Gestión eficiente de memoria y renderizado

### Breakpoints Strategy

```css
/* Mobile-First Responsive Breakpoints */
:root {
  /* iPhone SE (320px) */
  --breakpoint-xs: 20em;
  
  /* iPhone 12/13/14 (390px) */
  --breakpoint-sm: 24.375em;
  
  /* iPhone 12/13/14 Plus (428px) */
  --breakpoint-md: 26.75em;
  
  /* iPad Mini (768px) */
  --breakpoint-lg: 48em;
  
  /* iPad (820px) */
  --breakpoint-xl: 51.25em;
  
  /* iPad Pro (1024px) */
  --breakpoint-2xl: 64em;
  
  /* Desktop (1200px) */
  --breakpoint-3xl: 75em;
  
  /* Large Desktop (1440px) */
  --breakpoint-4xl: 90em;
}
```

## Components and Interfaces

### 1. Mobile-First Header System

**Diseño Adaptativo**:
- Header que se oculta/muestra según dirección de scroll
- Altura optimizada para diferentes dispositivos
- Transiciones suaves y naturales

**Especificaciones Técnicas**:
```css
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  /* iPhone SE */
  height: 56px;
  
  /* iPhone 12+ */
  @media (min-width: 24.375em) {
    height: 60px;
  }
  
  /* iPad */
  @media (min-width: 48em) {
    height: 70px;
  }
  
  /* Desktop */
  @media (min-width: 64em) {
    height: 80px;
  }
}

/* Smart Header Behavior */
.site-header.header-hidden {
  transform: translateY(-100%);
}

.site-header.header-visible {
  transform: translateY(0);
}
```

### 2. Full-Screen Mobile Navigation

**Diseño Visual**:
- Menú de pantalla completa con overlay
- Animaciones nativas tipo iOS
- Navegación por gestos y accesibilidad

**Especificaciones de Animación**:
```css
.mobile-menu {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, 
    rgba(10, 75, 42, 0.98) 0%, 
    rgba(17, 145, 75, 0.95) 100%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  
  /* iOS-style slide animation */
  transform: translateX(100%);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu.active {
  transform: translateX(0);
}

.mobile-nav-link {
  min-height: 44px; /* Apple's minimum touch target */
  padding: 16px 24px;
  font-size: 1.125rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  
  /* Touch feedback */
  -webkit-tap-highlight-color: rgba(255, 255, 255, 0.1);
}

.mobile-nav-link:active {
  background: rgba(255, 255, 255, 0.1);
  transform: scale(0.98);
}
```

### 3. Touch-Optimized Slider

**Gestos Táctiles**:
- Swipe horizontal para navegación
- Tap en indicadores para navegación directa
- Auto-play inteligente con pausa en interacción

**Implementación de Gestos**:
```css
.modern-slider {
  /* iPhone */
  height: 300px;
  
  /* iPhone Plus */
  @media (min-width: 26.75em) {
    height: 350px;
  }
  
  /* iPad */
  @media (min-width: 48em) {
    height: 450px;
  }
  
  /* Desktop */
  @media (min-width: 64em) {
    height: 600px;
  }
  
  /* Touch optimization */
  touch-action: pan-x;
  -webkit-overflow-scrolling: touch;
}

.slider-control {
  /* Mobile: Larger touch targets */
  width: 44px;
  height: 44px;
  
  /* Desktop: Smaller, more elegant */
  @media (min-width: 64em) {
    width: 60px;
    height: 60px;
  }
}

.pagination-dot {
  /* Mobile: Larger dots for easier tapping */
  width: 12px;
  height: 12px;
  margin: 0 6px;
  
  /* Desktop: Smaller, more refined */
  @media (min-width: 64em) {
    width: 10px;
    height: 10px;
    margin: 0 4px;
  }
}
```

### 4. Responsive Card Layout

**Grid Adaptativo**:
- Una columna en móvil
- Dos columnas en iPad portrait
- Tres columnas en iPad landscape
- Cuatro columnas en desktop

**Especificaciones del Grid**:
```css
.plastics-grid {
  display: grid;
  gap: 1rem;
  
  /* iPhone: Single column */
  grid-template-columns: 1fr;
  
  /* iPad Portrait: Two columns */
  @media (min-width: 48em) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  /* iPad Landscape: Three columns */
  @media (min-width: 51.25em) and (orientation: landscape) {
    grid-template-columns: repeat(3, 1fr);
  }
  
  /* Desktop: Four columns */
  @media (min-width: 75em) {
    grid-template-columns: repeat(4, 1fr);
    gap: 2rem;
  }
}

.plastic-card {
  /* Mobile optimizations */
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  /* Touch feedback */
  -webkit-tap-highlight-color: transparent;
}

.plastic-card:active {
  transform: scale(0.98);
}

/* Desktop hover effects */
@media (hover: hover) {
  .plastic-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
}
```

### 5. Optimized Hero Section

**Responsive Typography**:
- Escalado fluido de texto
- Espaciado adaptativo
- Optimización de legibilidad

**Especificaciones Tipográficas**:
```css
.hero {
  /* Mobile padding */
  padding: 2rem 1rem;
  min-height: 60vh;
  
  /* iPad */
  @media (min-width: 48em) {
    padding: 3rem 2rem;
    min-height: 70vh;
  }
  
  /* Desktop */
  @media (min-width: 64em) {
    padding: 4rem 2rem;
    min-height: 80vh;
  }
}

.energetic-heading {
  /* Fluid typography */
  font-size: clamp(1.5rem, 4vw, 3.5rem);
  line-height: 1.2;
  margin-bottom: clamp(1rem, 3vw, 2rem);
  
  /* Better readability on mobile */
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  letter-spacing: -0.02em;
}

.hero-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  line-height: 1.6;
  margin-bottom: clamp(1.5rem, 4vw, 2.5rem);
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.hero-button {
  /* Touch-optimized button */
  min-height: 44px;
  padding: 12px 32px;
  font-size: 1.125rem;
  border-radius: 12px;
  
  /* iPad and up */
  @media (min-width: 48em) {
    min-height: 48px;
    padding: 16px 40px;
    font-size: 1.25rem;
  }
}
```

### 6. Smart Back-to-Top Button

**Diseño Adaptativo**:
- Posición optimizada para alcance del pulgar
- Tamaño apropiado para cada dispositivo
- Animaciones suaves y feedback táctil

**Especificaciones del Botón**:
```css
.back-to-top-btn {
  position: fixed;
  z-index: 999;
  border: none;
  border-radius: 50%;
  background: linear-gradient(135deg, #11914b, #0d7a3d);
  color: white;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 20px rgba(17, 145, 75, 0.3);
  
  /* Mobile positioning - thumb-friendly */
  bottom: 20px;
  right: 20px;
  width: 48px;
  height: 48px;
  font-size: 18px;
  
  /* iPad */
  @media (min-width: 48em) {
    bottom: 30px;
    right: 30px;
    width: 52px;
    height: 52px;
    font-size: 20px;
  }
  
  /* Desktop */
  @media (min-width: 64em) {
    bottom: 40px;
    right: 40px;
    width: 56px;
    height: 56px;
    font-size: 22px;
  }
  
  /* Touch feedback */
  -webkit-tap-highlight-color: transparent;
}

.back-to-top-btn:active {
  transform: scale(0.95);
}

/* Desktop hover effects */
@media (hover: hover) {
  .back-to-top-btn:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 30px rgba(17, 145, 75, 0.4);
  }
}

/* Show/hide animations */
.back-to-top-btn.hidden {
  opacity: 0;
  transform: translateY(100px);
  pointer-events: none;
}

.back-to-top-btn.visible {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}
```

### 7. Optimized Marquee

**Mobile Adaptations**:
- Velocidad ajustada para legibilidad
- Contenido simplificado en móvil
- Pausa en interacción

**Especificaciones de la Marquesina**:
```css
.marquee {
  height: 40px;
  background: linear-gradient(90deg, #0a4b2a, #11914b);
  overflow: hidden;
  
  /* iPad and up */
  @media (min-width: 48em) {
    height: 50px;
  }
}

.marquee-content {
  display: flex;
  align-items: center;
  white-space: nowrap;
  
  /* Slower animation on mobile for readability */
  animation: marquee 40s linear infinite;
  
  /* Faster on desktop */
  @media (min-width: 64em) {
    animation: marquee 30s linear infinite;
  }
}

/* Pause on touch/hover */
.marquee:hover .marquee-content,
.marquee:active .marquee-content {
  animation-play-state: paused;
}

.marquee-content span {
  font-size: 0.875rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 1rem;
  
  /* Larger text on bigger screens */
  @media (min-width: 48em) {
    font-size: 1rem;
    margin: 0 1.5rem;
  }
}
```

## Data Models

### Device Detection System

```javascript
const DeviceDetection = {
  // Device type detection
  isIPhone: () => /iPhone/.test(navigator.userAgent),
  isIPad: () => /iPad/.test(navigator.userAgent) || 
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  isIOS: () => /iPad|iPhone|iPod/.test(navigator.userAgent),
  isMobile: () => window.innerWidth < 768,
  isTablet: () => window.innerWidth >= 768 && window.innerWidth < 1024,
  isDesktop: () => window.innerWidth >= 1024,
  
  // Capability detection
  hasTouch: () => 'ontouchstart' in window || navigator.maxTouchPoints > 0,
  hasHover: () => window.matchMedia('(hover: hover)').matches,
  prefersReducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  
  // Screen properties
  getScreenDensity: () => window.devicePixelRatio || 1,
  getViewportSize: () => ({
    width: window.innerWidth,
    height: window.innerHeight
  }),
  
  // Orientation
  isLandscape: () => window.innerWidth > window.innerHeight,
  isPortrait: () => window.innerHeight > window.innerWidth
};
```

### Touch Gesture System

```javascript
const TouchGestureHandler = {
  // Swipe detection for slider
  handleSwipe: (element, callbacks) => {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    element.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    
    element.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;
      
      const deltaX = endX - startX;
      const deltaY = endY - startY;
      
      // Minimum swipe distance
      if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
        if (deltaX > 0) {
          callbacks.onSwipeRight?.();
        } else {
          callbacks.onSwipeLeft?.();
        }
      }
    }, { passive: true });
  },
  
  // Long press detection
  handleLongPress: (element, callback, duration = 500) => {
    let timer;
    
    element.addEventListener('touchstart', () => {
      timer = setTimeout(callback, duration);
    });
    
    element.addEventListener('touchend', () => {
      clearTimeout(timer);
    });
    
    element.addEventListener('touchmove', () => {
      clearTimeout(timer);
    });
  }
};
```

### Responsive State Management

```javascript
const ResponsiveState = {
  currentBreakpoint: 'mobile',
  orientation: 'portrait',
  
  // Breakpoint detection
  updateBreakpoint: () => {
    const width = window.innerWidth;
    
    if (width < 480) {
      ResponsiveState.currentBreakpoint = 'xs';
    } else if (width < 768) {
      ResponsiveState.currentBreakpoint = 'sm';
    } else if (width < 1024) {
      ResponsiveState.currentBreakpoint = 'md';
    } else if (width < 1200) {
      ResponsiveState.currentBreakpoint = 'lg';
    } else {
      ResponsiveState.currentBreakpoint = 'xl';
    }
    
    ResponsiveState.orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  },
  
  // Component adaptation
  adaptComponent: (component, adaptations) => {
    const currentAdaptation = adaptations[ResponsiveState.currentBreakpoint];
    if (currentAdaptation) {
      Object.assign(component.style, currentAdaptation);
    }
  }
};
```

## Error Handling

### Touch Event Fallbacks

1. **Gesture Detection**: Fallback a mouse events si touch no está disponible
2. **Swipe Navigation**: Fallback a botones de navegación tradicionales
3. **Touch Feedback**: Fallback a hover states en dispositivos sin touch

### Performance Safeguards

1. **Memory Management**: Cleanup de event listeners en componentes no visibles
2. **Animation Performance**: Uso de `transform` y `opacity` para animaciones GPU-accelerated
3. **Image Optimization**: Lazy loading y responsive images con `srcset`
4. **Network Awareness**: Detección de conexión lenta para optimizar recursos

### Accessibility Compliance

1. **Touch Targets**: Mínimo 44px según guías de Apple
2. **Focus Management**: Navegación por teclado en dispositivos con teclado externo
3. **Screen Reader Support**: ARIA labels y semantic HTML
4. **Reduced Motion**: Respeto a preferencias de usuario para animaciones

## Testing Strategy

### Device Testing Matrix

1. **iPhone Testing**:
   - iPhone SE (320px width)
   - iPhone 12/13/14 (390px width)
   - iPhone 12/13/14 Plus (428px width)
   - Portrait y landscape orientations

2. **iPad Testing**:
   - iPad Mini (768px width)
   - iPad (820px width)
   - iPad Pro (1024px width)
   - Portrait y landscape orientations

3. **Desktop Testing**:
   - 1200px (small desktop)
   - 1440px (standard desktop)
   - 1920px (large desktop)
   - 4K displays

### Performance Testing

1. **Core Web Vitals**:
   - LCP (Largest Contentful Paint) < 2.5s
   - FID (First Input Delay) < 100ms
   - CLS (Cumulative Layout Shift) < 0.1

2. **Mobile Performance**:
   - Time to Interactive < 3s on 3G
   - 60fps animations on all devices
   - Memory usage < 50MB

3. **Touch Responsiveness**:
   - Touch response time < 100ms
   - Gesture recognition accuracy > 95%
   - No accidental touches

### Functional Testing

1. **Navigation Testing**:
   - Menu open/close animations
   - Link navigation and scroll behavior
   - Back-to-top button functionality

2. **Slider Testing**:
   - Swipe gestures in all directions
   - Auto-play pause/resume
   - Indicator navigation

3. **Layout Testing**:
   - Grid adaptation at all breakpoints
   - Text scaling and readability
   - Image optimization and loading

4. **Accessibility Testing**:
   - VoiceOver navigation (iOS)
   - Keyboard navigation
   - Color contrast ratios
   - Touch target sizes