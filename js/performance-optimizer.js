/**
 * Performance Optimizer Module
 * Implements lazy loading, resource optimization, and memory management
 * Requirements: 10.1, 10.4, 5.4
 */

class PerformanceOptimizer {
    constructor() {
        this.intersectionObserver = null;
        this.lazyImages = new Set();
        this.lazyComponents = new Set();
        this.touchEventListeners = new Map();
        this.resourceHints = new Set();
        this.isInitialized = false;
        
        // Performance monitoring
        this.performanceMetrics = {
            imageLoadTimes: [],
            componentLoadTimes: [],
            touchResponseTimes: []
        };
        
        console.log('[PerformanceOptimizer] Initialized');
    }

    /**
     * Initialize the performance optimizer
     */
    init() {
        if (this.isInitialized) {
            console.log('[PerformanceOptimizer] Already initialized');
            return;
        }

        this.setupIntersectionObserver();
        this.setupLazyLoading();
        this.addResourceHints();
        this.optimizeImageDelivery();
        this.setupMemoryManagement();
        
        this.isInitialized = true;
        console.log('[PerformanceOptimizer] Initialization complete');
    }

    /**
     * Setup Intersection Observer for lazy loading
     */
    setupIntersectionObserver() {
        // Check if Intersection Observer is supported
        if (!('IntersectionObserver' in window)) {
            console.warn('[PerformanceOptimizer] IntersectionObserver not supported, falling back to immediate loading');
            this.fallbackToImmediateLoading();
            return;
        }

        const options = {
            root: null,
            rootMargin: '50px 0px', // Start loading 50px before element enters viewport
            threshold: 0.1
        };

        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadLazyElement(entry.target);
                    this.intersectionObserver.unobserve(entry.target);
                }
            });
        }, options);

        console.log('[PerformanceOptimizer] IntersectionObserver setup complete');
    }

    /**
     * Setup lazy loading for images and components
     */
    setupLazyLoading() {
        // Lazy load images
        this.setupLazyImages();
        
        // Lazy load components
        this.setupLazyComponents();
        
        console.log('[PerformanceOptimizer] Lazy loading setup complete');
    }

    /**
     * Setup lazy loading for images
     */
    setupLazyImages() {
        // Find all images with data-src attribute
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        lazyImages.forEach(img => {
            this.lazyImages.add(img);
            
            // Add loading placeholder
            if (!img.src) {
                img.src = this.generatePlaceholder(img);
            }
            
            // Add lazy loading class
            img.classList.add('lazy-loading');
            
            // Observe the image
            if (this.intersectionObserver) {
                this.intersectionObserver.observe(img);
            }
        });

        console.log(`[PerformanceOptimizer] Found ${lazyImages.length} lazy images`);
    }

    /**
     * Setup lazy loading for components
     */
    setupLazyComponents() {
        // Find all components with data-lazy attribute
        const lazyComponents = document.querySelectorAll('[data-lazy="true"]');
        
        lazyComponents.forEach(component => {
            this.lazyComponents.add(component);
            
            // Add lazy loading class
            component.classList.add('lazy-component');
            
            // Observe the component
            if (this.intersectionObserver) {
                this.intersectionObserver.observe(component);
            }
        });

        console.log(`[PerformanceOptimizer] Found ${lazyComponents.length} lazy components`);
    }

    /**
     * Load a lazy element (image or component)
     */
    loadLazyElement(element) {
        const startTime = performance.now();
        
        if (element.tagName === 'IMG') {
            this.loadLazyImage(element, startTime);
        } else {
            this.loadLazyComponent(element, startTime);
        }
    }

    /**
     * Load a lazy image
     */
    loadLazyImage(img, startTime) {
        const dataSrc = img.getAttribute('data-src');
        if (!dataSrc) return;

        // Create a new image to preload
        const imageLoader = new Image();
        
        imageLoader.onload = () => {
            // Update the src attribute
            img.src = dataSrc;
            
            // Remove lazy loading class and add loaded class
            img.classList.remove('lazy-loading');
            img.classList.add('lazy-loaded');
            
            // Remove data-src attribute
            img.removeAttribute('data-src');
            
            // Record performance metric
            const loadTime = performance.now() - startTime;
            this.performanceMetrics.imageLoadTimes.push(loadTime);
            
            console.log(`[PerformanceOptimizer] Image loaded in ${loadTime.toFixed(2)}ms:`, img.alt || img.src);
        };
        
        imageLoader.onerror = () => {
            console.error('[PerformanceOptimizer] Failed to load image:', dataSrc);
            img.classList.add('lazy-error');
        };
        
        // Start loading the image
        imageLoader.src = dataSrc;
    }

    /**
     * Load a lazy component
     */
    loadLazyComponent(component, startTime) {
        // Add loaded class for styling
        component.classList.remove('lazy-component');
        component.classList.add('lazy-loaded');
        
        // Load any images within the component
        const images = component.querySelectorAll('img[data-src]');
        images.forEach(img => this.loadLazyImage(img, startTime));
        
        // Record performance metric
        const loadTime = performance.now() - startTime;
        this.performanceMetrics.componentLoadTimes.push(loadTime);
        
        console.log(`[PerformanceOptimizer] Component loaded in ${loadTime.toFixed(2)}ms`);
    }

    /**
     * Generate a placeholder for lazy images
     */
    generatePlaceholder(img) {
        const width = img.getAttribute('width') || 300;
        const height = img.getAttribute('height') || 200;
        
        // Create a simple SVG placeholder
        const svg = `
            <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#f0f0f0"/>
                <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#999" font-family="Arial, sans-serif" font-size="14">
                    Cargando...
                </text>
            </svg>
        `;
        
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    }

    /**
     * Add resource hints for critical assets
     */
    addResourceHints() {
        const criticalAssets = [
            // Critical CSS files
            { href: 'css/styles.css', as: 'style' },
            { href: 'css/responsive-breakpoints.css', as: 'style' },
            { href: 'css/header-optimized-fixed.css', as: 'style' },
            
            // Critical JavaScript files
            { href: 'js/main.js', as: 'script' },
            { href: 'js/device-detection.js', as: 'script' },
            
            // Critical images
            { href: 'img/logoGlow.png', as: 'image' },
            { href: 'img/logo-header.png', as: 'image' },
            
            // Font preloads
            { href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&display=swap', as: 'style' }
        ];

        criticalAssets.forEach(asset => {
            if (!this.resourceHints.has(asset.href)) {
                this.addResourceHint('preload', asset.href, asset.as);
                this.resourceHints.add(asset.href);
            }
        });

        // Add DNS prefetch for external domains
        const externalDomains = [
            'https://fonts.googleapis.com',
            'https://fonts.gstatic.com',
            'https://cdnjs.cloudflare.com'
        ];

        externalDomains.forEach(domain => {
            this.addResourceHint('dns-prefetch', domain);
        });

        console.log('[PerformanceOptimizer] Resource hints added');
    }

    /**
     * Add a resource hint to the document head
     */
    addResourceHint(rel, href, as = null) {
        const link = document.createElement('link');
        link.rel = rel;
        link.href = href;
        
        if (as) {
            link.as = as;
        }
        
        // Add crossorigin for fonts
        if (href.includes('fonts.googleapis.com') || href.includes('fonts.gstatic.com')) {
            link.crossOrigin = 'anonymous';
        }
        
        document.head.appendChild(link);
    }

    /**
     * Optimize image delivery with responsive images and modern formats
     */
    optimizeImageDelivery() {
        // Find all images and optimize them
        const images = document.querySelectorAll('img');
        
        images.forEach(img => {
            this.optimizeImage(img);
        });

        console.log(`[PerformanceOptimizer] Optimized ${images.length} images`);
    }

    /**
     * Optimize a single image
     */
    optimizeImage(img) {
        // Add loading="lazy" for native lazy loading support
        if (!img.hasAttribute('loading') && img.getAttribute('data-src')) {
            img.setAttribute('loading', 'lazy');
        }

        // Add decoding="async" for better performance
        if (!img.hasAttribute('decoding')) {
            img.setAttribute('decoding', 'async');
        }

        // Create responsive image sources if not already present
        if (!img.closest('picture') && !img.hasAttribute('srcset')) {
            this.createResponsiveImage(img);
        }
    }

    /**
     * Create responsive image sources
     */
    createResponsiveImage(img) {
        const src = img.src || img.getAttribute('data-src');
        if (!src || src.startsWith('data:')) return;

        // Generate different sizes for responsive images
        const sizes = [
            { width: 320, suffix: '_320w' },
            { width: 640, suffix: '_640w' },
            { width: 1024, suffix: '_1024w' },
            { width: 1920, suffix: '_1920w' }
        ];

        // Create srcset attribute
        const srcset = sizes.map(size => {
            const responsiveSrc = this.generateResponsiveSrc(src, size.suffix);
            return `${responsiveSrc} ${size.width}w`;
        }).join(', ');

        // Add srcset and sizes attributes
        if (img.getAttribute('data-src')) {
            img.setAttribute('data-srcset', srcset);
        } else {
            img.setAttribute('srcset', srcset);
        }

        img.setAttribute('sizes', '(max-width: 320px) 320px, (max-width: 640px) 640px, (max-width: 1024px) 1024px, 1920px');
    }

    /**
     * Generate responsive image source
     */
    generateResponsiveSrc(originalSrc, suffix) {
        const lastDotIndex = originalSrc.lastIndexOf('.');
        if (lastDotIndex === -1) return originalSrc;

        const baseName = originalSrc.substring(0, lastDotIndex);
        const extension = originalSrc.substring(lastDotIndex);
        
        return `${baseName}${suffix}${extension}`;
    }

    /**
     * Setup memory management for touch event listeners
     */
    setupMemoryManagement() {
        // Track touch event listeners for cleanup
        this.originalAddEventListener = EventTarget.prototype.addEventListener;
        this.originalRemoveEventListener = EventTarget.prototype.removeEventListener;

        // Override addEventListener to track touch events
        EventTarget.prototype.addEventListener = (type, listener, options) => {
            if (type.startsWith('touch')) {
                this.trackTouchEventListener(this, type, listener, options);
            }
            return this.originalAddEventListener.call(this, type, listener, options);
        };

        // Setup cleanup on page unload
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });

        // Setup periodic cleanup for invisible elements
        setInterval(() => {
            this.cleanupInvisibleElements();
        }, 30000); // Every 30 seconds

        console.log('[PerformanceOptimizer] Memory management setup complete');
    }

    /**
     * Track touch event listeners for memory management
     */
    trackTouchEventListener(element, type, listener, options) {
        if (!this.touchEventListeners.has(element)) {
            this.touchEventListeners.set(element, []);
        }
        
        this.touchEventListeners.get(element).push({
            type,
            listener,
            options
        });
    }

    /**
     * Clean up invisible elements and their event listeners
     */
    cleanupInvisibleElements() {
        this.touchEventListeners.forEach((listeners, element) => {
            // Check if element is still in DOM and visible
            if (!document.contains(element) || this.isElementHidden(element)) {
                // Remove all touch event listeners
                listeners.forEach(({ type, listener, options }) => {
                    element.removeEventListener(type, listener, options);
                });
                
                // Remove from tracking
                this.touchEventListeners.delete(element);
                
                console.log('[PerformanceOptimizer] Cleaned up touch listeners for invisible element');
            }
        });
    }

    /**
     * Check if an element is hidden
     */
    isElementHidden(element) {
        const style = window.getComputedStyle(element);
        return style.display === 'none' || 
               style.visibility === 'hidden' || 
               style.opacity === '0' ||
               element.offsetParent === null;
    }

    /**
     * Fallback to immediate loading when IntersectionObserver is not supported
     */
    fallbackToImmediateLoading() {
        // Load all lazy images immediately
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            const dataSrc = img.getAttribute('data-src');
            if (dataSrc) {
                img.src = dataSrc;
                img.removeAttribute('data-src');
                img.classList.remove('lazy-loading');
                img.classList.add('lazy-loaded');
            }
        });

        // Load all lazy components immediately
        const lazyComponents = document.querySelectorAll('[data-lazy="true"]');
        lazyComponents.forEach(component => {
            component.classList.remove('lazy-component');
            component.classList.add('lazy-loaded');
        });

        console.log('[PerformanceOptimizer] Fallback loading complete');
    }

    /**
     * Get performance metrics
     */
    getPerformanceMetrics() {
        const metrics = {
            imageLoadTimes: {
                count: this.performanceMetrics.imageLoadTimes.length,
                average: this.performanceMetrics.imageLoadTimes.length > 0 
                    ? this.performanceMetrics.imageLoadTimes.reduce((a, b) => a + b, 0) / this.performanceMetrics.imageLoadTimes.length 
                    : 0,
                max: Math.max(...this.performanceMetrics.imageLoadTimes, 0)
            },
            componentLoadTimes: {
                count: this.performanceMetrics.componentLoadTimes.length,
                average: this.performanceMetrics.componentLoadTimes.length > 0 
                    ? this.performanceMetrics.componentLoadTimes.reduce((a, b) => a + b, 0) / this.performanceMetrics.componentLoadTimes.length 
                    : 0,
                max: Math.max(...this.performanceMetrics.componentLoadTimes, 0)
            },
            touchResponseTimes: {
                count: this.performanceMetrics.touchResponseTimes.length,
                average: this.performanceMetrics.touchResponseTimes.length > 0 
                    ? this.performanceMetrics.touchResponseTimes.reduce((a, b) => a + b, 0) / this.performanceMetrics.touchResponseTimes.length 
                    : 0,
                max: Math.max(...this.performanceMetrics.touchResponseTimes, 0)
            }
        };

        return metrics;
    }

    /**
     * Cleanup resources
     */
    cleanup() {
        // Disconnect intersection observer
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
        }

        // Clean up all touch event listeners
        this.touchEventListeners.forEach((listeners, element) => {
            listeners.forEach(({ type, listener, options }) => {
                element.removeEventListener(type, listener, options);
            });
        });
        this.touchEventListeners.clear();

        // Restore original event listener methods
        if (this.originalAddEventListener) {
            EventTarget.prototype.addEventListener = this.originalAddEventListener;
        }
        if (this.originalRemoveEventListener) {
            EventTarget.prototype.removeEventListener = this.originalRemoveEventListener;
        }

        console.log('[PerformanceOptimizer] Cleanup complete');
    }
}

// Create global instance
window.performanceOptimizer = new PerformanceOptimizer();

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.performanceOptimizer.init();
    });
} else {
    window.performanceOptimizer.init();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PerformanceOptimizer;
}