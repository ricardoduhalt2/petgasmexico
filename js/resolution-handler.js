// Resolution Handler for PETGAS
console.log('[resolution-handler.js] Loading resolution handler...');

class ResolutionHandler {
    constructor() {
        this.config = {
            breakpoints: {
                desktopLarge: 1920, // 1920x1080 and above
                desktop: 1280,     // 1280x720 and above
                tablet: 768,       // 768px and above
                mobile: 320        // 320px and above
            },
            currentResolution: null
        };
        
        this.init();
    }
    
    init() {
        console.log('[resolution-handler.js] Initializing resolution handler...');
        this.detectResolution();
        this.setupEventListeners();
        this.applyResolutionStyles();
    }
    
    detectResolution() {
        const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
        
        if (width >= this.config.breakpoints.desktopLarge) {
            this.config.currentResolution = 'desktop-large';
        } else if (width >= this.config.breakpoints.desktop) {
            this.config.currentResolution = 'desktop';
        } else if (width >= this.config.breakpoints.tablet) {
            this.config.currentResolution = 'tablet';
        } else {
            this.config.currentResolution = 'mobile';
        }
        
        console.log(`[resolution-handler.js] Detected resolution: ${this.config.currentResolution} (${width}px)`);
        return this.config.currentResolution;
    }
    
    setupEventListeners() {
        // Debounce resize events for better performance
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                const oldResolution = this.config.currentResolution;
                const newResolution = this.detectResolution();
                
                if (oldResolution !== newResolution) {
                    console.log(`[resolution-handler.js] Resolution changed from ${oldResolution} to ${newResolution}`);
                    this.applyResolutionStyles();
                }
            }, 250);
        });
    }
    
    applyResolutionStyles() {
        const resolution = this.config.currentResolution;
        const html = document.documentElement;
        
        // Remove any existing resolution classes
        html.classList.remove(
            'resolution-desktop-large',
            'resolution-desktop',
            'resolution-tablet',
            'resolution-mobile'
        );
        
        // Add the appropriate resolution class
        switch(resolution) {
            case 'desktop-large':
                html.classList.add('resolution-desktop-large');
                this.loadStylesheet('css/desktop-1920x1080.css');
                break;
            case 'desktop':
                html.classList.add('resolution-desktop');
                break;
            case 'tablet':
                html.classList.add('resolution-tablet');
                break;
            case 'mobile':
                html.classList.add('resolution-mobile');
                break;
        }
    }
    
    loadStylesheet(href) {
        // Check if the stylesheet is already loaded
        const existingLink = document.querySelector(`link[href="${href}"]`);
        if (existingLink) return;
        
        const link = document.createElement('link');
        link.href = href;
        link.rel = 'stylesheet';
        link.type = 'text/css';
        document.head.appendChild(link);
        console.log(`[resolution-handler.js] Loaded stylesheet: ${href}`);
    }
}

// Initialize the resolution handler when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.resolutionHandler = new ResolutionHandler();
});

// No se necesita exportación ya que se asigna a window
