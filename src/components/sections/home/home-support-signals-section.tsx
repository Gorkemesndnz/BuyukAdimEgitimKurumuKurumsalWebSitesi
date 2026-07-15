"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ButtonLink } from "@/components/ui/button-link";
import { Icon } from "@/components/ui/icon";
import { ShineBorder } from "@/components/ui/shine-border";
import { supportSignals } from "@/data/home";

const shineColors = ["#0d7a87", "#0db3c9", "#8fe3e8", "#007a92"];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { y: 12 },
  visible: {
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HomeSupportSignalsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section className="bg-sky/70" aria-labelledby="support-signals-heading">
      <div className="container-page section-space">
        <motion.div
          className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch"
          variants={containerVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            variants={itemVariants}
            className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#005e73_0%,#007a92_58%,#0b9aae_100%)] p-7 text-white sm:p-9"
          >
            <div className="dot-grid absolute -bottom-5 -right-5 h-40 w-40 opacity-25" aria-hidden="true" />
            <span className="relative text-xs font-extrabold uppercase tracking-[0.13em] text-white/75">
              Ne zaman bilgi almalıyım?
            </span>
            <h2
              id="support-signals-heading"
              className="relative mt-5 max-w-[14ch] text-3xl font-extrabold leading-[1.08] tracking-[-0.05em] sm:text-4xl"
            >
              Aklınıza takılan bir gözlem varsa, ilk adımı ertelemeyin.
            </h2>
            <p className="relative mt-5 max-w-xl text-[0.98rem] leading-7 text-white/82">
              Her farklılık bir tanı anlamına gelmez. Ancak günlük yaşamda tekrar eden ve sizi düşündüren durumları bir uzmanla konuşmak, izlenebilecek yolu netleştirmeye yardımcı olabilir.
            </p>
            <p className="relative mt-5 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm leading-6 text-white/85">
              Bu gözlemler tek başına tanı veya değerlendirme sonucu değildir.
            </p>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/iletisim" variant="light" icon>
                Sorunuzu paylaşın
              </ButtonLink>
              <Link
                href="#ilk-adimlar"
                className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-5 text-sm font-extrabold text-white transition-colors hover:border-white/65 hover:bg-white/10"
              >
                İlk adımları inceleyin
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {supportSignals.map((signal) => (
              <motion.article
                key={signal.title}
                variants={itemVariants}
                className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-white p-6"
              >
                <ShineBorder
                  shineColor={shineColors}
                  borderWidth={1.1}
                  duration={9}
                  className="opacity-0 transition-opacity duration-300 motion-safe:[animation-play-state:paused] group-hover:opacity-100 group-hover:motion-safe:[animation-play-state:running]"
                />
                <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-sky text-brand">
                  <Icon name={signal.icon} className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 text-lg font-extrabold tracking-[-0.035em] text-ink">
                  {signal.title}
                </h3>
                <p className="relative mt-3 text-sm leading-6 text-ink-soft">{signal.description}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
