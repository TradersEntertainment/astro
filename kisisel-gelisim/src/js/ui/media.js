// Eksik görseller tasarlanmış yer tutucuya düşer (kırık görsel simgesi asla görünmez).
export function initMedia() {
    document.querySelectorAll('[data-media]').forEach((fig) => {
        const img = fig.querySelector('img');
        if (!img) { fig.classList.add('media--missing'); return; }
        const miss = () => fig.classList.add('media--missing');
        if (img.complete && img.naturalWidth === 0) miss();
        img.addEventListener('error', miss, { once: true });
        img.addEventListener('load', () => fig.classList.remove('media--missing'), { once: true });
    });
}
