/**
 * Fix for Desktop Navigation and Back-to-Top Button Issues
 * This script addresses the visibility and functionality problems
 */

(function() {
    'use strict';
    
    console.log('[Fix] Starting desktop navigation and back-to-top button fixes...');
    
    // Fix 1: Desktop Navigation Visibility
    function fixDesktopNavigation() {
        console.log('[Fix] Fixing desktop navigation visibility...');
        
        // Multiple strategies to find the desktop navigation
        function findDesktopNav() {
            // Strategy 1: Direct selector
            let desktopNav = document.querySelector('.desktop-nav');
            if (desktopNav) {
                console.log('[Fix] Desktop nav found with direct selector');
                return desktopNav;
            }
            
            // Strategy 2: Search within header container
            const headerContainer = document.getElementById('header-container');
            if (headerContainer) {
                desktopNav = headerContainer.querySelector('.desktop-nav');
                if (desktopNav) {
                    console.log('[Fix] Desktop nav found within header container');
                    return desktopNav;
                }
            }
            
            // Strategy 3: Search within site-header
            const siteHeader = document.querySelector('.site-header');
            if (siteHeader) {
                desktopNav = siteHeader.querySelector('.desktop-nav');
                if (desktopNav) {
                    console.log('[Fix] Desktop nav found within site-header');
                    return desktopNav;
                }
            }
            
            // Strategy 4: Search for any nav with role="navigation"
            const navElements = document.querySelectorAll('nav[role="navigation"]');
            for (let nav of navElements) {
                if (nav.classList.contains('desktop-nav') || 
                    nav.querySelector('.nav-menu') || 
                    nav.getAttribute('aria-label')?.includes('Main site navigation')) {
                    console.log('[Fix] Desktop nav found by role and content');
                    return nav;
                }
            }
            
            // Strategy 5: Look for nav with nav-menu inside
            const navWithMenu = document.querySelector('nav .nav-menu');
            if (navWithMenu) {
                const parentNav = navWithMenu.closest('nav');
                if (parentNav) {
                    console.log('[Fix] Desktop nav found by nav-menu parent');
                    return parentNav;
                }
            }
            
            return null;
        }
        
        // Try to find the navigation
        let desktopNav = findDesktopNav();
        
        if (!desktopNav) {
            console.log('[Fix] Desktop nav not found, waiting for header to load...');
            
            // Wait for header to load and try again with multiple attempts
            let attempts = 0;
            const maxAttempts = 5;
            
            const retryFind = () => {
                attempts++;
                desktopNav = findDesktopNav();
                
                if (desktopNav) {
                    console.log(`[Fix] Desktop nav found on attempt ${attempts}`);
                    applyDesktopNavFixes(desktopNav);
                } else if (attempts < maxAttempts) {
                    console.log(`[Fix] Attempt ${attempts} failed, retrying in 500ms...`);
                    setTimeout(retryFind, 500);
                } else {
                    console.error('[Fix] Desktop nav still not found after all attempts');
                    // Create a fallback navigation
                    createFallbackNavigation();
                }
            };
            
            setTimeout(retryFind, 500);
            return;
        }
        
        applyDesktopNavFixes(desktopNav);
    }
    
    function applyDesktopNavFixes(desktopNav) {
        console.log('[Fix] Applying desktop navigation fixes...');
        
        // Force visibility on desktop screens
        const mediaQuery = window.matchMedia('(min-width: 1024px)');
        
        function updateNavVisibility() {
            if (mediaQuery.matches) {
                // Desktop view - ensure nav is visible with !important styles
                desktopNav.style.setProperty('display', 'flex', 'important');
                desktopNav.style.setProperty('visibility', 'visible', 'important');
                desktopNav.style.setProperty('opacity', '1', 'important');
                desktopNav.style.setProperty('position', 'relative', 'important');
                desktopNav.style.setProperty('z-index', '1000', 'important');
                
                // Ensure nav menu is visible
                const navMenu = desktopNav.querySelector('.nav-menu');
                if (navMenu) {
                    navMenu.style.setProperty('display', 'flex', 'important');
                    navMenu.style.setProperty('visibility', 'visible', 'important');
                    navMenu.style.setProperty('opacity', '1', 'important');
                }
                
                // Ensure nav links are visible
                const navLinks = desktopNav.querySelectorAll('.nav-link');
                navLinks.forEach(link => {
                    link.style.setProperty('display', 'inline-block', 'important');
                    link.style.setProperty('visibility', 'visible', 'important');
                    link.style.setProperty('opacity', '1', 'important');
                });
                
                // Ensure language selector is visible
                const langSelector = desktopNav.querySelector('.language-selector');
                if (langSelector) {
                    langSelector.style.setProperty('display', 'flex', 'important');
                    langSelector.style.setProperty('visibility', 'visible', 'important');
                    langSelector.style.setProperty('opacity', '1', 'important');
                }
                
                console.log('[Fix] Desktop navigation made visible with !important styles');
            }
        }
        
        // Apply immediately and on resize
        updateNavVisibility();
        mediaQuery.addListener(updateNavVisibility);
        
        // Apply modern styling
        desktopNav.classList.add('modern');
        
        // Modern green gradient background
        const modernGradient = 'linear-gradient(135deg, rgba(10, 75, 42, 0.95) 0%, rgba(13, 122, 61, 0.9) 50%, rgba(17, 145, 75, 0.1) 100%)';
        desktopNav.style.setProperty('background', modernGradient, 'important');
        desktopNav.style.setProperty('backdrop-filter', 'blur(20px) saturate(180%)', 'important');
        desktopNav.style.setProperty('-webkit-backdrop-filter', 'blur(20px) saturate(180%)', 'important');
        desktopNav.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.1)', 'important');
        desktopNav.style.setProperty('border-radius', '16px', 'important');
        desktopNav.style.setProperty('box-shadow', '0 8px 32px rgba(0, 0, 0, 0.12)', 'important');
        desktopNav.style.setProperty('margin', '10px 20px', 'important');
        
        // Force height and padding
        desktopNav.style.setProperty('height', '70px', 'important');
        desktopNav.style.setProperty('padding', '0 2rem', 'important');
        desktopNav.style.setProperty('align-items', 'center', 'important');
        desktopNav.style.setProperty('justify-content', 'space-between', 'important');
        desktopNav.style.setProperty('transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 'important');
        
        // Add green hover effects
        desktopNav.addEventListener('mouseenter', function() {
            this.style.setProperty('transform', 'translateY(-2px)', 'important');
            this.style.setProperty('box-shadow', '0 12px 40px rgba(17, 145, 75, 0.15)', 'important');
            this.style.setProperty('border-color', 'rgba(17, 145, 75, 0.3)', 'important');
        });
        
        desktopNav.addEventListener('mouseleave', function() {
            this.style.setProperty('transform', 'translateY(0)', 'important');
            this.style.setProperty('box-shadow', '0 8px 32px rgba(0, 0, 0, 0.12)', 'important');
            this.style.setProperty('border-color', 'rgba(255, 255, 255, 0.1)', 'important');
        });
        
        // Style navigation links
        const navLinks = desktopNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.style.setProperty('color', '#f8fafc', 'important');
            link.style.setProperty('font-weight', '500', 'important');
            link.style.setProperty('padding', '0.75rem 1.5rem', 'important');
            link.style.setProperty('border-radius', '12px', 'important');
            link.style.setProperty('transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 'important');
            link.style.setProperty('border', '1px solid transparent', 'important');
            
            link.addEventListener('mouseenter', function() {
                this.style.setProperty('transform', 'translateY(-2px) scale(1.05)', 'important');
                this.style.setProperty('border-color', 'rgba(17, 145, 75, 0.4)', 'important');
                this.style.setProperty('box-shadow', '0 8px 25px rgba(17, 145, 75, 0.2)', 'important');
                this.style.setProperty('text-shadow', '0 0 10px rgba(17, 145, 75, 0.5)', 'important');
                this.style.setProperty('background', 'linear-gradient(135deg, rgba(17, 145, 75, 0.2) 0%, rgba(10, 75, 42, 0.95) 100%)', 'important');
            });
            
            link.addEventListener('mouseleave', function() {
                if (!this.classList.contains('active')) {
                    this.style.setProperty('transform', 'translateY(0) scale(1)', 'important');
                    this.style.setProperty('border-color', 'transparent', 'important');
                    this.style.setProperty('box-shadow', 'none', 'important');
                    this.style.setProperty('text-shadow', 'none', 'important');
                    this.style.setProperty('background', 'transparent', 'important');
                }
            });
            
            // Style active link
            if (link.classList.contains('active')) {
                link.style.setProperty('background', 'rgba(17, 145, 75, 0.2)', 'important');
                link.style.setProperty('border-color', 'rgba(17, 145, 75, 0.5)', 'important');
                link.style.setProperty('box-shadow', '0 4px 15px rgba(17, 145, 75, 0.3)', 'important');
                link.style.setProperty('text-shadow', '0 0 8px rgba(17, 145, 75, 0.4)', 'important');
            }
        });
        
        // Style language selector
        const langSelector = desktopNav.querySelector('.language-selector');
        if (langSelector) {
            langSelector.style.setProperty('background', 'rgba(255, 255, 255, 0.1)', 'important');
            langSelector.style.setProperty('border', '1px solid rgba(255, 255, 255, 0.2)', 'important');
            langSelector.style.setProperty('border-radius', '12px', 'important');
            langSelector.style.setProperty('backdrop-filter', 'blur(10px)', 'important');
            langSelector.style.setProperty('transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 'important');
            
            langSelector.addEventListener('mouseenter', function() {
                this.style.setProperty('background', 'rgba(17, 145, 75, 0.15)', 'important');
                this.style.setProperty('border-color', 'rgba(17, 145, 75, 0.4)', 'important');
                this.style.setProperty('transform', 'scale(1.05)', 'important');
                this.style.setProperty('box-shadow', '0 4px 15px rgba(17, 145, 75, 0.2)', 'important');
            });
            
            langSelector.addEventListener('mouseleave', function() {
                this.style.setProperty('background', 'rgba(255, 255, 255, 0.1)', 'important');
                this.style.setProperty('border-color', 'rgba(255, 255, 255, 0.2)', 'important');
                this.style.setProperty('transform', 'scale(1)', 'important');
                this.style.setProperty('box-shadow', 'none', 'important');
            });
            
            // Style language buttons
            const langButtons = langSelector.querySelectorAll('.lang-btn');
            langButtons.forEach(btn => {
                btn.style.setProperty('color', '#cbd5e1', 'important');
                btn.style.setProperty('font-weight', '600', 'important');
                btn.style.setProperty('border-radius', '8px', 'important');
                btn.style.setProperty('transition', 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', 'important');
                
                btn.addEventListener('mouseenter', function() {
                    this.style.setProperty('color', '#f8fafc', 'important');
                    this.style.setProperty('background', 'rgba(17, 145, 75, 0.2)', 'important');
                    this.style.setProperty('transform', 'translateY(-1px) scale(1.1)', 'important');
                    this.style.setProperty('text-shadow', '0 0 8px rgba(17, 145, 75, 0.5)', 'important');
                });
                
                btn.addEventListener('mouseleave', function() {
                    if (!this.classList.contains('active')) {
                        this.style.setProperty('color', '#cbd5e1', 'important');
                        this.style.setProperty('background', 'transparent', 'important');
                        this.style.setProperty('transform', 'translateY(0) scale(1)', 'important');
                        this.style.setProperty('text-shadow', 'none', 'important');
                    }
                });
                
                if (btn.classList.contains('active')) {
                    btn.style.setProperty('background', 'rgba(17, 145, 75, 0.3)', 'important');
                    btn.style.setProperty('color', '#f8fafc', 'important');
                    btn.style.setProperty('box-shadow', '0 0 15px rgba(17, 145, 75, 0.4)', 'important');
                    btn.style.setProperty('text-shadow', '0 0 10px rgba(17, 145, 75, 0.6)', 'important');
                }
            });
        }
    }
    
    // Create fallback navigation if not found
    function createFallbackNavigation() {
        console.log('[Fix] Creating fallback desktop navigation...');
        
        const headerContainer = document.getElementById('header-container');
        if (!headerContainer) {
            console.error('[Fix] Cannot create fallback - no header container');
            return;
        }
        
        // Create the navigation structure
        const nav = document.createElement('nav');
        nav.className = 'desktop-nav fallback-nav';
        nav.setAttribute('role', 'navigation');
        nav.setAttribute('aria-label', 'Main site navigation');
        
        // Create logo
        const logo = document.createElement('a');
        logo.href = '/';
        logo.className = 'nav-logo';
        logo.innerHTML = '<img src="img/logo-header.png" alt="PETGAS Logo" style="height: 40px;">';
        
        // Create menu
        const menu = document.createElement('ul');
        menu.className = 'nav-menu';
        menu.setAttribute('role', 'menubar');
        
        const menuItems = [
            { href: '#inicio', text: 'INICIO', active: true },
            { href: '#equipo', text: 'EQUIPO' },
            { href: '#maquinas', text: 'MÁQUINAS' },
            { href: '#combustibles', text: 'COMBUSTIBLES' },
            { href: '#contacto', text: 'CONTACTO' }
        ];
        
        menuItems.forEach(item => {
            const li = document.createElement('li');
            li.setAttribute('role', 'none');
            
            const a = document.createElement('a');
            a.href = item.href;
            a.className = `nav-link ${item.active ? 'active' : ''}`;
            a.textContent = item.text;
            a.setAttribute('role', 'menuitem');
            
            li.appendChild(a);
            menu.appendChild(li);
        });
        
        // Create language selector
        const langSelector = document.createElement('div');
        langSelector.className = 'language-selector';
        
        const esBtn = document.createElement('button');
        esBtn.className = 'lang-btn active';
        esBtn.setAttribute('data-lang', 'es');
        esBtn.textContent = 'ES';
        
        const separator = document.createElement('span');
        separator.className = 'lang-separator';
        separator.textContent = '/';
        
        const enBtn = document.createElement('button');
        enBtn.className = 'lang-btn';
        enBtn.setAttribute('data-lang', 'en');
        enBtn.textContent = 'EN';
        
        langSelector.appendChild(esBtn);
        langSelector.appendChild(separator);
        langSelector.appendChild(enBtn);
        
        // Assemble navigation
        nav.appendChild(logo);
        nav.appendChild(menu);
        nav.appendChild(langSelector);
        
        // Insert into header
        headerContainer.appendChild(nav);
        
        console.log('[Fix] Fallback navigation created');
        
        // Apply fixes to the new navigation
        applyDesktopNavFixes(nav);
    }
    
    // Fix 2: Back-to-Top Button Functionality
    function fixBackToTopButton() {
        console.log('[Fix] Fixing back-to-top button...');
        
        // Find the button with multiple selectors
        let backToTopBtn = document.getElementById('backToTopBtn') || 
                          document.getElementById('backToTop') || 
                          document.querySelector('.back-to-top') ||
                          document.querySelector('.back-to-top-btn');
        
        if (!backToTopBtn) {
            console.log('[Fix] Back-to-top button not found, creating one...');
            createBackToTopButton();
            return;
        }
        
        console.log('[Fix] Back-to-top button found:', backToTopBtn);
        
        // Ensure the button is properly styled and functional
        setupBackToTopButton(backToTopBtn);
    }
    
    function createBackToTopButton() {
        // Create the button element
        const backToTopBtn = document.createElement('button');
        backToTopBtn.id = 'backToTopBtn';
        backToTopBtn.className = 'back-to-top-btn';
        backToTopBtn.setAttribute('aria-label', 'Volver al inicio');
        backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        
        // Apply modern green styles
        const modernGradient = 'linear-gradient(135deg, rgba(10, 75, 42, 0.95) 0%, rgba(13, 122, 61, 0.9) 50%, rgba(17, 145, 75, 0.1) 100%)';
        Object.assign(backToTopBtn.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '56px',
            height: '56px',
            background: modernGradient,
            border: '1px solid rgba(17, 145, 75, 0.3)',
            borderRadius: '16px',
            color: '#f8fafc',
            fontSize: '20px',
            cursor: 'pointer',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
            backdropFilter: 'blur(20px)',
            webkitBackdropFilter: 'blur(20px)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            zIndex: '1000',
            opacity: '0',
            visibility: 'hidden',
            transform: 'translateY(20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
        });
        
        backToTopBtn.classList.add('modern');
        
        // Add to document
        document.body.appendChild(backToTopBtn);
        
        console.log('[Fix] Back-to-top button created');
        
        // Setup functionality
        setupBackToTopButton(backToTopBtn);
    }
    
    function setupBackToTopButton(button) {
        console.log('[Fix] Setting up back-to-top button functionality...');
        
        let isVisible = false;
        let isAnimating = false;
        const scrollThreshold = 300;
        
        // Scroll handler
        function handleScroll() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const shouldShow = scrollTop > scrollThreshold;
            
            if (shouldShow && !isVisible) {
                showButton();
            } else if (!shouldShow && isVisible) {
                hideButton();
            }
        }
        
        function showButton() {
            isVisible = true;
            button.style.opacity = '1';
            button.style.visibility = 'visible';
            button.style.transform = 'translateY(0)';
            button.classList.add('visible');
            button.setAttribute('aria-hidden', 'false');
            console.log('[Fix] Back-to-top button shown');
        }
        
        function hideButton() {
            isVisible = false;
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
            button.style.transform = 'translateY(20px)';
            button.classList.remove('visible');
            button.setAttribute('aria-hidden', 'true');
            console.log('[Fix] Back-to-top button hidden');
        }
        
        // Click handler with improved scroll
        function handleClick(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (isAnimating) {
                console.log('[Fix] Scroll animation already in progress');
                return;
            }
            
            console.log('[Fix] Back-to-top button clicked, scrolling to top');
            
            isAnimating = true;
            
            // Try modern smooth scroll first
            if ('scrollBehavior' in document.documentElement.style) {
                try {
                    window.scrollTo({
                        top: 0,
                        left: 0,
                        behavior: 'smooth'
                    });
                    
                    // Check if scroll completed
                    const checkScroll = () => {
                        if (window.pageYOffset <= 10) {
                            isAnimating = false;
                            console.log('[Fix] Smooth scroll completed');
                        } else {
                            setTimeout(checkScroll, 50);
                        }
                    };
                    
                    setTimeout(checkScroll, 100);
                    return;
                } catch (error) {
                    console.warn('[Fix] Smooth scroll failed, using fallback:', error);
                }
            }
            
            // Fallback animation
            const startPosition = window.pageYOffset || document.documentElement.scrollTop;
            const startTime = performance.now();
            const duration = 600;
            
            function easeOutCubic(t) {
                return 1 - Math.pow(1 - t, 3);
            }
            
            function animateScroll(currentTime) {
                const timeElapsed = currentTime - startTime;
                const progress = Math.min(timeElapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                
                const currentPosition = startPosition * (1 - easedProgress);
                
                try {
                    window.scrollTo(0, Math.max(0, currentPosition));
                } catch (error) {
                    console.error('[Fix] Scroll error:', error);
                    isAnimating = false;
                    return;
                }
                
                if (progress < 1 && currentPosition > 1) {
                    requestAnimationFrame(animateScroll);
                } else {
                    window.scrollTo(0, 0); // Ensure we're at the top
                    isAnimating = false;
                    console.log('[Fix] Fallback scroll completed');
                }
            }
            
            requestAnimationFrame(animateScroll);
        }
        
        // Add event listeners
        button.addEventListener('click', handleClick);
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(e);
            }
        });
        
        // Throttled scroll listener
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (scrollTimeout) {
                clearTimeout(scrollTimeout);
            }
            scrollTimeout = setTimeout(handleScroll, 16);
        }, { passive: true });
        
        // Modern green hover effects
        button.addEventListener('mouseenter', () => {
            if (isVisible) {
                button.style.setProperty('transform', 'translateY(-4px) scale(1.1) rotate(5deg)', 'important');
                button.style.setProperty('box-shadow', '0 12px 40px rgba(17, 145, 75, 0.3)', 'important');
                button.style.setProperty('border-color', 'rgba(17, 145, 75, 0.6)', 'important');
                button.style.setProperty('text-shadow', '0 0 15px rgba(17, 145, 75, 0.8)', 'important');
            }
        });
        
        button.addEventListener('mouseleave', () => {
            if (isVisible) {
                button.style.setProperty('transform', 'translateY(0) scale(1) rotate(0deg)', 'important');
                button.style.setProperty('box-shadow', '0 8px 32px rgba(0, 0, 0, 0.12)', 'important');
                button.style.setProperty('border-color', 'rgba(17, 145, 75, 0.3)', 'important');
                button.style.setProperty('text-shadow', 'none', 'important');
            }
        });
        
        // Add pulse animation when visible
        button.addEventListener('transitionend', () => {
            if (isVisible && !button.classList.contains('pulse')) {
                button.classList.add('pulse');
                setTimeout(() => {
                    button.classList.remove('pulse');
                }, 2000);
            }
        });
        
        // Initial check
        handleScroll();
        
        console.log('[Fix] Back-to-top button functionality setup complete');
    }
    
    // Fix 3: Language Button Functionality
    function fixLanguageButtons() {
        console.log('[Fix] Fixing language button functionality...');
        
        // Wait for language buttons to be available
        setTimeout(() => {
            const langButtons = document.querySelectorAll('.lang-btn');
            console.log('[Fix] Found language buttons:', langButtons.length);
            
            langButtons.forEach(button => {
                // Remove existing listeners to avoid duplicates
                button.removeEventListener('click', handleLanguageClick);
                // Add new listener
                button.addEventListener('click', handleLanguageClick);
            });
        }, 500);
    }
    
    function handleLanguageClick(e) {
        e.preventDefault();
        const lang = e.target.getAttribute('data-lang');
        console.log('[Fix] Language button clicked:', lang);
        
        if (lang && typeof window.changeLanguage === 'function') {
            window.changeLanguage(lang);
        }
    }
    
    // Initialize fixes
    function initializeFixes() {
        console.log('[Fix] Initializing all fixes...');
        
        // Fix desktop navigation
        fixDesktopNavigation();
        
        // Fix back-to-top button
        fixBackToTopButton();
        
        // Fix language buttons
        fixLanguageButtons();
        
        // Listen for header loaded event
        document.addEventListener('headerLoaded', function(event) {
            console.log('[Fix] Header loaded event received, applying fixes...');
            setTimeout(() => {
                fixDesktopNavigation();
                fixLanguageButtons();
            }, 100);
        });
        
        // Also listen for DOM mutations to catch dynamic content
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    // Check if header content was added
                    const addedNodes = Array.from(mutation.addedNodes);
                    const hasHeaderContent = addedNodes.some(node => 
                        node.nodeType === 1 && (
                            node.classList?.contains('site-header') ||
                            node.classList?.contains('desktop-nav') ||
                            node.querySelector?.('.desktop-nav')
                        )
                    );
                    
                    if (hasHeaderContent) {
                        console.log('[Fix] Header content detected via mutation observer');
                        setTimeout(() => {
                            fixDesktopNavigation();
                            fixLanguageButtons();
                        }, 200);
                    }
                }
            });
        });
        
        // Start observing the header container
        const headerContainer = document.getElementById('header-container');
        if (headerContainer) {
            observer.observe(headerContainer, {
                childList: true,
                subtree: true
            });
        }
        
        // Re-run fixes after header loads (fallback)
        setTimeout(() => {
            console.log('[Fix] Re-running fixes after delay...');
            fixDesktopNavigation();
            fixLanguageButtons();
        }, 2000);
    }
    
    // Run fixes when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeFixes);
    } else {
        initializeFixes();
    }
    
    // Also run fixes when window loads (in case header loads late)
    window.addEventListener('load', () => {
        setTimeout(initializeFixes, 500);
    });
    
    console.log('[Fix] Fix script loaded and ready');
    
})();