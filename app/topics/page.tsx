import { ButtonLink } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { VocabularyListCard } from "@/components/vocabulary/VocabularyListCard";
import { isDatabaseConfigured } from "@/db";
import { getVocabularyListSummaries } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function TopicsPage() {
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
        eyebrow="List từ vựng"
        title="Các list từ vựng trên web"
        description="Mỗi list là một nhóm từ riêng. Học sinh có thể bắt đầu học hoặc thầy cô có thể vào quản lí để thêm/xoá từ."
        action={
          <ButtonLink href="/manage" variant="secondary">
            Thêm list mới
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
        <PaperCard className="p-8 text-center" decoration="tack">
          <h2 className="font-heading text-4xl font-bold">
            Chưa có list nào trong database
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl leading-8 text-[color:var(--color-muted-ink)]">
            Tạo list đầu tiên để web bắt đầu lưu dữ liệu thật thay vì dùng nội
            dung mẫu.
          </p>
          <ButtonLink href="/manage" className="mt-6">
            Tạo list
          </ButtonLink>
        </PaperCard>
      )}
    </section>
  );
}
