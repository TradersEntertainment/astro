// Nefes istasyonu 2.0: ritim ve süre hedefi seç → küre fazlara göre büyür/küçülür,
// süre dolunca son nefes verişle sakin kapanır.
// "Sesli rehber": public/audio/nefes-al.mp3, tut.mp3, nefes-ver.mp3 varsa onları çalar,
// yoksa en uygun Türkçe tarayıcı sesini seçer.

const MODES = {
    kutu: [['Nefes al', 4, 'in'], ['Tut', 4, 'hold'], ['Nefes ver', 4, 'out'], ['Tut', 4, 'hold']],
    rahat: [['Nefes al', 4, 'in'], ['Tut', 7, 'hold'], ['Nefes ver', 8, 'out']],
    uyum: [['Nefes al', 5.5, 'in'], ['Nefes ver', 5.5, 'out']],
};
const CLIP = { 'Nefes al': 'nefes-al', 'Tut': 'tut', 'Nefes ver': 'nefes-ver' };
const SCALE_IN = 2.25;

function fmtTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function initBreath() {
    const root = document.querySelector('.breath');
    if (!root) return;
    const orb = root.querySelector('.breath__orb');
    const prog = root.querySelector('.r-prog');
    const phaseEl = root.querySelector('.breath__phase');
    const countEl = root.querySelector('.breath__count');
    const toggle = document.getElementById('breath-toggle');
    const cyclesEl = document.getElementById('breath-cycles');
    const timerEl = document.getElementById('breath-timer');
    const voice = document.getElementById('breath-voice');
    const modeBtns = [...root.querySelectorAll('.breath__mode')];
    const durBtns = [...root.querySelectorAll('.breath__dur')];

    let mode = 'kutu';
    let targetSec = 120; // 0 = süresiz
    let running = false;
    let raf = 0, timer = 0;
    let cycles = 0;
    let clips = null;
    let trVoice = null;

    function pickTurkishVoice() {
        if (!('speechSynthesis' in window)) return;
        const voices = speechSynthesis.getVoices();
        trVoice = voices.find((v) => v.lang?.toLowerCase().startsWith('tr') && /google|yelda|emel|natural/i.test(v.name))
            || voices.find((v) => v.lang?.toLowerCase().startsWith('tr'))
            || null;
    }
    if ('speechSynthesis' in window) {
        pickTurkishVoice();
        speechSynthesis.addEventListener?.('voiceschanged', pickTurkishVoice);
    }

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
            u.lang = 'tr-TR';
            if (trVoice) u.voice = trVoice;
            u.rate = 0.84; u.pitch = 0.92; u.volume = 0.8;
            speechSynthesis.speak(u);
        }
    };

    const setScale = (s, dur) => { orb.style.transitionDuration = `${dur}s`; orb.style.transform = `scale(${s})`; };
    const syncTimerIdle = () => { if (timerEl) timerEl.textContent = targetSec ? fmtTime(targetSec) : ''; };
    syncTimerIdle();

    function finishSession() {
        running = false; root.classList.remove('is-running');
        cancelAnimationFrame(raf); clearTimeout(timer);
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        toggle.textContent = 'Tekrar başla';
        const minLabel = targetSec >= 240 ? 'Dört dakika' : 'İki dakika';
        phaseEl.textContent = `${minLabel} tamamlandı.`;
        countEl.textContent = 'Omuzlarınızı bırakın.';
        prog.style.strokeDasharray = '100 100';
        setScale(1, 1.4);
        if (timerEl) timerEl.textContent = '00:00';
    }

    function run() {
        const seq = MODES[mode];
        const total = seq.reduce((s, p) => s + p[1], 0);
        let idx = 0;
        let phaseStart = performance.now();
        let cycleStart = phaseStart;
        const sessionStart = phaseStart;
        const enter = (i) => {
            const [label, dur, kind] = seq[i];
            phaseEl.textContent = label;
            if (kind === 'in') setScale(SCALE_IN, dur);
            if (kind === 'out') setScale(1, dur);
            speak(label);
        };
        enter(0);
        const loop = (now) => {
            if (!running) return;
            const [, dur] = seq[idx];
            const el = (now - phaseStart) / 1000;
            const elapsedTotal = (now - sessionStart) / 1000;
            countEl.textContent = String(Math.max(1, Math.ceil(dur - el)));
            if (timerEl) timerEl.textContent = targetSec ? fmtTime(targetSec - elapsedTotal) : '';
            const cyc = (now - cycleStart) / 1000 / total;
            prog.style.strokeDasharray = `${Math.min(100, cyc * 100).toFixed(2)} 100`;
            if (el >= dur) {
                idx = (idx + 1) % seq.length;
                phaseStart = now;
                if (idx === 0) {
                    cycles++;
                    cyclesEl.textContent = `${cycles} döngü`;
                    cycleStart = now;
                    // Süre dolduysa döngü tamamlanınca sakin kapat
                    if (targetSec && elapsedTotal >= targetSec) {
                        finishSession();
                        return;
                    }
                }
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
        prog.style.strokeDasharray = '0 100';
        syncTimerIdle();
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
        syncTimerIdle();
        setScale(1, 1.2);
    }

    toggle.addEventListener('click', () => (running ? stop() : start()));
    voice.addEventListener('change', () => { if (voice.checked) loadClips(); });
    modeBtns.forEach((b) => b.addEventListener('click', () => {
        modeBtns.forEach((o) => { o.classList.toggle('is-active', o === b); o.setAttribute('aria-checked', String(o === b)); });
        mode = b.dataset.mode;
        if (running) { stop(); start(); }
    }));
    durBtns.forEach((b) => b.addEventListener('click', () => {
        durBtns.forEach((o) => { o.classList.toggle('is-active', o === b); o.setAttribute('aria-checked', String(o === b)); });
        targetSec = Number(b.dataset.duration) || 0;
        syncTimerIdle();
        if (running) { stop(); start(); }
    }));
    new IntersectionObserver((en) => { if (running && en.every((e) => !e.isIntersecting)) stop(); }).observe(root);
}
