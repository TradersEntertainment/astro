// Masthead: zemine göre açık/koyu, aşağı hızlı kaydırınca gizlenir, aktif bağlantı ve ilerleme izi.
const DARK = '.hero, .on-night, .finale, .footer, #cark';

export function initNav() {
    const mh = document.getElementById('masthead');
    if (!mh) return;
    const trail = mh.querySelector('.masthead__trail span');
    const links = [...mh.querySelectorAll('.nav a')];
    const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const darks = [...document.querySelectorAll(DARK)];
    const wa = document.querySelector('.wa-float');
    const hero = document.querySelector('.hero');
    let lastY = scrollY;
    let ticking = false;

    const update = () => {
        ticking = false;
        const y = scrollY;
        const probe = (document.getElementById('masthead').offsetHeight || 72) / 2;
        // altındaki zemin koyu mu?
        const dark = darks.some((el) => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
        const atTop = hero ? hero.getBoundingClientRect().bottom > probe + 10 && y < 40 : y < 40;
        mh.classList.toggle('is-solid', !dark && !atTop);
        mh.classList.toggle('is-dark', dark && !atTop && y > 40);
        const down = y > lastY + 4, up = y < lastY - 4;
        if (down && y > innerHeight * 1.2) mh.classList.add('is-hidden');
        else if (up) mh.classList.remove('is-hidden');
        lastY = y;
        const max = document.documentElement.scrollHeight - innerHeight;
        trail?.parentElement.style.setProperty('--p', String(max > 0 ? y / max : 0));
        // aktif bağlantı
        let active = -1;
        targets.forEach((t, i) => { if (t.getBoundingClientRect().top < innerHeight * 0.4) active = i; });
        links.forEach((a, i) => a.classList.toggle('is-active', i === active));
        wa?.classList.toggle('is-on', y > innerHeight * 0.6);
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    mh.addEventListener('focusin', () => mh.classList.remove('is-hidden'));
    update();
}
