import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type SpinningTextProps = {
  children: string | string[];
  duration?: number;
  reverse?: boolean;
  radius?: number;
  className?: string;
  style?: CSSProperties;
};

export function SpinningText({ children, duration = 20, reverse = false, radius = 5.4, className, style }: SpinningTextProps) {
  const text = Array.isArray(children) ? children.join("") : children;
  const letters = Array.from(`${text} `);

  return (
    <div
      className={cn("spinning-text relative", className)}
      style={{
        "--spinning-text-duration": `${duration}s`,
        "--spinning-text-direction": reverse ? "reverse" : "normal",
        ...style,
      } as CSSProperties}
    >
      {letters.map((letter, index) => (
        <span
          aria-hidden="true"
          key={`${index}-${letter}`}
          className="absolute left-1/2 top-1/2 inline-block"
          style={
            {
              "--index": index,
              "--total": letters.length,
              "--radius": radius,
              transform: "translate(-50%, -50%) rotate(calc(360deg / var(--total) * var(--index))) translateY(calc(var(--radius) * -1ch))",
              transformOrigin: "center",
            } as CSSProperties
          }
        >
          {letter}
        </span>
      ))}
      <span className="sr-only">{text}</span>
    </div>
  );
}
