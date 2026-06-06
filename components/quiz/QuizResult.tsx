"use client";

import { RotateCcw, Trophy } from "lucide-react";

import { ButtonLink, HandButton } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";

interface QuizResultProps {
  score: number;
  total: number;
  onRestart: () => void;
}

export function QuizResult({ score, total, onRestart }: QuizResultProps) {
  const percentage = Math.round((score / total) * 100);

  return (
    <PaperCard className="mx-auto max-w-2xl p-8 text-center" decoration="tack">
      <div className="rough-icon mx-auto mb-5 h-20 w-20 bg-[color:var(--color-postit)]">
        <Trophy size={42} strokeWidth={2.8} />
      </div>
      <p className="sticky-label mx-auto mb-4 w-fit">Hoàn thành</p>
      <h2 className="font-heading text-5xl font-bold">
        Hoàn thành bài kiểm tra
      </h2>
      <p className="mt-4 text-2xl leading-8">
        Em trả lời đúng {score} / {total} câu. Điểm hôm nay là {percentage}%.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <HandButton onClick={onRestart}>
          <RotateCcw size={20} strokeWidth={2.8} />
          Làm lại
        </HandButton>
        <ButtonLink href="/flashcards" variant="secondary">
          Ôn bằng thẻ
        </ButtonLink>
      </div>
    </PaperCard>
  );
}
