export type GalleryItem = {
  id: string;
  albumId: GalleryAlbum["id"];
  title: string;
  tag: string;
  tone: "aqua" | "sky" | "mint" | "navy" | "sun" | "rose";
  image?: string;
};

export type GalleryAlbum = {
  id: "album-etkinlik" | "album-egitim" | "album-rehabilitasyon" | "album-kurumdan";
  title: string;
  tag: string;
  description: string;
};

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: "album-etkinlik",
    title: "Sanat ve etkinlik çalışmaları",
    tag: "Etkinlik",
    description: "Üretim, oyun ve birlikte öğrenme anlarından kareler.",
  },
  {
    id: "album-egitim",
    title: "Eğitim ortamları",
    tag: "Eğitim",
    description: "Bireysel öğrenme alanları ve eğitim materyalleri.",
  },
  {
    id: "album-rehabilitasyon",
    title: "Rehabilitasyon alanları",
    tag: "Rehabilitasyon",
    description: "Hareket ve gelişim çalışmalarına ayrılmış alanlar.",
  },
  {
    id: "album-kurumdan",
    title: "Kurumdan anlar",
    tag: "Kurumdan",
    description: "Ailelerimiz ve merkez yaşamından sıcak buluşmalar.",
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "sanat-calismalari", albumId: "album-etkinlik", title: "Sanat ve etkinlik çalışmaları", tag: "Etkinlik", tone: "aqua", image: "/images/coloring-activity.webp" },
  { id: "bireysel-egitim", albumId: "album-egitim", title: "Bireysel eğitim alanı", tag: "Eğitim", tone: "sky" },
  { id: "fizyoterapi", albumId: "album-rehabilitasyon", title: "Fizyoterapi alanı", tag: "Rehabilitasyon", tone: "mint" },
  { id: "etkinlik-anlari", albumId: "album-etkinlik", title: "Etkinlik anları", tag: "Etkinlik", tone: "navy" },
  { id: "ogrenme-materyalleri", albumId: "album-egitim", title: "Öğrenme materyalleri", tag: "Eğitim", tone: "sun" },
  { id: "aile-bulusmalari", albumId: "album-kurumdan", title: "Aile buluşmaları", tag: "Kurumdan", tone: "rose" },
];
