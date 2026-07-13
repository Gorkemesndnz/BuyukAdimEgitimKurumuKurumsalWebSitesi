import Link from "next/link";

export function BrandMark({ inverted = false, responsive = false }: { inverted?: boolean; responsive?: boolean }) {
  return (
    <Link href="/" className={`focus-ring inline-flex items-center gap-2.5 rounded-xl ${inverted ? "text-white" : "text-brand-dark"}`} aria-label="Özel Büyük Adım ana sayfa">
      <svg viewBox="0 0 48 48" className={`${responsive ? "h-9 w-9 lg:h-11 lg:w-11" : "h-11 w-11"} shrink-0`} aria-hidden="true">
        <defs>
          <linearGradient id="brand-gradient" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#18bed1" />
            <stop offset="1" stopColor="#00718a" />
          </linearGradient>
        </defs>
        <path d="M24 42S7.8 31.6 7.8 19.3a8.2 8.2 0 0 1 14.7-5l1.5 2 1.5-2a8.2 8.2 0 0 1 14.7 5C40.2 31.6 24 42 24 42Z" fill="url(#brand-gradient)" />
        <path d="M17.4 12.3a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2ZM30.6 12.3a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z" fill="url(#brand-gradient)" />
        <path d="M24 34.6s-7.3-4.7-7.3-10.2a3.7 3.7 0 0 1 6.6-2.3l.7 1 .7-1a3.7 3.7 0 0 1 6.6 2.3C31.3 29.9 24 34.6 24 34.6Z" fill="white" />
      </svg>
      <span className="leading-none">
        <span className="block text-[0.62rem] font-bold uppercase tracking-[0.15em] opacity-80">Özel</span>
        <span className={`${responsive ? "text-lg lg:text-xl" : "text-xl"} block font-extrabold tracking-[-0.08em]`}>Büyük Adım</span>
        <span className="mt-0.5 block text-[0.53rem] font-bold uppercase tracking-[0.08em] opacity-80">Eğitim ve Rehabilitasyon</span>
      </span>
    </Link>
  );
}
