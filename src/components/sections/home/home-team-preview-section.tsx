import { TeamCard } from "@/components/blocks/team-card";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { teamMembers } from "@/data/content";

export function HomeTeamPreviewSection() {
  const management = teamMembers
    .filter((member) => member.category === "Yönetim Kadromuz")
    .slice(0, 2);

  return (
    <section className="bg-sky">
      <div className="container-page section-space">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Kadromuz"
            title="Yönetimden uzman ekibe, aynı hedef için birlikteyiz."
            description="Yönetim, uzman kadro ve çalışma arkadaşlarımızı kurumumuzda aynı çatı altında tanıyın."
          />
          <ButtonLink href="/kadromuz" variant="secondary" icon>
            Tüm kadromuz
          </ButtonLink>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {management.map((member, index) => (
            <TeamCard key={`${member.name}-${index}`} member={member} featured />
          ))}
        </div>
      </div>
    </section>
  );
}
