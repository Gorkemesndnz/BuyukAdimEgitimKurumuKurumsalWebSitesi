# BüyükAdımEğitimKurumu

Next.js tabanlı kurumsal web sitesi.

## Komutlar

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

## Ortam Değişkenleri

Form erişim anahtarı `WEB3FORMS_ACCESS_KEY` adıyla yalnızca sunucu tarafında tutulur. Canlı Vercel ortamında kurumsal alıcıya bağlı anahtarı kullanın. Yerel e-posta teslimat testleri için `.env.local` içinde yalnızca test alıcısına bağlı ayrı bir Web3Forms anahtarı tanımlayın; bu dosyayı repoya veya Vercel ortamına eklemeyin.

Yayın öncesi kontroller için `docs/launch-checklist.md`, teknik kararlar ve kalan riskler için `docs/technical-audit.md` kullanılmalıdır.

