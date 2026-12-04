// Fotoğraflarda yumuşak derinlik: hero kaydırdıkça hafifçe aşağı kayar ve kararır; diğer tam genişlik ve
// [data-parallax] görseller çerçevesi içinde yavaşça hareket eder. Hepsi scrub, sabitleme (pin) yok.
import { gsap } from '../gsap.js';

export const parallax = {
    name: 'parallax',
    init() {
        const tws = [];
        const hero = document.querySelector('.hero');
        if (hero) {
            tws.push(gsap.to(hero.querySelector('.hero__media'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } }));
            tws.push(gsap.to(hero.querySelector('.hero__inner'), { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } }));
        }
        document.querySelectorAll('[data-parallax]').forEach((fig) => {
            const targets = fig.querySelectorAll('img, .media__fallback');
            const target = targets.length ? targets : fig;
            tws.push(gsap.fromTo(target, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: fig.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
        });
        return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.revert(); });
    },
};
