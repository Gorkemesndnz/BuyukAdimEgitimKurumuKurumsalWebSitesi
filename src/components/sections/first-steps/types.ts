import type { LucideIcon } from "lucide-react";

export interface Step {
  icon: LucideIcon;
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
