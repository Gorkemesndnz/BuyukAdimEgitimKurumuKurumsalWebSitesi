"use client";

import { FirstStepsSection } from "@/components/sections/first-steps";
import { firstSteps } from "@/data/first-steps";

export function HomeFirstStepsSection() {
  return (
    <FirstStepsSection
      sectionId="ilk-adimlar"
      description="Nereden başlayacağınızı bilmiyorsanız yalnız değilsiniz. Amasya'daki özel eğitim ve rehabilitasyon merkezimizde ilk görüşmeden resmî yönlendirme ve destek planına kadar izlenebilecek adımları sade biçimde konuşalım."
      steps={firstSteps}
    />
  );
}
