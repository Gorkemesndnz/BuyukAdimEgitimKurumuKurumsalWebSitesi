export const firstStepsVisualConfig = {
  shineColors: ["var(--color-brand-dark)", "var(--theme-accent-soft)", "var(--color-theme-on-dark)", "var(--color-brand)"],
  intersection: {
    enterRatio: 0.4,
    exitRatio: 0.22,
    rootMargin: "-10% 0px -10% 0px",
  },
  cardMotion: {
    hidden: { y: 24, scale: 0.985 },
    visible: { y: 0, scale: 1 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;
