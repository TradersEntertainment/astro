// Açılış (~5.6 sn): karanlık → gökyüzü belirir, rüzgâr → bir nefes (ışık halkası alır/verir) → dağ sırtları
// arkadan öne yükselir → başlık harf harf → patika çizilir, kafa lambası tırmanır → zirvede bayrak.
// İlk girişte 1×, aynı oturumda tekrar 2.5×, herhangi bir girdide 6× hızlanır.
import { gsap, SplitText } from '../gsap.js';
import { state } from '../state.js';
import { sfx } from '../sfx.js';
import { OPENING_SEEN_KEY } from '../config.js';

const fontsReady = () => new Promise((res) => {
    let done = false;
    const go = () => { if (!done) { done = true; res(); } };
    (document.fonts?.ready || Promise.resolve()).then(go, go);
    setTimeout(go, 900);
});

export const opening = {
    name: 'opening',
    sel: '.hero',
    init(hero) {
        const q = (s) => hero.querySelector(s);
        const qa = (s) => [...hero.querySelectorAll(s)];
        const grad = q('.sky__grad'), stars = q('.stars'), moon = q('.moon'), horizon = q('.horizon');
        const rises = qa('.ridge__rise');
        const mists = qa('.mist');
        const ring = q('.breath-ring');
        const trail = q('.trail'), climber = q('.climber'), flag = q('.flag'), pole = q('.flag__pole');
        const tag = q('.hero__tag'), h1 = q('h1'), lede = q('.hero__lede');
        const ctas = qa('.hero__ctas > *'), hint = q('.hero__hint'), replayBtn = q('.replay');

        let split = null;
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
        state.openingTl = tl;
        let killed = false, fast = false, finished = false, bob = null;

        const setStart = () => {
            gsap.set([grad, horizon], { opacity: 0 });
            gsap.set(stars, { opacity: 0 });
            gsap.set(moon, { opacity: 0, y: 20 });
            gsap.set(rises, { y: (i) => 340 - i * 30 });
            gsap.set(mists, { opacity: 0 });
            gsap.set(ring, { opacity: 0, scale: 0.35 });
            gsap.set(trail, { drawSVG: '0%' });
            gsap.set(climber, { opacity: 0 });
            gsap.set(flag, { opacity: 0 });
            gsap.set(pole, { scaleY: 0, transformOrigin: '0px 0px' });
            gsap.set([tag, lede, ...ctas, hint].filter(Boolean), { opacity: 0, y: 22 });
        };

        const finish = () => {
            hero.classList.add('is-done');
            bob?.kill();
            if (hint) bob = gsap.to(hint.querySelector('i'), { scaleY: 0.4, transformOrigin: '50% 0%', duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
            if (finished) return;
            finished = true;
            state.openingDone = true;
            try { sessionStorage.setItem(OPENING_SEEN_KEY, '1'); } catch { /* yok */ }
            document.dispatchEvent(new Event('opening:done'));
        };

        const build = () => {
            split = SplitText.create(h1, { type: 'words,chars', charsClass: 'char', aria: 'auto' });
            gsap.set(split.chars, { opacity: 0, yPercent: 70, rotateX: -70, transformOrigin: '50% 100%' });
            setStart();
            // 0.0 gökyüzü, rüzgâr
            tl.call(() => sfx('wind'), null, 0.05)
              .to(grad, { opacity: 1, duration: 1.8, ease: 'power1.inOut' }, 0)
              .to(stars, { opacity: 1, duration: 2, ease: 'power1.in' }, 0.5)
              .to(moon, { opacity: 1, y: 0, duration: 1.6 }, 0.9)
            // 0.4 bir nefes: halka alır (1.1 sn) ve verir (0.9 sn)
              .to(ring, { opacity: 1, scale: 1, duration: 1.1, ease: 'sine.inOut' }, 0.4)
              .to(ring, { opacity: 0, scale: 1.6, duration: 1.0, ease: 'sine.in' }, 1.55)
            // 0.6 künye, 0.9 başlık
              .to(tag, { opacity: 1, y: 0, duration: 0.7 }, 0.6)
              .to(split.chars, { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.9, stagger: 0.022, ease: 'back.out(1.6)' }, 0.9)
            // 1.6 sırtlar arkadan öne yükselir
              .to(rises, { y: 0, duration: 1.6, stagger: 0.14, ease: 'power3.out' }, 1.6)
              .to(horizon, { opacity: 1, duration: 1.6 }, 1.8)
              .to(mists, { opacity: 0.55, duration: 2, stagger: 0.3 }, 2.2)
            // 2.9 patika çizilir, lamba tırmanır
              .to(trail, { drawSVG: '100%', duration: 2.0, ease: 'power1.inOut' }, 2.9)
              .to(climber, { opacity: 1, duration: 0.3 }, 3.0)
              .to(climber, { motionPath: { path: trail, align: trail, alignOrigin: [0.5, 0.5] }, duration: 2.0, ease: 'power1.inOut' }, 2.9);
            [3.2, 3.55, 3.9, 4.25, 4.6].forEach((t) => tl.call(() => sfx('step', { soft: true }), null, t));
            // 3.4 metin, 4.9 bayrak
            tl.to(lede, { opacity: 1, y: 0, duration: 0.8 }, 3.4)
              .to(ctas, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 3.7)
              .to(flag, { opacity: 1, duration: 0.2 }, 4.9)
              .to(pole, { scaleY: 1, duration: 0.6, ease: 'back.out(2.4)' }, 4.9)
              .call(() => sfx('chime', { camp: 1 }), null, 5.0)
              .to(climber, { scale: 0.6, duration: 0.6 }, 5.0)
              .to(hint, { opacity: 1, y: 0, duration: 0.6 }, 5.1);
            tl.add(finish, 5.6);
        };

        // bayrak dalgalanması (sürekli, ucuz)
        const wave = gsap.to(q('.flag__cloth'), { scaleX: 0.82, skewY: 4, transformOrigin: '0% 50%', duration: 0.9, yoyo: true, repeat: -1, ease: 'sine.inOut' });

        const seen = (() => { try { return sessionStorage.getItem(OPENING_SEEN_KEY) === '1'; } catch { return false; } })();
        const inputs = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
        const skip = () => { fast = true; if (tl.isActive()) tl.timeScale(6); };
        const replay = () => {
            if (killed || tl.duration() === 0) return;
            hero.classList.remove('is-done');
            bob?.kill(); bob = null;
            window.scrollTo({ top: 0, behavior: 'instant' });
            tl.timeScale(1).restart();
        };
        state.replayOpening = replay;
        replayBtn?.addEventListener('click', replay);

        if (state.openingDone) { build(); tl.progress(1); }
        else {
            // font yüklenene kadar başlık görünmesin (CLS yok: yalnızca opaklık)
            gsap.set(h1, { opacity: 0 });
            setStart();
            inputs.forEach((ev) => addEventListener(ev, skip, { passive: true }));
            fontsReady().then(() => {
                if (killed) return;
                gsap.set(h1, { opacity: 1 });
                build();
                tl.timeScale(fast ? 6 : seen ? 2.5 : 1).play();
            });
        }

        return () => {
            killed = true;
            inputs.forEach((ev) => removeEventListener(ev, skip));
            replayBtn?.removeEventListener('click', replay);
            if (state.replayOpening === replay) state.replayOpening = null;
            bob?.kill(); wave.kill(); tl.kill();
            split?.revert();
            if (state.openingTl === tl) state.openingTl = null;
            hero.classList.remove('is-done');
        };
    },
};
