// [data-wa="mesaj"] bağlantılarına numara + hazır mesaj yazar; konu seçici, e-posta ve opsiyonel takvim bağlantısını yönetir.
import { WA_NUMBER, CALENDAR_URL, CONTACT_EMAIL } from '../config.js';

export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export function initWhatsApp() {
    document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); });

    // Takvim bağlantısı (Cal.com / Calendly) site.json'da doldurulmuşsa görünür olur
    if (CALENDAR_URL) {
        document.querySelectorAll('[data-calendar]').forEach((a) => {
            a.href = CALENDAR_URL;
            a.hidden = false;
        });
    }

    // Süreç bölümündeki konu seçici çipleri: seçilen konuya göre WhatsApp ve e-posta mesajını kişiselleştirir
    const chips = [...document.querySelectorAll('.topic-chip')];
    const schedWa = document.getElementById('schedule-wa');
    const schedMail = document.getElementById('schedule-email');
    const defaultWaText = schedWa?.dataset.wa || 'Merhaba, yakın başlangıç tarihleri hakkında bilgi almak istiyorum.';

    const syncContact = (topic) => {
        const msg = topic
            ? `Merhaba, ${topic} konusunda destek almak ve ücretsiz keşif görüşmesi planlamak istiyorum.`
            : defaultWaText;
        if (schedWa) schedWa.href = waLink(msg);
        if (schedMail && CONTACT_EMAIL.includes('@')) {
            const subj = topic ? `Keşif Görüşmesi — ${topic}` : 'Ücretsiz Keşif Görüşmesi';
            schedMail.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(msg)}`;
        }
    };

    if (chips.length) {
        let activeTopic = '';
        chips.forEach((chip) => chip.addEventListener('click', () => {
            const next = chip.getAttribute('aria-pressed') === 'true' ? '' : (chip.dataset.topic || '');
            activeTopic = next;
            chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip && Boolean(next))));
            syncContact(activeTopic);
        }));
    }
    syncContact('');
}
