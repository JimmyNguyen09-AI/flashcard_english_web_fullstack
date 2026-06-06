"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ImageIcon,
  RefreshCcw,
  RotateCcw,
} from "lucide-react";
import { useMemo, useState, useTransition } from "react";

import { HandButton } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
export interface FlashcardWord {
  id: string;
  word: string;
  imageUrl?: string;
  meaningVi: string;
  synonyms?: string;
  antonyms?: string;
  exampleSentence?: string;
  topic?: string;
  isKnown?: boolean;
  pronunciation?: string;
  wordType?: string;
  difficulty?: string;
  exampleEn?: string;
  exampleVi?: string;
}

interface FlashcardDeckProps {
  words: FlashcardWord[];
  onMarkKnown?: (wordId: string) => Promise<void>;
}

export function FlashcardDeck({ words, onMarkKnown }: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownIds, setKnownIds] = useState<Set<string>>(
    () => new Set(words.filter((word) => word.isKnown).map((word) => word.id)),
  );
  const [isPending, startTransition] = useTransition();

  const currentWord = words[currentIndex];
  const progress = useMemo(
    () =>
      words.length > 0 ? Math.round((knownIds.size / words.length) * 100) : 0,
    [knownIds.size, words.length],
  );

  function goToNext() {
    setIsFlipped(false);
    setCurrentIndex((index) => (index + 1) % words.length);
  }

  function goToPrevious() {
    setIsFlipped(false);
    setCurrentIndex((index) => (index - 1 + words.length) % words.length);
  }

  function markAsKnown() {
    if (!currentWord) {
      return;
    }

    setKnownIds((previous) => {
      const next = new Set(previous);
      next.add(currentWord.id);
      return next;
    });

    if (onMarkKnown) {
      startTransition(async () => {
        await onMarkKnown(currentWord.id);
      });
    }

    goToNext();
  }

  if (!currentWord) {
    return (
      <PaperCard className="p-8 text-center">
        <h2 className="font-heading text-4xl font-bold">Chưa có từ để học</h2>
        <p className="mt-2 text-xl">Em hãy quay lại sau khi có thêm từ mới.</p>
      </PaperCard>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <PaperCard className="mb-6 p-5" decoration="tape">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg text-[color:var(--color-muted-ink)]">
              Tiến độ học bằng thẻ
            </p>
            <h1 className="font-heading text-4xl font-bold">
              {knownIds.size} / {words.length} từ đã nhớ
            </h1>
          </div>
          <div className="min-w-64">
            <ProgressBar value={progress} />
          </div>
        </div>
      </PaperCard>

      <div className="flashcard-stage">
        <div className={`flashcard-inner ${isFlipped ? "is-flipped" : ""}`}>
          <article className="flashcard-face paper-card p-5 md:p-7">
            <div className="relative mb-6 h-56 overflow-hidden border-[3px] border-[color:var(--color-ink)] bg-[color:var(--color-muted)] md:h-64">
              {currentWord.imageUrl ? (
                <div
                  aria-label={`Hình minh họa cho từ ${currentWord.word}`}
                  className="h-full bg-cover bg-center"
                  role="img"
                  style={{ backgroundImage: `url(${currentWord.imageUrl})` }}
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <ImageIcon size={48} strokeWidth={2.8} />
                  <p className="text-xl">Chưa có hình minh họa</p>
                </div>
              )}
            </div>
            <div className="text-center">
              <p className="sticky-label mx-auto mb-4 w-fit">
                {currentWord.topic ?? "Danh sách từ"}{" "}
                {currentWord.difficulty ? `· ${currentWord.difficulty}` : ""}
              </p>
              <h2 className="font-heading text-6xl font-bold leading-none md:text-7xl">
                {currentWord.word}
              </h2>
              {currentWord.pronunciation || currentWord.wordType ? (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xl">
                  {currentWord.pronunciation ? (
                    <span>{currentWord.pronunciation}</span>
                  ) : null}
                  <span className="sketch-divider hidden h-6 w-10 md:block" />
                  {currentWord.wordType ? <span>{currentWord.wordType}</span> : null}
                </div>
              ) : null}
              <HandButton
                className="mt-8"
                onClick={() => setIsFlipped(true)}
              >
                <RotateCcw size={20} strokeWidth={2.8} />
                Lật thẻ
              </HandButton>
            </div>
          </article>

          <article className="flashcard-face flashcard-back paper-card p-5 md:p-7">
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <p className="sticky-label mb-4 w-fit rotate-1">Mặt sau</p>
                <h2 className="font-heading text-5xl font-bold leading-tight">
                  {currentWord.meaningVi}
                </h2>
                <div className="mt-6 grid gap-4 text-xl md:grid-cols-2">
                  <div className="note-box">
                    <p className="font-heading text-2xl font-bold">
                      Từ đồng nghĩa
                    </p>
                    <p>{currentWord.synonyms || "Chưa thêm"}</p>
                  </div>
                  <div className="note-box">
                    <p className="font-heading text-2xl font-bold">
                      Từ trái nghĩa
                    </p>
                    <p>{currentWord.antonyms || "Chưa thêm"}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-4 text-xl leading-8">
                  <div className="note-box bg-[color:var(--color-postit)]">
                    <p className="font-heading text-2xl font-bold">Ví dụ</p>
                    <p className="font-semibold">
                      {currentWord.exampleSentence ||
                        currentWord.exampleEn ||
                        "Chưa có câu ví dụ."}
                    </p>
                    {currentWord.exampleVi ? <p>{currentWord.exampleVi}</p> : null}
                  </div>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <HandButton onClick={markAsKnown} disabled={isPending}>
                  <CheckCircle2 size={20} strokeWidth={2.8} />
                  {knownIds.has(currentWord.id) ? "Đã nằm trong danh sách" : "Em đã nhớ"}
                </HandButton>
                <HandButton variant="secondary" onClick={goToNext}>
                  <RefreshCcw size={20} strokeWidth={2.8} />
                  Ôn lại
                </HandButton>
                <HandButton variant="ghost" onClick={goToNext}>
                  <ArrowRight size={20} strokeWidth={2.8} />
                  Từ tiếp theo
                </HandButton>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <HandButton variant="secondary" onClick={goToPrevious}>
          <ArrowLeft size={20} strokeWidth={2.8} />
          Từ trước
        </HandButton>
        <HandButton variant="ghost" onClick={() => setIsFlipped(false)}>
          Xem mặt trước
        </HandButton>
        <HandButton variant="secondary" onClick={goToNext}>
          <ArrowRight size={20} strokeWidth={2.8} />
          Từ sau
        </HandButton>
      </div>
    </div>
  );
}
