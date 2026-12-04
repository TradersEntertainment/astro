// Kafa lambası: koyu bölümlerde imleci yumuşakça izleyen sıcak ışık halkası.
import { gsap } from '../gsap.js';

export const headlamp = {
    name: 'headlamp',
    needs: (c) => c.fine,
    init() {
        const lamp = document.createElement('div');
        lamp.className = 'headlamp'; lamp.setAttribute('aria-hidden', 'true');
        document.body.appendChild(lamp);
        const darks = [...document.querySelectorAll('.on-night, .finale, .footer')];
        const xTo = gsap.quickTo(lamp, 'x', { duration: 0.6, ease: 'power3.out' });
        const yTo = gsap.quickTo(lamp, 'y', { duration: 0.6, ease: 'power3.out' });
        let mx = -999, my = -999;
        const check = () => lamp.classList.toggle('is-on', darks.some((d) => { const r = d.getBoundingClientRect(); return my > r.top && my < r.bottom; }));
        const move = (e) => { mx = e.clientX; my = e.clientY; xTo(mx); yTo(my); check(); };
        addEventListener('pointermove', move, { passive: true });
        addEventListener('scroll', check, { passive: true });
        return () => { removeEventListener('pointermove', move); removeEventListener('scroll', check); lamp.remove(); };
    },
};
