/**
 * Responsive Cards JavaScript
 * PETGAS - Mobile Responsive Optimization
 * 
 * This file handles:
 * - Lazy loading for card images and content
 * - Touch interactions and feedback
 * - Performance optimizations
 * - Accessibility enhancements
 */

class ResponsiveCards {
    constructor() {
        this.cards = [];
        this.intersectionObserver = null;
        this.imageObserver = null;
        this.touchStartTime = 0;
        this.touchStartY = 0;
        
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
        this.cards = document.querySelectorAll('.plastic-card');
        
        if (this.cards.length === 0) {
            return;
        }
        
        this.setupIntersectionObserver();
        this.setupImageLazyLoading();
        this.setupTouchInteractions();
        this.setupAccessibility();
        this.observeCards();
        
        console.log(`ResponsiveCards: Initialized ${this.cards.length} cards`);
    }
    
    /**
     * Setup Intersection Observer for lazy loading cards
     */
    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '50px 0px',
            threshold: 0.1
        };
        
        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadCard(entry.target);
                    this.intersectionObserver.unobserve(entry.target);
                }
            });
        }, options);
    }
    
    /**
     * Setup Image Lazy Loading Observer
     */
    setupImageLazyLoading() {
        const imageOptions = {
            root: null,
            rootMargin: '100px 0px',
            threshold: 0.01
        };
        
        this.imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    this.imageObserver.unobserve(entry.target);
                }
            });
        }, imageOptions);
    }
    
    /**
     * Setup touch interactions for mobile devices
     */
    setupTouchInteractions() {
        this.cards.forEach(card => {
            // Add touch event listeners with passive option for better performance
            card.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: true });
            card.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: true });
            card.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: true });
            
            // Add click handler for accessibility
            card.addEventListener('click', this.handleCardClick.bind(this));
            
            // Add focus/blur handlers for keyboard navigation
            card.addEventListener('focus', this.handleCardFocus.bind(this));
            card.addEventListener('blur', this.handleCardBlur.bind(this));
        });
    }
    
    /**
     * Setup accessibility features
     */
    setupAccessibility() {
        this.cards.forEach((card, index) => {
            // Add tabindex for keyboard navigation
            if (!card.hasAttribute('tabindex')) {
                card.setAttribute('tabindex', '0');
            }
            
            // Add ARIA labels
            const title = card.querySelector('.plastic-image-title');
            if (title && !card.hasAttribute('aria-label')) {
                card.setAttribute('aria-label', `Tarjeta de plástico: ${title.textContent.trim()}`);
            }
            
            // Add role for screen readers
            if (!card.hasAttribute('role')) {
                card.setAttribute('role', 'article');
            }
        });
    }
    
    /**
     * Start observing cards for lazy loading
     */
    observeCards() {
        this.cards.forEach(card => {
            // Mark card for lazy loading
            card.setAttribute('data-lazy', 'true');
            card.classList.add('lazy-loading');
            
            // Observe card for intersection
            this.intersectionObserver.observe(card);
            
            // Observe images within card
            const images = card.querySelectorAll('img[data-src]');
            images.forEach(img => {
                this.imageObserver.observe(img);
            });
        });
    }
    
    /**
     * Load a card when it comes into view
     */
    loadCard(card) {
        // Add staggered animation delay
        const delay = Array.from(this.cards).indexOf(card) * 100;
        
        setTimeout(() => {
            card.classList.remove('lazy-loading');
            card.classList.add('in-view');
            
            // Load any images that haven't been loaded yet
            const images = card.querySelectorAll('img[data-src]');
            images.forEach(img => this.loadImage(img));
            
        }, delay);
    }
    
    /**
     * Load an image with lazy loading
     */
    loadImage(img) {
        if (img.dataset.src) {
            // Create a new image to preload
            const imageLoader = new Image();
            
            imageLoader.onload = () => {
                img.src = img.dataset.src;
                img.classList.add('loaded');
                img.removeAttribute('data-src');
            };
            
            imageLoader.onerror = () => {
                console.warn('Failed to load image:', img.dataset.src);
                img.classList.add('error');
            };
            
            imageLoader.src = img.dataset.src;
        }
    }
    
    /**
     * Handle touch start events
     */
    handleTouchStart(event) {
        const card = event.currentTarget;
        this.touchStartTime = Date.now();
        this.touchStartY = event.touches[0].clientY;
        
        // Add active state
        card.classList.add('touch-active');
        
        // Provide haptic feedback if available
        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }
    
    /**
     * Handle touch move events
     */
    handleTouchMove(event) {
        const currentY = event.touches[0].clientY;
        const deltaY = Math.abs(currentY - this.touchStartY);
        
        // If user is scrolling, remove active state
        if (deltaY > 10) {
            const card = event.currentTarget;
            card.classList.remove('touch-active');
        }
    }
    
    /**
     * Handle touch end events
     */
    handleTouchEnd(event) {
        const card = event.currentTarget;
        const touchDuration = Date.now() - this.touchStartTime;
        
        // Remove active state after a short delay
        setTimeout(() => {
            card.classList.remove('touch-active');
        }, 150);
        
        // Handle tap if it was a quick touch
        if (touchDuration < 200) {
            this.handleCardTap(card);
        }
    }
    
    /**
     * Handle card tap/click
     */
    handleCardTap(card) {
        // Add tap animation
        card.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
        
        // Emit custom event for other components to listen to
        const event = new CustomEvent('cardTap', {
            detail: { card },
            bubbles: true
        });
        card.dispatchEvent(event);
    }
    
    /**
     * Handle card click (for mouse and keyboard)
     */
    handleCardClick(event) {
        const card = event.currentTarget;
        
        // Only handle if not a touch event
        if (event.pointerType !== 'touch') {
            this.handleCardTap(card);
        }
    }
    
    /**
     * Handle card focus for keyboard navigation
     */
    handleCardFocus(event) {
        const card = event.currentTarget;
        card.classList.add('keyboard-focused');
    }
    
    /**
     * Handle card blur
     */
    handleCardBlur(event) {
        const card = event.currentTarget;
        card.classList.remove('keyboard-focused');
    }
    
    /**
     * Update card layout on resize
     */
    handleResize() {
        // Debounce resize events
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.updateCardLayout();
        }, 250);
    }
    
    /**
     * Update card layout based on current viewport
     */
    updateCardLayout() {
        const viewport = this.getViewportInfo();
        
        this.cards.forEach(card => {
            // Update card attributes based on viewport
            card.setAttribute('data-viewport', viewport.size);
            card.setAttribute('data-orientation', viewport.orientation);
        });
    }
    
    /**
     * Get current viewport information
     */
    getViewportInfo() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        let size = 'mobile';
        if (width >= 1200) size = 'desktop';
        else if (width >= 1024) size = 'tablet-large';
        else if (width >= 768) size = 'tablet';
        
        return {
            size,
            orientation: width > height ? 'landscape' : 'portrait',
            width,
            height
        };
    }
    
    /**
     * Preload images for better performance
     */
    preloadImages() {
        const images = document.querySelectorAll('.plastic-card img[data-src]');
        const imagePromises = [];
        
        images.forEach(img => {
            if (img.dataset.src) {
                const promise = new Promise((resolve, reject) => {
                    const imageLoader = new Image();
                    imageLoader.onload = resolve;
                    imageLoader.onerror = reject;
                    imageLoader.src = img.dataset.src;
                });
                imagePromises.push(promise);
            }
        });
        
        return Promise.allSettled(imagePromises);
    }
    
    /**
     * Destroy the instance and clean up event listeners
     */
    destroy() {
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
        }
        
        if (this.imageObserver) {
            this.imageObserver.disconnect();
        }
        
        this.cards.forEach(card => {
            card.removeEventListener('touchstart', this.handleTouchStart);
            card.removeEventListener('touchend', this.handleTouchEnd);
            card.removeEventListener('touchmove', this.handleTouchMove);
            card.removeEventListener('click', this.handleCardClick);
            card.removeEventListener('focus', this.handleCardFocus);
            card.removeEventListener('blur', this.handleCardBlur);
        });
        
        window.removeEventListener('resize', this.handleResize);
    }
}

// Auto-initialize when DOM is ready
let responsiveCardsInstance = null;

function initResponsiveCards() {
    if (!responsiveCardsInstance) {
        responsiveCardsInstance = new ResponsiveCards();
    }
    return responsiveCardsInstance;
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResponsiveCards);
} else {
    initResponsiveCards();
}

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause any animations or heavy operations
        document.body.classList.add('page-hidden');
    } else {
        // Page is visible again
        document.body.classList.remove('page-hidden');
    }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResponsiveCards;
}

// Global access
window.ResponsiveCards = ResponsiveCards;
window.initResponsiveCards = initResponsiveCards;