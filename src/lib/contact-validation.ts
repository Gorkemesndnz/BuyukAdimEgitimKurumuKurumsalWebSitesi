export const callTimes = [
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
  "16:00 - 17:00",
] as const;

export type ContactFormValues = {
  fullName: string;
  email: string;
  phone: string;
  callTime: string;
  topic: string;
  privacyNoticeAcknowledged: boolean;
};

export type ContactFormField = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;
export type ContactFormOptions = {callTimes?: readonly string[]; topics?: readonly string[]};

const namePartPattern = /^[\p{L}]{2,}(?:['’\-][\p{L}]{2,})*$/u;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value
      .normalize("NFKC")
      .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, maxLength)
    : "";
}

export function normalizeTurkishMobile(value: string) {
  let digits = value.replace(/\D/g, "");

  if (digits.startsWith("9090")) digits = digits.slice(4);
  else if (digits.startsWith("90")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = digits.slice(1);

  return digits.slice(0, 10);
}

export function formatTurkishMobile(value: string) {
  const digits = normalizeTurkishMobile(value);
  if (!digits) return "";

  const groups = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)].filter(Boolean);
  return `+90 ${groups.join(" ")}`;
}

export function isValidTurkishMobile(value: string) {
  return /^5\d{9}$/.test(normalizeTurkishMobile(value));
}

export function validateContactForm(values: ContactFormValues, options: ContactFormOptions = {}): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const fullName = normalizeText(values.fullName, 80);
  const email = normalizeText(values.email, 120);
  const topic = normalizeText(values.topic, 100);

  const nameParts = fullName.split(" ").filter(Boolean);
  if (nameParts.length < 2 || !nameParts.every((part) => namePartPattern.test(part))) {
    errors.fullName = "Lütfen adınızı ve soyadınızı girin.";
  }

  if (email && !emailPattern.test(email)) {
    errors.email = "Geçerli bir e-posta adresi girin.";
  }

  if (!isValidTurkishMobile(values.phone)) {
    errors.phone = "Geçerli bir Türkiye cep telefonu numarası girin.";
  }

  const validCallTimes = options.callTimes?.length ? options.callTimes : callTimes;
  if (!validCallTimes.includes(values.callTime)) {
    errors.callTime = "Lütfen aranmak istediğiniz saat aralığını seçin.";
  }

  if (topic.length < 2) {
    errors.topic = "Lütfen en az iki karakterlik bir konu girin.";
  } else if (options.topics?.length && !options.topics.includes(topic) && topic !== "Diğer") {
    errors.topic = "Lütfen listeden geçerli bir konu seçin.";
  }

  if (!values.privacyNoticeAcknowledged) {
    errors.privacyNoticeAcknowledged = "Devam etmek için KVKK aydınlatma metnini onaylayın.";
  }

  return errors;
}
