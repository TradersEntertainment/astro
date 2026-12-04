# ( MARKA ADI ) — Kişisel Gelişim ve Yaşam Koçluğu ("Şafak Tırmanışı")

Drama akademisi sitesinin (`drama-site-v3`) mimarisiyle kurulmuş, ondan ve astroloji sitesinden
bağımsız tek sayfalık bir Vite projesi. Bu klasör kendi başına çalışır; depo kökündeki dosyalarla ortak bir şeyi yoktur.

Sayfa, gece başlayıp zirvede gün doğumuyla biten bir tırmanış gibi akar. Her bölüm bir **Kamp**tır,
sağdaki **irtifa göstergesi** ilerledikçe yükselir ve kaydırmanın her adımında bir şey olur.

## Geliştirme

```bash
cd kisisel-gelisim
npm install
npm run dev       # geliştirme (fontlar public/fonts/ içine kopyalanır)
npm run build     # dist/ — sonunda kalan yer tutucular sayılır
npm run preview   # dist/ önizleme
npm start         # Railway / sunucu: dist/'i $PORT üzerinden sunar
```

Sayfalar: `index.html` (ana sayfa), `kvkk.html` (KVKK yer tutucusu, `noindex`).

### Debug (`?debug=1`)

```js
__zirve.seek(2.8)          // açılış zaman çizelgesinde saniyeye git
__zirve.finish()           // açılışı bitir
__zirve.replay()           // açılışı yeniden oynat
__zirve.jump('#cark')      // bölüme anında kaydır
__zirve.st('finale', 0.5)  // pin'li sahneyi ilerleme değerine götür (dolly, constellation, finale)
```
`?debug=1&off=wind,headlamp` belirli modülleri kapatır (`off=all` hepsini).

## Yayına alma

**Railway** (dramatest3 gibi): yeni servis → bu depo → *Settings → Root Directory* `kisisel-gelisim`,
Build `npm run build`, Start `npm start`.

**Vercel / Netlify:** Root Directory `kisisel-gelisim`, Build `npm run build`, Output `dist`.

## Bölümler ve efektler

| Bölüm | Efektler |
|---|---|
| Açılış (~5.6 sn) | karanlıktan gökyüzü, rüzgâr sesi, yıldızlar + kayan yıldız, bir nefes (ışık halkası alır/verir), başlık harf harf, 5 dağ sırtı arkadan öne yükselir, sis, patika çizilir, kafa lambası patikadan tırmanır (adım sesleri), zirvede bayrak dikilir; yeniden oynat düğmesi. Tekrar ziyarette 2.5×, ilk dokunuşta 6× hızlanır |
| Tırmanışa giriş | hero sabitlenir; gökyüzü şafağa döner (`--dawn`), dağlar kadraja yükselir, ön sırtlar paralaksla akar, metin süzülür |
| Masthead | zemine göre açık/koyu, aşağı kaydırınca gizlenir, ilerleme izi, marka güneşi kaydırma hızıyla yükselir |
| İrtifa göstergesi | bölümler arası enterpole edilen metre, kamp çentikleri, kamp geçilince çan sesi, zirvede parlama |
| Yola çıkmadan | mühür halkaları çizilir, işaretler basılır |
| Değerler şeridi | kaydırma hızıyla hızlanır, yön değiştirir, eğilir |
| Kamp I · Rotalar | kartlar patikadan yükselir, topoğrafik eşyükselti çizgileri çizilir ve döner, zorluk çubukları dolar, "Ücretsiz" damgası vurulur, 3D eğim + parlama, detay paneli |
| Sırt geçişleri | 3 katmanlı paralaks dağ siluetleri |
| Kamp II · Yöntem | gece gökyüzü, Küçük Ayı takımyıldızı kaydırmayla çizilir, pusula iğnesi kuzeye oturur (kaydırma hızıyla titrer), kelime kelime okuma ışığı, kök notları raptiyeden salınır |
| Dört taş | kaya kulesi: taşlar sırayla düşer, sekip oturur, ilkeler yanar, son taş güneş gibi parlar |
| Kamp III · Yaşam Çarkı | 8 alanlı etkileşimli çark (elastik dilimler), ortalama/denge/odak alanı, öneri metni, sonucu WhatsApp'la gönderme; veriler yalnızca cihazda |
| Ara durak · Nefes | 3 ritim (kutu, 4-7-8, uyum), büyüyen küre, döngü halkası, sesli rehber |
| Kamp IV · Rehber | portre kemeri aşağıdan açılır, eşyükselti çizgileri çizilip döner, imza yazılır |
| Kamp V · Yol defteri | kesikli patika çizilir, durak numaraları damgalanır, tablo daktilo gibi yazılır |
| Sığınak · SSS | sorular iki yandan süzülür, akordeon |
| Zirve | sahne sabitlenir, güneş zirvenin ardından doğar, ışınlar döner, sırt kenarları aydınlanır, bayrak dikilir, tibet kâsesi sesi |
| Site geneli | koyu bölümlerde imleci izleyen kafa lambası, hızlı kaydırmada rüzgâr çizgileri, footer'da ateşböcekleri, opt-in ses (Web Audio sentezi, dosya yok), hareket anahtarı |

### Erişilebilirlik

- İşletim sistemindeki "hareketi azalt" ayarı ve kalıcı anahtar (`zirve:motion`) desteklenir; bu modda tüm içerik statik ve eksiksiz görünür. JS 5 sn içinde gelmezse aynı moda düşülür.
- Klavye: atla bağlantısı, `aria-expanded` akordeonlar, `aria-pressed` ses/hareket düğmeleri, `aria-live` nefes ve çark çıktıları.
- Animasyonla bölünen metinler (başlıklar, okuma ışığı, daktilo) ekran okuyucular için özgün metni korur.

## Ses ve görsel üretimi (opsiyonel)

- **Sesli nefes rehberi:** `public/audio/nefes-al.mp3`, `tut.mp3`, `nefes-ver.mp3` dosyaları eklenirse
  (ör. ElevenLabs ile Türkçe, sakin bir sesle) "Sesli rehber" onları çalar. Dosyalar yoksa tarayıcının
  Türkçe konuşma sentezine düşülür.
- **Portre:** `guide__arch` içine gerçek fotoğraf (`/media/koc-portre-1200.webp`, 4:5). Koç asla AI ile üretilmez.

## Yayın öncesi doldurulacak yer tutucular

`npm run build` sonunda sayım yazdırılır: `( MARKA ADI )`, `( KOÇ ADI )`, `( SERTİFİKA )`, `( FİYAT )`,
`( TARİH )`, `( ŞEHİR )`, `( ÖZGEÇMİŞ … )`, WhatsApp `905000000000` (tek yerden: `src/js/config.js` + HTML'deki
`wa.me` bağlantıları), Instagram `#`, `kvkk.html` hukuki metinleri, `https://ALANADI.com/` ve `og-zirve.png` paylaşım görseli.

## Dosya yapısı

```
index.html · kvkk.html · vite.config.js
public/   favicon.svg · robots.txt · fonts/ (otomatik)
scripts/  copy-fonts.mjs · check-placeholders.mjs
src/styles/ tokens · base · components · hero · sections · fx · kvkk
src/js/   main · config · prefs · state · sfx · gsap · debug
          ui/     nav · whatsapp · routes · faq · altimeter · wheel · breath · sound · soundEngine
          motion/ index (orkestra) · velocity · starfields · opening · dolly · reveals · splitHeads
                  campLabels · seals · marquee · routes · tilt · dividers · constellation · reading
                  cairn · guide · steps · logbook · faq · finale · headlamp · wind
```
