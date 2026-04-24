// Scroll Reveal
const reveal = () => {
    const reveals = document.querySelectorAll('.feature-card, .price-card, .hero-content, .hero-preview');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);

// Add styles for animation
const style = document.createElement('style');
style.textContent = `
    .feature-card, .price-card, .hero-content, .hero-preview {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    .active {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Initial trigger
reveal();
