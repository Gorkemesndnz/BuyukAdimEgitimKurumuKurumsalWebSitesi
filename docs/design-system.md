# Büyük Adım Tasarım Sistemi

Bu belge, sitede tekrar kullanılabilen tasarım kararlarının tek kaynağını tanımlar. Sayfaya özgü kompozisyonlar bileşen içinde kalabilir; renk, tipografi, odak, buton ve ortak yüzey kararları burada tarif edilen sistemden gelmelidir.

## Tema ve renkler

Tema `html[data-theme]` üzerinden `ocean`, `navy` veya `plum` olarak seçilir. Bileşenler doğrudan hex renk kullanmak yerine `brand`, `brand-dark`, `ink`, `ink-soft`, `sky`, `line`, `page` ve `theme-on-dark` semantik renklerini kullanır.

- Platform renkleri (WhatsApp ve Instagram) kendi marka renklerini korur.
- `global-error.tsx`, ana CSS yüklenemediğinde de çalışması gereken bağımsız hata sınırı olduğu için inline güvenli renkler kullanır.
- Galeri placeholder'ı ve hizmet kartı tonları `globals.css` içindeki semantik değişkenlerden üretilir.

## Tipografi

- Başlık: Playfair Display / `font-display`
- Gövde: Plus Jakarta Sans / `font-sans`
- Sayfa başlıkları: `heading-hero`, `heading-page`
- Bölüm ve kart başlıkları: `heading-section`, `heading-card`
- Gövde metinleri: `body-text`, `body-text-small`
- Üst etiket: `eyebrow`

Yeni bir tipografi ölçeği eklemeden önce mevcut sınıflardan biri kullanılmalıdır.

## Etkileşimli öğeler

Bağlantı butonları `ButtonLink`, gerçek form butonları ise `buttonBaseClass` ve `buttonVariantClasses` kullanır. Desteklenen varyantlar:

- `primary`: ana işlem
- `secondary`: ikincil işlem
- `light`: koyu/renkli yüzey üstü işlem
- `text`: düşük vurgulu metin işlemi

Her etkileşimli öğe `focus-ring` davranışını korumalı, en az 44 px dokunma alanına sahip olmalı ve yalnız renkle durum anlatmamalıdır.

## Yüzey ve yükselti

- Ana işlem gölgesi: `elevation-action`
- Standart kart gölgesi: `elevation-card`
- Galeri boş görseli: `gallery-placeholder`
- Hizmet ikon tonları: `service-tone-sky`, `service-tone-mint`, `service-tone-navy`

Arbitrary gölge yalnız gerçekten tekil bir katman (ör. modal veya sabit durum bildirimi) olduğunda kullanılmalıdır.

## Erişilebilirlik ve hareket

- Klavye odağı `focus-ring` ile görünür kalır.
- `prefers-reduced-motion` kuralları animasyonu azaltır.
- Görseller anlamlı `alt` metni taşır; dekoratif görseller boş alt kullanır.
- Metin/zemin eşleşmeleri tema doğrulama komutunda WCAG AA kontrast eşiğine göre denetlenir.

## Bakım kuralı

Yeni bir renk, gölge veya buton deseni iki farklı yerde tekrarlandığında token ya da ortak bileşen adayıdır. Tek bir sayfanın düzenine özgü ölçüler, sırf soyutlama yapmak için global sisteme taşınmamalıdır.
