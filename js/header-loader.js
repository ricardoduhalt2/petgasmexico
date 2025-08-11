/**
 * Header Loader for PETGAS
 * Handles loading and initializing the header component
 */

// Prevent duplicate declarations
if (typeof window.HeaderLoader === 'undefined') {
class HeaderLoader {
    constructor() {
        this.headerContainer = document.getElementById('header-container');
        this.headerLoaded = false;
        
        // Bind methods
        this.loadHeader = this.loadHeader.bind(this);
        this.initHeader = this.initHeader.bind(this);
    }
    
    /**
     * Load the header component
     */
    async loadHeader() {
        if (this.headerLoaded) return Promise.resolve();
        
        try {
            // Add loading class to body
            document.body.classList.add('header-loading');
            
            // Load Font Awesome if not already loaded
            if (!document.querySelector('link[href*="font-awesome"]')) {
                await this.loadStylesheet('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');
            }
            
            // Load the header HTML
            await this.loadHeaderHtml();
            
            // Initialize the header
            await this.initHeader();
            
            this.headerLoaded = true;
            document.body.classList.remove('header-loading');
            document.body.classList.add('header-loaded');
            
            // Dispatch custom event when header is loaded
            document.dispatchEvent(new CustomEvent('header:loaded'));
            
            return Promise.resolve();
        } catch (error) {
            console.error('Error loading header:', error);
            document.body.classList.remove('header-loading');
            document.body.classList.add('header-error');
            return Promise.reject(error);
        }
    }
    
    /**
     * Load a stylesheet dynamically
     */
    loadStylesheet(href) {
        return new Promise((resolve, reject) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }
    
    /**
     * Load the header HTML
     */
    async loadHeaderHtml() {
        const headerHtml = `
            <header class="site-header">
                <!-- Marquee -->
                <div class="marquee-container" role="marquee" aria-label="Noticias importantes">
                    <div class="marquee-content">
                        <div class="marquee-text">
                            <span data-translate="marquee.text">Transformando residuos plásticos en energía limpia</span>
                        </div>
                    </div>
                </div>
                
                <!-- Main Navigation -->
                <div class="desktop-nav">
                    <a href="/" class="nav-logo" aria-label="PETGAS Inicio">
                        <img src="img/logo-header.png" alt="PETGAS Logo" width="180" height="60">
                    </a>
                    
                    <nav class="nav-menu" role="navigation" aria-label="Navegación principal">
                        <a href="/" class="nav-link active" data-translate="nav.home">Inicio</a>
                        <a href="#about" class="nav-link" data-translate="nav.about">Sobre Nosotros</a>
                        <a href="#products" class="nav-link" data-translate="nav.products">Productos</a>
                        <a href="#sustainability" class="nav-link" data-translate="nav.sustainability">Sostenibilidad</a>
                        <a href="#contact" class="nav-link" data-translate="nav.contact">Contacto</a>
                    </nav>
                    
                    <!-- Language Selector -->
                    <div class="language-selector">
                        <button class="lang-btn active" data-lang="es" aria-label="Español">ES</button>
                        <span class="lang-separator">|</span>
                        <button class="lang-btn" data-lang="en" aria-label="English">EN</button>
                    </div>
                    
                    <!-- Mobile Menu Toggle -->
                    <button class="mobile-menu-toggle" aria-label="Menú" aria-expanded="false" aria-controls="mobile-menu">
                        <span class="menu-icon">
                            <span class="menu-line"></span>
                            <span class="menu-line"></span>
                            <span class="menu-line"></span>
                        </span>
                    </button>
                </div>
                
                <!-- Mobile Menu -->
                <div id="mobile-menu" class="mobile-menu" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
                    <div class="mobile-menu-header">
                        <h2 id="mobile-menu-title" class="sr-only">Menú de navegación</h2>
                        <button class="close-menu" aria-label="Cerrar menú">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <nav class="mobile-nav" role="navigation" aria-label="Menú móvil">
                        <a href="/" class="mobile-nav-link active" data-translate="nav.home">Inicio</a>
                        <a href="#about" class="mobile-nav-link" data-translate="nav.about">Sobre Nosotros</a>
                        <a href="#products" class="mobile-nav-link" data-translate="nav.products">Productos</a>
                        <a href="#sustainability" class="mobile-nav-link" data-translate="nav.sustainability">Sostenibilidad</a>
                        <a href="#contact" class="mobile-nav-link" data-translate="nav.contact">Contacto</a>
                    </nav>
                    
                    <div class="mobile-language-selector">
                        <button class="lang-btn active" data-lang="es" aria-label="Español">ES</button>
                        <span class="lang-separator">|</span>
                        <button class="lang-btn" data-lang="en" aria-label="English">EN</button>
                    </div>
                </div>
                
                <!-- Overlay for mobile menu -->
                <div class="mobile-menu-overlay" aria-hidden="true" tabindex="-1"></div>
            </header>
        `;
        
        this.headerContainer.innerHTML = headerHtml;
    }
    
    /**
     * Initialize header components
     */
    async initHeader() {
        try {
            // Load and initialize the simplified mobile menu controller
            await this.loadScript('js/mobile-menu-simple.js', 'mobile-menu-controller');
            
            // The mobile menu is initialized automatically in mobile-menu-simple.js
            console.log('Mobile menu controller initialized');
            
            // Load and initialize the marquee controller if needed
            if (document.querySelector('.marquee-container')) {
                await this.loadScript('js/marquee-optimized.js', 'marquee-controller');
                
                if (typeof MarqueeController !== 'undefined') {
                    window.marquee = new MarqueeController();
                    console.log('Marquee controller initialized');
                }
            }
            
            // Load translations if needed
            if (document.documentElement.lang) {
                await this.loadScript('js/translations.js', 'translations');
            }
            
            return Promise.resolve();
        } catch (error) {
            console.error('Error initializing header components:', error);
            document.dispatchEvent(new CustomEvent('header:error', { 
                detail: { error: error.message } 
            }));
        }
    }
    
    /**
     * Load a script dynamically
     */
    loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) {
                return resolve();
            }
            
            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.onload = resolve;
            script.onerror = reject;
            document.body.appendChild(script);
        });
    }
}

// Initialize the header when the DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeHeader);
} else {
    // DOM already loaded, initialize immediately
    initializeHeader();
}

function initializeHeader() {
    // Only initialize if not already initialized
    if (!window.headerLoader) {
        window.headerLoader = new HeaderLoader();
        
        // Start loading the header
        window.headerLoader.loadHeader().catch(error => {
            console.error('Failed to load header:', error);
            document.dispatchEvent(new CustomEvent('header:error', { 
                detail: { error: error.message } 
            }));
        });
    }
}

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HeaderLoader };
}

// Register the class in the global scope
window.HeaderLoader = HeaderLoader;
} // End of if (typeof window.HeaderLoader === 'undefined')
