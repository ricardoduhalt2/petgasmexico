// Enhanced Slider functionality with Touch Gesture Support
class ModernSlider {
    constructor() {
        console.log('[Slider] Initializing Modern Slider with Touch Support...');
        
        // Find slider element with multiple selectors
        this.slider = document.querySelector('.modern-slider') || 
                     document.querySelector('.slider-section') ||
                     document.querySelector('[class*="slider"]');
        
        if (!this.slider) {
            console.error('[Slider] No slider element found');
            return;
        }
        
        console.log('[Slider] Slider element found:', this.slider);
        
        // Find slider components with fallbacks
        this.sliderTrack = this.slider.querySelector('.slider-track') || 
                          this.slider.querySelector('.slider-container') ||
                          this.slider.querySelector('[class*="track"]');
        
        this.slides = Array.from(this.slider.querySelectorAll('.slide') || []);
        this.prevBtn = this.slider.querySelector('.slider-control.prev') || 
                      this.slider.querySelector('.prev') ||
                      this.slider.querySelector('[class*="prev"]');
        
        this.nextBtn = this.slider.querySelector('.slider-control.next') || 
                      this.slider.querySelector('.next') ||
                      this.slider.querySelector('[class*="next"]');
        
        this.dots = Array.from(this.slider.querySelectorAll('.pagination-dot') || 
                              this.slider.querySelectorAll('[class*="dot"]') || []);
        
        console.log('[Slider] Components found:', {
            track: !!this.sliderTrack,
            slides: this.slides.length,
            prevBtn: !!this.prevBtn,
            nextBtn: !!this.nextBtn,
            dots: this.dots.length
        });
        
        // Slider state
        this.currentSlide = 0;
        this.slideInterval = null;
        this.slideIntervalTime = 5000; // 5 seconds
        this.isTransitioning = false;
        this.isAutoplayEnabled = true;
        this.userInteractionTimeout = null;
        this.userInteractionDelay = 3000; // Resume autoplay after 3 seconds of inactivity
        
        // Touch gesture properties
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        this.touchStartTime = 0;
        this.touchMoved = false;
        this.minSwipeDistance = 50;
        this.maxSwipeTime = 300;
        this.swipeThreshold = 0.3; // 30% of slider width
        
        // Device detection
        this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        this.hasHapticFeedback = 'vibrate' in navigator;
        this.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        
        console.log('[Slider] Device capabilities:', {
            touch: this.isTouchDevice,
            haptic: this.hasHapticFeedback,
            iOS: this.isIOS
        });
        
        // Initialize if there are slides
        if (this.slides.length > 0) {
            this.setupSlides();
            this.init();
            this.optimizeForCurrentViewport();
            console.log('[Slider] Slider initialized successfully with', this.slides.length, 'slides');
        } else {
            console.error('[Slider] No slides found in the slider');
        }
    }
    
    // Setup initial slide states
    setupSlides() {
        console.log('[Slider] Setting up slides...');
        
        this.slides.forEach((slide, index) => {
            // Remove any existing classes
            slide.classList.remove('active', 'prev', 'next');
            
            // Set initial positions
            if (index === 0) {
                slide.classList.add('active');
                slide.style.opacity = '1';
                slide.style.transform = 'translateX(0)';
                slide.style.zIndex = '2';
            } else {
                slide.style.opacity = '0';
                slide.style.transform = 'translateX(100%)';
                slide.style.zIndex = '1';
            }
            
            // Ensure slides are positioned correctly
            slide.style.position = 'absolute';
            slide.style.top = '0';
            slide.style.left = '0';
            slide.style.width = '100%';
            slide.style.height = '100%';
            slide.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        // Update dots
        this.updateDots();
    }
    
    // Initialize slider
    init() {
        console.log('[Slider] Initializing event listeners and functionality...');
        
        // Set up navigation button event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('[Slider] Previous button clicked');
                this.prevSlide();
            });
            console.log('[Slider] Previous button listener added');
        } else {
            console.warn('[Slider] Previous button not found');
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('[Slider] Next button clicked');
                this.nextSlide();
            });
            console.log('[Slider] Next button listener added');
        } else {
            console.warn('[Slider] Next button not found');
        }
        
        // Set up dot navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('[Slider] Dot', index, 'clicked');
                this.goToSlide(index);
            });
        });
        console.log('[Slider] Dot navigation listeners added:', this.dots.length, 'dots');
        
        // Set up touch events for mobile
        this.setupTouchEvents();
        
        // Set up keyboard navigation
        this.setupKeyboardNavigation();
        
        // Set up enhanced interactions
        this.enhanceSliderInteractions();
        
        // Start autoplay if enabled
        if (this.isAutoplayEnabled) {
            this.startAutoplay();
        }
        
        // Handle window resize
        window.addEventListener('resize', () => this.handleResize());
        
        // Handle visibility changes
        document.addEventListener('visibilitychange', () => this.handleVisibilityChange());
        
        console.log('[Slider] Initialization complete');
    }
    
    // Go to specific slide
    goToSlide(index) {
        if (this.isTransitioning) {
            console.log('[Slider] Transition in progress, ignoring request');
            return;
        }
        
        // Normalize index
        const targetIndex = (index + this.slides.length) % this.slides.length;
        
        // Don't do anything if we're already on this slide
        if (targetIndex === this.currentSlide) {
            console.log('[Slider] Already on slide', targetIndex);
            return;
        }
        
        console.log('[Slider] Transitioning from slide', this.currentSlide, 'to slide', targetIndex);
        
        this.isTransitioning = true;
        const prevIndex = this.currentSlide;
        this.currentSlide = targetIndex;
        
        // Animate slides
        this.animateSlides(prevIndex, this.currentSlide);
        
        // Update dots
        this.updateDots();
        
        // Reset transition timer
        setTimeout(() => {
            this.isTransitioning = false;
            console.log('[Slider] Transition completed');
        }, 700);
    }
    
    // Optimized slide animation for 60fps performance
    animateSlides(prevIndex, newIndex) {
        console.log('[Slider] Animating from slide', prevIndex, 'to slide', newIndex);
        
        const prevSlide = this.slides[prevIndex];
        const newSlide = this.slides[newIndex];
        
        // Use requestAnimationFrame for smooth 60fps animations
        requestAnimationFrame(() => {
            // Prepare slides for GPU-accelerated animation
            this.prepareSlideForAnimation(newSlide);
            this.prepareSlideForAnimation(prevSlide);
            
            // Set up the new slide
            newSlide.style.zIndex = '2';
            newSlide.style.opacity = '0';
            
            // Determine direction
            const isForward = newIndex > prevIndex || (prevIndex === this.slides.length - 1 && newIndex === 0);
            
            // Use transform3d for hardware acceleration
            if (isForward) {
                newSlide.style.transform = 'translate3d(100%, 0, 0)';
            } else {
                newSlide.style.transform = 'translate3d(-100%, 0, 0)';
            }
            
            // Force reflow
            newSlide.offsetHeight;
            
            // Start animation with next frame
            requestAnimationFrame(() => {
                // Animate new slide in
                newSlide.style.opacity = '1';
                newSlide.style.transform = 'translate3d(0, 0, 0)';
                newSlide.classList.add('active');
                
                // Animate previous slide out
                prevSlide.classList.remove('active');
                prevSlide.style.zIndex = '1';
                
                if (isForward) {
                    prevSlide.style.transform = 'translate3d(-100%, 0, 0)';
                } else {
                    prevSlide.style.transform = 'translate3d(100%, 0, 0)';
                }
                
                // Hide other slides efficiently
                this.hideInactiveSlides(prevIndex, newIndex);
                
                // Lazy load content for the new slide
                this.lazyLoadSlideContent(newIndex);
                
                // Preload adjacent slides
                this.preloadAdjacentSlides(newIndex);
            });
            
            // Clean up after animation completes
            setTimeout(() => {
                this.cleanupAfterAnimation(prevSlide);
            }, 650); // Slightly longer than CSS transition
        });
    }
    
    // Prepare slide for GPU-accelerated animation
    prepareSlideForAnimation(slide) {
        // Force GPU layer creation
        slide.style.willChange = 'transform, opacity';
        slide.style.backfaceVisibility = 'hidden';
        slide.style.perspective = '1000px';
    }
    
    // Hide inactive slides efficiently
    hideInactiveSlides(prevIndex, newIndex) {
        this.slides.forEach((slide, index) => {
            if (index !== prevIndex && index !== newIndex) {
                // Use transform3d for hardware acceleration
                slide.style.transform = 'translate3d(100%, 0, 0)';
                slide.style.opacity = '0';
                slide.style.zIndex = '1';
                slide.classList.remove('active');
                
                // Remove will-change to free up GPU memory
                slide.style.willChange = 'auto';
            }
        });
    }
    
    // Clean up after animation
    cleanupAfterAnimation(slide) {
        slide.style.opacity = '0';
        slide.style.willChange = 'auto';
        slide.style.backfaceVisibility = 'visible';
        slide.style.perspective = 'none';
    }
    
    // Lazy load slide content
    lazyLoadSlideContent(slideIndex) {
        const slide = this.slides[slideIndex];
        if (!slide) return;
        
        // Find images that need lazy loading
        const lazyImages = slide.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            if (img.dataset.src && !img.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                
                // Add loading animation
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                console.log('[Slider] Lazy loaded image for slide', slideIndex);
            }
        });
        
        // Load background images
        this.lazyLoadBackgroundImages(slide);
    }
    
    // Lazy load background images
    lazyLoadBackgroundImages(slide) {
        if (slide.dataset.bgSrc && !slide.dataset.bgLoaded) {
            const img = new Image();
            img.onload = () => {
                slide.style.backgroundImage = `url(${slide.dataset.bgSrc})`;
                slide.dataset.bgLoaded = 'true';
                console.log('[Slider] Background image loaded for slide');
            };
            img.src = slide.dataset.bgSrc;
        }
    }
    
    // Preload adjacent slides for better performance
    preloadAdjacentSlides(currentIndex) {
        const nextIndex = (currentIndex + 1) % this.slides.length;
        const prevIndex = (currentIndex - 1 + this.slides.length) % this.slides.length;
        
        // Preload next slide
        setTimeout(() => {
            this.lazyLoadSlideContent(nextIndex);
        }, 100);
        
        // Preload previous slide
        setTimeout(() => {
            this.lazyLoadSlideContent(prevIndex);
        }, 200);
    }
    
    // Update navigation dots
    updateDots() {
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
        
        // Update ARIA attributes
        this.updateAriaAttributes();
    }
    
    // Update ARIA attributes for accessibility
    updateAriaAttributes() {
        // Update slide ARIA attributes
        this.slides.forEach((slide, index) => {
            slide.setAttribute('aria-hidden', index !== this.currentSlide);
            if (index === this.currentSlide) {
                slide.setAttribute('aria-current', 'true');
            } else {
                slide.removeAttribute('aria-current');
            }
        });
        
        // Update dot ARIA attributes
        this.dots.forEach((dot, index) => {
            dot.setAttribute('aria-pressed', index === this.currentSlide);
        });
        
        // Update slider ARIA live region
        this.slider.setAttribute('aria-live', 'polite');
        this.slider.setAttribute('aria-atomic', 'true');
    }
    
    // Go to next slide
    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }
    
    // Go to previous slide
    prevSlide() {
        this.goToSlide(this.currentSlide - 1);
    }
    
    // Enhanced touch events setup with gesture detection
    setupTouchEvents() {
        if (!this.isTouchDevice) {
            console.log('[Slider] Touch device not detected, skipping touch events');
            return;
        }
        
        console.log('[Slider] Setting up enhanced touch gesture support...');
        
        // Use the slider container for touch events to capture the full area
        const touchTarget = this.sliderTrack || this.slider;
        
        // Touch start event
        touchTarget.addEventListener('touchstart', (e) => {
            this.handleTouchStart(e);
        }, { passive: true });
        
        // Touch move event
        touchTarget.addEventListener('touchmove', (e) => {
            this.handleTouchMove(e);
        }, { passive: false });
        
        // Touch end event
        touchTarget.addEventListener('touchend', (e) => {
            this.handleTouchEnd(e);
        }, { passive: true });
        
        // Touch cancel event (for when touch is interrupted)
        touchTarget.addEventListener('touchcancel', (e) => {
            this.handleTouchCancel(e);
        }, { passive: true });
        
        console.log('[Slider] Touch events setup complete');
    }
    
    // Handle touch start
    handleTouchStart(e) {
        if (this.isTransitioning) return;
        
        const touch = e.touches[0];
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
        this.touchStartTime = Date.now();
        this.touchMoved = false;
        
        // Pause autoplay on touch interaction
        this.pauseAutoplayOnInteraction();
        
        console.log('[Slider] Touch start at:', this.touchStartX, this.touchStartY);
    }
    
    // Handle touch move
    handleTouchMove(e) {
        if (!this.touchStartX || this.isTransitioning) return;
        
        const touch = e.touches[0];
        this.touchEndX = touch.clientX;
        this.touchEndY = touch.clientY;
        
        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;
        
        // Check if this is a horizontal swipe (not vertical scroll)
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
            // Prevent default scrolling for horizontal swipes
            e.preventDefault();
            this.touchMoved = true;
            
            // Optional: Add visual feedback during swipe
            this.updateSwipeVisualFeedback(deltaX);
        }
    }
    
    // Handle touch end
    handleTouchEnd(e) {
        if (!this.touchStartX) return;
        
        const touchDuration = Date.now() - this.touchStartTime;
        const deltaX = this.touchEndX - this.touchStartX;
        const deltaY = this.touchEndY - this.touchStartY;
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);
        
        console.log('[Slider] Touch end - deltaX:', deltaX, 'deltaY:', deltaY, 'duration:', touchDuration);
        
        // Reset visual feedback
        this.clearSwipeVisualFeedback();
        
        // Determine if this was a valid swipe gesture
        const isHorizontalSwipe = absDeltaX > absDeltaY;
        const isValidDistance = absDeltaX >= this.minSwipeDistance;
        const isValidSpeed = touchDuration <= this.maxSwipeTime;
        const isValidThreshold = absDeltaX >= (this.slider.offsetWidth * this.swipeThreshold);
        
        if (isHorizontalSwipe && (isValidDistance || isValidThreshold) && isValidSpeed) {
            // Trigger haptic feedback
            this.triggerHapticFeedback();
            
            // Determine swipe direction and navigate
            if (deltaX > 0) {
                console.log('[Slider] Swipe right detected - going to previous slide');
                this.prevSlide();
            } else {
                console.log('[Slider] Swipe left detected - going to next slide');
                this.nextSlide();
            }
        } else if (!this.touchMoved) {
            // Handle tap on slider (could be used for play/pause)
            this.handleSliderTap(e);
        }
        
        // Reset touch properties
        this.resetTouchProperties();
        
        // Schedule autoplay resume
        this.scheduleAutoplayResume();
    }
    
    // Handle touch cancel
    handleTouchCancel(e) {
        console.log('[Slider] Touch cancelled');
        this.clearSwipeVisualFeedback();
        this.resetTouchProperties();
        this.scheduleAutoplayResume();
    }
    
    // Reset touch properties
    resetTouchProperties() {
        this.touchStartX = 0;
        this.touchStartY = 0;
        this.touchEndX = 0;
        this.touchEndY = 0;
        this.touchStartTime = 0;
        this.touchMoved = false;
    }
    
    // Trigger haptic feedback for compatible devices
    triggerHapticFeedback() {
        if (!this.hasHapticFeedback) return;
        
        try {
            // Light haptic feedback for slide navigation
            if (this.isIOS && window.DeviceMotionEvent) {
                // iOS devices - use subtle vibration
                navigator.vibrate(10);
            } else if (navigator.vibrate) {
                // Android devices - use light vibration
                navigator.vibrate(15);
            }
            console.log('[Slider] Haptic feedback triggered');
        } catch (error) {
            console.warn('[Slider] Haptic feedback failed:', error);
        }
    }
    
    // Handle slider tap (for play/pause functionality)
    handleSliderTap(e) {
        // Optional: Implement tap to pause/play functionality
        console.log('[Slider] Slider tapped');
        
        // You could implement pause/play on tap here
        // For now, we'll just log it
    }
    
    // Update visual feedback during swipe (optional)
    updateSwipeVisualFeedback(deltaX) {
        // Optional: Add visual feedback during swipe
        // This could show a preview of the next/previous slide
        // For now, we'll keep it simple
    }
    
    // Clear visual feedback
    clearSwipeVisualFeedback() {
        // Clear any visual feedback applied during swipe
    }
    
    // Pause autoplay on user interaction
    pauseAutoplayOnInteraction() {
        this.pauseAutoplay();
        
        // Clear any existing timeout
        if (this.userInteractionTimeout) {
            clearTimeout(this.userInteractionTimeout);
            this.userInteractionTimeout = null;
        }
        
        console.log('[Slider] Autoplay paused due to user interaction');
    }
    
    // Schedule autoplay resume after user inactivity
    scheduleAutoplayResume() {
        // Clear any existing timeout
        if (this.userInteractionTimeout) {
            clearTimeout(this.userInteractionTimeout);
        }
        
        // Schedule autoplay resume
        this.userInteractionTimeout = setTimeout(() => {
            if (this.isAutoplayEnabled) {
                this.startAutoplay();
                console.log('[Slider] Autoplay resumed after user inactivity');
            }
        }, this.userInteractionDelay);
        
        console.log('[Slider] Autoplay resume scheduled in', this.userInteractionDelay, 'ms');
    }
    
    // Set up keyboard navigation
    setupKeyboardNavigation() {
        // Make slider focusable
        this.slider.setAttribute('tabindex', '0');
        this.slider.setAttribute('role', 'region');
        this.slider.setAttribute('aria-label', 'Image slider');
        
        // Add keyboard event listener
        this.slider.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // Make controls focusable and add ARIA labels
        if (this.prevBtn) {
            this.prevBtn.setAttribute('aria-label', 'Previous slide');
            this.prevBtn.setAttribute('tabindex', '0');
        }
        
        if (this.nextBtn) {
            this.nextBtn.setAttribute('aria-label', 'Next slide');
            this.nextBtn.setAttribute('tabindex', '0');
        }
        
        // Make dots focusable and add ARIA labels
        this.dots.forEach((dot, index) => {
            dot.setAttribute('role', 'button');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.setAttribute('tabindex', '0');
            
            // Add keyboard support for dots
            dot.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.goToSlide(index);
                }
            });
        });
        
        // Update ARIA attributes when slide changes
        this.updateAriaAttributes();
    }
    
    // Detener autoplay
    stopAutoplay() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
    
    // Pausar autoplay
    pauseAutoplay() {
        this.stopAutoplay();
    }
    
    // Reiniciar autoplay
    restartAutoplay() {
        this.pauseAutoplay();
        this.startAutoplay();
    }
    
    // Handle window resize with debouncing for performance
    handleResize() {
        // Debounce resize events for better performance
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.updateSliderLayout();
            this.optimizeForCurrentViewport();
        }, 150);
    }
    
    // Update slider layout on resize
    updateSliderLayout() {
        // Recalculate slider dimensions
        const sliderRect = this.slider.getBoundingClientRect();
        
        // Update swipe threshold based on new width
        this.swipeThreshold = sliderRect.width * 0.3;
        
        // Ensure current slide is properly positioned
        this.slides.forEach((slide, index) => {
            if (index === this.currentSlide) {
                slide.style.transform = 'translate3d(0, 0, 0)';
                slide.style.opacity = '1';
            } else {
                slide.style.transform = 'translate3d(100%, 0, 0)';
                slide.style.opacity = '0';
            }
        });
        
        console.log('[Slider] Layout updated for new viewport size');
    }
    
    // Optimize slider for current viewport
    optimizeForCurrentViewport() {
        const width = window.innerWidth;
        
        // Adjust autoplay timing based on device
        if (width < 768) {
            // Mobile: Slower autoplay for better readability
            this.slideIntervalTime = 6000;
        } else if (width < 1024) {
            // Tablet: Medium timing
            this.slideIntervalTime = 5500;
        } else {
            // Desktop: Standard timing
            this.slideIntervalTime = 5000;
        }
        
        // Restart autoplay with new timing if it was running
        if (this.slideInterval) {
            this.startAutoplay();
        }
        
        console.log('[Slider] Optimized for viewport:', width, 'px, timing:', this.slideIntervalTime, 'ms');
    }
    
    // Handle keyboard navigation
    handleKeyDown(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.prevSlide();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.nextSlide();
        } else if (e.key === 'Home') {
            e.preventDefault();
            this.goToSlide(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            this.goToSlide(this.slides.length - 1);
        } else if (e.key >= '1' && e.key <= '9') {
            const slideIndex = parseInt(e.key) - 1;
            if (slideIndex < this.slides.length) {
                e.preventDefault();
                this.goToSlide(slideIndex);
            }
        }
    }
    
    // Handle tab visibility changes
    handleVisibilityChange() {
        if (document.hidden) {
            this.pauseAutoplay();
        } else {
            this.startAutoplay();
        }
    }

    // Update slide position
    updateSliderPosition() {
        // Update track position
        const slideWidth = 100 / this.slides.length;
        this.sliderTrack.style.transform = `translateX(-${this.currentSlide * slideWidth}%)`;
    }

    // Enhanced autoplay with intelligent pause/resume
    startAutoplay() {
        this.pauseAutoplay();

        if (this.slides.length > 1 && this.isAutoplayEnabled) {
            this.slideInterval = setInterval(() => {
                // Only advance if not transitioning and page is visible
                if (!this.isTransitioning && !document.hidden) {
                    this.nextSlide();
                }
            }, this.slideIntervalTime);
            
            console.log('[Slider] Autoplay started with', this.slideIntervalTime, 'ms interval');
        }
    }
    
    // Enhanced initialization with better event handling
    enhanceSliderInteractions() {
        // Add mouse/pointer events for desktop
        if (!this.isTouchDevice) {
            this.setupMouseEvents();
        }
        
        // Add intersection observer for performance
        this.setupIntersectionObserver();
        
        // Add focus management for accessibility
        this.setupFocusManagement();
        
        // Add keyboard shortcuts
        this.setupKeyboardShortcuts();
    }
    
    // Setup mouse events for desktop
    setupMouseEvents() {
        this.slider.addEventListener('mouseenter', () => {
            this.pauseAutoplayOnInteraction();
        });
        
        this.slider.addEventListener('mouseleave', () => {
            this.scheduleAutoplayResume();
        });
        
        // Add wheel event for horizontal scrolling
        this.slider.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
                e.preventDefault();
                
                if (e.deltaX > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
                
                this.pauseAutoplayOnInteraction();
                this.scheduleAutoplayResume();
            }
        }, { passive: false });
    }
    
    // Setup intersection observer for performance optimization
    setupIntersectionObserver() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        // Slider is visible, resume autoplay if enabled
                        if (this.isAutoplayEnabled && !this.slideInterval) {
                            this.startAutoplay();
                        }
                    } else {
                        // Slider is not visible, pause autoplay
                        this.pauseAutoplay();
                    }
                });
            }, {
                threshold: 0.5 // Trigger when 50% of slider is visible
            });
            
            observer.observe(this.slider);
            console.log('[Slider] Intersection observer setup complete');
        }
    }
    
    // Setup focus management for accessibility
    setupFocusManagement() {
        // When slider receives focus, pause autoplay
        this.slider.addEventListener('focus', () => {
            this.pauseAutoplayOnInteraction();
        }, true);
        
        // When slider loses focus, resume autoplay
        this.slider.addEventListener('blur', () => {
            this.scheduleAutoplayResume();
        }, true);
    }
    
    // Setup additional keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Only handle if slider is focused or no other element has focus
            if (document.activeElement === this.slider || 
                document.activeElement === document.body) {
                
                switch(e.key) {
                    case ' ': // Spacebar to pause/play
                        if (this.slider.contains(document.activeElement) || 
                            document.activeElement === this.slider) {
                            e.preventDefault();
                            this.toggleAutoplay();
                        }
                        break;
                }
            }
        });
    }
    
    // Toggle autoplay on/off
    toggleAutoplay() {
        if (this.slideInterval) {
            this.pauseAutoplay();
            console.log('[Slider] Autoplay paused by user');
        } else {
            this.startAutoplay();
            console.log('[Slider] Autoplay resumed by user');
        }
    }
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for all styles to load
    setTimeout(() => {
        const slider = new ModernSlider();
        
        // Make slider globally accessible for debugging
        window.modernSlider = slider;
    }, 100);
});
