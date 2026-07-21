"use client";

import { ImageIcon } from "lucide-react";
import { LayoutGrid, type LayoutGridCard } from "@/components/ui/layout-grid";
import type { GalleryItemSummary } from "@/sanity/lib/gallery";
import { formatTurkishDate } from "@/lib/date";


const cardShapes = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-2",
  "",
  "lg:col-span-3",
];

function toLayoutGridCard(item: GalleryItemSummary, index: number, compact: boolean): LayoutGridCard {
  return {
    id: item.id,
    title: item.title,
    eyebrow: item.capturedAt ? formatTurkishDate(item.capturedAt) : undefined,
    thumbnail: item.image,
    imageAlt: item.imageAlt,
    content: item.description,
    className: compact ? undefined : cardShapes[index % cardShapes.length],
    fallbackClassName: "bg-gradient-to-br from-[#dff8fa] to-[#8bdbe5] text-brand",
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

export function GalleryLayoutGrid({ items, compact = false, navigationItems }: { items: GalleryItemSummary[]; compact?: boolean; navigationItems?: GalleryItemSummary[] }) {
  const cards = items.map((item, index) => toLayoutGridCard(item, index, compact));
  const navigationCards = (navigationItems ?? items).map((item, index) => toLayoutGridCard(item, index, compact));

  return <LayoutGrid cards={cards} navigationCards={navigationCards} />;
}
