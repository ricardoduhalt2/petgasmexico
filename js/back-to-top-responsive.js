/**
 * Responsive Back-to-Top Button Implementation
 * Task 6.1 & 6.2: Create responsive back-to-top button with touch interactions
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 9.4
 */

(function() {
    'use strict';
    
    console.log('[BackToTop Responsive] Initializing responsive back-to-top button...');
    
    // Configuration
    const config = {
        scrollThreshold: 300,
        animationDuration: 800,
        checkInterval: 16, // ~60fps
        buttonId: 'backToTopBtn',
        visibleClass: 'visible',
        hiddenClass: 'hidden',
        pulseClass: 'pulse'
    };
    
    // State management
    const state = {
        isVisible: false,
        isAnimating: false,
        button: null,
        scrollTimeout: null,
        lastScrollTop: 0
    };
    
    // Device detection utilities
    const device = {
        isMobile: () => window.innerWidth < 768,
        isTablet: () => window.innerWidth >= 768 && window.innerWidth < 1024,
        isDesktop: () => window.innerWidth >= 1024,
        hasTouch: () => 'ontouchstart' in window || navigator.maxTouchPoints > 0,
        prefersReducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        supportsHover: () => window.matchMedia('(hover: hover)').matches
    };
    
    /**
     * Initialize the back-to-top button
     */
    function init() {
        console.log('[BackToTop Responsive] Starting initialization...');
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', createButton);
        } else {
            createButton();
        }
    }
    
    /**
     * Create or find the back-to-top button
     */
    function createButton() {
        console.log('[BackToTop Responsive] Creating/finding button...');
        
        // Try to find existing button
        state.button = document.getElementById(config.buttonId) ||
                      document.querySelector('.back-to-top-btn') ||
                      document.querySelector('.back-to-top');
        
        if (!state.button) {
            console.log('[BackToTop Responsive] Creating new button...');
            state.button = document.createElement('button');
            state.button.id = config.buttonId;
            state.button.className = 'back-to-top-btn';
            state.button.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i>';
            
            // Set accessibility attributes
            state.button.setAttribute('aria-label', 'Volver al inicio de la página');
            state.button.setAttribute('title', 'Volver arriba');
            state.button.setAttribute('aria-hidden', 'true');
            
            // Add to document
            document.body.appendChild(state.button);
            console.log('[BackToTop Responsive] Button created and added to DOM');
        } else {
            console.log('[BackToTop Responsive] Using existing button');
        }
        
        setupButton();
    }
    
    /**
     * Setup button functionality and event listeners
     */
    function setupButton() {
        console.log('[BackToTop Responsive] Setting up button functionality...');
        
        // Remove existing event listeners to prevent duplicates
        const newButton = state.button.cloneNode(true);
        state.button.parentNode.replaceChild(newButton, state.button);
        state.button = newButton;
        
        // Add event listeners
        setupEventListeners();
        
        // Setup scroll monitoring
        setupScrollMonitoring();
        
        // Initial visibility check
        checkScrollPosition();
        
        // Setup responsive behavior
        setupResponsiveBehavior();
        
        console.log('[BackToTop Responsive] Button setup complete');
    }
    
    /**
     * Setup all event listeners
     */
    function setupEventListeners() {
        // Click event
        state.button.addEventListener('click', handleClick, { passive: false });
        
        // Keyboard events for accessibility
        state.button.addEventListener('keydown', handleKeydown, { passive: false });
        
        // Touch events for mobile
        if (device.hasTouch()) {
            state.button.addEventListener('touchstart', handleTouchStart, { passive: true });
            state.button.addEventListener('touchend', handleTouchEnd, { passive: true });
        }
        
        // Mouse events for desktop (only if hover is supported)
        if (device.supportsHover()) {
            state.button.addEventListener('mouseenter', handleMouseEnter);
            state.button.addEventListener('mouseleave', handleMouseLeave);
        }
        
        // Focus events for accessibility
        state.button.addEventListener('focus', handleFocus);
        state.button.addEventListener('blur', handleBlur);
    }
    
    /**
     * Setup scroll monitoring with throttling
     */
    function setupScrollMonitoring() {
        function throttledScrollHandler() {
            if (state.scrollTimeout) {
                clearTimeout(state.scrollTimeout);
            }
            
            state.scrollTimeout = setTimeout(() => {
                checkScrollPosition();
            }, config.checkInterval);
        }
        
        window.addEventListener('scroll', throttledScrollHandler, { passive: true });
        
        // Also monitor resize events
        window.addEventListener('resize', () => {
            setTimeout(checkScrollPosition, 100);
        }, { passive: true });
    }
    
    /**
     * Setup responsive behavior based on device type
     */
    function setupResponsiveBehavior() {
        // Add device-specific classes
        if (device.isMobile()) {
            state.button.classList.add('mobile');
        } else if (device.isTablet()) {
            state.button.classList.add('tablet');
        } else {
            state.button.classList.add('desktop');
        }
        
        // Add touch capability class
        if (device.hasTouch()) {
            state.button.classList.add('touch-device');
        }
        
        // Add hover capability class
        if (device.supportsHover()) {
            state.button.classList.add('hover-device');
        }
    }
    
    /**
     * Check scroll position and show/hide button accordingly
     */
    function checkScrollPosition() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
        const shouldShow = scrollTop > config.scrollThreshold;
        
        if (shouldShow && !state.isVisible) {
            showButton();
        } else if (!shouldShow && state.isVisible) {
            hideButton();
        }
        
        state.lastScrollTop = scrollTop;
    }
    
    /**
     * Show the button with animation
     */
    function showButton() {
        if (state.isVisible) return;
        
        console.log('[BackToTop Responsive] Showing button');
        
        state.isVisible = true;
        state.button.classList.add(config.visibleClass);
        state.button.classList.remove(config.hiddenClass);
        state.button.setAttribute('aria-hidden', 'false');
        
        // Add pulse effect after a delay
        setTimeout(() => {
            if (state.isVisible) {
                state.button.classList.add(config.pulseClass);
                setTimeout(() => {
                    state.button.classList.remove(config.pulseClass);
                }, 2000);
            }
        }, 500);
    }
    
    /**
     * Hide the button with animation
     */
    function hideButton() {
        if (!state.isVisible) return;
        
        console.log('[BackToTop Responsive] Hiding button');
        
        state.isVisible = false;
        state.button.classList.remove(config.visibleClass);
        state.button.classList.add(config.hiddenClass);
        state.button.setAttribute('aria-hidden', 'true');
        state.button.classList.remove(config.pulseClass);
    }
    
    /**
     * Handle button click events
     */
    function handleClick(event) {
        event.preventDefault();
        event.stopPropagation();
        
        if (state.isAnimating) {
            console.log('[BackToTop Responsive] Animation in progress, ignoring click');
            return;
        }
        
        console.log('[BackToTop Responsive] Button clicked, scrolling to top');
        
        // Add click feedback
        addClickFeedback();
        
        // Scroll to top
        scrollToTop();
    }
    
    /**
     * Handle keyboard events for accessibility
     */
    function handleKeydown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleClick(event);
        }
    }
    
    /**
     * Handle touch start for mobile feedback
     */
    function handleTouchStart(event) {
        if (state.isVisible) {
            state.button.style.transform = state.button.style.transform.replace('scale(1)', 'scale(0.95)');
        }
    }
    
    /**
     * Handle touch end for mobile feedback
     */
    function handleTouchEnd(event) {
        if (state.isVisible) {
            setTimeout(() => {
                state.button.style.transform = state.button.style.transform.replace('scale(0.95)', 'scale(1)');
            }, 100);
        }
    }
    
    /**
     * Handle mouse enter for desktop hover effects
     */
    function handleMouseEnter() {
        if (state.isVisible && !state.isAnimating && device.supportsHover()) {
            state.button.style.transform = 'translateY(-2px) scale(1.05)';\n            state.button.style.boxShadow = '0 8px 30px rgba(17, 145, 75, 0.4)';\n        }\n    }\n    \n    /**\n     * Handle mouse leave for desktop hover effects\n     */\n    function handleMouseLeave() {\n        if (state.isVisible && !state.isAnimating && device.supportsHover()) {\n            state.button.style.transform = 'translateY(0) scale(1)';\n            state.button.style.boxShadow = '0 4px 20px rgba(17, 145, 75, 0.3)';\n        }\n    }\n    \n    /**\n     * Handle focus for accessibility\n     */\n    function handleFocus() {\n        if (state.isVisible) {\n            state.button.style.outline = '2px solid rgba(255, 255, 255, 0.8)';\n            state.button.style.outlineOffset = '3px';\n        }\n    }\n    \n    /**\n     * Handle blur for accessibility\n     */\n    function handleBlur() {\n        state.button.style.outline = 'none';\n        state.button.style.outlineOffset = '0';\n    }\n    \n    /**\n     * Add visual click feedback\n     */\n    function addClickFeedback() {\n        state.button.classList.add('clicked');\n        setTimeout(() => {\n            state.button.classList.remove('clicked');\n        }, 200);\n    }\n    \n    /**\n     * Scroll to top with smooth animation and fallbacks\n     */\n    function scrollToTop() {\n        if (state.isAnimating) return;\n        \n        state.isAnimating = true;\n        \n        // Try modern smooth scroll first\n        if (supportsModernScroll() && !device.prefersReducedMotion()) {\n            try {\n                window.scrollTo({\n                    top: 0,\n                    left: 0,\n                    behavior: 'smooth'\n                });\n                \n                // Monitor completion\n                monitorScrollCompletion();\n                return;\n            } catch (error) {\n                console.warn('[BackToTop Responsive] Modern scroll failed:', error);\n            }\n        }\n        \n        // Fallback to custom animation\n        console.log('[BackToTop Responsive] Using fallback scroll animation');\n        animateScrollFallback();\n    }\n    \n    /**\n     * Check if browser supports modern smooth scroll\n     */\n    function supportsModernScroll() {\n        return 'scrollBehavior' in document.documentElement.style;\n    }\n    \n    /**\n     * Monitor scroll completion for modern scroll\n     */\n    function monitorScrollCompletion() {\n        let checkCount = 0;\n        const maxChecks = 100;\n        \n        function checkCompletion() {\n            checkCount++;\n            const currentScroll = window.pageYOffset || document.documentElement.scrollTop || 0;\n            \n            if (currentScroll <= 5 || checkCount >= maxChecks) {\n                state.isAnimating = false;\n                console.log('[BackToTop Responsive] Modern scroll completed');\n                \n                // Ensure we're at the very top\n                if (currentScroll > 0) {\n                    window.scrollTo(0, 0);\n                }\n                return;\n            }\n            \n            setTimeout(checkCompletion, 50);\n        }\n        \n        setTimeout(checkCompletion, 100);\n    }\n    \n    /**\n     * Fallback scroll animation using requestAnimationFrame\n     */\n    function animateScrollFallback() {\n        const startPosition = window.pageYOffset || document.documentElement.scrollTop || 0;\n        const startTime = performance.now();\n        const duration = device.prefersReducedMotion() ? 300 : config.animationDuration;\n        \n        // Easing function for smooth animation\n        function easeInOutCubic(t) {\n            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;\n        }\n        \n        function animateStep(currentTime) {\n            const timeElapsed = currentTime - startTime;\n            const progress = Math.min(timeElapsed / duration, 1);\n            const easedProgress = easeInOutCubic(progress);\n            \n            const currentPosition = startPosition * (1 - easedProgress);\n            \n            try {\n                window.scrollTo(0, Math.max(0, currentPosition));\n            } catch (error) {\n                console.error('[BackToTop Responsive] Scroll error:', error);\n                state.isAnimating = false;\n                return;\n            }\n            \n            if (progress < 1 && currentPosition > 1) {\n                requestAnimationFrame(animateStep);\n            } else {\n                // Ensure we're at the top\n                window.scrollTo(0, 0);\n                state.isAnimating = false;\n                console.log('[BackToTop Responsive] Fallback scroll completed');\n            }\n        }\n        \n        requestAnimationFrame(animateStep);\n    }\n    \n    /**\n     * Handle page visibility changes\n     */\n    function handleVisibilityChange() {\n        if (!document.hidden && state.button) {\n            setTimeout(checkScrollPosition, 100);\n        }\n    }\n    \n    /**\n     * Handle orientation changes on mobile devices\n     */\n    function handleOrientationChange() {\n        setTimeout(() => {\n            setupResponsiveBehavior();\n            checkScrollPosition();\n        }, 300);\n    }\n    \n    /**\n     * Cleanup function\n     */\n    function cleanup() {\n        if (state.scrollTimeout) {\n            clearTimeout(state.scrollTimeout);\n        }\n        \n        if (state.button && state.button.parentNode) {\n            state.button.parentNode.removeChild(state.button);\n        }\n        \n        console.log('[BackToTop Responsive] Cleanup completed');\n    }\n    \n    // Setup additional event listeners\n    document.addEventListener('visibilitychange', handleVisibilityChange);\n    window.addEventListener('orientationchange', handleOrientationChange);\n    window.addEventListener('beforeunload', cleanup);\n    \n    // Expose public API\n    window.BackToTopResponsive = {\n        init: init,\n        show: showButton,\n        hide: hideButton,\n        scrollToTop: scrollToTop,\n        cleanup: cleanup,\n        getState: () => ({ ...state }),\n        getConfig: () => ({ ...config })\n    };\n    \n    // Auto-initialize\n    init();\n    \n    console.log('[BackToTop Responsive] Script loaded and initialized');\n    \n})();"