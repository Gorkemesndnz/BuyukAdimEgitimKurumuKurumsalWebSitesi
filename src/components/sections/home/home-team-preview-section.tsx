import { ButtonLink } from "@/components/ui/button-link";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SectionContent, TeamMemberSummary } from "@/sanity/lib/marketing";

export function HomeTeamPreviewSection({copy, buttonLabel, members}: {copy: SectionContent; buttonLabel: string; members: TeamMemberSummary[]}) {
  if (!members.length) return null;
  const profiles = members.map((member) => ({id: member.id, name: member.name, designation: member.title, quote: member.bio, initials: member.initials, specialties: member.specialties, src: member.image}));
  return (
    <section className="bg-sky" aria-label="Kadromuz">
      <div className="container-page grid gap-10 py-14 sm:py-16 xl:grid-cols-[minmax(20rem,.62fr)_minmax(0,1.38fr)] xl:items-start xl:gap-12">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        >
          <ButtonLink href="/kadromuz" variant="secondary" icon>
            {buttonLabel}
          </ButtonLink>
        </SectionHeading>
        <AnimatedTestimonials testimonials={profiles} autoplay className="xl:mt-0" />
      </div>
    </section>
  );
}
