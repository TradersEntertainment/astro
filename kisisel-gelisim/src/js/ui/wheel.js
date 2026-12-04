// Yaşam Çarkı 2.0: 8 alan × 1–10. Akıllı program önerisi, tarihli önce/sonra karşılaştırma,
// tarayıcıda PNG kart dışa aktarma ve mobilde canlı özet çubuğu. Veriler yalnızca localStorage'da.
import { gsap } from '../gsap.js';
import { SITE, WHEEL_KEY, WHEEL_SNAPSHOT_KEY } from '../config.js';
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
function ghostArc(i, r) {
    const a0 = (i / N) * Math.PI * 2 - Math.PI / 2 + GAP, a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2 - GAP;
    const p = (rad, a) => `${(rad * Math.cos(a)).toFixed(2)} ${(rad * Math.sin(a)).toFixed(2)}`;
    return `M${p(r, a0)} A${r} ${r} 0 0 1 ${p(r, a1)}`;
}
const radius = (v) => R0 + ((R1 - R0) * v) / 10;

function readJson(key) {
    try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (s && typeof s === 'object') return s; } catch { /* yok */ }
    return null;
}

function formatDateTR(iso) {
    try {
        return new Intl.DateTimeFormat('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(iso));
    } catch { return ''; }
}

function wrapLines(ctx, text, maxW) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
        else line = test;
    }
    if (line) lines.push(line);
    return lines;
}

function recommendProgram(values, avg, sd, lows) {
    const min = Math.min(...values), max = Math.max(...values);
    const focus = lows[0];
    if (sd < 0.95 && avg >= 7.2) {
        return {
            id: 'prog-kesif',
            name: 'Keşif Görüşmesi',
            html: 'Çarkınız dengeli ve güçlü. Bu seviyeyi korurken bir sonraki yönü netleştirmek için ücretsiz <strong>Keşif Görüşmesi</strong> iyi bir başlangıç olur.',
            plain: 'Çarkınız dengeli ve güçlü. Bir sonraki yönü netleştirmek için ücretsiz Keşif Görüşmesi iyi bir başlangıç olur.',
        };
    }
    if (lows.length === 1 && (max - min >= 3 || (avg >= 6 && min <= 5))) {
        return {
            id: 'prog-odak',
            name: 'Odak Seansı',
            html: `Çarkınızda özellikle <strong>${focus.name}</strong> alanı belirgin biçimde aşağıda duruyor. Tek bir başlıkta derinleşip somut plan çıkarmak için <strong>Odak Seansı</strong> size uygun olabilir.`,
            plain: `Çarkınızda özellikle ${focus.name} alanı aşağıda duruyor. Tek bir başlıkta derinleşmek için Odak Seansı uygun olabilir.`,
        };
    }
    return {
        id: 'prog-donusum',
        name: 'Dönüşüm Programı',
        html: 'Birden fazla alanda aynı anda denge ve sürdürülebilir alışkanlık kurma ihtiyacı görünüyor. <strong>8 Haftalık Dönüşüm Programı</strong> bu tablo için en yapılandırılmış rota olabilir.',
        plain: 'Birden fazla alanda denge ve alışkanlık kurma ihtiyacı görünüyor. 8 Haftalık Dönüşüm Programı bu tablo için en yapılandırılmış rotadır.',
    };
}

export function initWheel() {
    const svg = document.getElementById('wheel-svg');
    const host = document.getElementById('wheel-sliders');
    if (!svg || !host) return;
    const stored = readJson(WHEEL_KEY);
    const values = AREAS.map((a) => Math.min(10, Math.max(1, Number(stored?.[a.id]) || 5)));
    const shown = values.map(() => 0);
    let snapshot = readJson(WHEEL_SNAPSHOT_KEY);

    // ızgara
    for (let k = 2; k <= 10; k += 2) svg.appendChild(el('circle', { class: 'w-grid', r: radius(k), 'stroke-dasharray': k === 10 ? '' : '2 5' }));
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2;
        svg.appendChild(el('line', { class: 'w-spoke', x1: R0 * Math.cos(a), y1: R0 * Math.sin(a), x2: R1 * Math.cos(a), y2: R1 * Math.sin(a) }));
    }
    const wedges = AREAS.map((a, i) => { const p = el('path', { class: 'w-wedge', fill: a.c, d: wedge(i, R0) }); svg.appendChild(p); return p; });
    const ghostGroup = el('g', { class: 'w-ghosts', 'aria-hidden': 'true' });
    const ghostArcs = AREAS.map(() => { const p = el('path', { class: 'w-ghost', d: '' }); ghostGroup.appendChild(p); return p; });
    svg.appendChild(ghostGroup);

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
    const stAvg = document.getElementById('wheel-sticky-avg'), stBal = document.getElementById('wheel-sticky-bal'), stFoc = document.getElementById('wheel-sticky-focus');
    const recText = document.getElementById('wheel-rec-text'), recJump = document.getElementById('wheel-rec-jump');
    const snapBtn = document.getElementById('wheel-snapshot'), snapMeta = document.getElementById('wheel-snap-meta');
    const snapDateEl = document.getElementById('wheel-snap-date'), snapClearBtn = document.getElementById('wheel-snap-clear');
    const dlBtn = document.getElementById('wheel-download');
    const share = document.getElementById('wheel-share');

    let latestSummary = { avg: 5, balance: 100, focusLabel: 'Birkaç alan', insight: '', rec: null };

    function renderSnapshot() {
        const has = snapshot && snapshot.values;
        if (snapMeta) snapMeta.hidden = !has;
        if (has) {
            const d = formatDateTR(snapshot.date);
            if (snapDateEl) snapDateEl.textContent = `Kayıtlı: ${d}`;
            AREAS.forEach((a, i) => {
                const v = Math.min(10, Math.max(1, Number(snapshot.values[a.id]) || 5));
                ghostArcs[i].setAttribute('d', ghostArc(i, radius(v)));
            });
        } else {
            ghostArcs.forEach((g) => g.setAttribute('d', ''));
        }
    }

    function summarize() {
        const avg = values.reduce((s, v) => s + v, 0) / N;
        const sd = Math.sqrt(values.reduce((s, v) => s + (v - avg) ** 2, 0) / N);
        const balance = Math.max(0, Math.round(100 - sd * 22));
        const min = Math.min(...values);
        const lows = AREAS.filter((_, i) => values[i] === min);
        const focus = lows[0];
        const avgStr = avg.toFixed(1).replace('.', ',');
        const focusLabel = lows.length > 2 ? 'Birkaç alan' : lows.map((a) => a.name).join(' · ');

        // Ortalama + varsa eski kayıtla fark
        let deltaHtml = '';
        if (snapshot && typeof snapshot.avg === 'number') {
            const diff = avg - snapshot.avg;
            if (Math.abs(diff) >= 0.05) {
                const sign = diff > 0 ? '+' : '−';
                deltaHtml = `<small class="wheel__delta${diff < 0 ? ' is-down' : ''}">${sign}${Math.abs(diff).toFixed(1).replace('.', ',')}</small>`;
            }
        }
        avgEl.innerHTML = `${avgStr}${deltaHtml}`;
        balEl.textContent = `%${balance}`;
        focEl.textContent = focusLabel;
        score.textContent = avgStr;
        if (stAvg) stAvg.textContent = avgStr;
        if (stBal) stBal.textContent = `%${balance}`;
        if (stFoc) stFoc.textContent = focusLabel;

        let msg;
        if (sd < 0.9 && avg >= 7.5) msg = 'Dengeli ve güçlü bir çark. Şimdiki soru: bu dengeyi korurken hangi alanda bir adım daha atmak istersiniz?';
        else if (sd < 0.9) msg = 'Çarkınız dengeli ama genel seviye düşük. Tek bir alanı biraz yükseltmek, diğerlerini de beraberinde çekebilir.';
        else msg = `En düşük alanınız: ${focus.name}. ${focus.tip}`;
        insEl.textContent = msg;

        const rec = recommendProgram(values, avg, sd, lows);
        if (recText) recText.innerHTML = rec.html;
        if (recJump) {
            recJump.href = `#${rec.id}`;
            recJump.textContent = `${rec.name} detaylarına git →`;
        }

        latestSummary = { avg, avgStr, balance, focusLabel, insight: msg, rec };
        const lines = AREAS.map((a, i) => `${a.name}: ${values[i]}`).join(', ');
        share.href = waLink(`Merhaba, sitedeki yaşam çarkımı doldurdum. ${lines}. Ortalama ${avgStr}, denge %${balance}. ${rec.name} hakkında konuşmak istiyorum.`);
    }

    // Önerilen programa yumuşak geçiş + vurgulama
    recJump?.addEventListener('click', (e) => {
        const id = recJump.getAttribute('href')?.slice(1);
        const card = id ? document.getElementById(id) : null;
        if (!card) return;
        e.preventDefault();
        card.scrollIntoView({ behavior: isReduced() ? 'auto' : 'smooth', block: 'center' });
        const toggle = card.querySelector('.program__toggle');
        if (toggle && toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
        card.classList.add('is-highlighted');
        setTimeout(() => card.classList.remove('is-highlighted'), 3200);
    });

    // Tarihli anlık görüntü kaydet / sil
    snapBtn?.addEventListener('click', () => {
        const avg = values.reduce((s, v) => s + v, 0) / N;
        snapshot = { date: new Date().toISOString(), avg, values: Object.fromEntries(AREAS.map((a, i) => [a.id, values[i]])) };
        try { localStorage.setItem(WHEEL_SNAPSHOT_KEY, JSON.stringify(snapshot)); } catch { /* yok */ }
        renderSnapshot();
        summarize();
        const prev = snapBtn.textContent;
        snapBtn.textContent = 'Kaydedildi ✓';
        setTimeout(() => { snapBtn.textContent = prev; }, 1800);
    });

    snapClearBtn?.addEventListener('click', () => {
        snapshot = null;
        try { localStorage.removeItem(WHEEL_SNAPSHOT_KEY); } catch { /* yok */ }
        renderSnapshot();
        summarize();
    });

    // Tarayıcıda yüksek çözünürlüklü PNG kart indir
    dlBtn?.addEventListener('click', () => {
        const W = 1200, H = 1520;
        const c = document.createElement('canvas');
        c.width = W; c.height = H;
        const ctx = c.getContext('2d');
        if (!ctx) return;

        // Sıcak kâğıt zemin ve ince çerçeve
        ctx.fillStyle = '#f4f1ea';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(21, 24, 31, 0.12)';
        ctx.lineWidth = 2;
        ctx.strokeRect(44, 44, W - 88, H - 88);

        // Üst bilgi
        ctx.fillStyle = '#8a6a3a';
        ctx.font = '600 20px "Manrope Variable", Arial, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('YAŞAM ÇARKI ÖZETİ', 96, 118);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#868991';
        ctx.fillText(formatDateTR(new Date().toISOString()), W - 96, 118);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#15181f';
        ctx.font = '400 54px "Instrument Serif", Georgia, serif';
        ctx.fillText(SITE.brand, 96, 182);

        // Çark çizimi
        const cx = W / 2, cy = 590, scale = 1.68;
        const cr = (v) => (R0 + ((R1 - R0) * v) / 10) * scale;
        const r0 = R0 * scale, r1 = R1 * scale;

        for (let k = 2; k <= 10; k += 2) {
            ctx.beginPath();
            ctx.setLineDash(k === 10 ? [] : [4, 9]);
            ctx.arc(cx, cy, cr(k), 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(21, 24, 31, 0.13)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
        ctx.setLineDash([]);
        for (let i = 0; i < N; i++) {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a));
            ctx.lineTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a));
            ctx.strokeStyle = 'rgba(21, 24, 31, 0.08)';
            ctx.stroke();
        }

        // Dilimler
        AREAS.forEach((area, i) => {
            const a0 = (i / N) * Math.PI * 2 - Math.PI / 2 + GAP;
            const a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2 - GAP;
            const rr = cr(values[i]);
            ctx.beginPath();
            ctx.arc(cx, cy, rr, a0, a1);
            ctx.arc(cx, cy, r0, a1, a0, true);
            ctx.closePath();
            ctx.fillStyle = area.c;
            ctx.fill();
            ctx.strokeStyle = '#f4f1ea';
            ctx.lineWidth = 4;
            ctx.stroke();

            // Kayıtlı karşılaştırma çizgisi varsa çiz
            if (snapshot?.values) {
                const sv = Math.min(10, Math.max(1, Number(snapshot.values[area.id]) || 5));
                ctx.beginPath();
                ctx.setLineDash([7, 7]);
                ctx.arc(cx, cy, cr(sv), a0, a1);
                ctx.strokeStyle = '#8a6a3a';
                ctx.lineWidth = 3;
                ctx.stroke();
                ctx.setLineDash([]);
            }

            // Etiket + puan
            const am = ((i + 0.5) / N) * Math.PI * 2 - Math.PI / 2;
            const lx = cx + (r1 + 48) * Math.cos(am);
            const ly = cy + (r1 + 40) * Math.sin(am);
            ctx.fillStyle = '#15181f';
            ctx.font = '600 22px "Manrope Variable", Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${area.name} (${values[i]})`, lx, ly);
        });

        // Merkez daire ve ortalama
        ctx.beginPath();
        ctx.arc(cx, cy, r0 - 6, 0, Math.PI * 2);
        ctx.fillStyle = '#fbfaf7';
        ctx.fill();
        ctx.strokeStyle = 'rgba(21, 24, 31, 0.14)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#15181f';
        ctx.font = '400 58px "Instrument Serif", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(latestSummary.avgStr, cx, cy + 2);

        // İstatistik satırı
        const sy = 1020;
        ctx.strokeStyle = 'rgba(21, 24, 31, 0.14)';
        ctx.beginPath(); ctx.moveTo(96, sy - 42); ctx.lineTo(W - 96, sy - 42); ctx.stroke();
        const cols = [
            [latestSummary.avgStr, 'ORTALAMA'],
            [`%${latestSummary.balance}`, 'DENGE'],
            [latestSummary.focusLabel, 'ODAK ALANI'],
        ];
        cols.forEach(([val, lbl], idx) => {
            const x = 96 + ((W - 192) / 3) * (idx + 0.5);
            ctx.fillStyle = idx === 2 ? '#8a6a3a' : '#15181f';
            ctx.font = idx === 2 ? 'italic 400 40px "Instrument Serif", Georgia, serif' : '400 46px "Instrument Serif", Georgia, serif';
            ctx.fillText(val, x, sy + 12);
            ctx.fillStyle = '#868991';
            ctx.font = '600 18px "Manrope Variable", Arial, sans-serif';
            ctx.fillText(lbl, x, sy + 56);
        });

        // Öneri ve not
        ctx.textAlign = 'center';
        ctx.fillStyle = '#15181f';
        ctx.font = '400 32px "Instrument Serif", Georgia, serif';
        let y = 1160;
        for (const line of wrapLines(ctx, latestSummary.insight, W - 220)) {
            ctx.fillText(line, cx, y);
            y += 44;
        }
        if (latestSummary.rec) {
            y += 18;
            ctx.fillStyle = '#4b4f58';
            ctx.font = '500 22px "Manrope Variable", Arial, sans-serif';
            for (const line of wrapLines(ctx, `Önerilen başlangıç: ${latestSummary.rec.plain}`, W - 240)) {
                ctx.fillText(line, cx, y);
                y += 32;
            }
        }

        // Alt gizlilik satırı
        ctx.fillStyle = '#868991';
        ctx.font = '500 17px "Manrope Variable", Arial, sans-serif';
        ctx.fillText('Bu özet yalnızca sizin cihazınızda oluşturuldu; hiçbir sunucuya gönderilmedi.', cx, H - 88);

        const a = document.createElement('a');
        a.download = `yasam-carki-${new Date().toISOString().slice(0, 10)}.png`;
        a.href = c.toDataURL('image/png');
        a.click();
    });

    document.getElementById('wheel-reset')?.addEventListener('click', () => {
        inputs.forEach((inp, i) => { values[i] = 5; inp.value = 5; inp.dispatchEvent(new Event('input')); });
    });

    renderSnapshot();
    summarize();
    const grow = () => AREAS.forEach((_, i) => animateTo(i, { duration: 1.8, delay: 0.06 * i }));
    if (isReduced()) { AREAS.forEach((_, i) => { shown[i] = values[i]; draw(i); }); return; }
    const io = new IntersectionObserver((en) => { if (en.some((e) => e.isIntersecting)) { io.disconnect(); grow(); } }, { threshold: 0.35 });
    io.observe(svg);
}
