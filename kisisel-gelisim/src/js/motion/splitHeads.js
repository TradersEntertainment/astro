// .split başlıkları: kelimeler maskeli satırlardan yükselir (görünüme girince bir kez).
import { gsap, SplitText } from '../gsap.js';

export const splitHeads = {
    name: 'split',
    init() {
        const heads = [...document.querySelectorAll('.split')];
        const splits = heads.map((h) => {
            const s = SplitText.create(h, { type: 'lines,words', linesClass: 'line-mask', aria: 'auto', autoSplit: true,
                onSplit(self) {
                    return gsap.from(self.words, { yPercent: 110, rotate: 4, duration: 1.0, stagger: 0.05, ease: 'power4.out',
                        scrollTrigger: { trigger: h, start: 'top 86%', once: true } });
                } });
            return s;
        });
        return () => splits.forEach((s) => s.revert());
    },
};
