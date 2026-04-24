// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.prop-card, .price-card, .header, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Parallax for Hero Background
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    document.querySelector('.hero-bg').style.transform = `translateY(${scroll * 0.5}px)`;
});
