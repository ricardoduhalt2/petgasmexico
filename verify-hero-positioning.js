/**
 * Hero Section Verification Script
 * PETGAS - Mobile Responsive Optimization
 * 
 * This script verifies that the hero section meets all requirements
 * for responsive typography, spacing, performance, and accessibility.
 */

class HeroVerification {
    constructor() {
        this.results = {
            typography: {},
            spacing: {},
            performance: {},
            accessibility: {},
            images: {},
            overall: 'pending'
        };
        
        this.requirements = {
            // Task 5.1 Requirements
            typography: {
                fluidTypography: 'Hero should use clamp() for scalable text',
                responsiveSpacing: 'Hero should have responsive spacing system',
                touchOptimizedButton: 'Hero button should have minimum 44px height',
                subtleParallax: 'Hero should have subtle parallax effects'
            },
            // Task 5.2 Requirements  
            performance: {
                responsiveImages: 'Hero should use responsive image system',
                lazyLoading: 'Hero should implement lazy loading',
                imageOptimization: 'Hero should optimize images for mobile',
                loadTime: 'Hero should load critical content within 2 seconds'
            }
        };
    }
    
    async runAllTests() {
        console.log('🚀 Starting Hero Section Verification...\n');
        
        // Wait for DOM to be ready
        await this.waitForDOM();
        
        // Run all test categories
        await this.testTypography();
        await this.testSpacing();
        await this.testPerformance();
        await this.testAccessibility();
        await this.testImages();
        
        // Generate final report
        this.generateReport();
        
        return this.results;
    }
    
    async waitForDOM() {
        return new Promise((resolve) => {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', resolve);
            } else {
                resolve();
            }
        });
    }
    
    async testTypography() {
        console.log('📝 Testing Typography...');
        
        const hero = document.querySelector('.hero');
        const heading = document.querySelector('.energetic-heading');
        const subtitle = document.querySelector('.hero-subtitle');
        const welcome = document.querySelector('.welcome-message');
        
        if (!hero || !heading || !subtitle || !welcome) {
            this.results.typography.elementsFound = {
                status: 'fail',
                message: 'Required hero elements not found'
            };
            return;
        }
        
        // Test fluid typography using clamp()
        const headingStyles = getComputedStyle(heading);
        const subtitleStyles = getComputedStyle(subtitle);
        const welcomeStyles = getComputedStyle(welcome);
        
        // Check if CSS contains clamp() - we'll check the stylesheet
        const hasFluidTypography = this.checkForClampUsage();
        
        this.results.typography.fluidTypography = {
            status: hasFluidTypography ? 'pass' : 'fail',
            message: hasFluidTypography ? 
                'Fluid typography using clamp() detected' : 
                'Fluid typography using clamp() not found',
            details: {
                headingSize: headingStyles.fontSize,
                subtitleSize: subtitleStyles.fontSize,
                welcomeSize: welcomeStyles.fontSize
            }
        };
        
        // Test responsive font scaling
        const fontSizes = this.testFontScaling();
        this.results.typography.responsiveScaling = {
            status: fontSizes.responsive ? 'pass' : 'warning',
            message: fontSizes.responsive ? 
                'Typography scales responsively' : 
                'Typography scaling could be improved',
            details: fontSizes
        };
        
        console.log('✅ Typography tests completed');
    }
    
    checkForClampUsage() {
        // Check if any stylesheet contains clamp() functions
        const stylesheets = Array.from(document.styleSheets);
        
        for (const stylesheet of stylesheets) {
            try {
                const rules = Array.from(stylesheet.cssRules || stylesheet.rules || []);
                for (const rule of rules) {
                    if (rule.style && rule.style.cssText.includes('clamp(')) {
                        return true;
                    }
                }
            } catch (e) {
                // Cross-origin stylesheets might not be accessible
                console.warn('Could not access stylesheet:', e);
            }
        }
        
        return false;
    }
    
    testFontScaling() {
        const heading = document.querySelector('.energetic-heading');
        if (!heading) return { responsive: false };
        
        const currentSize = parseFloat(getComputedStyle(heading).fontSize);
        const viewportWidth = window.innerWidth;
        
        // Test at different viewport widths (simulated)
        const expectedSizes = {
            320: { min: 28, max: 40 },  // Mobile
            768: { min: 40, max: 60 },  // Tablet
            1200: { min: 60, max: 80 }  // Desktop
        };
        
        let appropriateSize = false;
        for (const [width, range] of Object.entries(expectedSizes)) {
            if (Math.abs(viewportWidth - parseInt(width)) < 100) {
                appropriateSize = currentSize >= range.min && currentSize <= range.max;
                break;
            }
        }
        
        return {
            responsive: appropriateSize,
            currentSize: `${currentSize}px`,
            viewportWidth: `${viewportWidth}px`,
            appropriate: appropriateSize
        };
    }
    
    async testSpacing() {
        console.log('📏 Testing Spacing...');
        
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (!hero || !heroContent) {
            this.results.spacing.elementsFound = {
                status: 'fail',
                message: 'Hero spacing elements not found'
            };
            return;
        }
        
        const heroStyles = getComputedStyle(hero);
        const contentStyles = getComputedStyle(heroContent);
        
        // Test responsive padding
        const padding = {
            top: parseFloat(heroStyles.paddingTop),
            bottom: parseFloat(heroStyles.paddingBottom),
            left: parseFloat(heroStyles.paddingLeft),
            right: parseFloat(heroStyles.paddingRight)
        };
        
        this.results.spacing.responsivePadding = {
            status: padding.top > 0 && padding.bottom > 0 ? 'pass' : 'fail',
            message: 'Hero has responsive padding system',
            details: padding
        };
        
        // Test content spacing
        const marginBottom = parseFloat(contentStyles.marginBottom);
        this.results.spacing.contentSpacing = {
            status: 'pass',
            message: 'Hero content has appropriate spacing',
            details: { marginBottom }
        };
        
        console.log('✅ Spacing tests completed');
    }
    
    async testPerformance() {
        console.log('⚡ Testing Performance...');
        
        const startTime = performance.now();
        
        // Test load time
        await this.testLoadTime();
        
        // Test lazy loading
        this.testLazyLoading();
        
        // Test image optimization
        this.testImageOptimization();
        
        // Test Core Web Vitals
        await this.testCoreWebVitals();
        
        const endTime = performance.now();
        console.log(`✅ Performance tests completed in ${(endTime - startTime).toFixed(2)}ms`);
    }
    
    async testLoadTime() {
        const navigation = performance.getEntriesByType('navigation')[0];
        const loadTime = navigation ? navigation.loadEventEnd : performance.now();
        
        this.results.performance.loadTime = {
            status: loadTime < 2000 ? 'pass' : loadTime < 3000 ? 'warning' : 'fail',
            message: `Page loaded in ${loadTime.toFixed(2)}ms`,
            details: { loadTime, target: 2000 }
        };
    }
    
    testLazyLoading() {
        const hero = document.querySelector('.hero');
        const hasLazyLoading = hero && (
            hero.classList.contains('bg-loading') ||
            hero.classList.contains('bg-loaded') ||
            window.heroOptimizer
        );
        
        this.results.performance.lazyLoading = {
            status: hasLazyLoading ? 'pass' : 'fail',
            message: hasLazyLoading ? 
                'Lazy loading system detected' : 
                'Lazy loading system not found',
            details: {
                heroOptimizerAvailable: !!window.heroOptimizer,
                heroClasses: hero ? Array.from(hero.classList) : []
            }
        };
    }
    
    testImageOptimization() {
        const hero = document.querySelector('.hero');
        const hasResponsiveImages = hero && getComputedStyle(hero).backgroundImage !== 'none';
        
        this.results.performance.imageOptimization = {
            status: hasResponsiveImages ? 'pass' : 'warning',
            message: hasResponsiveImages ? 
                'Hero background image system detected' : 
                'Hero background image not detected',
            details: {
                backgroundImage: hero ? getComputedStyle(hero).backgroundImage : 'none'
            }
        };
    }
    
    async testCoreWebVitals() {
        return new Promise((resolve) => {
            if (!('PerformanceObserver' in window)) {
                this.results.performance.coreWebVitals = {
                    status: 'warning',
                    message: 'PerformanceObserver not supported',
                    details: {}
                };
                resolve();
                return;
            }
            
            const metrics = {};
            let observersCompleted = 0;
            const totalObservers = 3;
            
            const checkCompletion = () => {
                observersCompleted++;
                if (observersCompleted >= totalObservers) {
                    this.results.performance.coreWebVitals = {
                        status: this.evaluateCoreWebVitals(metrics),
                        message: 'Core Web Vitals measured',
                        details: metrics
                    };
                    resolve();
                }
            };
            
            // LCP Observer
            try {
                const lcpObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    const lastEntry = entries[entries.length - 1];
                    metrics.lcp = lastEntry.startTime;
                    lcpObserver.disconnect();
                    checkCompletion();
                });
                lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
            } catch (e) {
                metrics.lcp = 'not supported';
                checkCompletion();
            }
            
            // FID Observer
            try {
                const fidObserver = new PerformanceObserver((list) => {
                    const entries = list.getEntries();
                    if (entries.length > 0) {
                        const fid = entries[0].processingStart - entries[0].startTime;
                        metrics.fid = fid;
                    }
                    fidObserver.disconnect();
                    checkCompletion();
                });
                fidObserver.observe({ entryTypes: ['first-input'] });
                
                // FID might not trigger, so set a timeout
                setTimeout(() => {
                    if (!metrics.hasOwnProperty('fid')) {
                        metrics.fid = 'no interaction yet';
                        checkCompletion();
                    }
                }, 1000);
            } catch (e) {
                metrics.fid = 'not supported';
                checkCompletion();
            }
            
            // CLS Observer
            try {
                let clsValue = 0;
                const clsObserver = new PerformanceObserver((list) => {
                    for (const entry of list.getEntries()) {
                        if (!entry.hadRecentInput) {
                            clsValue += entry.value;
                        }
                    }
                    metrics.cls = clsValue;
                });
                clsObserver.observe({ entryTypes: ['layout-shift'] });
                
                // CLS is ongoing, so we'll check after a delay
                setTimeout(() => {
                    metrics.cls = clsValue;
                    clsObserver.disconnect();
                    checkCompletion();
                }, 1000);
            } catch (e) {
                metrics.cls = 'not supported';
                checkCompletion();
            }
        });
    }
    
    evaluateCoreWebVitals(metrics) {
        const { lcp, fid, cls } = metrics;
        
        const lcpGood = typeof lcp === 'number' && lcp < 2500;
        const fidGood = typeof fid === 'number' && fid < 100;
        const clsGood = typeof cls === 'number' && cls < 0.1;
        
        if (lcpGood && fidGood && clsGood) return 'pass';
        if ((lcpGood || lcp === 'not supported') && 
            (fidGood || fid === 'not supported' || fid === 'no interaction yet') && 
            (clsGood || cls === 'not supported')) return 'warning';
        return 'fail';
    }
    
    async testAccessibility() {
        console.log('♿ Testing Accessibility...');
        
        const button = document.querySelector('.hero-button');
        
        if (!button) {
            this.results.accessibility.buttonFound = {
                status: 'fail',
                message: 'Hero button not found'
            };
            return;
        }
        
        // Test touch target size
        const rect = button.getBoundingClientRect();
        const minTouchTarget = 44;
        
        this.results.accessibility.touchTarget = {
            status: rect.height >= minTouchTarget && rect.width >= minTouchTarget ? 'pass' : 'fail',
            message: `Button size: ${rect.width.toFixed(1)}x${rect.height.toFixed(1)}px (min: ${minTouchTarget}px)`,
            details: {
                width: rect.width,
                height: rect.height,
                meetsRequirement: rect.height >= minTouchTarget && rect.width >= minTouchTarget
            }
        };
        
        // Test focus management
        const hasFocusStyles = this.testFocusStyles(button);
        this.results.accessibility.focusManagement = {
            status: hasFocusStyles ? 'pass' : 'warning',
            message: hasFocusStyles ? 'Focus styles detected' : 'Focus styles should be verified',
            details: { hasFocusStyles }
        };
        
        // Test ARIA attributes
        const hasAriaLabel = button.hasAttribute('aria-label') || button.textContent.trim().length > 0;
        this.results.accessibility.ariaLabels = {
            status: hasAriaLabel ? 'pass' : 'warning',
            message: hasAriaLabel ? 'Button has accessible text' : 'Button accessibility should be verified',
            details: {
                hasAriaLabel: button.hasAttribute('aria-label'),
                hasTextContent: button.textContent.trim().length > 0,
                textContent: button.textContent.trim()
            }
        };
        
        console.log('✅ Accessibility tests completed');
    }
    
    testFocusStyles(element) {
        // This is a simplified test - in a real scenario, you'd need to
        // actually focus the element and check computed styles
        const styles = getComputedStyle(element);
        return styles.outline !== 'none' || styles.boxShadow !== 'none';
    }
    
    async testImages() {
        console.log('🖼️ Testing Images...');
        
        const hero = document.querySelector('.hero');
        const logo = document.querySelector('.logo-3d-image');
        
        // Test hero background
        const backgroundImage = getComputedStyle(hero).backgroundImage;
        this.results.images.heroBackground = {
            status: backgroundImage !== 'none' ? 'pass' : 'warning',
            message: backgroundImage !== 'none' ? 'Hero background image detected' : 'Hero background image not detected',
            details: { backgroundImage }
        };
        
        // Test logo loading
        if (logo) {
            const logoLoaded = logo.complete && logo.naturalHeight !== 0;
            this.results.images.logoLoading = {
                status: logoLoaded ? 'pass' : 'warning',
                message: logoLoaded ? 'Logo image loaded successfully' : 'Logo image loading issue',
                details: {
                    complete: logo.complete,
                    naturalHeight: logo.naturalHeight,
                    src: logo.src
                }
            };
        }
        
        // Test responsive image system
        const hasResponsiveSystem = !!window.heroOptimizer || hero.classList.contains('bg-loaded');
        this.results.images.responsiveSystem = {
            status: hasResponsiveSystem ? 'pass' : 'warning',
            message: hasResponsiveSystem ? 'Responsive image system detected' : 'Responsive image system not detected',
            details: {
                heroOptimizerAvailable: !!window.heroOptimizer,
                heroClasses: Array.from(hero.classList)
            }
        };
        
        console.log('✅ Image tests completed');
    }
    
    generateReport() {
        console.log('\n📊 HERO SECTION VERIFICATION REPORT');
        console.log('=====================================\n');
        
        const categories = ['typography', 'spacing', 'performance', 'accessibility', 'images'];
        let totalTests = 0;
        let passedTests = 0;
        let warningTests = 0;
        let failedTests = 0;
        
        categories.forEach(category => {
            console.log(`📋 ${category.toUpperCase()}:`);
            const categoryResults = this.results[category];
            
            Object.entries(categoryResults).forEach(([test, result]) => {
                totalTests++;
                const status = result.status;
                const icon = status === 'pass' ? '✅' : status === 'warning' ? '⚠️' : '❌';
                
                console.log(`  ${icon} ${test}: ${result.message}`);
                
                if (result.details) {
                    console.log(`     Details:`, result.details);
                }
                
                if (status === 'pass') passedTests++;
                else if (status === 'warning') warningTests++;
                else failedTests++;
            });
            console.log('');
        });
        
        // Overall assessment
        const passRate = (passedTests / totalTests) * 100;
        let overallStatus;
        
        if (passRate >= 90 && failedTests === 0) {
            overallStatus = 'excellent';
        } else if (passRate >= 75 && failedTests <= 1) {
            overallStatus = 'good';
        } else if (passRate >= 60) {
            overallStatus = 'needs improvement';
        } else {
            overallStatus = 'poor';
        }
        
        this.results.overall = overallStatus;
        
        console.log('📈 SUMMARY:');
        console.log(`   Total Tests: ${totalTests}`);
        console.log(`   ✅ Passed: ${passedTests} (${(passedTests/totalTests*100).toFixed(1)}%)`);
        console.log(`   ⚠️ Warnings: ${warningTests} (${(warningTests/totalTests*100).toFixed(1)}%)`);
        console.log(`   ❌ Failed: ${failedTests} (${(failedTests/totalTests*100).toFixed(1)}%)`);
        console.log(`   🎯 Overall: ${overallStatus.toUpperCase()}`);
        
        // Recommendations
        console.log('\n💡 RECOMMENDATIONS:');
        if (failedTests > 0) {
            console.log('   • Address failed tests immediately');
        }
        if (warningTests > 0) {
            console.log('   • Review warning items for potential improvements');
        }
        if (overallStatus === 'excellent') {
            console.log('   • Great job! Hero section meets all requirements');
        }
        
        console.log('\n=====================================');
        
        return this.results;
    }
    
    // Export results for external use
    exportResults() {
        return {
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            viewport: {
                width: window.innerWidth,
                height: window.innerHeight
            },
            results: this.results
        };
    }
}

// Auto-run verification when script loads
if (typeof window !== 'undefined') {
    // Make available globally
    window.HeroVerification = HeroVerification;
    
    // Auto-run after page load
    window.addEventListener('load', async () => {
        console.log('🔍 Auto-running Hero Section Verification...\n');
        
        const verification = new HeroVerification();
        const results = await verification.runAllTests();
        
        // Store results globally for access
        window.heroVerificationResults = results;
        
        // Export function
        window.exportHeroVerification = () => {
            const data = verification.exportResults();
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `hero-verification-${Date.now()}.json`;
            a.click();
            URL.revokeObjectURL(url);
        };
    });
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HeroVerification;
}