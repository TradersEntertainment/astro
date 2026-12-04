// Program kartları: "Detaylar" paneli (aria-expanded)
export function initPrograms() {
    document.querySelectorAll('.program__toggle').forEach((btn) => {
        const panel = btn.nextElementSibling;
        const label = btn.querySelector('span');
        btn.addEventListener('click', () => {
            const open = btn.getAttribute('aria-expanded') !== 'true';
            btn.setAttribute('aria-expanded', String(open));
            panel.hidden = !open;
            label.textContent = open ? 'Kapat' : 'Detaylar';
            document.dispatchEvent(new Event('layout:change'));
        });
    });
}
