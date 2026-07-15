import { teamMembers } from "./team";

export const homeTeamProfiles = teamMembers
  .filter((member) => member.homeFeatured)
  .map((member) => ({
    id: member.id,
    name: member.name,
    designation: member.title,
    quote: member.bio,
    initials: member.initials,
    specialties: member.specialties,
    src: member.image,
    badge: "Temsili profil",
  }));
