import Image from "next/image";
import type { TeamMemberSummary } from "@/sanity/lib/marketing";

export function TeamCard({ member, featured = false }: { member: TeamMemberSummary; featured?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-[1.75rem] border border-line bg-white ${featured ? "md:grid md:grid-cols-[.8fr_1.2fr]" : ""}`}>
      <div className={`relative flex min-h-48 items-center justify-center overflow-hidden ${featured ? "bg-brand" : "bg-sky"}`}>
        {member.image ? (
          <Image src={member.image} alt={member.imageAlt || `${member.name} profil fotoğrafı`} fill sizes={featured ? "(min-width: 768px) 35vw, 100vw" : "(min-width: 1024px) 30vw, 50vw"} className="object-cover" />
        ) : <><div className="absolute inset-0 dot-grid opacity-25" /><div className={`relative flex h-28 w-28 items-center justify-center rounded-full border-[7px] text-3xl font-extrabold ${featured ? "border-white/20 bg-white text-brand" : "border-white bg-brand text-white"}`}>{member.initials}</div></>}
        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-brand">{member.groupTitle.replace(" Kadromuz", "")}</span>
      </div>
      <div className="p-6">
        <p className="text-sm font-bold text-brand">{member.title}</p>
        <h3 className="heading-card mt-1 text-ink">{member.name}</h3>
        <div className="mt-4 flex flex-wrap gap-2">{member.specialties.map((specialty) => <span key={specialty} className="rounded-full bg-sky px-3 py-1 text-xs font-bold text-brand-dark">{specialty}</span>)}</div>
        <p className="body-text-small mt-4 text-ink-soft">{member.bio}</p>
      </div>
    </article>
  );
}
