// Home page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize stats slider
    initStatsSlider();
    
    // Initialize plastics grid
    initPlasticsGrid();
    
    // Initialize scroll animations
    initScrollAnimations();
});

/**
 * Initialize the statistics slider
 */
function initStatsSlider() {
    const statsData = JSON.parse(document.getElementById('statsData').textContent);
    const sliderTrack = document.querySelector('.stats-slider .slider-track');
    const pagination = document.querySelector('.stats-slider .slider-pagination');
    
    if (!sliderTrack || !pagination) return;
    
    // Clear any existing content
    sliderTrack.innerHTML = '';
    pagination.innerHTML = '';
    
    // Create slides and pagination dots
    statsData.forEach((stat, index) => {
        // Create slide
        const slide = document.createElement('div');
        slide.className = 'stats-slide';
        slide.innerHTML = `
            <div class="stat-number">${stat.number}</div>
            <h3 class="stat-title">${stat.title}</h3>
            <p class="stat-desc">${stat.description}</p>
        `;
        sliderTrack.appendChild(slide);
        
        // Create pagination dot
        const dot = document.createElement('button');
        dot.className = 'pagination-dot';
        dot.setAttribute('aria-label', `Ir a la diapositiva ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        pagination.appendChild(dot);
    });
    
    // Set up slider functionality
    const slides = document.querySelectorAll('.stats-slide');
    const dots = document.querySelectorAll('.pagination-dot');
    const prevBtn = document.querySelector('.stats-slider .slider-arrow.prev');
    const nextBtn = document.querySelector('.stats-slider .slider-arrow.next');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Set initial state
    updateSlider();
    
    // Auto-rotate slides
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Pause on hover
    const slider = document.querySelector('.stats-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
        slider.addEventListener('mouseleave', () => {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // Navigation functions
    function nextSlide() {
        goToSlide((currentSlide + 1) % slideCount);
    }
    
    function prevSlide() {
        goToSlide((currentSlide - 1 + slideCount) % slideCount);
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }
    
    function updateSlider() {
        // Update slides
        slides.forEach((slide, index) => {
            slide.style.transform = `translateX(${100 * (index - currentSlide)}%)`;
            slide.setAttribute('aria-hidden', index !== currentSlide);
        });
        
        // Update pagination
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
            dot.setAttribute('aria-current', index === currentSlide ? 'true' : 'false');
        });
    }
    
    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Touch events for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderTrack.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    sliderTrack.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

/**
 * Initialize the plastics grid with dynamic content
 */
function initPlasticsGrid() {
    const plasticsData = JSON.parse(document.getElementById('plasticsData').textContent);
    const gridContainer = document.querySelector('.plastics-grid');
    
    if (!gridContainer) return;
    
    // Clear any existing content
    gridContainer.innerHTML = '';
    
    // Create plastic cards
    plasticsData.forEach(plastic => {
        const card = document.createElement('div');
        card.className = 'plastic-card';
        card.innerHTML = `
            <div class="plastic-card-inner">
                <div class="plastic-card-front">
                    <div class="plastic-type ${plastic.recyclable ? 'recyclable' : 'non-recyclable'}">
                        ${plastic.type}
                        <span class="plastic-badge">${plastic.recyclable ? 'Reciclable' : 'No reciclable'}</span>
                    </div>
                    <div class="plastic-image">
                        <img src="${plastic.image}" alt="${plastic.name}" loading="lazy">
                    </div>
                    <h3 class="plastic-name">${plastic.name}</h3>
                </div>
                <div class="plastic-card-back">
                    <h3>${plastic.name}</h3>
                    <p>${plastic.description}</p>
                    <div class="plastic-status ${plastic.recyclable ? 'recyclable' : 'non-recyclable'}">
                        ${plastic.recyclable ? '✓ Aceptamos este material' : '✗ No reciclable convencionalmente'}
                    </div>
                </div>
            </div>
        `;
        
        // Add click event for mobile to flip the card
        card.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                this.classList.toggle('flipped');
            }
        });
        
        // Add hover effect for desktop
        card.addEventListener('mouseenter', function() {
            if (window.innerWidth > 768) {
                this.classList.add('flipped');
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (window.innerWidth > 768) {
                this.classList.remove('flipped');
            }
        });
        
        gridContainer.appendChild(card);
    });
}

/**
 * Initialize scroll animations
 */
function initScrollAnimations() {
    // Intersection Observer for fade-in animations
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        fadeObserver.observe(element);
    });
    
    // Counter animation for stats
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

/**
 * Animate a counter element
 * @param {HTMLElement} element - The counter element to animate
 */
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count') || '0', 10);
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    const easeOutQuad = t => t * (2 - t);
    
    let frame = 0;
    const countTo = target;
    
    const counter = setInterval(() => {
        frame++;
        
        const progress = easeOutQuad(frame / totalFrames);
        const currentCount = Math.round(countTo * progress);
        
        if (parseInt(element.textContent, 10) !== currentCount) {
            element.textContent = currentCount.toLocaleString();
        }
        
        if (frame === totalFrames) {
            clearInterval(counter);
        }
    }, frameDuration);
}

// Export functions for use in other modules
window.HomePage = {
    initStatsSlider,
    initPlasticsGrid,
    initScrollAnimations
};
