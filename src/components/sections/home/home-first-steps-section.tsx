import { FirstStepsSection } from "@/components/sections/first-steps";
import type { FirstStepContent, SectionContent } from "@/sanity/lib/marketing";

export function HomeFirstStepsSection({copy, steps}: {copy: SectionContent; steps: FirstStepContent[]}) {
  if (!steps.length) return null;
  return (
    <FirstStepsSection
      sectionId="ilk-adimlar"
      eyebrow={copy.eyebrow}
      heading={copy.title}
      description={copy.description}
      steps={steps}
    />
  );
}
