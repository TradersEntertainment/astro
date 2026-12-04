# ( MARKA ADI ) — Kişisel Gelişim ve Yaşam Koçluğu

Fotoğraflı, sade ve sakin bir kişisel gelişim / yaşam koçluğu sitesi (Vite çok sayfalı kurulum).
Bu klasör kendi başına çalışır; depo kökündeki diğer dosyalarla bağımsızdır.

## Hızlı Yapılandırma (`src/data/site.json`)

Yayın öncesi tüm marka, koç, iletişim, fiyat, takvim ve alan adı bilgilerini **tek bir dosyadan** güncelleyebilirsiniz:

- [src/data/site.json](src/data/site.json) — `brand`, `coach`, `certificate`, `city`, `domain`, `whatsapp`, `email`, `instagram`, `calendarUrl` (Cal.com / Calendly), `prices`, `schedule` ve `heroVideo` ayarları derleme anında `index.html`, `notlar.html`, `kvkk.html`, `sitemap.xml`, `robots.txt` ve JS modüllerine otomatik yansır.

## Geliştirme

```bash
cd kisisel-gelisim
npm install
npm run dev            # geliştirme (fontlar public/fonts/ içine kopyalanır)
npm run build          # dist/ — sonunda kalan yer tutucular ve eksik görseller listelenir
npm run preview        # dist/ önizleme
npm start              # Railway / sunucu: dist/'i $PORT üzerinden sunar
npm run check:media    # public/media içinde eksik görseller
```

Sayfalar:
- `index.html` — ana sayfa
- `notlar.html` — 3 kısa editoryal yazı (koçluk/terapi sınırı, yaşam çarkı okuma, 66 gün alışkanlık araştırması)
- `kvkk.html` — KVKK aydınlatma metni yer tutucusu (`noindex`)

### Debug (`?debug=1`)

```js
__zirve.seek(1.2)      // açılış zaman çizelgesinde saniyeye git
__zirve.finish()       // açılışı bitir
__zirve.jump('#cark')  // bölüme anında kaydır
```

## Yayına alma

**Railway:** yeni servis → bu depo → *Settings → Root Directory* `kisisel-gelisim`, Build `npm run build`, Start `npm start`.

**Vercel / Netlify:** Root Directory `kisisel-gelisim`, Build `npm run build`, Output `dist`.

## Öne çıkan özellikler

- **Yaşam Çarkı 2.0:** 8 alan × 1–10 etkileşimli çark, puan dağılımına göre otomatik program önerisi, tarihli *"Bugünü kaydet"* (kesikli altın karşılaştırma çizgisi + puan farkı), tarayıcıda yüksek çözünürlüklü **PNG kart indirme**, mobilde yapışık canlı özet çubuğu ve temiz `@media print` çıktısı. Tüm veriler yalnızca cihazda (`localStorage`).
- **Nefes İstasyonu 2.0:** 3 ritim (Kutu, 4-7-8, Uyum), süre hedefi (`2 dk`, `4 dk`, `Süresiz`), döngü bitiminde sakin kapanış ve Türkçe sesli rehber (`public/audio/nefes-al.mp3`, `tut.mp3`, `nefes-ver.mp3` eklendiğinde otomatik devreye girer).
- **Süreç ve Konu Seçici:** Ziyaretçinin başlangıç konusunu seçerek kişiselleştirilmiş WhatsApp veya e-posta mesajı oluşturması; `site.json`'da `calendarUrl` girildiğinde *"Takvimden saat seçin"* butonunun otomatik görünmesi.
- **Editoryal Notlar (`notlar.html`):** Organik arama ve derinlik için 3 zamansız yazı, 1.5 px altın okuma ilerleme çizgisi, tam `FAQPage` + `OfferCatalog` yapısal veri ve `sitemap.xml`.
- **Opsiyonel Hero Sis Videosu:** `public/media/hero-sis-720.webm` eklenip `site.json`'da `"heroVideo": true` yapıldığında yalnızca masaüstünde, hareket tercihi açıkken ve hızlı bağlantıda devreye girer.

## Görseller ve yayın öncesi kontrol

- `public/media/` içinde 15 AI doğa fotoğrafı hazırdır (`ASSETS.md`).
- **Gerçek portre:** `public/media/koc-portre-1200.webp` (4:5) müşteri tarafından sağlandığında Hakkında bölümündeki çerçeve otomatik fotoğrafa dönüşür.
- **Danışan notları:** `index.html` içindeki 3 örnek alıntı yayın öncesi gerçek izne dayalı danışan notlarıyla güncellenmelidir.
- `npm run build` sonunda kalan tüm yer tutucular otomatik sayılır.
