// SSS: sorular sırayla iki yandan süzülür.
import { gsap } from '../gsap.js';

export const faqMotion = {
    name: 'faq',
    sel: '.faq',
    init(root) {
        const items = [...root.querySelectorAll('.faq__item')];
        const tw = gsap.from(items, { x: (i) => (i % 2 ? 60 : -60), opacity: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out',
            scrollTrigger: { trigger: root, start: 'top 82%', once: true } });
        return () => { tw.scrollTrigger?.kill(); tw.kill(); gsap.set(items, { clearProps: 'all' }); };
    },
};
