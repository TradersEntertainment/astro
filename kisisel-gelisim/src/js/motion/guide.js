// Rehber: portrenin etrafındaki eşyükselti çizgileri kaydırmayla çizilir ve yavaşça döner; kemer
// aşağıdan yukarı açılır; imza mürekkeple yazılır.
import { gsap } from '../gsap.js';
import { SCRUB } from '../config.js';

export const guide = {
    name: 'guide',
    sel: '#rehber',
    init(sec) {
        const topo = sec.querySelectorAll('.guide__topo path');
        const arch = sec.querySelector('.guide__arch');
        const sig = sec.querySelector('.signature path');
        const cap = sec.querySelector('.guide__portrait figcaption');
        const tws = [];
        tws.push(gsap.fromTo(topo, { drawSVG: '0%' }, { drawSVG: '100%', stagger: 0.06, ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top 80%', end: 'center 50%', scrub: SCRUB } }));
        tws.push(gsap.to(sec.querySelector('.guide__topo'), { rotate: 14, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } }));
        const tl = gsap.timeline({ scrollTrigger: { trigger: arch, start: 'top 80%', once: true } });
        tl.fromTo(arch, { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 28px 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 28px 28px)', duration: 1.4, ease: 'power4.inOut' })
          .from(arch.firstElementChild, { scale: 1.25, duration: 1.8, ease: 'power3.out' }, 0)
          .from(cap, { y: 20, opacity: 0, duration: 0.6 }, 1.0);
        tws.push(tl);
        if (sig) tws.push(gsap.from(sig, { drawSVG: '0%', duration: 2.2, ease: 'power1.inOut', scrollTrigger: { trigger: sig, start: 'top 90%', once: true } }));
        return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    },
};
