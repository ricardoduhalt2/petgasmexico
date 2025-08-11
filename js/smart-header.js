/**
 * Smart Header Behavior Implementation
 * PETGAS - Mobile Responsive Optimization
 * Task 2.1: Implement smart header behavior
 */

class SmartHeader {
    constructor() {
        this.header = null;
        this.lastScrollY = 0;
        this.scrollThreshold = 10;
        this.isHeaderVisible = true;
        this.isScrollingDown = false;
        this.scrollTimeout = null;
        this.resizeTimeout = null;
        
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        // Find header element
        this.header = document.querySelector('.site-header') || 
                     document.querySelector('header') ||
                     document.getElementById('header-container');
        
        if (!this.header) {
            console.warn('[SmartHeader] Header element not found');
            return;
        }
        
        // Add smart header class
        this.header.classList.add('smart-header');
        
        // Set initial state
        this.updateHeaderState();
        
        // Bind event listeners
        this.bindEvents();
        
        console.log('[SmartHeader] Initialized successfully');
    }
    
    bindEvents() {
        // Throttled scroll listener
        window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
        
        // Throttled resize listener
        window.addEventListener('resize', this.handleResize.bind(this), { passive: true });
        
        // Touch events for mobile
        if ('ontouchstart' in window) {
            document.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
            document.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: true });
        }
    }
    
    handleScroll() {
        // Throttle scroll events for better performance
        if (this.scrollTimeout) {
            clearTimeout(this.scrollTimeout);
        }
        
        this.scrollTimeout = setTimeout(() => {
            this.updateScrollState();
        }, 16); // ~60fps
    }
    
    handleResize() {
        // Throttle resize events
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        this.resizeTimeout = setTimeout(() => {
            this.updateHeaderState();
        }, 100);
    }
    
    handleTouchStart(event) {
        // Store initial touch position for swipe detection
        this.touchStartY = event.touches[0].clientY;
    }
    
    handleTouchMove(event) {
        if (!this.touchStartY) return;
        
        const touchY = event.touches[0].clientY;
        const deltaY = this.touchStartY - touchY;
        
        // If user is swiping down significantly, show header
        if (deltaY < -50) {
            this.showHeader();
        }
    }
    
    updateScrollState() {
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const scrollDelta = currentScrollY - this.lastScrollY;
        
        // Determine scroll direction
        this.isScrollingDown = scrollDelta > this.scrollThreshold;
        const isScrollingUp = scrollDelta < -this.scrollThreshold;
        
        // Show/hide header based on scroll direction and position
        if (currentScrollY <= 100) {
            // Always show header at top of page
            this.showHeader();
        } else if (this.isScrollingDown && this.isHeaderVisible) {
            // Hide header when scrolling down
            this.hideHeader();
        } else if (isScrollingUp && !this.isHeaderVisible) {
            // Show header when scrolling up
            this.showHeader();
        }
        
        // Update scroll position
        this.lastScrollY = currentScrollY;
        
        // Update header appearance based on scroll position
        this.updateHeaderAppearance(currentScrollY);
    }
    
    showHeader() {
        if (this.isHeaderVisible) return;
        
        this.isHeaderVisible = true;
        this.header.classList.remove('header-hidden');
        this.header.classList.add('header-visible');
        
        // Trigger custom event
        this.dispatchHeaderEvent('headerShown');
    }
    
    hideHeader() {
        if (!this.isHeaderVisible) return;
        
        this.isHeaderVisible = false;
        this.header.classList.remove('header-visible');
        this.header.classList.add('header-hidden');
        
        // Trigger custom event
        this.dispatchHeaderEvent('headerHidden');
    }
    
    updateHeaderAppearance(scrollY) {
        // Add scrolled class for styling changes
        if (scrollY > 50) {
            this.header.classList.add('header-scrolled');
        } else {
            this.header.classList.remove('header-scrolled');
        }
        
        // Update header opacity based on scroll position
        const opacity = Math.max(0.85, 1 - (scrollY / 500));
        this.header.style.setProperty('--header-opacity', opacity);
    }
    
    updateHeaderState() {
        // Update header height based on device size
        const deviceType = this.getDeviceType();
        this.header.setAttribute('data-device-type', deviceType);
        
        // Update CSS custom properties based on device
        this.updateHeaderCustomProperties(deviceType);
    }
    
    getDeviceType() {
        const width = window.innerWidth;
        
        if (width < 390) {
            return 'mobile-small'; // iPhone SE
        } else if (width < 428) {
            return 'mobile'; // iPhone 12/13/14
        } else if (width < 768) {
            return 'mobile-large'; // iPhone Plus
        } else if (width < 1024) {
            return 'tablet'; // iPad
        } else {
            return 'desktop';
        }
    }
    
    updateHeaderCustomProperties(deviceType) {
        const root = document.documentElement;
        
        // Set header height based on device type
        switch (deviceType) {
            case 'mobile-small':
                root.style.setProperty('--current-header-height', '56px');
                break;
            case 'mobile':
                root.style.setProperty('--current-header-height', '60px');
                break;
            case 'mobile-large':
                root.style.setProperty('--current-header-height', '64px');
                break;
            case 'tablet':
                root.style.setProperty('--current-header-height', '70px');
                break;
            case 'desktop':
                root.style.setProperty('--current-header-height', '80px');
                break;
            default:
                root.style.setProperty('--current-header-height', '60px');
        }
    }
    
    dispatchHeaderEvent(eventName) {
        const event = new CustomEvent(eventName, {
            detail: {
                header: this.header,
                isVisible: this.isHeaderVisible,
                scrollY: this.lastScrollY
            }
        });
        
        document.dispatchEvent(event);
    }
    
    // Public methods
    forceShow() {
        this.showHeader();
    }
    
    forceHide() {
        this.hideHeader();
    }
    
    destroy() {
        // Clean up event listeners
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        
        if ('ontouchstart' in window) {
            document.removeEventListener('touchstart', this.handleTouchStart);
            document.removeEventListener('touchmove', this.handleTouchMove);
        }
        
        // Clear timeouts
        if (this.scrollTimeout) {
            clearTimeout(this.scrollTimeout);
        }
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        // Remove classes
        if (this.header) {
            this.header.classList.remove('smart-header', 'header-hidden', 'header-visible', 'header-scrolled');
        }
        
        console.log('[SmartHeader] Destroyed');
    }
}

// Device detection utilities
const DeviceDetection = {
    isIPhone: () => /iPhone/.test(navigator.userAgent),
    isIPad: () => /iPad/.test(navigator.userAgent) || 
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
    isIOS: () => /iPad|iPhone|iPod/.test(navigator.userAgent),
    isMobile: () => window.innerWidth < 768,
    isTablet: () => window.innerWidth >= 768 && window.innerWidth < 1024,
    isDesktop: () => window.innerWidth >= 1024,
    hasTouch: () => 'ontouchstart' in window || navigator.maxTouchPoints > 0,
    hasHover: () => window.matchMedia('(hover: hover)').matches,
    prefersReducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    getScreenDensity: () => window.devicePixelRatio || 1,
    getViewportSize: () => ({
        width: window.innerWidth,
        height: window.innerHeight
    }),
    isLandscape: () => window.innerWidth > window.innerHeight,
    isPortrait: () => window.innerHeight > window.innerWidth
};

// Initialize smart header when DOM is ready
let smartHeaderInstance = null;

function initializeSmartHeader() {
    if (smartHeaderInstance) {
        smartHeaderInstance.destroy();
    }
    
    smartHeaderInstance = new SmartHeader();
    
    // Expose to global scope for debugging
    window.smartHeader = smartHeaderInstance;
    window.DeviceDetection = DeviceDetection;
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSmartHeader);
} else {
    initializeSmartHeader();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { SmartHeader, DeviceDetection };
}