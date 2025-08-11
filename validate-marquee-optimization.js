#!/usr/bin/env node

/**
 * Validation script for marquee mobile optimization
 * Checks if all task requirements are implemented correctly
 */

const fs = require('fs');
const path = require('path');

// Task requirements to validate
const requirements = {
    'Animation Speed': {
        description: 'Adjust marquee animation speed for mobile readability (40s mobile, 30s desktop)',
        files: ['css/marquee.css'],
        tests: [
            'Check for mobile-first animation duration of 40s',
            'Check for desktop animation duration of 30s',
            'Verify responsive breakpoints for animation speed'
        ]
    },
    'Touch Interaction': {
        description: 'Implement touch interaction to pause marquee animation temporarily',
        files: ['js/marquee.js', 'css/marquee.css'],
        tests: [
            'Check for touch event listeners',
            'Verify pause functionality on touch',
            'Check for resume after touch ends'
        ]
    },
    'Responsive Content': {
        description: 'Optimize marquee content and sizing for different screen widths',
        files: ['css/marquee.css'],
        tests: [
            'Check for mobile-first responsive design',
            'Verify content scaling across breakpoints',
            'Check for proper spacing and sizing'
        ]
    },
    'Reduced Motion': {
        description: 'Add respect for user\'s reduced motion preferences',
        files: ['css/marquee.css', 'js/marquee.js'],
        tests: [
            'Check for prefers-reduced-motion media query',
            'Verify animation disabling for reduced motion',
            'Check for centered content when motion is reduced'
        ]
    },
    'Performance': {
        description: 'Ensure marquee doesn\'t impact page performance or cause layout shifts',
        files: ['css/marquee.css', 'js/marquee.js'],
        tests: [
            'Check for hardware acceleration properties',
            'Verify layout shift prevention',
            'Check for performance monitoring'
        ]
    }
};

function validateFile(filePath) {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        console.error(`❌ Error reading file ${filePath}:`, error.message);
        return null;
    }
}

function validateCSS() {
    console.log('\n🎨 Validating CSS Implementation...\n');
    
    const cssContent = validateFile('css/marquee.css');
    if (!cssContent) return false;
    
    let passed = 0;
    let total = 0;
    
    // Test 1: Mobile-first animation speed (40s)
    total++;
    if (cssContent.includes('animation: marqueeScroll 40s linear infinite')) {
        console.log('✅ Mobile animation speed (40s) implemented');
        passed++;
    } else {
        console.log('❌ Mobile animation speed (40s) not found');
    }
    
    // Test 2: Desktop animation speed (30s)
    total++;
    if (cssContent.includes('animation: marqueeScroll 30s linear infinite') && 
        cssContent.includes('@media (min-width: 64em)')) {
        console.log('✅ Desktop animation speed (30s) implemented');
        passed++;
    } else {
        console.log('❌ Desktop animation speed (30s) not found');
    }
    
    // Test 3: Touch interaction pause
    total++;
    if (cssContent.includes(':hover .marquee-content') && 
        cssContent.includes(':active .marquee-content') &&
        cssContent.includes('animation-play-state: paused')) {
        console.log('✅ Touch/hover pause functionality implemented');
        passed++;
    } else {
        console.log('❌ Touch/hover pause functionality not found');
    }
    
    // Test 4: Reduced motion support
    total++;
    if (cssContent.includes('@media (prefers-reduced-motion: reduce)') &&
        cssContent.includes('animation: none !important')) {
        console.log('✅ Reduced motion preferences implemented');
        passed++;
    } else {
        console.log('❌ Reduced motion preferences not found');
    }
    
    // Test 5: Mobile-first responsive design
    total++;
    if (cssContent.includes('height: 40px') && // Mobile first
        cssContent.includes('@media (min-width: 26.75em)') && // iPhone Plus
        cssContent.includes('@media (min-width: 48em)') && // iPad
        cssContent.includes('@media (min-width: 64em)')) { // Desktop
        console.log('✅ Mobile-first responsive breakpoints implemented');
        passed++;
    } else {
        console.log('❌ Mobile-first responsive breakpoints not complete');
    }
    
    // Test 6: Performance optimizations
    total++;
    if (cssContent.includes('contain: layout style paint') &&
        cssContent.includes('will-change: transform') &&
        cssContent.includes('transform: translateZ(0)')) {
        console.log('✅ Performance optimizations implemented');
        passed++;
    } else {
        console.log('❌ Performance optimizations not found');
    }
    
    console.log(`\n📊 CSS Tests: ${passed}/${total} passed\n`);
    return passed === total;
}

function validateJavaScript() {
    console.log('🚀 Validating JavaScript Implementation...\n');
    
    const jsContent = validateFile('js/marquee.js');
    if (!jsContent) return false;
    
    let passed = 0;
    let total = 0;
    
    // Test 1: Touch event handling
    total++;
    if (jsContent.includes('touchstart') && 
        jsContent.includes('touchend') &&
        jsContent.includes('handleTouchStart') &&
        jsContent.includes('handleTouchEnd')) {
        console.log('✅ Touch event handling implemented');
        passed++;
    } else {
        console.log('❌ Touch event handling not found');
    }
    
    // Test 2: Reduced motion detection
    total++;
    if (jsContent.includes('prefers-reduced-motion: reduce') &&
        jsContent.includes('checkReducedMotionPreference') &&
        jsContent.includes('disableAnimation')) {
        console.log('✅ Reduced motion detection implemented');
        passed++;
    } else {
        console.log('❌ Reduced motion detection not found');
    }
    
    // Test 3: Performance monitoring
    total++;
    if (jsContent.includes('optimizePerformance') &&
        jsContent.includes('isLowEndDevice') &&
        jsContent.includes('setupPerformanceMonitoring')) {
        console.log('✅ Performance monitoring implemented');
        passed++;
    } else {
        console.log('❌ Performance monitoring not found');
    }
    
    // Test 4: Accessibility features
    total++;
    if (jsContent.includes('setupAccessibility') &&
        jsContent.includes('aria-label') &&
        jsContent.includes('tabindex') &&
        jsContent.includes('keydown')) {
        console.log('✅ Accessibility features implemented');
        passed++;
    } else {
        console.log('❌ Accessibility features not found');
    }
    
    // Test 5: Pause/resume functionality
    total++;
    if (jsContent.includes('pauseAnimation') &&
        jsContent.includes('resumeAnimation') &&
        jsContent.includes('classList.add(\'paused\')')) {
        console.log('✅ Pause/resume functionality implemented');
        passed++;
    } else {
        console.log('❌ Pause/resume functionality not found');
    }
    
    // Test 6: Mobile-specific optimizations
    total++;
    if (jsContent.includes('touchTimeout') &&
        jsContent.includes('isInteracting') &&
        jsContent.includes('1500')) { // Mobile-specific delay
        console.log('✅ Mobile-specific optimizations implemented');
        passed++;
    } else {
        console.log('❌ Mobile-specific optimizations not found');
    }
    
    console.log(`\n📊 JavaScript Tests: ${passed}/${total} passed\n`);
    return passed === total;
}

function validateHTML() {
    console.log('📄 Validating HTML Structure...\n');
    
    const htmlContent = validateFile('index.html');
    if (!htmlContent) return false;
    
    let passed = 0;
    let total = 0;
    
    // Test 1: Marquee structure
    total++;
    if (htmlContent.includes('<div class="marquee">') &&
        htmlContent.includes('<div class="marquee-content">')) {
        console.log('✅ Marquee HTML structure is correct');
        passed++;
    } else {
        console.log('❌ Marquee HTML structure not found');
    }
    
    // Test 2: CSS file inclusion
    total++;
    if (htmlContent.includes('css/marquee.css')) {
        console.log('✅ Marquee CSS file is included');
        passed++;
    } else {
        console.log('❌ Marquee CSS file not included');
    }
    
    console.log(`\n📊 HTML Tests: ${passed}/${total} passed\n`);
    return passed === total;
}

function generateReport() {
    console.log('📋 Generating Validation Report...\n');
    
    const cssValid = validateCSS();
    const jsValid = validateJavaScript();
    const htmlValid = validateHTML();
    
    const overallPassed = cssValid && jsValid && htmlValid;
    
    console.log('=' .repeat(60));
    console.log('📊 MARQUEE MOBILE OPTIMIZATION VALIDATION REPORT');
    console.log('=' .repeat(60));
    
    console.log(`\n🎨 CSS Implementation: ${cssValid ? '✅ PASS' : '❌ FAIL'}`);
    console.log(`🚀 JavaScript Implementation: ${jsValid ? '✅ PASS' : '❌ FAIL'}`);
    console.log(`📄 HTML Structure: ${htmlValid ? '✅ PASS' : '❌ FAIL'}`);
    
    console.log(`\n🏆 Overall Result: ${overallPassed ? '✅ ALL TESTS PASSED' : '❌ SOME TESTS FAILED'}`);
    
    if (overallPassed) {
        console.log('\n🎉 Marquee mobile optimization implementation is complete!');
        console.log('\nImplemented features:');
        console.log('• ⏱️  Mobile-optimized animation speeds (40s mobile, 30s desktop)');
        console.log('• 👆 Touch interaction to pause animation');
        console.log('• 📱 Responsive content optimization for all screen sizes');
        console.log('• ♿ Reduced motion preferences support');
        console.log('• ⚡ Performance optimizations and layout shift prevention');
    } else {
        console.log('\n⚠️  Some requirements are not fully implemented. Please review the failed tests above.');
    }
    
    console.log('\n' + '=' .repeat(60));
    
    return overallPassed;
}

// Run validation
if (require.main === module) {
    console.log('🔍 Starting Marquee Mobile Optimization Validation...\n');
    const success = generateReport();
    process.exit(success ? 0 : 1);
}

module.exports = { validateCSS, validateJavaScript, validateHTML, generateReport };