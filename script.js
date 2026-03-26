function changePage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    event.currentTarget.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => el.classList.remove('show'));
        observeElements(); 
    }, 50);
}

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                const bars = entry.target.querySelectorAll('.progress-bar-fill');
                bars.forEach(bar => bar.style.width = bar.getAttribute('data-width'));
            } else {
                entry.target.classList.remove('show');
                const bars = entry.target.querySelectorAll('.progress-bar-fill');
                bars.forEach(bar => bar.style.width = '0');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function initFlashlightEffect() {
    document.querySelectorAll('.glass-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    observeElements();
    initFlashlightEffect();
});