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
  details: string[];
  icon: IconName;
  color: "aqua" | "sky" | "mint" | "navy";
  focusAreas: string[];
};

export const services: Service[] = [
  {
    slug: "fizik-tedavi",
    title: "Fizik Tedavi ve Rehabilitasyon",
    shortTitle: "Fizik Tedavi",
    summary: "Hareket, denge, koordinasyon ve günlük yaşama katılımı; bireyin ihtiyaçlarına göre belirlenen hedeflerle destekleyen fizyoterapi çalışmaları.",
    description: "Fizyoterapi çalışmaları; bireyin hareket kapasitesi, günlük yaşam gereksinimleri ve resmî yönlendirmesi dikkate alınarak kişiye özel hedeflerle planlanır.",
    details: [
      "Süreçte hareket, duruş, denge ve koordinasyon becerileri; bireyin günlük yaşam içindeki ihtiyaçlarıyla birlikte ele alınır. Hedefler, yapılacak görüşme ve değerlendirme sonrasında önceliklendirilir.",
      "Çalışmalar; kaba ve ince motor beceriler, vücut farkındalığı, güvenli hareket etme ve günlük yaşama katılımı destekleyen uygulamalar etrafında yapılandırılabilir.",
      "Aileyle düzenli iletişim kurularak ev ve okul yaşantısını destekleyebilecek gözlemler, ilerleme başlıkları ve uygulanabilir öneriler paylaşılır.",
    ],
    icon: "movement",
    color: "aqua",
    focusAreas: ["Motor beceriler", "Denge ve koordinasyon", "Günlük yaşam becerileri"],
  },
  {
    slug: "otizm-destek-egitimi",
    title: "Otizm Destek Eğitimi",
    shortTitle: "Otizm",
    summary: "İletişim, sosyal etkileşim, oyun, öğrenme ve günlük yaşam becerilerini bireysel hedeflerle destekleyen yapılandırılmış eğitim çalışmaları.",
    description: "Her bireyin gelişimsel özellikleri, güçlü yönleri ve destek gereksinimleri dikkate alınarak aileyle iş birliği içinde hedef odaklı bir eğitim süreci oluşturulur.",
    details: [
      "İletişim kurma, ortak dikkat, sosyal etkileşim ve oyun becerileri; bireyin mevcut performansı ve günlük hayatında karşılaştığı durumlar üzerinden ele alınır.",
      "Öğrenme ortamı, anlaşılır rutinler ve ilgi alanlarından yararlanılarak planlanır. Günlük yaşam, öz bakım ve yönerge takip etme gibi alanlar da hedeflere göre sürece dahil edilebilir.",
      "Aileyle yapılan düzenli paylaşımlar sayesinde kurumda çalışılan becerilerin ev yaşamında nasıl desteklenebileceği birlikte değerlendirilir.",
    ],
    icon: "puzzle",
    color: "sky",
    focusAreas: ["Sosyal iletişim", "Günlük yaşam", "Oyun ve öğrenme becerileri"],
  },
  {
    slug: "zihinsel-yetersizlik-destek-egitimi",
    title: "Zihinsel Yetersizlik Destek Eğitimi",
    shortTitle: "Zihinsel Yetersizlik",
    summary: "Bilişsel, akademik, sosyal ve öz bakım becerilerini bireyin öğrenme hızına, güçlü yönlerine ve ihtiyaçlarına göre destekleyen eğitim programları.",
    description: "Eğitim hedefleri, bireyin mevcut becerileri, öğrenme biçimi ve günlük yaşam gereksinimleri değerlendirilerek yapılandırılır.",
    details: [
      "Çalışmalarda dikkat, eşleştirme, sınıflama, problem çözme, akademik ön beceriler ve iletişim gibi alanlar bireysel hedefler doğrultusunda ele alınabilir.",
      "Öz bakım, sosyal uyum ve günlük yaşam becerileri; bireyin bağımsız katılımını destekleyecek küçük ve izlenebilir adımlarla planlanır.",
      "Aileyle sürdürülen iletişim, hedeflerin günlük hayata uyarlanmasına ve gelişimin anlaşılır biçimde birlikte takip edilmesine yardımcı olur.",
    ],
    icon: "sparkle",
    color: "mint",
    focusAreas: ["Öz bakım", "Akademik ön beceriler", "Sosyal uyum"],
  },
  {
    slug: "ozel-egitim",
    title: "Özel Eğitim",
    shortTitle: "Özel Eğitim",
    summary: "Güçlü yönleri, öğrenme biçimi ve eğitim ihtiyaçlarını merkeze alan; aile iş birliğiyle yürütülen bireyselleştirilmiş özel eğitim desteği.",
    description: "Özel eğitim çalışmaları, bireysel hedefler doğrultusunda planlanır; öğrenmeyi kolaylaştıracak yöntemler ve aileyle düzenli iletişim sürecin parçası hâline getirilir.",
    details: [
      "Eğitim süreci, bireyin öğrenme hızını, ilgi alanlarını ve destek gereksinimlerini dikkate alan gerçekçi hedeflerle başlar. Hedefler zaman içinde gözden geçirilerek güncellenebilir.",
      "Dikkat, yönerge takip etme, iletişim, akademik ön koşul becerileri, oyun ve günlük yaşam alanları; ihtiyaca göre birbirini destekleyecek biçimde planlanır.",
      "Aileyle kurulan açık iletişim, kurumda yürütülen çalışmaları ev yaşantısında desteklemeye ve süreçle ilgili soruları birlikte değerlendirmeye alan açar.",
    ],
    icon: "book",
    color: "navy",
    focusAreas: ["Bireyselleştirilmiş hedefler", "Öğrenme stratejileri", "Aile iş birliği"],
  },
];
