"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { GalleryCard } from "@/components/blocks/gallery-card";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { GalleryAlbumSummary, GalleryItemSummary } from "@/sanity/lib/gallery";
import type { SectionContent } from "@/sanity/lib/marketing";

type AlbumPreview = {
  album: GalleryAlbumSummary;
  cover: GalleryItemSummary;
};

function GalleryAlbumPreviewCard({ album, cover, index, shouldReduceMotion, showSwipeHint }: AlbumPreview & { index: number; shouldReduceMotion: boolean | null; showSwipeHint: boolean }) {
  const [isNudgeReady, setIsNudgeReady] = useState(false);
  const isHintVisible = isNudgeReady && showSwipeHint;

  return (
    <motion.div
      className="w-[min(82vw,20rem)] shrink-0 snap-start md:w-auto"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onViewportEnter={() => {
        if (index === 0 && !shouldReduceMotion) setIsNudgeReady(true);
      }}
    >
      <div className={isHintVisible ? "gallery-album-swipe-hint" : undefined}>
        <GalleryCard item={cover} href={`/galeri#album-${album.slug}`} title={album.title} tag={album.tag} />
      </div>
      {isHintVisible ? <span aria-hidden="true" className="gallery-swipe-copy mt-2 flex items-center justify-end gap-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-brand-dark md:hidden"><span>Sağa kaydırın</span><ArrowRight className="h-3.5 w-3.5" /></span> : null}
    </motion.div>
  );
}

export function HomeGalleryPreviewSection({albums, items, copy, buttonLabel}: {albums: GalleryAlbumSummary[]; items: GalleryItemSummary[]; copy: SectionContent; buttonLabel: string}) {
  const shouldReduceMotion = useReducedMotion();
  const [hasDismissedSwipeHint, setHasDismissedSwipeHint] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const albumPreviews = albums.map((album) => ({
    album,
    cover: items.find((item) => item.albumId === album.id && item.featured) || items.find((item) => item.albumId === album.id),
  })).filter((preview): preview is AlbumPreview => Boolean(preview.cover));

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;

    const horizontalDistance = Math.abs(event.clientX - start.x);
    const verticalDistance = Math.abs(event.clientY - start.y);
    if (horizontalDistance >= 24 && horizontalDistance > verticalDistance) setHasDismissedSwipeHint(true);
  };

  if (!albumPreviews.length) return null;
  return (
    <section className="container-page section-space">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        align="center"
      >
        <ButtonLink href="/galeri" variant="secondary" icon>
          {buttonLabel}
        </ButtonLink>
      </SectionHeading>
      <div data-testid="home-gallery-albums" className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-4" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { pointerStart.current = null; }}>
        {albumPreviews.map(({ album, cover }, index) => (
          <GalleryAlbumPreviewCard key={album.id} album={album} cover={cover} index={index} shouldReduceMotion={shouldReduceMotion} showSwipeHint={index === 0 && !hasDismissedSwipeHint && !shouldReduceMotion} />
        ))}
      </div>
    </section>
  );
}
