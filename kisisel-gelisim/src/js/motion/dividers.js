// Sırt geçişleri: üç katman farklı hızlarda kayar (yatay + dikey paralaks).
import { gsap } from '../gsap.js';

export const dividers = {
    name: 'dividers',
    init() {
        const tws = [];
        document.querySelectorAll('.ridge-divider').forEach((d) => {
            const layers = d.querySelectorAll('.rd');
            tws.push(gsap.fromTo(layers, { y: (i) => 60 - i * 20, x: (i) => (i - 1) * -40 }, { y: (i) => -10 + i * 4, x: (i) => (i - 1) * 40, ease: 'none',
                scrollTrigger: { trigger: d, start: 'top bottom', end: 'bottom top', scrub: true } }));
        });
        return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    },
};
