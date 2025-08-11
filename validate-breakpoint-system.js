/**
 * Validation Script for Mobile-First Responsive Breakpoint System
 * PETGAS - Mobile Responsive Optimization
 * 
 * This script validates that the breakpoint system is working correctly
 * across all target devices and screen sizes.
 */

class BreakpointSystemValidator {
    constructor() {
        this.testResults = [];
        this.targetBreakpoints = {
            xs: 320,   // iPhone SE
            sm: 390,   // iPhone 12/13/14
            md: 428,   // iPhone 12/13/14 Plus
            lg: 768,   // iPad Mini
            xl: 820,   // iPad
            '2xl': 1024, // iPad Pro
            '3xl': 1200, // Desktop
            '4xl': 1440  // Large Desktop
        };
        
        this.deviceTargets = [
            { name: 'iPhone SE', width: 320, height: 568, breakpoint: 'xs' },
            { name: 'iPhone 12', width: 390, height: 844, breakpoint: 'sm' },
            { name: 'iPhone 12 Plus', width: 428, height: 926, breakpoint: 'md' },
            { name: 'iPad Mini', width: 768, height: 1024, breakpoint: 'lg' },
            { name: 'iPad', width: 820, height: 1180, breakpoint: 'xl' },
            { name: 'iPad Pro', width: 1024, height: 1366, breakpoint: '2xl' },
            { name: 'Desktop', width: 1200, height: 800, breakpoint: '3xl' },
            { name: 'Large Desktop', width: 1440, height: 900, breakpoint: '4xl' }
        ];
    }
    
    /**
     * Run all validation tests
     */
    async runValidation() {
        console.log('[Validator] Starting breakpoint system validation...');
        
        // Test 1: CSS Custom Properties
        this.testCSSCustomProperties();
        
        // Test 2: Device Detection Availability
        this.testDeviceDetectionAvailability();
        
        // Test 3: Breakpoint Detection Logic
        this.testBreakpointDetectionLogic();
        
        // Test 4: Responsive Values
        this.testResponsiveValues();
        
        // Test 5: Media Query Functionality
        await this.testMediaQueryFunctionality();
        
        // Test 6: Touch Target Sizes
        this.testTouchTargetSizes();
        
        // Test 7: Component Heights
        this.testComponentHeights();
        
        // Test 8: Grid System
        this.testGridSystem();
        
        // Generate report
        this.generateReport();
        
        return this.testResults;
    }
    
    /**
     * Test CSS Custom Properties are defined
     */
    testCSSCustomProperties() {
        console.log('[Validator] Testing CSS custom properties...');
        
        const rootStyles = getComputedStyle(document.documentElement);
        const requiredProperties = [
            // Breakpoints
            '--breakpoint-xs',
            '--breakpoint-sm', 
            '--breakpoint-md',
            '--breakpoint-lg',
            '--breakpoint-xl',
            '--breakpoint-2xl',
            '--breakpoint-3xl',
            '--breakpoint-4xl',
            
            // Spacing
            '--spacing-xs',
            '--spacing-sm',
            '--spacing-md',
            '--spacing-lg',
            '--spacing-xl',
            '--spacing-2xl',
            '--spacing-3xl',
            
            // Typography
            '--font-size-xs',
            '--font-size-sm',
            '--font-size-base',
            '--font-size-lg',
            '--font-size-xl',
            '--font-size-2xl',
            '--font-size-3xl',
            
            // Component-specific
            '--header-height-mobile',
            '--header-height-desktop',
            '--touch-target-min',
            '--slider-height-mobile',
            '--slider-height-desktop',
            '--back-to-top-size-mobile',
            '--back-to-top-size-desktop'
        ];
        
        const missingProperties = [];
        const definedProperties = [];
        
        requiredProperties.forEach(property => {
            const value = rootStyles.getPropertyValue(property).trim();
            if (value) {
                definedProperties.push({ property, value });
            } else {
                missingProperties.push(property);
            }
        });
        
        this.addTestResult(
            'CSS Custom Properties',
            missingProperties.length === 0 ? 'success' : 'error',
            `${definedProperties.length}/${requiredProperties.length} properties defined`,
            {
                defined: definedProperties,
                missing: missingProperties
            }
        );
    }
    
    /**
     * Test Device Detection System Availability
     */
    testDeviceDetectionAvailability() {
        console.log('[Validator] Testing device detection availability...');
        
        const hasDeviceDetection = typeof window.DeviceDetection !== 'undefined';
        const hasResponsiveUtils = typeof window.ResponsiveUtils !== 'undefined';
        
        if (hasDeviceDetection && window.DeviceDetection) {
            const device = window.DeviceDetection;
            const methods = [
                'isIPhone', 'isIPad', 'isIOS', 'isAndroid',
                'isMobile', 'isTablet', 'isDesktop',
                'hasTouch', 'hasHover', 'hasPointer',
                'getCurrentBreakpoint', 'matchesBreakpoint',
                'getViewportSize', 'getScreenSize'
            ];
            
            const availableMethods = methods.filter(method => 
                typeof device[method] === 'function'
            );
            
            this.addTestResult(
                'Device Detection System',
                availableMethods.length === methods.length ? 'success' : 'warning',
                `${availableMethods.length}/${methods.length} methods available`,
                { availableMethods, expectedMethods: methods }
            );
        } else {
            this.addTestResult(
                'Device Detection System',
                'error',
                'DeviceDetection not available',
                { hasDeviceDetection, hasResponsiveUtils }
            );
        }
    }
    
    /**
     * Test Breakpoint Detection Logic
     */
    testBreakpointDetectionLogic() {
        console.log('[Validator] Testing breakpoint detection logic...');
        
        if (!window.DeviceDetection) {
            this.addTestResult(
                'Breakpoint Detection Logic',
                'error',
                'DeviceDetection not available'
            );
            return;
        }
        
        const device = window.DeviceDetection;
        const currentWidth = window.innerWidth;
        const detectedBreakpoint = device.getCurrentBreakpoint();
        
        // Determine expected breakpoint
        let expectedBreakpoint = 'xs';
        for (const [bp, width] of Object.entries(this.targetBreakpoints)) {
            if (currentWidth >= width) {
                expectedBreakpoint = bp;
            }
        }
        
        const isCorrect = detectedBreakpoint === expectedBreakpoint;
        
        this.addTestResult(
            'Breakpoint Detection Logic',
            isCorrect ? 'success' : 'error',
            `Current: ${detectedBreakpoint}, Expected: ${expectedBreakpoint} (${currentWidth}px)`,
            {
                currentWidth,
                detectedBreakpoint,
                expectedBreakpoint,
                allBreakpoints: this.targetBreakpoints
            }
        );
        
        // Test matchesBreakpoint method
        const matchTests = Object.keys(this.targetBreakpoints).map(bp => {
            const shouldMatch = currentWidth >= this.targetBreakpoints[bp];
            const actualMatch = device.matchesBreakpoint(bp);
            return {
                breakpoint: bp,
                shouldMatch,
                actualMatch,
                correct: shouldMatch === actualMatch
            };
        });
        
        const correctMatches = matchTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Breakpoint Matching Logic',
            correctMatches === matchTests.length ? 'success' : 'error',
            `${correctMatches}/${matchTests.length} breakpoint matches correct`,
            { matchTests }
        );
    }
    
    /**
     * Test Responsive Values
     */
    testResponsiveValues() {
        console.log('[Validator] Testing responsive values...');
        
        const rootStyles = getComputedStyle(document.documentElement);
        
        // Test that breakpoint values are in em units
        const breakpointTests = Object.keys(this.targetBreakpoints).map(bp => {
            const cssValue = rootStyles.getPropertyValue(`--breakpoint-${bp}`).trim();
            const isEmUnit = cssValue.endsWith('em');
            const expectedEm = (this.targetBreakpoints[bp] / 16) + 'em';
            
            return {
                breakpoint: bp,
                cssValue,
                expectedEm,
                isEmUnit,
                correct: cssValue === expectedEm
            };
        });
        
        const correctBreakpoints = breakpointTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Breakpoint Values',
            correctBreakpoints === breakpointTests.length ? 'success' : 'warning',
            `${correctBreakpoints}/${breakpointTests.length} breakpoint values correct`,
            { breakpointTests }
        );
        
        // Test spacing values
        const spacingValues = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
        const spacingTests = spacingValues.map(size => {
            const cssValue = rootStyles.getPropertyValue(`--spacing-${size}`).trim();
            const hasValue = cssValue !== '';
            const isRemUnit = cssValue.endsWith('rem');
            
            return {
                size,
                cssValue,
                hasValue,
                isRemUnit
            };
        });
        
        const validSpacing = spacingTests.filter(test => test.hasValue && test.isRemUnit).length;
        
        this.addTestResult(
            'Spacing Values',
            validSpacing === spacingTests.length ? 'success' : 'warning',
            `${validSpacing}/${spacingTests.length} spacing values valid`,
            { spacingTests }
        );
    }
    
    /**
     * Test Media Query Functionality
     */
    async testMediaQueryFunctionality() {
        console.log('[Validator] Testing media query functionality...');
        
        const mediaQueryTests = [];
        
        // Test each breakpoint media query
        for (const [bp, width] of Object.entries(this.targetBreakpoints)) {
            const mediaQuery = `(min-width: ${width / 16}em)`;
            const matches = window.matchMedia(mediaQuery).matches;
            const shouldMatch = window.innerWidth >= width;
            
            mediaQueryTests.push({
                breakpoint: bp,
                mediaQuery,
                width,
                currentWidth: window.innerWidth,
                matches,
                shouldMatch,
                correct: matches === shouldMatch
            });
        }
        
        const correctQueries = mediaQueryTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Media Query Functionality',
            correctQueries === mediaQueryTests.length ? 'success' : 'error',
            `${correctQueries}/${mediaQueryTests.length} media queries working correctly`,
            { mediaQueryTests }
        );
    }
    
    /**
     * Test Touch Target Sizes
     */
    testTouchTargetSizes() {
        console.log('[Validator] Testing touch target sizes...');
        
        const rootStyles = getComputedStyle(document.documentElement);
        
        const touchTargets = [
            { name: 'Minimum', property: '--touch-target-min', expected: '44px' },
            { name: 'Comfortable', property: '--touch-target-comfortable', expected: '48px' },
            { name: 'Large', property: '--touch-target-large', expected: '56px' }
        ];
        
        const touchTargetTests = touchTargets.map(target => {
            const cssValue = rootStyles.getPropertyValue(target.property).trim();
            const correct = cssValue === target.expected;
            
            return {
                name: target.name,
                property: target.property,
                cssValue,
                expected: target.expected,
                correct
            };
        });
        
        const correctTargets = touchTargetTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Touch Target Sizes',
            correctTargets === touchTargetTests.length ? 'success' : 'warning',
            `${correctTargets}/${touchTargetTests.length} touch target sizes correct`,
            { touchTargetTests }
        );
    }
    
    /**
     * Test Component Heights
     */
    testComponentHeights() {
        console.log('[Validator] Testing component heights...');
        
        const rootStyles = getComputedStyle(document.documentElement);
        
        const componentHeights = [
            { name: 'Header Mobile', property: '--header-height-mobile', expected: '56px' },
            { name: 'Header Mobile Large', property: '--header-height-mobile-lg', expected: '60px' },
            { name: 'Header Tablet', property: '--header-height-tablet', expected: '70px' },
            { name: 'Header Desktop', property: '--header-height-desktop', expected: '80px' },
            { name: 'Slider Mobile', property: '--slider-height-mobile', expected: '300px' },
            { name: 'Slider Mobile Large', property: '--slider-height-mobile-lg', expected: '350px' },
            { name: 'Slider Tablet', property: '--slider-height-tablet', expected: '450px' },
            { name: 'Slider Desktop', property: '--slider-height-desktop', expected: '600px' }
        ];
        
        const heightTests = componentHeights.map(component => {
            const cssValue = rootStyles.getPropertyValue(component.property).trim();
            const correct = cssValue === component.expected;
            
            return {
                name: component.name,
                property: component.property,
                cssValue,
                expected: component.expected,
                correct
            };
        });
        
        const correctHeights = heightTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Component Heights',
            correctHeights === heightTests.length ? 'success' : 'warning',
            `${correctHeights}/${heightTests.length} component heights correct`,
            { heightTests }
        );
    }
    
    /**
     * Test Grid System
     */
    testGridSystem() {
        console.log('[Validator] Testing grid system...');
        
        const rootStyles = getComputedStyle(document.documentElement);
        
        const gridColumns = [
            { name: 'Mobile', property: '--grid-columns-mobile', expected: '1' },
            { name: 'Tablet Portrait', property: '--grid-columns-tablet-portrait', expected: '2' },
            { name: 'Tablet Landscape', property: '--grid-columns-tablet-landscape', expected: '3' },
            { name: 'Desktop', property: '--grid-columns-desktop', expected: '4' }
        ];
        
        const gridTests = gridColumns.map(grid => {
            const cssValue = rootStyles.getPropertyValue(grid.property).trim();
            const correct = cssValue === grid.expected;
            
            return {
                name: grid.name,
                property: grid.property,
                cssValue,
                expected: grid.expected,
                correct
            };
        });
        
        const correctGrids = gridTests.filter(test => test.correct).length;
        
        this.addTestResult(
            'Grid System',
            correctGrids === gridTests.length ? 'success' : 'warning',
            `${correctGrids}/${gridTests.length} grid configurations correct`,
            { gridTests }
        );
    }
    
    /**
     * Add test result
     */
    addTestResult(name, status, message, details = null) {
        this.testResults.push({
            name,
            status,
            message,
            details,
            timestamp: new Date().toISOString()
        });
    }
    
    /**
     * Generate validation report
     */
    generateReport() {
        console.log('[Validator] Generating validation report...');
        
        const successCount = this.testResults.filter(r => r.status === 'success').length;
        const warningCount = this.testResults.filter(r => r.status === 'warning').length;
        const errorCount = this.testResults.filter(r => r.status === 'error').length;
        const totalTests = this.testResults.length;
        
        const report = {
            summary: {
                total: totalTests,
                passed: successCount,
                warnings: warningCount,
                failed: errorCount,
                passRate: Math.round((successCount / totalTests) * 100)
            },
            results: this.testResults,
            deviceInfo: window.DeviceDetection ? window.DeviceDetection.getDeviceInfo() : null,
            timestamp: new Date().toISOString()
        };
        
        console.group('[Validator] Validation Report');
        console.log(`✅ Passed: ${successCount}`);
        console.log(`⚠️  Warnings: ${warningCount}`);
        console.log(`❌ Failed: ${errorCount}`);
        console.log(`📊 Pass Rate: ${report.summary.passRate}%`);
        console.groupEnd();
        
        // Log detailed results
        this.testResults.forEach(result => {
            const icon = result.status === 'success' ? '✅' : 
                        result.status === 'warning' ? '⚠️' : '❌';
            console.log(`${icon} ${result.name}: ${result.message}`);
            
            if (result.details && window.location.hostname === 'localhost') {
                console.log('   Details:', result.details);
            }
        });
        
        return report;
    }
}

// Auto-run validation when page loads
document.addEventListener('DOMContentLoaded', async () => {
    // Wait a bit for all scripts to load
    setTimeout(async () => {
        const validator = new BreakpointSystemValidator();
        const report = await validator.runValidation();
        
        // Store report globally for inspection
        window.validationReport = report;
        
        console.log('[Validator] Validation complete. Report available at window.validationReport');
    }, 1000);
});

// Export for manual usage
window.BreakpointSystemValidator = BreakpointSystemValidator;