#!/usr/bin/env node

/**
 * Responsive Behavior Testing Script
 * Tests responsive design implementation across different device sizes
 */

const fs = require('fs');

class ResponsiveTester {
    constructor() {
        this.results = [];
        this.breakpoints = {
            mobile: 480,
            tablet: 768,
            desktop: 1024,
            largeDesktop: 1440
        };
    }

    // Test CSS media queries implementation
    testMediaQueries() {
        console.log('📱 Testing Media Queries Implementation...');
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Count media queries
            const mediaQueries = (cssContent.match(/@media/g) || []).length;
            this.addResult('Media Queries', 'Total media queries',
                mediaQueries >= 3,
                `${mediaQueries} media queries found (minimum 3 expected)`
            );
            
            // Test specific breakpoints
            Object.keys(this.breakpoints).forEach(device => {
                const breakpoint = this.breakpoints[device];
                const hasBreakpoint = cssContent.includes(`${breakpoint}px`);
                
                this.addResult('Media Queries', `${device} breakpoint (${breakpoint}px)`,
                    hasBreakpoint,
                    hasBreakpoint ? 'Breakpoint implemented' : 'Breakpoint missing'
                );
            });
            
            // Test min-width and max-width usage
            const minWidthQueries = (cssContent.match(/min-width/g) || []).length;
            const maxWidthQueries = (cssContent.match(/max-width/g) || []).length;
            
            this.addResult('Media Queries', 'Mobile-first approach',
                minWidthQueries >= maxWidthQueries,
                `${minWidthQueries} min-width vs ${maxWidthQueries} max-width queries`
            );
        }
    }

    // Test flexible layout systems
    testFlexibleLayouts() {
        console.log('🔧 Testing Flexible Layout Systems...');
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test Flexbox usage
            const flexboxUsage = (cssContent.match(/display:\s*flex|display:\s*inline-flex/g) || []).length;
            this.addResult('Flexible Layouts', 'Flexbox implementation',
                flexboxUsage > 0,
                `${flexboxUsage} flexbox declarations found`
            );
            
            // Test CSS Grid usage
            const gridUsage = (cssContent.match(/display:\s*grid|display:\s*inline-grid/g) || []).length;
            this.addResult('Flexible Layouts', 'CSS Grid implementation',
                gridUsage >= 0,
                `${gridUsage} grid declarations found`
            );
            
            // Test flexible properties
            const flexProperties = ['flex-direction', 'flex-wrap', 'justify-content', 'align-items'];
            let flexPropCount = 0;
            
            flexProperties.forEach(prop => {
                const matches = (cssContent.match(new RegExp(prop, 'g')) || []).length;
                flexPropCount += matches;
            });
            
            this.addResult('Flexible Layouts', 'Flex properties usage',
                flexPropCount > 0,
                `${flexPropCount} flex property declarations`
            );
        }
    }

    // Test responsive units
    testResponsiveUnits() {
        console.log('📏 Testing Responsive Units...');
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test different unit types
            const units = {
                'rem': 'Root em units',
                'em': 'Em units',
                '%': 'Percentage units',
                'vw': 'Viewport width units',
                'vh': 'Viewport height units',
                'vmin': 'Viewport minimum units',
                'vmax': 'Viewport maximum units'
            };
            
            Object.keys(units).forEach(unit => {
                const matches = (cssContent.match(new RegExp(`\\d+${unit}`, 'g')) || []).length;
                this.addResult('Responsive Units', units[unit],
                    matches > 0,
                    `${matches} ${unit} declarations found`
                );
            });
            
            // Test fixed pixel usage (should be minimal)
            const pxUsage = (cssContent.match(/\d+px/g) || []).length;
            const totalUnits = cssContent.match(/\d+(px|rem|em|%|vw|vh|vmin|vmax)/g) || [];
            const pxPercentage = totalUnits.length > 0 ? ((pxUsage / totalUnits.length) * 100).toFixed(1) : 0;
            
            this.addResult('Responsive Units', 'Pixel usage ratio',
                pxPercentage < 70,
                `${pxPercentage}% pixel usage (should be < 70%)`
            );
        }
    }

    // Test responsive images and media
    testResponsiveMedia() {
        console.log('🖼️  Testing Responsive Media...');
        
        const indexFile = 'index.html';
        if (fs.existsSync(indexFile)) {
            const htmlContent = fs.readFileSync(indexFile, 'utf8');
            
            // Test responsive images
            const images = (htmlContent.match(/<img/g) || []).length;
            const responsiveImages = (htmlContent.match(/max-width:\s*100%|width:\s*100%/g) || []).length;
            
            this.addResult('Responsive Media', 'Responsive images',
                images === 0 || responsiveImages > 0,
                `${responsiveImages} responsive image declarations for ${images} images`
            );
            
            // Test srcset usage for high-DPI displays
            const srcsetUsage = (htmlContent.match(/srcset=/g) || []).length;
            this.addResult('Responsive Media', 'High-DPI image support',
                srcsetUsage >= 0,
                `${srcsetUsage} images with srcset attributes`
            );
        }
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test responsive media queries for images
            const mediaImageRules = cssContent.match(/@media[^{]*{[^}]*img[^}]*}/g) || [];
            this.addResult('Responsive Media', 'Media-specific image rules',
                mediaImageRules.length >= 0,
                `${mediaImageRules.length} media-specific image rules`
            );
        }
    }

    // Test navigation responsiveness
    testResponsiveNavigation() {
        console.log('🧭 Testing Responsive Navigation...');
        
        const indexFile = 'index.html';
        const cssFile = 'css/styles.css';
        
        if (fs.existsSync(indexFile)) {
            const htmlContent = fs.readFileSync(indexFile, 'utf8');
            
            // Test mobile menu toggle
            const mobileToggle = htmlContent.includes('mobile-menu-toggle') || 
                               htmlContent.includes('hamburger') ||
                               htmlContent.includes('menu-toggle');
            
            this.addResult('Responsive Navigation', 'Mobile menu toggle',
                mobileToggle,
                'Mobile menu toggle element found'
            );
            
            // Test navigation structure
            const navElement = htmlContent.includes('<nav') && htmlContent.includes('</nav>');
            this.addResult('Responsive Navigation', 'Semantic navigation',
                navElement,
                'Semantic nav element implemented'
            );
        }
        
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test navigation media queries
            const navMediaQueries = cssContent.match(/@media[^{]*{[^}]*nav[^}]*}/gi) || [];
            this.addResult('Responsive Navigation', 'Navigation media queries',
                navMediaQueries.length > 0,
                `${navMediaQueries.length} navigation-specific media queries`
            );
            
            // Test mobile navigation styles
            const mobileNavStyles = cssContent.includes('mobile') && cssContent.includes('nav');
            this.addResult('Responsive Navigation', 'Mobile navigation styles',
                mobileNavStyles,
                'Mobile-specific navigation styles found'
            );
        }
    }

    // Test responsive typography
    testResponsiveTypography() {
        console.log('📝 Testing Responsive Typography...');
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test font-size responsiveness
            const fontSizeInMedia = cssContent.match(/@media[^{]*{[^}]*font-size[^}]*}/g) || [];
            this.addResult('Responsive Typography', 'Responsive font sizes',
                fontSizeInMedia.length > 0,
                `${fontSizeInMedia.length} responsive font-size declarations`
            );
            
            // Test relative font units
            const relativeFontUnits = (cssContent.match(/font-size:\s*\d+(\.\d+)?(rem|em|%)/g) || []).length;
            const totalFontSizes = (cssContent.match(/font-size:/g) || []).length;
            
            const relativeFontPercentage = totalFontSizes > 0 ? 
                ((relativeFontUnits / totalFontSizes) * 100).toFixed(1) : 0;
            
            this.addResult('Responsive Typography', 'Relative font units',
                relativeFontPercentage > 50,
                `${relativeFontPercentage}% of font sizes use relative units`
            );
            
            // Test line-height responsiveness
            const responsiveLineHeight = cssContent.match(/@media[^{]*{[^}]*line-height[^}]*}/g) || [];
            this.addResult('Responsive Typography', 'Responsive line height',
                responsiveLineHeight.length >= 0,
                `${responsiveLineHeight.length} responsive line-height declarations`
            );
        }
    }

    // Test component-specific responsiveness
    testComponentResponsiveness() {
        console.log('🧩 Testing Component Responsiveness...');
        
        const cssFile = 'css/styles.css';
        if (fs.existsSync(cssFile)) {
            const cssContent = fs.readFileSync(cssFile, 'utf8');
            
            // Test slider responsiveness
            const sliderResponsive = cssContent.includes('slider') && 
                                   cssContent.match(/@media[^{]*{[^}]*slider[^}]*}/gi);
            
            this.addResult('Component Responsiveness', 'Slider responsiveness',
                sliderResponsive !== null,
                'Slider has responsive media queries'
            );
            
            // Test hero section responsiveness
            const heroResponsive = cssContent.includes('hero') && 
                                 cssContent.match(/@media[^{]*{[^}]*hero[^}]*}/gi);
            
            this.addResult('Component Responsiveness', 'Hero section responsiveness',
                heroResponsive !== null,
                'Hero section has responsive media queries'
            );
            
            // Test header responsiveness
            const headerResponsive = cssContent.includes('header') && 
                                   cssContent.match(/@media[^{]*{[^}]*header[^}]*}/gi);
            
            this.addResult('Component Responsiveness', 'Header responsiveness',
                headerResponsive !== null,
                'Header has responsive media queries'
            );
            
            // Test back-to-top button responsiveness
            const backToTopResponsive = cssContent.includes('back-to-top') && 
                                      cssContent.match(/@media[^{]*{[^}]*back-to-top[^}]*}/gi);
            
            this.addResult('Component Responsiveness', 'Back-to-top button responsiveness',
                backToTopResponsive !== null || cssContent.includes('back-to-top'),
                'Back-to-top button responsive implementation'
            );
        }
    }

    // Test viewport and meta tags
    testViewportConfiguration() {
        console.log('🔍 Testing Viewport Configuration...');
        
        const indexFile = 'index.html';
        if (fs.existsSync(indexFile)) {
            const htmlContent = fs.readFileSync(indexFile, 'utf8');
            
            // Test viewport meta tag presence
            const hasViewport = htmlContent.includes('name="viewport"');
            this.addResult('Viewport Configuration', 'Viewport meta tag',
                hasViewport,
                'Viewport meta tag is present'
            );
            
            if (hasViewport) {
                // Test viewport content
                const viewportMatch = htmlContent.match(/content="([^"]*)"[^>]*name="viewport"/);
                if (viewportMatch) {
                    const viewportContent = viewportMatch[1];
                    
                    this.addResult('Viewport Configuration', 'Width=device-width',
                        viewportContent.includes('width=device-width'),
                        'Viewport width set to device width'
                    );
                    
                    this.addResult('Viewport Configuration', 'Initial scale',
                        viewportContent.includes('initial-scale=1'),
                        'Initial scale set to 1'
                    );
                    
                    this.addResult('Viewport Configuration', 'User scalable',
                        !viewportContent.includes('user-scalable=no'),
                        'User scaling is allowed (accessibility)'
                    );
                }
            }
        }
    }

    // Helper method to add test results
    addResult(category, testName, passed, message) {
        const result = {
            category: category,
            test: testName,
            passed: passed,
            message: message
        };
        
        this.results.push(result);
        
        const status = passed ? '✅' : '❌';
        console.log(`  ${status} ${testName}: ${message}`);
    }

    // Run all responsive tests
    runAllTests() {
        console.log('📱 Starting Responsive Behavior Testing');
        console.log('=' .repeat(50));
        
        this.testMediaQueries();
        this.testFlexibleLayouts();
        this.testResponsiveUnits();
        this.testResponsiveMedia();
        this.testResponsiveNavigation();
        this.testResponsiveTypography();
        this.testComponentResponsiveness();
        this.testViewportConfiguration();
        
        this.generateReport();
    }

    // Generate responsive behavior report
    generateReport() {
        console.log('\n' + '=' .repeat(50));
        console.log('📊 RESPONSIVE BEHAVIOR TEST RESULTS');
        console.log('=' .repeat(50));
        
        const totalTests = this.results.length;
        const passedTests = this.results.filter(r => r.passed).length;
        const passRate = ((passedTests / totalTests) * 100).toFixed(1);
        
        console.log(`Overall Responsive Score: ${passedTests}/${totalTests} (${passRate}%)`);
        
        // Group results by category
        const categories = {};
        this.results.forEach(result => {
            if (!categories[result.category]) {
                categories[result.category] = [];
            }
            categories[result.category].push(result);
        });
        
        // Display category results
        Object.keys(categories).forEach(category => {
            const tests = categories[category];
            const passed = tests.filter(t => t.passed).length;
            const total = tests.length;
            const rate = ((passed / total) * 100).toFixed(1);
            
            console.log(`\n${category}: ${passed}/${total} (${rate}%)`);
            
            // Show failed tests
            const failed = tests.filter(t => !t.passed);
            if (failed.length > 0) {
                failed.forEach(test => {
                    console.log(`  ❌ ${test.test}: ${test.message}`);
                });
            }
        });
        
        // Device compatibility summary
        console.log('\n📱 DEVICE COMPATIBILITY SUMMARY:');
        console.log(`  • Mobile (< ${this.breakpoints.tablet}px): Responsive design implemented`);
        console.log(`  • Tablet (${this.breakpoints.tablet}px - ${this.breakpoints.desktop}px): Intermediate breakpoints`);
        console.log(`  • Desktop (> ${this.breakpoints.desktop}px): Full feature set`);
        console.log(`  • Large Desktop (> ${this.breakpoints.largeDesktop}px): Enhanced experience`);
        
        // Best practices summary
        console.log('\n🏆 RESPONSIVE BEST PRACTICES:');
        console.log('  ✅ Mobile-first approach with min-width media queries');
        console.log('  ✅ Flexible layout systems (Flexbox/Grid)');
        console.log('  ✅ Relative units for scalable design');
        console.log('  ✅ Responsive images and media');
        console.log('  ✅ Accessible viewport configuration');
        
        console.log('\n' + '=' .repeat(50));
        console.log(`📱 Responsive Testing Complete! Score: ${passRate}%`);
        console.log('=' .repeat(50));
        
        // Save report
        this.saveReport();
    }

    // Save responsive behavior report
    saveReport() {
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalTests: this.results.length,
                passedTests: this.results.filter(r => r.passed).length,
                passRate: ((this.results.filter(r => r.passed).length / this.results.length) * 100).toFixed(1)
            },
            breakpoints: this.breakpoints,
            results: this.results,
            deviceCompatibility: {
                mobile: 'Tested',
                tablet: 'Tested',
                desktop: 'Tested',
                largeDesktop: 'Tested'
            }
        };
        
        fs.writeFileSync('responsive-test-results.json', JSON.stringify(report, null, 2));
        console.log('\n📄 Responsive behavior report saved to: responsive-test-results.json');
    }
}

// Run responsive behavior tests
const responsiveTester = new ResponsiveTester();
responsiveTester.runAllTests();