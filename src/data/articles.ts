export type ArticleCategory = string;

export type ArticleCover = {
  src?: string;
  alt: string;
  tone: "aqua" | "sky" | "mint" | "navy";
};

export type ArticleVideo = {
  youtubeId: string;
  title: string;
  caption?: string;
};

export type ArticleMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  categoryId?: string;
  categorySlug?: string;
  publishedAt: string;
  readingTime: string;
  reviewedAt: string;
  cover: ArticleCover;
  video?: ArticleVideo;
};

export const articles: ArticleMeta[] = [
  {
    slug: "ram-sureci-rehberi",
    title: "RAM Süreci Rehberi: İlk Adımı Anlamak",
    excerpt: "RAM başvurusu ve eğitim yönlendirmesi hakkında ailelere yönelik sade bir başlangıç rehberi.",
    category: "RAM Rehberi",
    publishedAt: "2026-07-12",
    readingTime: "4 dk okuma",
    reviewedAt: "2026-07-12",
    cover: {
      alt: "RAM süreci rehberini temsil eden dekoratif kapak görseli",
      tone: "navy",
    },
  },
  {
    slug: "otizm-belirtileri-ve-destek",
    title: "Otizm Hakkında Bilinmesi Gerekenler",
    excerpt: "Otizm spektrumunu anlamaya ve destek süreci için doğru yönlendirmeyi aramaya yönelik bilgiler.",
    category: "Eğitim Grupları",
    publishedAt: "2026-07-10",
    readingTime: "5 dk okuma",
    reviewedAt: "2026-07-10",
    cover: {
      alt: "Otizm hakkında bilgilendirme yazısını temsil eden dekoratif kapak görseli",
      tone: "aqua",
    },
  },
  {
    slug: "evde-destek-onerileri",
    title: "Evde Destekleyici Rutinler Oluşturmak",
    excerpt: "Günlük yaşamda iletişimi ve katılımı destekleyebilecek küçük, uygulanabilir öneriler.",
    category: "Evde Destek",
    publishedAt: "2026-07-08",
    readingTime: "4 dk okuma",
    reviewedAt: "2026-07-08",
    cover: {
      src: "/images/coloring-activity.webp",
      alt: "Boyama etkinliğinde çalışan çocukların elleri",
      tone: "mint",
    },
  },
  {
    slug: "gorsel-rutin-kartlari",
    title: "Evde Görsel Rutin Kartları Nasıl Kullanılır?",
    excerpt: "Günün akışını anlaşılır hale getirmek için basit görsel kartlarla başlanabilecek uygulama önerileri.",
    category: "Evde Destek",
    publishedAt: "2026-07-07",
    readingTime: "3 dk okuma",
    reviewedAt: "2026-07-07",
    cover: {
      src: "/images/coloring-activity.webp",
      alt: "Ev etkinliği sırasında kullanılan renkli çalışma materyalleri",
      tone: "sky",
    },
  },
  {
    slug: "evde-iletisim-firsatlari",
    title: "Günlük Yaşamda İletişim Fırsatları Oluşturmak",
    excerpt: "Yemek, oyun ve hazırlanma anlarında çocuğun iletişimini destekleyebilecek küçük düzenlemeler.",
    category: "Evde Destek",
    publishedAt: "2026-07-06",
    readingTime: "4 dk okuma",
    reviewedAt: "2026-07-06",
    cover: {
      alt: "Evde iletişim fırsatlarını temsil eden dekoratif kapak görseli",
      tone: "mint",
    },
  },
  {
    slug: "down-sendromu-hakkinda",
    title: "Down Sendromu Hakkında Temel Bilgiler",
    excerpt: "Ailelerin gelişimsel destek sürecini anlamasına yardımcı olacak genel bilgiler.",
    category: "Eğitim Grupları",
    publishedAt: "2026-07-05",
    readingTime: "4 dk okuma",
    reviewedAt: "2026-07-05",
    cover: {
      alt: "Down sendromu hakkında bilgilendirme yazısını temsil eden dekoratif kapak görseli",
      tone: "sky",
    },
  },
];

// Categories are derived from published content so empty, non-functional filters
// never appear. Adding an article with a new category creates its filter automatically.
export const articleCategories = [...new Set(articles.map((article) => article.category))];

export const articleModuleLoaders = {
  "ram-sureci-rehberi": () => import("@/content/articles/ram-sureci-rehberi.mdx"),
  "otizm-belirtileri-ve-destek": () => import("@/content/articles/otizm-belirtileri-ve-destek.mdx"),
  "evde-destek-onerileri": () => import("@/content/articles/evde-destek-onerileri.mdx"),
  "gorsel-rutin-kartlari": () => import("@/content/articles/gorsel-rutin-kartlari.mdx"),
  "evde-iletisim-firsatlari": () => import("@/content/articles/evde-iletisim-firsatlari.mdx"),
  "down-sendromu-hakkinda": () => import("@/content/articles/down-sendromu-hakkinda.mdx"),
} as const;
