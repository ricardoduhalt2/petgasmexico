/**
 * Header Main Controller
 * Coordinates all header components and provides unified initialization
 */
class HeaderController {
    constructor() {
        this.components = {
            mobileMenu: null,
            languageSelector: null,
            marquee: null
        };
        
        this.isInitialized = false;
        this.init();
    }
    
    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }
    
    initializeComponents() {
        try {
            // Initialize components in order
            this.initializeMarquee();
            this.initializeLanguageSelector();
            this.initializeMobileMenu();
            
            this.bindGlobalEvents();
            this.isInitialized = true;
            
            console.log('Header components initialized successfully');
            this.dispatchEvent('headerInitialized');
            
        } catch (error) {
            console.error('Error initializing header components:', error);
            this.dispatchEvent('headerInitializationError', { error: error.message });
        }
    }
    
    initializeMarquee() {
        if (typeof MarqueeController !== 'undefined') {
            this.components.marquee = new MarqueeController();
        } else {
            console.warn('MarqueeController not available');
        }
    }
    
    initializeLanguageSelector() {
        if (typeof LanguageSelectorController !== 'undefined') {
            this.components.languageSelector = new LanguageSelectorController();
        } else {
            console.warn('LanguageSelectorController not available');
        }
    }
    
    initializeMobileMenu() {
        console.log('Initializing mobile menu in HeaderController...');
        
        // Check if MobileMenuController is defined (might be loaded as a module)
        const MenuController = typeof MobileMenuController !== 'undefined' ? MobileMenuController : 
                             (typeof window !== 'undefined' && window.MobileMenuController);
        
        if (!MenuController) {
            console.warn('MobileMenuController not available yet, will retry...');
            
            // Set up a one-time listener for when the MobileMenuController becomes available
            const controllerCheck = setInterval(() => {
                const AvailableController = typeof MobileMenuController !== 'undefined' ? MobileMenuController : 
                                         (typeof window !== 'undefined' && window.MobileMenuController);
                
                if (AvailableController) {
                    clearInterval(controllerCheck);
                    this.initializeMobileMenu(); // Retry initialization
                }
            }, 100);
            
            // Stop checking after 5 seconds
            setTimeout(() => {
                clearInterval(controllerCheck);
                if (!this.components.mobileMenu) {
                    console.warn('MobileMenuController not available after timeout');
                }
            }, 5000);
            return;
        }
        
        try {
            // Only create a new instance if one doesn't exist
            if (!this.components.mobileMenu) {
                this.components.mobileMenu = new MenuController();
                
                // Listen for mobile menu events
                document.addEventListener('header:mobileMenuOpened', () => this.handleMobileMenuStateChange(true));
                document.addEventListener('header:mobileMenuClosed', () => this.handleMobileMenuStateChange(false));
                
                // Listen for language changes from the mobile menu
                document.addEventListener('header:languageChanged', (e) => {
                    const lang = e.detail?.language;
                    if (lang && this.components.languageSelector) {
                        this.components.languageSelector.setLanguage(lang);
                    }
                });
                
                console.log('Mobile menu initialized successfully in HeaderController');
                
                // Dispatch event that mobile menu is ready
                document.dispatchEvent(new CustomEvent('header:mobileMenuReady', {
                    detail: { controller: this.components.mobileMenu }
                }));
            } else {
                console.log('Mobile menu already initialized in HeaderController');
            }
        } catch (error) {
            console.error('Error initializing mobile menu in HeaderController:', error);
        }
    }
    
    bindGlobalEvents() {
        // Handle window resize for responsive behavior
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
        
        // Handle orientation change
        window.addEventListener('orientationchange', () => {
            setTimeout(() => {
                this.handleOrientationChange();
            }, 100);
        });
        
        // Handle language changes
        document.addEventListener('languageChanged', (event) => {
            this.handleLanguageChange(event.detail);
        });
        
        // Setup keyboard navigation
        this.setupKeyboardNavigation();
    }
    
    setupKeyboardNavigation() {
        // Desktop navigation keyboard support
        const desktopNav = document.querySelector('.desktop-nav');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (desktopNav && navLinks.length > 0) {
            navLinks.forEach((link, index) => {
                link.addEventListener('keydown', (e) => {
                    this.handleDesktopNavKeyboard(e, link, navLinks, index);
                });
            });
        }
        
        // Logo keyboard support
        const navLogo = document.querySelector('.nav-logo');
        if (navLogo) {
            navLogo.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navLogo.click();
                }
            });
        }
        
        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleGlobalKeyboard(e);
        });
    }
    
    handleDesktopNavKeyboard(e, currentLink, navLinks, currentIndex) {
        const navLinksArray = Array.from(navLinks);
        
        // Handle Enter key
        if (e.key === 'Enter') {
            e.preventDefault();
            currentLink.click();
            this.updateActiveNavLink(currentLink);
            return;
        }
        
        // Handle Arrow key navigation
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            
            let nextIndex;
            if (e.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % navLinksArray.length;
            } else {
                nextIndex = currentIndex === 0 ? navLinksArray.length - 1 : currentIndex - 1;
            }
            
            navLinksArray[nextIndex].focus();
        }
        
        // Handle Home/End keys
        if (e.key === 'Home') {
            e.preventDefault();
            navLinksArray[0].focus();
        }
        
        if (e.key === 'End') {
            e.preventDefault();
            navLinksArray[navLinksArray.length - 1].focus();
        }
    }
    
    handleGlobalKeyboard(e) {
        // Handle Escape key to close mobile menu
        if (e.key === 'Escape' && this.components.mobileMenu) {
            if (this.components.mobileMenu.isMenuOpen()) {
                this.components.mobileMenu.closeMenu();
            }
        }
        
        // Handle Alt+M to toggle mobile menu (accessibility shortcut)
        if (e.altKey && e.key === 'm') {
            e.preventDefault();
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            if (mobileToggle && window.innerWidth <= 1024) {
                mobileToggle.focus();
                if (this.components.mobileMenu) {
                    this.components.mobileMenu.toggleMenu();
                }
            }
        }
        
        // Handle Alt+L to focus language selector (accessibility shortcut)
        if (e.altKey && e.key === 'l') {
            e.preventDefault();
            const langBtn = document.querySelector('.lang-btn');
            if (langBtn) {
                langBtn.focus();
            }
        }
    }
    
    updateActiveNavLink(activeLink) {
        // Remove active class from all nav links
        const allNavLinks = document.querySelectorAll('.nav-link');
        allNavLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to clicked link
        activeLink.classList.add('active');
        
        // Update mobile nav links if they exist
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        const href = activeLink.getAttribute('href');
        
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === href) {
                link.classList.add('active');
            }
        });
    }
    
    handleResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // Determine current breakpoint
        const breakpoint = this.getCurrentBreakpoint(width);
        const previousBreakpoint = this.currentBreakpoint || 'mobile';
        this.currentBreakpoint = breakpoint;
        
        // Handle breakpoint transitions
        if (previousBreakpoint !== breakpoint) {
            this.handleBreakpointChange(previousBreakpoint, breakpoint);
        }
        
        // Close mobile menu if window becomes desktop size
        if (width >= 1024 && this.components.mobileMenu) {
            this.components.mobileMenu.forceClose();
            // Remove body scroll lock
            document.body.classList.remove('mobile-menu-open');
        }
        
        // Update CSS custom properties for dynamic adjustments
        this.updateResponsiveProperties(width);
        
        this.dispatchEvent('headerResize', { 
            width, 
            height, 
            breakpoint,
            previousBreakpoint 
        });
    }
    
    getCurrentBreakpoint(width) {
        if (width < 480) return 'small-mobile';
        if (width < 768) return 'mobile';
        if (width < 1024) return 'tablet';
        if (width < 1440) return 'desktop';
        return 'large-desktop';
    }
    
    handleBreakpointChange(from, to) {
        console.log(`Breakpoint changed from ${from} to ${to}`);
        
        // Handle specific breakpoint transitions
        if ((from === 'tablet' || from === 'mobile' || from === 'small-mobile') && 
            (to === 'desktop' || to === 'large-desktop')) {
            // Mobile to Desktop transition
            this.handleMobileToDesktopTransition();
        } else if ((from === 'desktop' || from === 'large-desktop') && 
                   (to === 'tablet' || to === 'mobile' || to === 'small-mobile')) {
            // Desktop to Mobile transition
            this.handleDesktopToMobileTransition();
        }
        
        this.dispatchEvent('breakpointChanged', { from, to });
    }
    
    handleMobileToDesktopTransition() {
        // Ensure mobile menu is closed
        if (this.components.mobileMenu) {
            this.components.mobileMenu.forceClose();
        }
        
        // Remove any mobile-specific body classes
        document.body.classList.remove('mobile-menu-open');
        
        // Trigger smooth transition
        this.addTransitionClass();
    }
    
    handleDesktopToMobileTransition() {
        // Ensure mobile menu is properly initialized
        if (this.components.mobileMenu) {
            this.components.mobileMenu.reset();
        }
        
        // Trigger smooth transition
        this.addTransitionClass();
    }
    
    addTransitionClass() {
        const header = document.querySelector('.site-header');
        if (header) {
            header.classList.add('transitioning');
            setTimeout(() => {
                header.classList.remove('transitioning');
            }, 300);
        }
    }
    
    updateResponsiveProperties(width) {
        const root = document.documentElement;
        
        // Dynamic padding based on screen size
        if (width < 480) {
            root.style.setProperty('--header-padding', '0.75rem');
            root.style.setProperty('--header-gap', '15px');
        } else if (width < 768) {
            root.style.setProperty('--header-padding', '1rem');
            root.style.setProperty('--header-gap', '20px');
        } else if (width < 1024) {
            root.style.setProperty('--header-padding', '1.5rem');
            root.style.setProperty('--header-gap', '20px');
        } else if (width < 1440) {
            root.style.setProperty('--header-padding', '1rem');
            root.style.setProperty('--header-gap', '25px');
        } else {
            root.style.setProperty('--header-padding', '2rem');
            root.style.setProperty('--header-gap', '30px');
        }
    }
    
    handleOrientationChange() {
        // Handle orientation changes if needed
        console.log('Orientation changed, checking header layout...');
        this.dispatchEvent('orientationChanged');
    }
    
    /**
     * Handle mobile menu state changes
     * @param {boolean} isOpen - Whether the mobile menu is open
     */
    handleMobileMenuStateChange(isOpen) {
        // Update body class to prevent scrolling when menu is open
        document.body.classList.toggle('mobile-menu-open', isOpen);
        
        // Update ARIA attributes on the document element
        document.documentElement.setAttribute('aria-modal', isOpen);
        
        // Dispatch an event for other components to react to menu state changes
        this.dispatchEvent('mobileMenuStateChanged', { isOpen });
        
        console.log(`Mobile menu ${isOpen ? 'opened' : 'closed'}`);
    }

    handleLanguageChange(detail) {
        console.log('Header handling language change:', detail);
        // Additional language change handling can be added here
    }
    
    dispatchEvent(eventName, detail = {}) {
        const event = new CustomEvent(eventName, {
            detail: {
                ...detail,
                timestamp: Date.now(),
                components: Object.keys(this.components).reduce((acc, key) => {
                    acc[key] = this.components[key] !== null;
                    return acc;
                }, {})
            },
            bubbles: true
        });
        
        document.dispatchEvent(event);
    }
    
    // Public API methods
    
    /**
     * Get component instance
     */
    getComponent(name) {
        return this.components[name] || null;
    }
    
    /**
     * Check if header is initialized
     */
    isReady() {
        return this.isInitialized;
    }
    
    /**
     * Get current language
     */
    getCurrentLanguage() {
        return this.components.languageSelector ? 
               this.components.languageSelector.getCurrentLanguage() : 'es';
    }
    
    /**
     * Set language programmatically
     */
    setLanguage(language) {
        if (this.components.languageSelector) {
            this.components.languageSelector.setLanguage(language);
        }
    }
    
    /**
     * Close mobile menu programmatically
     */
    closeMobileMenu() {
        if (this.components.mobileMenu) {
            this.components.mobileMenu.forceClose();
        }
    }
    
    /**
     * Control marquee animation
     */
    controlMarquee(action) {
        if (this.components.marquee) {
            switch (action) {
                case 'start':
                    this.components.marquee.start();
                    break;
                case 'stop':
                    this.components.marquee.stop();
                    break;
                case 'toggle':
                    this.components.marquee.toggle();
                    break;
            }
        }
    }
    
    /**
     * Get header state
     */
    getState() {
        return {
            isInitialized: this.isInitialized,
            currentLanguage: this.getCurrentLanguage(),
            mobileMenuOpen: this.components.mobileMenu ? 
                           this.components.mobileMenu.isMenuOpen() : false,
            marqueeState: this.components.marquee ? 
                         this.components.marquee.getState() : null
        };
    }
}

// Initialize header controller
window.headerController = new HeaderController();

// Global header API for external access
window.PETGAS = window.PETGAS || {};
window.PETGAS.header = {
    getController: () => window.headerController,
    getCurrentLanguage: () => window.headerController.getCurrentLanguage(),
    setLanguage: (lang) => window.headerController.setLanguage(lang),
    closeMobileMenu: () => window.headerController.closeMobileMenu(),
    controlMarquee: (action) => window.headerController.controlMarquee(action),
    getState: () => window.headerController.getState()
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HeaderController;
}