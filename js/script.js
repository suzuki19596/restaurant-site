// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Observe all reveal animation elements
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-fade, .reveal-slide-left, .reveal-slide-right, .reveal-scale, .reveal-zoom, .reveal-warm'
    );
    revealElements.forEach(el => observer.observe(el));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });

    // Form submission
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('お問い合わせありがとうございます。\n担当者より3営業日以内にご連絡いたします。');
            form.reset();
        });
    });

    // Parallax effect for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');

        if (hero && scrolled < window.innerHeight) {
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
                heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.7));
            }
        }
    });

    // Warm overlay effect on scroll
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollPercent = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);

                // Update menu items with warm glow effect based on scroll
                const menuItems = document.querySelectorAll('.menu-item');
                menuItems.forEach((item, index) => {
                    const rect = item.getBoundingClientRect();
                    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

                    if (isVisible) {
                        const progress = (window.innerHeight - rect.top) / window.innerHeight;
                        const warmIntensity = Math.min(progress * 1.2, 1);
                        item.style.filter = `brightness(${0.95 + warmIntensity * 0.1})`;
                    }
                });

                // Update image cards with warm overlay intensity
                const imageCards = document.querySelectorAll('.image-card');
                imageCards.forEach((card, index) => {
                    const rect = card.getBoundingClientRect();
                    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

                    if (isVisible) {
                        const progress = (window.innerHeight - rect.top) / window.innerHeight;
                        const warmScale = 1 + (progress * 0.02);
                        card.style.transform = `scale(${warmScale})`;
                    }
                });

                ticking = false;
            });
            ticking = true;
        }
    });

    // Warm glow effect on hover for menu items and feature cards
    const interactiveElements = document.querySelectorAll('.menu-item, .feature-card, .image-card');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            this.style.filter = 'brightness(1.08) saturate(1.1)';
        });

        element.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    });

    // Dynamic warm overlay based on mouse position
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;

        // Apply subtle warm gradient shift based on mouse position
        const hero = document.querySelector('.hero');
        if (hero) {
            const warmShiftX = (mouseX - 0.5) * 10;
            const warmShiftY = (mouseY - 0.5) * 10;
            hero.style.backgroundPosition = `${50 + warmShiftX}% ${50 + warmShiftY}%`;
        }
    });

    // Staggered animation for grid items
    const gridItems = document.querySelectorAll('.menu-grid > *, .feature-grid > *, .image-grid > *');
    gridItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});
