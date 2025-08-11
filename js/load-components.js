// Enhanced global coordination function to ensure single mobile menu initialization
window.initializeMobileMenuCoordination = function() {
    console.log('[load-components.js] Coordinating mobile menu initialization...');
    
    // Set coordination flag to prevent duplicate initialization
    window.mobileMenuCoordinationInProgress = true;
    
    try {
        // Check if mobile menu is already initialized
        if (window.mobileMenu) {
            console.log('[load-components.js] Mobile menu already initialized, skipping coordination...');
            return window.mobileMenu;
        }
        
        // Attempt multiple initialization strategies with comprehensive error handling
        let initializationResult = null;
        
        // Strategy 1: Use safe initialization function
        if (typeof window.initializeMobileMenuSafely === 'function') {
            console.log('[load-components.js] Strategy 1: Using safe initialization function...');
            try {
                initializationResult = window.initializeMobileMenuSafely();
                if (initializationResult) {
                    console.log('[load-components.js] Safe initialization successful');
                    return initializationResult;
                }
            } catch (safeInitError) {
                console.error('[load-components.js] Safe initialization failed:', safeInitError);
            }
        }
        
        // Strategy 2: Direct class initialization
        if (typeof MobileMenu !== 'undefined') {
            console.log('[load-components.js] Strategy 2: Initializing MobileMenu class directly...');
            try {
                initializationResult = new MobileMenu();
                if (initializationResult) {
                    window.mobileMenu = initializationResult;
                    console.log('[load-components.js] Direct class initialization successful');
                    return initializationResult;
                }
            } catch (classInitError) {
                console.error('[load-components.js] Direct class initialization failed:', classInitError);
            }
        }
        
        // Strategy 3: Enhanced fallback implementation
        console.warn('[load-components.js] Primary strategies failed, implementing enhanced fallback...');
        try {
            initializationResult = initializeMobileMenuFallback();
            if (initializationResult) {
                console.log('[load-components.js] Enhanced fallback initialization successful');
                return initializationResult;
            }
        } catch (fallbackError) {
            console.error('[load-components.js] Enhanced fallback failed:', fallbackError);
        }
        
        // Strategy 4: Last resort minimal fallback
        console.error('[load-components.js] All strategies failed, attempting minimal fallback...');
        try {
            createMinimalFallback();
            console.log('[load-components.js] Minimal fallback created');
        } catch (minimalError) {
            console.error('[load-components.js] Even minimal fallback failed:', minimalError);
        }
        
        return null;
        
    } catch (coordinationError) {
        console.error('[load-components.js] Critical error during mobile menu coordination:', coordinationError);
        
        // Emergency fallback
        try {
            console.log('[load-components.js] Attempting emergency fallback...');
            createEmergencyFallback();
        } catch (emergencyError) {
            console.error('[load-components.js] Emergency fallback also failed:', emergencyError);
        }
        
        return null;
        
    } finally {
        // Clear coordination flag after a delay with error handling
        setTimeout(() => {
            try {
                window.mobileMenuCoordinationInProgress = false;
                console.log('[load-components.js] Coordination flag cleared');
            } catch (flagError) {
                console.error('[load-components.js] Error clearing coordination flag:', flagError);
            }
        }, 500);
    }
};

// Emergency fallback for when all other methods fail
function createEmergencyFallback() {
    console.log('[load-components.js] Creating emergency fallback...');
    
    try {
        // Find any element that could serve as a menu toggle
        const possibleToggles = [
            document.querySelector('.mobile-menu-toggle'),
            document.querySelector('[aria-label*="menu"]'),
            document.querySelector('[aria-label*="menú"]'),
            document.querySelector('button[class*="menu"]'),
            document.querySelector('.menu-toggle'),
            document.querySelector('.hamburger')
        ].filter(Boolean);
        
        // Find any element that could serve as navigation
        const possibleNavs = [
            document.querySelector('.main-nav'),
            document.querySelector('nav'),
            document.querySelector('.navigation'),
            document.querySelector('[role="navigation"]'),
            document.querySelector('.menu')
        ].filter(Boolean);
        
        if (possibleToggles.length > 0 && possibleNavs.length > 0) {
            const toggle = possibleToggles[0];
            const nav = possibleNavs[0];
            
            console.log('[load-components.js] Emergency elements found, creating basic functionality');
            
            // Create the most basic toggle functionality
            const emergencyHandler = function(e) {
                try {
                    if (e) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                    
                    const isOpen = nav.style.display === 'block' || nav.classList.contains('active');
                    
                    if (isOpen) {
                        nav.style.display = 'none';
                        nav.classList.remove('active');
                        toggle.classList.remove('active');
                        if (document.body) document.body.style.overflow = '';
                    } else {
                        nav.style.display = 'block';
                        nav.classList.add('active');
                        toggle.classList.add('active');
                        if (document.body) document.body.style.overflow = 'hidden';
                    }
                    
                    console.log('[load-components.js] Emergency toggle executed');
                    
                } catch (handlerError) {
                    console.error('[load-components.js] Error in emergency handler:', handlerError);
                }
            };
            
            // Remove any existing listeners to prevent conflicts
            toggle.removeEventListener('click', emergencyHandler);
            
            // Add the emergency handler
            toggle.addEventListener('click', emergencyHandler);
            
            // Add escape key handler
            document.addEventListener('keydown', function(e) {
                try {
                    if (e.key === 'Escape' && nav.classList.contains('active')) {
                        emergencyHandler();
                    }
                } catch (escapeError) {
                    console.error('[load-components.js] Error in emergency escape handler:', escapeError);
                }
            });
            
            console.log('[load-components.js] Emergency fallback created successfully');
            window.mobileMenuEmergencyFallbackActive = true;
            
        } else {
            console.error('[load-components.js] Cannot create emergency fallback - no suitable elements found');
        }
        
    } catch (error) {
        console.error('[load-components.js] Error creating emergency fallback:', error);
    }
}

// Enhanced fallback mobile menu functionality with comprehensive error handling
function initializeMobileMenuFallback() {
    console.log('[load-components.js] Initializing enhanced mobile menu fallback...');
    
    try {
        // Create fallback menu object with comprehensive error handling
        const fallbackMenu = {
            isOpen: false,
            isAnimating: false,
            scrollPosition: 0,
            elements: {},
            
            init: function() {
                try {
                    // Get DOM elements with graceful degradation
                    this.elements = {
                        body: document.body,
                        menuToggle: document.querySelector('.mobile-menu-toggle'),
                        mainNav: document.querySelector('.main-nav'),
                        navLinks: document.querySelectorAll('.main-nav .nav-link'),
                        languageFlags: document.querySelectorAll('.language-flag')
                    };
                    
                    // Validate critical elements with detailed logging
                    if (!this.elements.body) {
                        console.error('[load-components.js] Document body not found - critical error');
                        return false;
                    }
                    
                    if (!this.elements.menuToggle) {
                        console.error('[load-components.js] Mobile menu toggle button not found - menu will not be functional');
                        this.createFallbackToggle();
                        return false;
                    }
                    
                    if (!this.elements.mainNav) {
                        console.error('[load-components.js] Main navigation not found - menu will not be functional');
                        return false;
                    }
                    
                    console.log('[load-components.js] Fallback DOM elements validated successfully');
                    
                    // Initialize event listeners
                    this.addEventListeners();
                    
                    // Set initial ARIA attributes
                    this.initializeAccessibility();
                    
                    return true;
                    
                } catch (error) {
                    console.error('[load-components.js] Error during fallback initialization:', error);
                    return false;
                }
            },
            
            createFallbackToggle: function() {
                try {
                    console.log('[load-components.js] Attempting to create fallback toggle button...');
                    
                    const header = document.querySelector('header.main-header, .main-header, header');
                    if (!header) {
                        console.error('[load-components.js] No header found to create fallback toggle');
                        return;
                    }
                    
                    const fallbackToggle = document.createElement('button');
                    fallbackToggle.className = 'mobile-menu-toggle fallback-toggle';
                    fallbackToggle.setAttribute('aria-label', 'Abrir menú móvil');
                    fallbackToggle.setAttribute('aria-expanded', 'false');
                    fallbackToggle.innerHTML = '<span></span><span></span><span></span>';
                    
                    header.appendChild(fallbackToggle);
                    this.elements.menuToggle = fallbackToggle;
                    
                    console.log('[load-components.js] Fallback toggle button created successfully');
                    
                } catch (error) {
                    console.error('[load-components.js] Error creating fallback toggle:', error);
                }
            },
            
            addEventListeners: function() {
                try {
                    // Menu toggle handler with comprehensive error handling
                    if (this.elements.menuToggle) {
                        this.elements.menuToggle.addEventListener('click', (e) => {
                            try {
                                e.preventDefault();
                                e.stopPropagation();
                                this.toggleMenu();
                            } catch (error) {
                                console.error('[load-components.js] Error in fallback menu toggle handler:', error);
                            }
                        });
                    }
                    
                    // Close menu when clicking nav links
                    if (this.elements.navLinks && this.elements.navLinks.length > 0) {
                        this.elements.navLinks.forEach(link => {
                            link.addEventListener('click', () => {
                                try {
                                    setTimeout(() => {
                                        this.closeMenu();
                                    }, 300);
                                } catch (error) {
                                    console.error('[load-components.js] Error in nav link handler:', error);
                                }
                            });
                        });
                    }
                    
                    // Close menu when clicking language flags
                    if (this.elements.languageFlags && this.elements.languageFlags.length > 0) {
                        this.elements.languageFlags.forEach(flag => {
                            flag.addEventListener('click', () => {
                                try {
                                    setTimeout(() => {
                                        this.closeMenu();
                                    }, 300);
                                } catch (error) {
                                    console.error('[load-components.js] Error in language flag handler:', error);
                                }
                            });
                        });
                    }
                    
                    // Enhanced keyboard navigation
                    document.addEventListener('keydown', (e) => {
                        try {
                            if (e.key === 'Escape' && this.isOpen) {
                                e.preventDefault();
                                this.closeMenu();
                            }
                            
                            // Basic tab trapping when menu is open
                            if (e.key === 'Tab' && this.isOpen) {
                                this.handleTabNavigation(e);
                            }
                        } catch (error) {
                            console.error('[load-components.js] Error in keyboard handler:', error);
                        }
                    });
                    
                    // Enhanced outside click handler
                    document.addEventListener('click', (e) => {
                        try {
                            if (this.isOpen && 
                                this.elements.menuToggle && 
                                this.elements.mainNav &&
                                !this.elements.menuToggle.contains(e.target) && 
                                !this.elements.mainNav.contains(e.target) &&
                                !e.target.closest('.main-nav') &&
                                !e.target.closest('.mobile-menu-toggle')) {
                                
                                console.log('[load-components.js] Outside click detected, closing fallback menu');
                                this.closeMenu();
                            }
                        } catch (error) {
                            console.error('[load-components.js] Error in outside click handler:', error);
                        }
                    });
                    
                    // Touch event handler for mobile devices
                    document.addEventListener('touchstart', (e) => {
                        try {
                            if (this.isOpen && 
                                this.elements.mainNav &&
                                this.elements.menuToggle &&
                                !this.elements.mainNav.contains(e.target) &&
                                !this.elements.menuToggle.contains(e.target)) {
                                
                                console.log('[load-components.js] Touch outside detected, closing fallback menu');
                                this.closeMenu();
                            }
                        } catch (error) {
                            console.error('[load-components.js] Error in touch handler:', error);
                        }
                    });
                    
                    console.log('[load-components.js] Fallback event listeners added successfully');
                    
                } catch (error) {
                    console.error('[load-components.js] Error adding fallback event listeners:', error);
                }
            },
            
            initializeAccessibility: function() {
                try {
                    // Set initial ARIA attributes
                    if (this.elements.menuToggle) {
                        this.elements.menuToggle.setAttribute('aria-expanded', 'false');
                        this.elements.menuToggle.setAttribute('aria-label', 'Abrir menú móvil');
                    }
                    
                    if (this.elements.mainNav) {
                        this.elements.mainNav.setAttribute('aria-hidden', 'true');
                    }
                    
                    console.log('[load-components.js] Fallback accessibility initialized');
                    
                } catch (error) {
                    console.error('[load-components.js] Error initializing fallback accessibility:', error);
                }
            },
            
            toggleMenu: function() {
                try {
                    if (this.isOpen) {
                        this.closeMenu();
                    } else {
                        this.openMenu();
                    }
                } catch (error) {
                    console.error('[load-components.js] Error in fallback toggleMenu:', error);
                }
            },
            
            openMenu: function() {
                if (this.isOpen || this.isAnimating) return;
                
                try {
                    this.isAnimating = true;
                    this.isOpen = true;
                    
                    console.log('[load-components.js] Opening fallback menu...');
                    
                    // Store scroll position
                    this.scrollPosition = window.scrollY || document.documentElement.scrollTop || 0;
                    
                    // Lock body scroll
                    if (this.elements.body) {
                        this.elements.body.style.overflow = 'hidden';
                        this.elements.body.style.position = 'fixed';
                        this.elements.body.style.top = `-${this.scrollPosition}px`;
                        this.elements.body.style.width = '100%';
                    }
                    
                    // Show menu
                    if (this.elements.menuToggle) {
                        this.elements.menuToggle.classList.add('active');
                        this.elements.menuToggle.setAttribute('aria-expanded', 'true');
                        this.elements.menuToggle.setAttribute('aria-label', 'Cerrar menú móvil');
                    }
                    
                    if (this.elements.mainNav) {
                        this.elements.mainNav.classList.add('active');
                        this.elements.mainNav.setAttribute('aria-hidden', 'false');
                    }
                    
                    // Focus first nav item after animation
                    setTimeout(() => {
                        try {
                            if (this.elements.navLinks && this.elements.navLinks.length > 0) {
                                this.elements.navLinks[0].focus();
                                console.log('[load-components.js] Focus set to first nav item');
                            }
                        } catch (focusError) {
                            console.error('[load-components.js] Error focusing first nav item:', focusError);
                        } finally {
                            this.isAnimating = false;
                            console.log('[load-components.js] Fallback menu opened successfully');
                        }
                    }, 400);
                    
                } catch (error) {
                    console.error('[load-components.js] Error opening fallback menu:', error);
                    this.isAnimating = false;
                }
            },
            
            closeMenu: function() {
                if (!this.isOpen || this.isAnimating) return;
                
                try {
                    this.isAnimating = true;
                    
                    console.log('[load-components.js] Closing fallback menu...');
                    
                    // Hide menu
                    if (this.elements.menuToggle) {
                        this.elements.menuToggle.classList.remove('active');
                        this.elements.menuToggle.setAttribute('aria-expanded', 'false');
                        this.elements.menuToggle.setAttribute('aria-label', 'Abrir menú móvil');
                    }
                    
                    if (this.elements.mainNav) {
                        this.elements.mainNav.classList.remove('active');
                        this.elements.mainNav.setAttribute('aria-hidden', 'true');
                    }
                    
                    // Restore body scroll
                    if (this.elements.body) {
                        this.elements.body.style.overflow = '';
                        this.elements.body.style.position = '';
                        this.elements.body.style.top = '';
                        this.elements.body.style.width = '';
                    }
                    
                    // Restore scroll position
                    try {
                        const scrollPos = this.scrollPosition || 0;
                        window.scrollTo(0, scrollPos);
                        console.log('[load-components.js] Scroll position restored to:', scrollPos);
                    } catch (scrollError) {
                        console.error('[load-components.js] Error restoring scroll position:', scrollError);
                    }
                    
                    // Return focus to toggle button
                    setTimeout(() => {
                        try {
                            if (this.elements.menuToggle) {
                                this.elements.menuToggle.focus();
                                console.log('[load-components.js] Focus returned to toggle button');
                            }
                        } catch (focusError) {
                            console.error('[load-components.js] Error returning focus:', focusError);
                        }
                    }, 100);
                    
                    setTimeout(() => {
                        this.isOpen = false;
                        this.isAnimating = false;
                        console.log('[load-components.js] Fallback menu closed successfully');
                    }, 400);
                    
                } catch (error) {
                    console.error('[load-components.js] Error closing fallback menu:', error);
                    this.isAnimating = false;
                }
            },
            
            handleTabNavigation: function(e) {
                try {
                    if (!this.isOpen || !this.elements.mainNav) return;
                    
                    const focusableElements = this.elements.mainNav.querySelectorAll(
                        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    );
                    
                    if (focusableElements.length === 0) return;
                    
                    const firstElement = focusableElements[0];
                    const lastElement = focusableElements[focusableElements.length - 1];
                    
                    if (e.shiftKey) {
                        // Shift + Tab
                        if (document.activeElement === firstElement) {
                            e.preventDefault();
                            lastElement.focus();
                        }
                    } else {
                        // Tab
                        if (document.activeElement === lastElement) {
                            e.preventDefault();
                            firstElement.focus();
                        }
                    }
                } catch (error) {
                    console.error('[load-components.js] Error in tab navigation:', error);
                }
            }
        };
        
        // Initialize the fallback menu
        const initialized = fallbackMenu.init();
        if (initialized) {
            console.log('[load-components.js] Enhanced mobile menu fallback initialized successfully');
            
            // Set global references
            window.mobileMenuFallbackActive = true;
            window.mobileMenuFallback = fallbackMenu;
            
            return fallbackMenu;
        } else {
            console.error('[load-components.js] Enhanced mobile menu fallback initialization failed');
            return null;
        }
        
    } catch (error) {
        console.error('[load-components.js] Critical error in enhanced mobile menu fallback initialization:', error);
        
        // Last resort: create minimal fallback
        try {
            console.log('[load-components.js] Attempting minimal fallback...');
            createMinimalFallback();
        } catch (minimalError) {
            console.error('[load-components.js] Even minimal fallback failed:', minimalError);
        }
        
        return null;
    }
}

// Minimal fallback for when everything else fails
function createMinimalFallback() {
    console.log('[load-components.js] Creating minimal fallback menu...');
    
    try {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const mainNav = document.querySelector('.main-nav');
        
        if (menuToggle && mainNav) {
            menuToggle.addEventListener('click', function() {
                try {
                    const isOpen = mainNav.classList.contains('active');
                    
                    if (isOpen) {
                        menuToggle.classList.remove('active');
                        mainNav.classList.remove('active');
                        if (document.body) document.body.style.overflow = '';
                    } else {
                        menuToggle.classList.add('active');
                        mainNav.classList.add('active');
                        if (document.body) document.body.style.overflow = 'hidden';
                    }
                } catch (error) {
                    console.error('[load-components.js] Error in minimal fallback:', error);
                }
            });
            
            console.log('[load-components.js] Minimal fallback created successfully');
            window.mobileMenuMinimalFallbackActive = true;
        } else {
            console.error('[load-components.js] Cannot create minimal fallback - required elements not found');
        }
        
    } catch (error) {
        console.error('[load-components.js] Error creating minimal fallback:', error);
    }
}

// Function to load header component with loading state
function loadHeaderComponent() {
    return new Promise((resolve, reject) => {
        const headerContainer = document.getElementById('header-container');
        if (!headerContainer) {
            console.error('[load-components.js] Header container not found');
            reject(new Error('Header container not found'));
            return;
        }

        // Add loading class to body and set minimum height to prevent layout shift
        document.documentElement.classList.add('header-loading');
        
        // Set a timeout to handle cases where the header takes too long to load
        const loadTimeout = setTimeout(() => {
            console.warn('[load-components.js] Header load taking longer than expected');
            document.documentElement.classList.add('header-loading-extended');
        }, 1500);

        fetch('components/header.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.text();
            })
            .then(html => {
                // Clear timeout as we got the response
                clearTimeout(loadTimeout);
                
                // Add the header content
                headerContainer.innerHTML = html;
                console.log('[load-components.js] Header component loaded successfully');
                
                // Remove loading class after a short delay to allow for rendering
                setTimeout(() => {
                    document.documentElement.classList.remove('header-loading', 'header-loading-extended');
                    // Dispatch custom event when header is fully loaded
                    document.dispatchEvent(new CustomEvent('headerLoaded', { detail: { container: headerContainer } }));
                    resolve();
                }, 50);
            })
            .catch(error => {
                clearTimeout(loadTimeout);
                console.error('[load-components.js] Error loading header component:', error);
                document.documentElement.classList.remove('header-loading', 'header-loading-extended');
                reject(error);
            });
    });
}

// Función para cargar componentes
function loadComponents() {
    console.log('[load-components.js] Cargando componentes...');
    
    // Load new header component
    loadHeaderComponent()
        .then(() => {
            // Wait a bit for scripts to load, then coordinate mobile menu initialization
            setTimeout(() => {
                try {
                    window.initializeMobileMenuCoordination();
                } catch (error) {
                    console.error('[load-components.js] Error coordinating mobile menu:', error);
                    // Try fallback initialization
                    initializeMobileMenuFallback();
                }
            }, 100);
            
            // Additional safety check after a longer delay
            setTimeout(() => {
                if (!window.mobileMenu && !window.mobileMenuFallbackActive) {
                    console.warn('[load-components.js] Mobile menu not initialized after 500ms, trying fallback...');
                    initializeMobileMenuFallback();
                }
            }, 500);
            
            // Inicializar los botones de idioma después de que el header esté cargado
            setTimeout(() => {
                if (typeof window.initializeLanguageButtons === 'function') {
                    window.initializeLanguageButtons();
                } else {
                    console.error('[load-components.js] La función window.initializeLanguageButtons no está disponible');
                }
            }, 150);
        })
        .catch(error => {
            console.error('[load-components.js] Error al cargar componentes:', error);
            // Try fallback initialization even if header loading fails
            setTimeout(() => {
                initializeMobileMenuFallback();
            }, 100);
        });
    
    // Cargar footer (no es necesario esperar a que termine)
    loadPageFooter();
}

// Función para cargar el encabezado
function loadPageHeader() {
    return new Promise((resolve, reject) => {
        console.log('[load-components.js] Cargando header...');
        fetch('components/header.html')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error al cargar el header: ${response.status} ${response.statusText}`);
                }
                return response.text();
            })
            .then(data => {
                const headerPlaceholder = document.getElementById('header-placeholder');
                if (headerPlaceholder) {
                    headerPlaceholder.innerHTML = data;
                    console.log('[load-components.js] Header cargado correctamente');
                    
                    // El menú móvil se inicializa automáticamente desde js/mobile-menu.js
                    // No es necesario llamar initMobileMenu() aquí para evitar duplicados
                    
                    // Resolver la promesa cuando el header esté listo
                    resolve();
                } else {
                    reject(new Error('No se encontró el elemento header-placeholder'));
                }
            })
            .catch(error => {
                console.error('[load-components.js] Error cargando el header:', error);
                reject(error);
            });
    });
}

// Cargar footer usando la función loadFooter()
function loadPageFooter() {
    if (typeof loadFooter === 'function') {
        loadFooter();
    } else {
        console.error('La función loadFooter no está disponible');
    }
}

// La función initMobileMenu() se carga desde js/mobile-menu.js
// No es necesario definirla aquí para evitar duplicados

// Ejecutar cuando el DOM esté completamente cargado
console.log('Estado del documento:', document.readyState);

// Verificar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadComponents);
} else {
    // El DOM ya está listo
    setTimeout(loadComponents, 0);
}

// Exportar funciones para uso global
window.loadComponents = loadComponents;
