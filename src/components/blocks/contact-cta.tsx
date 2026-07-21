import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function ContactCta({ compact = false }: { compact?: boolean }) {
  const settings = await getSiteSettings();
  return (
    <section className={compact ? "" : "container-page py-2"}>
      <div className="relative overflow-hidden rounded-[2rem] bg-brand px-4 py-4 text-white sm:px-10">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[2rem] border-white/10" />
        <div className="absolute bottom-0 left-[55%] h-24 w-40 dot-grid opacity-30" />
        <div className="relative grid items-center gap-4 min-[900px]:grid-cols-[minmax(0,1fr)_auto] min-[900px]:gap-8">
          <div className="self-center">
            <h2 className="heading-section max-w-xl min-[900px]:text-[2.5rem] xl:max-w-none xl:whitespace-nowrap xl:text-[3.35rem]">{settings.globalCta.title}</h2>
          </div>
          <div className="flex flex-nowrap items-center self-center gap-2 sm:gap-3">
            <ButtonLink href={settings.phoneHref || "/iletisim"} variant="light" icon className="min-h-11 min-w-0 flex-1 gap-1 whitespace-nowrap px-2 text-[0.625rem] sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm">{settings.globalCta.phoneLabel}</ButtonLink>
            <a href="/iletisim" className="focus-ring inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-white/35 px-2 text-[0.625rem] font-extrabold text-white transition hover:bg-white/10 sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm"><Icon name="phone" className="h-3 w-3 sm:h-4 sm:w-4" />{settings.globalCta.callbackLabel}</a>
            {settings.whatsappHref ? <a href={settings.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_20px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] sm:h-12 sm:w-12" aria-label={settings.globalCta.whatsappLabel} title="WhatsApp"><Icon name="whatsapp" className="h-4 w-4 sm:h-5 sm:w-5" /></a> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
