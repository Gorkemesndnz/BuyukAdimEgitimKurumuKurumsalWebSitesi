import { useEffect, useState, type RefObject } from "react";
import { firstStepsVisualConfig } from "./config";

export function useStableIntersection(
  targetRef: RefObject<HTMLElement | null>,
  reduceMotion: boolean,
) {
  const [isVisible, setIsVisible] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setIsVisible(true);
      return;
    }

    const target = targetRef.current;
    if (!target) return;

    const { enterRatio, exitRatio, rootMargin } = firstStepsVisualConfig.intersection;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible((wasVisible) => {
          if (wasVisible) {
            return entry.isIntersecting && entry.intersectionRatio > exitRatio;
          }

          return entry.isIntersecting && entry.intersectionRatio >= enterRatio;
        });
      },
      {
        rootMargin,
        threshold: [0, exitRatio, enterRatio, 1],
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [reduceMotion, targetRef]);

  return isVisible;
}
