// Yol defteri: kesikli patika kaydırmayla çizilir, durak numaraları sırayla damgalanır.
import { gsap } from '../gsap.js';
import { sfx } from '../sfx.js';
import { SCRUB } from '../config.js';

export const steps = {
    name: 'steps',
    sel: '.steps',
    init(root) {
        const path = root.querySelector('.steps__path path');
        const ns = [...root.querySelectorAll('.steps__n')];
        const items = [...root.querySelectorAll('li')];
        const tws = [];
        if (path) {
            // kesikli çizgiyi maske gibi aç: clip-path ile soldan sağa
            tws.push(gsap.fromTo(root.querySelector('.steps__path'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none',
                scrollTrigger: { trigger: root, start: 'top 80%', end: 'bottom 60%', scrub: SCRUB } }));
        }
        items.forEach((li, i) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: `top ${80 - i * 8}%`, once: true } });
            tl.from(ns[i], { scale: 2.2, opacity: 0, rotate: -30, duration: 0.45, ease: 'power4.in' })
              .call(() => sfx('stamp'))
              .from(li.querySelectorAll('b, p'), { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, '>-0.05');
            tws.push(tl);
        });
        return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    },
};
