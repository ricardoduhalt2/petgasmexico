/**
 * Mobile Menu Controller
 * Handles the mobile menu functionality with accessibility features
 */
class MobileMenuController {
    constructor() {
        // Cache DOM elements
        this.menuToggle = document.querySelector('.mobile-menu-toggle');
        this.menu = document.getElementById('mobile-menu');
        this.overlay = document.querySelector('.mobile-menu-overlay');
        this.closeButton = this.menu ? this.menu.querySelector('.close-menu') : null;
        
        // State
        this.isOpen = false;
        
        // Bind methods
        this.toggleMenu = this.toggleMenu.bind(this);
        this.openMenu = this.openMenu.bind(this);
        this.closeMenu = this.closeMenu.bind(this);
        this.handleKeydown = this.handleKeydown.bind(this);
        this.handleClickOutside = this.handleClickOutside.bind(this);
        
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
        
        if (this.overlay) {
            this.overlay.addEventListener('click', this.closeMenu);
        }
        
        // Close menu when clicking on nav links (for single page navigation)
        const navLinks = this.menu.querySelectorAll('.mobile-nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', this.closeMenu);
        });
        
        // Add keyboard event listener
        document.addEventListener('keydown', this.handleKeydown);
        
        // Add click outside listener
        document.addEventListener('click', this.handleClickOutside);
    }
    
    /**
     * Toggle the mobile menu
     */
    toggleMenu(event) {
        event.preventDefault();
        event.stopPropagation();
        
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
        this.isOpen = true;
        this.menu.setAttribute('aria-hidden', 'false');
        this.menuToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('mobile-menu-open');
        
        if (this.overlay) {
            this.overlay.classList.add('visible');
        }
        
        // Set focus to the first focusable element in the menu
        const firstFocusable = this.menu.querySelector('a, button');
        if (firstFocusable) {
            firstFocusable.focus();
        }
    }
    
    /**
     * Close the mobile menu
     */
    closeMenu() {
        if (!this.isOpen) return;
        
        this.isOpen = false;
        this.menu.setAttribute('aria-hidden', 'true');
        this.menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('mobile-menu-open');
        
        if (this.overlay) {
            this.overlay.classList.remove('visible');
        }
        
        // Return focus to the menu toggle button
        this.menuToggle.focus();
    }
    
    /**
     * Handle keyboard events
     */
    handleKeydown(event) {
        // Close menu on Escape key
        if (event.key === 'Escape' && this.isOpen) {
            this.closeMenu();
        }
        
        // Trap focus within the menu when open
        if (this.isOpen && event.key === 'Tab') {
            const focusableElements = this.menu.querySelectorAll('a, button, [tabindex]');
            const firstFocusable = focusableElements[0];
            const lastFocusable = focusableElements[focusableElements.length - 1];
            
            if (event.shiftKey && document.activeElement === firstFocusable) {
                event.preventDefault();
                lastFocusable.focus();
            } else if (!event.shiftKey && document.activeElement === lastFocusable) {
                event.preventDefault();
                firstFocusable.focus();
            }
        }
    }
    
    /**
     * Handle clicks outside the menu
     */
    handleClickOutside(event) {
        if (this.isOpen && 
            !this.menu.contains(event.target) && 
            !this.menuToggle.contains(event.target)) {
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
        
        if (this.overlay) {
            this.overlay.removeEventListener('click', this.closeMenu);
        }
        
        document.removeEventListener('keydown', this.handleKeydown);
        document.removeEventListener('click', this.handleClickOutside);
    }
}

// Initialize the mobile menu when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mobileMenu = new MobileMenuController();
});
