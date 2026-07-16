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
  await page.getByRole("navigation", { name: "Mobil menü" }).getByRole("link", { name: "Galeri" }).click();
  await expect(page).toHaveURL(/\/galeri$/);
  await expect(page.getByRole("navigation", { name: "Mobil menü" })).toBeHidden();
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
