/**
 * Mobile Menu Controller
 * Handles the mobile menu functionality including opening/closing, focus management,
 * and keyboard navigation.
 */

// Ensure we don't declare the class multiple times
if (typeof window.MobileMenuController === 'undefined') {
    class MobileMenuController {
        constructor() {
            // Performance optimization: Cache DOM elements
            this.elements = {
                menuToggle: document.querySelector('.mobile-menu-toggle'),
                menu: document.getElementById('mobile-menu'),
                overlay: document.querySelector('.mobile-menu-overlay'),
                closeButton: document.querySelector('.close-menu'),
                langButtons: document.querySelectorAll('.lang-btn')
            };
                cancelAnimationFrame(this.resizeTimeout);
            }
            this.resizeTimeout = requestAnimationFrame(() => {
                func.apply(this, arguments);
            });
        };
    }
    
    init() {
        const { menu, menuToggle, overlay, closeButton, langButtons } = this.elements;
        
        // Check if required elements exist
        if (!menu || !menuToggle) {
            console.error('Required mobile menu elements not found');
            return;
        }
        
        console.log('Initializing mobile menu with elements:', {
            menu: !!menu,
            menuToggle: !!menuToggle,
            overlay: !!overlay,
            closeButton: !!closeButton,
            langButtons: langButtons.length
        });
        
        if (!menu || !menuToggle || !overlay) {
            if (process.env.NODE_ENV === 'development') {
                console.warn('Mobile menu elements not found');
            }
            return;
        }
        
        // Set initial ARIA attributes and styles using requestAnimationFrame
        requestAnimationFrame(() => {
            menu.setAttribute('aria-hidden', 'true');
            menu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            overlay.setAttribute('aria-hidden', 'true');
            overlay.classList.remove('visible');
            
            // Use passive event listeners where possible for better scrolling performance
            const passiveOptions = { passive: true };
            
            // Event listeners with proper cleanup references
            this.eventListeners = [
                
                if (overlay) {
                    overlay.addEventListener('click', this.closeMenu);
                    console.log('Added click listener to overlay');
                }
                
                if (closeButton) {
                    closeButton.addEventListener('click', this.closeMenu);
                    console.log('Added click listener to close button');
                }
                
                // Handle language buttons
                if (langButtons && langButtons.length > 0) {
                    langButtons.forEach(button => {
                        if (button) {
                            button.addEventListener('click', this.handleLanguageButtonClick);
                        }
                    });
                    console.log(`Added click listeners to ${langButtons.length} language buttons`);
                }
                
                // Add keyboard navigation
                document.addEventListener('keydown', this.handleMenuKeydown);
                console.log('Added keyboard event listener');
                
                // Handle window resize
                window.addEventListener('resize', this.handleResize);
                console.log('Added resize event listener');
                
            } catch (error) {
                console.error('Error initializing mobile menu event listeners:', error);
            }
            
            // Find all focusable elements in the menu
            this.updateFocusableElements();
        });
    }
    
    /**
     * Toggle the mobile menu open/closed
     */
    toggleMenu(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        
        console.log('Toggle menu called, current state:', this.isOpen ? 'open' : 'closed');
        
        // Use requestAnimationFrame for smooth animations
        requestAnimationFrame(() => {
            if (this.isOpen) {
                this.closeMenu();
            } else {
                this.openMenu();
            }
        });
        
        return false;
    }
    
    /**
     * Open the mobile menu
     */
    openMenu() {
        const { menu, menuToggle, overlay } = this.elements;
        if (!menu || !menuToggle) {
            console.error('Cannot open menu: required elements not found');
            return;
        }
        
        console.log('Opening mobile menu');
        
        this.isOpen = true;
        document.body.classList.add('mobile-menu-open');
        
        // Force reflow/repaint
        menu.style.display = 'block';
        void menu.offsetHeight;
        
        menu.classList.add('open');
        menuToggle.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-hidden', 'false');
        
        if (overlay) {
            overlay.classList.add('open');
            overlay.setAttribute('aria-hidden', 'false');
        }
        
        // Set focus to first focusable element in menu
        this.setFocusToFirstElement();
        
        console.log('Mobile menu opened successfully');
        
        // Dispatch custom event
        this.dispatchEvent('menuOpened');
    }
    
    /**
     * Close the mobile menu
     */
    closeMenu() {
        if (!this.isOpen) return;
        
        this.menu.setAttribute('aria-hidden', 'true');
        this.menu.style.display = 'none';
        this.menuToggle.setAttribute('aria-expanded', 'false');
        this.overlay.setAttribute('aria-hidden', 'true');
        this.overlay.style.display = 'none';
        this.isOpen = false;
        
        // Remove active class from body
        document.body.classList.remove('mobile-menu-open');
        
        // Return focus to menu toggle button
        this.menuToggle.focus();
        
        // Dispatch custom event
        this.dispatchEvent('menuClosed');
    }
    
    /**
     * Handle keyboard navigation within the menu
     * @param {KeyboardEvent} e - The keyboard event
     */
    handleMenuKeydown(e) {
        if (!this.isOpen) return;
        
        const isTabPressed = e.key === 'Tab' || e.keyCode === 9;
        
        if (!isTabPressed) {
            // Handle Escape key to close menu
            if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
                e.preventDefault();
                this.closeMenu();
            }
            return;
        }
        
        // Handle tab key navigation with focus trap
        if (e.shiftKey) {
            // Shift + Tab: move focus to previous element or wrap to last
            if (document.activeElement === this.firstFocusableElement) {
                e.preventDefault();
                this.lastFocusableElement.focus();
            }
        } else {
            // Tab: move focus to next element or wrap to first
            if (document.activeElement === this.lastFocusableElement) {
                e.preventDefault();
                this.firstFocusableElement.focus();
            }
        }
    }
    
    /**
     * Handle clicks outside the menu to close it
     * @param {MouseEvent} e - The click event
     */
    handleOutsideClick(e) {
        if (!this.isOpen) return;
        
        const isOutsideMenu = !this.menu.contains(e.target) && 
                            !this.menuToggle.contains(e.target);
        
        if (isOutsideMenu) {
            this.closeMenu();
        }
    }
    
    /**
     * Handle language button clicks
     * @param {MouseEvent} e - The click event
     */
    handleLanguageButtonClick(e) {
        const button = e.currentTarget;
        const lang = button.getAttribute('data-lang');
        
        if (!lang) return;
        
        // Update active state
        this.langButtons.forEach(btn => {
            const isActive = btn === button;
            btn.setAttribute('aria-pressed', isActive);
            btn.classList.toggle('active', isActive);
        });
        
        // Dispatch language change event
        this.dispatchEvent('languageChanged', { language: lang });
    }
    
    /**
     * Dispatch a custom event
     * @param {string} eventName - The name of the event
     * @param {Object} detail - Optional event details
     */
    dispatchEvent(eventName, detail = {}) {
        const event = new CustomEvent(`header:${eventName}`, {
            bubbles: true,
            detail: {
                menu: this.menu,
                ...detail
            }
        });
        
        document.dispatchEvent(event);
    }
    
    /**
     * Check if the menu is currently open
     * @returns {boolean} - True if the menu is open
     */
    isMenuOpen() {
        return this.isOpen;
    }
}

// Initialize the mobile menu when the DOM is ready
function initMobileMenu() {
    if (!window.mobileMenuController) {
        try {
            window.mobileMenuController = new MobileMenuController();
            console.log('Mobile menu initialized successfully');
        } catch (error) {
            console.error('Failed to initialize mobile menu:', error);
        }
    }
}

// Use DOMContentLoaded or run immediately if already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
    initMobileMenu();
}

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MobileMenuController };
}

// Register the class in the global scope
window.MobileMenuController = MobileMenuController;
} // End of if (typeof window.MobileMenuController === 'undefined')

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MobileMenuController;
}
