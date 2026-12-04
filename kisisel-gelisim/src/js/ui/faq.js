// SSS akordeonu: aynı anda bir cevap açık
export function initFaq() {
    const items = [...document.querySelectorAll('.faq__item')];
    items.forEach((item) => {
        const q = item.querySelector('.faq__q');
        const a = item.querySelector('.faq__a');
        q.addEventListener('click', () => {
            const open = q.getAttribute('aria-expanded') !== 'true';
            items.forEach((other) => {
                if (other === item) return;
                other.classList.remove('is-open');
                other.querySelector('.faq__q').setAttribute('aria-expanded', 'false');
                other.querySelector('.faq__a').hidden = true;
            });
            q.setAttribute('aria-expanded', String(open));
            a.hidden = !open;
            item.classList.toggle('is-open', open);
            document.dispatchEvent(new Event('layout:change'));
            if (open) document.dispatchEvent(new CustomEvent('sfx:chime', { detail: { soft: true } }));
        });
    });
}
