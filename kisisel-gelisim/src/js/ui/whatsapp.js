// [data-wa="mesaj"] bağlantılarına numara + hazır mesaj yazar (numara tek yerden: config.js)
import { WA_NUMBER } from '../config.js';

export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export function initWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); });
}
