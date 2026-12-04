// İrtifa göstergesi: her bölümün data-alt-m değeri bir "kamp"tır. Ekranın ortası iki kamp arasındayken
// irtifa doğrusal enterpole edilir. Kamp geçilince işaret yanar ve (ses açıksa) çan çalar.
import { SUMMIT_M } from '../config.js';
import { sfx } from '../sfx.js';

const DARK = '.hero, .on-night, .finale, .footer, #cark';
const fmt = new Intl.NumberFormat('tr-TR');

export function initAltimeter() {
    const el = document.querySelector('.altimeter');
    const camps = [...document.querySelectorAll('[data-alt-m]')];
    if (!el || !camps.length) return;
    const list = el.querySelector('.altimeter__camps');
    const read = el.querySelector('[data-alt]');
    const darks = [...document.querySelectorAll(DARK)];
    const items = camps.map((c) => {
        const li = document.createElement('li');
        const m = Number(c.dataset.altM);
        li.dataset.name = c.dataset.camp || '';
        li.style.bottom = `${(m / SUMMIT_M) * 100}%`;
        list.appendChild(li);
        return { el: c, m, li };
    });
    let passed = 0;
    let ticking = false;
    let shown = -1;

    const update = () => {
        ticking = false;
        const mid = innerHeight * 0.5;
        const tops = items.map((it) => it.el.getBoundingClientRect().top);
        let alt = 0;
        let here = 0;
        for (let i = 0; i < items.length; i++) {
            if (tops[i] <= mid) {
                here = i;
                const next = items[i + 1];
                if (!next) { alt = items[i].m; break; }
                const span = tops[i + 1] - tops[i];
                const t = span > 0 ? Math.min(1, Math.max(0, (mid - tops[i]) / span)) : 0;
                alt = items[i].m + (next.m - items[i].m) * t;
            }
        }
        // sayfa sonu: zirve
        const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
        if (atEnd) { alt = SUMMIT_M; here = items.length - 1; }
        const p = alt / SUMMIT_M;
        el.style.setProperty('--p', p.toFixed(4));
        const rounded = Math.round(alt / 10) * 10;
        if (rounded !== shown) { shown = rounded; read.textContent = fmt.format(rounded); }
        items.forEach((it, i) => { it.li.classList.toggle('is-past', alt >= it.m - 1); it.li.classList.toggle('is-here', i === here); });
        const reached = items.filter((it) => alt >= it.m - 1).length;
        if (reached > passed && passed > 0) sfx('chime', { camp: reached });
        passed = reached;
        el.classList.toggle('is-on', scrollY > innerHeight * 0.35);
        el.classList.toggle('is-summit', p > 0.995);
        const r = el.getBoundingClientRect();
        const y = r.top + r.height * (1 - p);
        el.classList.toggle('is-dark', darks.some((d) => { const b = d.getBoundingClientRect(); return b.top <= y && b.bottom > y; }));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    document.addEventListener('layout:change', () => requestAnimationFrame(update));
    update();
}
