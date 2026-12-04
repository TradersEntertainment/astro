// Zirve: sahne sabitlenir; kaydırdıkça güneş zirvenin arkasından doğar (--rise), ışınlar döner,
// sırtların kenarı aydınlanır, arka sırtlar ayrılır, bayrak dikilir ve metin yükselir. Sonda tibet kâsesi.
import { gsap } from '../gsap.js';
import { sfx } from '../sfx.js';
import { SCRUB } from '../config.js';

export const finale = {
    name: 'finale',
    sel: '.finale',
    init(sec, c) {
        const stage = sec.querySelector('.finale__stage');
        const q = (s) => sec.querySelector(s);
        const content = [...q('.finale__content').children];
        let rang = false;
        const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { id: 'finale', trigger: stage, start: 'top top', end: c.desktop ? '+=120%' : '+=80%', pin: true, scrub: SCRUB,
                onUpdate: (self) => { if (!rang && self.progress > 0.85) { rang = true; sfx('bowl'); } } },
        });
        tl.fromTo(stage, { '--rise': 0 }, { '--rise': 1, duration: 1 }, 0)
          .fromTo(q('.finale__ridges'), { yPercent: 26, scale: 1.08 }, { yPercent: 17, scale: 1, transformOrigin: '50% 100%', duration: 1 }, 0)
          .fromTo(q('.fr--b'), { x: 0 }, { x: -60, duration: 1 }, 0)
          .fromTo(q('.fr--c'), { x: 0 }, { x: 60, duration: 1 }, 0)
          .fromTo(q('.finale__sun .rays'), { rotate: 0 }, { rotate: 40, duration: 1 }, 0)
          .fromTo(q('.finale__flag'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.2, ease: 'back.out(2)' }, 0.6)
          .fromTo(content, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.06, ease: 'power2.out' }, 0.08);
        const wave = gsap.to(q('.finale__flag .flag__cloth'), { scaleX: 0.8, skewY: 5, transformOrigin: '0% 50%', duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        return () => { wave.kill(); };
    },
};
