// public/media içinde eksik görselleri listeler (src/data/media.json'a göre). Eksikler sitede tasarlanmış yer tutucuyla görünür.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const list = JSON.parse(readFileSync(resolve(root, 'src/data/media.json'), 'utf8'));
let missing = 0, total = 0;
console.log('[media] görseller (ayrıntı: ASSETS.md):');
for (const [id, m] of Object.entries(list)) {
    const miss = m.files.filter((f) => !existsSync(resolve(root, 'public/media', f)));
    total += m.files.length; missing += miss.length;
    console.log(`   ${miss.length ? '✗' : '✓'} ${id.padEnd(13)} ${m.where}${miss.length ? `  — eksik: ${miss.join(', ')}` : ''}`);
}
console.log(`[media] ${total - missing}/${total} dosya hazır`);
