import type { IconName } from "./services";
import { siteConfig } from "./site";

export type AboutVisual = {
  src?: string;
  alt: string;
  label: string;
};

export type AboutValue = {
  title: string;
  description: string;
  icon: IconName;
};

export type AboutPurpose = {
  title: string;
  description: string;
};

export const aboutContent = {
  intro: {
    title: "Her adımda birlikte güçleniyoruz.",
    description:
      "Özel Büyük Adım; bireyin gelişimini, ailenin desteğini ve güvenli öğrenme ortamını birlikte önemseyen bir eğitim ve rehabilitasyon merkezidir.",
  },
  purpose: [
    {
      title: "Misyonumuz",
      description:
        "Her bireyin güçlü yönlerini temel alarak; ailelerle açık iletişim içinde, güvenli ve nitelikli bir eğitim ve rehabilitasyon süreci sunmak.",
    },
    {
      title: "Vizyonumuz",
      description:
        "Amasya’da özel eğitim ve rehabilitasyon alanında güvenle başvurulan, her bireyin toplumsal yaşama katılımını destekleyen bir merkez olmak.",
    },
  ] satisfies AboutPurpose[],
  approach: {
    eyebrow: "Yaklaşımımız",
    statement: "Sevgi, sabır ve uzmanlığı aynı yolculukta buluşturmak.",
    title: "Ailelerle kurulan bağ, eğitimin önemli bir parçasıdır.",
    description:
      "Eğitim ve rehabilitasyon yolculuğunu yalnızca hedefler üzerinden değil, bireyin ve ailenin bütünsel ihtiyaçlarını dikkate alarak ele alırız.",
    points: [
      "Kurumumuzda sunulan her destek alanı, gerçek ihtiyaçlar ve kurumun uzmanlık kapsamı doğrultusunda planlanır.",
      "Kurum bilgileri, kadro ve hizmet detayları yayından önce kurum yetkilileri tarafından teyit edilerek güncellenir.",
    ],
  },
  founder: {
    eyebrow: "Kurucumuzdan",
    quote: siteConfig.founderQuote,
    name: siteConfig.founder,
    title: siteConfig.founderTitle,
    description:
      "Büyük Adım'ın yaklaşımında bireyin güçlü yönleri, aileyle açık iletişim ve güvenli öğrenme ortamı birlikte değerlendirilir.",
    visual: {
      alt: "Kurucu fotoğrafı için ayrılmış görsel alan",
      label: "Kurucu fotoğrafı yakında",
    },
  },
  facility: {
    eyebrow: "Merkezimiz",
    title: "Destekleyici bir öğrenme ortamı.",
    description:
      "Kurumumuza ait gerçek ortam fotoğrafları bu alanda paylaşılacaktır.",
    visuals: [
      { alt: "Eğitim alanı görseli için ayrılmış alan", label: "Eğitim alanı" },
      { alt: "Görüşme alanı görseli için ayrılmış alan", label: "Görüşme alanı" },
      { alt: "Merkez ortamı görseli için ayrılmış alan", label: "Merkez ortamı" },
    ] satisfies AboutVisual[],
  },
  values: [
    {
      title: "Bireye saygı",
      description: "Her bireyin farklı gelişim ritmine, güçlü yönlerine ve ihtiyaçlarına saygı duyarız.",
      icon: "heart",
    },
    {
      title: "Açık iletişim",
      description: "Ailelerle süreci anlaşılır, düzenli ve karşılıklı iletişim içinde ele alırız.",
      icon: "message",
    },
    {
      title: "Uzmanlık",
      description: "Eğitim ve rehabilitasyon yaklaşımımızı alan bilgisi ve güncel uygulamalarla şekillendiririz.",
      icon: "sparkle",
    },
    {
      title: "Güven",
      description: "Destekleyici, saygılı ve güvenli bir öğrenme ortamı oluşturmaya özen gösteririz.",
      icon: "shield",
    },
  ] satisfies AboutValue[],
} as const;
