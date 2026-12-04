// Değerler şeridi: sürekli akar; kaydırma hızıyla hızlanır ve yön değiştirir.
import { gsap } from '../gsap.js';
import { state } from '../state.js';

export const marquee = {
    name: 'marquee',
    sel: '.marquee',
    init(root) {
        const track = root.querySelector('.marquee__track');
        const orig = track.innerHTML;
        track.innerHTML += orig; // kesintisiz döngü için iki kopya
        const half = () => track.scrollWidth / 2;
        let x = 0, visible = false;
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
        io.observe(root);
        const tick = (_t, dt) => {
            if (!visible) return;
            const dir = state.dir || 1;
            x -= (0.04 + state.speed * 0.9) * dt * dir;
            const h = half();
            if (x <= -h) x += h; if (x > 0) x -= h;
            gsap.set(track, { x, skewX: -state.speed * 8 * dir });
        };
        gsap.ticker.add(tick);
        return () => { gsap.ticker.remove(tick); io.disconnect(); track.innerHTML = orig; gsap.set(track, { clearProps: 'all' }); };
    },
};
