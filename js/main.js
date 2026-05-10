// ── 1. MENU MOBILE ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
    });
});


// ── 2. ACCORDION ──
document.querySelectorAll('.accordion').forEach(acc => {
    acc.addEventListener('toggle', () => {
        const summary = acc.querySelector('summary');
        summary.textContent = acc.open
            ? '▼ Ver Habilidades'
            : '▶ Ver Habilidades';
    });
});


// ── 3. BOTÃO VOLTAR AO TOPO ──
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 300);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
