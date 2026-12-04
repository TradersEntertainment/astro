// Giriş: fotoğraf yavaşça netleşip yakınlaşmadan oturur, başlık satırları maskeden yükselir, ardından metin.
// Aynı oturumda ikinci ziyarette kısalır; herhangi bir girdide hemen tamamlanır.
import { gsap, SplitText } from '../gsap.js';
import { state } from '../state.js';
import { INTRO_SEEN_KEY } from '../config.js';

export const heroIntro = {
    name: 'intro',
    sel: '.hero',
    init(hero) {
        const q = (s) => hero.querySelector(s);
        const media = q('.hero__media');
        const kicker = q('.hero__kicker'), title = q('.hero__title'), lede = q('.hero__lede');
        const ctas = [...hero.querySelectorAll('.hero__ctas > *')], cue = q('.hero__scroll');
        const split = SplitText.create(title, { type: 'lines', linesClass: 'line-mask', mask: 'lines', aria: 'auto' });
        const seen = (() => { try { return sessionStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch { return false; } })();

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, onComplete: () => { try { sessionStorage.setItem(INTRO_SEEN_KEY, '1'); } catch { /* yok */ } } });
        tl.fromTo(media, { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 3.2, ease: 'power2.out' }, 0)
          .fromTo(kicker, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.4 }, 0.5)
          .fromTo(split.lines, { yPercent: 120 }, { yPercent: 0, duration: 1.6, stagger: 0.14 }, 0.65)
          .fromTo(lede, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.4 }, 1.25)
          .fromTo(ctas, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 }, 1.45)
          .fromTo(cue, { opacity: 0 }, { opacity: 1, duration: 1 }, 1.9);
        if (seen) tl.timeScale(2);
        state.introTl = tl;
        const done = () => { if (tl.progress() < 1) tl.timeScale(4); };
        const inputs = ['wheel', 'touchstart', 'keydown'];
        inputs.forEach((e) => addEventListener(e, done, { passive: true, once: true }));
        return () => { inputs.forEach((e) => removeEventListener(e, done)); tl.kill(); split.revert(); gsap.set([media, kicker, lede, ...ctas, cue], { clearProps: 'all' }); state.introTl = null; };
    },
};
