import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { ArticleMeta } from "@/data/articles";

type ArticleCoverProps = {
  article: Pick<ArticleMeta, "category" | "cover" | "title" | "video">;
  className?: string;
  priority?: boolean;
  showBadge?: boolean;
};

const coverTones = {
  aqua: "from-[#006c82] via-brand to-[#0db3c9]",
  sky: "from-[#0a6381] via-[#007a92] to-[#55c7d1]",
  mint: "from-[#136e75] via-[#159a9e] to-[#8ed3bd]",
  navy: "from-[#123d4a] via-[#005e73] to-[#0d7a87]",
} as const;

export function ArticleCover({ article, className = "", priority = false, showBadge = true }: ArticleCoverProps) {
  const hasImage = Boolean(article.cover.src);

  return (
    <div className={`relative isolate overflow-hidden bg-gradient-to-br ${coverTones[article.cover.tone]} ${className}`}>
      {hasImage ? (
        <Image src={article.cover.src!} alt={article.cover.alt} fill priority={priority} sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
      ) : (
        <>
          <div aria-hidden="true" className="absolute -right-12 -top-12 h-52 w-52 rounded-full border-[1.8rem] border-white/15" />
          <div aria-hidden="true" className="dot-grid absolute bottom-0 left-0 h-36 w-40 opacity-35" />
          <Icon name={article.category === "RAM Rehberi" ? "route" : article.category === "Evde Destek" ? "home" : "book"} className="absolute right-8 top-8 h-16 w-16 text-white/25" />
        </>
      )}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
      {showBadge ? (
        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-white/12 px-3 py-1.5 text-xs font-extrabold text-white backdrop-blur-sm">
          {article.category}
        </span>
      ) : null}
      {article.video ? (
        <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand shadow-lg" aria-label="Bu yazıda video bulunuyor">
          <span aria-hidden="true" className="ml-0.5 h-0 w-0 border-b-[6px] border-l-[9px] border-t-[6px] border-b-transparent border-t-transparent border-l-brand" />
        </span>
      ) : null}
    </div>
  );
}
