// Hakkında: portre çerçevesi aşağıdan yukarı bir perde gibi açılır, fotoğraf içinde hafifçe oturur.
import { gsap } from '../gsap.js';

export const portrait = {
    name: 'portrait',
    sel: '.about__portrait',
    init(fig) {
        const inner = fig.querySelector('img') || fig.querySelector('.media__fallback');
        const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 80%', once: true } });
        tl.fromTo(fig, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' })
          .fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 2.4, ease: 'expo.out' }, 0.2);
        return () => { tl.scrollTrigger?.kill(); tl.kill(); gsap.set([fig, inner], { clearProps: 'all' }); };
    },
};
