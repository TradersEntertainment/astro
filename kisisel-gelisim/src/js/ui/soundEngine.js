// Web Audio sentez motoru — dosya yok. Dağ sesleri: rüzgâr, çan (kamp), adım, nefes, tık, tibet kâsesi (zirve).
export function createEngine() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return { play() {}, resume: async () => {}, suspend() {} };
    const ctx = new AC();
    const master = ctx.createGain(); master.gain.value = 0.14;
    // hafif yankı: geciktirme geri beslemesi
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.23;
    const fb = ctx.createGain(); fb.gain.value = 0.28;
    const wet = ctx.createGain(); wet.gain.value = 0.35;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ctx.destination);
    master.connect(ctx.destination); master.connect(delay);

    let noiseBuf = null;
    const noise = () => {
        if (!noiseBuf) {
            noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
            const d = noiseBuf.getChannelData(0);
            let b = 0;
            for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = (b + 0.02 * w) / 1.02; d[i] = b * 3.5 + w * 0.15; } // kahverengimsi gürültü
        }
        const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s;
    };
    const gainEnv = (t, a, peak, hold, rel) => {
        const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.setValueAtTime(peak, t + a + hold);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
        g.connect(master); return g;
    };
    const partial = (t, f, dur, peak, type = 'sine') => {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
        const g = gainEnv(t, 0.006, peak, 0, dur); o.connect(g); o.start(t); o.stop(t + dur + 0.1);
    };
    const air = (t, { a = 0.3, hold = 0, rel = 0.8, f0 = 400, f1 = 900, q = 0.8, peak = 0.4, type = 'bandpass' } = {}) => {
        const n = noise(); const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
        const dur = a + hold + rel;
        f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
        n.connect(f); f.connect(gainEnv(t, a, peak, hold, rel)); n.start(t); n.stop(t + dur + 0.1);
    };
    const bell = (t, base, peak = 0.5, dur = 2.4) => {
        // çan/kâse: uyumsuz kısmi frekanslar
        [[1, 1], [2.76, 0.45], [5.4, 0.22], [8.93, 0.1]].forEach(([m, a]) => partial(t, base * m, dur / Math.sqrt(m), peak * a));
    };
    const sounds = {
        wind(t) { air(t, { a: 1.6, hold: 1.2, rel: 2.4, f0: 300, f1: 700, q: 0.6, peak: 0.55 }); air(t + 0.8, { a: 1.2, hold: 0.6, rel: 2, f0: 900, f1: 500, q: 2.5, peak: 0.12 }); },
        chime(t, d) { const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5]; const f = notes[((d?.camp ?? 1) - 1) % notes.length]; bell(t, d?.soft ? 1046.5 : f, d?.soft ? 0.18 : 0.35, 2); },
        step(t, d) { air(t, { a: 0.005, rel: 0.12, f0: 900, f1: 300, q: 1.2, peak: d?.soft ? 0.3 : 0.6, type: 'lowpass' }); },
        whoosh(t) { air(t, { a: 0.25, rel: 0.4, f0: 400, f1: 1800, q: 1.4, peak: 0.35 }); },
        tick(t, d) { partial(t, 900 + (d?.v ?? 5) * 90, 0.06, 0.18, 'triangle'); },
        stamp(t) { partial(t, 120, 0.2, 0.7); air(t, { a: 0.003, rel: 0.06, f0: 1200, f1: 400, peak: 0.4, type: 'lowpass' }); },
        breath(t, d) {
            if (d?.kind === 'in') air(t, { a: d.dur * 0.8, hold: 0, rel: d.dur * 0.25, f0: 250, f1: 900, q: 0.7, peak: 0.35 });
            else if (d?.kind === 'out') air(t, { a: 0.3, hold: d.dur * 0.3, rel: d.dur * 0.6, f0: 800, f1: 220, q: 0.7, peak: 0.3 });
        },
        bowl(t) { bell(t, 196, 0.6, 6); bell(t + 0.02, 197.5, 0.3, 6); },
    };
    const last = {};
    const minGap = { tick: 0.04, chime: 0.4, step: 0.05, wind: 3, bowl: 2, whoosh: 0.3, stamp: 0.1, breath: 0.5 };
    return {
        play(name, detail) {
            const fn = sounds[name]; if (!fn || ctx.state !== 'running') return;
            const t = ctx.currentTime;
            if (last[name] != null && t - last[name] < (minGap[name] || 0.05)) return;
            last[name] = t;
            try { fn(t + 0.01, detail); } catch { /* yok */ }
        },
        resume: () => ctx.resume(),
        suspend: () => ctx.suspend(),
        get state() { return ctx.state; },
    };
}
