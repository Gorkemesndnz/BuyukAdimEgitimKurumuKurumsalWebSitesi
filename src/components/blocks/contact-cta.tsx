import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";

export function ContactCta({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "container-page py-3 sm:py-4"}>
      <div className="relative overflow-hidden rounded-[2rem] bg-brand px-4 py-4 text-white sm:px-10 sm:py-5">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[2rem] border-white/10" />
        <div className="absolute bottom-0 left-[55%] h-24 w-40 dot-grid opacity-30" />
        <div className="relative grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow text-white before:bg-white">Birlikte konuşalım</span>
            <h2 className="heading-section mt-3 max-w-xl">Sorularınız için yanınızdayız.</h2>
            <p className="mt-3 max-w-2xl text-white">Telefonla arayın, WhatsApp&apos;tan yazın veya uygun olduğunuzda sizi aramamızı isteyin.</p>
          </div>
          <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
            <ButtonLink href={siteConfig.phoneHref} variant="light" icon className="min-h-11 min-w-0 flex-1 gap-1 whitespace-nowrap px-2 text-[0.625rem] sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm">Hemen Arayın</ButtonLink>
            <a href="/iletisim" className="focus-ring inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-white/35 px-2 text-[0.625rem] font-extrabold text-white transition hover:bg-white/10 sm:min-h-12 sm:gap-2 sm:px-5 sm:text-sm"><Icon name="phone" className="h-3 w-3 sm:h-4 sm:w-4" />Sizi Arayalım</a>
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_20px_rgba(37,211,102,0.28)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] sm:h-12 sm:w-12" aria-label="WhatsApp üzerinden iletişim" title="WhatsApp"><Icon name="whatsapp" className="h-4 w-4 sm:h-5 sm:w-5" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
