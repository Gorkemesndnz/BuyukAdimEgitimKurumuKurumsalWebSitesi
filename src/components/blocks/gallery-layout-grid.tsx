"use client";

import { ImageIcon } from "lucide-react";
import { LayoutGrid, type LayoutGridCard } from "@/components/ui/layout-grid";
import type { GalleryItem } from "@/data/gallery";

const toneClasses: Record<GalleryItem["tone"], string> = {
  aqua: "bg-gradient-to-br from-[#dff8fa] to-[#8bdbe5] text-brand",
  sky: "bg-gradient-to-br from-[#e9f2ff] to-[#a9cff2] text-[#286e9f]",
  mint: "bg-gradient-to-br from-[#e7f8ed] to-[#a8dabe] text-[#227354]",
  navy: "bg-gradient-to-br from-[#e9eefc] to-[#9eb3e7] text-[#405a91]",
  sun: "bg-gradient-to-br from-[#fff7df] to-[#f4d68a] text-[#a76d00]",
  rose: "bg-gradient-to-br from-[#fff0f0] to-[#efb4bd] text-[#aa5160]",
};

const cardShapes = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-2",
  "",
  "lg:col-span-3",
];

function toLayoutGridCard(item: GalleryItem, index: number, compact: boolean): LayoutGridCard {
  return {
    id: item.id,
    title: item.title,
    eyebrow: item.tag,
    thumbnail: item.image,
    imageAlt: item.title,
    className: compact ? undefined : cardShapes[index % cardShapes.length],
    fallbackClassName: toneClasses[item.tone],
    fallback: (
      <>
        <div className="dot-grid absolute inset-0 opacity-25" />
        <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/70 shadow-sm">
          <ImageIcon className="h-7 w-7" aria-hidden="true" />
        </div>
      </>
    ),
  };
}

export function GalleryLayoutGrid({ items, compact = false, navigationItems }: { items: GalleryItem[]; compact?: boolean; navigationItems?: GalleryItem[] }) {
  const cards = items.map((item, index) => toLayoutGridCard(item, index, compact));
  const navigationCards = (navigationItems ?? items).map((item, index) => toLayoutGridCard(item, index, compact));

  return <LayoutGrid cards={cards} navigationCards={navigationCards} />;
}
