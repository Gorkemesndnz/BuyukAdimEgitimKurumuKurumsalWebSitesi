import { ButtonLink } from "@/components/ui/button-link";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import { homeTeamProfiles } from "@/data/home-team";

export function HomeTeamPreviewSection() {
  return (
    <section className="bg-sky" aria-label="Kadromuz">
      <div className="container-page grid gap-10 py-14 sm:py-16 xl:grid-cols-[minmax(20rem,.62fr)_minmax(0,1.38fr)] xl:items-start xl:gap-12">
        <SectionHeading
          eyebrow="Kadromuz"
          title="Her adımda aynı hedef için çalışan bir ekip."
          description="Temsili ekip profilleri üzerinden, sayfadaki kişi kartlarının yerleşimini ve içerik hiyerarşisini inceleyin."
        >
          <ButtonLink href="/kadromuz" variant="secondary" icon>
            Tüm kadromuz
          </ButtonLink>
        </SectionHeading>
        <AnimatedTestimonials testimonials={homeTeamProfiles} autoplay className="xl:mt-0" />
      </div>
    </section>
  );
}
