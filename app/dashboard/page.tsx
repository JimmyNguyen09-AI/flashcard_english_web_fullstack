import {
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  Star,
  Target,
  Trophy,
} from "lucide-react";

import { ProgressCard } from "@/components/dashboard/ProgressCard";
import { StatCard } from "@/components/dashboard/StatCard";
import { ButtonLink } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { getAllVocabularyWords, getVocabularyListSummaries } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const lists = await getVocabularyListSummaries();
  const words = await getAllVocabularyWords();
  const totalWords = words.length;
  const knownWords = words.filter((word) => word.isKnown).length;
  const unknownWords = totalWords - knownWords;
  const overallProgress =
    totalWords > 0 ? Math.round((knownWords / totalWords) * 100) : 0;
  const reviewWords = words.filter((word) => !word.isKnown).slice(0, 4);

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <SectionHeader
        eyebrow="Tiến độ học tập"
        title="Bảng theo dõi nhỏ cho mỗi ngày học"
        description="Các chỉ số được trình bày rõ ràng để học sinh biết mình đã học gì và nên ôn gì tiếp theo."
        action={
          <ButtonLink href="/flashcards" variant="secondary">
            Ôn tập lại
          </ButtonLink>
        }
      />

      <div className="grid gap-5 md:grid-cols-4">
        <StatCard
          icon={BookOpenCheck}
          label="Tổng số từ đã học"
          value={String(knownWords)}
          note={`${totalWords} từ trong DB`}
          rotate="-1"
        />
        <StatCard
          icon={CalendarCheck}
          label="Chuỗi ngày học liên tiếp"
          value="-"
          note="chưa có bảng lưu streak"
          rotate="1"
        />
        <StatCard
          icon={Trophy}
          label="Điểm kiểm tra"
          value="-"
          note="quiz chưa lưu lịch sử"
        />
        <StatCard
          icon={Target}
          label="Tiến độ tuần này"
          value={`${overallProgress}%`}
          note={`${unknownWords} từ cần ôn`}
          rotate="-1"
        />
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_0.9fr]">
        <div>
          <h2 className="mb-5 font-heading text-4xl font-bold">
            Chủ đề đang học
          </h2>
          <div className="space-y-5">
            {lists.slice(0, 4).map((list) => {
              const progress =
                list.totalWords > 0
                  ? Math.round((list.knownWords / list.totalWords) * 100)
                  : 0;

              return (
              <ProgressCard
                key={list.id}
                title={list.name}
                description={`${list.totalWords} từ · ${list.knownWords} từ đã biết`}
                value={progress}
              />
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <PaperCard className="p-6" decoration="tack">
            <div className="mb-5 flex items-center gap-3">
              <div className="rough-icon bg-[color:var(--color-red)] text-white">
                <ClipboardList size={28} strokeWidth={2.8} />
              </div>
              <div>
                <p className="text-lg text-[color:var(--color-muted-ink)]">
                  Nhiệm vụ hôm nay
                </p>
                <h2 className="font-heading text-4xl font-bold">
                  Học từ trong database
                </h2>
              </div>
            </div>
            <div className="space-y-3 text-xl">
              <p className="note-box bg-[color:var(--color-postit)]">
                Mở một list bất kỳ và lật từng flashcard.
              </p>
              <p className="note-box">
                Bấm “Em đã nhớ” để đưa từ vào danh sách đã biết.
              </p>
              <p className="note-box">
                Thêm list/từ mới ở trang quản lí khi cần mở rộng bài học.
              </p>
            </div>
          </PaperCard>

          <PaperCard className="p-6" decoration="tape" rotate="1">
            <div className="mb-5 flex items-center gap-3">
              <div className="rough-icon bg-[color:var(--color-blue)] text-white">
                <Star size={28} strokeWidth={2.8} />
              </div>
              <h2 className="font-heading text-4xl font-bold">
                Từ cần ôn lại
              </h2>
            </div>
            {reviewWords.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {reviewWords.map((word, index) => (
                <div
                  key={word.id}
                  className="note-box bg-[color:var(--color-postit)]"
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
                Tất cả từ hiện tại đã được đánh dấu là đã biết.
              </p>
            )}
          </PaperCard>
        </div>
      </div>
    </section>
  );
}
