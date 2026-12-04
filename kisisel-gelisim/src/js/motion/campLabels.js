// Kamp etiketleri: bayrak direğe çekilir ve dalgalanır, çizgi uzar, irtifa sayacı akar.
import { gsap } from '../gsap.js';

export const campLabels = {
    name: 'camps',
    init() {
        const labels = [...document.querySelectorAll('.camp-label')];
        const tweens = labels.map((lab) => {
            const flag = lab.querySelector('.camp-label__flag path');
            const line = lab.querySelector('.camp-label__line');
            const alt = lab.querySelector('.camp-label__alt');
            const em = lab.querySelector('em');
            const tl = gsap.timeline({ scrollTrigger: { trigger: lab, start: 'top 90%', once: true } });
            if (flag) tl.from(flag, { scaleY: 0, scaleX: 0.2, transformOrigin: '2px 2px', duration: 0.7, ease: 'back.out(2)' }, 0)
                        .to(flag, { skewY: 6, scaleX: 0.86, duration: 0.8, yoyo: true, repeat: -1, ease: 'sine.inOut', transformOrigin: '2px 7px' }, 0.7);
            if (em) tl.from(em, { opacity: 0, x: -10, duration: 0.6 }, 0.1);
            if (line) tl.from(line, { scaleX: 0, duration: 0.9, ease: 'power3.inOut' }, 0.15);
            if (alt) {
                const m = alt.textContent.match(/([\d.]+)\s*m/);
                if (m) {
                    const target = Number(m[1].replace(/\./g, ''));
                    const rest = alt.textContent.slice(m.index + m[0].length);
                    const fmt = new Intl.NumberFormat('tr-TR');
                    const o = { v: 0 };
                    tl.from(alt, { opacity: 0, duration: 0.4 }, 0.4)
                      .to(o, { v: target, duration: 1.2, ease: 'power2.out', onUpdate: () => { alt.textContent = `${fmt.format(Math.round(o.v / 10) * 10)} m${rest}`; } }, 0.4);
                } else tl.from(alt, { opacity: 0, duration: 0.6 }, 0.4);
            }
            return tl;
        });
        return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    },
};
