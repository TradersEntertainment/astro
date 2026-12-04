// Rota kartlarında 3D eğim + parlama (yalnızca ince imleçli cihazlar).
import { gsap } from '../gsap.js';

export const tilt = {
    name: 'tilt',
    needs: (c) => c.fine,
    init() {
        const cards = [...document.querySelectorAll('[data-route]')];
        const offs = cards.map((card) => {
            const rx = gsap.quickTo(card, '--rx', { duration: 0.5, ease: 'power3.out' });
            const ry = gsap.quickTo(card, '--ry', { duration: 0.5, ease: 'power3.out' });
            const move = (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
                ry(`${(px - 0.5) * 10}deg`); rx(`${(0.5 - py) * 8}deg`);
                card.style.setProperty('--gx', `${px * 100}%`); card.style.setProperty('--gy', `${py * 100}%`);
            };
            const leave = () => { rx('0deg'); ry('0deg'); };
            card.addEventListener('pointermove', move);
            card.addEventListener('pointerleave', leave);
            return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); };
        });
        return () => offs.forEach((f) => f());
    },
};
