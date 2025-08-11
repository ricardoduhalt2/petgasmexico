# Design Document

## Overview

Esta especificación de diseño aborda las optimizaciones necesarias para mejorar la experiencia de usuario en la página principal del sitio web PETGAS. El diseño se enfoca en cinco áreas principales: corrección de la navegación desktop, implementación de un fondo verde coherente para el navbar, creación de un botón "volver arriba" moderno e interactivo, ajuste del posicionamiento del hero section, y corrección de la visualización del slider tanto en desktop como en mobile.

## Architecture

### Componentes Afectados

1. **Header/Navbar System**
   - Archivo principal: `css/styles.css` (líneas de navegación desktop)
   - Archivos de soporte: `css/header-common.css`, `css/desktop-nav.css`
   - JavaScript: `js/header-main.js`, `js/mobile-menu-controller.js`

2. **Hero Section**
   - Archivo principal: `index.html` (sección hero)
   - Estilos: `css/styles.css` (estilos del hero)

3. **Slider System**
   - Archivo principal: `css/styles.css` (estilos del slider moderno)
   - JavaScript: `js/slider.js` (funcionalidad del slider)
   - HTML: Estructura del slider en `index.html`

4. **Nuevo Componente: Back-to-Top Button**
   - CSS: Nuevos estilos en `css/styles.css`
   - JavaScript: Nueva funcionalidad en `js/main.js`

### Paleta de Colores Identificada

Basado en el análisis del código existente, la paleta de colores del sitio incluye:
- **Primary Base**: `#11914b` (verde principal para fondos)
- **Primary Color**: `#0d7a3d` (verde con mejor contraste)
- **Accent Color**: `#0a4b2a` (verde oscuro)
- **Secondary**: `#1abc9c` (verde azulado)

## Components and Interfaces

### 1. Desktop Navigation Fix

**Problema Identificado**: Los botones de navegación desktop no son visibles debido a problemas en los estilos CSS.

**Solución de Diseño**:
- Revisar y corregir los estilos de `.menu` y `.nav-link` en vista desktop
- Asegurar que `display: flex` esté correctamente aplicado para pantallas >= 1024px
- Verificar z-index y posicionamiento de elementos
- Implementar fallbacks para navegadores más antiguos

**Estructura CSS**:
```css
@media (min-width: 1024px) {
  .main-nav {
    display: flex !important;
    visibility: visible;
    opacity: 1;
  }
  
  .menu {
    display: flex !important;
    gap: 20px;
  }
  
  .menu a {
    display: block;
    visibility: visible;
    opacity: 1;
  }
}
```

### 2. Green Navbar Background

**Diseño Visual**:
- Implementar un fondo verde coherente usando la paleta existente
- Usar gradiente sutil para profundidad visual
- Mantener legibilidad del texto con colores contrastantes
- Implementar transparencia con backdrop-filter para modernidad

**Especificaciones de Color**:
```css
.main-header {
  background: linear-gradient(90deg, 
    rgba(10, 75, 42, 0.95), 
    rgba(17, 145, 75, 0.95)
  );
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
```

### 3. Modern Back-to-Top Button

**Diseño Visual**:
- Botón circular flotante en la esquina inferior derecha
- Icono de flecha hacia arriba (Font Awesome)
- Animaciones suaves de aparición/desaparición
- Efectos hover modernos con transformaciones
- Scroll suave al hacer clic

**Especificaciones de Diseño**:
- **Posición**: Fixed, bottom: 30px, right: 30px
- **Tamaño**: 56px x 56px (cumple estándares de accesibilidad)
- **Colores**: Fondo verde (#11914b), texto blanco
- **Animaciones**: Fade in/out, scale on hover, smooth scroll
- **Responsive**: Ajustar posición en móviles

**Estados del Botón**:
1. **Hidden**: opacity: 0, transform: translateY(100px)
2. **Visible**: opacity: 1, transform: translateY(0)
3. **Hover**: transform: scale(1.1), box-shadow aumentado
4. **Active**: transform: scale(0.95)

### 4. Slider Visualization Fix

**Problemas Identificados**: 
- Visualización incorrecta del slider en desktop y mobile
- Posibles problemas de responsive design
- Controles y navegación no optimizados

**Solución de Diseño**:
- Corregir la estructura CSS del slider moderno
- Optimizar responsive behavior para todos los dispositivos
- Mejorar controles de navegación (flechas y dots)
- Asegurar transiciones suaves entre slides
- Corregir z-index y posicionamiento de elementos

**Especificaciones del Slider**:
```css
.modern-slider {
  position: relative;
  width: 100%;
  height: 400px; /* Altura fija para consistencia */
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.slider-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide {
  min-width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateX(100%);
  transition: all 0.6s ease;
}

.slide.active {
  opacity: 1;
  transform: translateX(0);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .modern-slider {
    height: 300px;
  }
  
  .slide-content {
    padding: 2rem 1.5rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .modern-slider {
    height: 250px;
  }
  
  .slide-content {
    padding: 1.5rem 1rem;
    font-size: 0.8rem;
  }
}
```

**Controles del Slider**:
```css
.slider-control {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 50%;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.slider-control:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-50%) scale(1.1);
}

.pagination-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.3s ease;
}

.pagination-dot.active {
  background: #fff;
  transform: scale(1.2);
}
```

### 5. Hero Section Positioning

**Ajuste de Diseño**:
- Reducir margin-top o padding-top del hero section
- Mantener responsive design en todos los breakpoints
- Preservar la jerarquía visual y legibilidad
- Ajustar espaciado sin afectar otros componentes

**Especificaciones**:
```css
.hero {
  margin-top: 20px; /* Reducido desde valor actual */
  padding-top: 60px; /* Ajustado para mejor posicionamiento */
}

@media (max-width: 768px) {
  .hero {
    margin-top: 15px;
    padding-top: 40px;
  }
}
```

## Data Models

### CSS Custom Properties (Variables)

```css
:root {
  /* Navbar Colors */
  --navbar-bg-primary: rgba(10, 75, 42, 0.95);
  --navbar-bg-secondary: rgba(17, 145, 75, 0.95);
  --navbar-text-color: rgba(255, 255, 255, 0.9);
  --navbar-text-hover: #ffffff;
  
  /* Back-to-Top Button */
  --btn-back-size: 56px;
  --btn-back-bg: #11914b;
  --btn-back-hover: #0d7a3d;
  --btn-back-shadow: 0 4px 20px rgba(17, 145, 75, 0.3);
  --btn-back-shadow-hover: 0 8px 30px rgba(17, 145, 75, 0.5);
  
  /* Slider Variables */
  --slider-height-desktop: 400px;
  --slider-height-tablet: 300px;
  --slider-height-mobile: 250px;
  --slider-control-size: 50px;
  --slider-dot-size: 12px;
  --slider-transition: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  
  /* Hero Adjustments */
  --hero-margin-top: 20px;
  --hero-padding-top: 60px;
  --hero-margin-top-mobile: 15px;
  --hero-padding-top-mobile: 40px;
  
  /* Animation Timings */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.5s ease;
}
```

### JavaScript State Management

```javascript
// Back-to-Top Button State
const backToTopState = {
  isVisible: false,
  scrollThreshold: 300,
  element: null,
  isAnimating: false
};

// Navigation State
const navigationState = {
  isDesktop: window.innerWidth >= 1024,
  isMobileMenuOpen: false,
  currentSection: 'inicio'
};
```

## Error Handling

### CSS Fallbacks

1. **Gradient Fallbacks**: Colores sólidos para navegadores sin soporte de gradientes
2. **Backdrop-filter Fallbacks**: Background sólido para navegadores sin soporte
3. **Transform Fallbacks**: Transiciones básicas para navegadores antiguos

### JavaScript Error Handling

1. **Element Not Found**: Verificar existencia de elementos antes de manipularlos
2. **Scroll Events**: Throttling para evitar problemas de rendimiento
3. **Resize Events**: Debouncing para optimizar responsive behavior
4. **Animation Conflicts**: Verificar estado antes de iniciar nuevas animaciones

### Responsive Breakpoints

```css
/* Mobile First Approach */
@media (max-width: 480px) { /* Small mobile */ }
@media (max-width: 768px) { /* Mobile */ }
@media (max-width: 1024px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1440px) { /* Large desktop */ }
```

## Testing Strategy

### Visual Testing

1. **Cross-browser Testing**: Chrome, Firefox, Safari, Edge
2. **Device Testing**: Desktop, tablet, mobile en diferentes resoluciones
3. **Accessibility Testing**: Contraste de colores, navegación por teclado
4. **Performance Testing**: Tiempo de carga, animaciones fluidas

### Functional Testing

1. **Navigation Testing**: 
   - Verificar visibilidad de botones desktop
   - Probar funcionalidad de hover y active states
   - Validar navegación por teclado

2. **Back-to-Top Button Testing**:
   - Verificar aparición/desaparición según scroll
   - Probar funcionalidad de scroll suave
   - Validar responsive behavior

3. **Slider Testing**:
   - Verificar visualización correcta en desktop y mobile
   - Probar funcionalidad de controles (flechas y dots)
   - Validar transiciones suaves entre slides
   - Verificar responsive behavior en diferentes pantallas
   - Probar navegación por teclado en el slider

4. **Hero Section Testing**:
   - Verificar posicionamiento en diferentes pantallas
   - Validar que no afecte otros componentes
   - Probar legibilidad del contenido

### Performance Considerations

1. **CSS Optimization**: Minimizar reflows y repaints
2. **JavaScript Optimization**: Usar requestAnimationFrame para animaciones
3. **Event Throttling**: Optimizar eventos de scroll y resize
4. **GPU Acceleration**: Usar transform3d para animaciones suaves

### Accessibility Compliance

1. **WCAG 2.1 AA**: Cumplir estándares de accesibilidad
2. **Keyboard Navigation**: Soporte completo para navegación por teclado
3. **Screen Readers**: ARIA labels y semantic HTML
4. **Color Contrast**: Mínimo 4.5:1 para texto normal
5. **Focus Indicators**: Indicadores visibles para elementos focusables