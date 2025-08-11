/**
 * Mobile-Optimized Marquee Controller
 * Handles touch interactions, reduced motion preferences, and performance optimization
 */
class MarqueeController {
    constructor() {
        this.marqueeContainer = document.querySelector('.marquee');
        this.marqueeContent = document.querySelector('.marquee-content');
        
        this.isPaused = false;
        this.isInteracting = false;
        this.reducedMotion = false;
        this.touchTimeout = null;
        this.performanceMode = false;
        
        this.init();
    }
    
    init() {
        if (!this.marqueeContainer || !this.marqueeContent) {
            console.warn('Marquee elements not found');
            return;
        }
        
        this.checkReducedMotionPreference();
        this.setupAccessibility();
        this.bindEvents();
        this.optimizePerformance();
    }
    
    setupAccessibility() {
        // Ensure proper ARIA attributes for screen readers
        if (!this.marqueeContainer.hasAttribute('aria-live')) {
            this.marqueeContainer.setAttribute('aria-live', 'polite');
        }
        
        // Add role if not present
        if (!this.marqueeContainer.hasAttribute('role')) {
            this.marqueeContainer.setAttribute('role', 'banner');
        }
        
        // Add aria-label for better screen reader support
        if (!this.marqueeContainer.hasAttribute('aria-label')) {
            this.marqueeContainer.setAttribute('aria-label', 'PETGAS promotional banner');
        }
        
        // Make marquee focusable for keyboard users
        if (!this.marqueeContainer.hasAttribute('tabindex')) {
            this.marqueeContainer.setAttribute('tabindex', '0');
        }
        
        // Add keyboard support
        this.marqueeContainer.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.toggle();
            }
        });
        
        // Add screen reader only styles
        this.addScreenReaderStyles();
    }
    
    addScreenReaderStyles() {
        // Add screen reader only class styles if not present
        if (!document.querySelector('.sr-only')) {
            const style = document.createElement('style');
            style.textContent = `
                .sr-only {
                    position: absolute !important;
                    width: 1px !important;
                    height: 1px !important;
                    padding: 0 !important;
                    margin: -1px !important;
                    overflow: hidden !important;
                    clip: rect(0, 0, 0, 0) !important;
                    white-space: nowrap !important;
                    border: 0 !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    bindEvents() {
        // Hover events for desktop
        this.marqueeContainer.addEventListener('mouseenter', () => {
            this.handleInteractionStart('hover');
        });
        
        this.marqueeContainer.addEventListener('mouseleave', () => {
            this.handleInteractionEnd('hover');
        });
        
        // Focus events for accessibility
        this.marqueeContainer.addEventListener('focusin', () => {
            this.handleInteractionStart('focus');
        });
        
        this.marqueeContainer.addEventListener('focusout', () => {
            this.handleInteractionEnd('focus');
        });
        
        // Touch events for mobile - optimized for mobile devices
        this.marqueeContainer.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        }, { passive: true });
        
        this.marqueeContainer.addEventListener('touchend', (e) => {
            this.handleTouchEnd(e);
        }, { passive: true });
        
        // Listen for reduced motion preference changes
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            mediaQuery.addEventListener('change', () => {
                this.checkReducedMotionPreference();
            });
        }
        
        // Visibility API for performance optimization
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
        
        // Window focus/blur for performance
        window.addEventListener('focus', () => {
            this.handleWindowFocus();
        });
        
        window.addEventListener('blur', () => {
            this.handleWindowBlur();
        });
    }
    
    checkReducedMotionPreference() {
        if (window.matchMedia) {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.reducedMotion = mediaQuery.matches;
            
            if (this.reducedMotion) {
                this.disableAnimation();
            }
        }
    }
    
    handleInteractionStart(type) {
        if (this.reducedMotion) return;
        
        this.isInteracting = true;
        this.pauseAnimation();
        
        // Clear any pending touch timeout
        if (this.touchTimeout) {
            clearTimeout(this.touchTimeout);
            this.touchTimeout = null;
        }
    }
    
    handleInteractionEnd(type) {
        if (this.reducedMotion) return;
        
        this.isInteracting = false;
        
        // Resume animation after a brief delay
        setTimeout(() => {
            if (!this.isInteracting) {
                this.resumeAnimation();
            }
        }, 300);
    }
    
    handleTouchStart(e) {
        if (this.reducedMotion) return;
        
        // Pause animation on touch for mobile users
        this.isInteracting = true;
        this.pauseAnimation();
        
        // Clear any existing timeout
        if (this.touchTimeout) {
            clearTimeout(this.touchTimeout);
        }
    }
    
    handleTouchEnd(e) {
        if (this.reducedMotion) return;
        
        // Resume animation after a delay optimized for mobile interaction
        this.touchTimeout = setTimeout(() => {
            this.isInteracting = false;
            this.resumeAnimation();
        }, 1500); // Longer delay for mobile to allow for scrolling
    }
    
    pauseAnimation() {
        if (this.isPaused || this.reducedMotion) return;
        
        this.isPaused = true;
        this.marqueeContainer.classList.add('paused');
        
        // Dispatch custom event
        this.dispatchEvent('marqueePaused');
    }
    
    resumeAnimation() {
        if (!this.isPaused || this.reducedMotion) return;
        
        this.isPaused = false;
        this.marqueeContainer.classList.remove('paused');
        
        // Dispatch custom event
        this.dispatchEvent('marqueeResumed');
    }
    
    disableAnimation() {
        this.marqueeContainer.classList.add('reduced-motion');
        
        // Dispatch custom event
        this.dispatchEvent('marqueeDisabled');
    }
    
    optimizePerformance() {
        // Enable hardware acceleration
        this.marqueeContent.style.transform = 'translateZ(0)';
        this.marqueeContent.style.backfaceVisibility = 'hidden';
        this.marqueeContent.style.willChange = 'transform';
        
        // Check for low-end devices and adjust accordingly
        if (this.isLowEndDevice()) {
            this.performanceMode = true;
            this.marqueeContainer.classList.add('performance-mode');
        }
        
        // Monitor performance if supported
        if (window.requestAnimationFrame) {
            this.setupPerformanceMonitoring();
        }
    }
    
    isLowEndDevice() {
        // Simple heuristics to detect low-end devices
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const slowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
        const lowMemory = navigator.deviceMemory && navigator.deviceMemory < 2;
        const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
        
        return slowConnection || lowMemory || lowCores;
    }
    
    setupPerformanceMonitoring() {
        if (!window.requestAnimationFrame) {
            console.warn('RequestAnimationFrame not supported, skipping performance monitoring');
            return;
        }
        
        // Initialize performance tracking properties
        this.frameCount = 0;
        this.lastTime = 0;
        this.fps = 60;
        this.performanceThreshold = 30;
        
        this.monitorPerformance();
    }
    
    monitorPerformance() {
        const monitor = (currentTime) => {
            if (this.lastTime) {
                const delta = currentTime - this.lastTime;
                this.fps = 1000 / delta;
                this.frameCount++;
                
                // Check performance every 60 frames
                if (this.frameCount % 60 === 0) {
                    this.checkPerformance();
                }
            }
            
            this.lastTime = currentTime;
            
            // Continue monitoring if not in reduced motion mode and page is visible
            if (!this.reducedMotion && !document.hidden) {
                requestAnimationFrame(monitor);
            }
        };
        
        if (!this.reducedMotion) {
            requestAnimationFrame(monitor);
        }
    }
    
    checkPerformance() {
        if (this.fps < this.performanceThreshold) {
            console.warn(`Marquee performance below threshold: ${this.fps.toFixed(1)} FPS`);
            
            // Optionally disable animation on very low-performance devices
            if (this.fps < 15) {
                console.warn('Disabling marquee animation due to poor performance');
                this.disableAnimation();
                this.dispatchEvent('marqueePerformanceDisabled', { fps: this.fps });
            }
        }
    }
    
    handleVisibilityChange() {
        if (document.hidden) {
            // Page is hidden, pause animation to save resources
            if (!this.isPaused) {
                this.pauseAnimation();
            }
        } else {
            // Page is visible, resume if not manually paused
            if (!this.isInteracting && !this.reducedMotion) {
                this.resumeAnimation();
            }
            
            // Restart performance monitoring
            if (!this.reducedMotion) {
                this.monitorPerformance();
            }
        }
    }
    
    handleWindowFocus() {
        // Resume animation when window gains focus
        if (!this.isInteracting && !this.reducedMotion) {
            this.resumeAnimation();
        }
    }
    
    handleWindowBlur() {
        // Pause animation when window loses focus to save resources
        if (!this.isPaused) {
            this.pauseAnimation();
        }
    }
    
    dispatchEvent(eventName, detail = {}) {
        const event = new CustomEvent(eventName, {
            detail: {
                ...detail,
                timestamp: Date.now(),
                isPaused: this.isPaused,
                isInteracting: this.isInteracting,
                reducedMotion: this.reducedMotion,
                fps: this.fps || 0
            },
            bubbles: true
        });
        
        this.marqueeContainer.dispatchEvent(event);
    }
    
    // Public methods
    
    /**
     * Manually start the marquee animation
     */
    start() {
        if (!this.reducedMotion) {
            this.enableAnimation();
            this.resumeAnimation();
        }
    }
    
    /**
     * Manually stop the marquee animation
     */
    stop() {
        this.pauseAnimation();
    }
    
    /**
     * Toggle animation state
     */
    toggle() {
        if (this.isPaused) {
            this.resumeAnimation();
        } else {
            this.pauseAnimation();
        }
    }
    
    /**
     * Get current animation state
     */
    getState() {
        return {
            isPaused: this.isPaused,
            isInteracting: this.isInteracting,
            reducedMotion: this.reducedMotion,
            performanceMode: this.performanceMode,
            fps: this.fps || 0
        };
    }
    
    /**
     * Enable animation (used for performance mode)
     */
    enableAnimation() {
        this.marqueeContainer.classList.remove('reduced-motion');
        this.marqueeContainer.classList.remove('performance-mode');
        this.performanceMode = false;
    }
    
    /**
     * Force enable/disable based on performance
     */
    setPerformanceMode(enabled) {
        if (enabled && !this.reducedMotion) {
            this.enableAnimation();
        } else {
            this.disableAnimation();
        }
    }
    
    /**
     * Update performance threshold
     */
    setPerformanceThreshold(threshold) {
        this.performanceThreshold = Math.max(15, Math.min(60, threshold));
    }
}

// Initialize marquee when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.marqueeController = new MarqueeController();
});

// Listen for marquee events (for debugging or other components)
document.addEventListener('marqueePaused', (event) => {
    console.log('Marquee paused:', event.detail);
});

document.addEventListener('marqueeResumed', (event) => {
    console.log('Marquee resumed:', event.detail);
});

document.addEventListener('marqueePerformanceDisabled', (event) => {
    console.warn('Marquee disabled due to performance:', event.detail);
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MarqueeController;
}