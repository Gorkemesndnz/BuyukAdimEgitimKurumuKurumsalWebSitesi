import Image from "next/image";
import Link from "next/link";
import type { GalleryItemSummary } from "@/sanity/lib/gallery";

type GalleryCardProps = {
  item: GalleryItemSummary;
  large?: boolean;
  href?: string;
  title?: string;
  tag?: string;
};

export function GalleryCard({ item, large = false, href, title = item.title, tag = "" }: GalleryCardProps) {
  const card = (
    <div className={`group relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#dff8fa] to-[#8bdbe5] text-brand ${large ? "min-h-72" : "min-h-52"}`}>
      <Image src={item.image} alt={item.imageAlt || title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-brand/15" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent p-5 text-white">
        <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-white/75">{tag}</span>
        <h3 className="heading-card mt-1">{title}</h3>
      </div>
    </div>
  );

  return href ? <Link href={href} aria-label={`${title} albümünü aç`} className="focus-ring block rounded-[1.5rem]">{card}</Link> : card;
}
