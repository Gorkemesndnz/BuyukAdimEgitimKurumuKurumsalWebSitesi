export type IconName =
  | "heart"
  | "book"
  | "puzzle"
  | "movement"
  | "users"
  | "shield"
  | "message"
  | "route"
  | "sparkle"
  | "calendar"
  | "home"
  | "map";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  icon: IconName;
  color: "aqua" | "sky" | "mint" | "navy";
  focusAreas: string[];
};

export const services: Service[] = [
  {
    slug: "fizik-tedavi",
    title: "Fizik Tedavi ve Rehabilitasyon",
    shortTitle: "Fizik Tedavi",
    summary: "Hareket, denge, koordinasyon ve günlük yaşama katılımı desteklemeye yönelik bireysel çalışmalar.",
    description: "Fizyoterapi çalışmaları; bireyin hareket kapasitesi, günlük yaşam gereksinimleri ve resmî yönlendirmesi dikkate alınarak kişiye özel hedeflerle planlanır.",
    icon: "movement",
    color: "aqua",
    focusAreas: ["Motor beceriler", "Denge ve koordinasyon", "Günlük yaşam becerileri"],
  },
  {
    slug: "otizm-destek-egitimi",
    title: "Otizm Destek Eğitimi",
    shortTitle: "Otizm",
    summary: "İletişim, sosyal etkileşim, oyun ve günlük yaşam becerilerini bireysel hedeflerle destekleyen eğitim programları.",
    description: "Her bireyin gelişimsel özellikleri dikkate alınarak, aileyle iş birliği içinde hedef odaklı bir eğitim süreci oluşturulur.",
    icon: "puzzle",
    color: "sky",
    focusAreas: ["Sosyal iletişim", "Günlük yaşam", "Oyun ve öğrenme becerileri"],
  },
  {
    slug: "zihinsel-yetersizlik-destek-egitimi",
    title: "Zihinsel Yetersizlik Destek Eğitimi",
    shortTitle: "Zihinsel Yetersizlik",
    summary: "Bilişsel, akademik, sosyal ve öz bakım becerilerini bireyin öğrenme hızına göre destekleyen programlar.",
    description: "Eğitim hedefleri, bireyin mevcut becerileri ve gereksinimleri değerlendirilerek yapılandırılır.",
    icon: "sparkle",
    color: "mint",
    focusAreas: ["Öz bakım", "Akademik ön beceriler", "Sosyal uyum"],
  },
  {
    slug: "ozel-egitim",
    title: "Özel Eğitim",
    shortTitle: "Özel Eğitim",
    summary: "Güçlü yönleri ve eğitim ihtiyaçlarını merkeze alan, aile iş birliğiyle yürütülen yapılandırılmış destek.",
    description: "Özel eğitim çalışmaları, bireysel hedefler doğrultusunda planlanır ve aileyle düzenli iletişim içinde yürütülür.",
    icon: "book",
    color: "navy",
    focusAreas: ["Bireyselleştirilmiş hedefler", "Öğrenme stratejileri", "Aile iş birliği"],
  },
];
