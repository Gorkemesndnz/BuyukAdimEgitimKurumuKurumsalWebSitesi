export const firstStepsVisualConfig = {
  shineColors: ["#0d7a87", "#0db3c9", "#8fe3e8", "#007a92"],
  intersection: {
    enterRatio: 0.4,
    exitRatio: 0.22,
    rootMargin: "-10% 0px -10% 0px",
  },
  cardMotion: {
    hidden: { opacity: 0.14, y: 24, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
} as const;
