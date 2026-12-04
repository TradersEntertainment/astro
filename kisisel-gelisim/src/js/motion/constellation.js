// Yöntem (gece): Küçük Ayı takımyıldızı kaydırmayla çizilir; yıldızlar sırayla yanar; pusula iğnesi
// başıboş dönerken bölüm ilerledikçe kuzeye oturur ve Kutup Yıldızı parlar. Kök notları raptiyeden salınır.
import { gsap } from '../gsap.js';
import { state } from '../state.js';
import { sfx } from '../sfx.js';
import { SCRUB } from '../config.js';

export const constellation = {
    name: 'constellation',
    sel: '#yontem',
    init(sec) {
        const ticks = sec.querySelector('.compass__ticks');
        if (ticks && !ticks.childElementCount) {
            for (let i = 0; i < 36; i++) {
                const a = (i / 36) * Math.PI * 2, r0 = i % 9 === 0 ? 44 : 49;
                const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                l.setAttribute('x1', 60 + r0 * Math.sin(a)); l.setAttribute('y1', 60 - r0 * Math.cos(a));
                l.setAttribute('x2', 60 + 53 * Math.sin(a)); l.setAttribute('y2', 60 - 53 * Math.cos(a));
                ticks.appendChild(l);
            }
        }
        const lines = sec.querySelector('.const__lines path');
        const stars = [...sec.querySelectorAll('.const__stars circle')];
        const polaris = sec.querySelector('.polaris');
        const label = sec.querySelector('.const__label');
        const needle = sec.querySelector('.compass__needle');
        const text = sec.querySelector('.yontem__text');

        let chimed = false;
        const compass = sec.querySelector('.compass');
        const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { id: 'constellation', trigger: text, start: 'top 70%', end: 'bottom 60%', scrub: SCRUB,
            onUpdate: (self) => { if (!chimed && self.progress > 0.95) { chimed = true; sfx('chime', { camp: 5 }); } } } });
        tl.fromTo(lines, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1 }, 0)
          .fromTo([...stars].reverse(), { scale: 0, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.12, stagger: 0.13, ease: 'back.out(3)' }, 0)
          .fromTo(label, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.15 }, 0.85)
          .fromTo(needle, { rotate: 150 }, { rotate: 0, duration: 1, ease: 'elastic.out(1, 0.4)' }, 0)
          .to(polaris, { attr: { r: 9 }, duration: 0.1, yoyo: true, repeat: 1 }, 0.9);

        // iğne titremesi: kaydırma hızıyla
        let jitter = 0;
        const tick = () => {
            const target = state.speed * 14 * Math.sin(performance.now() / 70);
            jitter += (target - jitter) * 0.2;
            compass.style.transform = `rotate(${jitter.toFixed(2)}deg)`;
        };
        gsap.ticker.add(tick);


        const roots = [...sec.querySelectorAll('.root')];
        const sway = roots.map((r, i) => gsap.fromTo(r, { rotate: i % 2 ? 4 : -4 }, { rotate: 0, duration: 2.2, ease: 'elastic.out(1, 0.3)', transformOrigin: '1.3rem 1.35rem',
            scrollTrigger: { trigger: r, start: 'top 88%', once: true } }));

        return () => { gsap.ticker.remove(tick); compass.style.transform = ''; tl.scrollTrigger?.kill(); tl.kill(); sway.forEach((s) => { s.scrollTrigger?.kill(); s.kill(); }); };
    },
};
