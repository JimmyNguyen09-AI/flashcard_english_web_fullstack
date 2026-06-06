import type { ReactNode } from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? <p className="sticky-label mb-3 w-fit">{eyebrow}</p> : null}
        <h2 className="font-heading text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-xl leading-8 text-[color:var(--color-muted-ink)]">
            {description}
          </p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
