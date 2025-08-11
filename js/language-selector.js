/**
 * Language Selector Controller
 * Handles language switching functionality for both desktop and mobile
 */
class LanguageSelectorController {
    constructor() {
        this.desktopLangButtons = document.querySelectorAll('.desktop-nav .lang-btn');
        this.mobileLangButtons = document.querySelectorAll('.mobile-language-selector .lang-btn');
        this.currentLanguage = 'es'; // Default language
        
        this.init();
    }
    
    init() {
        if (this.desktopLangButtons.length === 0 && this.mobileLangButtons.length === 0) {
            console.warn('Language selector buttons not found');
            return;
        }
        
        this.loadSavedLanguage();
        this.bindEvents();
        this.updateActiveStates();
    }
    
    bindEvents() {
        // Desktop language buttons
        this.desktopLangButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = button.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
            
            // Enhanced keyboard support
            button.addEventListener('keydown', (e) => {
                this.handleLanguageKeyboard(e, button, this.desktopLangButtons);
            });
        });
        
        // Mobile language buttons
        this.mobileLangButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = button.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
            
            // Enhanced keyboard support
            button.addEventListener('keydown', (e) => {
                this.handleLanguageKeyboard(e, button, this.mobileLangButtons);
            });
        });
    }
    
    handleLanguageKeyboard(e, currentButton, buttonGroup) {
        const lang = currentButton.getAttribute('data-lang');
        
        // Handle Enter and Space
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.switchLanguage(lang);
            return;
        }
        
        // Handle Arrow keys for language selector navigation
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            const buttons = Array.from(buttonGroup);
            const currentIndex = buttons.indexOf(currentButton);
            
            let nextIndex;
            if (e.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % buttons.length;
            } else {
                nextIndex = currentIndex === 0 ? buttons.length - 1 : currentIndex - 1;
            }
            
            buttons[nextIndex].focus();
        }
        
        // Handle Home/End keys
        if (e.key === 'Home') {
            e.preventDefault();
            buttonGroup[0].focus();
        }
        
        if (e.key === 'End') {
            e.preventDefault();
            buttonGroup[buttonGroup.length - 1].focus();
        }
    }
    
    switchLanguage(newLanguage) {
        if (newLanguage === this.currentLanguage) {
            return; // Already selected
        }
        
        const previousLanguage = this.currentLanguage;
        this.currentLanguage = newLanguage;
        
        // Update active states
        this.updateActiveStates();
        
        // Save language preference
        this.saveLanguagePreference(newLanguage);
        
        // Announce language change to screen readers
        const languageName = newLanguage === 'es' ? 'Spanish' : 'English';
        this.announceToScreenReader(`Language changed to ${languageName}`);
        
        // Trigger language change event for future translation integration
        this.dispatchLanguageChangeEvent(newLanguage, previousLanguage);
        
        // Future: Apply translations
        this.applyTranslations(newLanguage);
    }
    
    announceToScreenReader(message) {
        // Create a live region for screen reader announcements
        let liveRegion = document.getElementById('language-announcements');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'language-announcements';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }
        
        // Clear previous message and set new one
        liveRegion.textContent = '';
        setTimeout(() => {
            liveRegion.textContent = message;
        }, 100);
        
        // Clear the message after a delay
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1500);
    }
    
    updateActiveStates() {
        // Update desktop buttons
        this.desktopLangButtons.forEach(button => {
            const lang = button.getAttribute('data-lang');
            const isActive = lang === this.currentLanguage;
            
            if (isActive) {
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');
            } else {
                button.classList.remove('active');
                button.setAttribute('aria-pressed', 'false');
            }
        });
        
        // Update mobile buttons
        this.mobileLangButtons.forEach(button => {
            const lang = button.getAttribute('data-lang');
            const isActive = lang === this.currentLanguage;
            
            if (isActive) {
                button.classList.add('active');
                button.setAttribute('aria-pressed', 'true');
            } else {
                button.classList.remove('active');
                button.setAttribute('aria-pressed', 'false');
            }
        });
    }
    
    loadSavedLanguage() {
        try {
            const savedLanguage = localStorage.getItem('petgas-language');
            if (savedLanguage && (savedLanguage === 'es' || savedLanguage === 'en')) {
                this.currentLanguage = savedLanguage;
            }
        } catch (error) {
            console.warn('Could not load saved language preference:', error);
            // Fallback to browser language detection
            this.detectBrowserLanguage();
        }
    }
    
    saveLanguagePreference(language) {
        try {
            localStorage.setItem('petgas-language', language);
        } catch (error) {
            console.warn('Could not save language preference:', error);
        }
    }
    
    detectBrowserLanguage() {
        try {
            const browserLang = navigator.language || navigator.userLanguage;
            if (browserLang && browserLang.toLowerCase().startsWith('en')) {
                this.currentLanguage = 'en';
            } else {
                this.currentLanguage = 'es'; // Default to Spanish
            }
        } catch (error) {
            console.warn('Could not detect browser language:', error);
            this.currentLanguage = 'es';
        }
    }
    
    dispatchLanguageChangeEvent(newLanguage, previousLanguage) {
        const event = new CustomEvent('languageChanged', {
            detail: {
                newLanguage,
                previousLanguage,
                timestamp: Date.now()
            },
            bubbles: true
        });
        
        document.dispatchEvent(event);
    }
    
    applyTranslations(language) {
        // Foundation for future translation integration
        const elementsWithTranslations = document.querySelectorAll('[data-translate]');
        
        elementsWithTranslations.forEach(element => {
            const translationKey = element.getAttribute('data-translate');
            
            // Future: Get translation from translation service/object
            // For now, we'll just add a data attribute to track the current language
            element.setAttribute('data-current-lang', language);
            
            // Placeholder for actual translation logic
            // const translatedText = this.getTranslation(translationKey, language);
            // if (translatedText) {
            //     element.textContent = translatedText;
            // }
        });
        
        // Update document language attribute
        document.documentElement.setAttribute('lang', language);
        
        // Log for debugging
        console.log(`Language switched to: ${language}`);
    }
    
    // Future method for getting translations
    getTranslation(key, language) {
        // This will be implemented when translation data is available
        // For now, return null to maintain current text
        return null;
    }
    
    // Public method to get current language
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    // Public method to programmatically switch language
    setLanguage(language) {
        if (language === 'es' || language === 'en') {
            this.switchLanguage(language);
        } else {
            console.warn('Invalid language code. Use "es" or "en".');
        }
    }
    
    // Public method to check if language is supported
    isLanguageSupported(language) {
        return language === 'es' || language === 'en';
    }
}

// Initialize language selector when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageSelectorController = new LanguageSelectorController();
});

// Listen for language change events (for other components)
document.addEventListener('languageChanged', (event) => {
    console.log('Language changed:', event.detail);
    // Other components can listen to this event and react accordingly
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LanguageSelectorController;
}