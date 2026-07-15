import type { Metadata } from "next";
import { CallbackForm } from "@/components/blocks/callback-form";
import { PageIntro } from "@/components/blocks/page-intro";
import { ConsentEmbed } from "@/components/privacy/consent-embed";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "İletişim",
  description: "Özel Büyük Adım iletişim bilgileri, mesaj formu, WhatsApp, telefon, çalışma saatleri ve Amasya konum bilgisi.",
  path: "/iletisim",
});

const contactItems = [
  { icon: "phone" as const, title: "Telefon", text: siteConfig.phoneDisplay, href: siteConfig.phoneHref },
  { icon: "whatsapp" as const, title: "WhatsApp", text: siteConfig.whatsappDisplay, href: siteConfig.whatsappHref },
  { icon: "mail" as const, title: "E-posta", text: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: "map" as const, title: "Adres", text: siteConfig.address, href: siteConfig.mapsHref },
  { icon: "clock" as const, title: "Çalışma saatleri", text: siteConfig.workingHours },
];

export default function ContactPage() {
  const isFormEnabled = Boolean(process.env.WEB3FORMS_ACCESS_KEY);

  return (
    <>
      <PageIntro
        eyebrow="İletişim"
        title="İlk adımı birlikte atalım."
        description="Mesaj bırakın ya da size uygun iletişim kanalından bize ulaşın. Sorularınızı dinleyip ihtiyaçlarınıza göre bilgi verelim."
      />

      <section className="container-page section-space grid gap-10 lg:grid-cols-[minmax(18rem,.72fr)_minmax(0,1.28fr)] lg:items-start lg:gap-14">
        <aside aria-labelledby="contact-options-heading">
          <p className="eyebrow">Doğrudan iletişim</p>
          <h2 id="contact-options-heading" className="mt-4 max-w-[18rem] text-2xl font-extrabold tracking-[-0.045em] text-ink sm:max-w-md sm:text-4xl">
            Size uygun kanaldan ulaşın.
          </h2>
          <p className="mt-4 max-w-md text-base leading-7 text-ink-soft">
            Kurum ziyareti, değerlendirme süreci ve eğitim programları hakkındaki sorularınız için buradayız.
          </p>

          <div className="mt-8 divide-y divide-line border-y border-line">
            {contactItems.map((item) => {
              const href = "href" in item ? item.href : undefined;
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky text-brand">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-extrabold uppercase tracking-[.11em] text-brand">{item.title}</span>
                    <span className="mt-1 block break-words text-sm font-bold leading-6 text-ink">{item.text}</span>
                  </span>
                  {href ? <Icon name="arrow" className="ml-auto mt-3 h-4 w-4 shrink-0 text-brand" /> : null}
                </>
              );

              return href ? (
                <a
                  key={item.title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="focus-ring flex min-w-0 gap-4 py-5 transition-colors hover:text-brand"
                >
                  {content}
                </a>
              ) : (
                <div key={item.title} className="flex min-w-0 gap-4 py-5">{content}</div>
              );
            })}
          </div>

        </aside>

        <CallbackForm kvkkNoticeUrl="/kvkk-aydinlatma-metni" enabled={isFormEnabled} />

        <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 lg:col-span-2">
          <div className="relative overflow-hidden rounded-xl">
            <ConsentEmbed
              kind="map"
              title="Özel Büyük Adım kurum konumu"
              src={siteConfig.mapsEmbedHref}
              className="h-80 w-full sm:h-[26rem]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6">
            <div className="min-w-0">
              <span className="eyebrow">Kurum konumu</span>
              <p className="mt-2 text-lg font-extrabold text-ink">{siteConfig.name}</p>
              <p className="mt-1 text-sm leading-6 text-ink-soft">{siteConfig.address}</p>
            </div>
            <ButtonLink href={siteConfig.mapsHref} target="_blank" variant="secondary" icon>
              Yol tarifi al
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
