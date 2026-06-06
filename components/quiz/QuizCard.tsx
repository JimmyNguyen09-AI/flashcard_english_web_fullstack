"use client";

import { ArrowRight, CheckCircle2, CircleX } from "lucide-react";
import { useState } from "react";

import { HandButton } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { cn } from "@/lib/utils";
import type { QuizQuestion } from "@/types/vocabulary";

import { QuizResult } from "./QuizResult";

interface QuizCardProps {
  questions: QuizQuestion[];
}

export function QuizCard({ questions }: QuizCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
  const progress = Math.round(((currentIndex + 1) / questions.length) * 100);
  const score = answers.filter(Boolean).length;

  function chooseAnswer(option: string) {
    if (selectedAnswer) return;
    setSelectedAnswer(option);
  }

  function goToNext() {
    if (!selectedAnswer) return;

    const nextAnswers = [...answers, isCorrect];
    setAnswers(nextAnswers);

    if (currentIndex === questions.length - 1) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
    setSelectedAnswer(null);
  }

  function restart() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setIsFinished(false);
  }

  if (isFinished) {
    return (
      <QuizResult score={score} total={questions.length} onRestart={restart} />
    );
  }

  return (
    <PaperCard className="mx-auto max-w-3xl p-6 md:p-8" decoration="tape">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="sticky-label mb-3 w-fit">
            Câu {currentIndex + 1} / {questions.length}
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl">
            {currentQuestion.question}
          </h1>
        </div>
        <div className="min-w-56">
          <p className="mb-2 text-right text-lg">Điểm: {score}</p>
          <ProgressBar value={progress} />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswer === option;
          const isAnswer = currentQuestion.correctAnswer === option;
          const showCorrect = selectedAnswer && isAnswer;
          const showWrong = selectedAnswer && isSelected && !isAnswer;

          return (
            <button
              key={option}
              type="button"
              className={cn(
                "option-card min-h-20 text-left text-xl transition-transform duration-100",
                index % 2 === 0 ? "-rotate-1" : "rotate-1",
                showCorrect && "option-card-correct",
                showWrong && "option-card-wrong",
              )}
              onClick={() => chooseAnswer(option)}
              disabled={Boolean(selectedAnswer)}
            >
              <span>{option}</span>
              {showCorrect ? (
                <CheckCircle2 size={24} strokeWidth={2.8} />
              ) : null}
              {showWrong ? <CircleX size={24} strokeWidth={2.8} /> : null}
            </button>
          );
        })}
      </div>

      {selectedAnswer ? (
        <div
          className={cn(
            "mt-7 note-box text-xl",
            isCorrect ? "bg-[color:var(--color-postit)]" : "bg-white",
          )}
        >
          <p className="font-heading text-3xl font-bold">
            {isCorrect ? "Chính xác!" : "Chưa đúng, thử lại nhé!"}
          </p>
          <p>{currentQuestion.explanation}</p>
        </div>
      ) : null}

      <div className="mt-7 flex justify-end">
        <HandButton onClick={goToNext} disabled={!selectedAnswer}>
          {currentIndex === questions.length - 1
            ? "Hoàn thành bài kiểm tra"
            : "Câu tiếp theo"}
          <ArrowRight size={20} strokeWidth={2.8} />
        </HandButton>
      </div>
    </PaperCard>
  );
}
