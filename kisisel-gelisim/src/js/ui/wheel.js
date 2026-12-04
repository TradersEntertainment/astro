// Yaşam Çarkı: 8 alan × 1–10. Dilimler yumuşak geçişle büyür; ortalama, denge ve odak alanı hesaplanır.
// Veriler yalnızca localStorage'da. Görünüme girince (hareket açıksa) dilimler sıfırdan büyür.
import { gsap } from '../gsap.js';
import { WHEEL_KEY } from '../config.js';
import { isReduced } from '../prefs.js';
import { waLink } from './whatsapp.js';

const AREAS = [
    { id: 'saglik', name: 'Sağlık', c: '#6e7c69', tip: 'Uyku, hareket ve beslenmeden yalnızca birini seçin; bu hafta tek bir küçük değişiklik yeter.' },
    { id: 'kariyer', name: 'Kariyer', c: '#4f5868', tip: 'İşinizde sizi en çok besleyen ve en çok tüketen iki görevi yazın. Oran neyi söylüyor?' },
    { id: 'finans', name: 'Finans', c: '#9a8566', tip: 'Bir ay boyunca harcamaları yalnızca izleyin, yargılamadan. Farkındalık her planın önündedir.' },
    { id: 'iliski', name: 'İlişkiler', c: '#8c6f68', tip: 'Bu hafta değer verdiğiniz bir kişiye, ondan bir şey istemeden zaman ayırın.' },
    { id: 'aile', name: 'Aile', c: '#b09272', tip: 'Ailede tekrar eden bir ritüel, örneğin haftada bir ortak yemek, bağı sessizce güçlendirir.' },
    { id: 'gelisim', name: 'Gelişim', c: '#6d6a7c', tip: 'Günde on beş dakika öğrenmeye ayırın: tek konu, tek kaynak, sabit bir saat.' },
    { id: 'keyif', name: 'Keyif', c: '#c2ab84', tip: 'Sadece keyif için yaptığınız bir şeyi takvime randevu gibi yazın. Dinlenmek de bir beceridir.' },
    { id: 'anlam', name: 'Anlam', c: '#5f7376', tip: 'Son bir yılda gurur duyduğunuz üç anı yazın. Altlarında hangi değer ortak?' },
];
const N = AREAS.length;
const R0 = 46, R1 = 176, GAP = 0.018;
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

function wedge(i, r) {
    const a0 = (i / N) * Math.PI * 2 - Math.PI / 2 + GAP, a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2 - GAP;
    const p = (rad, a) => `${(rad * Math.cos(a)).toFixed(2)} ${(rad * Math.sin(a)).toFixed(2)}`;
    return `M${p(R0, a0)} L${p(r, a0)} A${r} ${r} 0 0 1 ${p(r, a1)} L${p(R0, a1)} A${R0} ${R0} 0 0 0 ${p(R0, a0)} Z`;
}
const radius = (v) => R0 + ((R1 - R0) * v) / 10;

function load() {
    try { const s = JSON.parse(localStorage.getItem(WHEEL_KEY) || 'null'); if (s && typeof s === 'object') return s; } catch { /* yok */ }
    return null;
}

export function initWheel() {
    const svg = document.getElementById('wheel-svg');
    const host = document.getElementById('wheel-sliders');
    if (!svg || !host) return;
    const stored = load();
    const values = AREAS.map((a) => Math.min(10, Math.max(1, Number(stored?.[a.id]) || 5)));
    const shown = values.map(() => 0);   // çizilen (animasyonlu) değerler

    // ızgara
    for (let k = 2; k <= 10; k += 2) svg.appendChild(el('circle', { class: 'w-grid', r: radius(k), 'stroke-dasharray': k === 10 ? '' : '2 5' }));
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2;
        svg.appendChild(el('line', { class: 'w-spoke', x1: R0 * Math.cos(a), y1: R0 * Math.sin(a), x2: R1 * Math.cos(a), y2: R1 * Math.sin(a) }));
    }
    const wedges = AREAS.map((a, i) => { const p = el('path', { class: 'w-wedge', fill: a.c, d: wedge(i, R0) }); svg.appendChild(p); return p; });
    AREAS.forEach((a, i) => {
        const am = ((i + 0.5) / N) * Math.PI * 2 - Math.PI / 2;
        const t = el('text', { class: 'w-label', x: ((R1 + 26) * Math.cos(am)).toFixed(1), y: ((R1 + 22) * Math.sin(am)).toFixed(1) });
        t.textContent = a.name; svg.appendChild(t);
    });
    svg.appendChild(el('circle', { class: 'w-center', r: R0 - 4 }));
    const score = el('text', { class: 'w-score', x: 0, y: 0 }); score.textContent = '—'; svg.appendChild(score);

    // kaydırıcılar
    const inputs = AREAS.map((a, i) => {
        const row = document.createElement('div');
        row.className = 'wslider';
        row.style.setProperty('--c', a.c);
        row.innerHTML = `<span class="wslider__dot"></span><label for="w-${a.id}">${a.name}</label><output for="w-${a.id}">${values[i]}</output><input type="range" id="w-${a.id}" min="1" max="10" step="1" value="${values[i]}">`;
        host.appendChild(row);
        const input = row.querySelector('input'), out = row.querySelector('output');
        const paint = () => input.style.setProperty('--fill', `${((input.value - 1) / 9) * 100}%`);
        paint();
        input.addEventListener('input', () => {
            values[i] = Number(input.value); out.textContent = input.value; paint();
            animateTo(i); summarize(); save();
        });
        const highlight = (active) => wedges.forEach((w, j) => w.classList.toggle('is-dim', active && j !== i));
        input.addEventListener('focus', () => highlight(true));
        input.addEventListener('blur', () => highlight(false));
        row.addEventListener('pointerenter', () => highlight(true));
        row.addEventListener('pointerleave', () => { if (document.activeElement !== input) highlight(false); });
        wedges[i].addEventListener('pointerenter', () => highlight(true));
        wedges[i].addEventListener('pointerleave', () => { if (document.activeElement !== input) highlight(false); });
        wedges[i].addEventListener('click', () => input.focus());
        return input;
    });

    const draw = (i) => wedges[i].setAttribute('d', wedge(i, radius(shown[i])));
    const tweens = [];
    function animateTo(i, opts = {}) {
        if (isReduced()) { shown[i] = values[i]; draw(i); return; }
        tweens[i]?.kill();
        const o = { v: shown[i] };
        tweens[i] = gsap.to(o, { v: values[i], duration: opts.duration ?? 0.9, delay: opts.delay ?? 0, ease: 'expo.out', onUpdate: () => { shown[i] = o.v; draw(i); } });
    }
    const save = () => { try { localStorage.setItem(WHEEL_KEY, JSON.stringify(Object.fromEntries(AREAS.map((a, i) => [a.id, values[i]])))); } catch { /* yok */ } };

    const avgEl = document.getElementById('wheel-avg'), balEl = document.getElementById('wheel-balance');
    const focEl = document.getElementById('wheel-focus'), insEl = document.getElementById('wheel-insight');
    const share = document.getElementById('wheel-share');
    function summarize() {
        const avg = values.reduce((s, v) => s + v, 0) / N;
        const sd = Math.sqrt(values.reduce((s, v) => s + (v - avg) ** 2, 0) / N);
        const balance = Math.max(0, Math.round(100 - sd * 22));
        const min = Math.min(...values);
        const lows = AREAS.filter((_, i) => values[i] === min);
        const focus = lows[0];
        avgEl.textContent = avg.toFixed(1).replace('.', ',');
        balEl.textContent = `%${balance}`;
        focEl.textContent = lows.length > 2 ? 'Birkaç alan' : lows.map((a) => a.name).join(' · ');
        score.textContent = avg.toFixed(1).replace('.', ',');
        let msg;
        if (sd < 0.9 && avg >= 7.5) msg = 'Dengeli ve güçlü bir çark. Şimdiki soru: bu dengeyi korurken hangi alanda bir adım daha atmak istersiniz?';
        else if (sd < 0.9) msg = 'Çarkınız dengeli ama genel seviye düşük. Tek bir alanı biraz yükseltmek, diğerlerini de beraberinde çekebilir.';
        else msg = `En düşük alanınız: ${focus.name}. ${focus.tip}`;
        insEl.textContent = msg;
        const lines = AREAS.map((a, i) => `${a.name}: ${values[i]}`).join(', ');
        share.href = waLink(`Merhaba, sitedeki yaşam çarkımı doldurdum. ${lines}. Ortalama ${avg.toFixed(1)}. Keşif görüşmesi için yazıyorum.`);
    }

    document.getElementById('wheel-reset')?.addEventListener('click', () => {
        inputs.forEach((inp, i) => { values[i] = 5; inp.value = 5; inp.dispatchEvent(new Event('input')); });
    });

    summarize();
    // ilk çizim: görünüme girince sıfırdan büyüsün
    const grow = () => AREAS.forEach((_, i) => animateTo(i, { duration: 1.8, delay: 0.06 * i }));
    if (isReduced()) { AREAS.forEach((_, i) => { shown[i] = values[i]; draw(i); }); return; }
    const io = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { io.disconnect(); grow(); } }, { threshold: 0.35 });
    io.observe(svg);
}
