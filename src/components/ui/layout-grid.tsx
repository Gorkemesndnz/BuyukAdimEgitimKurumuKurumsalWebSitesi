"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export type LayoutGridCard = {
  id: number | string;
  title: string;
  eyebrow?: string;
  content?: ReactNode;
  className?: string;
  thumbnail?: string;
  imageAlt?: string;
  fallback?: ReactNode;
  fallbackClassName?: string;
};

interface LayoutGridProps {
  cards: LayoutGridCard[];
  className?: string;
}

export function LayoutGrid({ cards, className }: LayoutGridProps) {
  const [selected, setSelected] = useState<LayoutGridCard | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openCard = (card: LayoutGridCard) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelected(card);
  };

  useEffect(() => {
    if (!selected) return;

    const shell = document.querySelector<HTMLElement>(".page-shell");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (shell) {
      shell.inert = true;
      shell.setAttribute("aria-hidden", "true");
    }

    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLElement>("[data-dialog-close]")?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelected(null);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])")];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (shell) {
        shell.inert = false;
        shell.removeAttribute("aria-hidden");
      }
      openerRef.current?.focus();
    };
  }, [selected]);

  const modal = typeof document !== "undefined"
    ? createPortal(
        <AnimatePresence>
          {selected ? (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
              <motion.button
                type="button"
                tabIndex={-1}
                aria-label="Büyütülmüş fotoğrafı kapat"
                className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
              />
              <motion.div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="gallery-dialog-title"
                layoutId={`gallery-card-${selected.id}`}
                className="relative h-[min(78vh,48rem)] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/25 bg-ink shadow-2xl"
              >
                <GalleryVisual card={selected} expanded />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/5 to-ink/10" />
                <button
                  type="button"
                  data-dialog-close
                  onClick={() => setSelected(null)}
                  aria-label="Albümü kapat"
                  className="focus-ring absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-ink/55 text-white backdrop-blur-md transition hover:bg-white hover:text-ink"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
                <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ delay: 0.12, duration: 0.3 }} className="absolute inset-x-0 bottom-0 z-10 p-6 text-white sm:p-10">
                  {selected.eyebrow ? <span className="text-xs font-extrabold uppercase tracking-[0.13em] text-aqua">{selected.eyebrow}</span> : null}
                  <h2 id="gallery-dialog-title" className="mt-2 text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">{selected.title}</h2>
                  {selected.content ? <div className="mt-3 max-w-2xl text-sm leading-6 text-white/75">{selected.content}</div> : null}
                </motion.div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>,
        document.body,
      )
    : null;

  return (
    <>
      <div className={cn("relative grid auto-rows-[15rem] grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
        {cards.map((card) => (
          <div key={card.id} className={cn("relative min-h-[15rem]", card.className)}>
            <motion.button type="button" layoutId={`gallery-card-${card.id}`} onClick={() => openCard(card)} aria-label={`${card.title} fotoğrafını büyüt`} className="focus-ring group relative h-full w-full overflow-hidden rounded-[1.75rem] border border-brand/10 bg-white text-left">
              <GalleryVisual card={card} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                {card.eyebrow ? <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-white/75">{card.eyebrow}</span> : null}
                <h2 className="mt-1 text-xl font-extrabold tracking-[-0.035em]">{card.title}</h2>
              </div>
            </motion.button>
          </div>
        ))}
      </div>
      {modal}
    </>
  );
}

function GalleryVisual({ card, expanded = false }: { card: LayoutGridCard; expanded?: boolean }) {
  if (!card.thumbnail) {
    return <motion.div layoutId={`gallery-image-${card.id}`} className={cn("absolute inset-0 overflow-hidden", card.fallbackClassName)}>{card.fallback}</motion.div>;
  }

  return <Image src={card.thumbnail} alt={card.imageAlt ?? card.title} fill sizes={expanded ? "(min-width: 1024px) 1024px, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className={cn("object-cover transition duration-700", expanded ? "object-center" : "object-center group-hover:scale-[1.035]")} />;
}
