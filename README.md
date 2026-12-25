# Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi

![Next.js](https://img.shields.io/badge/Next.js-16.5-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.3-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38bdf8?logo=tailwindcss)
![Sanity](https://img.shields.io/badge/Sanity_CMS-6.28-red?logo=sanity)

Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi için geliştirilmiş, yüksek performanslı, güvenli, SEO ve erişilebilirlik (A11y) odaklı kurumsal web sitesi.

---

## 📌 Proje Genel Bakışı

Bu proje, kurumun hizmetlerini, kadrosunu, galeri görsellerini, duyuru/blog yazılarını ve iletişim kanallarını tanıtan modern ve dinamik bir web uygulamasıdır. İçerik yönetimi için headless **Sanity Studio** kullanılmakta olup, performans olarak Lighthouse kriterlerinde 100/100 hedeflenerek inşa edilmiştir.

### Teknolojik Altyapı

- **Framework**: Next.js 16 (App Router) & React 19
- **Dil**: TypeScript 5.9
- **Stil & Animasyon**: Tailwind CSS v4, Motion (Framer Motion) & Lucide Icons
- **İçerik Yönetimi (CMS)**: Sanity Studio 6.5 (`/studio` rotasında entegre)
- **Form & Güvenlik**: Zod şema doğrulaması, Server-side API route (`/api/contact`), Cloudflare Turnstile, Web3Forms entegrasyonu & Vercel Firewall Rate Limiting
- **Test ve Kalite Güvencesi**: Vitest (Birim ve Güvenlik Testleri), Playwright (End-to-End E2E Testleri), ESLint 9 & Gitleaks

---

## 📁 Proje Dizin Yapısı

```text
BüyükAdımEğitimKurumu/
├── docs/                   # Proje dokümantasyonu, checklist ve teknik denetim raporları
│   ├── design-system.md    # Tasarım sistemi, renkler ve tipografi
│   ├── launch-checklist.md # Yayın öncesi ve sonrası zorunlu kontroller
│   ├── technical-audit.md  # Performans, SEO ve güvenlik denetim sonuçları
│   └── user-flow.md        # Kullanıcı akışları ve navigasyon mimarisi
├── migration/              # Sanity içerik taşıma ve doğrulama betikleri
├── public/                 # Statik görsel, ikon ve medya dosyaları
├── src/
│   ├── app/                # Next.js App Router sayfaları ve API rotaları
│   │   ├── api/contact/    # Güvenli iletişim formu API uç noktası
│   │   ├── studio/         # Entegre Sanity CMS yönetim paneli
│   │   ├── hakkimizda/     # Kurumsal hakkımızda sayfası
│   │   ├── hizmetler/      # Eğitim ve rehabilitasyon programları
│   │   ├── kadromuz/       # Uzman kadro rehberi
│   │   ├── galeri/         # Fotoğraf ve video galerisi
│   │   ├── blog/           # Makale ve rehber içerikleri
│   │   ├── iletisim/       # İletişim & Harita sayfası
│   │   └── kvkk-.../       # KVKK Aydınlatma Metni ve Çerez Politikası
│   ├── components/         # Reusable UI bileşenleri (Navbar, Footer, Modal, Form vb.)
│   ├── content/            # Statik / yedek içerik tanımları
│   ├── data/               # Veri katmanı ve alan modülleri
│   ├── hooks/              # Özel React hook'ları
│   ├── lib/                # Yardımcı fonksiyonlar, güvenlik kontrolleri ve istemciler
│   ├── sanity/             # Sanity şemaları, yapılandırmaları ve GROQ sorguları
│   └── types/              # TypeScript tip tanımlamaları
├── tests/                  # Birim, güvenlik ve E2E test dosyaları
├── sanity.config.ts        # Sanity Studio konfigürasyonu
├── next.config.mjs         # Next.js & CSP güvenlik başlıkları yapılandırması
└── package.json            # Bağımlılıklar ve npm scriptleri
```

---

## 🛠️ Kurulum ve Yerel Çalıştırma

### Gereksinimler
- **Node.js**: `>= 22.12`
- **npm**: `>= 10.0`

### Adımlar

1. **Depoyu klonlayın ve bağımlılıkları yükleyin:**
   ```bash
   npm install
   ```

2. **Ortam değişkenlerini hazırlayın:**
   Kök dizindeki `.env.example` dosyasını kopyalayarak `.env.local` oluşturun:
   ```bash
   cp .env.example .env.local
   ```
   Gerekli anahtarları `.env.local` içerisine doldurun (bkz: Ortam Değişkenleri bölümü).

3. **Geliştirme sunucusunu başlatın:**
   ```bash
   npm run dev
   ```
   Uygulama `http://localhost:3000` adresinde çalışmaya başlayacaktır.

4. **Sanity Studio'yu başlatın (İçerik Yönetimi):**
   ```bash
   npm run studio:dev
   ```
   Veya yerel Next.js uygulaması çalışırken `http://localhost:3000/studio` adresinden panel erişimi sağlayabilirsiniz.

---

## 🔐 Ortam Değişkenleri (Environment Variables)

Uygulamanın sorunsuz ve güvenli çalışması için aşağıdaki değişkenlerin ayarlanması gerekir:

| Değişken Adı | Kapsam | Açıklama |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | İstemci / Sunucu | Canlı alan adı (ör. `https://buyukadimrehabilitasyon.com`) |
| `WEB3FORMS_ACCESS_KEY` | **Yalnızca Sunucu** | Web3Forms e-posta gönderim anahtarı |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | İstemci / Sunucu | Cloudflare Turnstile istemci widget anahtarı |
| `TURNSTILE_SECRET_KEY` | **Yalnızca Sunucu** | Cloudflare Turnstile sunucu doğrulama gizli anahtarı |

> [!CAUTION]
> `WEB3FORMS_ACCESS_KEY` ve `TURNSTILE_SECRET_KEY` asla `NEXT_PUBLIC_` öneki almamalı ve istemci tarafı kodlarına sızdırılmamalıdır. Bu değerler yalnızca Vercel Environment Variables paneline eklenmelidir.

---

## 🧪 Test, Güvenlik ve Kalite Kontrol Komutları

Projede kod kalitesini, tipleri ve güvenliği doğrulamak için aşağıdaki komutlar kullanılabilir:

```bash
# TypeScript tip kontrolü
npm run typecheck

# ESLint kod analizi
npm run lint

# Güvenlik birim testleri (Vitest)
npm run test:security

# Birim testler (Vitest)
npm run test:unit

# End-to-End (E2E) UI testleri (Playwright)
npm run test:e2e

# Ortam değişkenleri güvenlik sızıntı kontrolü
npm run security:env

# Bağımlılık güvenlik zafiyeti taraması
npm run security:audit

# Production derleme testi
npm run build
```

---

## 🚀 Canlıya Alma (Production Deployment) & Güvenlik

Canlı ortama geçiş öncesinde [`docs/launch-checklist.md`](file:///c:/Projelerim/B%C3%BCy%C3%BCkAd%C4%B1mE%C4%9FitimKurumu/docs/launch-checklist.md) belgesindeki tüm maddelerin doğrulanması zorunludur.

### 1. Vercel Firewall Hız Sınırı (Rate Limiting)
İletişim formu API uç noktasını (`/api/contact`) kötüye kullanımlara karşı korumak için Vercel panelinde şu kural tanımlanmalıdır:
- **Rule Name**: Contact Form Rate Limit
- **Path**: `/api/contact`
- **Action**: Rate Limit (IP tabanlı)
- **Rate**: 10 dakikada maksimum 5 istek
- **Action on Exceed**: HTTP `429 Too Many Requests`

### 2. Sanity Studio & Hesap Güvenliği
- Sanity Free planında içerik yöneticisi rolleri varsayılan olarak **Administrator** yetkisine sahiptir.
- Sanity yönetim paneline erişim sağlayacak tüm hesaplarda **İki Aşamalı Doğrulama (2FA)** zorunlu kılınmalıdır.
- Paneli kullanmayacak üçüncü şahıslara Sanity organizasyonu üzerinden davet gönderilmemelidir.

### 3. Git & Secret Scanning
- Pre-commit hook ve CI süreçlerinde **Gitleaks** secret taraması çalıştırılır.
- GitHub deposunda **Dependabot Security Updates** ve **Secret Scanning / Push Protection** aktif edilmelidir.

---

## 📚 Dokümantasyon Bağlantıları

- [Yayın Kontrol Listesi (Launch Checklist)](file:///c:/Projelerim/B%C3%BCy%C3%BCkAd%C4%B1mE%C4%9FitimKurumu/docs/launch-checklist.md)
- [Teknik Denetim Raporu (Technical Audit)](file:///c:/Projelerim/B%C3%BCy%C3%BCkAd%C4%B1mE%C4%9FitimKurumu/docs/technical-audit.md)
- [Tasarım Sistemi (Design System)](file:///c:/Projelerim/B%C3%BCy%C3%BCkAd%C4%B1mE%C4%9FitimKurumu/docs/design-system.md)
- [Kullanıcı Akışı ve Navigasyon (User Flow)](file:///c:/Projelerim/B%C3%BCy%C3%BCkAd%C4%B1mE%C4%9FitimKurumu/docs/user-flow.md)
