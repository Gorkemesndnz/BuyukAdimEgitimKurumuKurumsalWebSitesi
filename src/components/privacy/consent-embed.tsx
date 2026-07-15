"use client";

import Link from "next/link";
import { MapPinned, PlayCircle } from "lucide-react";
import { useConsent } from "./consent-provider";

type ConsentEmbedProps = {
  kind: "map" | "video";
  src: string;
  title: string;
  className: string;
  allow?: string;
  allowFullScreen?: boolean;
};

export function ConsentEmbed({ kind, src, title, className, allow, allowFullScreen }: ConsentEmbedProps) {
  const { externalMediaAllowed, allowExternalMedia } = useConsent();
  const Icon = kind === "map" ? MapPinned : PlayCircle;
  const label = kind === "map" ? "Haritayı etkinleştir" : "Videoyu etkinleştir";

  if (externalMediaAllowed) {
    return (
      <iframe
        className={`${className} border-0`}
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow={allow}
        allowFullScreen={allowFullScreen}
      />
    );
  }

  return (
    <div className={`${className} flex flex-col items-center justify-center bg-sky/55 px-6 text-center`}>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand shadow-sm">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <p className="mt-4 max-w-md font-extrabold text-ink">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">Bu harici içerik, tercih vermeden üçüncü taraf bağlantısı kurmaz.</p>
      <button type="button" onClick={allowExternalMedia} className="focus-ring mt-4 min-h-11 rounded-full bg-brand px-5 text-sm font-extrabold text-white hover:bg-brand-dark">
        {label}
      </button>
      <Link href="/cerez-politikasi" className="focus-ring mt-3 text-xs font-bold text-brand underline underline-offset-4">Ayrıntıları inceleyin</Link>
    </div>
  );
}
