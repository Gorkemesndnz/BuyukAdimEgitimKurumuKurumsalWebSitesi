# Yayın Kontrol Listesi

## Zorunlu

- [ ] `NEXT_PUBLIC_SITE_URL` üretim alan adına ayarlandı.
- [ ] `WEB3FORMS_ACCESS_KEY` yalnızca Vercel sunucu ortamına eklendi.
- [ ] Cloudflare Turnstile production widget'ı oluşturuldu; üretim alan adı sınırlandı ve site/secret anahtarları Vercel'e eklendi.
- [ ] Vercel Firewall'da `/api/contact` için IP başına 5 istek / 10 dakika sınırı ve `429` aksiyonu yayınlandı.
- [ ] `NEXT_PUBLIC_` öneki yalnız Turnstile site anahtarı ve diğer açık yapılandırma değerlerinde kullanılıyor.
- [ ] Kuruma uyarlanmış `/kvkk-aydinlatma-metni` hukuk danışmanı tarafından onaylandı.
- [ ] Telefon, WhatsApp, e-posta, adres ve harita konumu kurum tarafından onaylandı.
- [ ] Gerçek kadro bilgileri onaylandı; örnek profil kullanılmıyor.
- [ ] Gerçek Instagram URL'si varsa `siteConfig.instagram` alanına eklendi.
- [ ] `npm run security:env`, `npm run test:security`, `npm run security:audit`, `npm run lint`, `npm run typecheck`, `npm run build` ve `npm run test:e2e` başarılı.
- [ ] GitHub Dependabot security updates, secret scanning/push protection ve güvenlik workflow'u etkin.
- [ ] Müşterinin ayrı Sanity/GitHub hesabında iki aşamalı doğrulama etkin; ortak parola kullanılmıyor.
- [ ] Vercel preview ortamında form başarı/hata akışı test edildi.

## Yayın Sonrası

- [ ] Search Console alan adı doğrulandı ve sitemap gönderildi.
- [ ] Open Graph önizlemesi WhatsApp ve sosyal platformlarda kontrol edildi.
- [ ] 404, yönlendirmeler ve kırık bağlantılar tarandı.
- [ ] Core Web Vitals ve form sağlayıcı hata oranı izlemeye alındı.
- [ ] İlk hafta Vercel Firewall rate-limit olayları ile `turnstile_rejected`, `provider_timeout` ve `provider_rejected` uygulama olayları kontrol edildi.
