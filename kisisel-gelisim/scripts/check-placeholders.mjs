// dist/*.html içinde kalan yer tutucuları sayar — yayın öncesi kontrol listesi (tek kaynak: src/data/site.json).
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '..', 'dist');
if (!existsSync(dist)) { console.log('[placeholders] dist yok'); process.exit(0); }

const tokens = [
    '( MARKA ADI )', '( KOÇ ADI )', '( SERTİFİKA )', '( FİYAT )', '( TARİH )',
    '( ŞEHİR )', '( E-POSTA )', '( ÖRNEK DANIŞAN )', '905000000000',
    'href="#"', '( HUKUKİ METİN', 'https://ALANADI.com',
];
const files = readdirSync(dist).filter((f) => f.endsWith('.html') || f === 'sitemap.xml' || f === 'robots.txt');
console.log('[placeholders] yayın öncesi doldurulacaklar (çoğu src/data/site.json üzerinden tek seferde değişir):');
for (const t of tokens) {
    let n = 0;
    for (const f of files) n += readFileSync(resolve(dist, f), 'utf8').split(t).length - 1;
    if (n) console.log(`   ${String(n).padStart(3)} × ${t}`);
}
