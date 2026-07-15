# Teknik Denetim

## Başlangıç Durumu

- Next.js üretim derlemesi ve TypeScript kontrolü başarılıydı.
- İlk Lighthouse ölçümü: performans 83, erişilebilirlik 93, en iyi uygulamalar 96, SEO 100.
- Manuel SEO kontrolünde canonical, sosyal paylaşım görseli ve içerik türü şemaları eksikti.
- Galeri modalında odak sayfa arkasına kaçıyor ve kapanınca açan karta dönmüyordu.
- İletişim formu üçüncü tarafa doğrudan tarayıcıdan gönderiliyor, erişim anahtarı public ortam değişkeninde tutuluyordu.
- Kadro verileri iki dosyada tekrar ediyor; 5500x3671 JPEG 3,7 MB yer kaplıyordu.

## Uygulanan Mimari

```mermaid
flowchart LR
  Z[Ziyaretçi] --> R[Next.js route]
  R --> D[Alan verileri]
  D --> S[Sunucu bileşenleri]
  S --> C[İstemci etkileşimleri]
  C --> A[/api/contact]
  A --> V[Doğrulama ve honeypot]
  V --> W[Web3Forms]
```

- Hizmet, kadro, galeri ve makale verileri bağımsız alan modüllerinde tutulur.
- Kadro sayfası ve ana sayfa aynı `TeamMember` kaynağından beslenir.
- Form yalnızca sunucu route'u üzerinden dış sağlayıcıya gider; anahtar istemci paketine girmez.
- Metadata, canonical ve sosyal kartlar ortak metadata üreticisinden oluşturulur.
- Makale ve hizmet sayfaları kendi JSON-LD şemalarını sunar.

## Son Doğrulama

- Lighthouse üretim ölçümü: performans 90, erişilebilirlik 100, en iyi uygulamalar 100, SEO 100.
- Temel web metrikleri: LCP 3,2 sn, CLS 0, TBT 180 ms, FCP 1,2 sn.
- 19 herkese açık rota; başlık, açıklama, canonical, sosyal görsel ve yatay taşma açısından doğrulandı.
- Mobil menü, galeri odak yönetimi, iletişim formu doğrulaması, harici içerik tercihleri ve 404 davranışı dahil 24 E2E senaryosu geçti.
- ESLint, TypeScript, üretim derlemesi, `git diff --check` ve bağımlılık güvenlik denetimi hatasız tamamlandı.

## Kalan Dış Bağımlılıklar

- Gerçek Instagram URL'si ve kurum tarafından onaylanmış kadro bilgileri sağlanmalıdır.
- Yerel KVKK aydınlatma metni ve çerez politikası yayın öncesinde kurumun hukuk danışmanı tarafından doğrulanmalıdır.
- Vercel ortamına `NEXT_PUBLIC_SITE_URL` ve `WEB3FORMS_ACCESS_KEY` eklenmelidir.
- Gerçek trafik sonrasında Core Web Vitals ve form hata oranı Vercel Analytics veya eşdeğer araçla izlenmelidir.
