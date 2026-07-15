"use client";

import { useId, useState } from "react";
import { Icon } from "@/components/ui/icon";

type Item = { question: string; answer: string };

export function FaqList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const listId = useId();

  return (
    <div className="grid gap-3">
      {items.map((item, index) => {
        const isOpen = open === index;
        const triggerId = `${listId}-trigger-${index}`;
        const panelId = `${listId}-panel-${index}`;

        return (
          <article key={item.question} className="overflow-hidden rounded-2xl border border-line bg-white">
            <button
              id={triggerId}
              type="button"
              className="focus-ring flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="font-extrabold tracking-[-0.02em] text-ink">{item.question}</span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky text-brand transition-transform ${isOpen ? "rotate-180" : ""}`}
              >
                <Icon name="chevron" className="h-4 w-4" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="border-t border-line px-5 py-4 text-sm leading-6 text-ink-soft"
            >
              {item.answer}
            </div>
          </article>
        );
      })}
    </div>
  );
}
