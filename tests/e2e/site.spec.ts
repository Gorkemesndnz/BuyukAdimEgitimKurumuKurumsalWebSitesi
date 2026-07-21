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

test("hakkımızda girişi misyon ve vizyon kartlarını tüm ekranlarda dengeli gösterir", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/hakkimizda");

  const cards = page.getByTestId("about-purpose-cards");
  const mission = cards.getByRole("heading", { name: "Misyonumuz" });
  const vision = cards.getByRole("heading", { name: "Vizyonumuz" });
  await expect(mission).toBeVisible();
  await expect(vision).toBeVisible();
  await expect(page.locator("#main-content").getByText("Yaklaşımımız", { exact: true })).toHaveCount(1);

  const [titleBox, cardsBox] = await Promise.all([page.locator("h1").boundingBox(), cards.boundingBox()]);
  expect(titleBox).not.toBeNull();
  expect(cardsBox).not.toBeNull();
  expect(cardsBox!.x).toBeGreaterThan(titleBox!.x + titleBox!.width);

  await page.setViewportSize({ width: 320, height: 568 });
  await page.reload();
  await expect(page.locator("#main-content").getByText("Yaklaşımımız", { exact: true })).toHaveCSS("text-align", "center");
  const [introTitleBox, missionBox, visionBox] = await Promise.all([
    page.locator("#main-content h1").boundingBox(),
    mission.boundingBox(),
    vision.boundingBox(),
  ]);
  expect(introTitleBox).not.toBeNull();
  expect(missionBox).not.toBeNull();
  expect(visionBox).not.toBeNull();
  expect(missionBox!.y).toBeGreaterThan(introTitleBox!.y + introTitleBox!.height);
  expect(visionBox!.y).toBeGreaterThan(missionBox!.y + missionBox!.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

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

test("mobil menü dokunmada odak halkası oluşturmaz, klavyede odağı korur", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const opener = page.getByRole("button", { name: "Menüyü aç" });

  await opener.click();
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await expect(page.getByRole("navigation", { name: "Mobil menü" }).getByRole("link").first()).not.toBeFocused();
  await page.getByRole("button", { name: "Mobil menüyü kapat" }).click({ position: { x: 8, y: 500 } });
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeHidden();

  await opener.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("navigation", { name: "Mobil menü" }).getByRole("link").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Mobil menü" })).toBeHidden();
  await expect(opener).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("global marka, navigasyon ve footer Sanity site kabuğundan çözülür", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "ocean");
  await expect(page.locator("header").getByRole("img", { name: "Özel Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi logosu" })).toBeVisible();
  const navigation = page.getByRole("navigation", { name: "Ana menü" });
  await expect(navigation.getByRole("link")).toHaveCount(6);
  await expect(navigation.getByRole("link", { name: "Hakkımızda" })).toHaveAttribute("href", "/hakkimizda");
  const footer = page.locator("footer");
  await expect(footer.getByRole("img", { name: "Özel Büyük Adım Özel Eğitim ve Rehabilitasyon Merkezi logosu" })).toBeVisible();
  await expect(footer.getByRole("heading", { name: "Hızlı erişim" })).toBeVisible();
  await expect(footer.getByRole("link", { name: "KVKK Aydınlatma Metni" })).toHaveAttribute("href", "/kvkk-aydinlatma-metni");
  await expect(footer.getByRole("link", { name: "Çerez Politikası" })).toHaveAttribute("href", "/cerez-politikasi");
  await expect(footer.getByRole("button", { name: "Çerez Tercihleri" })).toBeVisible();
  await expect(page.getByRole("link", { name: /admin|yönetim paneli/i })).toHaveCount(0);
});

test("blog konu filtreleri yalnız ilgili yazıları gösterir", async ({ page }) => {
  await page.goto("/blog");
  await page.getByRole("button", { name: "Evde Destek" }).click();

  await expect(page).toHaveURL(/\/blog\?konu=evde-destek$/);
  await expect(page.getByRole("heading", { name: "Evde Destekleyici Rutinler Oluşturmak" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Evde Görsel Rutin Kartları Nasıl Kullanılır?" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Otizm Hakkında Bilinmesi Gerekenler" })).toHaveCount(0);

  await page.getByRole("button", { name: "Tüm yazılar" }).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole("heading", { name: "Otizm Hakkında Bilinmesi Gerekenler" })).toBeVisible();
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

test("hizmet detayları mobilde açıklayıcı içerik ve görünür dönüş yolu sunar", async ({ page }) => {
  const serviceRoutes = [
    "/hizmetler/fizik-tedavi",
    "/hizmetler/otizm-destek-egitimi",
    "/hizmetler/zihinsel-yetersizlik-destek-egitimi",
    "/hizmetler/ozel-egitim",
  ];

  await page.setViewportSize({ width: 320, height: 568 });
  for (const route of serviceRoutes) {
    await page.goto(route);

    const backLink = page.getByRole("button", { name: /Önceki sayfaya dön/ });
    await expect(backLink).toBeVisible();
    await expect(backLink).toHaveText("Tüm hizmetlere dön");
    await expect(page.getByText("Hizmet alanı", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Bu sayfadaki bilgiler genel bilgilendirme amacı taşır.", { exact: false })).toHaveCount(0);
    await expect(page.getByTestId("service-detail-content").locator("p")).toHaveCount(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test("ana sayfa yalnız gerçek görseli bulunan galeri albümünü ilgili bölüme yönlendirir", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const rejectCookies = page.getByRole("button", { name: "Reddet" });
  if (await rejectCookies.isVisible()) await rejectCookies.click();

  const albums = page.getByTestId("home-gallery-albums");
  const albumLinks = albums.getByRole("link");
  await expect(albumLinks).toHaveCount(1);
  await expect(albumLinks.nth(0)).toHaveAttribute("href", "/galeri#album-etkinlik");
  expect(await albums.evaluate((element) => getComputedStyle(element).scrollSnapType)).toContain("x");
  expect(await albums.evaluate((element) => getComputedStyle(element).touchAction)).toBe("auto");
  await expect(albums.locator(".gallery-album-swipe-hint")).toHaveCount(0);

  await albumLinks.nth(0).click();
  await expect(page).toHaveURL(/\/galeri#album-etkinlik$/);
  const targetAlbum = page.locator("#album-etkinlik");
  await expect(targetAlbum).toBeInViewport();
  const [targetBox, headerBox] = await Promise.all([targetAlbum.boundingBox(), page.locator("header").boundingBox()]);
  expect(targetBox).not.toBeNull();
  expect(headerBox).not.toBeNull();
  expect(targetBox!.y).toBeGreaterThanOrEqual(headerBox!.y + headerBox!.height);

});

test("hero slaytları mobilde sabit kalır ve iletişim kontrolleri çakışmaz", async ({ page }) => {
  test.setTimeout(60_000);
  const viewports = [
    { width: 320, height: 568 },
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 430, height: 900 },
    { width: 600, height: 900 },
    { width: 767, height: 900 },
    { width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const rejectCookies = page.getByRole("button", { name: "Reddet" });
    if (await rejectCookies.isVisible()) await rejectCookies.click();
    const hero = page.getByRole("region", { name: "Öne çıkan bilgiler" });
    const callLink = hero.getByRole("link", { name: /Hemen Arayın/ });
    const whatsappLink = hero.getByRole("link", { name: "WhatsApp" });
    await expect(callLink).toHaveAttribute("href", "tel:+903582127999");

    if (viewport.width < 768) {
      const visualBox = await hero.getByTestId("hero-visual").boundingBox();
      const copyBox = await hero.locator("#hero-slide-panel").boundingBox();
      const callBox = await callLink.boundingBox();
      const whatsappBox = await whatsappLink.boundingBox();
      const controlsBox = await hero.getByRole("tablist", { name: "Hero slaytları" }).boundingBox();
      expect(visualBox).not.toBeNull();
      expect(copyBox).not.toBeNull();
      expect(callBox).not.toBeNull();
      expect(whatsappBox).not.toBeNull();
      expect(controlsBox).not.toBeNull();
      expect(visualBox!.y + visualBox!.height).toBeLessThanOrEqual(copyBox!.y);
      expect(copyBox!.y + copyBox!.height).toBeLessThanOrEqual(callBox!.y);
      expect(callBox!.y + callBox!.height).toBeLessThanOrEqual(controlsBox!.y);
      expect(callBox!.x).toBeGreaterThanOrEqual(0);
      expect(callBox!.x + callBox!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(whatsappBox!.x).toBeGreaterThanOrEqual(0);
      expect(whatsappBox!.x + whatsappBox!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(visualBox!.x).toBeLessThanOrEqual(1);
      expect(visualBox!.width).toBeGreaterThanOrEqual(viewport.width - 1);
      expect(visualBox!.height / visualBox!.width).toBeGreaterThan(0.7);
      expect(visualBox!.height / visualBox!.width).toBeLessThan(0.8);
    }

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

    expect(Math.max(...measurements.map(({ height }) => height)) - Math.min(...measurements.map(({ height }) => height))).toBeLessThanOrEqual(12);
    expect(Math.max(...measurements.map(({ ctaTop }) => ctaTop)) - Math.min(...measurements.map(({ ctaTop }) => ctaTop))).toBeLessThanOrEqual(12);

    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test("hero ilerleme göstergesi dolar, otomatik geçiş ve azaltılmış hareket tercihi çalışır", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Öne çıkan bilgiler" });
  const firstTab = hero.getByRole("tab", { name: "1. slaytı göster" });
  await expect(hero.getByRole("button", { name: /Slaytları (duraklat|devam ettir)/ })).toHaveCount(0);
  await expect(firstTab.locator(".hero-progress")).toHaveCSS("animation-name", "hero-progress");
  await page.waitForTimeout(7200);
  await expect(hero.getByRole("tab", { name: "2. slaytı göster" })).toHaveAttribute("aria-selected", "true");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await page.waitForTimeout(7200);
  await expect(hero.getByRole("tab", { name: "1. slaytı göster" })).toHaveAttribute("aria-selected", "true");
});

test("mobil ilk adımlar alanı kaydırmayla frame içinde ilerler", async ({ page }) => {
  for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 767, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const section = page.locator("#ilk-adimlar");
    const track = page.getByTestId("mobile-first-steps-story-track");
    const story = page.getByTestId("mobile-first-steps-story");
    await track.evaluate((element) => window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY }));
    await expect(story).toHaveAttribute("data-active-step", "1");

    const setStoryProgress = async (progress: number) => {
      await track.evaluate((element, nextProgress) => {
        const start = element.getBoundingClientRect().top + window.scrollY;
        const distance = element.getBoundingClientRect().height - window.innerHeight;
        window.scrollTo({ top: start + distance * nextProgress });
      }, progress);
    };

    await setStoryProgress(0.32);
    await expect(story).toHaveAttribute("data-active-step", "2");
    await setStoryProgress(0.58);
    await expect(story).toHaveAttribute("data-active-step", "3");
    await setStoryProgress(0.82);
    await expect(story).toHaveAttribute("data-active-step", "4");
    await setStoryProgress(0.1);
    await expect(story).toHaveAttribute("data-active-step", "1");

    const frameBox = await story.boundingBox();
    const activeCard = story.getByTestId("mobile-first-steps-story-card");
    await expect(activeCard).toBeVisible();
    const cardBox = await activeCard.boundingBox();
    expect(frameBox).not.toBeNull();
    expect(cardBox).not.toBeNull();
    expect(cardBox!.y).toBeGreaterThanOrEqual(frameBox!.y);
    expect(cardBox!.y + cardBox!.height).toBeLessThanOrEqual(frameBox!.y + frameBox!.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await expect(section.locator("ol.sr-only li")).toHaveCount(4);
  }
});

test("yayınlanmış gerçek kadro üyesi yokken sahte profil gösterilmez", async ({ page }) => {
  for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 767, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("region", { name: "Kadromuz" })).toHaveCount(0);
    await expect(page.getByText("Ayşe Demir", { exact: true })).toHaveCount(0);
    await expect(page.getByText("Emre Kaya", { exact: true })).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test("kadromuz sayfası yayınlanmış üye olmadığında güvenli boş durumu gösterir", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/kadromuz");
  await expect(page.getByText("Kadro bilgileri kurum yetkilileri tarafından güncellenmektedir.").first()).toBeVisible();
  await expect(page.getByText("Ayşe Demir", { exact: true })).toHaveCount(0);
});

test("ilk adımlar masaüstü düzenini ve azaltılmış hareket geri dönüşünü korur", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/");
  await expect(page.getByTestId("mobile-first-steps-story-track")).toBeHidden();
  await expect(page.getByTestId("first-steps-desktop-list").locator("article")).toHaveCount(4);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByTestId("mobile-first-steps-story-track")).toHaveCount(0);
  await expect(page.getByTestId("mobile-first-steps-static").locator("article")).toHaveCount(4);
});

test("robots ve llms metinleri botlar için erişilebilirdir", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(robots.headers()["content-type"]).toContain("text/plain");
  expect(await robots.text()).toContain("Sitemap: https://buyukadimrehabilitasyon.com/sitemap.xml");

  const llms = await request.get("/llms.txt");
  expect(llms.status()).toBe(200);
  expect(llms.headers()["content-type"]).toContain("text/plain");
  expect(await llms.text()).toContain("# Özel Büyük Adım Eğitim ve Rehabilitasyon Merkezi");
});

test("mobil hızlı iletişim çubuğu doğru aksiyonları ve breakpoint davranışını korur", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const quickContact = page.getByTestId("mobile-contact-bar");
  await expect(quickContact).toHaveAttribute("data-ready", "true");
  await expect(quickContact).toHaveAttribute("aria-hidden", "true");
  await expect(quickContact.locator("a").first()).toHaveAttribute("tabindex", "-1");
  await page.getByRole("region", { name: "Öne çıkan bilgiler" }).evaluate((hero) => {
    window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 1 });
  });
  await expect(quickContact).toHaveAttribute("aria-hidden", "false");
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

  await page.goto("/galeri");
  await expect(quickContact).toHaveAttribute("aria-hidden", "false");
  await expect(quickContact).toBeVisible();

  await page.setViewportSize({ width: 768, height: 900 });
  await expect(quickContact).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Ana menü" })).toBeVisible();
});

test("ana sayfa hızlı iletişim çubuğu azaltılmış harekette animasyonsuz açılır", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const quickContact = page.getByTestId("mobile-contact-bar");
  await expect(quickContact).toHaveAttribute("data-ready", "true");
  await page.getByRole("region", { name: "Öne çıkan bilgiler" }).evaluate((hero) => {
    window.scrollTo({ top: hero.getBoundingClientRect().bottom + window.scrollY + 1 });
  });
  await expect(quickContact).toHaveAttribute("aria-hidden", "false");
  await expect(quickContact).toHaveCSS("transition-property", "none");
});

test("galeri odağı modal içinde tutar ve açan karta geri verir", async ({ page }) => {
  await page.goto("/galeri");
  const opener = page.getByRole("button", { name: /Sanat ve etkinlik çalışmaları fotoğrafını büyüt/ });
  await opener.focus();
  await opener.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator(".page-shell")).toHaveAttribute("aria-hidden", "true");
  await expect(page.getByRole("button", { name: "Önceki fotoğraf" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Sonraki fotoğraf" })).toHaveCount(0);
  await expect(page.getByRole("dialog")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
});

test("iletişim formu alan doğrulamasını, telefon maskesini ve API kontrollerini uygular", async ({ page, request }) => {
  await page.goto("/iletisim");
  await page.getByRole("button", { name: "Reddet" }).click();
  await expect(page.getByRole("combobox", { name: "Konu" })).toHaveValue("");
  await expect(page.getByRole("combobox", { name: "Konu" }).locator("option").first()).toHaveText("Konu seçin");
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
  const crossSite = await request.post("/api/contact", { headers: { "Sec-Fetch-Site": "cross-site" }, data: validPayload });
  expect(crossSite.status()).toBe(403);
  const honeypot = await request.post("/api/contact", { data: { website: "spam.example" } });
  expect(honeypot.status()).toBe(200);
  const wrongContentType = await request.post("/api/contact", { headers: { "Content-Type": "text/plain" }, data: "test" });
  expect(wrongContentType.status()).toBe(415);
  const multipart = await request.post("/api/contact", { multipart: { fullName: "Ayşe Demir" } });
  expect(multipart.status()).toBe(415);
  const oversized = await request.post("/api/contact", { data: { message: "x".repeat(17_000) } });
  expect(oversized.status()).toBe(413);
  const strictPayload = await request.post("/api/contact", {
    data: {
      ...validPayload,
      message: "Merhaba",
      website: "",
      turnstileToken: "e2e-turnstile-token",
      submissionId: crypto.randomUUID(),
      admin: true,
    },
  });
  expect(strictPayload.status()).toBe(400);
});

test("iletişim formu eşzamanlı çift gönderimi istemcide engeller", async ({ page }) => {
  let requestCount = 0;
  await page.route("**/api/contact", async (route) => {
    requestCount += 1;
    await new Promise((resolve) => setTimeout(resolve, 250));
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true }) });
  });

  await page.goto("/iletisim");
  await page.getByRole("textbox", { name: "Ad Soyad" }).fill("Ayşe Demir");
  await page.getByRole("textbox", { name: "Telefon Numarası" }).fill("5380408420");
  await page.getByRole("combobox", { name: "Aranma Saati" }).selectOption({ index: 1 });
  await page.getByRole("combobox", { name: "Konu" }).selectOption({ index: 1 });
  await page.getByRole("checkbox", { name: /KVKK aydınlatma metnini/ }).check();
  const submit = page.getByRole("button", { name: "Mesajı gönder" });
  await expect(submit).toBeEnabled();

  await page.getByTestId("callback-form").locator("form").evaluate((form) => {
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });

  await expect(page.getByText(/alındı|başarıyla|teşekkür|ulaştı/i)).toBeVisible();
  expect(requestCount).toBe(1);
});

test("üretim güvenlik başlıkları dar kaynak politikası uygular", async ({ request }) => {
  const response = await request.get("/");
  expect(response.status()).toBe(200);
  expect(response.headers()["x-frame-options"]).toBe("DENY");
  expect(response.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response.headers()["cross-origin-opener-policy"]).toBe("same-origin");
  expect(response.headers()["strict-transport-security"]).toContain("max-age=31536000");
  const csp = response.headers()["content-security-policy"];
  expect(csp).toContain("script-src-attr 'none'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain("https://challenges.cloudflare.com");
  expect(csp).toContain("upgrade-insecure-requests");
  expect(csp).not.toContain("https://api.web3forms.com");
});

test("iletişim formu mobilde ekran dışına taşmaz", async ({ page }) => {
  for (const viewport of [{ width: 320, height: 568 }, { width: 360, height: 740 }, { width: 390, height: 844 }, { width: 767, height: 900 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/iletisim");

    const rejectCookies = page.getByRole("button", { name: "Reddet" });
    if (await rejectCookies.isVisible()) await rejectCookies.click();

    const form = page.getByTestId("callback-form");
    const formBox = await form.boundingBox();
    expect(formBox).not.toBeNull();
    expect(formBox!.x).toBeGreaterThanOrEqual(0);
    expect(formBox!.x + formBox!.width).toBeLessThanOrEqual(viewport.width + 1);

    const fields = await form.locator('input:not([type="hidden"]):not([name="website"]), textarea, select').evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, width: rect.width, right: rect.right };
      }),
    );
    expect(fields.every(({ x, width, right }) => x >= 0 && width > 0 && right <= viewport.width + 1)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  }
});

test("harici içerikler izin verilene kadar yüklenmez ve tercih kalıcıdır", async ({ page }) => {
  await page.goto("/iletisim");
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toHaveCount(0);
  await page.getByRole("button", { name: "Reddet" }).click();
  await page.getByRole("button", { name: "Haritayı etkinleştir" }).click();
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toBeVisible();
  await page.reload();
  await expect(page.locator('iframe[title="Özel Büyük Adım kurum konumu"]')).toBeVisible();
});

test("çerez paneli tüm ekranlarda kompakt kalır ve aksiyonları aynı sırada gösterir", async ({ page }) => {
  const storageKey = "buyuk-adim-cookie-preferences-v1";
  const viewports = [
    { width: 320, height: 700 },
    { width: 390, height: 844 },
    { width: 700, height: 900 },
    { width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate((key) => window.localStorage.removeItem(key), storageKey);
    await page.reload();

    const panel = page.locator('section[aria-labelledby="cookie-consent-heading"]');
    await expect(panel).toBeVisible();
    const actions = [
      page.getByRole("button", { name: "Reddet" }),
      page.getByRole("button", { name: "Tercihler", exact: true }),
      page.getByRole("button", { name: "İzin ver" }),
    ];
    const actionBoxes = await Promise.all(actions.map((action) => action.boundingBox()));
    expect(actionBoxes.every((box) => box && box.height >= 44)).toBe(true);
    expect(Math.max(...actionBoxes.map((box) => box!.y)) - Math.min(...actionBoxes.map((box) => box!.y))).toBeLessThanOrEqual(1);

    const panelBox = await panel.boundingBox();
    expect(panelBox).not.toBeNull();
    expect(panelBox!.x).toBeLessThanOrEqual(16);
    expect(viewport.width - panelBox!.x - panelBox!.width).toBeLessThanOrEqual(16);
    expect(panelBox!.height).toBeLessThanOrEqual(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);

    if (viewport.width < 768) {
      const quickBar = page.getByTestId("mobile-contact-bar");
      if (await quickBar.getAttribute("aria-hidden") === "false") {
        const quickBarBox = await quickBar.boundingBox();
        expect(quickBarBox).not.toBeNull();
        expect(panelBox!.y + panelBox!.height).toBeLessThanOrEqual(quickBarBox!.y);
      } else {
        await expect(quickBar).toHaveAttribute("aria-hidden", "true");
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Tercihler", exact: true }).click();
  const openPanel = page.locator('section[aria-labelledby="cookie-consent-heading"]');
  const openActions = [
    page.getByRole("button", { name: "Reddet" }),
    page.getByRole("button", { name: "Tercihleri kaydet" }),
    page.getByRole("button", { name: "İzin ver" }),
  ];
  const openActionBoxes = await Promise.all(openActions.map((action) => action.boundingBox()));
  expect(Math.max(...openActionBoxes.map((box) => box!.y)) - Math.min(...openActionBoxes.map((box) => box!.y))).toBeLessThanOrEqual(1);
  const openPanelBox = await openPanel.boundingBox();
  expect(openPanelBox).not.toBeNull();
  expect(openPanelBox!.height).toBeLessThanOrEqual(844 - 112);

  await page.getByRole("checkbox", { name: /Harici içerikler/ }).check();
  await page.getByRole("button", { name: "Tercihleri kaydet" }).click();
  await expect(openPanel).toBeHidden();
  await page.reload();
  await expect(openPanel).toBeHidden();
  expect(await page.evaluate((key) => window.localStorage.getItem(key), storageKey)).toBe("accepted");
});

test("bilinmeyen route özel 404 sayfasını döndürür", async ({ page }) => {
  const response = await page.goto("/bulunmayan-sayfa");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Bu sayfayı bulamadık." })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
