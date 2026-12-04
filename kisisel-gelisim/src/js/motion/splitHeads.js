// .split başlıkları: satırlar maskenin altından yavaşça yükselir (bir kez).
import { gsap, SplitText } from '../gsap.js';

export const splitHeads = {
    name: 'split',
    init() {
        const splits = [...document.querySelectorAll('.split')].map((h) => SplitText.create(h, {
            type: 'lines', linesClass: 'line-mask', mask: 'lines', aria: 'auto', autoSplit: true,
            onSplit(self) {
                return gsap.from(self.lines, { yPercent: 105, duration: 1.5, stagger: 0.12, ease: 'expo.out',
                    scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
            },
        }));
        return () => splits.forEach((s) => s.revert());
    },
};
