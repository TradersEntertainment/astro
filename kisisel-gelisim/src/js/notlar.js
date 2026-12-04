import { initWhatsApp } from './ui/whatsapp.js';

initWhatsApp();
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

const bar = document.querySelector('.read-progress span');
if (bar) {
    let ticking = false;
    const sync = () => {
        ticking = false;
        const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / max)).toFixed(4)})`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(sync); } }, { passive: true });
    addEventListener('resize', sync);
    sync();
}
