export type TeamCategory = "Yönetim Kadromuz" | "Uzman Kadromuz" | "Çalışma Arkadaşlarımız";

export type TeamMember = {
  id: string;
  name: string;
  initials: string;
  title: string;
  specialties: string[];
  bio: string;
  category: TeamCategory;
  order: number;
  image?: string;
  isMock?: boolean;
  homeFeatured?: boolean;
};

export const teamMembers: TeamMember[] = [
  {
    id: "mert-arslan",
    name: "Mert Arslan",
    initials: "MA",
    title: "Kurum Koordinatörü",
    specialties: ["Eğitim yönetimi", "Aile iletişimi", "Süreç takibi"],
    bio: "Kurum içi koordinasyonu ve ailelerle düzenli iletişim akışını planlayan temsili profil.",
    category: "Yönetim Kadromuz",
    order: 1,
    image: "/images/team/emre-kaya.webp",
    isMock: true,
    homeFeatured: true,
  },
  {
    id: "ayse-demir",
    name: "Ayşe Demir",
    initials: "AD",
    title: "Özel Eğitim Öğretmeni",
    specialties: ["Bireysel eğitim", "Gelişim takibi", "Günlük yaşam"],
    bio: "Bireyin güçlü yönlerini merkeze alan öğrenme hedefleri için hazırlanmış temsili uzman profilidir.",
    category: "Uzman Kadromuz",
    order: 1,
    image: "/images/team/ayse-demir.webp",
    isMock: true,
    homeFeatured: true,
  },
  {
    id: "emre-kaya",
    name: "Emre Kaya",
    initials: "EK",
    title: "Fizyoterapist",
    specialties: ["Motor gelişim", "Denge", "Hareket becerileri"],
    bio: "Hareket ve günlük yaşama katılım hedeflerini örnekleyen temsili fizyoterapist profilidir.",
    category: "Uzman Kadromuz",
    order: 2,
    image: "/images/team/emre-kaya.webp",
    isMock: true,
    homeFeatured: true,
  },
  {
    id: "elif-su-yilmaz",
    name: "Elif Su Yılmaz",
    initials: "ES",
    title: "Çocuk Gelişimi Uzmanı",
    specialties: ["Oyun becerileri", "İletişim", "Aile iş birliği"],
    bio: "Çocuğun gelişim sürecini aile gözlemleriyle birlikte ele alan temsili uzman profilidir.",
    category: "Uzman Kadromuz",
    order: 3,
    image: "/images/team/elif-su-yilmaz.webp",
    isMock: true,
    homeFeatured: true,
  },
  {
    id: "zeynep-akkaya",
    name: "Zeynep Akkaya",
    initials: "ZA",
    title: "Eğitim Destek Personeli",
    specialties: ["Etkinlik desteği", "Rutinler", "Sınıf düzeni"],
    bio: "Günlük eğitim rutinlerindeki destekleyici rolü göstermek için oluşturulmuş temsili profil.",
    category: "Çalışma Arkadaşlarımız",
    order: 1,
    image: "/images/team/ayse-demir.webp",
    isMock: true,
  },
  {
    id: "can-ozkan",
    name: "Can Özkan",
    initials: "CÖ",
    title: "Aile İletişim Sorumlusu",
    specialties: ["Randevu koordinasyonu", "Bilgilendirme", "Karşılama"],
    bio: "Ailelerin kurumla ilk temasını kolaylaştıran rolü göstermek için oluşturulmuş temsili profil.",
    category: "Çalışma Arkadaşlarımız",
    order: 2,
    image: "/images/team/emre-kaya.webp",
    isMock: true,
  },
];
