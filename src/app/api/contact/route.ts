import { NextResponse, type NextRequest } from "next/server";

const callTimes = new Set([
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
]);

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

function text(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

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

  if (text(payload.website, 120)) {
    return NextResponse.json({ success: true });
  }

  const fullName = text(payload.fullName, 80);
  const email = text(payload.email, 120);
  const phone = text(payload.phone, 20);
  const callTime = text(payload.callTime, 20);
  const topic = text(payload.topic, 100);
  const message = text(payload.message, 1200);
  const normalizedPhone = phone.replace(/[^\d+]/g, "");

  const invalid =
    fullName.length < 2 ||
    (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    !/^(?:\+?90|0)?5\d{9}$/.test(normalizedPhone) ||
    !callTimes.has(callTime) ||
    topic.length < 2 ||
    payload.privacyNoticeAcknowledged !== true;

  if (invalid) {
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
        subject: "Web sitesi - Yeni geri dönüş talebi",
        from_name: "Özel Büyük Adım Web Sitesi",
        "Ad Soyad": fullName,
        Eposta: email || "Belirtilmedi",
        Telefon: phone,
        "Aranma Saati": callTime,
        Konu: topic,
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
