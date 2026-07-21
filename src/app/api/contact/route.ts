import { NextResponse, type NextRequest } from "next/server";
import { formatTurkishMobile, normalizeText, type ContactFormValues, validateContactForm } from "@/lib/contact-validation";
import { getFreshContactPageContent } from "@/sanity/lib/page-content";
import { getFreshSiteSettings } from "@/sanity/lib/settings";

type ContactPayload = {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  callTime?: unknown;
  topic?: unknown;
  message?: unknown;
  privacyNoticeAcknowledged?: unknown;
  website?: unknown;
};

export async function POST(request: NextRequest) {
  if (request.headers.get("content-type")?.split(";", 1)[0] !== "application/json") {
    return NextResponse.json({ message: "Geçersiz istek." }, { status: 415 });
  }

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ message: "Geçersiz istek kaynağı." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return NextResponse.json({ message: "İstek çok büyük." }, { status: 413 });
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Form verisi okunamadı." }, { status: 400 });
  }

  if (normalizeText(payload.website, 120)) {
    return NextResponse.json({ success: true });
  }

  const values: ContactFormValues = {
    fullName: normalizeText(payload.fullName, 80),
    email: normalizeText(payload.email, 120),
    phone: normalizeText(payload.phone, 20),
    callTime: normalizeText(payload.callTime, 20),
    topic: normalizeText(payload.topic, 100),
    privacyNoticeAcknowledged: payload.privacyNoticeAcknowledged === true,
  };
  const message = normalizeText(payload.message, 1200);

  const [contactPage, siteSettings] = await Promise.all([getFreshContactPageContent(), getFreshSiteSettings()]);

  if (Object.keys(validateContactForm(values, {callTimes: contactPage.callTimeOptions, topics: contactPage.topicOptions})).length > 0) {
    return NextResponse.json({ message: "Lütfen form alanlarını kontrol edin." }, { status: 400 });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json({ message: "Form şu anda kullanılamıyor." }, { status: 503 });
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: contactPage.emailSubject,
        from_name: `${siteSettings.name} Web Sitesi`,
        email: values.email || undefined,
        "Ad Soyad": values.fullName,
        Telefon: formatTurkishMobile(values.phone),
        "Aranma Saati": values.callTime,
        Konu: values.topic,
        Mesaj: message || "Belirtilmedi",
      }),
      cache: "no-store",
    });
    const result = (await response.json()) as { success?: boolean };

    if (!response.ok || !result.success) throw new Error("Provider rejected request");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ message: "Talebiniz gönderilemedi. Lütfen tekrar deneyin." }, { status: 502 });
  }
}
