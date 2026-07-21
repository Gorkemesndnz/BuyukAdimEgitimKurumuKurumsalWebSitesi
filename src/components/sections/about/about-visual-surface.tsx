import type { ReactNode } from "react";
import Image from "next/image";

export type AboutVisual = {src?: string; alt: string; label: string};

type AboutVisualSurfaceProps = {
  visual: AboutVisual;
  className?: string;
  monogram?: string;
  children?: ReactNode;
  showLabel?: boolean;
};

export function AboutVisualSurface({ visual, className = "", monogram, children, showLabel = true }: AboutVisualSurfaceProps) {
  const hasImage = Boolean(visual.src);

  return (
    <div
      className={`relative isolate overflow-hidden bg-[radial-gradient(circle_at_82%_12%,rgba(120,225,233,0.42),transparent_30%),linear-gradient(135deg,#005e73_0%,#007a92_55%,#0db3c9_100%)] ${className}`}
    >
      {hasImage ? (
        <Image src={visual.src!} alt={visual.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      ) : (
        <>
          <div aria-hidden="true" className="absolute -right-10 -top-12 h-52 w-52 rounded-full border-[1.8rem] border-white/15" />
          <div aria-hidden="true" className="dot-grid absolute -bottom-6 -left-6 h-36 w-36 opacity-30" />
          {monogram ? (
            <span aria-hidden="true" className="absolute bottom-7 right-7 flex size-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-lg font-extrabold tracking-wide text-white/90">
              {monogram}
            </span>
          ) : null}
        </>
      )}
      {showLabel ? (
        <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white/90 backdrop-blur-sm">
          {visual.label}
        </span>
      ) : null}
      {children}
    </div>
  );
}
