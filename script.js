document.addEventListener('DOMContentLoaded', () => {
    // Form submission
    const form = document.querySelector('.appointment-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simple micro-animation on submit
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Sending...';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                btn.textContent = 'Request Submitted!';
                btn.style.backgroundColor = '#128e83';
                btn.style.borderColor = '#128e83';
                btn.style.color = '#fff';
                form.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style = '';
                }, 3000);
            }, 1500);
        });
    }

    // Scroll animations using Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation initial state to sections
    const animateElements = document.querySelectorAll('.spec-card, .dept-card, .section-title, .section-desc');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});
