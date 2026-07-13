import type { IconName } from "./content";

export interface HomeHighlight {
  title: string;
  description: string;
  icon: IconName;
}

export const homeHighlights: HomeHighlight[] = [
  {
    title: "Bireye özel",
    description: "Gelişim yolculuğunu bireysel hedeflerle ele alırız.",
    icon: "heart",
  },
  {
    title: "Aileyle birlikte",
    description: "Açık iletişimi ve iş birliğini önemseriz.",
    icon: "users",
  },
  {
    title: "Kolay ulaşım",
    description: "Bize telefon, WhatsApp ve harita üzerinden ulaşın.",
    icon: "map",
  },
];
