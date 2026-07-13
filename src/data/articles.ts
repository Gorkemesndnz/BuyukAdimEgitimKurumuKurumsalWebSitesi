export type ArticleCategory = "Eğitim Grupları" | "RAM Rehberi" | "Evde Destek" | "Kurumdan";

export type ArticleMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  publishedAt: string;
  readingTime: string;
  reviewedAt: string;
};

export const articles: ArticleMeta[] = [
  {
    slug: "ram-sureci-rehberi",
    title: "RAM Süreci Rehberi: İlk Adımı Anlamak",
    excerpt: "RAM başvurusu ve eğitim yönlendirmesi hakkında ailelere yönelik sade bir başlangıç rehberi.",
    category: "RAM Rehberi",
    publishedAt: "12 Temmuz 2026",
    readingTime: "4 dk okuma",
    reviewedAt: "12 Temmuz 2026",
  },
  {
    slug: "otizm-belirtileri-ve-destek",
    title: "Otizm Hakkında Bilinmesi Gerekenler",
    excerpt: "Otizm spektrumunu anlamaya ve destek süreci için doğru yönlendirmeyi aramaya yönelik bilgiler.",
    category: "Eğitim Grupları",
    publishedAt: "10 Temmuz 2026",
    readingTime: "5 dk okuma",
    reviewedAt: "10 Temmuz 2026",
  },
  {
    slug: "evde-destek-onerileri",
    title: "Evde Destekleyici Rutinler Oluşturmak",
    excerpt: "Günlük yaşamda iletişimi ve katılımı destekleyebilecek küçük, uygulanabilir öneriler.",
    category: "Evde Destek",
    publishedAt: "8 Temmuz 2026",
    readingTime: "3 dk okuma",
    reviewedAt: "8 Temmuz 2026",
  },
  {
    slug: "down-sendromu-hakkinda",
    title: "Down Sendromu Hakkında Temel Bilgiler",
    excerpt: "Ailelerin gelişimsel destek sürecini anlamasına yardımcı olacak genel bilgiler.",
    category: "Eğitim Grupları",
    publishedAt: "5 Temmuz 2026",
    readingTime: "4 dk okuma",
    reviewedAt: "5 Temmuz 2026",
  },
];

export const articleCategories: ArticleCategory[] = ["Eğitim Grupları", "RAM Rehberi", "Evde Destek", "Kurumdan"];

export const articleModuleLoaders = {
  "ram-sureci-rehberi": () => import("@/content/articles/ram-sureci-rehberi.mdx"),
  "otizm-belirtileri-ve-destek": () => import("@/content/articles/otizm-belirtileri-ve-destek.mdx"),
  "evde-destek-onerileri": () => import("@/content/articles/evde-destek-onerileri.mdx"),
  "down-sendromu-hakkinda": () => import("@/content/articles/down-sendromu-hakkinda.mdx"),
} as const;
