import { expect, test } from "@playwright/test";

const routes = [
  "/", "/hakkimizda", "/hizmetler", "/hizmetler/fizik-tedavi", "/hizmetler/otizm-destek-egitimi",
  "/hizmetler/zihinsel-yetersizlik-destek-egitimi", "/hizmetler/ozel-egitim", "/kadromuz", "/blog",
  "/blog/ram-sureci-rehberi", "/blog/otizm-belirtileri-ve-destek", "/blog/evde-destek-onerileri",
  "/blog/gorsel-rutin-kartlari", "/blog/evde-iletisim-firsatlari", "/blog/down-sendromu-hakkinda", "/galeri", "/iletisim",
  "/kvkk-aydinlatma-metni", "/cerez-politikasi",
];

for (const route of routes) {
  test(`${route} temel SEO ve yerleşim kontrolü`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\//);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https:\/\//);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
}

test("mobil menü route geçişinden sonra kapanır", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Menüyü aç" }).click();
  const mobileMenu = page.getByRole("navigation", { name: "Mobil menü" });
  await expect(mobileMenu.getByRole("link")).toHaveCount(6);
  await expect(mobileMenu.getByRole("link", { name: "Ara", exact: true })).toHaveCount(0);
  await expect(mobileMenu.getByRole("link", { name: "WhatsApp", exact: true })).toHaveCount(0);
  await mobileMenu.getByRole("link", { name: "Galeri" }).click();
  await expect(page).toHaveURL(/\/galeri$/);
  await expect(page.getByRole("navigation", { name: "Mobil menü" })).toBeHidden();
});

test("mobil menü dış alan ve Escape ile kapanır, odağı geri verir", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Menüyü aç" });

  await opener.click();
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await expect(page.getByRole("navigation", { name: "Mobil menü" }).getByRole("link").first()).toBeFocused();
  await page.getByRole("button", { name: "Mobil menüyü kapat" }).click({ position: { x: 8, y: 500 } });
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeHidden();
  await expect(opener).toBeFocused();

  await opener.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("detay sayfaları doğrudan girişte listeye, site içi girişte önceki sayfaya döner", async ({ page }) => {
  await page.goto("/blog/ram-sureci-rehberi");
  await page.getByRole("button", { name: /Önceki sayfaya dön/ }).click();
  await expect(page).toHaveURL(/\/blog$/);

  await page.goto("/hizmetler/fizik-tedavi");
  await page.getByRole("button", { name: /Önceki sayfaya dön/ }).click();
  await expect(page).toHaveURL(/\/hizmetler$/);

  await page.goto("/");
  await page.locator('a[href="/blog/ram-sureci-rehberi"]').first().click();
  await expect(page).toHaveURL(/\/blog\/ram-sureci-rehberi$/);
  await page.getByRole("button", { name: /Önceki sayfaya dön/ }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("hero slaytları mobilde sabit kalır ve iletişim kontrolleri çakışmaz", async ({ page }) => {
  const viewports = [
    { width: 320, height: 700 },
    { width: 390, height: 844 },
    { width: 700, height: 900 },
    { width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const rejectCookies = page.getByRole("button", { name: "Tümünü reddet" });
    if (await rejectCookies.isVisible()) await rejectCookies.click();
    const hero = page.getByRole("region", { name: "Öne çıkan bilgiler" });
    const callLink = hero.getByRole("link", { name: /Hemen arayın/ });
    await expect(callLink).toHaveAttribute("href", "tel:+903582127999");

    const measurements: Array<{ height: number; ctaTop: number }> = [];
    for (let index = 1; index <= 3; index += 1) {
      await hero.getByRole("tab", { name: `${index}. slaytı göster` }).click();
      await page.waitForTimeout(900);
      const heroBox = await hero.boundingBox();
      const ctaBox = await callLink.boundingBox();
      const ctaDocumentTop = await callLink.evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
      expect(heroBox).not.toBeNull();
      expect(ctaBox).not.toBeNull();
      measurements.push({ height: heroBox!.height, ctaTop: ctaDocumentTop });
    }

    expect(Math.max(...measurements.map(({ height }) => height)) - Math.min(...measurements.map(({ height }) => height))).toBeLessThanOrEqual(2);
    expect(Math.max(...measurements.map(({ ctaTop }) => ctaTop)) - Math.min(...measurements.map(({ ctaTop }) => ctaTop))).toBeLessThanOrEqual(2);

    if (viewport.width < 768) {
      const controlsBox = await hero.getByRole("tablist", { name: "Hero slaytları" }).boundingBox();
      const quickBarBox = await page.getByRole("complementary", { name: "Hızlı iletişim" }).boundingBox();
      expect(controlsBox).not.toBeNull();
      expect(quickBarBox).not.toBeNull();
      expect(controlsBox!.y + controlsBox!.height <= quickBarBox!.y || controlsBox!.y >= quickBarBox!.y + quickBarBox!.height).toBe(true);
    }
  }
});

test("hero otomatik geçişi duraklatır ve azaltılmış hareket tercihini korur", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Öne çıkan bilgiler" });
  const firstTab = hero.getByRole("tab", { name: "1. slaytı göster" });
  await hero.getByRole("button", { name: "Slaytları duraklat" }).click();
  await page.mouse.move(0, 0);
  await page.locator("body").focus();
  await page.waitForTimeout(7200);
  await expect(firstTab).toHaveAttribute("aria-selected", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(7200);
  await expect(hero.getByRole("tab", { name: "1. slaytı göster" })).toHaveAttribute("aria-selected", "true");
});

test("mobil hızlı iletişim çubuğu doğru aksiyonları ve breakpoint davranışını korur", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const quickContact = page.getByRole("complementary", { name: "Hızlı iletişim" });
  await expect(quickContact).toBeVisible();
  await expect(quickContact.getByRole("link", { name: "Ara", exact: true })).toHaveAttribute("href", "tel:+903582127999");
  await expect(quickContact.getByRole("link", { name: "WhatsApp", exact: true })).toHaveAttribute("href", /^https:\/\/wa\.me\//);
  await expect(quickContact.getByRole("link", { name: "Yol Tarifi", exact: true })).toHaveAttribute("href", /^https:\/\/www\.google\.com\/maps\/dir\//);

  const touchTargets = await quickContact.locator("a").evaluateAll((links) =>
    links.map((link) => {
      const rect = link.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    }),
  );
  expect(touchTargets.every(({ width, height }) => width >= 44 && height >= 44)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

  await page.setViewportSize({ width: 700, height: 900 });
  await expect(quickContact).toBeVisible();

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(quickContact).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Ana menü" })).toBeVisible();
});

test("galeri odağı modal içinde tutar ve açan karta geri verir", async ({ page }) => {
  await page.goto("/galeri");
  const opener = page.getByRole("button", { name: /Sanat ve etkinlik çalışmaları fotoğrafını büyüt/ });
  await opener.focus();
  await opener.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator(".page-shell")).toHaveAttribute("aria-hidden", "true");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Albümü kapat" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
});

test("iletişim formu alan doğrulamasını, telefon maskesini ve API kontrollerini uygular", async ({ page, request }) => {
  await page.goto("/iletisim");
  await page.getByRole("button", { name: "Tümünü reddet" }).click();
  await expect(page.getByRole("textbox", { name: "Konu" })).toHaveAttribute("placeholder", "Konunuzu girin");
  await expect(page.getByRole("textbox", { name: /Mesajınız/ })).not.toHaveAttribute("required", "");

  const phone = page.getByRole("textbox", { name: "Telefon Numarası" });
  await phone.fill("");
  await phone.pressSequentially("5380408420");
  await expect(phone).toHaveValue("+90 538 040 84 20");
  await phone.fill("05380408420");
  await expect(phone).toHaveValue("+90 538 040 84 20");
  await phone.fill("905380408420");
  await expect(phone).toHaveValue("+90 538 040 84 20");
  await phone.fill("+90 538 040 84 20");
  await expect(phone).toHaveValue("+90 538 040 84 20");

  await page.getByRole("button", { name: "Mesajı gönder" }).click();
  await expect(page.getByRole("textbox", { name: "Ad Soyad" })).toBeFocused();
  await expect(page.getByText("Lütfen adınızı ve soyadınızı girin.")).toBeVisible();
  await expect(page.getByText("Devam etmek için KVKK aydınlatma metnini onaylayın.")).toBeVisible();

  const validPayload = {
    fullName: "Ayşe Demir",
    email: "ayse@example.com",
    phone: "+90 538 040 84 20",
    callTime: "10:00 - 11:00",
    topic: "Bilgi talebi",
    privacyNoticeAcknowledged: true,
  };
  const invalidName = await request.post("/api/contact", { data: { ...validPayload, fullName: "Ayşe" } });
  expect(invalidName.status()).toBe(400);
  const invalidEmail = await request.post("/api/contact", { data: { ...validPayload, email: "gecersiz" } });
  expect(invalidEmail.status()).toBe(400);
  const invalidPhone = await request.post("/api/contact", { data: { ...validPayload, phone: "+90 212 555 12 12" } });
  expect(invalidPhone.status()).toBe(400);
  const missingPrivacyNotice = await request.post("/api/contact", { data: { ...validPayload, privacyNoticeAcknowledged: false } });
  expect(missingPrivacyNotice.status()).toBe(400);
  const crossOrigin = await request.post("/api/contact", { headers: { Origin: "https://example.invalid" }, data: validPayload });
  expect(crossOrigin.status()).toBe(403);
  const honeypot = await request.post("/api/contact", { data: { website: "spam.example" } });
  expect(honeypot.status()).toBe(200);
});

test("harici içerikler izin verilene kadar yüklenmez ve tercih kalıcıdır", async ({ page }) => {
  await page.goto("/iletisim");
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Tümünü reddet" }).click();
  await page.getByRole("button", { name: "Haritayı etkinleştir" }).click();
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toBeVisible();
  await page.reload();
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toBeVisible();
});

test("bilinmeyen route özel 404 sayfasını döndürür", async ({ page }) => {
  const response = await page.goto("/bulunmayan-sayfa");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Bu sayfayı bulamadık." })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
