// Rotalar: kartlar patikadan yükselir gibi alttan, hafif eğimle gelir; topoğrafik eşyükselti çizgileri çizilir.
import { gsap } from '../gsap.js';
import { sfx } from '../sfx.js';

export const routesMotion = {
    name: 'routes',
    sel: '.routes',
    init(root) {
        const cards = [...root.querySelectorAll('.route')];
        const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 78%', once: true } });
        tl.from(cards, { y: 120, rotateX: 18, opacity: 0, transformOrigin: '50% 100%', duration: 1.2, stagger: 0.16, ease: 'power4.out' })
          .call(() => sfx('whoosh'), null, 0);
        cards.forEach((card, i) => {
            tl.from(card.querySelectorAll('.route__topo path'), { drawSVG: '50% 50%', duration: 1.6, stagger: 0.08, ease: 'power2.inOut' }, 0.3 + i * 0.16);
            tl.from(card.querySelectorAll('.route__grade i'), { scaleX: 0, transformOrigin: 'left', duration: 0.4, stagger: 0.08 }, 0.8 + i * 0.16);
        });
        const badge = root.querySelector('.route__badge');
        if (badge) tl.from(badge, { scale: 0, rotate: -20, duration: 0.6, ease: 'back.out(3)' }, 1.0);
        // topoğrafya kaydırmayla hafifçe döner
        const drift = cards.map((card, i) => gsap.to(card.querySelector('.route__topo'), { rotate: i % 2 ? 6 : -6, scale: 1.1, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } }));
        return () => { tl.scrollTrigger?.kill(); tl.kill(); drift.forEach((d) => { d.scrollTrigger?.kill(); d.kill(); }); };
    },
};
