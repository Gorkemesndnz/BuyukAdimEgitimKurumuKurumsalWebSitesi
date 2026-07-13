"use client";

import { FirstStepsSection } from "@/components/sections/first-steps";
import { firstSteps } from "@/data/first-steps";

export function HomeFirstStepsSection() {
  return <FirstStepsSection steps={firstSteps} />;
}
