"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { formatTurkishMobile, type ContactFormErrors, type ContactFormField, type ContactFormValues, validateContactForm } from "@/lib/contact-validation";
import { Icon } from "@/components/ui/icon";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { BrandLoader } from "@/components/feedback/brand-loader";
import { TurnstileWidget } from "@/components/security/turnstile-widget";
import type { ContactPageContent } from "@/sanity/lib/page-content";

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const inputClassName = "min-h-12 w-full rounded-[calc(0.75rem-1px)] border-0 bg-white px-4 text-sm font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-soft/55 disabled:cursor-not-allowed disabled:bg-sky/40";

function FieldBorder({ children }: { children: ReactNode }) {
  return <HoverBorderGradient containerClassName="min-w-0 w-full" className="min-w-0 w-full">{children}</HoverBorderGradient>;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="mt-2 text-xs font-bold text-red-700" role="alert">{message}</p> : null;
}

function valuesFromForm(form: HTMLFormElement): ContactFormValues {
  const formData = new FormData(form);
  return {
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    callTime: String(formData.get("callTime") ?? ""),
    topic: String(formData.get("topic") ?? ""),
    privacyNoticeAcknowledged: formData.get("privacyNoticeAcknowledged") === "on",
  };
}

export function CallbackForm({ kvkkNoticeUrl, enabled, content, workingHours, turnstileSiteKey }: { kvkkNoticeUrl: string; enabled: boolean; content: ContactPageContent; workingHours: string; turnstileSiteKey: string }) {
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [fieldErrors, setFieldErrors] = useState<ContactFormErrors>({});
  const [phone, setPhone] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const submitLockRef = useRef(false);
  const submissionIdRef = useRef("");
  const isSubmitting = status.state === "submitting";
  const isDisabled = isSubmitting || !enabled || !turnstileToken;

  function validateField(field: ContactFormField, form: HTMLFormElement) {
    const error = validateContactForm(valuesFromForm(form), {callTimes: content.callTimeOptions, topics: content.topicOptions})[field];
    setFieldErrors((current) => ({ ...current, [field]: error }));
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    setPhone(formatTurkishMobile(event.target.value));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLockRef.current) return;
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (!navigator.onLine) {
      setStatus({ state: "error", message: "İnternet bağlantınız yok. Bilgileriniz kaydedilmedi; bağlantı geldikten sonra yeniden gönderebilirsiniz." });
      return;
    }

    if (formData.get("website")) {
      form.reset();
      setPhone("");
      setFieldErrors({});
      setStatus({ state: "success", message: content.successMessage });
      return;
    }

    const values = valuesFromForm(form);
    const errors = validateContactForm(values, {callTimes: content.callTimeOptions, topics: content.topicOptions});
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      const firstInvalidField = Object.keys(errors)[0] as ContactFormField;
      (form.elements.namedItem(firstInvalidField) as HTMLElement | null)?.focus();
      return;
    }

    if (!turnstileToken) {
      setStatus({ state: "error", message: "Güvenlik doğrulamasının tamamlanmasını bekleyin ve tekrar deneyin." });
      return;
    }

    submitLockRef.current = true;
    setFieldErrors({});
    setStatus({ state: "submitting" });
    submissionIdRef.current ||= crypto.randomUUID();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          message: formData.get("message"),
          website: formData.get("website"),
          turnstileToken,
          submissionId: submissionIdRef.current,
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Form gönderilemedi.");

      form.reset();
      setPhone("");
      submissionIdRef.current = "";
      setStatus({ state: "success", message: content.successMessage });
    } catch {
      setStatus({ state: "error", message: content.errorMessage });
    } finally {
      submitLockRef.current = false;
      setTurnstileToken("");
      setTurnstileResetKey((current) => current + 1);
    }
  }

  return (
    <div data-testid="callback-form" className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_20px_55px_rgba(0,93,115,0.08)]">
      <div className="border-b border-line bg-sky/65 px-5 py-4 sm:px-6 sm:py-5">
        <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-brand">{content.formEyebrow}</span>
        <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">{content.formTitle}</h2>
        <p className="mt-1 text-xs leading-5 text-ink-soft sm:text-sm">{content.formDescription}</p>
      </div>

      <form className="grid min-w-0 grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-8" noValidate onSubmit={handleSubmit}>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Web sitesi</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor="full-name" className="mb-2 block text-sm font-extrabold text-ink">Ad Soyad <span className="text-brand" aria-hidden="true">*</span></label>
          <FieldBorder><input id="full-name" name="fullName" type="text" autoComplete="name" maxLength={80} placeholder="Adınız ve soyadınız" className={inputClassName} disabled={isDisabled} required aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? "full-name-error" : undefined} onBlur={(event) => validateField("fullName", event.currentTarget.form!)} /></FieldBorder>
          <FieldError id="full-name-error" message={fieldErrors.fullName} />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-extrabold text-ink">E-posta Adresi <span className="font-semibold text-ink-soft">(isteğe bağlı)</span></label>
          <FieldBorder><input id="email" name="email" type="email" autoComplete="email" maxLength={120} placeholder="ornek@eposta.com" className={inputClassName} disabled={isDisabled} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "email-error" : undefined} onBlur={(event) => validateField("email", event.currentTarget.form!)} /></FieldBorder>
          <FieldError id="email-error" message={fieldErrors.email} />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-extrabold text-ink">Telefon Numarası <span className="text-brand" aria-hidden="true">*</span></label>
          <FieldBorder><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} placeholder="+90 538 040 84 20" className={inputClassName} disabled={isDisabled} required value={phone} aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "phone-error" : undefined} onChange={handlePhoneChange} onBlur={(event) => validateField("phone", event.currentTarget.form!)} /></FieldBorder>
          <FieldError id="phone-error" message={fieldErrors.phone} />
        </div>

        <div>
          <label htmlFor="call-time" className="mb-2 block text-sm font-extrabold text-ink">Aranma Saati <span className="text-brand" aria-hidden="true">*</span></label>
          <FieldBorder><select id="call-time" name="callTime" defaultValue="" className={inputClassName} disabled={isDisabled} required aria-invalid={Boolean(fieldErrors.callTime)} aria-describedby={fieldErrors.callTime ? "call-time-error" : undefined} onBlur={(event) => validateField("callTime", event.currentTarget.form!)}>
            <option value="" disabled>Saat aralığı seçin</option>
            {content.callTimeOptions.map((time) => <option key={time} value={time}>{time}</option>)}
          </select></FieldBorder>
          <FieldError id="call-time-error" message={fieldErrors.callTime} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="topic" className="mb-2 block text-sm font-extrabold text-ink">Konu <span className="text-brand" aria-hidden="true">*</span></label>
          <FieldBorder><select id="topic" name="topic" defaultValue="" className={inputClassName} disabled={isDisabled} required aria-invalid={Boolean(fieldErrors.topic)} aria-describedby={fieldErrors.topic ? "topic-error" : undefined} onBlur={(event) => validateField("topic", event.currentTarget.form!)}><option value="" disabled>Konu seçin</option>{content.topicOptions.map((topic) => <option key={topic} value={topic}>{topic}</option>)}<option value="Diğer">Diğer</option></select></FieldBorder>
          <FieldError id="topic-error" message={fieldErrors.topic} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-extrabold text-ink">Mesajınız <span className="font-semibold text-ink-soft">(isteğe bağlı)</span></label>
          <FieldBorder><textarea id="message" name="message" rows={5} maxLength={1200} placeholder="Size nasıl yardımcı olabileceğimizi kısaca paylaşın." className={`${inputClassName} min-h-32 resize-y py-3 leading-6`} disabled={isDisabled} /></FieldBorder>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-2 flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-sky/35 p-4 text-xs leading-5 text-ink-soft">
            <input name="privacyNoticeAcknowledged" type="checkbox" className="mt-0.5 h-4 w-4 shrink-0 accent-brand" disabled={isDisabled} required aria-invalid={Boolean(fieldErrors.privacyNoticeAcknowledged)} aria-describedby={fieldErrors.privacyNoticeAcknowledged ? "privacy-notice-error" : undefined} onChange={(event) => validateField("privacyNoticeAcknowledged", event.currentTarget.form!)} />
            <span><a href={kvkkNoticeUrl} className="font-extrabold text-brand underline underline-offset-2">KVKK aydınlatma metnini</a>{" "}okudum ve kişisel verilerimin iletişim talebimin yanıtlanması amacıyla işleneceği konusunda bilgi edindim.</span>
          </label>
          <FieldError id="privacy-notice-error" message={fieldErrors.privacyNoticeAcknowledged} />

          {enabled ? <div className="mb-4"><TurnstileWidget siteKey={turnstileSiteKey} resetKey={turnstileResetKey} onTokenChange={setTurnstileToken} /></div> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="submit" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-extrabold text-white shadow-[0_12px_24px_rgba(0,122,146,0.22)] transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70" disabled={isDisabled}>
              {isSubmitting ? <BrandLoader variant="inline" message="Gönderiliyor…" /> : <>Mesajı gönder<Icon name="arrow" className="h-4 w-4" /></>}
            </button>
            <p className="text-xs font-bold text-ink-soft">Çalışma saatleri: {workingHours}</p>
          </div>

          {status.state === "success" ? <div className="mt-5 rounded-xl border border-brand/15 bg-mint px-4 py-3 text-sm font-bold text-ink" role="status" aria-live="polite">{status.message}</div> : null}
          {status.state === "error" ? <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-800" role="alert" aria-live="assertive">{status.message}</div> : null}
          {!enabled ? <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-bold text-amber-900" role="status">{content.disabledMessage}</div> : null}
        </div>
      </form>
    </div>
  );
}
