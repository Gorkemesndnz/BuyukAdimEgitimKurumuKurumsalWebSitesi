import type { IconName } from "./services";

export interface HomeHighlight {
  title: string;
  description: string;
  icon: IconName;
}

export interface SupportSignal {
  title: string;
  description: string;
  icon: IconName;
}

export interface HomeReason {
  title: string;
  description: string;
  icon: IconName;
}

export interface HomeFaq {
  question: string;
  answer: string;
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

export const supportSignals: SupportSignal[] = [
  {
    title: "İletişim ve etkileşim",
    description:
      "İhtiyaçlarını ifade etme, karşılıklı iletişim kurma veya adına tepki verme konusunda sizi düşündüren durumlar varsa.",
    icon: "message",
  },
  {
    title: "Öğrenme ve dikkat",
    description:
      "Yönergeleri takip etme, yeni beceriler öğrenme veya dikkatini sürdürme konusunda desteğe ihtiyaç duyuyorsa.",
    icon: "book",
  },
  {
    title: "Hareket ve günlük yaşam",
    description:
      "Denge, koordinasyon, öz bakım ya da günlük rutinlere katılım sırasında tekrarlayan güçlükler yaşıyorsa.",
    icon: "movement",
  },
  {
    title: "Okul ve sosyal uyum",
    description:
      "Akran ilişkileri, sınıf düzeni veya yeni ortamlara uyum konusunda sizi düşündüren gözlemleriniz varsa.",
    icon: "users",
  },
];

export const homeReasons: HomeReason[] = [
  {
    title: "Bireye özel planlama",
    description:
      "Hedefleri bireyin güçlü yönleri, ihtiyaçları ve resmî yönlendirme doğrultusunda şekillendiririz.",
    icon: "heart",
  },
  {
    title: "Aileyle açık iletişim",
    description:
      "Gözlemleri, hedefleri ve gelişim sürecini aileyle anlaşılır ve düzenli biçimde paylaşırız.",
    icon: "users",
  },
  {
    title: "Güvenli ve düzenli öğrenme ortamı",
    description:
      "Bireyin kendini güvende hissedebileceği, saygılı ve destekleyici bir ortamı önemseriz.",
    icon: "shield",
  },
  {
    title: "Hedef odaklı gelişim takibi",
    description:
      "Belirlenen hedefleri düzenli aralıklarla ele alır, ihtiyaçlara göre süreci yeniden değerlendiririz.",
    icon: "calendar",
  },
];

export const homeFaqs: HomeFaq[] = [
  {
    question: "İlk görüşmede neler konuşulur?",
    answer:
      "Ailenin gözlemleri, çocuğun güçlü yönleri, günlük yaşam ve okul deneyimi, mevcut süreç ve aileyi düşündüren sorular genel hatlarıyla konuşulur.",
  },
  {
    question: "İlk görüşmeye gelirken hangi belgeler getirilebilir?",
    answer:
      "Varsa sağlık kurulu raporu, RAM raporu, okul veya öğretmen gözlem notları ve daha önce yapılan değerlendirmeleri getirebilirsiniz. İlk bilgi görüşmesi için bu belgelerin tamamının hazır olması zorunlu değildir.",
  },
  {
    question: "RAM ve MEB süreci nasıl işler?",
    answer:
      "Eğitsel değerlendirme ve resmî yönlendirme işlemleri, gerekli durumlarda RAM ve ilgili MEB birimlerince yürütülür. Başvuru ve belge gereksinimleri bireysel duruma göre değişebileceğinden güncel bilgiyi bağlı bulunduğunuz RAM'dan almanız gerekir.",
  },
  {
    question: "Hangi hizmetin uygun olduğu nasıl belirlenir?",
    answer:
      "Uygun destek alanı; bireyin ihtiyaçları, mevcut raporları, resmî yönlendirme ve aile görüşmesi birlikte dikkate alınarak belirlenir. Web sitesi üzerinden tanı veya kişisel değerlendirme yapılmaz.",
  },
  {
    question: "Aile sürece nasıl katılır?",
    answer:
      "Aile gözlemlerini paylaşır, hedeflerin belirlenmesine katkı verir ve günlük yaşamda desteklenebilecek rutinler hakkında bilgilendirilir. İletişim ve takip düzeni kurumla birlikte planlanır.",
  },
  {
    question: "Kuruma nasıl ulaşılır?",
    answer:
      "Amasya Merkez'deki kurumumuza telefon veya WhatsApp üzerinden ulaşabilir, iletişim sayfasındaki Google Maps bağlantısıyla yol tarifi oluşturabilirsiniz.",
  },
];
