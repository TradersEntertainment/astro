// Okuma ışığı: paragraf kelimelere bölünür; kaydırdıkça kelimeler sırayla aydınlanır.
import { gsap, SplitText, ScrollTrigger } from '../gsap.js';

export const reading = {
    name: 'reading',
    init() {
        const els = [...document.querySelectorAll('[data-read]')];
        const made = els.map((p) => {
            const split = SplitText.create(p, { type: 'words', wordsClass: 'w', aria: 'auto' });
            const words = split.words;
            let lit = -1;
            const st = ScrollTrigger.create({
                trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: true,
                onUpdate: (self) => {
                    const n = Math.round(self.progress * words.length);
                    if (n === lit) return;
                    for (let i = 0; i < words.length; i++) words[i].classList.toggle('is-lit', i < n);
                    lit = n;
                },
            });
            return { split, st };
        });
        return () => made.forEach(({ split, st }) => { st.kill(); split.revert(); });
    },
};
