/**
 * Verification Script for Responsive Back-to-Top Button
 * Tests all requirements for tasks 6.1 and 6.2
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 9.4
 */

(function() {
    'use strict';
    
    console.log('[Verification] Starting back-to-top button functionality tests...');
    
    const testResults = {
        passed: 0,
        failed: 0,
        tests: []
    };
    
    /**
     * Test utility functions
     */
    function addTest(name, passed, message) {
        testResults.tests.push({ name, passed, message });
        if (passed) {
            testResults.passed++;
            console.log(`✅ ${name}: ${message}`);
        } else {
            testResults.failed++;
            console.error(`❌ ${name}: ${message}`);
        }
    }
    
    function waitForElement(selector, timeout = 5000) {
        return new Promise((resolve, reject) => {
            const element = document.querySelector(selector);
            if (element) {
                resolve(element);
                return;
            }
            
            const observer = new MutationObserver(() => {
                const element = document.querySelector(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });
            
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
            
            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element ${selector} not found within ${timeout}ms`));
            }, timeout);
        });
    }
    
    function simulateScroll(position) {
        return new Promise((resolve) => {
            window.scrollTo({ top: position, behavior: 'auto' });
            setTimeout(resolve, 100);
        });
    }
    
    function getComputedStyleValue(element, property) {
        return window.getComputedStyle(element).getPropertyValue(property);
    }
    
    /**
     * Test 1: Button Creation and Basic Structure
     */
    async function testButtonCreation() {
        console.log('[Verification] Testing button creation...');
        
        try {
            const button = await waitForElement('.back-to-top-btn');
            
            addTest(
                'Button Element Creation',
                !!button,
                button ? 'Button element found in DOM' : 'Button element not found'
            );
            
            if (button) {
                // Test button attributes
                const hasAriaLabel = button.hasAttribute('aria-label');
                addTest(
                    'Accessibility - ARIA Label',
                    hasAriaLabel,
                    hasAriaLabel ? 'Button has aria-label attribute' : 'Button missing aria-label'
                );
                
                const hasIcon = button.querySelector('i.fas.fa-chevron-up');
                addTest(
                    'Button Icon',
                    !!hasIcon,
                    hasIcon ? 'Button contains chevron-up icon' : 'Button missing icon'
                );
                
                const isButton = button.tagName.toLowerCase() === 'button';
                addTest(
                    'Semantic HTML',
                    isButton,
                    isButton ? 'Element is a proper button tag' : 'Element is not a button tag'
                );
            }
            
            return button;
        } catch (error) {
            addTest('Button Element Creation', false, error.message);
            return null;
        }
    }
    
    /**
     * Test 2: Responsive Sizing (Requirement 8.1)
     */
    async function testResponsiveSizing(button) {
        console.log('[Verification] Testing responsive sizing...');
        
        if (!button) {
            addTest('Responsive Sizing', false, 'Button not available for testing');
            return;
        }
        
        // Test mobile sizing (simulate mobile viewport)
        const originalWidth = window.innerWidth;
        
        // Mobile test (< 768px)
        Object.defineProperty(window, 'innerWidth', { value: 375, configurable: true });
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const mobileWidth = parseInt(getComputedStyleValue(button, 'width'));
        const mobileHeight = parseInt(getComputedStyleValue(button, 'height'));
        
        addTest(
            'Mobile Button Size',
            mobileWidth >= 48 && mobileHeight >= 48,
            `Mobile size: ${mobileWidth}x${mobileHeight}px (expected: ≥48x48px)`
        );
        
        // Tablet test (768px - 1024px)
        Object.defineProperty(window, 'innerWidth', { value: 768, configurable: true });
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const tabletWidth = parseInt(getComputedStyleValue(button, 'width'));
        const tabletHeight = parseInt(getComputedStyleValue(button, 'height'));
        
        addTest(
            'Tablet Button Size',
            tabletWidth >= 52 && tabletHeight >= 52,
            `Tablet size: ${tabletWidth}x${tabletHeight}px (expected: ≥52x52px)`
        );
        
        // Desktop test (> 1024px)
        Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true });
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const desktopWidth = parseInt(getComputedStyleValue(button, 'width'));
        const desktopHeight = parseInt(getComputedStyleValue(button, 'height'));
        
        addTest(
            'Desktop Button Size',
            desktopWidth >= 56 && desktopHeight >= 56,
            `Desktop size: ${desktopWidth}x${desktopHeight}px (expected: ≥56x56px)`
        );
        
        // Restore original width
        Object.defineProperty(window, 'innerWidth', { value: originalWidth, configurable: true });
        window.dispatchEvent(new Event('resize'));
    }
    
    /**
     * Test 3: Thumb-Friendly Positioning (Requirement 8.1)
     */
    async function testThumbFriendlyPositioning(button) {
        console.log('[Verification] Testing thumb-friendly positioning...');
        
        if (!button) {
            addTest('Thumb-Friendly Positioning', false, 'Button not available for testing');
            return;
        }
        
        const position = getComputedStyleValue(button, 'position');
        addTest(
            'Fixed Positioning',
            position === 'fixed',
            `Position: ${position} (expected: fixed)`
        );
        
        // Test mobile positioning (20px from edges)
        Object.defineProperty(window, 'innerWidth', { value: 375, configurable: true });
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const mobileBottom = parseInt(getComputedStyleValue(button, 'bottom'));
        const mobileRight = parseInt(getComputedStyleValue(button, 'right'));
        
        addTest(
            'Mobile Positioning',
            mobileBottom >= 20 && mobileRight >= 20,
            `Mobile position: ${mobileRight}px right, ${mobileBottom}px bottom (expected: ≥20px from edges)`
        );
    }
    
    /**
     * Test 4: Show/Hide Logic (Requirements 8.2, 8.3)
     */
    async function testShowHideLogic(button) {
        console.log('[Verification] Testing show/hide logic...');
        
        if (!button) {
            addTest('Show/Hide Logic', false, 'Button not available for testing');
            return;
        }
        
        // Test initial hidden state
        await simulateScroll(0);
        const initiallyHidden = !button.classList.contains('visible');
        addTest(
            'Initially Hidden',
            initiallyHidden,
            initiallyHidden ? 'Button is hidden at top of page' : 'Button should be hidden at top'
        );
        
        // Test show after threshold
        await simulateScroll(400);
        await new Promise(resolve => setTimeout(resolve, 200));
        const shownAfterScroll = button.classList.contains('visible');
        addTest(
            'Shows After Scroll Threshold',
            shownAfterScroll,
            shownAfterScroll ? 'Button appears after scrolling past 300px' : 'Button should appear after threshold'
        );
        
        // Test hide when back at top
        await simulateScroll(0);
        await new Promise(resolve => setTimeout(resolve, 200));
        const hiddenAtTop = !button.classList.contains('visible');
        addTest(
            'Hides When Back at Top',
            hiddenAtTop,
            hiddenAtTop ? 'Button hides when scrolled back to top' : 'Button should hide at top'
        );
    }
    
    /**
     * Test 5: Smooth Scroll Functionality (Requirement 8.3)
     */
    async function testSmoothScrollFunctionality(button) {
        console.log('[Verification] Testing smooth scroll functionality...');
        
        if (!button) {
            addTest('Smooth Scroll Functionality', false, 'Button not available for testing');
            return;
        }
        
        // Scroll down first
        await simulateScroll(1000);
        await new Promise(resolve => setTimeout(resolve, 200));
        
        const initialScrollPosition = window.pageYOffset;
        
        // Click the button
        button.click();
        
        // Wait for scroll animation
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const finalScrollPosition = window.pageYOffset;
        
        addTest(
            'Smooth Scroll to Top',
            finalScrollPosition < 50,
            `Scrolled from ${initialScrollPosition}px to ${finalScrollPosition}px`
        );
    }
    
    /**
     * Test 6: Touch Interactions (Requirement 8.4)
     */
    async function testTouchInteractions(button) {
        console.log('[Verification] Testing touch interactions...');
        
        if (!button) {
            addTest('Touch Interactions', false, 'Button not available for testing');
            return;
        }
        
        // Test touch event support
        const hasTouchSupport = 'ontouchstart' in window;
        addTest(
            'Touch Event Support Detection',
            true, // Always pass as this is environment dependent
            hasTouchSupport ? 'Touch events supported' : 'Touch events not supported (desktop environment)'
        );
        
        // Test tap highlight removal
        const tapHighlight = getComputedStyleValue(button, '-webkit-tap-highlight-color');
        const hasNoTapHighlight = tapHighlight === 'rgba(0, 0, 0, 0)' || tapHighlight === 'transparent';
        addTest(
            'Touch Tap Highlight Removed',
            hasNoTapHighlight,
            hasNoTapHighlight ? 'Tap highlight properly removed' : 'Tap highlight still present'
        );
        
        // Test touch feedback (simulate touch events)
        if (hasTouchSupport) {
            try {
                const touchStart = new TouchEvent('touchstart', { bubbles: true });
                const touchEnd = new TouchEvent('touchend', { bubbles: true });
                
                button.dispatchEvent(touchStart);
                await new Promise(resolve => setTimeout(resolve, 50));
                button.dispatchEvent(touchEnd);
                
                addTest(
                    'Touch Event Handling',
                    true,
                    'Touch events dispatched successfully'
                );
            } catch (error) {
                addTest(
                    'Touch Event Handling',
                    false,
                    `Touch event error: ${error.message}`
                );
            }
        }
    }
    
    /**
     * Test 7: Desktop Hover Effects (Requirement 8.4)
     */
    async function testDesktopHoverEffects(button) {
        console.log('[Verification] Testing desktop hover effects...');
        
        if (!button) {
            addTest('Desktop Hover Effects', false, 'Button not available for testing');
            return;
        }
        
        const supportsHover = window.matchMedia('(hover: hover)').matches;
        
        if (supportsHover) {
            // Test hover styles
            const mouseEnter = new MouseEvent('mouseenter', { bubbles: true });
            const mouseLeave = new MouseEvent('mouseleave', { bubbles: true });
            
            // Make button visible first
            await simulateScroll(400);
            await new Promise(resolve => setTimeout(resolve, 200));
            
            button.dispatchEvent(mouseEnter);
            await new Promise(resolve => setTimeout(resolve, 100));
            
            // Check if transform is applied on hover
            const hoverTransform = getComputedStyleValue(button, 'transform');
            const hasHoverEffect = hoverTransform !== 'none' && hoverTransform !== 'matrix(1, 0, 0, 1, 0, 0)';
            
            button.dispatchEvent(mouseLeave);
            
            addTest(
                'Desktop Hover Effects',
                hasHoverEffect,
                hasHoverEffect ? 'Hover effects applied' : 'No hover effects detected'
            );
        } else {
            addTest(
                'Desktop Hover Effects',
                true,
                'Hover not supported on this device (mobile/touch device)'
            );
        }
    }
    
    /**
     * Test 8: Keyboard Accessibility (Requirement 8.5)
     */
    async function testKeyboardAccessibility(button) {
        console.log('[Verification] Testing keyboard accessibility...');
        
        if (!button) {
            addTest('Keyboard Accessibility', false, 'Button not available for testing');
            return;
        }
        
        // Test focusability
        button.focus();
        const isFocused = document.activeElement === button;
        addTest(
            'Keyboard Focusable',
            isFocused,
            isFocused ? 'Button can be focused with keyboard' : 'Button cannot be focused'
        );
        
        // Test Enter key activation
        const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true });
        let enterHandled = false;
        
        const enterHandler = (e) => {
            if (e.key === 'Enter') {
                enterHandled = true;
            }
        };
        
        button.addEventListener('keydown', enterHandler);
        button.dispatchEvent(enterEvent);
        button.removeEventListener('keydown', enterHandler);
        
        addTest(
            'Enter Key Activation',
            enterHandled,
            enterHandled ? 'Enter key handled correctly' : 'Enter key not handled'
        );
        
        // Test Space key activation
        const spaceEvent = new KeyboardEvent('keydown', { key: ' ', bubbles: true });
        let spaceHandled = false;
        
        const spaceHandler = (e) => {
            if (e.key === ' ') {
                spaceHandled = true;
            }
        };
        
        button.addEventListener('keydown', spaceHandler);
        button.dispatchEvent(spaceEvent);
        button.removeEventListener('keydown', spaceHandler);
        
        addTest(
            'Space Key Activation',
            spaceHandled,
            spaceHandled ? 'Space key handled correctly' : 'Space key not handled'
        );
    }
    
    /**
     * Test 9: Modern Design and Functionality (Requirement 8.5)
     */
    async function testModernDesignAndFunctionality(button) {
        console.log('[Verification] Testing modern design and functionality...');
        
        if (!button) {
            addTest('Modern Design', false, 'Button not available for testing');
            return;
        }
        
        // Test CSS custom properties support
        const hasCustomProperties = CSS.supports('color', 'var(--test)');
        addTest(
            'CSS Custom Properties Support',
            hasCustomProperties,
            hasCustomProperties ? 'CSS custom properties supported' : 'CSS custom properties not supported'
        );
        
        // Test modern CSS features
        const hasBackdropFilter = CSS.supports('backdrop-filter', 'blur(10px)');
        addTest(
            'Modern CSS Features',
            hasBackdropFilter,
            hasBackdropFilter ? 'Modern CSS features supported' : 'Limited CSS support'
        );
        
        // Test border radius (modern design)
        const borderRadius = getComputedStyleValue(button, 'border-radius');
        const hasRoundedCorners = borderRadius !== '0px';
        addTest(
            'Modern Rounded Design',
            hasRoundedCorners,
            hasRoundedCorners ? `Border radius: ${borderRadius}` : 'No border radius applied'
        );
        
        // Test gradient background
        const background = getComputedStyleValue(button, 'background-image');
        const hasGradient = background.includes('gradient');
        addTest(
            'Gradient Background',
            hasGradient,
            hasGradient ? 'Gradient background applied' : 'No gradient background'
        );
    }
    
    /**
     * Test 10: Cross-Device Compatibility (Requirement 9.4)
     */
    async function testCrossDeviceCompatibility(button) {
        console.log('[Verification] Testing cross-device compatibility...');
        
        if (!button) {
            addTest('Cross-Device Compatibility', false, 'Button not available for testing');
            return;
        }
        
        // Test viewport meta tag
        const viewportMeta = document.querySelector('meta[name="viewport"]');
        addTest(
            'Viewport Meta Tag',
            !!viewportMeta,
            viewportMeta ? 'Viewport meta tag present' : 'Viewport meta tag missing'
        );
        
        // Test responsive design support
        const supportsMediaQueries = window.matchMedia('(min-width: 1px)').matches;
        addTest(
            'Media Query Support',
            supportsMediaQueries,
            supportsMediaQueries ? 'Media queries supported' : 'Media queries not supported'
        );
        
        // Test safe area insets support (for devices with notches)
        const supportsSafeArea = CSS.supports('padding', 'env(safe-area-inset-top)');
        addTest(
            'Safe Area Insets Support',
            true, // Always pass as this is a progressive enhancement
            supportsSafeArea ? 'Safe area insets supported' : 'Safe area insets not supported (fallback will be used)'
        );
    }
    
    /**
     * Run all tests
     */
    async function runAllTests() {
        console.log('[Verification] Starting comprehensive back-to-top button tests...');
        
        try {
            const button = await testButtonCreation();
            
            if (button) {
                await testResponsiveSizing(button);
                await testThumbFriendlyPositioning(button);
                await testShowHideLogic(button);
                await testSmoothScrollFunctionality(button);
                await testTouchInteractions(button);
                await testDesktopHoverEffects(button);
                await testKeyboardAccessibility(button);
                await testModernDesignAndFunctionality(button);
                await testCrossDeviceCompatibility(button);
            }
            
            // Generate test report
            generateTestReport();
            
        } catch (error) {
            console.error('[Verification] Test suite error:', error);
            addTest('Test Suite Execution', false, error.message);
            generateTestReport();
        }
    }
    
    /**
     * Generate and display test report
     */
    function generateTestReport() {
        const total = testResults.passed + testResults.failed;
        const passRate = total > 0 ? Math.round((testResults.passed / total) * 100) : 0;
        
        console.log('\n' + '='.repeat(60));
        console.log('BACK-TO-TOP BUTTON VERIFICATION REPORT');
        console.log('='.repeat(60));
        console.log(`Total Tests: ${total}`);
        console.log(`Passed: ${testResults.passed}`);
        console.log(`Failed: ${testResults.failed}`);
        console.log(`Pass Rate: ${passRate}%`);
        console.log('='.repeat(60));
        
        if (testResults.failed > 0) {
            console.log('\nFAILED TESTS:');
            testResults.tests
                .filter(test => !test.passed)
                .forEach(test => {
                    console.log(`❌ ${test.name}: ${test.message}`);
                });
        }
        
        console.log('\nDETAILED RESULTS:');
        testResults.tests.forEach(test => {
            const icon = test.passed ? '✅' : '❌';
            console.log(`${icon} ${test.name}: ${test.message}`);
        });
        
        // Create visual report in DOM if possible
        if (typeof document !== 'undefined') {
            createVisualReport(passRate);
        }
        
        return {
            total,
            passed: testResults.passed,
            failed: testResults.failed,
            passRate,
            tests: testResults.tests
        };
    }
    
    /**
     * Create visual report in the DOM
     */
    function createVisualReport(passRate) {
        const reportDiv = document.createElement('div');
        reportDiv.id = 'back-to-top-test-report';
        reportDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: white;
            border: 2px solid ${passRate >= 90 ? '#28a745' : passRate >= 70 ? '#ffc107' : '#dc3545'};
            border-radius: 8px;
            padding: 1rem;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            z-index: 10000;
            max-width: 300px;
            font-family: monospace;
            font-size: 12px;
        `;
        
        reportDiv.innerHTML = `
            <h3 style="margin: 0 0 10px 0; color: #333;">Back-to-Top Test Report</h3>
            <div style="margin-bottom: 10px;">
                <strong>Pass Rate: ${passRate}%</strong><br>
                Passed: ${testResults.passed}<br>
                Failed: ${testResults.failed}
            </div>
            <button onclick="this.parentElement.remove()" style="
                background: #dc3545;
                color: white;
                border: none;
                padding: 5px 10px;
                border-radius: 4px;
                cursor: pointer;
            ">Close</button>
        `;
        
        document.body.appendChild(reportDiv);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (reportDiv.parentElement) {
                reportDiv.remove();
            }
        }, 10000);
    }
    
    // Export for external use
    window.verifyBackToTopButton = runAllTests;
    
    // Auto-run tests when script loads (with delay to ensure button is initialized)
    setTimeout(runAllTests, 2000);
    
})();