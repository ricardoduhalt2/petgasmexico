# PETGAS - Especificaciones Técnicas del Encabezado

## 1. Marquee Superior

### HTML
```html
<div class="marquee">
  <div class="marquee-content">
    <span>BIENVENIDO A PETGAS MÉXICO •</span>
    <img src="img/logoGlow.png" alt="PETGAS" class="marquee-logo">
    <span>Transformando residuos plásticos en energía sostenible</span>
    <img src="img/bote_gasolina.png" alt="Combustible" class="marquee-icon">
  </div>
</div>
```

### CSS
```css
.marquee {
  background: #0a4b2a;
  color: white;
  height: 50px;
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.marquee-content {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  animation: scroll 30s linear infinite;
  padding: 0 20px;
}

@keyframes scroll {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}
```

## 2. Menú Desktop

### HTML
```html
<nav class="desktop-nav">
  <a href="#" class="nav-logo">
    <img src="img/logo-header.png" alt="PETGAS">
  </a>
  <ul class="nav-menu">
    <li><a href="#" class="active">INICIO</a></li>
    <li><a href="#equipos">EQUIPOS</a></li>
    <li><a href="#combustibles">COMBUSTIBLES</a></li>
    <li><a href="#creditos">CRÉDITOS</a></li>
    <li><a href="#contacto">CONTACTO</a></li>
  </ul>
  <div class="language-selector">
    <button class="lang-btn active">ES</button>
    <span>/</span>
    <button class="lang-btn">EN</button>
  </div>
</nav>
```

### CSS
```css
.desktop-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  height: 80px;
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1000;
}

.nav-menu {
  display: flex;
  gap: 25px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-menu a {
  color: #0a4b2a;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: color 0.3s ease;
}

.nav-menu a:hover,
.nav-menu a.active {
  color: #1abc9c;
}
```

## 3. Menú Móvil

### HTML
```html
<button class="mobile-menu-toggle" aria-label="Menú">
  <span class="menu-icon"></span>
</button>

<div class="mobile-menu">
  <button class="close-menu">×</button>
  <nav>
    <a href="#" class="active">INICIO</a>
    <a href="#equipos">EQUIPOS</a>
    <a href="#combustibles">COMBUSTIBLES</a>
    <a href="#creditos">CRÉDITOS</a>
    <a href="#contacto">CONTACTO</a>
  </nav>
  <div class="language-selector">
    <button class="lang-btn active">ES</button>
    <span>/</span>
    <button class="lang-btn">EN</button>
  </div>
</div>
```

### CSS
```css
.mobile-menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  background: #f8f8f8;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  position: relative;
  z-index: 1001;
  cursor: pointer;
}

.mobile-menu {
  position: fixed;
  top: 0;
  right: -100%;
  width: 100%;
  max-width: 400px;
  height: 100vh;
  background: white;
  z-index: 1000;
  transition: right 0.3s ease;
  padding: 80px 30px 30px;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
}

.mobile-menu.active {
  right: 0;
}

.close-menu {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 30px;
  background: none;
  border: none;
  cursor: pointer;
}
```

## 4. JavaScript para Funcionalidad

```javascript
// Menú Móvil
const menuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const closeMenu = document.querySelector('.close-menu');

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.add('active');
  document.body.style.overflow = 'hidden';
});

closeMenu?.addEventListener('click', () => {
  mobileMenu.classList.remove('active');
  document.body.style.overflow = '';
});

// Cerrar menú al hacer clic en enlaces
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Cambio de idioma
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.lang-btn.active')?.classList.remove('active');
    btn.classList.add('active');
    // Aquí iría la lógica de cambio de idioma
  });
});
```

## 5. Media Queries

```css
/* Tablet y móvil */
@media (max-width: 1024px) {
  .desktop-nav .nav-menu,
  .desktop-nav .language-selector {
    display: none;
  }
  
  .mobile-menu-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .mobile-menu {
    display: block;
  }
}

/* Solo escritorio */
@media (min-width: 1025px) {
  .mobile-menu-toggle,
  .mobile-menu {
    display: none;
  }
}
```

## 6. Consideraciones de Accesibilidad

- Navegación por teclado
- Roles ARIA
- Contraste de colores
- Tamaño de fuente
- Etiquetas descriptivas
- Manejo de enfoque

## 7. Archivos Necesarios

```
/css/
  ├── header.css
  └── mobile-menu.css
/js/
  └── header.js
/img/
  ├── logo-header.png
  ├── logoGlow.png
  └── bote_gasolina.png
```

## 8. Dependencias

- Google Fonts: Poppins (400, 600)
- Font Awesome (opcional para íconos)
- Normalize.css (recomendado)

## 9. Notas de Implementación

1. El menú móvil se activa en pantallas menores a 1024px
2. Las transiciones son suaves (0.3s)
3. Los colores principales son:
   - Verde oscuro: #0a4b2a
   - Verde agua: #1abc9c
   - Blanco: #ffffff
   - Gris claro: #f8f8f8
4. La tipografía principal es Poppins
5. Se recomienda usar prefijos de proveedores para mejor compatibilidad
