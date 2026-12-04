# ( MARKA ADI ) — Kişisel Gelişim ve Yaşam Koçluğu

Drama akademisi sitesinin (`drama-site-v3`) mimarisiyle kurulmuş, ondan ve astroloji sitesinden
bağımsız tek sayfalık bir Vite projesi. Bu klasör kendi başına çalışır; depo kökündeki dosyalarla ortak bir şeyi yoktur.

Yön: **fotoğraflı ve sade.** Görsel ağırlığı editoryal doğa fotoğrafları taşır (AI ile üretilir, bkz.
[ASSETS.md](ASSETS.md)); hareketler yavaş ve azdır — yumuşak belirmeler, hafif paralaks, satır satır başlıklar.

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

Sayfalar: `index.html` (ana sayfa), `kvkk.html` (KVKK yer tutucusu, `noindex`).

### Debug (`?debug=1`)

```js
__zirve.seek(1.2)      // açılış zaman çizelgesinde saniyeye git
__zirve.finish()       // açılışı bitir
__zirve.jump('#cark')  // bölüme anında kaydır
```

## Yayına alma

**Railway** (dramatest3 gibi): yeni servis → bu depo → *Settings → Root Directory* `kisisel-gelisim`,
Build `npm run build`, Start `npm start`.

**Vercel / Netlify:** Root Directory `kisisel-gelisim`, Build `npm run build`, Output `dist`.

## Bölümler

| Bölüm | İçerik ve hareket |
|---|---|
| Hero | tam ekran şafak fotoğrafı; görsel yavaşça netleşip yerine oturur, başlık satır satır yükselir (~2 sn, tekrar ziyarette 2× hızlı, ilk dokunuşta biter); kaydırınca hafif paralaks |
| Masthead | zemine göre açık/koyu, aşağı kaydırınca gizlenir |
| Güven şeridi | sertifika, çevrim içi/yüz yüze, ücretsiz ilk görüşme |
| I · Programlar | 3 fotoğraflı kart (ana program koyu), detay paneli |
| II · Yöntem | dikey fotoğraf (paralaks), kelime kelime okuma ışığı, düşünce kökleri, 4 ilke |
| III · Yaşam Çarkı | 8 alanlı etkileşimli çark, ortalama/denge/odak alanı, öneri metni, sonucu WhatsApp'la gönderme; veriler yalnızca cihazda |
| Nefes arası | göl fotoğrafı üzerinde 3 ritim (kutu, 4-7-8, uyum), yavaş genişleyen ışık halkası, sesli rehber |
| IV · Hakkında | koç portresi (perde gibi açılır), alıntı, özgeçmiş, yeterlilikler |
| V · Süreç | 4 adım + yakın başlangıçlar tablosu |
| SSS | akordeon |
| Son çağrı | zirve fotoğrafı, Lao Tzu alıntısı, keşif görüşmesi çağrısı |

Görseller yokken her `figure.media` içindeki manzara yer tutucusu görünür (`src/js/ui/media.js`).

### Erişilebilirlik

- İşletim sistemindeki "hareketi azalt" ayarı ve kalıcı anahtar (`zirve:motion`) desteklenir; bu modda tüm içerik statik ve eksiksiz görünür. JS 5 sn içinde gelmezse aynı moda düşülür.
- Klavye: atla bağlantısı, `aria-expanded` akordeonlar, `aria-pressed` hareket düğmesi, `aria-live` nefes ve çark çıktıları.
- Animasyonla bölünen metinler ekran okuyucular için özgün metni korur.

## Ses (opsiyonel)

**Sesli nefes rehberi:** `public/audio/nefes-al.mp3`, `tut.mp3`, `nefes-ver.mp3` dosyaları eklenirse
(ör. ElevenLabs ile Türkçe, sakin bir sesle) "Sesli rehber" onları çalar. Dosyalar yoksa tarayıcının
Türkçe konuşma sentezine düşülür.

## Yayın öncesi doldurulacak yer tutucular

`npm run build` sonunda sayım yazdırılır: `( MARKA ADI )`, `( KOÇ ADI )`, `( SERTİFİKA )`, `( FİYAT )`,
`( TARİH )`, `( ŞEHİR )`, `( ÖZGEÇMİŞ … )`, WhatsApp `905000000000` (tek yerden: `src/js/config.js` + HTML'deki
`wa.me` bağlantıları), Instagram `#`, `kvkk.html` hukuki metinleri, `https://ALANADI.com/` ve `og-zirve.png` paylaşım görseli.

## Dosya yapısı

```
index.html · kvkk.html · vite.config.js · ASSETS.md
public/   favicon.svg · robots.txt · og-zirve.png · media/ (AI görseller) · fonts/ (otomatik)
scripts/  copy-fonts.mjs · check-placeholders.mjs · check-media.mjs
src/data/ media.json
src/styles/ tokens · base · components · sections · fx · kvkk
src/js/   main · config · prefs · state · gsap · debug
          ui/     nav · media · whatsapp · routes · faq · wheel · breath
          motion/ index (orkestra) · heroIntro · parallax · reveals · splitHeads · reading · portrait
```
