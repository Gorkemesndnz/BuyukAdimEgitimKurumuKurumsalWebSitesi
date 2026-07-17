"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent } from "react";
import { siteConfig } from "@/data/site";
import { Icon } from "@/components/ui/icon";

const SLIDE_DURATION_MS = 7000;
const TRANSITION_DURATION_MS = 850;

type HeroSlide = {
  title: string;
  description: string;
  tone: "aqua" | "mint" | "sky";
  image?: string;
  imageAlt?: string;
};

const slides: HeroSlide[] = [
  {
    title: "Her adımda birlikte güçleniyoruz.",
    description: "Bireyin ihtiyaçlarını, ailenin yolculuğunu ve güvenli bir öğrenme ortamını merkeze alan destek yaklaşımı.",
    tone: "aqua",
  },
  {
    title: "Yolculuğu birlikte planlayalım.",
    description: "Sorularınızı dinlemek, süreci anlaşılır kılmak ve doğru yönlendirmeyi birlikte değerlendirmek için buradayız.",
    tone: "mint",
    image: "/images/coloring-activity.webp",
    imageAlt: "Boyama etkinliği yapan çocuklar",
  },
  {
    title: "Bireye özel hedefler, sıcak bir ortam.",
    description: "Eğitim ve rehabilitasyon sürecini, bireyin güçlü yönlerini dikkate alarak şekillendiriyoruz.",
    tone: "sky",
  },
] as const;

const tones = {
  aqua: "from-brand via-brand to-[#00aabd]",
  mint: "from-[#0b7f86] via-[#159a9e] to-[#63bfad]",
  sky: "from-[#075d75] via-[#037b96] to-[#24b5c2]",
};

function BrandIllustration() {
  return <div className="soft-shadow relative aspect-square overflow-hidden rounded-[2.4rem] border border-white/20 bg-white/12"><div className="absolute inset-5 rounded-[2rem] border border-white/20" /><div className="absolute left-[16%] top-[17%] h-[27%] w-[27%] rounded-full bg-white/90" /><div className="absolute right-[15%] top-[17%] h-[27%] w-[27%] rounded-full bg-white/90" /><div className="absolute left-[14%] top-[40%] h-[41%] w-[38%] rounded-[45%_45%_50%_50%] bg-white/92" /><div className="absolute right-[14%] top-[40%] h-[41%] w-[38%] rounded-[45%_45%_50%_50%] bg-white/92" /><div className="absolute left-1/2 top-[38%] h-[36%] w-[36%] -translate-x-1/2 rotate-45 rounded-[28%] bg-brand" /><div className="absolute left-1/2 top-[43%] h-[26%] w-[26%] -translate-x-1/2 rotate-45 rounded-[30%] bg-white" /><div className="absolute left-[10%] top-[9%] h-3 w-3 rounded-full bg-white/80" /><div className="absolute left-[18%] top-[4%] h-5 w-5 rounded-full bg-white/80" /><div className="absolute right-[18%] top-[4%] h-5 w-5 rounded-full bg-white/80" /><div className="absolute right-[10%] top-[9%] h-3 w-3 rounded-full bg-white/80" /></div>;
}

function HeroVisual({ slide }: { slide: HeroSlide }) {
  return <div className="relative mx-auto w-full max-w-md lg:max-w-[32rem] lg:justify-self-end lg:self-center" aria-hidden="true">
    {slide.image ? <div className="soft-shadow relative aspect-square overflow-hidden rounded-[2.4rem] border border-white/20 bg-white/12"><Image src={slide.image} alt={slide.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-tr from-brand/45 via-transparent to-white/10" /></div> : <BrandIllustration />}
  </div>;
}

function HeroContactButton() {
  return (
    <Link
      href={siteConfig.phoneHref}
      aria-label={`Hemen arayın: ${siteConfig.phoneDisplay}`}
      className="focus-ring group inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-5 text-sm font-extrabold text-brand-dark shadow-[0_12px_24px_rgba(0,122,146,0.22)] transition-colors hover:bg-sky"
    >
      <span className="relative h-5 w-[8.75rem] overflow-hidden text-center leading-5">
        <span className="absolute inset-0 transition duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0 motion-reduce:transition-none">Hemen Arayın</span>
        <span className="absolute inset-0 translate-y-full opacity-0 transition duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">{siteConfig.phoneDisplay}</span>
      </span>
      <Icon name="arrow" className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5 motion-reduce:transition-none" />
    </Link>
  );
}

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [leavingSlide, setLeavingSlide] = useState<number | null>(null);
  const [progressKey, setProgressKey] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDocumentHidden, setIsDocumentHidden] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const slide = slides[active];
  const canAutoAdvance = !prefersReducedMotion && !isPausedByUser && !isFocusWithin && !isHovered && !isDocumentHidden;
  const progressStyle = { "--hero-slide-duration": `${SLIDE_DURATION_MS}ms` } as CSSProperties;

  const selectSlide = useCallback((index: number) => {
    if (index === active) return;
    setLeavingSlide(prefersReducedMotion ? null : active);
    setActive(index);
    setProgressKey((current) => current + 1);
  }, [active, prefersReducedMotion]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let target = index;
    if (event.key === "ArrowRight") target = (index + 1) % slides.length;
    else if (event.key === "ArrowLeft") target = (index - 1 + slides.length) % slides.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = slides.length - 1;
    else return;
    event.preventDefault();
    selectSlide(target);
    tabRefs.current[target]?.focus();
  };

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocusWithin(false);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);
    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const syncVisibility = () => setIsDocumentHidden(document.hidden);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (!canAutoAdvance) return;
    const timer = window.setTimeout(() => selectSlide((active + 1) % slides.length), SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [active, progressKey, canAutoAdvance, selectSlide]);

  useEffect(() => {
    if (leavingSlide === null) return;
    const timer = window.setTimeout(() => setLeavingSlide(null), TRANSITION_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [leavingSlide]);

  return (
    <section
      className="relative isolate overflow-hidden bg-ink text-white"
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={handleBlur}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-roledescription="carousel"
      aria-label="Öne çıkan bilgiler"
    >
      {leavingSlide !== null ? <div key={`leaving-background-${leavingSlide}`} className={`hero-background-exit absolute inset-0 bg-gradient-to-br ${tones[slides[leavingSlide].tone]}`} /> : null}
      <div key={`active-background-${active}`} className={`hero-background-enter absolute inset-0 bg-gradient-to-br ${tones[slide.tone]}`} />
      <div className="absolute -right-24 top-[-9rem] h-[32rem] w-[32rem] rounded-full border-[3rem] border-white/10" />
      <div className="absolute bottom-[-11rem] left-[42%] h-[24rem] w-[24rem] rounded-full bg-white/7" />
      <div className="absolute bottom-8 right-[12%] hidden h-28 w-28 rounded-full dot-grid opacity-45 lg:block" />

      <div className="container-hero relative z-10 grid gap-x-10 gap-y-5 pb-10 pt-28 sm:pt-32 lg:min-h-[48rem] lg:grid-cols-[1.05fr_.95fr] lg:grid-rows-[1fr_auto] lg:items-center lg:pb-14 lg:pt-36">
        <div className="flex min-h-[25.5rem] flex-col min-[360px]:min-h-[22rem] lg:min-h-0 lg:self-stretch lg:py-8">
          <div id="hero-slide-panel" role="tabpanel" aria-live="polite" aria-atomic="true" className="relative">
            {leavingSlide !== null ? <div className="hero-slide-exit pointer-events-none absolute inset-0" aria-hidden="true"><h1 className="display-title text-white">{slides[leavingSlide].title}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-white/82">{slides[leavingSlide].description}</p></div> : null}
            <div key={`copy-${active}`} className="hero-slide-enter"><h1 className="display-title text-white">{slide.title}</h1><p className="mt-6 max-w-xl text-lg leading-8 text-white/82">{slide.description}</p></div>
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <HeroContactButton />
            <a href={siteConfig.whatsappHref} target="_blank" rel="noreferrer" className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 text-sm font-extrabold text-white transition-colors hover:bg-white hover:text-brand-dark"><Icon name="whatsapp" className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:col-start-1 lg:row-start-2" role="tablist" aria-label="Hero slaytları">
          {slides.map((item, index) => {
            const isActive = active === index;
            return <button ref={(node) => { tabRefs.current[index] = node; }} key={item.title} type="button" onClick={() => selectSlide(index)} onKeyDown={(event) => handleTabKeyDown(event, index)} role="tab" aria-selected={isActive} aria-controls="hero-slide-panel" tabIndex={isActive ? 0 : -1} aria-label={`${index + 1}. slaytı göster`} className="focus-ring flex h-11 w-11 items-center justify-center rounded-full">
              <span className={`relative h-2 overflow-hidden rounded-full transition-all ${isActive ? "w-11 bg-white/30" : "w-5 bg-white/40 hover:bg-white/70"}`}>
                {isActive ? <span key={`${progressKey}-${canAutoAdvance}`} style={progressStyle} className={`hero-progress absolute inset-y-0 left-0 w-full bg-white ${canAutoAdvance ? "" : "hero-progress-paused"}`} aria-hidden="true" /> : null}
              </span>
            </button>;
          })}
          <button type="button" onClick={() => setIsPausedByUser((value) => !value)} className="focus-ring ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-dark" aria-label={isPausedByUser ? "Slaytları devam ettir" : "Slaytları duraklat"} aria-pressed={isPausedByUser}>
            <span aria-hidden="true" className="text-sm font-black">{isPausedByUser ? "▶" : "Ⅱ"}</span>
          </button>
        </div>

        <div className="relative min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {leavingSlide !== null ? <div className="hero-slide-exit pointer-events-none absolute inset-0" aria-hidden="true"><HeroVisual slide={slides[leavingSlide]} /></div> : null}
          <div key={`visual-${active}`} className="hero-slide-enter relative"><HeroVisual slide={slide} /></div>
        </div>
      </div>
    </section>
  );
}
