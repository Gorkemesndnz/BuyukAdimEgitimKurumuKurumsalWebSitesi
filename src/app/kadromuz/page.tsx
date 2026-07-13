import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { TeamCard } from "@/components/blocks/team-card";
import { ContactCta } from "@/components/blocks/contact-cta";
import { teamMembers, type TeamCategory } from "@/data/content";

export const metadata: Metadata = { title: "Kadromuz", description: "Özel Büyük Adım'ın yönetim, uzman ve çalışma kadrosu." };

const categories: TeamCategory[] = ["Yönetim Kadromuz", "Uzman Kadromuz", "Çalışma Arkadaşlarımız"];

export default function TeamPage() {
  return <><PageIntro eyebrow="Kadromuz" title="Aynı hedef için birlikte çalışan bir ekip." description="Yönetim kadromuz, uzmanlarımız ve çalışma arkadaşlarımız; bireyin ve ailenin yolculuğunda birlikte yer alır." /><div className="container-page section-space grid gap-14">{categories.map((category) => { const members = teamMembers.filter((member) => member.category === category).sort((a, b) => a.order - b.order); if (!members.length) return null; return <section key={category} id={category === "Yönetim Kadromuz" ? "yonetim-kadromuz" : undefined}><div className="mb-7"><span className="eyebrow">Kurumumuz</span><h2 className="mt-3 text-3xl font-extrabold tracking-[-0.05em] text-ink">{category}</h2></div><div className={`grid gap-4 ${category === "Yönetim Kadromuz" ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>{members.map((member, index) => <TeamCard key={`${member.name}-${index}`} member={member} featured={category === "Yönetim Kadromuz"} />)}</div></section>; })}</div><ContactCta /></>;
}
