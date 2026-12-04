// Kaya kulesi: dört taş sırayla düşer, oturur, sallanır; her taş oturduğunda ilgili ilke yanar.
// Son taş (güneş rengi) oturunca hafif parlar. Kaydırmayla bağlı (scrub değil, eşik tetikli).
import { gsap, ScrollTrigger } from '../gsap.js';
import { sfx } from '../sfx.js';

export const cairn = {
    name: 'cairn',
    sel: '.cairn',
    init(root) {
        const stones = [...root.querySelectorAll('.stone')];
        const items = [...root.querySelectorAll('.pillars li')];
        const shadow = root.querySelector('.cairn__shadow');
        gsap.set(stones, { y: -420, opacity: 0, rotate: (i) => (i % 2 ? 8 : -8), transformOrigin: '50% 100%' });
        gsap.set(shadow, { scaleX: 0.3, opacity: 0, transformOrigin: '50% 50%' });
        const dropped = stones.map(() => false);
        const drop = (i) => {
            if (dropped[i]) return; dropped[i] = true;
            const tl = gsap.timeline()
                .to(stones[i], { y: 0, opacity: 1, rotate: 0, duration: 0.6, ease: 'bounce.out' })
                .call(() => sfx('step'), null, 0.3)
                .to(stones[i], { rotate: i % 2 ? -1.5 : 1.5, duration: 0.18, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.5);
            if (i > 0) tl.to(stones.slice(0, i), { scaleY: 0.97, duration: 0.08, yoyo: true, repeat: 1 }, 0.32);
            if (i === 0) gsap.to(shadow, { scaleX: 1, opacity: 1, duration: 0.6 });
            items[i]?.classList.add('is-in');
            if (i === stones.length - 1) gsap.fromTo(stones[i], { filter: 'drop-shadow(0 0 0px rgba(242,180,90,0))' }, { filter: 'drop-shadow(0 0 22px rgba(242,180,90,.9))', duration: 1.2, delay: 0.6, yoyo: true, repeat: 1 });
        };
        const st = ScrollTrigger.create({
            trigger: root, start: 'top 70%', end: 'bottom 55%',
            onUpdate: (self) => { const n = Math.ceil(self.progress * stones.length + 0.001); for (let i = 0; i < n && i < stones.length; i++) drop(i); },
            onEnter: () => drop(0),
        });
        return () => { st.kill(); gsap.set(stones, { clearProps: 'all' }); gsap.set(shadow, { clearProps: 'all' }); items.forEach((li) => li.classList.remove('is-in')); };
    },
};
