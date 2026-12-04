// Fontsource woff2 dosyalarını sabit adlarla public/fonts/ altına kopyalar (preload için kararlı yol).
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'public/fonts');
mkdirSync(out, { recursive: true });

const files = [
    ['@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2', 'serif-400.woff2'],
    ['@fontsource/instrument-serif/files/instrument-serif-latin-ext-400-normal.woff2', 'serif-400-ext.woff2'],
    ['@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2', 'serif-400i.woff2'],
    ['@fontsource/instrument-serif/files/instrument-serif-latin-ext-400-italic.woff2', 'serif-400i-ext.woff2'],
    ['@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', 'manrope-var.woff2'],
    ['@fontsource-variable/manrope/files/manrope-latin-ext-wght-normal.woff2', 'manrope-var-ext.woff2'],
];

let copied = 0;
for (const [src, dst] of files) {
    const from = resolve(root, 'node_modules', src);
    if (!existsSync(from)) { console.warn(`[fonts] eksik: ${src}`); continue; }
    copyFileSync(from, resolve(out, dst));
    copied++;
}
console.log(`[fonts] ${copied}/${files.length} dosya kopyalandı → public/fonts`);
