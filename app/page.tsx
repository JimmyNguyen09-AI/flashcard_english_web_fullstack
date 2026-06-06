import {
  BookOpen,
  Brain,
  CalendarCheck,
  CheckCircle2,
  Layers,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";

import { ButtonLink } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { VocabularyListCard } from "@/components/vocabulary/VocabularyListCard";
import { isDatabaseConfigured } from "@/db";
import { getAllVocabularyWords, getVocabularyListSummaries } from "@/db/queries";

const featureCards = [
  {
    icon: BookOpen,
    title: "Thẻ ghi nhớ",
    description: "Lật thẻ để nhớ nghĩa, cách đọc và ví dụ đơn giản.",
  },
  {
    icon: Brain,
    title: "Kiểm tra nhanh",
    description: "Chọn đáp án đúng và nhận phản hồi ngay bằng tiếng Việt.",
  },
  {
    icon: Target,
    title: "Mục tiêu hằng ngày",
    description: "Học một chút mỗi ngày để từ mới ở lại lâu hơn.",
  },
];

export const dynamic = "force-dynamic";

export default async function Home() {
  let lists: Awaited<ReturnType<typeof getVocabularyListSummaries>> = [];
  let words: Awaited<ReturnType<typeof getAllVocabularyWords>> = [];
  let databaseError = "";

  try {
    lists = await getVocabularyListSummaries();
    words = await getAllVocabularyWords();
  } catch (error) {
    databaseError =
      error instanceof Error
        ? error.message
        : "Không thể kết nối database.";
  }

  const totalWords = words.length;
  const knownWords = words.filter((word) => word.isKnown).length;
  const knownProgress =
    totalWords > 0 ? Math.round((knownWords / totalWords) * 100) : 0;
  const activeLists = lists.slice(0, 3);
  const reviewWords = words.filter((word) => !word.isKnown).slice(0, 4);

  return (
    <>
      <section className="hero-backdrop">
        <div className="relative z-10 mx-auto grid min-h-[74vh] max-w-5xl content-center gap-10 px-6 py-16">
          <div className="max-w-3xl">
            <p className="sticky-label mb-5 w-fit -rotate-1">
              Góc học từ vựng cho học sinh
            </p>
            <h1 className="font-heading text-6xl font-bold leading-[1.02] md:text-8xl">
              Từ Vựng Mỗi Ngày
            </h1>
            <p className="mt-6 max-w-2xl text-2xl leading-9 text-[color:var(--color-muted-ink)] md:text-3xl">
              Học từ vựng tiếng Anh dễ hơn mỗi ngày bằng thẻ học, bài kiểm tra
              nhanh và mục tiêu nhỏ vừa sức.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/flashcards">
                <BookOpen size={22} strokeWidth={2.8} />
                Bắt đầu học
              </ButtonLink>
              <ButtonLink href="/topics" variant="secondary">
                <Layers size={22} strokeWidth={2.8} />
                Xem chủ đề
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionHeader
          eyebrow="Cách học"
          title="Ghi nhớ bằng những bước nhỏ"
          description="Mỗi phần học được thiết kế ngắn gọn, rõ ràng và có cảm giác như đang ghi chú trên giấy."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {featureCards.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <PaperCard
                key={feature.title}
                className="p-6"
                decoration={index === 1 ? "tape" : "none"}
                rotate={index === 0 ? "-1" : index === 1 ? "1" : "0"}
              >
                <div className="rough-icon mb-5 bg-[color:var(--color-postit)]">
                  <Icon size={30} strokeWidth={2.8} />
                </div>
                <h2 className="font-heading text-3xl font-bold">
                  {feature.title}
                </h2>
                <p className="mt-2 text-xl leading-8 text-[color:var(--color-muted-ink)]">
                  {feature.description}
                </p>
              </PaperCard>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-8 md:grid-cols-[1fr_0.9fr]">
        <PaperCard className="p-6" decoration="tack" rotate="-1">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="sticky-label mb-3 w-fit">Tiến độ học tập</p>
              <h2 className="font-heading text-4xl font-bold">
                Tuần này em đang tiến bộ
              </h2>
            </div>
            <Trophy size={44} strokeWidth={2.8} />
          </div>
          <div className="space-y-5">
            <ProgressBar value={knownProgress} label="Từ đã biết" />
            <ProgressBar
              value={Math.min(100, totalWords * 10)}
              label="Kho từ trong DB"
            />
            <ProgressBar
              value={Math.min(100, lists.length * 25)}
              label="List đã tạo"
            />
          </div>
        </PaperCard>
        <PaperCard className="p-6" decoration="tape" rotate="1">
          <p className="sticky-label mb-4 w-fit">Nhiệm vụ hôm nay</p>
          <h2 className="font-heading text-4xl font-bold">
            Học 5 từ mới và ôn 3 từ cũ
          </h2>
          <div className="mt-6 space-y-3 text-xl">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={23} strokeWidth={2.8} />
              <span>Mở 5 thẻ ghi nhớ</span>
            </div>
            <div className="flex items-center gap-3">
              <CalendarCheck size={23} strokeWidth={2.8} />
              <span>Giữ chuỗi học 6 ngày liên tiếp</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles size={23} strokeWidth={2.8} />
              <span>Làm một bài kiểm tra nhanh</span>
            </div>
          </div>
          <ButtonLink href="/dashboard" className="mt-7" variant="ghost">
            Xem tiến độ
          </ButtonLink>
        </PaperCard>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <SectionHeader
          eyebrow="List từ DB"
          title="Chọn list em muốn học"
          description="Các list này được đọc trực tiếp từ bảng vocabulary_lists và vocabulary_words."
          action={
            <ButtonLink href="/topics" variant="secondary">
              Xem tất cả
            </ButtonLink>
          }
        />
        {!isDatabaseConfigured() ? (
          <DatabaseSetupCard />
        ) : databaseError ? (
          <PaperCard className="p-6">
            <p className="text-xl text-[color:var(--color-red)]">
              Lỗi database: {databaseError}
            </p>
          </PaperCard>
        ) : activeLists.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {activeLists.map((list, index) => (
              <VocabularyListCard
                key={list.id}
                list={list}
                rotate={index === 0 ? "-1" : index === 1 ? "1" : "0"}
              />
            ))}
          </div>
        ) : (
          <PaperCard className="p-8 text-center" decoration="tape">
            <h2 className="font-heading text-4xl font-bold">
              Database chưa có list
            </h2>
            <p className="mt-3 text-xl text-[color:var(--color-muted-ink)]">
              Vào trang quản lí để thêm list từ vựng đầu tiên.
            </p>
            <ButtonLink href="/manage" className="mt-6">
              Thêm list
            </ButtonLink>
          </PaperCard>
        )}
      </section>

      <section className="mx-auto max-w-5xl px-6 py-8">
        <PaperCard className="p-6 md:p-8" decoration="tape">
          <SectionHeader
            eyebrow="Ôn tập lại"
            title="Một vài từ nên gặp lại hôm nay"
            description="Những từ quen thuộc được đặt cạnh nhau để học sinh dễ nhớ nghĩa và cách dùng."
          />
          {reviewWords.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-4">
              {reviewWords.map((word, index) => (
                <div
                  key={word.id}
                  className="note-box bg-[color:var(--color-postit)] text-center"
                  style={{
                    transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)`,
                  }}
                >
                  <p className="font-heading text-3xl font-bold">{word.word}</p>
                  <p className="text-xl">{word.meaning}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xl leading-8 text-[color:var(--color-muted-ink)]">
              Chưa có từ cần ôn. Thêm từ trong trang quản lí hoặc đánh dấu vài
              từ là “Ôn lại”.
            </p>
          )}
        </PaperCard>
      </section>
    </>
  );
}
