// Eksik görseller tasarlanmış yer tutucuya düşer (kırık görsel simgesi asla görünmez).
// site.json içinde heroVideo: true açılırsa ve /media/hero-sis-720.webm eklendiyse masaüstünde yavaş sis döngüsü devreye girer.
import { BP_DESKTOP, HERO_VIDEO } from '../config.js';
import { isReduced, onMotionChange } from '../prefs.js';

export function initMedia() {
    document.querySelectorAll('[data-media]').forEach((fig) => {
        const img = fig.querySelector('img');
        if (!img) { fig.classList.add('media--missing'); return; }
        const miss = () => fig.classList.add('media--missing');
        if (img.complete && img.naturalWidth === 0) miss();
        img.addEventListener('error', miss, { once: true });
        img.addEventListener('load', () => fig.classList.remove('media--missing'), { once: true });
    });

    if (!HERO_VIDEO) return;
    const heroMedia = document.querySelector('.hero__media');
    const conn = navigator.connection;
    if (!heroMedia || innerWidth < BP_DESKTOP || isReduced() || conn?.saveData || /^(slow-2g|2g)$/.test(conn?.effectiveType || '')) return;

    const video = document.createElement('video');
    video.className = 'hero__video';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = true;
    video.preload = 'metadata';
    video.setAttribute('aria-hidden', 'true');
    video.src = '/media/hero-sis-720.webm';
    video.addEventListener('canplay', () => video.classList.add('is-ready'), { once: true });
    video.addEventListener('error', () => video.remove(), { once: true });
    heroMedia.appendChild(video);
    onMotionChange((reduced) => {
        if (reduced) { video.pause(); video.classList.remove('is-ready'); }
        else { video.play().catch(() => {}); video.classList.add('is-ready'); }
    });
}
