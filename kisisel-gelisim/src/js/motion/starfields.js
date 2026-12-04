// Yıldız alanları (canvas): hero gökyüzü, gece bölümü, footer ateşböcekleri. Yalnızca görünürken çizilir;
// mobilde 30 fps ve daha az parçacık. Kayan yıldız: hero'da arada bir.
const DPR = () => Math.min(devicePixelRatio || 1, 2);

function field(canvas, { count, mobileCount, firefly = false, shooting = false, c }) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, stars = [], visible = false, raf = 0, last = 0, shoot = null, nextShoot = 2500;
    const n = c.mobile ? mobileCount : count;
    const frameGap = c.mobile ? 33 : 16;
    const resize = () => {
        const r = canvas.getBoundingClientRect(); const d = DPR();
        w = r.width; h = r.height; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
        ctx.setTransform(d, 0, 0, d, 0, 0);
        stars = Array.from({ length: n }, () => ({
            x: Math.random() * w, y: Math.random() * h * (firefly ? 1 : 0.8),
            r: firefly ? 1 + Math.random() * 1.8 : Math.random() < 0.08 ? 1.3 + Math.random() : 0.3 + Math.random() * 0.8,
            p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.4,
            vx: firefly ? (Math.random() - 0.5) * 0.25 : 0, vy: firefly ? -0.05 - Math.random() * 0.2 : 0,
        }));
    };
    const draw = (t) => {
        if (!visible) return;
        raf = requestAnimationFrame(draw);
        if (t - last < frameGap) return;
        const dt = Math.min(64, t - last); last = t;
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
            s.p += 0.0016 * dt * s.s;
            const a = firefly ? 0.25 + 0.75 * Math.max(0, Math.sin(s.p)) : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.p));
            if (firefly) {
                s.x += s.vx * dt * 0.06; s.y += s.vy * dt * 0.06;
                if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
                g.addColorStop(0, `rgba(255,214,140,${a})`); g.addColorStop(1, 'rgba(255,214,140,0)');
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2); ctx.fill();
            } else {
                ctx.fillStyle = `rgba(240,238,255,${a})`;
                ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
            }
        }
        if (shooting) {
            nextShoot -= dt;
            if (!shoot && nextShoot <= 0) { shoot = { x: w * (0.2 + Math.random() * 0.6), y: h * Math.random() * 0.3, l: 0 }; nextShoot = 5000 + Math.random() * 7000; }
            if (shoot) {
                shoot.l += dt * 0.9;
                const k = shoot.l / 500;
                const x = shoot.x + shoot.l, y = shoot.y + shoot.l * 0.4;
                const g = ctx.createLinearGradient(x - 120, y - 48, x, y);
                g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, `rgba(255,255,255,${Math.max(0, 0.9 - k)})`);
                ctx.strokeStyle = g; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 120, y - 48); ctx.lineTo(x, y); ctx.stroke();
                if (k > 1) shoot = null;
            }
        }
    };
    resize();
    const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) { last = performance.now(); raf = requestAnimationFrame(draw); }
    });
    io.observe(canvas);
    let rt;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(resize, 150); };
    addEventListener('resize', onResize);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', onResize); ctx.clearRect(0, 0, w, h); };
}

export const starfields = {
    name: 'stars',
    init(_root, c) {
        const cl = [];
        const hero = document.querySelector('.hero .stars');
        const night = document.querySelector('.night-stars');
        const ff = document.querySelector('.fireflies');
        if (hero) cl.push(field(hero, { count: 260, mobileCount: 110, shooting: true, c }));
        if (night) cl.push(field(night, { count: 160, mobileCount: 60, c }));
        if (ff) cl.push(field(ff, { count: 40, mobileCount: 14, firefly: true, c }));
        return () => cl.forEach((f) => f());
    },
};
