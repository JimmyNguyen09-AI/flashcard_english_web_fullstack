import { ButtonLink } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { VocabularyListCard } from "@/components/vocabulary/VocabularyListCard";
import { isDatabaseConfigured } from "@/db";
import { getVocabularyListSummaries } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function FlashcardsPage() {
  let lists: Awaited<ReturnType<typeof getVocabularyListSummaries>> = [];
  let databaseError = "";

  try {
    lists = await getVocabularyListSummaries();
  } catch (error) {
    databaseError =
      error instanceof Error
        ? error.message
        : "Không thể kết nối database.";
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <SectionHeader
        eyebrow="Thẻ ghi nhớ"
        title="Chọn list để bắt đầu học bằng flashcard"
        description="Mỗi list có tiến độ riêng. Mặt trước là từ và hình, mặt sau là nghĩa, đồng nghĩa, trái nghĩa và câu ví dụ."
        action={
          <ButtonLink href="/manage" variant="secondary">
            Quản lí list
          </ButtonLink>
        }
      />
      {!isDatabaseConfigured() ? (
        <DatabaseSetupCard />
      ) : databaseError ? (
        <div className="space-y-4">
          <DatabaseSetupCard />
          <p className="text-xl text-[color:var(--color-red)]">
            Lỗi hiện tại: {databaseError}
          </p>
        </div>
      ) : lists.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lists.map((list, index) => (
            <VocabularyListCard
              key={list.id}
              list={list}
              rotate={index % 3 === 0 ? "-1" : index % 3 === 1 ? "1" : "0"}
            />
          ))}
        </div>
      ) : (
        <PaperCard className="p-8 text-center" decoration="tape">
          <h2 className="font-heading text-4xl font-bold">
            Chưa có list từ vựng
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl leading-8 text-[color:var(--color-muted-ink)]">
            Hãy vào trang quản lí để tạo list đầu tiên, sau đó thêm từ, hình
            minh hoạ, nghĩa, đồng nghĩa, trái nghĩa và câu ví dụ.
          </p>
          <ButtonLink href="/manage" className="mt-6">
            Tạo list đầu tiên
          </ButtonLink>
        </PaperCard>
      )}
    </section>
  );
}
