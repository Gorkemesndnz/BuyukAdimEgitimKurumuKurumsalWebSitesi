import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { TeamCard } from "@/components/blocks/team-card";
import { ContactCta } from "@/components/blocks/contact-cta";
import { createPageMetadata } from "@/lib/metadata";
import { getTeamContent, type TeamMemberSummary } from "@/sanity/lib/marketing";
import { getSiteSettings } from "@/sanity/lib/settings";

function groupMembersByTeam(members: TeamMemberSummary[]) {
  const grouped = new Map<string, TeamMemberSummary[]>();
  for (const member of members) {
    const groupMembers = grouped.get(member.groupId) ?? [];
    groupMembers.push(member);
    grouped.set(member.groupId, groupMembers);
  }
  for (const groupMembers of grouped.values()) {
    groupMembers.sort((a, b) => a.order - b.order);
  }
  return grouped;
}

export async function generateMetadata(): Promise<Metadata> {
  const [{page}, site] = await Promise.all([getTeamContent(), getSiteSettings()]);
  return createPageMetadata({title: page.seo?.title || "Kadromuz", description: page.seo?.description || page.introDescription, image: page.seo?.imageUrl, path: "/kadromuz", site});
}

export default async function TeamPage() {
  const { page, groups, members } = await getTeamContent();
  const membersByGroup = groupMembersByTeam(members);
  const visibleGroups = groups.filter((group) => membersByGroup.has(group.id));

  return (
    <>
      <PageIntro eyebrow={page.introEyebrow} title={page.introTitle} description={page.introDescription} />
      <div className="container-page section-space grid gap-14">
        {visibleGroups.map((group) => {
          const groupMembers = membersByGroup.get(group.id) ?? [];
          const featured = group.layout === "featured";
          return (
            <section key={group.id} id={group.slug}>
              <div className="mb-7">
                <h2 className="text-3xl font-extrabold text-ink">{group.title}</h2>
                {group.description ? (
                  <p className="body-text-small mt-3 max-w-2xl text-ink-soft">{group.description}</p>
                ) : null}
              </div>
              <div className={`grid gap-4 ${featured ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                {groupMembers.map((member) => (
                  <TeamCard key={member.id} member={member} featured={featured} />
                ))}
              </div>
            </section>
          );
        })}
        {!visibleGroups.length ? (
          <p className="rounded-2xl border border-line bg-white p-8 text-center font-bold text-ink-soft">
            {page.emptyMessage}
          </p>
        ) : null}
      </div>
      <ContactCta />
    </>
  );
}
