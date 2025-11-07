document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Navigation ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }));

    // --- Theme Switcher ---
    const themeButtons = document.querySelectorAll('.theme-button');
    const themeSwitcher = document.querySelector('.theme-switcher');
    const themeToggleButton = document.querySelector('.theme-toggle-button');
    const body = document.body;

    themeToggleButton.addEventListener('click', () => {
        themeSwitcher.classList.toggle('open');
    });

    themeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const theme = button.id; // e.g., 'theme-light'

            // Remove existing theme classes
            body.classList.remove('theme-normal', 'theme-light', 'theme-dark');

            // Add the new theme class
            body.classList.add(theme);

            // Optional: Save theme preference to localStorage
            localStorage.setItem('selectedTheme', theme);
            themeSwitcher.classList.remove('open'); // Close menu after selection
        });
    });

    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        body.classList.replace('theme-normal', savedTheme);
    }

    // --- Product Scroller ---
    const productGrid = document.querySelector('.product-grid');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    const productCards = document.querySelectorAll('.product-card');
    const scroller = document.querySelector('.product-scroller');

    if (productGrid && scrollLeftBtn && scrollRightBtn && productCards.length > 0) {
        let currentIndex = 0;

        const updateButtons = () => {
            scrollLeftBtn.disabled = currentIndex === 0;
            // Check if the last card is fully visible
            const scrollerWidth = scroller.offsetWidth;
            const gridWidth = productGrid.scrollWidth;
            const currentOffset = currentIndex * (productCards[0].offsetWidth + 32);
            scrollRightBtn.disabled = currentOffset + scrollerWidth >= gridWidth;
        };

        const scrollToProduct = () => {
            const cardWidth = productCards[0].offsetWidth;
            const gap = 32; // This is 2rem from your CSS
            const offset = -currentIndex * (cardWidth + gap);
            productGrid.style.transform = `translateX(${offset}px)`;
            updateButtons();
        };

        scrollLeftBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                scrollToProduct();
            }
        });

        scrollRightBtn.addEventListener('click', () => {
            // A check to prevent overscrolling is handled by updateButtons
            if (!scrollRightBtn.disabled) {
                currentIndex++;
                scrollToProduct();
            }
        });

        // Initial state
        updateButtons();
        window.addEventListener('resize', updateButtons); // Update on resize
    }

    // --- Hero Slider ---
    const slides = document.querySelectorAll('.hero-slider .slide');
    if (slides.length > 0) {
        let currentSlide = 0;

        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    slide.classList.add('active');
                }
            });
        };

        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000); // Change slide every 5 seconds
    }
});