/**
 * Optimized Marquee Controller
 * Handles marquee animation with improved performance and reduced jank
 */
class OptimizedMarqueeController {
    constructor() {
        // Cache DOM elements
        this.marqueeContainer = document.querySelector('.marquee-container');
        this.marqueeText = document.querySelector('.marquee-text');
        
        // State
        this.isAnimating = false;
        this.isPaused = false;
        this.reducedMotion = false;
        this.animationFrameId = null;
        this.startTime = 0;
        this.progress = 0;
        this.duration = 30000; // 30 seconds for one full cycle
        
        // Performance monitoring
        this.lastFrameTime = performance.now();
        this.fps = 60;
        this.fpsInterval = 1000 / 60; // Target 60 FPS
        this.frameCount = 0;
        this.lastFpsUpdate = 0;
        this.lowFpsCount = 0;
        
        // Initialize
        this.init();
    }
    
    init() {
        if (!this.marqueeContainer || !this.marqueeText) {
            console.warn('Marquee elements not found');
            return;
        }
        
        // Check for reduced motion preference
        this.checkReducedMotionPreference();
        
        // Setup accessibility
        this.setupAccessibility();
        
        // Setup initial state
        this.setupInitialState();
        
        // Start animation if not in reduced motion mode
        if (!this.reducedMotion) {
            this.startAnimation();
        }
        
        // Setup event listeners
        this.bindEvents();
        
        // Setup performance monitoring
        this.setupPerformanceMonitoring();
    }
    
    checkReducedMotionPreference() {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.reducedMotion = mediaQuery.matches;
        
        // Listen for changes to the preference
        mediaQuery.addEventListener('change', () => {
            this.reducedMotion = mediaQuery.matches;
            if (this.reducedMotion) {
                this.stopAnimation();
            } else {
                this.startAnimation();
            }
        });
    }
    
    setupAccessibility() {
        // Ensure proper ARIA attributes
        this.marqueeContainer.setAttribute('role', 'marquee');
        this.marqueeContainer.setAttribute('aria-live', 'polite');
        this.marqueeContainer.setAttribute('aria-label', 'Announcement ticker');
        
        // Add pause/play button for keyboard users
        const toggleButton = document.createElement('button');
        toggleButton.className = 'marquee-toggle';
        toggleButton.setAttribute('aria-label', 'Pause announcement ticker');
        toggleButton.setAttribute('aria-pressed', 'false');
        toggleButton.innerHTML = '❚❚'; // Pause symbol
        
        toggleButton.addEventListener('click', () => this.togglePause());
        this.marqueeContainer.appendChild(toggleButton);
        this.toggleButton = toggleButton;
    }
    
    setupInitialState() {
        // Set initial styles for performance
        this.marqueeContainer.style.willChange = 'transform';
        this.marqueeText.style.willChange = 'transform';
        
        // Ensure container has proper layout
        this.marqueeContainer.style.overflow = 'hidden';
        this.marqueeContainer.style.position = 'relative';
        
        // Duplicate content for seamless looping
        const content = this.marqueeText.innerHTML;
        this.marqueeText.innerHTML += content;
        
        // Measure the text width
        this.textWidth = this.marqueeText.scrollWidth / 2;
        
        // Set initial position
        this.marqueeText.style.display = 'inline-block';
        this.marqueeText.style.whiteSpace = 'nowrap';
        this.marqueeText.style.transform = 'translateX(0)';
    }
    
    startAnimation() {
        if (this.isAnimating || this.reducedMotion) return;
        
        this.isAnimating = true;
        this.isPaused = false;
        this.startTime = performance.now() - (this.progress * this.duration);
        
        if (this.toggleButton) {
            this.toggleButton.setAttribute('aria-pressed', 'false');
            this.toggleButton.innerHTML = '❚❚'; // Pause symbol
        }
        
        // Start the animation loop
        this.animationFrameId = requestAnimationFrame(this.animate.bind(this));
    }
    
    stopAnimation() {
        this.isAnimating = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }
    
    togglePause() {
        if (this.reducedMotion) return;
        
        if (this.isPaused) {
            this.startAnimation();
        } else {
            this.pauseAnimation();
        }
    }
    
    pauseAnimation() {
        if (!this.isAnimating) return;
        
        this.isPaused = true;
        
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
        
        if (this.toggleButton) {
            this.toggleButton.setAttribute('aria-pressed', 'true');
            this.toggleButton.innerHTML = '▶'; // Play symbol
        }
    }
    
    animate(timestamp) {
        if (!this.isAnimating || this.isPaused) return;
        
        // Calculate progress (0 to 1)
        const elapsed = timestamp - this.startTime;
        this.progress = (elapsed % this.duration) / this.duration;
        
        // Calculate position (0 to -textWidth)
        const position = -this.progress * this.textWidth;
        
        // Apply transform using translate3d for hardware acceleration
        this.marqueeText.style.transform = `translate3d(${position}px, 0, 0)`;
        
        // Reset position when animation completes a cycle
        if (this.progress >= 1) {
            this.startTime = timestamp;
        }
        
        // Continue the animation loop
        this.animationFrameId = requestAnimationFrame(this.animate.bind(this));
        
        // Update FPS counter
        this.updateFps(timestamp);
    }
    
    updateFps(timestamp) {
        // Calculate FPS every second
        this.frameCount++;
        const delta = timestamp - this.lastFpsUpdate;
        
        if (delta > 1000) { // Update FPS counter every second
            this.fps = Math.round((this.frameCount * 1000) / delta);
            this.lastFpsUpdate = timestamp;
            this.frameCount = 0;
            
            // Log FPS for debugging
            if (this.fps < 50) {
                console.warn(`Marquee FPS dropped to ${this.fps}`);
                this.lowFpsCount++;
                
                // If FPS is consistently low, consider reducing animation complexity
                if (this.lowFpsCount > 3) {
                    console.warn('Consistently low FPS detected, optimizing...');
                    this.optimizeForLowFps();
                }
            } else {
                this.lowFpsCount = 0;
            }
        }
    }
    
    optimizeForLowFps() {
        // Reduce animation duration to make it less CPU-intensive
        this.duration = Math.max(15000, this.duration * 0.75); // Don't go below 15s
        
        // Force a reflow to help the browser optimize
        this.marqueeContainer.style.animation = 'none';
        this.marqueeContainer.offsetHeight; // Trigger reflow
        
        // Restart animation with new settings
        this.stopAnimation();
        this.startAnimation();
    }
    
    bindEvents() {
        // Pause on hover for better UX
        this.marqueeContainer.addEventListener('mouseenter', () => {
            if (!this.reducedMotion) {
                this.pauseAnimation();
            }
        });
        
        this.marqueeContainer.addEventListener('mouseleave', () => {
            if (!this.reducedMotion && !this.isPaused) {
                this.startAnimation();
            }
        });
        
        // Handle visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimation();
            } else if (!this.isPaused) {
                this.startAnimation();
            }
        });
    }
    
    setupPerformanceMonitoring() {
        // Log initial performance metrics
        console.log('Marquee performance monitoring initialized');
        
        // Periodically log performance metrics
        setInterval(() => {
            console.log(`Marquee FPS: ${this.fps}`);
        }, 5000);
    }
    
    destroy() {
        // Clean up event listeners and animation frame
        this.stopAnimation();
        
        // Remove toggle button if it exists
        if (this.toggleButton && this.toggleButton.parentNode) {
            this.toggleButton.removeEventListener('click', this.togglePause);
            this.marqueeContainer.removeChild(this.toggleButton);
        }
        
        // Reset styles
        this.marqueeContainer.style.willChange = '';
        this.marqueeText.style.willChange = '';
        this.marqueeText.style.transform = '';
        
        console.log('Marquee controller destroyed');
    }
}

// Initialize marquee when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.marqueeController = new OptimizedMarqueeController();
    });
} else {
    window.marqueeController = new OptimizedMarqueeController();
}

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = OptimizedMarqueeController;
}
