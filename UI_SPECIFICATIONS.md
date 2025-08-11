# PETGAS UI Specifications

## 1. Marquee

### Text Content
- **Main Text**: "BIENVENIDO A PETGAS MÉXICO"
- **Secondary Text**: "Transformando residuos plásticos en energía sostenible"
- **Text Separator**: `•` (bullet point with spaces around it)

### Icons & Images
- **PETGAS Logo**: `img/logoGlow.png`
  - Width: `40px`
  - Height: `40px`
  - Margin: `0 15px`
  - Vertical alignment: `middle`
  - Has a subtle glow effect

- **Gasoline Bottle Icon**: `img/bote_gasolina.png`
  - Width: `30px`
  - Height: `30px`
  - Margin: `0 15px`
  - Vertical alignment: `middle`

### Animation
- **Type**: Continuous horizontal scroll (right to left)
- **Duration**: 30 seconds per complete cycle
- **Timing Function**: `linear`
- **Behavior**: Infinite loop
- **Pause on Hover**: Yes

### Colors
- **Background**: `#0a4b2a` (Dark Green)
- **Text**: `#ffffff` (White)
- **Accent**: `#1abc9c` (Teal, used for hover effects)
- **Text Shadow**: `0 0 10px rgba(26, 188, 156, 0.7)` (on hover)

### Typography
- **Font Family**: `'Poppins', sans-serif`
- **Font Weight**: `600` (Semi-bold)
- **Font Size**: `0.9rem` (14.4px)
- **Line Height**: `1.5`
- **Letter Spacing**: `1px`
- **Text Transform**: `uppercase`
- **Text Alignment**: `center`

### Layout
- **Container**:
  - Full viewport width
  - Height: `50px`
  - Display: `flex`
  - Align Items: `center`
  - Justify Content: `center`
  - Position: `relative`
  - Overflow: `hidden`
  - Z-index: `10`

- **Content Wrapper**:
  - Display: `inline-flex`
  - White-space: `nowrap`
  - Animation: `marquee 30s linear infinite`
  - Will-change: `transform`
  - Padding: `0 20px`

### Hover Effects
- Text color changes to teal (`#1abc9c`)
- Subtle text shadow appears
- Smooth transition for all hover effects (0.3s)

### HTML Structure
```html
<div class="marquee-container">
    <div class="marquee-content">
        <div class="marquee-text">
            <span data-translate="header.marquesina">BIENVENIDO A PETGAS MÉXICO</span>
            <div class="logo-3d-container">
                <img src="img/logoGlow.png" alt="PETGAS Logo" class="marquee-logo">
            </div>
            <span data-translate="header.marquesina2">Transformando residuos plásticos en energía sostenible</span>
            <div class="icon-3d-container">
                <img src="img/bote_gasolina.png" alt="Botella de gasolina" class="marquee-icon">
            </div>
        </div>
    </div>
</div>
```

### CSS Animation
```css
@keyframes marquee {
    0% { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
}

.marquee-content {
    display: inline-block;
    white-space: nowrap;
    animation: marquee 30s linear infinite;
    will-change: transform;
    padding: 0 20px;
}

/* Pause animation on hover */
.marquee-container:hover .marquee-content {
    animation-play-state: paused;
}
```

### JavaScript (for reference)
```javascript
// Ensure smooth animation on all devices
window.addEventListener('load', function() {
    const marquee = document.querySelector('.marquee-content');
    if (marquee) {
        // Clone content for seamless looping
        marquee.innerHTML += marquee.innerHTML;
    }
});
```

## 2. Desktop Menu
- **Colors**:
  - Background: `rgba(255, 255, 255, 0.98)`
  - Text: `#0a4b2a`
  - Hover/Active: `#1abc9c`
  - Border: `1px solid rgba(10, 75, 42, 0.1)`
- **Layout**:
  - Fixed position, full width
  - Height: `80px`
  - Padding: `0 40px`
  - Flex layout with space-between
- **Menu Items**:
  - Font size: `0.85rem`
  - Spacing: `25px`
  - Uppercase text
  - Smooth hover transition

## 3. Mobile Menu
- **Toggle Button**:
  - Size: `44x44px`
  - Background: `#f8f8f8`
  - Border: `1px solid #e0e0e0`
  - Z-index: `10000`
- **Menu Panel**:
  - Width: `100%` (max `400px`)
  - Height: `100vh`
  - Background: `#ffffff`
  - Z-index: `9999`
  - Right slide animation
- **Menu Items**:
  - Font size: `1.1rem`
  - Color: `#0a4b2a`
  - Hover: `#1abc9c`
  - Padding: `12px 0`
  - Border bottom: `1px solid rgba(13, 122, 61, 0.1)`

## Breakpoints
- Desktop: `> 1024px`
- Mobile: `≤ 1024px`

## Assets
- Logo: `img/logo-header.png`
- Marquee Icon: `img/bote_gasolina.png`
- Primary Font: Poppins (Google Fonts)
- Icon Library: Font Awesome 6.4.0
