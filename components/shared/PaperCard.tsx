import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface PaperCardProps {
  children: ReactNode;
  className?: string;
  decoration?: "tape" | "tack" | "none";
  rotate?: "-2" | "-1" | "0" | "1" | "2";
  style?: CSSProperties;
}

const rotateClasses = {
  "-2": "-rotate-2",
  "-1": "-rotate-1",
  "0": "rotate-0",
  "1": "rotate-1",
  "2": "rotate-2",
};

export function PaperCard({
  children,
  className,
  decoration = "none",
  rotate = "0",
  style,
}: PaperCardProps) {
  return (
    <section
      className={cn(
        "paper-card relative transition-transform duration-100 hover:-translate-y-1",
        rotateClasses[rotate],
        className,
      )}
      style={style}
    >
      {decoration === "tape" ? <span className="paper-tape" /> : null}
      {decoration === "tack" ? <span className="paper-tack" /> : null}
      {children}
    </section>
  );
}
