import { siteConfig } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";

export function ContactCta({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "container-page section-space"}>
      <div className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full border-[2rem] border-white/10" />
        <div className="absolute bottom-0 left-[55%] h-24 w-40 dot-grid opacity-30" />
        <div className="relative grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="eyebrow text-white before:bg-white">Birlikte konuşalım</span>
            <h2 className="mt-4 max-w-xl text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">Sorularınız için yanınızdayız.</h2>
            <p className="mt-4 max-w-2xl text-white/82">Telefonla arayın, WhatsApp&apos;tan yazın veya uygun olduğunuzda sizi aramamızı isteyin.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={siteConfig.phoneHref} variant="light" icon>Hemen Arayın</ButtonLink>
            <a href={siteConfig.callbackWhatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-5 text-sm font-extrabold text-white hover:bg-white/10"><Icon name="phone" className="h-4 w-4" />Sizi Arayalım</a>
          </div>
        </div>
      </div>
    </section>
  );
}
