// Mobile Detection System for PETGAS - DISABLED
console.log('[mobile-detection.js] Mobile detection is currently disabled');

class MobileDetection {
    constructor() {
        console.log('[mobile-detection.js] Mobile detection is disabled');
    }
    
    init() {
        console.log('[mobile-detection.js] Mobile detection is disabled');
        // Mobile detection is disabled - do nothing
        return;
    }
    
    // Empty methods to prevent any functionality
    detectDevice() { return { isMobile: false }; }
    shouldShowMobile() { return false; }
    isOnMobileSite() { return false; }
    getSavedPreference() { return null; }
    savePreference() {}
    showMobileModal() {}
    attachModalEvents() {}
    handleMobileChoice() {}
    handleDesktopChoice() {}
    hideModal() {}
    redirectToMobile() {}
}

// Initialize mobile detection when DOM is ready
function initMobileDetection() {
    console.log('[mobile-detection.js] Initializing disabled mobile detection');
    return new MobileDetection();
}

// Export for global use
window.MobileDetection = MobileDetection;
window.initMobileDetection = initMobileDetection;

// Add CSS to hide any mobile-specific elements that might be in the DOM
const style = document.createElement('style');
style.textContent = `
    /* Hide mobile detection elements */
    #mobile-detection-modal,
    .mobile-detection-modal {
        display: none !important;
    }
`;
document.head.appendChild(style);
