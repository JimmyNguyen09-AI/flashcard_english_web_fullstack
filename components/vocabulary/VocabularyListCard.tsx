import { BookOpen, Settings } from "lucide-react";

import { ButtonLink } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import type { VocabularyListSummary } from "@/db/queries";

interface VocabularyListCardProps {
  list: VocabularyListSummary;
  rotate?: "-2" | "-1" | "0" | "1" | "2";
}

export function VocabularyListCard({
  list,
  rotate = "0",
}: VocabularyListCardProps) {
  const progress =
    list.totalWords > 0 ? Math.round((list.knownWords / list.totalWords) * 100) : 0;

  return (
    <PaperCard className="flex h-full flex-col gap-5 p-6" rotate={rotate}>
      <div>
        <p className="sticky-label mb-4 w-fit">Danh sách từ</p>
        <h3 className="font-heading text-4xl font-bold leading-tight">
          {list.name}
        </h3>
        <p className="mt-2 text-xl leading-8 text-[color:var(--color-muted-ink)]">
          {list.description || "Chưa có mô tả cho danh sách này."}
        </p>
      </div>

      <div className="mt-auto space-y-4">
        <div className="grid grid-cols-2 gap-3 text-lg">
          <div className="note-box bg-[color:var(--color-postit)]">
            <p className="font-heading text-2xl font-bold">{list.totalWords}</p>
            <p>Tổng số từ</p>
          </div>
          <div className="note-box">
            <p className="font-heading text-2xl font-bold">{list.knownWords}</p>
            <p>Từ đã biết</p>
          </div>
        </div>
        <ProgressBar value={progress} label="Tiến độ" />
        <div className="grid gap-3 sm:grid-cols-2">
          <ButtonLink href={`/flashcards/${list.id}`} className="w-full">
            <BookOpen size={20} strokeWidth={2.8} />
            Bắt đầu học
          </ButtonLink>
          <ButtonLink href="/manage" variant="secondary" className="w-full">
            <Settings size={20} strokeWidth={2.8} />
            Quản lí
          </ButtonLink>
        </div>
      </div>
    </PaperCard>
  );
}
