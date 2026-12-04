// Nefes istasyonu: ritim seç → küre fazlara göre büyür/küçülür, halka döngü ilerlemesini çizer.
// "Sesli rehber": public/audio/nefes-*.mp3 varsa onları çalar (ör. ElevenLabs ile üretilmiş Türkçe ses),
// yoksa tarayıcının Türkçe konuşma sentezine düşer. Ses dosyası adları: nefes-al, tut, nefes-ver.
import { sfx } from '../sfx.js';

const MODES = {
    kutu: [['Nefes al', 4, 'in'], ['Tut', 4, 'hold'], ['Nefes ver', 4, 'out'], ['Tut', 4, 'hold']],
    rahat: [['Nefes al', 4, 'in'], ['Tut', 7, 'hold'], ['Nefes ver', 8, 'out']],
    uyum: [['Nefes al', 5.5, 'in'], ['Nefes ver', 5.5, 'out']],
};
const CLIP = { 'Nefes al': 'nefes-al', 'Tut': 'tut', 'Nefes ver': 'nefes-ver' };
const SCALE_IN = 2.25;

export function initBreath() {
    const root = document.querySelector('.breath');
    if (!root) return;
    const orb = root.querySelector('.breath__orb');
    const prog = root.querySelector('.r-prog');
    const phaseEl = root.querySelector('.breath__phase');
    const countEl = root.querySelector('.breath__count');
    const toggle = document.getElementById('breath-toggle');
    const cyclesEl = document.getElementById('breath-cycles');
    const voice = document.getElementById('breath-voice');
    const modeBtns = [...root.querySelectorAll('.breath__mode')];

    let mode = 'kutu';
    let running = false;
    let raf = 0, timer = 0;
    let cycles = 0;
    let clips = null;   // null: bilinmiyor, false: yok, obje: Audio'lar

    async function loadClips() {
        if (clips !== null) return clips;
        try {
            const r = await fetch('/audio/nefes-al.mp3', { method: 'HEAD' });
            const type = r.headers.get('content-type') || '';
            if (r.ok && type.startsWith('audio')) {
                clips = Object.fromEntries(Object.values(CLIP).map((n) => [n, new Audio(`/audio/${n}.mp3`)]));
                return clips;
            }
        } catch { /* yok */ }
        clips = false; return clips;
    }
    const speak = (label) => {
        if (!voice.checked) return;
        if (clips) { const a = clips[CLIP[label]]; if (a) { a.currentTime = 0; a.play().catch(() => {}); } return; }
        if ('speechSynthesis' in window) {
            speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(label);
            u.lang = 'tr-TR'; u.rate = 0.85; u.pitch = 0.9; u.volume = 0.8;
            speechSynthesis.speak(u);
        }
    };

    const setScale = (s, dur) => { orb.style.transitionDuration = `${dur}s`; orb.style.transform = `scale(${s})`; };

    function run() {
        const seq = MODES[mode];
        const total = seq.reduce((s, p) => s + p[1], 0);
        let idx = 0;
        let phaseStart = performance.now();
        let cycleStart = phaseStart;
        const enter = (i) => {
            const [label, dur, kind] = seq[i];
            phaseEl.textContent = label;
            if (kind === 'in') setScale(SCALE_IN, dur);
            if (kind === 'out') setScale(1, dur);
            speak(label);
            sfx('breath', { kind, dur });
        };
        enter(0);
        const loop = (now) => {
            if (!running) return;
            const [, dur] = seq[idx];
            const el = (now - phaseStart) / 1000;
            countEl.textContent = String(Math.max(1, Math.ceil(dur - el)));
            const cyc = (now - cycleStart) / 1000 / total;
            prog.style.strokeDasharray = `${Math.min(100, cyc * 100).toFixed(2)} 100`;
            if (el >= dur) {
                idx = (idx + 1) % seq.length;
                phaseStart = now;
                if (idx === 0) { cycles++; cyclesEl.textContent = `${cycles} döngü`; cycleStart = now; }
                enter(idx);
            }
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
    }

    function start() {
        running = true; root.classList.add('is-running');
        toggle.textContent = 'Durdur';
        phaseEl.textContent = 'Hazırlanın'; countEl.textContent = '';
        setScale(1, 0.6);
        timer = setTimeout(run, 900);
    }
    function stop() {
        running = false; root.classList.remove('is-running');
        cancelAnimationFrame(raf); clearTimeout(timer);
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        toggle.textContent = 'Başla';
        phaseEl.textContent = cycles ? 'Güzel. Nasıl hissediyorsunuz?' : 'Hazır olduğunuzda';
        countEl.textContent = '';
        prog.style.strokeDasharray = '0 100';
        setScale(1, 1.2);
    }

    toggle.addEventListener('click', () => (running ? stop() : start()));
    voice.addEventListener('change', () => { if (voice.checked) loadClips(); });
    modeBtns.forEach((b) => b.addEventListener('click', () => {
        modeBtns.forEach((o) => { o.classList.toggle('is-active', o === b); o.setAttribute('aria-checked', String(o === b)); });
        mode = b.dataset.mode;
        if (running) { stop(); start(); }
    }));
    // görünümden çıkınca durdur
    new IntersectionObserver((en) => { if (running && en.every((e) => !e.isIntersecting)) stop(); }).observe(root);
}
