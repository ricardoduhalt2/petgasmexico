// Configuración de idiomas soportados
if (typeof window.supportedLanguages === 'undefined') {
    window.supportedLanguages = ['es', 'en'];
}

// Definir currentLanguage en el ámbito global si no existe
if (typeof window.currentLanguage === 'undefined') {
    window.currentLanguage = 'es'; // Idioma por defecto
}

// Asegurarse de que el objeto de traducciones existe
if (!window.translations) {
    window.translations = {};
}

// Inicializar objetos de idioma si no existen
window.supportedLanguages.forEach(lang => {
    if (!window.translations[lang]) {
        window.translations[lang] = {};
    }
});

/**
 * Verifica si las traducciones están cargadas correctamente
 * @returns {boolean} - True si las traducciones están cargadas, false en caso contrario
 */
function translationsAreLoaded() {
    if (!window.translations) {
        console.error('El objeto de traducciones no está definido');
        return false;
    }
    
    const loadedLanguages = Object.keys(window.translations).filter(
        lang => window.translations[lang] && Object.keys(window.translations[lang]).length > 0
    );
    
    if (loadedLanguages.length === 0) {
        console.error('No se encontraron traducciones cargadas');
        return false;
    }
    
    console.log(`Idiomas disponibles: ${loadedLanguages.join(', ')}`);
    return true;
}

/**
 * Cambia el idioma de la página
 * @param {string} lang - Código de idioma (ej: 'es', 'en')
 * @returns {boolean} - True si el cambio fue exitoso, false en caso contrario
 */
function changeLanguage(lang) {
    console.log(`[main.js] Intentando cambiar al idioma: ${lang}`);
    
    // Verificar si el idioma es compatible
    if (!window.supportedLanguages.includes(lang)) {
        console.error(`[main.js] Idioma no soportado: ${lang}`);
        return false;
    }
    
    // Verificar si ya está en el idioma solicitado
    if (window.currentLanguage === lang) {
        console.log(`[main.js] Ya está en el idioma solicitado: ${lang}`);
        return true;
    }
    
    // Actualizar el idioma actual
    window.currentLanguage = lang;
    
    // Guardar preferencia
    localStorage.setItem('preferredLanguage', lang);
    
    // Actualizar el atributo lang del elemento html
    document.documentElement.lang = lang;
    
    // Actualizar los textos de la página
    updateTexts();
    
    // Actualizar la apariencia de los botones
    updateLanguageButtonsAppearance();
    
    // Disparar un evento personalizado para notificar el cambio de idioma
    const event = new CustomEvent('languageChanged', { detail: { language: lang } });
    document.dispatchEvent(event);
    
    // Actualizar los textos de la página
    updateTexts();
    
    console.log(`[main.js] Idioma cambiado exitosamente a: ${lang}`);
    return true;
}

/**
 * Actualiza los textos de la página según el idioma actual
 */
function updateTexts() {
    if (!window.currentLanguage) {
        window.currentLanguage = 'es'; // Establecer un valor por defecto si no está definido
    }
    
    console.log(`[main.js] Actualizando textos al idioma: ${window.currentLanguage}`);
    
    // Verificar que hay traducciones disponibles
    if (!window.translations) {
        console.error('[main.js] Error: El objeto translations no está definido');
        return;
    }
    
    if (!window.translations[window.currentLanguage]) {
        console.error(`[main.js] No hay traducciones disponibles para el idioma: ${window.currentLanguage}`);
        console.log('[main.js] Idiomas disponibles:', Object.keys(window.translations).join(', '));
        return;
    }
    
    const translations = window.translations[window.currentLanguage];
    let missingTranslations = [];
    let updatedElements = 0;
    
    // Actualizar elementos con el atributo data-translate
    const elements = document.querySelectorAll('[data-translate]');
    console.log(`[main.js] Encontrados ${elements.length} elementos con data-translate`);
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        
        if (!key) {
            console.warn('[main.js] Elemento con data-translate vacío:', element);
            return;
        }
        
        if (translations[key] !== undefined && translations[key] !== '') {
            // Si el elemento es un input, textarea o select, actualizar el placeholder o value
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                const placeholder = element.getAttribute('placeholder');
                if (placeholder !== null) {
                    element.setAttribute('placeholder', translations[key]);
                } else {
                    element.value = translations[key];
                }
            } else if (element.tagName === 'SELECT') {
                // Para selects, actualizar las opciones
                const options = element.options;
                for (let i = 0; i < options.length; i++) {
                    const optionKey = options[i].getAttribute('data-translate-option');
                    if (optionKey && translations[optionKey]) {
                        options[i].textContent = translations[optionKey];
                    }
                }
            } else if (element.hasAttribute('data-translate-html')) {
                // Si el elemento tiene el atributo data-translate-html, actualizar el HTML interno
                element.innerHTML = translations[key];
            } else {
                // Para otros elementos, actualizar el contenido de texto
                element.textContent = translations[key];
            }
            updatedElements++;
        } else {
            // Solo mostrar advertencia si la clave no está vacía y no es un espacio en blanco
            if (key.trim() !== '') {
                console.warn(`[main.js] Falta traducción para: ${key}`);
                missingTranslations.push(key);
            }
        }
    });
    
    // Actualizar atributos con data-translate-attr
    const attrElements = document.querySelectorAll('[data-translate-attr]');
    console.log(`[main.js] Encontrados ${attrElements.length} elementos con data-translate-attr`);
    
    attrElements.forEach(element => {
        const attrValue = element.getAttribute('data-translate-attr');
        if (!attrValue) {
            console.warn('[main.js] Elemento con data-translate-attr vacío:', element);
            return;
        }
        
        const [attr, key] = attrValue.split(':');
        
        if (!attr || !key) {
            console.warn(`[main.js] Formato inválido en data-translate-attr: ${attrValue}`);
            return;
        }
        
        if (translations[key] !== undefined && translations[key] !== '') {
            element.setAttribute(attr, translations[key]);
            updatedElements++;
        } else {
            console.warn(`[main.js] Falta traducción para atributo: ${key}`);
            missingTranslations.push(key);
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                element.style.border = '1px dashed orange';
                element.title = `Falta traducción: ${key}`;
            }
        }
    });
    
    // Actualizar el título de la página
    if (translations['meta.title']) {
        document.title = translations['meta.title'];
    } else if (translations['page.title']) { // Fallback común
        document.title = translations['page.title'];
    }
    
    // Mostrar resumen de traducciones faltantes
    if (missingTranslations.length > 0) {
        const uniqueMissing = [...new Set(missingTranslations)];
        console.warn(`[main.js] Se encontraron ${uniqueMissing.length} traducciones faltantes:`, uniqueMissing);
    }
    
    console.log('[main.js] Textos actualizados correctamente');
}

/**
 * Actualiza la apariencia de los botones de idioma según el idioma actual
 */
function updateLanguageButtonsAppearance() {
    if (!window.currentLanguage) {
        window.currentLanguage = 'es'; // Establecer un valor por defecto
    }
    
    console.log(`[main.js] Actualizando apariencia de botones para idioma: ${window.currentLanguage}`);
    
    // Buscar todos los botones de idioma en el documento
    const languageButtons = document.querySelectorAll('.language-flag');
    console.log(`[main.js] Encontrados ${languageButtons.length} botones de idioma para actualizar`);
    
    if (languageButtons.length === 0) {
        console.warn('[main.js] No se encontraron botones de idioma para actualizar');
        return;
    }
    
    // Actualizar la apariencia de los botones de idioma
    languageButtons.forEach(button => {
        try {
            const buttonLang = button.getAttribute('data-lang');
            if (!buttonLang) {
                console.warn('[main.js] Botón de idioma sin atributo data-lang:', button);
                return;
            }
            
            const isActive = buttonLang === window.currentLanguage;
            
            // Actualizar clases
            button.classList.toggle('active', isActive);
            
            // Actualizar estilos
            button.style.opacity = isActive ? '1' : '0.7';
            button.style.transform = isActive ? 'scale(1.1)' : 'scale(1)';
            button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            
            // Agregar transición suave
            button.style.transition = 'all 0.3s ease';
            
        } catch (error) {
            console.error('[main.js] Error al actualizar el botón de idioma:', error);
        }
    });
    
    console.log('[main.js] Apariencia de botones de idioma actualizada');
}

/**
 * Inicializa los botones de cambio de idioma
 */
function initializeLanguageButtons() {
    console.log('[main.js] Inicializando botones de cambio de idioma...');
    
    // Función para manejar el clic en un botón de idioma
    function handleLanguageButtonClick(event) {
        console.log('[main.js] Evento de clic detectado en botón de idioma');
        
        const button = event.target.closest('.language-flag'); // Get the actual button element
        if (!button) {
            console.error('[main.js] No se pudo obtener el botón del evento');
            return;
        }
        
        console.log('[main.js] Botón seleccionado:', button);
        
        const lang = button.getAttribute('data-lang'); // Now this should work correctly
        console.log(`[main.js] Idioma seleccionado desde data-lang: ${lang}`);
        
        if (!lang) {
            console.error('[main.js] El botón de idioma no tiene un atributo data-lang');
            console.log('[main.js] Atributos del botón:', button.attributes);
            return;
        }
        
        if (lang === window.currentLanguage) {
            console.log(`[main.js] El idioma ${lang} ya está seleccionado`);
            return;
        }
        
        console.log(`[main.js] Iniciando cambio de idioma a: ${lang}`);
        console.log(`[main.js] Idioma actual: ${window.currentLanguage}`);
        
        // Forzar el scroll al principio de la página para evitar problemas de posición
        window.scrollTo(0, 0);
        
        // Cambiar el idioma
        const success = changeLanguage(lang);
        console.log(`[main.js] Resultado del cambio de idioma a ${lang}:`, success ? 'Éxito' : 'Fallo');
        
        if (success) {
            // Actualizar la apariencia de los botones
            updateLanguageButtonsAppearance();
            
            // Guardar preferencia de idioma
            try {
                localStorage.setItem('preferredLanguage', lang);
                console.log(`[main.js] Preferencia de idioma guardada: ${lang}`);
                
                // Disparar un evento personalizado para notificar el cambio de idioma
                const event = new CustomEvent('languageChanged', { detail: { language: lang } });
                document.dispatchEvent(event);
                
            } catch (e) {
                console.error('[main.js] Error al guardar la preferencia de idioma:', e);
            }
        }
    }
    
    // Seleccionar el contenedor de los botones de idioma
    // Primero intentamos con .language-selector-container que es el contenedor principal
    let languageContainer = document.querySelector('.language-selector-container');
    
    // Si no lo encontramos, intentamos con .language-selector
    if (!languageContainer) {
        languageContainer = document.querySelector('.language-selector');
    }
    
    // Si aún no lo encontramos, mostramos un error
    if (!languageContainer) {
        console.error('[main.js] No se encontró el contenedor de idiomas');
        console.log('[main.js] Búsqueda de contenedores fallida, buscando cualquier elemento con clase que contenga "language" o "lang"');
        
        // Buscar cualquier elemento con clase que contenga 'language' o 'lang'
        const allElements = document.querySelectorAll('*');
        for (const el of allElements) {
            const classes = Array.from(el.classList || []);
            if (classes.some(cls => cls.toLowerCase().includes('language') || cls.toLowerCase().includes('lang'))) {
                languageContainer = el;
                console.log('[main.js] Contenedor de idiomas encontrado por clase:', classes);
                break;
            }
        }
        
        if (!languageContainer) {
            console.error('[main.js] No se pudo encontrar ningún contenedor de idiomas después de buscar en todo el documento');
            return;
        }
    }
    
    // Seleccionar todos los botones de idioma
    const languageButtons = document.querySelectorAll('.language-flag');
    console.log(`[main.js] Se encontraron ${languageButtons.length} botones de idioma`);
    
    if (languageButtons.length === 0) {
        console.error('[main.js] No se encontraron botones de idioma para inicializar');
        return;
    }
    
    // Adjuntar listeners a cada botón
    languageButtons.forEach((button, index) => {
        button.addEventListener('click', handleLanguageButtonClick);
        console.log(`[main.js] Listener de clic adjuntado al botón ${index} (${button.getAttribute('data-lang')})`);
    });
    
    // Actualizar la apariencia inicial de los botones
    updateLanguageButtonsAppearance();
    
    console.log(`[main.js] ${languageButtons.length} botones de idioma inicializados`);
}

// Exponer funciones necesarias en el ámbito global
window.changeLanguage = changeLanguage;
window.initializeLanguageButtons = initializeLanguageButtons;
window.updateTexts = updateTexts;

// Inicialización
function initializeMain() {
    console.log('[main.js] DOM cargado, inicializando página...');
    
    // Establecer el idioma predeterminado
    const defaultLanguage = 'es';
    
    // Obtener el idioma guardado o usar el predeterminado
    const savedLanguage = localStorage.getItem('preferredLanguage');
    const userLanguage = savedLanguage || defaultLanguage;
    
    console.log(`[main.js] Usando idioma: ${userLanguage} (guardado: ${savedLanguage || 'ninguno'})`);
    
    // Establecer el idioma en el documento
    document.documentElement.lang = userLanguage;
    
    // Cambiar al idioma guardado
    console.log(`[main.js] Intentando cambiar al idioma: ${userLanguage}`);
    const languageChanged = changeLanguage(userLanguage);
    
    if (!languageChanged) {
        console.warn(`[main.js] No se pudo cambiar al idioma ${userLanguage}, usando español por defecto`);
        changeLanguage('es');
    }
    
    // Actualizar textos
    updateTexts();
    
    // The initialization of language buttons is now handled by load-components.js
}

// Global click listener for debugging
document.addEventListener('click', (e) => {
    console.log('[main.js] Global click detected:', e.target);
}, true); // Use capture phase to catch events early

// ===== BACK TO TOP BUTTON FUNCTIONALITY =====

/**
 * Back to Top Button State Management
 */
const backToTopState = {
    isVisible: false,
    scrollThreshold: 300,
    element: null,
    isAnimating: false
};

/**
 * Initialize the back-to-top button functionality
 */
function initializeBackToTopButton() {
    console.log('[main.js] Initializing back-to-top button...');
    
    // Get the button element - try multiple possible IDs
    backToTopState.element = document.getElementById('backToTopBtn') || 
                             document.getElementById('backToTop') || 
                             document.querySelector('.back-to-top') ||
                             document.querySelector('.back-to-top-btn');
    
    if (!backToTopState.element) {
        console.error('[main.js] Back-to-top button element not found');
        return;
    }
    
    // Add click event listener
    backToTopState.element.addEventListener('click', handleBackToTopClick);
    
    // Add keyboard event listener for accessibility
    backToTopState.element.addEventListener('keydown', handleBackToTopKeydown);
    
    // Add scroll event listener with throttling
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(handleScroll, 16); // ~60fps
    }, { passive: true });
    
    // Initial check
    handleScroll();
    
    console.log('[main.js] Back-to-top button initialized successfully');
}

/**
 * Handle scroll events to show/hide the back-to-top button
 */
function handleScroll() {
    if (!backToTopState.element) return;
    
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const shouldShow = scrollTop > backToTopState.scrollThreshold;
    
    if (shouldShow && !backToTopState.isVisible) {
        showBackToTopButton();
    } else if (!shouldShow && backToTopState.isVisible) {
        hideBackToTopButton();
    }
}

/**
 * Show the back-to-top button with animation
 */
function showBackToTopButton() {
    if (!backToTopState.element || backToTopState.isVisible) return;
    
    backToTopState.isVisible = true;
    backToTopState.element.classList.add('visible');
    backToTopState.element.setAttribute('aria-hidden', 'false');
    
    console.log('[main.js] Back-to-top button shown');
}

/**
 * Hide the back-to-top button with animation
 */
function hideBackToTopButton() {
    if (!backToTopState.element || !backToTopState.isVisible) return;
    
    backToTopState.isVisible = false;
    backToTopState.element.classList.remove('visible');
    backToTopState.element.setAttribute('aria-hidden', 'true');
    
    console.log('[main.js] Back-to-top button hidden');
}

/**
 * Handle click events on the back-to-top button
 */
function handleBackToTopClick(event) {
    event.preventDefault();
    
    if (backToTopState.isAnimating) {
        console.log('[main.js] Back-to-top animation already in progress');
        return;
    }
    
    console.log('[main.js] Back-to-top button clicked, scrolling to top');
    scrollToTop();
}

/**
 * Handle keyboard events for accessibility
 */
function handleBackToTopKeydown(event) {
    // Handle Enter and Space keys
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleBackToTopClick(event);
    }
}

/**
 * Smooth scroll to top functionality
 */
function scrollToTop() {
    if (backToTopState.isAnimating) return;
    
    backToTopState.isAnimating = true;
    
    const startPosition = window.pageYOffset;
    const startTime = performance.now();
    const duration = 800; // 800ms for smooth scroll
    
    // Easing function for smooth animation
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
    }
    
    function animateScroll(currentTime) {
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easedProgress = easeInOutCubic(progress);
        
        const currentPosition = startPosition * (1 - easedProgress);
        window.scrollTo(0, currentPosition);
        
        if (progress < 1) {
            requestAnimationFrame(animateScroll);
        } else {
            backToTopState.isAnimating = false;
            console.log('[main.js] Scroll to top animation completed');
        }
    }
    
    requestAnimationFrame(animateScroll);
}

// Add back-to-top initialization to the main initialization function
const originalInitializeMain = initializeMain;
initializeMain = function() {
    originalInitializeMain();
    
    // Initialize back-to-top button after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeBackToTopButton);
    } else {
        initializeBackToTopButton();
    }
};

// Expose back-to-top functions globally if needed
window.initializeBackToTopButton = initializeBackToTopButton;
window.scrollToTop = scrollToTop;