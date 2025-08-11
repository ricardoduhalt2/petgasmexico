/**
 * Full-Screen Mobile Navigation Menu
 * PETGAS - Mobile Responsive Optimization
 * Task 2.2: Create full-screen mobile navigation menu with iOS-style animations
 */

class MobileMenu {
    constructor() {
        this.menuToggle = null;
        this.mobileMenu = null;
        this.mobileOverlay = null;
        this.mobileNavLinks = [];
        this.isOpen = false;
        this.isAnimating = false;
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.swipeThreshold = 100;
        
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
        // Find menu elements
        this.menuToggle = document.querySelector('.mobile-menu-toggle');
        this.mobileMenu = document.querySelector('.mobile-menu') || document.getElementById('mobile-menu');
        this.mobileOverlay = document.querySelector('.mobile-menu-overlay');
        this.mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        
        if (!this.menuToggle || !this.mobileMenu) {
            console.warn('[MobileMenu] Required elements not found');
            return;
        }
        
        // Create overlay if it doesn't exist
        if (!this.mobileOverlay) {
            this.createOverlay();
        }
        
        // Add mobile menu class
        this.mobileMenu.classList.add('mobile-menu-enhanced');
        
        // Bind event listeners
        this.bindEvents();
        
        // Set initial state
        this.updateMenuState();
        
        console.log('[MobileMenu] Initialized successfully');
    }
    
    createOverlay() {
        this.mobileOverlay = document.createElement('div');
        this.mobileOverlay.className = 'mobile-menu-overlay';
        this.mobileOverlay.setAttribute('aria-hidden', 'true');
        
        // Insert overlay before the mobile menu
        this.mobileMenu.parentNode.insertBefore(this.mobileOverlay, this.mobileMenu);
    }
    
    bindEvents() {
        // Menu toggle button
        this.menuToggle.addEventListener('click', this.handleToggleClick.bind(this));
        this.menuToggle.addEventListener('keydown', this.handleToggleKeydown.bind(this));
        
        // Overlay click to close
        this.mobileOverlay.addEventListener('click', this.closeMenu.bind(this));
        
        // Navigation links
        this.mobileNavLinks.forEach(link => {
            link.addEventListener('click', this.handleNavLinkClick.bind(this));
        });
        
        // Close button if exists
        const closeButton = this.mobileMenu.querySelector('.close-menu');
        if (closeButton) {
            closeButton.addEventListener('click', this.closeMenu.bind(this));
        }
        
        // Touch events for swipe gestures
        if ('ontouchstart' in window) {
            this.mobileMenu.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
            this.mobileMenu.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
            this.mobileMenu.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
        }
        
        // Keyboard events
        document.addEventListener('keydown', this.handleKeydown.bind(this));
        
        // Resize events
        window.addEventListener('resize', this.handleResize.bind(this));
    }
    
    handleToggleClick(event) {
        event.preventDefault();
        event.stopPropagation();
        
        if (this.isAnimating) return;
        
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    handleToggleKeydown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.handleToggleClick(event);
        }
    }
    
    handleNavLinkClick(event) {
        const link = event.currentTarget;
        const href = link.getAttribute('href');
        
        // Add touch feedback
        this.addTouchFeedback(link);
        
        // Close menu after a short delay for smooth animation
        setTimeout(() => {
            this.closeMenu();
            
            // Handle smooth scrolling to sections
            if (href && href.startsWith('#')) {
                setTimeout(() => {
                    this.smoothScrollToSection(href);
                }, 300);
            }
        }, 150);
    }
    
    handleTouchStart(event) {
        this.touchStartX = event.touches[0].clientX;
        this.touchStartY = event.touches[0].clientY;
    }
    
    handleTouchMove(event) {
        if (!this.isOpen) return;
        
        const touchX = event.touches[0].clientX;
        const touchY = event.touches[0].clientY;
        const deltaX = touchX - this.touchStartX;
        const deltaY = touchY - this.touchStartY;
        
        // Prevent scrolling when swiping horizontally
        if (Math.abs(deltaX) > Math.abs(deltaY)) {
            event.preventDefault();
        }
        
        // Show visual feedback for swipe to close
        if (deltaX > 50) {
            const progress = Math.min(deltaX / this.swipeThreshold, 1);
            this.mobileMenu.style.transform = `translateX(${progress * 20}px)`;
            this.mobileMenu.style.opacity = 1 - (progress * 0.3);
        }
    }
    
    handleTouchEnd(event) {
        if (!this.isOpen) return;
        
        const touchX = event.changedTouches[0].clientX;
        const deltaX = touchX - this.touchStartX;
        
        // Reset transform
        this.mobileMenu.style.transform = '';
        this.mobileMenu.style.opacity = '';
        
        // Close menu if swiped far enough
        if (deltaX > this.swipeThreshold) {
            this.closeMenu();
        }
    }
    
    handleKeydown(event) {
        if (!this.isOpen) return;
        
        if (event.key === 'Escape') {
            event.preventDefault();
            this.closeMenu();
        }
        
        // Trap focus within menu
        if (event.key === 'Tab') {
            this.trapFocus(event);
        }
    }
    
    handleResize() {
        // Close menu on resize to desktop
        if (window.innerWidth >= 1024 && this.isOpen) {
            this.closeMenu();
        }
    }
    
    openMenu() {
        if (this.isOpen || this.isAnimating) return;
        
        this.isAnimating = true;
        this.isOpen = true;
        
        // Update ARIA attributes
        this.menuToggle.setAttribute('aria-expanded', 'true');
        this.mobileMenu.setAttribute('aria-hidden', 'false');
        this.mobileOverlay.setAttribute('aria-hidden', 'false');
        
        // Add classes for animation
        document.body.classList.add('mobile-menu-open');
        this.mobileMenu.classList.add('menu-opening');
        this.mobileOverlay.classList.add('overlay-active');
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
        
        // Animate menu items
        this.animateMenuItems('in');
        
        // Focus first menu item
        setTimeout(() => {
            const firstLink = this.mobileMenu.querySelector('.mobile-nav-link');
            if (firstLink) {
                firstLink.focus();
            }
            
            this.mobileMenu.classList.remove('menu-opening');
            this.mobileMenu.classList.add('menu-open');
            this.isAnimating = false;
        }, 400);
        
        // Dispatch custom event
        this.dispatchMenuEvent('menuOpened');
        
        console.log('[MobileMenu] Menu opened');
    }
    
    closeMenu() {
        if (!this.isOpen || this.isAnimating) return;
        
        this.isAnimating = true;
        this.isOpen = false;
        
        // Update ARIA attributes
        this.menuToggle.setAttribute('aria-expanded', 'false');
        this.mobileMenu.setAttribute('aria-hidden', 'true');
        this.mobileOverlay.setAttribute('aria-hidden', 'true');
        
        // Add closing class
        this.mobileMenu.classList.add('menu-closing');
        this.mobileMenu.classList.remove('menu-open');
        
        // Animate menu items out
        this.animateMenuItems('out');
        
        // Complete closing animation
        setTimeout(() => {
            document.body.classList.remove('mobile-menu-open');
            this.mobileOverlay.classList.remove('overlay-active');
            this.mobileMenu.classList.remove('menu-closing');
            
            // Restore body scroll
            document.body.style.overflow = '';
            
            // Return focus to toggle button
            this.menuToggle.focus();
            
            this.isAnimating = false;
        }, 400);
        
        // Dispatch custom event
        this.dispatchMenuEvent('menuClosed');
        
        console.log('[MobileMenu] Menu closed');
    }
    
    animateMenuItems(direction) {
        this.mobileNavLinks.forEach((link, index) => {
            const delay = index * 50;
            
            if (direction === 'in') {
                setTimeout(() => {
                    link.classList.add('nav-link-animate-in');
                }, delay);
            } else {
                setTimeout(() => {
                    link.classList.remove('nav-link-animate-in');
                    link.classList.add('nav-link-animate-out');
                }, delay);
                
                // Remove animation classes after animation
                setTimeout(() => {
                    link.classList.remove('nav-link-animate-out');
                }, delay + 300);
            }
        });
    }
    
    addTouchFeedback(element) {
        element.classList.add('touch-feedback');
        
        setTimeout(() => {
            element.classList.remove('touch-feedback');
        }, 200);
    }
    
    smoothScrollToSection(href) {
        const target = document.querySelector(href);
        if (!target) return;
        
        const headerHeight = document.querySelector('.smart-header')?.offsetHeight || 60;
        const targetPosition = target.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    trapFocus(event) {
        const focusableElements = this.mobileMenu.querySelectorAll(
            'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (event.shiftKey) {
            if (document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            if (document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    }
    
    updateMenuState() {
        // Update menu state based on current conditions
        const isDesktop = window.innerWidth >= 1024;
        
        if (isDesktop && this.isOpen) {
            this.closeMenu();
        }
    }
    
    dispatchMenuEvent(eventName) {
        const event = new CustomEvent(eventName, {
            detail: {
                menu: this.mobileMenu,
                isOpen: this.isOpen,
                toggle: this.menuToggle
            }
        });
        
        document.dispatchEvent(event);
    }
    
    // Public methods
    toggle() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    open() {
        this.openMenu();
    }
    
    close() {
        this.closeMenu();
    }
    
    destroy() {
        // Remove event listeners
        this.menuToggle?.removeEventListener('click', this.handleToggleClick);
        this.menuToggle?.removeEventListener('keydown', this.handleToggleKeydown);
        this.mobileOverlay?.removeEventListener('click', this.closeMenu);
        
        this.mobileNavLinks.forEach(link => {
            link.removeEventListener('click', this.handleNavLinkClick);
        });
        
        document.removeEventListener('keydown', this.handleKeydown);
        window.removeEventListener('resize', this.handleResize);
        
        if ('ontouchstart' in window) {
            this.mobileMenu?.removeEventListener('touchstart', this.handleTouchStart);
            this.mobileMenu?.removeEventListener('touchmove', this.handleTouchMove);
            this.mobileMenu?.removeEventListener('touchend', this.handleTouchEnd);
        }
        
        // Clean up classes and styles
        document.body.classList.remove('mobile-menu-open');
        document.body.style.overflow = '';
        
        if (this.mobileMenu) {
            this.mobileMenu.classList.remove('mobile-menu-enhanced', 'menu-open', 'menu-opening', 'menu-closing');
        }
        
        if (this.mobileOverlay) {
            this.mobileOverlay.classList.remove('overlay-active');
        }
        
        console.log('[MobileMenu] Destroyed');
    }
}

// Initialize mobile menu when DOM is ready
let mobileMenuInstance = null;

function initializeMobileMenu() {
    if (mobileMenuInstance) {
        mobileMenuInstance.destroy();
    }
    
    mobileMenuInstance = new MobileMenu();
    
    // Expose to global scope for debugging
    window.mobileMenu = mobileMenuInstance;
}

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMobileMenu);
} else {
    initializeMobileMenu();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MobileMenu };
}