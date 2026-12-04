// Rota kartları: "Detaylar" düğmesi paneli açar/kapatır (aria-expanded)
export function initRoutes() {
    document.querySelectorAll('.route__toggle').forEach((btn) => {
        const panel = btn.nextElementSibling;
        btn.addEventListener('click', () => {
            const open = btn.getAttribute('aria-expanded') !== 'true';
            btn.setAttribute('aria-expanded', String(open));
            panel.hidden = !open;
            btn.firstChild.textContent = open ? 'Kapat ' : 'Detaylar ';
            document.dispatchEvent(new Event('layout:change'));
            document.dispatchEvent(new CustomEvent('sfx:step', { detail: { soft: true } }));
        });
    });
}
