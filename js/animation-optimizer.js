/**
 * Animation and Interaction Optimizer
 * Ensures 60fps animations and efficient touch event handling
 * Requirements: 10.2, 10.3, 4.4
 */

class AnimationOptimizer {
    constructor() {
        this.activeAnimations = new Set();
        this.touchEventListeners = new Map();
        this.performanceMonitor = null;
        this.frameRate = 60;
        this.frameTime = 1000 / this.frameRate;
        this.isInitialized = false;
        
        // Performance metrics
        this.metrics = {
            frameDrops: 0,
            averageFrameTime: 0,
            touchResponseTimes: [],
            animationPerformance: []
        };
        
        console.log('[AnimationOptimizer] Initialized');
    }

    /**
     * Initialize the animation optimizer
     */
    init() {
        if (this.isInitialized) {
            console.log('[AnimationOptimizer] Already initialized');
            return;
        }

        this.setupGPUAcceleration();
        this.optimizeExistingAnimations();
        this.setupEfficientTouchHandling();
        this.setupPerformanceMonitoring();
        this.optimizeScrolling();
        
        this.isInitialized = true;
        console.log('[AnimationOptimizer] Initialization complete');
    }

    /**
     * Setup GPU acceleration for animations
     */
    setupGPUAcceleration() {
        // Add GPU acceleration styles to document
        const style = document.createElement('style');
        style.textContent = `
            /* GPU-accelerated animations */
            .gpu-accelerated {
                transform: translateZ(0);
                will-change: transform, opacity;
                backface-visibility: hidden;
                perspective: 1000px;
            }
            
            /* Optimize common animated elements */
            .slider-track,
            .slide,
            .mobile-menu,
            .back-to-top-btn,
            .plastic-card,
            .hero-button,
            .slider-control {
                transform: translateZ(0);
                will-change: transform, opacity;
                backface-visibility: hidden;
            }
            
            /* Remove will-change after animation completes */
            .animation-complete {
                will-change: auto;
            }
            
            /* Optimize transforms for 60fps */
            @keyframes optimizedSlide {
                from { transform: translate3d(100%, 0, 0); }
                to { transform: translate3d(0, 0, 0); }
            }
            
            @keyframes optimizedFade {
                from { opacity: 0; transform: translate3d(0, 20px, 0); }
                to { opacity: 1; transform: translate3d(0, 0, 0); }
            }
            
            @keyframes optimizedScale {
                from { transform: scale3d(0.8, 0.8, 1); opacity: 0; }
                to { transform: scale3d(1, 1, 1); opacity: 1; }
            }
            
            /* Smooth scrolling optimization */
            html {
                scroll-behavior: smooth;
            }
            
            @media (prefers-reduced-motion: reduce) {
                html {
                    scroll-behavior: auto;
                }
                
                * {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            }
        `;
        document.head.appendChild(style);
        
        console.log('[AnimationOptimizer] GPU acceleration styles added');
    }

    /**
     * Optimize existing animations for 60fps performance
     */
    optimizeExistingAnimations() {
        // Find and optimize slider animations
        this.optimizeSliderAnimations();
        
        // Find and optimize card hover animations
        this.optimizeCardAnimations();
        
        // Find and optimize menu animations
        this.optimizeMenuAnimations();
        
        // Find and optimize button animations
        this.optimizeButtonAnimations();
        
        console.log('[AnimationOptimizer] Existing animations optimized');
    }

    /**
     * Optimize slider animations
     */
    optimizeSliderAnimations() {
        const sliders = document.querySelectorAll('.modern-slider, .slider-track');
        
        sliders.forEach(slider => {
            // Add GPU acceleration
            slider.classList.add('gpu-accelerated');
            
            // Optimize slide transitions
            const slides = slider.querySelectorAll('.slide');
            slides.forEach(slide => {
                slide.classList.add('gpu-accelerated');
                
                // Use transform instead of changing left/right properties
                this.replacePositionWithTransform(slide);
            });
            
            // Optimize controls
            const controls = slider.querySelectorAll('.slider-control');
            controls.forEach(control => {
                control.classList.add('gpu-accelerated');
                this.addOptimizedHoverEffect(control);
            });
        });
    }

    /**
     * Optimize card animations
     */
    optimizeCardAnimations() {
        const cards = document.querySelectorAll('.plastic-card');
        
        cards.forEach(card => {
            card.classList.add('gpu-accelerated');
            
            // Replace hover effects with optimized versions
            this.optimizeCardHoverEffect(card);
        });
    }

    /**
     * Optimize menu animations
     */
    optimizeMenuAnimations() {
        const menus = document.querySelectorAll('.mobile-menu, .mobile-nav');
        
        menus.forEach(menu => {
            menu.classList.add('gpu-accelerated');
            
            // Optimize slide-in/slide-out animations
            this.optimizeMenuTransitions(menu);
        });
    }

    /**
     * Optimize button animations
     */
    optimizeButtonAnimations() {
        const buttons = document.querySelectorAll('.hero-button, .back-to-top-btn, button');
        
        buttons.forEach(button => {
            button.classList.add('gpu-accelerated');
            this.addOptimizedButtonEffect(button);
        });
    }

    /**
     * Replace position-based animations with transform-based ones
     */
    replacePositionWithTransform(element) {
        // Store original position styles
        const computedStyle = window.getComputedStyle(element);
        const left = computedStyle.left;
        const top = computedStyle.top;
        
        // If element uses left/top positioning, convert to transform
        if (left !== 'auto' && left !== '0px') {
            element.style.left = '0';
            element.style.transform = `translateX(${left})`;
        }
        
        if (top !== 'auto' && top !== '0px') {
            element.style.top = '0';
            element.style.transform = `translateY(${top})`;
        }
    }

    /**
     * Add optimized hover effect to elements
     */
    addOptimizedHoverEffect(element) {
        // Remove existing hover styles that might cause reflow
        element.addEventListener('mouseenter', (e) => {
            this.startOptimizedAnimation(e.target, 'hover-enter');
        }, { passive: true });
        
        element.addEventListener('mouseleave', (e) => {
            this.startOptimizedAnimation(e.target, 'hover-leave');
        }, { passive: true });
    }

    /**
     * Optimize card hover effects
     */
    optimizeCardHoverEffect(card) {
        let isAnimating = false;
        
        card.addEventListener('mouseenter', () => {
            if (isAnimating) return;
            isAnimating = true;
            
            requestAnimationFrame(() => {
                card.style.transform = 'translateY(-10px) translateZ(0)';
                card.style.boxShadow = '0 15px 35px rgba(0,0,0,0.2)';
                
                setTimeout(() => {
                    isAnimating = false;
                }, 300);
            });
        }, { passive: true });
        
        card.addEventListener('mouseleave', () => {
            if (isAnimating) return;
            isAnimating = true;
            
            requestAnimationFrame(() => {
                card.style.transform = 'translateY(0) translateZ(0)';
                card.style.boxShadow = '';
                
                setTimeout(() => {
                    isAnimating = false;
                }, 300);
            });
        }, { passive: true });
    }

    /**
     * Optimize menu transitions
     */
    optimizeMenuTransitions(menu) {
        // Use transform instead of changing width/height
        const originalTransition = menu.style.transition;
        menu.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Optimize show/hide animations
        menu.addEventListener('transitionstart', () => {
            menu.style.willChange = 'transform';
        });
        
        menu.addEventListener('transitionend', () => {
            menu.style.willChange = 'auto';
        });
    }

    /**
     * Add optimized button effects
     */
    addOptimizedButtonEffect(button) {
        let isPressed = false;
        
        // Touch/click feedback
        button.addEventListener('touchstart', () => {
            if (isPressed) return;
            isPressed = true;
            
            requestAnimationFrame(() => {
                button.style.transform = 'scale(0.95) translateZ(0)';
            });
        }, { passive: true });
        
        button.addEventListener('touchend', () => {
            if (!isPressed) return;
            isPressed = false;
            
            requestAnimationFrame(() => {
                button.style.transform = 'scale(1) translateZ(0)';
            });
        }, { passive: true });
        
        // Mouse feedback for desktop
        button.addEventListener('mousedown', () => {
            if (isPressed) return;
            isPressed = true;
            
            requestAnimationFrame(() => {
                button.style.transform = 'scale(0.95) translateZ(0)';
            });
        }, { passive: true });
        
        button.addEventListener('mouseup', () => {
            if (!isPressed) return;
            isPressed = false;
            
            requestAnimationFrame(() => {
                button.style.transform = 'scale(1) translateZ(0)';
            });
        }, { passive: true });
    }

    /**
     * Setup efficient touch event handling with passive listeners
     */
    setupEfficientTouchHandling() {
        // Override addEventListener for touch events to make them passive by default
        const originalAddEventListener = EventTarget.prototype.addEventListener;
        
        EventTarget.prototype.addEventListener = function(type, listener, options) {
            // Make touch events passive by default for better performance
            if (type.startsWith('touch') && typeof options !== 'object') {
                options = { passive: true };
            } else if (type.startsWith('touch') && typeof options === 'object' && options.passive === undefined) {
                options.passive = true;
            }
            
            return originalAddEventListener.call(this, type, listener, options);
        };
        
        // Setup touch response time monitoring
        this.setupTouchResponseMonitoring();
        
        console.log('[AnimationOptimizer] Efficient touch handling setup complete');
    }

    /**
     * Setup touch response time monitoring
     */
    setupTouchResponseMonitoring() {
        let touchStartTime = 0;
        
        document.addEventListener('touchstart', () => {
            touchStartTime = performance.now();
        }, { passive: true });
        
        document.addEventListener('touchend', () => {
            if (touchStartTime > 0) {
                const responseTime = performance.now() - touchStartTime;
                this.metrics.touchResponseTimes.push(responseTime);
                
                // Keep only last 100 measurements
                if (this.metrics.touchResponseTimes.length > 100) {
                    this.metrics.touchResponseTimes.shift();
                }
                
                // Log warning if response time is too slow
                if (responseTime > 100) {
                    console.warn(`[AnimationOptimizer] Slow touch response: ${responseTime.toFixed(2)}ms`);
                }
                
                touchStartTime = 0;
            }
        }, { passive: true });
    }

    /**
     * Setup performance monitoring for animations
     */
    setupPerformanceMonitoring() {
        let lastFrameTime = performance.now();
        let frameCount = 0;
        let totalFrameTime = 0;
        
        const monitorFrame = (currentTime) => {
            const frameTime = currentTime - lastFrameTime;
            lastFrameTime = currentTime;
            
            frameCount++;
            totalFrameTime += frameTime;
            
            // Check for frame drops (frame time > 16.67ms for 60fps)
            if (frameTime > this.frameTime * 1.5) {
                this.metrics.frameDrops++;
                console.warn(`[AnimationOptimizer] Frame drop detected: ${frameTime.toFixed(2)}ms`);
            }
            
            // Calculate average frame time every 60 frames
            if (frameCount >= 60) {
                this.metrics.averageFrameTime = totalFrameTime / frameCount;
                frameCount = 0;
                totalFrameTime = 0;
                
                // Log performance if it's below target
                const fps = 1000 / this.metrics.averageFrameTime;
                if (fps < 55) {
                    console.warn(`[AnimationOptimizer] Low FPS detected: ${fps.toFixed(1)}fps`);
                }
            }
            
            requestAnimationFrame(monitorFrame);
        };
        
        requestAnimationFrame(monitorFrame);
        
        console.log('[AnimationOptimizer] Performance monitoring started');
    }

    /**
     * Optimize scrolling performance
     */
    optimizeScrolling() {
        let isScrolling = false;
        let scrollTimeout;
        
        // Throttle scroll events
        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                requestAnimationFrame(() => {
                    // Handle scroll-based animations here
                    this.handleScrollAnimations();
                    isScrolling = false;
                });
                isScrolling = true;
            }
            
            // Clear timeout and set a new one
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                // Scroll ended, clean up will-change properties
                this.cleanupScrollAnimations();
            }, 150);
        }, { passive: true });
        
        console.log('[AnimationOptimizer] Scroll optimization setup complete');
    }

    /**
     * Handle scroll-based animations efficiently
     */
    handleScrollAnimations() {
        // Optimize back-to-top button animation
        const backToTopBtn = document.querySelector('.back-to-top-btn');
        if (backToTopBtn) {
            backToTopBtn.style.willChange = 'transform, opacity';
        }
        
        // Optimize header animations
        const header = document.querySelector('.site-header');
        if (header) {
            header.style.willChange = 'transform';
        }
    }

    /**
     * Clean up scroll animations
     */
    cleanupScrollAnimations() {
        // Remove will-change properties to free up GPU memory
        const animatedElements = document.querySelectorAll('[style*="will-change"]');
        animatedElements.forEach(element => {
            if (element.style.willChange !== 'transform, opacity' && 
                element.style.willChange !== 'transform') {
                element.style.willChange = 'auto';
            }
        });
    }

    /**
     * Start an optimized animation
     */
    startOptimizedAnimation(element, animationType) {
        const animationId = `${element.id || 'element'}-${animationType}-${Date.now()}`;
        
        if (this.activeAnimations.has(animationId)) {
            return; // Animation already running
        }
        
        this.activeAnimations.add(animationId);
        
        const startTime = performance.now();
        
        // Set will-change property
        element.style.willChange = 'transform, opacity';
        
        // Animation complete callback
        const onComplete = () => {
            element.style.willChange = 'auto';
            this.activeAnimations.delete(animationId);
            
            const duration = performance.now() - startTime;
            this.metrics.animationPerformance.push(duration);
            
            // Keep only last 50 measurements
            if (this.metrics.animationPerformance.length > 50) {
                this.metrics.animationPerformance.shift();
            }
        };
        
        // Set timeout to clean up if animation doesn't complete naturally
        setTimeout(onComplete, 1000);
        
        return animationId;
    }

    /**
     * Get performance metrics
     */
    getPerformanceMetrics() {
        const avgTouchResponse = this.metrics.touchResponseTimes.length > 0
            ? this.metrics.touchResponseTimes.reduce((a, b) => a + b, 0) / this.metrics.touchResponseTimes.length
            : 0;
            
        const avgAnimationTime = this.metrics.animationPerformance.length > 0
            ? this.metrics.animationPerformance.reduce((a, b) => a + b, 0) / this.metrics.animationPerformance.length
            : 0;
        
        return {
            frameDrops: this.metrics.frameDrops,
            averageFrameTime: this.metrics.averageFrameTime,
            estimatedFPS: this.metrics.averageFrameTime > 0 ? 1000 / this.metrics.averageFrameTime : 0,
            averageTouchResponse: avgTouchResponse,
            averageAnimationTime: avgAnimationTime,
            activeAnimations: this.activeAnimations.size
        };
    }

    /**
     * Cleanup resources
     */
    cleanup() {
        // Clear active animations
        this.activeAnimations.clear();
        
        // Clear touch event listeners
        this.touchEventListeners.clear();
        
        console.log('[AnimationOptimizer] Cleanup complete');
    }
}

// Create global instance
window.animationOptimizer = new AnimationOptimizer();

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.animationOptimizer.init();
    });
} else {
    window.animationOptimizer.init();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationOptimizer;
}