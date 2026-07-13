import type { TeamMember } from "@/data/content";

export function TeamCard({ member, featured = false }: { member: TeamMember; featured?: boolean }) {
  return (
    <article className={`overflow-hidden rounded-[1.75rem] border border-line bg-white ${featured ? "md:grid md:grid-cols-[.8fr_1.2fr]" : ""}`}>
      <div className={`relative flex min-h-48 items-center justify-center overflow-hidden ${featured ? "bg-brand" : "bg-sky"}`}>
        <div className="absolute inset-0 dot-grid opacity-25" />
        <div className={`relative flex h-28 w-28 items-center justify-center rounded-full border-[7px] text-3xl font-extrabold tracking-[-0.08em] ${featured ? "border-white/20 bg-white text-brand" : "border-white bg-brand text-white"}`}>{member.initials}</div>
        <span className={`absolute bottom-4 rounded-full px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] ${featured ? "bg-white/15 text-white" : "bg-white text-brand"}`}>{member.category.replace(" Kadromuz", "")}</span>
      </div>
      <div className="p-6">
        <p className="text-sm font-bold text-brand">{member.title}</p>
        <h3 className="mt-1 text-xl font-extrabold tracking-[-0.04em] text-ink">{member.name}</h3>
        <div className="mt-4 flex flex-wrap gap-2">{member.specialties.map((specialty) => <span key={specialty} className="rounded-full bg-sky px-3 py-1 text-xs font-bold text-brand-dark">{specialty}</span>)}</div>
        <p className="mt-4 text-sm leading-6 text-ink-soft">{member.bio}</p>
      </div>
    </article>
  );
}
