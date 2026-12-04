// Masthead: zemine göre açık/koyu, aşağı hızlı kaydırınca gizlenir, aktif bağlantı, mobil çekmece menü ve 1.5px altın okuma izi.
const DARK = '.hero, .on-dark, .finale, .footer';

export function initNav() {
    const mh = document.getElementById('masthead');
    if (!mh) return;
    const links = [...mh.querySelectorAll('.nav a')];
    const drawer = document.getElementById('mobile-nav');
    const menuBtn = mh.querySelector('.menu-toggle');
    const drawerLinks = drawer ? [...drawer.querySelectorAll('.drawer__nav a')] : [];
    const progressBar = document.querySelector('.read-progress span');
    const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const darks = [...document.querySelectorAll(DARK)];
    const wa = document.querySelector('.wa-float');
    const hero = document.querySelector('.hero');
    const finale = document.querySelector('.finale');
    const footer = document.querySelector('.footer');
    let lastY = scrollY;
    let ticking = false;
    let menuOpen = false;
    let closeTimer = 0;

    const setMenu = (open, { restoreFocus = false } = {}) => {
        if (!drawer || !menuBtn || menuOpen === open) return;
        menuOpen = open;
        clearTimeout(closeTimer);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
        mh.classList.toggle('is-menu-open', open);
        document.body.classList.toggle('menu-open', open);
        if (open) {
            mh.classList.remove('is-hidden');
            drawer.hidden = false;
            requestAnimationFrame(() => drawer.classList.add('is-open'));
        } else {
            drawer.classList.remove('is-open');
            closeTimer = setTimeout(() => { if (!menuOpen) drawer.hidden = true; }, 400);
            if (restoreFocus) menuBtn.focus();
        }
        update();
    };

    if (menuBtn && drawer) {
        menuBtn.addEventListener('click', () => setMenu(!menuOpen));
        drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
        drawer.addEventListener('click', (e) => { if (e.target === drawer) setMenu(false, { restoreFocus: true }); });
        addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen) setMenu(false, { restoreFocus: true }); });
    }

    const update = () => {
        ticking = false;
        const y = scrollY;
        if (menuOpen && innerWidth > 1080) setMenu(false);
        const probe = (mh.offsetHeight || 72) / 2;
        const dark = darks.some((el) => { const r = el.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
        const atTop = hero ? hero.getBoundingClientRect().bottom > probe + 10 && y < 40 : y < 40;
        mh.classList.toggle('is-solid', !menuOpen && !dark && !atTop);
        mh.classList.toggle('is-dark', !menuOpen && dark && !atTop && y > 40);
        const down = y > lastY + 4, up = y < lastY - 4;
        if (!menuOpen && down && y > innerHeight * 1.2) mh.classList.add('is-hidden');
        else if (up || menuOpen) mh.classList.remove('is-hidden');
        lastY = y;
        // 1.5px altın okuma izi
        if (progressBar) {
            const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
            progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
        }
        // aktif bağlantı
        let active = -1;
        targets.forEach((t, i) => { if (t.getBoundingClientRect().top < innerHeight * 0.4) active = i; });
        links.forEach((a, i) => a.classList.toggle('is-active', i === active));
        drawerLinks.forEach((a, i) => a.classList.toggle('is-active', i === active));
        // Son çağrıda (kocaman WhatsApp CTA varken) ve footer'da yüzen düğmeyi gizle
        const atBottom = [finale, footer].some((el) => {
            if (!el) return false;
            const r = el.getBoundingClientRect();
            return r.top < innerHeight * 0.85 && r.bottom > 0;
        });
        wa?.classList.toggle('is-on', !menuOpen && !atBottom && y > innerHeight * 0.6);
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update);
    mh.addEventListener('focusin', () => mh.classList.remove('is-hidden'));
    update();
}
