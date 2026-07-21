import type { IconName } from "@/data/services";

export interface Step {
  icon: IconName;
  title: string;
  description: string;
  stepNumber: number;
}

export interface FirstStepsSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  sectionId?: string;
  steps: Step[];
}
