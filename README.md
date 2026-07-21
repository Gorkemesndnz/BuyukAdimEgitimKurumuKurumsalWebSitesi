# BüyükAdımEğitimKurumu

Next.js tabanlı kurumsal web sitesi.

## Komutlar

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:security
npm run test:e2e
npm run security:env
npm run security:audit
```

## Ortam Değişkenleri

İletişim formu üretimde yalnız aşağıdaki değişkenlerin tamamı tanımlıysa açılır:

- `WEB3FORMS_ACCESS_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

Yalnız Turnstile site anahtarı tarayıcıda kullanılabilir; diğer anahtarlar Vercel sunucu ortamında tutulmalıdır. Yerel değerler `.env.local` içinde kalmalı ve repoya eklenmemelidir.

## Form hız sınırı

İletişim API'sinin hız sınırı Vercel Firewall üzerinden uygulanır. Vercel proje panelinde **Firewall → Configure → New Rule** adımlarıyla şu kural yayınlanmalıdır:

- Koşul: istek yolu `/api/contact`
- Aksiyon: `Rate Limit`
- Anahtar: IP
- Algoritma: Fixed Window
- Limit: 10 dakikada 5 istek
- Limit aşımı: `429`

Turnstile bot doğrulamasını, Vercel Firewall ise aşırı istekleri engeller. Uygulama içinde sunucular arasında tutarsız çalışabilecek bellek tabanlı bir sayaç kullanılmaz.

## Secret taraması

CI bütün commit geçmişini Gitleaks ile tarar. Aynı kontrolü commit öncesinde çalıştırmak için:

```bash
python -m pip install pre-commit
pre-commit install
pre-commit run --all-files
```

GitHub deposunda Dependabot security updates ve mümkünse secret scanning/push protection ayrıca etkinleştirilmelidir. Sanity Free planında içerik yazacak kullanıcı Administrator rolündedir; hesap paylaşılmamalı ve giriş hesabında iki aşamalı doğrulama açılmalıdır.

Yayın öncesi kontroller için `docs/launch-checklist.md`, teknik kararlar ve kalan riskler için `docs/technical-audit.md` kullanılmalıdır.

