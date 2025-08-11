/**
 * Quick test script to verify desktop navigation and back-to-top functionality
 * Run this in the browser console to check if fixes are working
 */

(function() {
    console.log('🧪 Starting navigation and back-to-top functionality test...');
    
    // Test 1: Check if desktop navigation exists and is visible
    function testDesktopNavigation() {
        console.log('\n📋 Test 1: Desktop Navigation');
        
        const desktopNav = document.querySelector('.desktop-nav');
        if (!desktopNav) {
            console.error('❌ Desktop navigation not found');
            return false;
        }
        
        const navStyle = window.getComputedStyle(desktopNav);
        const isVisible = navStyle.display !== 'none' && 
                         navStyle.visibility !== 'hidden' && 
                         parseFloat(navStyle.opacity) > 0;
        
        console.log(`✅ Desktop nav found: ${desktopNav ? 'YES' : 'NO'}`);
        console.log(`✅ Display: ${navStyle.display}`);
        console.log(`✅ Visibility: ${navStyle.visibility}`);
        console.log(`✅ Opacity: ${navStyle.opacity}`);
        console.log(`✅ Background: ${navStyle.background}`);
        console.log(`✅ Is visible: ${isVisible ? 'YES' : 'NO'}`);
        
        // Test nav menu
        const navMenu = desktopNav.querySelector('.nav-menu');
        if (navMenu) {
            const menuStyle = window.getComputedStyle(navMenu);
            console.log(`✅ Nav menu display: ${menuStyle.display}`);
        }
        
        // Test nav links
        const navLinks = desktopNav.querySelectorAll('.nav-link');
        console.log(`✅ Nav links found: ${navLinks.length}`);
        
        return isVisible;
    }
    
    // Test 2: Check back-to-top button
    function testBackToTopButton() {
        console.log('\n📋 Test 2: Back-to-Top Button');
        
        const backToTopBtn = document.getElementById('backToTopBtn') || 
                           document.getElementById('backToTop') || 
                           document.querySelector('.back-to-top') ||
                           document.querySelector('.back-to-top-btn');
        
        if (!backToTopBtn) {
            console.error('❌ Back-to-top button not found');
            return false;
        }
        
        const btnStyle = window.getComputedStyle(backToTopBtn);
        const isVisible = parseFloat(btnStyle.opacity) > 0;
        
        console.log(`✅ Button found: YES`);
        console.log(`✅ Position: ${btnStyle.position}`);
        console.log(`✅ Bottom: ${btnStyle.bottom}`);
        console.log(`✅ Right: ${btnStyle.right}`);
        console.log(`✅ Opacity: ${btnStyle.opacity}`);
        console.log(`✅ Is visible: ${isVisible ? 'YES' : 'NO'}`);
        
        return true;
    }
    
    // Test 3: Check language buttons
    function testLanguageButtons() {
        console.log('\n📋 Test 3: Language Buttons');
        
        const langButtons = document.querySelectorAll('.lang-btn');
        console.log(`✅ Language buttons found: ${langButtons.length}`);
        
        langButtons.forEach((btn, index) => {
            const lang = btn.getAttribute('data-lang');
            const isActive = btn.classList.contains('active');
            console.log(`✅ Button ${index + 1}: ${lang} (${isActive ? 'active' : 'inactive'})`);
        });
        
        return langButtons.length > 0;
    }
    
    // Test 4: Check viewport and responsive behavior
    function testResponsiveBehavior() {
        console.log('\n📋 Test 4: Responsive Behavior');
        
        const viewport = {
            width: window.innerWidth,
            height: window.innerHeight
        };
        
        console.log(`✅ Viewport: ${viewport.width}x${viewport.height}`);
        
        if (viewport.width >= 1024) {
            console.log('✅ Desktop viewport detected');
            return testDesktopNavigation();
        } else if (viewport.width >= 768) {
            console.log('✅ Tablet viewport detected');
        } else {
            console.log('✅ Mobile viewport detected');
        }
        
        return true;
    }
    
    // Test 5: Simulate scroll to test back-to-top button
    function testScrollBehavior() {
        console.log('\n📋 Test 5: Scroll Behavior');
        
        const currentScroll = window.pageYOffset;
        console.log(`✅ Current scroll position: ${currentScroll}px`);
        
        // Scroll down to trigger back-to-top button
        window.scrollTo(0, 500);
        
        setTimeout(() => {
            const backToTopBtn = document.getElementById('backToTopBtn') || 
                               document.querySelector('.back-to-top-btn');
            
            if (backToTopBtn) {
                const btnStyle = window.getComputedStyle(backToTopBtn);
                const isVisible = parseFloat(btnStyle.opacity) > 0;
                console.log(`✅ Back-to-top button visible after scroll: ${isVisible ? 'YES' : 'NO'}`);
                
                // Test click functionality
                if (isVisible) {
                    console.log('✅ Testing back-to-top click...');
                    backToTopBtn.click();
                    
                    setTimeout(() => {
                        const newScroll = window.pageYOffset;
                        console.log(`✅ Scroll position after click: ${newScroll}px`);
                        console.log(`✅ Scroll to top ${newScroll < 100 ? 'SUCCESS' : 'FAILED'}`);
                    }, 1000);
                }
            }
        }, 500);
    }
    
    // Run all tests
    function runAllTests() {
        console.log('🚀 Running all functionality tests...\n');
        
        const results = {
            desktopNav: testDesktopNavigation(),
            backToTop: testBackToTopButton(),
            languageButtons: testLanguageButtons(),
            responsive: testResponsiveBehavior()
        };
        
        // Test scroll behavior
        testScrollBehavior();
        
        // Summary
        console.log('\n📊 TEST SUMMARY:');
        console.log('================');
        Object.keys(results).forEach(test => {
            const status = results[test] ? '✅ PASS' : '❌ FAIL';
            console.log(`${test}: ${status}`);
        });
        
        const passedTests = Object.values(results).filter(Boolean).length;
        const totalTests = Object.keys(results).length;
        console.log(`\nOverall: ${passedTests}/${totalTests} tests passed`);
        
        if (passedTests === totalTests) {
            console.log('🎉 All tests passed! Functionality is working correctly.');
        } else {
            console.log('⚠️ Some tests failed. Check the issues above.');
        }
        
        return results;
    }
    
    // Export test function to global scope
    window.testNavFunctionality = runAllTests;
    
    // Auto-run tests after a short delay
    setTimeout(() => {
        console.log('🔄 Auto-running tests in 2 seconds...');
        setTimeout(runAllTests, 2000);
    }, 1000);
    
})();

// Instructions for manual testing
console.log(`
🧪 MANUAL TESTING INSTRUCTIONS:
==============================

1. Open browser developer tools (F12)
2. Run: testNavFunctionality()
3. Check console output for test results

WHAT TO LOOK FOR:
- Desktop navigation should be visible on screens >1024px
- Back-to-top button should appear when scrolling down >300px
- Language buttons should be clickable
- All elements should have proper styling

TROUBLESHOOTING:
- If desktop nav is not visible, check if viewport width >= 1024px
- If back-to-top doesn't work, try scrolling down more
- Refresh page if fixes haven't loaded yet
`);