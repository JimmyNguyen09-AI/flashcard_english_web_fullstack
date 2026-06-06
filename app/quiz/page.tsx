import { QuizCard } from "@/components/quiz/QuizCard";
import { ButtonLink } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { isDatabaseConfigured } from "@/db";
import { getAllVocabularyWords } from "@/db/queries";
import type { QuizQuestion } from "@/types/vocabulary";

export const dynamic = "force-dynamic";

function makeQuizQuestions(
  words: Awaited<ReturnType<typeof getAllVocabularyWords>>,
): QuizQuestion[] {
  if (words.length < 2) {
    return [];
  }

  return words.slice(0, 10).map((word, index) => {
    const otherMeanings = words
      .filter((item) => item.id !== word.id)
      .slice(index, index + 3)
      .map((item) => item.meaning);
    const fallbackMeanings = words
      .filter((item) => item.id !== word.id)
      .map((item) => item.meaning);
    const options = Array.from(
      new Set([word.meaning, ...otherMeanings, ...fallbackMeanings]),
    ).slice(0, 4);

    return {
      id: `db-quiz-${word.id}`,
      type: "meaning",
      question: `Từ '${word.word}' có nghĩa là gì?`,
      options,
      correctAnswer: word.meaning,
      explanation: `${word.word} nghĩa là ${word.meaning}.`,
    };
  });
}

export default async function QuizPage() {
  let databaseError = "";
  let questions: QuizQuestion[] = [];

  try {
    questions = makeQuizQuestions(await getAllVocabularyWords());
  } catch (error) {
    databaseError =
      error instanceof Error
        ? error.message
        : "Không thể kết nối database.";
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <SectionHeader
        eyebrow="Kiểm tra nhanh"
        title="Chọn đáp án đúng và xem phản hồi ngay"
        description="Bài kiểm tra ngắn giúp học sinh nhớ nghĩa của từ và tự tin hơn sau mỗi lượt học."
      />
      {!isDatabaseConfigured() ? (
        <DatabaseSetupCard />
      ) : databaseError ? (
        <PaperCard className="p-6">
          <p className="text-xl text-[color:var(--color-red)]">
            Lỗi database: {databaseError}
          </p>
        </PaperCard>
      ) : questions.length > 0 ? (
        <QuizCard questions={questions} />
      ) : (
        <PaperCard className="p-8 text-center" decoration="tape">
          <h2 className="font-heading text-4xl font-bold">
            Cần ít nhất 2 từ để tạo bài kiểm tra
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl leading-8 text-[color:var(--color-muted-ink)]">
            Thêm thêm từ trong database để hệ thống tự tạo câu hỏi trắc nghiệm.
          </p>
          <ButtonLink href="/manage" className="mt-6">
            Thêm từ vựng
          </ButtonLink>
        </PaperCard>
      )}
    </section>
  );
}
