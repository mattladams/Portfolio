const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
        entries
            .filter(entry => entry.isIntersecting)
            .forEach((entry, index) => {
                entry.target.style.transitionDelay = `${index * 0.25}s`;
                entry.target.classList.remove('reveal-hidden');
                observer.unobserve(entry.target);
            });
    }, { threshold: 0.2 });

    document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
}