// Rüzgâr: hızlı kaydırmada ekranda ince yatay rüzgâr çizgileri belirir (yoğunluk = kaydırma hızı).
import { gsap } from '../gsap.js';
import { state } from '../state.js';

export const wind = {
    name: 'wind',
    needs: (c) => c.desktop,
    init() {
        const layer = document.createElement('div');
        layer.className = 'wind'; layer.setAttribute('aria-hidden', 'true');
        const lines = Array.from({ length: 14 }, () => { const i = document.createElement('i'); layer.appendChild(i); return { el: i, x: Math.random(), y: Math.random(), v: 0.5 + Math.random() }; });
        document.body.appendChild(layer);
        const tick = (_t, dt) => {
            const s = state.speed;
            layer.style.opacity = String(Math.max(0, s - 0.15) * 1.4);
            if (s < 0.1) return;
            for (const l of lines) {
                l.x -= l.v * s * dt * 0.0018;
                if (l.x < -0.3) { l.x = 1.1; l.y = Math.random(); }
                l.el.style.transform = `translate(${(l.x * innerWidth).toFixed(0)}px, ${(l.y * innerHeight).toFixed(0)}px)`;
            }
        };
        gsap.ticker.add(tick);
        return () => { gsap.ticker.remove(tick); layer.remove(); };
    },
};
