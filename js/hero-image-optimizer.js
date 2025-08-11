/**
 * Hero Image Optimizer
 * PETGAS - Mobile Responsive Optimization
 * 
 * This module handles lazy loading, progressive image loading, and performance
 * optimizations for the hero section background images.
 */

class HeroImageOptimizer {
    constructor() {
        this.heroElement = null;
        this.imageLoaded = false;
        this.loadStartTime = null;
        this.observer = null;
        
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
        this.heroElement = document.querySelector('.hero');
        if (!this.heroElement) {
            console.warn('Hero element not found');
            return;
        }
        
        this.loadStartTime = performance.now();
        
        // Set up intersection observer for lazy loading
        this.setupIntersectionObserver();
        
        // Preload critical images
        this.preloadCriticalImages();
        
        // Set up performance monitoring
        this.setupPerformanceMonitoring();
        
        // Handle network-aware loading
        this.handleNetworkAwareLoading();
    }
    
    setupIntersectionObserver() {
        // Create intersection observer for lazy loading
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.imageLoaded) {
                    this.loadHeroImage();
                }
            });
        }, {
            rootMargin: '50px 0px', // Start loading 50px before hero comes into view
            threshold: 0.1
        });
        
        this.observer.observe(this.heroElement);
    }
    
    preloadCriticalImages() {
        // Preload the logo image as it's critical for first paint
        const logoImg = document.querySelector('.logo-3d-image');
        if (logoImg && logoImg.src) {
            const preloadLink = document.createElement('link');
            preloadLink.rel = 'preload';
            preloadLink.as = 'image';
            preloadLink.href = logoImg.src;
            document.head.appendChild(preloadLink);
        }
    }
    
    loadHeroImage() {
        if (this.imageLoaded) return;
        
        const devicePixelRatio = window.devicePixelRatio || 1;
        const viewportWidth = window.innerWidth;
        
        // Determine optimal image based on device and viewport
        const imagePath = this.getOptimalImagePath(viewportWidth, devicePixelRatio);
        
        // Create a new image element for preloading
        const img = new Image();
        
        img.onload = () => {
            this.onImageLoaded(imagePath);
        };
        
        img.onerror = () => {
            this.onImageError(imagePath);
        };
        
        // Start loading the image
        img.src = imagePath;
        
        // Set loading state
        this.heroElement.classList.add('bg-loading');
    }
    
    getOptimalImagePath(viewportWidth, devicePixelRatio) {
        // Base image path
        let imagePath = 'img/03/fondo-web_2.jpg';
        
        // For now, we're using the same image but this could be extended
        // to use different optimized versions for different screen sizes
        
        // Future enhancement: different image sizes
        // if (viewportWidth <= 480) {
        //     imagePath = 'img/03/fondo-web_2-mobile.jpg';
        // } else if (viewportWidth <= 768) {
        //     imagePath = 'img/03/fondo-web_2-tablet.jpg';
        // } else if (devicePixelRatio >= 2) {
        //     imagePath = 'img/03/fondo-web_2-2x.jpg';
        // }
        
        return imagePath;
    }
    
    onImageLoaded(imagePath) {
        const loadTime = performance.now() - this.loadStartTime;
        
        // Apply the loaded image
        this.heroElement.style.setProperty('--hero-bg-image', `url('${imagePath}')`);
        this.heroElement.classList.add('bg-loaded');
        this.heroElement.classList.remove('bg-loading');
        
        this.imageLoaded = true;
        
        // Log performance metrics
        console.log(`Hero image loaded in ${loadTime.toFixed(2)}ms`);
        
        // Report to performance monitoring
        this.reportPerformanceMetric('hero-image-load-time', loadTime);
        
        // Disconnect observer as we no longer need it
        if (this.observer) {
            this.observer.disconnect();
        }
    }
    
    onImageError(imagePath) {
        console.error(`Failed to load hero image: ${imagePath}`);
        
        // Fallback: show hero without background image
        this.heroElement.classList.add('bg-error');
        this.heroElement.classList.remove('bg-loading');
        
        // Still mark as loaded to prevent retry loops
        this.imageLoaded = true;
        
        if (this.observer) {
            this.observer.disconnect();
        }
    }
    
    setupPerformanceMonitoring() {
        // Monitor Core Web Vitals
        this.monitorLCP();
        this.monitorCLS();
        
        // Monitor custom metrics
        this.monitorHeroLoadTime();
    }
    
    monitorLCP() {
        // Largest Contentful Paint monitoring
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                
                console.log('LCP:', lastEntry.startTime);
                this.reportPerformanceMetric('lcp', lastEntry.startTime);
            });
            
            observer.observe({ entryTypes: ['largest-contentful-paint'] });
        }
    }
    
    monitorCLS() {
        // Cumulative Layout Shift monitoring
        if ('PerformanceObserver' in window) {
            let clsValue = 0;
            
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                }
                
                console.log('CLS:', clsValue);
                this.reportPerformanceMetric('cls', clsValue);
            });
            
            observer.observe({ entryTypes: ['layout-shift'] });
        }
    }
    
    monitorHeroLoadTime() {
        // Monitor when hero content becomes visible
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const heroVisibleTime = performance.now();
                    console.log(`Hero visible at ${heroVisibleTime.toFixed(2)}ms`);
                    this.reportPerformanceMetric('hero-visible-time', heroVisibleTime);
                    observer.disconnect();
                }
            });
        });
        
        observer.observe(heroContent);
    }
    
    handleNetworkAwareLoading() {
        // Check for Network Information API support
        if ('connection' in navigator) {
            const connection = navigator.connection;
            
            // Adjust loading strategy based on connection
            if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
                console.log('Slow connection detected, optimizing image loading');
                this.optimizeForSlowConnection();
            }
            
            // Listen for connection changes
            connection.addEventListener('change', () => {
                console.log('Connection changed:', connection.effectiveType);
                this.handleConnectionChange(connection);
            });
        }
    }
    
    optimizeForSlowConnection() {
        // For slow connections, we might want to:
        // 1. Use smaller images
        // 2. Delay non-critical image loading
        // 3. Show placeholder content faster
        
        this.heroElement.classList.add('slow-connection');
        
        // You could implement additional optimizations here
        console.log('Optimizing for slow connection');
    }
    
    handleConnectionChange(connection) {
        if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
            this.optimizeForSlowConnection();
        } else {
            this.heroElement.classList.remove('slow-connection');
        }
    }
    
    reportPerformanceMetric(metricName, value) {
        // This could be extended to send metrics to analytics
        if (window.gtag) {
            window.gtag('event', 'performance_metric', {
                metric_name: metricName,
                metric_value: Math.round(value),
                custom_parameter: 'hero_section'
            });
        }
        
        // Store in sessionStorage for debugging
        const metrics = JSON.parse(sessionStorage.getItem('heroMetrics') || '{}');
        metrics[metricName] = value;
        metrics.timestamp = Date.now();
        sessionStorage.setItem('heroMetrics', JSON.stringify(metrics));
    }
    
    // Public method to get performance metrics
    getPerformanceMetrics() {
        return JSON.parse(sessionStorage.getItem('heroMetrics') || '{}');
    }
    
    // Public method to force image reload (for testing)
    reloadImage() {
        this.imageLoaded = false;
        this.heroElement.classList.remove('bg-loaded', 'bg-error');
        this.loadStartTime = performance.now();
        this.loadHeroImage();
    }
}

// Progressive Enhancement: Image Format Support Detection
class ImageFormatDetector {
    static async supportsWebP() {
        return new Promise((resolve) => {
            const webP = new Image();
            webP.onload = webP.onerror = () => resolve(webP.height === 2);
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }
    
    static async supportsAVIF() {
        return new Promise((resolve) => {
            const avif = new Image();
            avif.onload = avif.onerror = () => resolve(avif.height === 2);
            avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
        });
    }
    
    static async getBestFormat() {
        if (await this.supportsAVIF()) return 'avif';
        if (await this.supportsWebP()) return 'webp';
        return 'jpg';
    }
}

// Initialize the hero image optimizer when the script loads
let heroOptimizer;

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HeroImageOptimizer, ImageFormatDetector };
} else {
    // Initialize for browser
    heroOptimizer = new HeroImageOptimizer();
    
    // Make available globally for debugging
    window.HeroImageOptimizer = HeroImageOptimizer;
    window.heroOptimizer = heroOptimizer;
}