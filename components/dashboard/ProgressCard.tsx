import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";

interface ProgressCardProps {
  title: string;
  description: string;
  value: number;
}

export function ProgressCard({ title, description, value }: ProgressCardProps) {
  return (
    <PaperCard className="space-y-4 p-5" decoration="tape">
      <div>
        <h3 className="font-heading text-3xl font-bold">{title}</h3>
        <p className="text-lg leading-7 text-[color:var(--color-muted-ink)]">
          {description}
        </p>
      </div>
      <ProgressBar value={value} label="Tiến độ" />
    </PaperCard>
  );
}
