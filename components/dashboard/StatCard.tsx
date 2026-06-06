import type { LucideIcon } from "lucide-react";

import { PaperCard } from "@/components/shared/PaperCard";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  note: string;
  rotate?: "-2" | "-1" | "0" | "1" | "2";
}

export function StatCard({
  icon: Icon,
  label,
  value,
  note,
  rotate = "0",
}: StatCardProps) {
  return (
    <PaperCard className="p-5" rotate={rotate}>
      <div className="flex items-start gap-4">
        <div className="rough-icon bg-[color:var(--color-postit)]">
          <Icon size={26} strokeWidth={2.8} />
        </div>
        <div>
          <p className="text-lg text-[color:var(--color-muted-ink)]">{label}</p>
          <p className="font-heading text-4xl font-bold">{value}</p>
          <p className="text-base text-[color:var(--color-muted-ink)]">{note}</p>
        </div>
      </div>
    </PaperCard>
  );
}
