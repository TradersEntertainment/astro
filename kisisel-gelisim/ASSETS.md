# Görsel Varlıklar — Üretim Kılavuzu

Sitedeki fotoğraflar bu belgedeki prompt'larla AI ile üretilir ve `public/media/` içine
**tablodaki dosya adlarıyla** konur. Dosyalar yokken site tasarlanmış manzara yer tutucularıyla
eksiksiz görünür; dosya eklendiği anda otomatik devreye girer (kod değişikliği gerekmez).

## Kurallar

- Görsellerde **insan yüzü yok**. Gerekirse tek bir figür, uzakta, sırtı dönük ve küçük.
- Koç **asla AI ile üretilmez** — gerçek portre kullanılır (`koc-portre-1200.webp`).
- AI görseller arayüzde "Temsili görsel" ibaresiyle gösterilir (kodda hazır).
- Belgesel/editoryal doğa fotoğrafı estetiği: sakin, sade, bol boşluk. İllüstrasyon, 3D render,
  aşırı doygunluk, "motivasyon posteri" klişeleri (zirvede kollarını açan adam, güneş patlaması) yok.
- Tüm görseller aynı ışık ve renk dünyasında olmalı: şafak/alacakaranlık, soğuk mavi-gri gölgeler,
  sıcak altın-şeftali ışık. Sitenin paleti: kâğıt `#f4f1ea`, gece `#14171e`, altın `#c3a06a`.

## Stil kilidi (her prompt'un sonuna aynen eklenir)

```
editorial landscape photograph, medium format, 80mm lens, soft natural light at dawn, muted cool blue-grey shadows with warm golden peach highlights, gentle atmospheric haze, Kodak Portra 400 colour grade, fine film grain, calm minimalist composition with generous negative space, quiet and contemplative mood --style raw --s 50
```

Negatif (Midjourney `--no` / diğer araçlarda negatif prompt):

```
--no text, letters, logos, watermarks, people facing camera, faces, crowds, raised arms, lens flare, sun burst, HDR, oversaturation, neon, cartoon, illustration, 3d render, fantasy, buildings, roads, vehicles
```

## Dosyalar

| Dosya (`public/media/`) | Nerede | Oran / boyut | Prompt (stil kilidi + negatif eklenir) |
|---|---|---|---|
| `hero-safak-1920.webp`, `-1280.webp` | Hero (tam ekran arka plan; başlık solda durur) | 16:9 — 1920 / 1280 px genişlik | `layered mountain ridges fading into blue morning mist at first light, a single distant peak on the right third catching the first warm glow, soft gradient sky from deep slate blue to pale peach at the horizon, left half of the frame calm and empty for text --ar 16:9` |
| `hero-safak-portrait-1080.webp` | Hero (mobil) | 3:4 — 1080×1440 | aynı prompt, `single distant peak centred in the upper half, lower half quiet misty ridges --ar 3:4` |
| `rota-kesif-1200.webp`, `-800.webp` | Program kartı · Keşif Görüşmesi | 4:3 | `a narrow footpath at the edge of a pine forest opening onto a misty valley at dawn, the trail just beginning, soft side light --ar 4:3` |
| `rota-donusum-1200.webp`, `-800.webp` | Program kartı · Dönüşüm Programı (koyu kart) | 4:3 | `a long winding mountain trail climbing across a high alpine ridge toward a distant summit, one tiny hiker far away seen from behind, cool blue hour light with the first gold on the peaks --ar 4:3` |
| `rota-odak-1200.webp`, `-800.webp` | Program kartı · Odak Seansı | 4:3 | `a single stone cairn on a quiet mountain plateau, sharp focus on the cairn, soft blurred ridges behind, warm low morning sun from the side --ar 4:3` |
| `yontem-tas-1200.webp` | Yöntem bölümü (dikey görsel) | 4:5 — 1200×1500 | `close view of a small stack of four smooth balanced stones on a weathered rock, misty mountain ridge softly out of focus behind, pre-dawn blue light with a thin warm rim light on the top stone --ar 4:5` |
| `nefes-gol-1920.webp`, `-1280.webp` | Nefes arası (koyu bölüm arka planı; ortada metin durur) | 16:9 | `a perfectly still alpine lake at dawn reflecting dark mountains, thin mist floating on the water surface, very dark and calm overall, low contrast, empty centre of the frame --ar 16:9` |
| `zirve-1920.webp`, `-1280.webp` | Son çağrı (finale; ortada başlık durur) | 16:9 | `a mountain summit rising above a sea of clouds at sunrise, the sun hidden just behind the peak creating a soft warm glow, deep blue sky above, wide and quiet --ar 16:9` |
| `zirve-portrait-1080.webp` | Son çağrı (mobil) | 3:4 — 1080×1440 | aynı prompt `--ar 3:4` |

Opsiyonel (şimdilik kodda yok, istenirse eklenir): sessiz döngü video `hero-sis-720.webm` — `static camera, layered mountain ridges at dawn, slow drifting mist between the ridges, no camera movement, seamless loop, 24fps`.

## Dışa aktarma

- WebP, kalite 78–82; meta veriler silinir. Squoosh veya `sharp` ile boyutlandırın.
- Bütçe: hero ≤ 200 kB, kart görselleri ≤ 90 kB, diğerleri ≤ 150 kB.
- Koyu bölümlerdeki görseller (hero, nefes, zirve) üstüne metin biner: görüntü ne kadar sakin ve
  az kontrastlıysa metin o kadar okunur. Gerekirse karartma gradyanı kodda ayarlanır.
- Dosya adları `src/data/media.json` ile birebir aynı olmalı; `npm run check:media` eksikleri listeler.

## Müşteriden gelecek (AI değil)

- Koç portresi (1200×1500, sade fon, doğal ışık, gerçek fotoğraf) → `koc-portre-1200.webp`
- Marka adı (ve varsa logo), koç adı, sertifika/kurum bilgisi, WhatsApp numarası, Instagram adresi, şehir
- Özgeçmiş metni, program fiyatları, dönem takvimi satırları
- KVKK aydınlatma metni (avukat onaylı)
