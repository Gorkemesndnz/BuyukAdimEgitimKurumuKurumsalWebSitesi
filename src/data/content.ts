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
  | "home";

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
    summary:
      "Hareket, denge ve günlük yaşam becerilerini desteklemeye yönelik bireysel çalışmalar.",
    description:
      "Fizyoterapi yaklaşımı, bireyin ihtiyaçları ve hedefleri doğrultusunda planlanan destekleyici çalışmaları kapsar.",
    icon: "movement",
    color: "aqua",
    focusAreas: ["Motor beceriler", "Denge ve koordinasyon", "Günlük yaşam becerileri"],
  },
  {
    slug: "otizm-destek-egitimi",
    title: "Otizm Destek Eğitimi",
    shortTitle: "Otizm",
    summary:
      "İletişim, sosyal etkileşim ve günlük yaşam becerilerini desteklemeye yönelik eğitim programları.",
    description:
      "Her bireyin gelişimsel özellikleri dikkate alınarak, aileyle iş birliği içinde hedef odaklı bir eğitim süreci oluşturulur.",
    icon: "puzzle",
    color: "sky",
    focusAreas: ["Sosyal iletişim", "Günlük yaşam", "Oyun ve öğrenme becerileri"],
  },
  {
    slug: "zihinsel-yetersizlik-destek-egitimi",
    title: "Zihinsel Yetersizlik Destek Eğitimi",
    shortTitle: "Zihinsel Yetersizlik",
    summary:
      "Bireysel öğrenme hedefleriyle akademik, sosyal ve öz bakım becerilerini destekleyen programlar.",
    description:
      "Eğitim hedefleri, bireyin mevcut becerileri ve gereksinimleri değerlendirilerek yapılandırılır.",
    icon: "sparkle",
    color: "mint",
    focusAreas: ["Öz bakım", "Akademik ön beceriler", "Sosyal uyum"],
  },
  {
    slug: "ozel-egitim",
    title: "Özel Eğitim",
    shortTitle: "Özel Eğitim",
    summary:
      "Her bireyin güçlü yönlerini ve destek ihtiyaçlarını merkeze alan yapılandırılmış eğitim desteği.",
    description:
      "Özel eğitim çalışmaları, bireysel hedefler doğrultusunda planlanır ve aileyle düzenli iletişim içinde yürütülür.",
    icon: "book",
    color: "navy",
    focusAreas: ["Bireyselleştirilmiş hedefler", "Öğrenme stratejileri", "Aile iş birliği"],
  },
  {
    slug: "dil-ve-iletisim-destegi",
    title: "Dil ve İletişim Desteği",
    shortTitle: "Dil ve İletişim",
    summary: "İletişim becerilerini desteklemeye yönelik geçici örnek hizmet kartı.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "message",
    color: "aqua",
    focusAreas: ["İfade becerileri", "Dinleme", "Günlük iletişim"],
  },
  {
    slug: "sosyal-beceri-calismalari",
    title: "Sosyal Beceri Çalışmaları",
    shortTitle: "Sosyal Beceriler",
    summary: "Günlük yaşam içindeki etkileşimleri desteklemeye yönelik örnek içerik.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "users",
    color: "sky",
    focusAreas: ["Sıra alma", "Akran etkileşimi", "Grup çalışması"],
  },
  {
    slug: "duyu-butunleme-destegi",
    title: "Duyu Bütünleme Desteği",
    shortTitle: "Duyu Bütünleme",
    summary: "Duyusal deneyimlere yönelik yapılandırılmış örnek destek alanı.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "sparkle",
    color: "mint",
    focusAreas: ["Duyusal farkındalık", "Düzenleme", "Oyun temelli çalışmalar"],
  },
  {
    slug: "gelisim-takibi",
    title: "Gelişim Takibi",
    shortTitle: "Gelişim Takibi",
    summary: "Hedefleri ve gelişim sürecini izlemeye yönelik örnek kart içeriği.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "calendar",
    color: "navy",
    focusAreas: ["Hedef gözlemi", "Süreç notları", "Aile paylaşımı"],
  },
  {
    slug: "gunluk-yasam-becerileri",
    title: "Günlük Yaşam Becerileri",
    shortTitle: "Günlük Yaşam",
    summary: "Bağımsızlık odaklı uygulamalar için hazırlanmış geçici örnek hizmet.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "home",
    color: "aqua",
    focusAreas: ["Öz bakım", "Rutinler", "Bağımsızlık"],
  },
  {
    slug: "aile-danismanligi",
    title: "Aile Danışmanlığı",
    shortTitle: "Aile Danışmanlığı",
    summary: "Aileyle bilgi paylaşımı ve iş birliği için örnek destek alanı.",
    description: "Bu alan, kurumun gerçek hizmet kapsamı netleştiğinde güncellenecek örnek bir içeriktir.",
    icon: "heart",
    color: "sky",
    focusAreas: ["Bilgilendirme", "Ev rutini", "İş birliği"],
  },
];

export type TeamCategory = "Yönetim Kadromuz" | "Uzman Kadromuz" | "Çalışma Arkadaşlarımız";

export type TeamMember = {
  name: string;
  initials: string;
  title: string;
  specialties: string[];
  bio: string;
  category: TeamCategory;
  order: number;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Said Süheyl Ermiş",
    initials: "SE",
    title: "Kurucu Fizyoterapist",
    specialties: ["Fizyoterapi", "Rehabilitasyon"],
    bio: "Kurumsal yaklaşımın ve aileyle iş birliğinin gelişimine liderlik eder.",
    category: "Yönetim Kadromuz",
    order: 1,
  },
  {
    name: "Kurum Müdürü",
    initials: "KM",
    title: "Kurum Müdürü",
    specialties: ["Eğitim yönetimi", "Aile iletişimi"],
    bio: "Kadro ve eğitim süreçlerinin koordinasyonunu yürütür.",
    category: "Yönetim Kadromuz",
    order: 2,
  },
  {
    name: "Uzman Kadro",
    initials: "UK",
    title: "Özel Eğitim Öğretmeni",
    specialties: ["Bireysel eğitim", "Gelişim takibi"],
    bio: "Gerçek kadro bilgileri kurum onayıyla bu alana eklenecektir.",
    category: "Uzman Kadromuz",
    order: 1,
  },
  {
    name: "Uzman Kadro",
    initials: "FK",
    title: "Fizyoterapist",
    specialties: ["Motor gelişim", "Hareket becerileri"],
    bio: "Gerçek kadro bilgileri kurum onayıyla bu alana eklenecektir.",
    category: "Uzman Kadromuz",
    order: 2,
  },
];

export const reasons = [
  {
    icon: "users" as IconName,
    title: "Aileyle iş birliği",
    description: "Süreci aileyle açık ve düzenli iletişim içinde ele alırız.",
  },
  {
    icon: "heart" as IconName,
    title: "Bireye özel yaklaşım",
    description: "Her bireyin güçlü yönlerini ve ihtiyaçlarını dikkate alırız.",
  },
  {
    icon: "shield" as IconName,
    title: "Güvenli öğrenme ortamı",
    description: "Destekleyici, saygılı ve çocuk odaklı bir ortam hedefleriz.",
  },
  {
    icon: "calendar" as IconName,
    title: "Planlı takip",
    description: "Hedefleri birlikte değerlendirir, gelişimi yakından izleriz.",
  },
];

export const processSteps = [
  {
    number: "01",
    icon: "message" as IconName,
    title: "Bize ulaşın",
    description: "Telefonla arayın veya WhatsApp üzerinden sorularınızı iletin.",
  },
  {
    number: "02",
    icon: "route" as IconName,
    title: "Süreç hakkında bilgi alın",
    description: "İhtiyacınıza uygun kurum süreci ve gerekli yönlendirmeler hakkında konuşalım.",
  },
  {
    number: "03",
    icon: "heart" as IconName,
    title: "Birlikte planlayalım",
    description: "Uygun destek yolunu aileyle iş birliği içinde şekillendirelim.",
  },
];

export const faqs = [
  {
    question: "İlk görüşmede neler konuşulur?",
    answer:
      "Ailenin beklentilerini, mevcut süreci ve uygun yönlendirme seçeneklerini birlikte değerlendiririz. Görüşme kapsamı kurum tarafından netleştirilir.",
  },
  {
    question: "RAM süreci hakkında bilgi alabilir miyim?",
    answer:
      "Blog bölümündeki RAM rehberinden genel adımları inceleyebilir, güncel durumunuz için RAM ve kurumla doğrudan iletişime geçebilirsiniz.",
  },
  {
    question: "Merkeze nasıl ulaşabilirim?",
    answer:
      "İletişim sayfasındaki Google Maps yol tarifi bağlantısı ile merkeze kolayca rota oluşturabilirsiniz.",
  },
  {
    question: "Hangi hizmetin uygun olduğunu nasıl öğrenebilirim?",
    answer:
      "Telefon veya WhatsApp üzerinden bizimle iletişime geçerek kurumun sunduğu hizmetler hakkında bilgi alabilirsiniz.",
  },
];

export type GalleryItem = {
  title: string;
  tag: string;
  tone: "aqua" | "sky" | "mint" | "navy" | "sun" | "rose";
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  { title: "Sanat ve etkinlik çalışmaları", tag: "Etkinlik", tone: "aqua", image: "/images/coloring-activity.jpg" },
  { title: "Bireysel eğitim alanı", tag: "Eğitim", tone: "sky" },
  { title: "Fizyoterapi alanı", tag: "Rehabilitasyon", tone: "mint" },
  { title: "Etkinlik anları", tag: "Kurumdan", tone: "navy" },
  { title: "Öğrenme materyalleri", tag: "Eğitim", tone: "sun" },
  { title: "Aile buluşmaları", tag: "Kurumdan", tone: "rose" },
];
