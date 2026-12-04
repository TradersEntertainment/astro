// Yol defteri tablosu: hücreler daktilo gibi yazılır (ekran okuyucular için özgün metin aria-label'da korunur).
import { gsap, ScrollTrigger } from '../gsap.js';
import { sfx } from '../sfx.js';

export const logbook = {
    name: 'logbook',
    sel: '.logbook',
    init(root) {
        const cells = [...root.querySelectorAll('[data-type]')];
        const texts = cells.map((c) => c.textContent);
        cells.forEach((c, i) => { c.setAttribute('aria-label', texts[i]); c.textContent = ''; c.style.minWidth = '4ch'; });
        const tags = root.querySelectorAll('.tag');
        gsap.set(tags, { scale: 0 });
        let tl = null;
        const st = ScrollTrigger.create({
            trigger: root, start: 'top 75%', once: true,
            onEnter: () => {
                tl = gsap.timeline();
                cells.forEach((c, i) => {
                    const o = { n: 0 };
                    tl.to(o, { n: texts[i].length, duration: texts[i].length * 0.022, ease: 'none',
                        onUpdate: () => { c.textContent = texts[i].slice(0, Math.round(o.n)); if (Math.round(o.n) % 3 === 0) sfx('tick', { v: 2 }); } }, i * 0.12);
                });
                tl.to(tags, { scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(3)' }, '-=0.3');
            },
        });
        return () => { st.kill(); tl?.kill(); cells.forEach((c, i) => { c.textContent = texts[i]; c.removeAttribute('aria-label'); c.style.minWidth = ''; }); gsap.set(tags, { clearProps: 'all' }); };
    },
};
