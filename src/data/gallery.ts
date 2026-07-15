export type GalleryItem = {
  title: string;
  tag: string;
  tone: "aqua" | "sky" | "mint" | "navy" | "sun" | "rose";
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  { title: "Sanat ve etkinlik çalışmaları", tag: "Etkinlik", tone: "aqua", image: "/images/coloring-activity.webp" },
  { title: "Bireysel eğitim alanı", tag: "Eğitim", tone: "sky" },
  { title: "Fizyoterapi alanı", tag: "Rehabilitasyon", tone: "mint" },
  { title: "Etkinlik anları", tag: "Kurumdan", tone: "navy" },
  { title: "Öğrenme materyalleri", tag: "Eğitim", tone: "sun" },
  { title: "Aile buluşmaları", tag: "Kurumdan", tone: "rose" },
];
