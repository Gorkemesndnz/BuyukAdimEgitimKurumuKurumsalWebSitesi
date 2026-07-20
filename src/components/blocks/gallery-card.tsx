import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import type { GalleryItem } from "@/data/gallery";

const tones: Record<string, string> = {
  aqua: "from-[#dff8fa] to-[#8bdbe5] text-brand",
  sky: "from-[#e9f2ff] to-[#a9cff2] text-[#286e9f]",
  mint: "from-[#e7f8ed] to-[#a8dabe] text-[#227354]",
  navy: "from-[#e9eefc] to-[#9eb3e7] text-[#405a91]",
  sun: "from-[#fff7df] to-[#f4d68a] text-[#a76d00]",
  rose: "from-[#fff0f0] to-[#efb4bd] text-[#aa5160]",
};

type GalleryCardProps = {
  item: GalleryItem;
  large?: boolean;
  href?: string;
  title?: string;
  tag?: string;
};

export function GalleryCard({ item, large = false, href, title = item.title, tag = item.tag }: GalleryCardProps) {
  const card = (
    <div className={`group relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br ${tones[item.tone]} ${large ? "min-h-72" : "min-h-52"}`}>
      {item.image ? <><Image src={item.image} alt={title} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-brand/15" /></> : <><div className="absolute inset-0 dot-grid opacity-25" /><div className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/65"><Icon name="image" className="h-6 w-6" /></div></>}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/30 to-transparent p-5 text-white">
        <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.12em] text-white/75">{tag}</span>
        <h3 className="heading-card mt-1">{title}</h3>
      </div>
    </div>
  );

  return href ? <Link href={href} aria-label={`${title} albümünü aç`} className="focus-ring block rounded-[1.5rem]">{card}</Link> : card;
}
