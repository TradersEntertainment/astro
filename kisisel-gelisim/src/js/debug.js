// ?debug → window.__zirve: girişte gezinme ve bölüme atlama (ekran görüntüleri için)
import { DEBUG } from './config.js';
import { gsap, ScrollTrigger } from './gsap.js';
import { state } from './state.js';

export function initDebug() {
    if (!DEBUG) return;
    window.__zirve = {
        gsap, ScrollTrigger, state,
        seek(t) { state.introTl?.pause().seek(t, false); },
        finish() { state.introTl?.progress(1); },
        jump(sel, offset = 0) {
            const el = document.querySelector(sel);
            if (!el) return false;
            window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - offset, behavior: 'instant' });
            ScrollTrigger.update();
            return true;
        },
    };
}
