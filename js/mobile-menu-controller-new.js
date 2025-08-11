/**
 * Mobile Menu Controller - Simple Version
 * Handles basic mobile menu open/close functionality
 */

// Prevent redefinition of MobileMenuController
if (typeof window.MobileMenuController === 'undefined') {
    window.MobileMenuController = class MobileMenuController {
    constructor() {
        // Cache DOM elements
        this.menuToggle = document.querySelector('.mobile-menu-toggle');
        this.menu = document.querySelector('.mobile-menu');
        this.closeButton = this.menu ? this.menu.querySelector('.close-menu') : null;
        
        // Bind methods
        this.toggleMenu = this.toggleMenu.bind(this);
        this.openMenu = this.openMenu.bind(this);
        this.closeMenu = this.closeMenu.bind(this);
        
        // State
        this.isOpen = false;
        
        // Initialize if elements exist
        if (this.menuToggle && this.menu) {
            this.init();
        } else {
            console.error('Mobile menu elements not found');
        }
    }
    
    /**
     * Initialize the mobile menu
     */
    init() {
        // Add event listeners
        this.menuToggle.addEventListener('click', this.toggleMenu);
        
        if (this.closeButton) {
            this.closeButton.addEventListener('click', this.closeMenu);
        }
        
        // Hide menu by default
        this.menu.style.display = 'none';
        this.menu.style.transform = 'translateX(100%)';
        this.menu.setAttribute('aria-hidden', 'true');
        this.menuToggle.setAttribute('aria-expanded', 'false');
        
        // Close menu method
        this.closeMenu = () => {
            this.menu.style.display = 'none';
            this.menu.style.transform = 'translateX(100%)';
            this.menu.setAttribute('aria-hidden', 'true');
            this.menuToggle.setAttribute('aria-expanded', 'false');
            this.isOpen = false;
            
            // Dispatch custom event
            document.dispatchEvent(new CustomEvent('header:mobileMenuClosed'));
        };
    }

    /**
     * Reset the menu to its initial state
     */
    reset() {
        this.closeMenu();
        // Re-initialize the menu
        this.init();
        this.updateFocusableElements();
    }
        
    /**
     * Update focusable elements in the menu
     */
    updateFocusableElements() {
        if (!this.menu) return;
        
        // Get all focusable elements in the menu
        const focusableSelectors = [
            'a[href]',
            'button:not([disabled])',
            'input:not([disabled])',
            'select:not([disabled])',
            'textarea:not([disabled])',
            '[tabindex]:not([tabindex="-1"])'
        ];
        
        this.focusableElements = Array.from(this.menu.querySelectorAll(focusableSelectors.join(', ')));
        
        if (this.focusableElements.length > 0) {
            this.firstFocusableElement = this.focusableElements[0];
            this.lastFocusableElement = this.focusableElements[this.focusableElements.length - 1];
            console.log(`Found ${this.focusableElements.length} focusable elements in menu`);
        } else {
            console.warn('No focusable elements found in mobile menu');
        }
    }
        
    /**
     * Set focus to the first focusable element in the menu
     */
    setFocusToFirstElement() {
        if (this.firstFocusableElement) {
            this.firstFocusableElement.focus();
        } else {
            this.updateFocusableElements();
            if (this.firstFocusableElement) {
                this.firstFocusableElement.focus();
            }
        }
    }
    
    /**
     * Toggle the mobile menu
     */
    toggleMenu() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    /**
     * Open the mobile menu
     */
    openMenu() {
        this.menu.style.display = 'block';
        this.menu.style.transform = 'translateX(0)';
        this.menu.setAttribute('aria-hidden', 'false');
        this.menuToggle.setAttribute('aria-expanded', 'true');
        this.isOpen = true;
        
        // Set focus to first focusable element
        this.setFocusToFirstElement();
        
        // Dispatch custom event
        document.dispatchEvent(new CustomEvent('header:mobileMenuOpened'));
    }
    
    /**
     * Handle keyboard navigation in the menu
     */
    handleMenuKeydown(event) {
        if (!this.isOpen) return;
        
        const { key, shiftKey } = event;
        
        // Close menu on Escape key
        if (key === 'Escape') {
            this.closeMenu();
            return;
        }
        
        // Handle tab key for keyboard navigation
        if (key === 'Tab') {
            if (this.focusableElements.length === 0) {
                event.preventDefault();
                return;
            }
            
            const { activeElement } = document;
            
            // If shift+tab on first element, move to last element
            if (shiftKey && activeElement === this.firstFocusableElement) {
                event.preventDefault();
                this.lastFocusableElement.focus();
            }
            // If tab on last element, move to first element
            else if (!shiftKey && activeElement === this.lastFocusableElement) {
                event.preventDefault();
                this.firstFocusableElement.focus();
            }
        }
    }
    
    /**
     * Handle language button clicks
     */
    handleLanguageButtonClick(event) {
        // This will be handled by the translations system
        // Just close the menu to improve UX
        this.closeMenu();
    }
    
    /**
     * Handle window resize
     */
    handleResize() {
        // Close menu on desktop breakpoint
        if (window.innerWidth >= 1024 && this.isOpen) {
            this.closeMenu();
        }
    }
    
    /**
     * Clean up event listeners
     */
    destroy() {
        this.menuToggle.removeEventListener('click', this.toggleMenu);
        
        if (this.closeButton) {
            this.closeButton.removeEventListener('click', this.closeMenu);
        }
    }
} // End of class
} // End of if (typeof window.MobileMenuController === 'undefined')

// Initialize the mobile menu when the DOM is ready
function initMobileMenu() {
    // Check if already initialized
    if (window.mobileMenuInitialized) {
        console.log('Mobile menu initialization already attempted');
        return;
    }
    
    // Mark initialization as started
    window.mobileMenuInitialized = true;
    
    // Check if header is already in the DOM
    const header = document.querySelector('header.site-header');
    if (!header) {
        console.log('Header not found, waiting for header:loaded event');
        // Reset flag to try again when header loads
        window.mobileMenuInitialized = false;
        return;
    }
    
    try {
        // Check if already initialized
        if (window.mobileMenuController) {
            console.log('Mobile menu already initialized');
            return;
        }
        
        // Initialize the controller
        console.log('Initializing mobile menu controller...');
        window.mobileMenuController = new MobileMenuController();
        
        // Dispatch custom event
        const event = new CustomEvent('mobileMenu:initialized', {
            detail: { controller: window.mobileMenuController }
        });
        document.dispatchEvent(event);
        
        console.log('Mobile menu initialized successfully', window.mobileMenuController);
    } catch (error) {
        console.error('Error initializing mobile menu:', error);
        const errorEvent = new CustomEvent('mobileMenu:error', {
            detail: { error: error.message }
        });
        document.dispatchEvent(errorEvent);
    }
}

// Self-executing function to handle initialization
(function() {
    // Check if MobileMenuController class is defined
    if (typeof MobileMenuController === 'undefined') {
        console.error('MobileMenuController class is not defined');
        return;
    }
    
    // Function to safely initialize menu
    const safeInit = () => {
        // Wait a small amount of time to ensure DOM is ready
        setTimeout(() => {
            initMobileMenu();
            
            // If still not initialized, set up a mutation observer
            if (!window.mobileMenuController) {
                const observer = new MutationObserver((mutations, obs) => {
                    const menu = document.querySelector('.mobile-menu');
                    const toggle = document.querySelector('.mobile-menu-toggle');
                    
                    if (menu && toggle) {
                        console.log('Menu elements found via mutation observer, initializing...');
                        initMobileMenu();
                        obs.disconnect(); // Stop observing once elements are found
                    }
                });
                
                // Start observing the document with the configured parameters
                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });
                
                // Set a timeout to stop observing after 5 seconds
                setTimeout(() => {
                    observer.disconnect();
                    if (!window.mobileMenuController) {
                        console.warn('Mobile menu elements not found after timeout');
                    }
                }, 5000);
            }
        }, 100);
    };
    
    // Initialize immediately if DOM is already loaded
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        safeInit();
    } else {
        // Wait for DOM to be ready
        document.addEventListener('DOMContentLoaded', safeInit);
    }
    
    // Also listen for header loaded event in case it's loaded dynamically
    document.addEventListener('header:loaded', safeInit);
})();
    
// Expose to window for debugging
window.MobileMenuController = MobileMenuController;

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MobileMenuController;
}
