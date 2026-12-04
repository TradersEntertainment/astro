// Tırmanışa giriş: hero sabitlenir; kaydırdıkça gökyüzü aydınlanır (--dawn), dağlar kadraja yükselir,
// ön sırtlar aşağı akar (paralaks), metin yukarı süzülüp kaybolur, sis yana kayar.
import { gsap, ScrollTrigger } from '../gsap.js';
import { SCRUB } from '../config.js';

export const dolly = {
    name: 'dolly',
    sel: '.hero',
    init(hero, c) {
        const q = (s) => hero.querySelector(s);
        const qa = (s) => [...hero.querySelectorAll(s)];
        const svg = q('.ridges');
        const ridges = qa('.ridge');
        const drop = parseFloat(getComputedStyle(hero).getPropertyValue('--ridge-drop')) || 34;
        gsap.set(svg, { y: 0, yPercent: drop, transformOrigin: '50% 100%' });

        const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
                id: 'dolly', trigger: hero, start: 'top top',
                end: c.desktop ? '+=110%' : '+=70%',
                pin: true, pinSpacing: true, anticipatePin: 1, scrub: SCRUB,
                onUpdate: (self) => hero.classList.toggle('is-scrolled', self.progress > 0.03),
            },
        });
        tl.fromTo(hero, { '--dawn': 0 }, { '--dawn': 1, duration: 1 }, 0)
          .fromTo(svg, { y: 0, yPercent: drop, scale: 1 }, { y: 0, yPercent: c.desktop ? 4 : 10, scale: 1.12, duration: 1 }, 0)
          .fromTo(ridges, { y: 0 }, { y: (i) => [0, 30, 70, 160, 280][i] || 0, duration: 1 }, 0)
          .fromTo(q('.trail-g'), { opacity: 1 }, { opacity: 0, duration: 0.45 }, 0.05)
          .fromTo(q('.hero__inner'), { y: 0, opacity: 1 }, { y: -160, opacity: 0, duration: 0.55 }, 0)
          .fromTo(q('.hero__hint'), { opacity: 1 }, { opacity: 0, duration: 0.15 }, 0)
          .fromTo(q('.moon'), { y: 0 }, { y: 120, duration: 1 }, 0)
          .fromTo(q('.mist--a'), { xPercent: 0 }, { xPercent: -14, y: -40, duration: 1 }, 0)
          .fromTo(q('.mist--b'), { xPercent: 0 }, { xPercent: 12, y: 60, duration: 1 }, 0);

        if (location.hash.length > 1) {
            const target = document.querySelector(location.hash);
            if (target && target !== hero) requestAnimationFrame(() => { ScrollTrigger.refresh(); target.scrollIntoView({ behavior: 'instant', block: 'start' }); });
        }
        return () => { hero.classList.remove('is-scrolled'); gsap.set(svg, { clearProps: 'transform' }); };
    },
};
