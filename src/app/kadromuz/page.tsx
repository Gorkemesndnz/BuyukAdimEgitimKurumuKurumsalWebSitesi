import type { Metadata } from "next";
import { PageIntro } from "@/components/blocks/page-intro";
import { TeamCard } from "@/components/blocks/team-card";
import { ContactCta } from "@/components/blocks/contact-cta";
import { teamMembers, type TeamCategory } from "@/data/team";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Kadromuz", description: "Özel Büyük Adım'ın yönetim, uzman ve çalışma kadrosu.", path: "/kadromuz" });

const categories: TeamCategory[] = ["Yönetim Kadromuz", "Uzman Kadromuz", "Çalışma Arkadaşlarımız"];

export default function TeamPage() {
  return <><PageIntro eyebrow="Kadromuz" title="Aynı hedef için birlikte çalışan bir ekip." description="Kart düzenini değerlendirebilmeniz için bu sayfadaki adlar, unvanlar ve görseller temsili olarak eklenmiştir." /><div className="container-page section-space grid gap-14">{categories.map((category) => { const members = teamMembers.filter((member) => member.category === category).sort((a, b) => a.order - b.order); if (!members.length) return null; return <section key={category} id={category === "Yönetim Kadromuz" ? "yonetim-kadromuz" : undefined}><div className="mb-7"><span className="eyebrow">Kurumumuz</span><h2 className="mt-3 text-3xl font-extrabold text-ink">{category}</h2></div><div className={`grid gap-4 ${category === "Yönetim Kadromuz" ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>{members.map((member) => <TeamCard key={member.id} member={member} featured={category === "Yönetim Kadromuz"} />)}</div></section>; })}</div><ContactCta /></>;
}
