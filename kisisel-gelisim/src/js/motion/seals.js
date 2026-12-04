// Yola çıkmadan şeridi: mühür halkaları çizilir, işaret basılır; rota kartlarındaki "Ücretsiz" damgası vurulur.
import { gsap } from '../gsap.js';
import { sfx } from '../sfx.js';

export const seals = {
    name: 'seals',
    init() {
        const tls = [];
        document.querySelectorAll('.basecamp__item').forEach((item, i) => {
            const rings = item.querySelectorAll('.seal__ring'), mark = item.querySelector('.seal__check');
            const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 92%', once: true }, delay: i * 0.15 });
            tl.from(rings, { drawSVG: '0%', rotate: -90, transformOrigin: '50% 50%', duration: 1.1, stagger: 0.15, ease: 'power2.inOut' })
              .from(mark, { drawSVG: '0%', duration: 0.5, ease: 'power2.out' }, '-=0.3')
              .from(item.querySelector('.seal'), { scale: 1.25, duration: 0.5, ease: 'back.out(3)' }, '-=0.3');
            tls.push(tl);
        });
        document.querySelectorAll('.stamp').forEach((st) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: st.closest('.route') || st, start: 'top 70%', once: true } });
            tl.fromTo(st, { opacity: 0, scale: 2.4, rotate: -24 }, { opacity: 1, scale: 1, rotate: -8, duration: 0.45, ease: 'power4.in', delay: 0.6 })
              .call(() => sfx('stamp'))
              .to(st.closest('.route'), { x: 2, duration: 0.05, yoyo: true, repeat: 3 }, '<');
            tls.push(tl);
        });
        return () => tls.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    },
};
