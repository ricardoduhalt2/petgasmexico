/**
 * Device Detection and Responsive Utilities
 * PETGAS - Mobile Responsive Optimization
 * 
 * This module provides comprehensive device detection and responsive utilities
 * for dynamic adaptations based on device capabilities and screen size.
 */

/**
 * Device Detection System
 * Provides methods to detect device types, capabilities, and screen properties
 */
class DeviceDetection {
    constructor() {
        this.userAgent = navigator.userAgent;
        this.platform = navigator.platform;
        this.maxTouchPoints = navigator.maxTouchPoints || 0;
        this.screenWidth = window.screen.width;
        this.screenHeight = window.screen.height;
        this.viewportWidth = window.innerWidth;
        this.viewportHeight = window.innerHeight;
        this.devicePixelRatio = window.devicePixelRatio || 1;
        
        // Cache detection results for performance
        this._cache = {};
        
        // Initialize responsive state
        this.updateResponsiveState();
        
        // Listen for resize events to update state
        this.setupResizeListener();
        
        console.log('[DeviceDetection] Initialized with:', {
            userAgent: this.userAgent,
            platform: this.platform,
            maxTouchPoints: this.maxTouchPoints,
            screenSize: `${this.screenWidth}x${this.screenHeight}`,
            viewportSize: `${this.viewportWidth}x${this.viewportHeight}`,
            devicePixelRatio: this.devicePixelRatio
        });
    }
    
    // ===== DEVICE TYPE DETECTION =====
    
    /**
     * Check if the device is an iPhone
     * @returns {boolean}
     */
    isIPhone() {
        if (this._cache.isIPhone !== undefined) return this._cache.isIPhone;
        
        this._cache.isIPhone = /iPhone/.test(this.userAgent);
        return this._cache.isIPhone;
    }
    
    /**
     * Check if the device is an iPad
     * @returns {boolean}
     */
    isIPad() {
        if (this._cache.isIPad !== undefined) return this._cache.isIPad;
        
        // Modern iPad detection (iOS 13+ reports as Mac)
        this._cache.isIPad = /iPad/.test(this.userAgent) || 
            (this.platform === 'MacIntel' && this.maxTouchPoints > 1);
        return this._cache.isIPad;
    }
    
    /**
     * Check if the device is iOS (iPhone or iPad)
     * @returns {boolean}
     */
    isIOS() {
        if (this._cache.isIOS !== undefined) return this._cache.isIOS;
        
        this._cache.isIOS = this.isIPhone() || this.isIPad();
        return this._cache.isIOS;
    }
    
    /**
     * Check if the device is Android
     * @returns {boolean}
     */
    isAndroid() {
        if (this._cache.isAndroid !== undefined) return this._cache.isAndroid;
        
        this._cache.isAndroid = /Android/.test(this.userAgent);
        return this._cache.isAndroid;
    }
    
    /**
     * Check if the device is a mobile device
     * @returns {boolean}
     */
    isMobile() {
        if (this._cache.isMobile !== undefined) return this._cache.isMobile;
        
        // Check by screen size and user agent
        this._cache.isMobile = this.viewportWidth < 768 || 
            /Mobile|Android|iPhone/.test(this.userAgent);
        return this._cache.isMobile;
    }
    
    /**
     * Check if the device is a tablet
     * @returns {boolean}
     */
    isTablet() {
        if (this._cache.isTablet !== undefined) return this._cache.isTablet;
        
        // iPad or Android tablet
        this._cache.isTablet = this.isIPad() || 
            (/Android/.test(this.userAgent) && !/Mobile/.test(this.userAgent)) ||
            (this.viewportWidth >= 768 && this.viewportWidth < 1024);
        return this._cache.isTablet;
    }
    
    /**
     * Check if the device is a desktop
     * @returns {boolean}
     */
    isDesktop() {
        if (this._cache.isDesktop !== undefined) return this._cache.isDesktop;
        
        this._cache.isDesktop = !this.isMobile() && !this.isTablet();
        return this._cache.isDesktop;
    }
    
    // ===== DEVICE CAPABILITIES =====
    
    /**
     * Check if the device supports touch
     * @returns {boolean}
     */
    hasTouch() {
        if (this._cache.hasTouch !== undefined) return this._cache.hasTouch;
        
        this._cache.hasTouch = 'ontouchstart' in window || 
            this.maxTouchPoints > 0 || 
            window.DocumentTouch && document instanceof window.DocumentTouch;
        return this._cache.hasTouch;
    }
    
    /**
     * Check if the device supports hover
     * @returns {boolean}
     */
    hasHover() {
        if (this._cache.hasHover !== undefined) return this._cache.hasHover;
        
        this._cache.hasHover = window.matchMedia('(hover: hover)').matches;
        return this._cache.hasHover;
    }
    
    /**
     * Check if the device supports pointer (fine pointing device like mouse)
     * @returns {boolean}
     */
    hasPointer() {
        if (this._cache.hasPointer !== undefined) return this._cache.hasPointer;
        
        this._cache.hasPointer = window.matchMedia('(pointer: fine)').matches;
        return this._cache.hasPointer;
    }
    
    /**
     * Check if user prefers reduced motion
     * @returns {boolean}
     */
    prefersReducedMotion() {
        if (this._cache.prefersReducedMotion !== undefined) return this._cache.prefersReducedMotion;
        
        this._cache.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        return this._cache.prefersReducedMotion;
    }
    
    /**
     * Check if user prefers high contrast
     * @returns {boolean}
     */
    prefersHighContrast() {
        if (this._cache.prefersHighContrast !== undefined) return this._cache.prefersHighContrast;
        
        this._cache.prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
        return this._cache.prefersHighContrast;
    }
    
    /**
     * Check if user prefers dark mode
     * @returns {boolean}
     */
    prefersDarkMode() {
        if (this._cache.prefersDarkMode !== undefined) return this._cache.prefersDarkMode;
        
        this._cache.prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return this._cache.prefersDarkMode;
    }
    
    // ===== SCREEN AND VIEWPORT PROPERTIES =====
    
    /**
     * Get screen density (device pixel ratio)
     * @returns {number}
     */
    getScreenDensity() {
        return this.devicePixelRatio;
    }
    
    /**
     * Get viewport size
     * @returns {Object} {width, height}
     */
    getViewportSize() {
        return {
            width: window.innerWidth,
            height: window.innerHeight
        };
    }
    
    /**
     * Get screen size
     * @returns {Object} {width, height}
     */
    getScreenSize() {
        return {
            width: this.screenWidth,
            height: this.screenHeight
        };
    }
    
    /**
     * Check if device is in landscape orientation
     * @returns {boolean}
     */
    isLandscape() {
        return window.innerWidth > window.innerHeight;
    }
    
    /**
     * Check if device is in portrait orientation
     * @returns {boolean}
     */
    isPortrait() {
        return window.innerHeight > window.innerWidth;
    }
    
    /**
     * Get current orientation
     * @returns {string} 'landscape' or 'portrait'
     */
    getOrientation() {
        return this.isLandscape() ? 'landscape' : 'portrait';
    }
    
    // ===== BREAKPOINT DETECTION =====
    
    /**
     * Get current breakpoint based on viewport width
     * @returns {string} Breakpoint name
     */
    getCurrentBreakpoint() {
        const width = window.innerWidth;
        
        if (width < 320) return 'xs';
        if (width < 390) return 'sm';
        if (width < 428) return 'md';
        if (width < 768) return 'lg';
        if (width < 820) return 'xl';
        if (width < 1024) return '2xl';
        if (width < 1200) return '3xl';
        return '4xl';
    }
    
    /**
     * Check if viewport matches a specific breakpoint
     * @param {string} breakpoint - Breakpoint name
     * @returns {boolean}
     */
    matchesBreakpoint(breakpoint) {
        const breakpoints = {
            xs: 320,
            sm: 390,
            md: 428,
            lg: 768,
            xl: 820,
            '2xl': 1024,
            '3xl': 1200,
            '4xl': 1440
        };
        
        const width = window.innerWidth;
        const breakpointWidth = breakpoints[breakpoint];
        
        if (!breakpointWidth) {
            console.warn(`[DeviceDetection] Unknown breakpoint: ${breakpoint}`);
            return false;
        }
        
        return width >= breakpointWidth;
    }
    
    /**
     * Check if viewport is within a breakpoint range
     * @param {string} minBreakpoint - Minimum breakpoint
     * @param {string} maxBreakpoint - Maximum breakpoint (optional)
     * @returns {boolean}
     */
    isWithinBreakpointRange(minBreakpoint, maxBreakpoint = null) {
        const breakpoints = {
            xs: 320,
            sm: 390,
            md: 428,
            lg: 768,
            xl: 820,
            '2xl': 1024,
            '3xl': 1200,
            '4xl': 1440
        };
        
        const width = window.innerWidth;
        const minWidth = breakpoints[minBreakpoint];
        const maxWidth = maxBreakpoint ? breakpoints[maxBreakpoint] : Infinity;
        
        return width >= minWidth && width < maxWidth;
    }
    
    // ===== DEVICE-SPECIFIC DETECTION =====
    
    /**
     * Get specific iPhone model based on screen dimensions
     * @returns {string|null} iPhone model or null if not iPhone
     */
    getIPhoneModel() {
        if (!this.isIPhone()) return null;
        
        const { width, height } = this.getScreenSize();
        const ratio = this.devicePixelRatio;
        
        // iPhone models by screen size and pixel ratio
        const models = {
            '320x568x2': 'iPhone SE (1st gen) / 5s / 5c / 5',
            '375x667x2': 'iPhone SE (2nd/3rd gen) / 8 / 7 / 6s / 6',
            '414x736x3': 'iPhone 8 Plus / 7 Plus / 6s Plus / 6 Plus',
            '375x812x3': 'iPhone 13 mini / 12 mini / 11 Pro / XS / X',
            '390x844x3': 'iPhone 14 / 13 / 12 / 11',
            '428x926x3': 'iPhone 14 Plus / 13 Pro Max / 12 Pro Max / 11 Pro Max',
            '393x852x3': 'iPhone 14 Pro',
            '430x932x3': 'iPhone 14 Pro Max'
        };
        
        const key = `${Math.min(width, height)}x${Math.max(width, height)}x${ratio}`;
        return models[key] || 'iPhone (unknown model)';
    }
    
    /**
     * Get specific iPad model based on screen dimensions
     * @returns {string|null} iPad model or null if not iPad
     */
    getIPadModel() {
        if (!this.isIPad()) return null;
        
        const { width, height } = this.getScreenSize();
        const ratio = this.devicePixelRatio;
        
        // iPad models by screen size and pixel ratio
        const models = {
            '768x1024x2': 'iPad (9th gen) / Air (1st/2nd gen) / Mini (2nd/3rd gen)',
            '820x1180x2': 'iPad (10th gen)',
            '834x1194x2': 'iPad Pro 11" (1st/2nd/3rd gen) / Air (4th/5th gen)',
            '1024x1366x2': 'iPad Pro 12.9" (1st/2nd gen)',
            '834x1112x2': 'iPad Air (3rd gen)',
            '744x1133x2': 'iPad Mini (6th gen)',
            '1024x1366x2': 'iPad Pro 12.9" (3rd/4th/5th gen)'
        };
        
        const key = `${Math.min(width, height)}x${Math.max(width, height)}x${ratio}`;
        return models[key] || 'iPad (unknown model)';
    }
    
    // ===== RESPONSIVE STATE MANAGEMENT =====
    
    /**
     * Update responsive state and cache
     */
    updateResponsiveState() {
        // Clear cache to force re-evaluation
        this._cache = {};
        
        // Update viewport dimensions
        this.viewportWidth = window.innerWidth;
        this.viewportHeight = window.innerHeight;
        
        // Update responsive state
        this.responsiveState = {
            breakpoint: this.getCurrentBreakpoint(),
            orientation: this.getOrientation(),
            isMobile: this.isMobile(),
            isTablet: this.isTablet(),
            isDesktop: this.isDesktop(),
            hasTouch: this.hasTouch(),
            hasHover: this.hasHover(),
            timestamp: Date.now()
        };
        
        console.log('[DeviceDetection] Responsive state updated:', this.responsiveState);
    }
    
    /**
     * Setup resize listener with throttling
     */
    setupResizeListener() {
        let resizeTimeout;
        
        window.addEventListener('resize', () => {
            if (resizeTimeout) {
                clearTimeout(resizeTimeout);
            }
            
            resizeTimeout = setTimeout(() => {
                this.updateResponsiveState();
                this.dispatchResponsiveChangeEvent();
            }, 100); // Throttle to 100ms
        }, { passive: true });
        
        // Also listen for orientation change
        window.addEventListener('orientationchange', () => {
            // Delay to allow for orientation change to complete
            setTimeout(() => {
                this.updateResponsiveState();
                this.dispatchResponsiveChangeEvent();
            }, 200);
        }, { passive: true });
    }
    
    /**
     * Dispatch custom event when responsive state changes
     */
    dispatchResponsiveChangeEvent() {
        const event = new CustomEvent('responsiveStateChange', {
            detail: {
                state: this.responsiveState,
                device: this
            }
        });
        
        document.dispatchEvent(event);
        console.log('[DeviceDetection] Responsive state change event dispatched');
    }
    
    // ===== UTILITY METHODS =====
    
    /**
     * Get comprehensive device information
     * @returns {Object} Complete device information
     */
    getDeviceInfo() {
        return {
            // Device type
            isIPhone: this.isIPhone(),
            isIPad: this.isIPad(),
            isIOS: this.isIOS(),
            isAndroid: this.isAndroid(),
            isMobile: this.isMobile(),
            isTablet: this.isTablet(),
            isDesktop: this.isDesktop(),
            
            // Device models
            iPhoneModel: this.getIPhoneModel(),
            iPadModel: this.getIPadModel(),
            
            // Capabilities
            hasTouch: this.hasTouch(),
            hasHover: this.hasHover(),
            hasPointer: this.hasPointer(),
            
            // User preferences
            prefersReducedMotion: this.prefersReducedMotion(),
            prefersHighContrast: this.prefersHighContrast(),
            prefersDarkMode: this.prefersDarkMode(),
            
            // Screen properties
            screenSize: this.getScreenSize(),
            viewportSize: this.getViewportSize(),
            screenDensity: this.getScreenDensity(),
            orientation: this.getOrientation(),
            
            // Responsive state
            currentBreakpoint: this.getCurrentBreakpoint(),
            responsiveState: this.responsiveState,
            
            // Technical details
            userAgent: this.userAgent,
            platform: this.platform,
            maxTouchPoints: this.maxTouchPoints
        };
    }
    
    /**
     * Log device information to console
     */
    logDeviceInfo() {
        console.group('[DeviceDetection] Device Information');
        console.table(this.getDeviceInfo());
        console.groupEnd();
    }
}

// ===== RESPONSIVE UTILITIES =====

/**
 * Responsive Utilities Class
 * Provides helper methods for responsive adaptations
 */
class ResponsiveUtils {
    constructor(deviceDetection) {
        this.device = deviceDetection;
    }
    
    /**
     * Apply responsive styles to an element based on breakpoint
     * @param {HTMLElement} element - Target element
     * @param {Object} styles - Styles object with breakpoint keys
     */
    applyResponsiveStyles(element, styles) {
        if (!element || !styles) return;
        
        const currentBreakpoint = this.device.getCurrentBreakpoint();
        const breakpointOrder = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'];
        
        // Find the appropriate styles for current breakpoint
        let applicableStyles = {};
        
        for (const breakpoint of breakpointOrder) {
            if (styles[breakpoint] && this.device.matchesBreakpoint(breakpoint)) {
                applicableStyles = { ...applicableStyles, ...styles[breakpoint] };
            }
            
            if (breakpoint === currentBreakpoint) break;
        }
        
        // Apply styles
        Object.assign(element.style, applicableStyles);
    }
    
    /**
     * Get optimal touch target size for current device
     * @returns {number} Size in pixels
     */
    getOptimalTouchTargetSize() {
        if (this.device.isIPhone()) return 44; // Apple's minimum
        if (this.device.isIPad()) return 48;   // More comfortable for tablets
        if (this.device.isAndroid()) return 48; // Android recommendation
        return 44; // Default fallback
    }
    
    /**
     * Get optimal font size for current device
     * @param {string} size - Base size (sm, md, lg, etc.)
     * @returns {string} CSS font-size value
     */
    getOptimalFontSize(size = 'md') {
        const sizes = {
            xs: this.device.isMobile() ? '0.75rem' : '0.875rem',
            sm: this.device.isMobile() ? '0.875rem' : '1rem',
            md: this.device.isMobile() ? '1rem' : '1.125rem',
            lg: this.device.isMobile() ? '1.125rem' : '1.25rem',
            xl: this.device.isMobile() ? '1.25rem' : '1.5rem'
        };
        
        return sizes[size] || sizes.md;
    }
    
    /**
     * Check if element should use touch-optimized interactions
     * @returns {boolean}
     */
    shouldUseTouchOptimizations() {
        return this.device.hasTouch() && (this.device.isMobile() || this.device.isTablet());
    }
    
    /**
     * Get appropriate animation duration based on user preferences
     * @param {number} baseDuration - Base duration in milliseconds
     * @returns {number} Adjusted duration
     */
    getAnimationDuration(baseDuration = 300) {
        if (this.device.prefersReducedMotion()) return 0;
        
        // Slightly faster animations on mobile for better perceived performance
        if (this.device.isMobile()) return baseDuration * 0.8;
        
        return baseDuration;
    }
}

// ===== INITIALIZATION AND EXPORT =====

// Create global instances
let deviceDetection;
let responsiveUtils;

/**
 * Initialize device detection system
 */
function initializeDeviceDetection() {
    if (deviceDetection) {
        console.warn('[DeviceDetection] Already initialized');
        return;
    }
    
    try {
        deviceDetection = new DeviceDetection();
        responsiveUtils = new ResponsiveUtils(deviceDetection);
        
        // Expose to global scope
        window.DeviceDetection = deviceDetection;
        window.ResponsiveUtils = responsiveUtils;
        
        // Log device info in development
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            deviceDetection.logDeviceInfo();
        }
        
        console.log('[DeviceDetection] System initialized successfully');
        
        // Dispatch initialization event
        const event = new CustomEvent('deviceDetectionReady', {
            detail: { deviceDetection, responsiveUtils }
        });
        document.dispatchEvent(event);
        
    } catch (error) {
        console.error('[DeviceDetection] Initialization failed:', error);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDeviceDetection);
} else {
    initializeDeviceDetection();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { DeviceDetection, ResponsiveUtils, initializeDeviceDetection };
}

// Export classes for direct usage
window.DeviceDetectionClass = DeviceDetection;
window.ResponsiveUtilsClass = ResponsiveUtils;