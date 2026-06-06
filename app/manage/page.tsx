import {
  BookOpen,
  CircleCheck,
  CircleDashed,
  ListPlus,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import Link from "next/link";

import {
  createVocabularyListAction,
  createVocabularyWordAction,
  deleteVocabularyListAction,
  deleteVocabularyWordAction,
  updateVocabularyWordAction,
} from "@/app/actions";
import { HandButton } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { isDatabaseConfigured } from "@/db";
import { getAllVocabularyWords, getVocabularyListSummaries } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function ManagePage() {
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

  const listNameById = new Map(lists.map((list) => [list.id, list.name]));

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <SectionHeader
        eyebrow="Quản lí từ vựng"
        title="Thêm list, thêm từ, sửa nhanh trong một nơi"
        description="Trang này dùng database PostgreSQL qua DATABASE_URL trong .env.local."
      />

      {!isDatabaseConfigured() ? (
        <div className="mb-8">
          <DatabaseSetupCard />
        </div>
      ) : databaseError ? (
        <div className="mb-8">
          <DatabaseSetupCard />
          <p className="mt-4 text-xl text-[color:var(--color-red)]">
            Lỗi hiện tại: {databaseError}
          </p>
        </div>
      ) : null}

      {isDatabaseConfigured() && !databaseError ? (
      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="space-y-8">
          <PaperCard className="p-6" decoration="tape">
            <div className="mb-5 flex items-center gap-3">
              <div className="rough-icon bg-[color:var(--color-postit)]">
                <ListPlus size={28} strokeWidth={2.8} />
              </div>
              <h2 className="font-heading text-4xl font-bold">Tạo list mới</h2>
            </div>
            <form action={createVocabularyListAction} className="space-y-4">
              <label className="form-label">
                <span>Tên list</span>
                <input
                  className="sketch-input"
                  name="name"
                  placeholder="Ví dụ: Động vật dễ nhớ"
                  required
                />
              </label>
              <label className="form-label">
                <span>Mô tả</span>
                <textarea
                  className="sketch-textarea"
                  name="description"
                  placeholder="Các từ học sinh thường gặp trong bài đọc hoặc cuộc sống."
                />
              </label>
              <HandButton type="submit">
                <Plus size={20} strokeWidth={2.8} />
                Thêm list
              </HandButton>
            </form>
          </PaperCard>

          <PaperCard className="p-6" decoration="tack">
            <h2 className="mb-5 font-heading text-4xl font-bold">
              Các list hiện có
            </h2>
            {lists.length > 0 ? (
              <div className="space-y-4">
                {lists.map((list) => (
                  <div key={list.id} className="note-box">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-3xl font-bold">
                          {list.name}
                        </h3>
                        <p className="text-lg text-[color:var(--color-muted-ink)]">
                          {list.totalWords} từ · {list.knownWords} từ đã biết
                        </p>
                      </div>
                      <Link
                        href={`/flashcards/${list.id}`}
                        className="rough-icon h-11 w-11 bg-[color:var(--color-postit)]"
                        aria-label={`Học list ${list.name}`}
                      >
                        <BookOpen size={21} strokeWidth={2.8} />
                      </Link>
                    </div>
                    <form action={deleteVocabularyListAction} className="mt-4">
                      <input type="hidden" name="id" value={list.id} />
                      <HandButton type="submit" variant="secondary">
                        <Trash2 size={18} strokeWidth={2.8} />
                        Xoá list
                      </HandButton>
                    </form>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xl leading-8 text-[color:var(--color-muted-ink)]">
                Chưa có list nào. Tạo list đầu tiên rồi thêm từ vào nhé.
              </p>
            )}
          </PaperCard>
        </div>

        <div className="space-y-8">
          <PaperCard className="p-6 md:p-8" decoration="tape">
            <div className="mb-5 flex items-center gap-3">
              <div className="rough-icon bg-[color:var(--color-blue)] text-white">
                <Pencil size={28} strokeWidth={2.8} />
              </div>
              <h2 className="font-heading text-4xl font-bold">Thêm từ mới</h2>
            </div>
            <form action={createVocabularyWordAction} className="grid gap-4">
              <label className="form-label">
                <span>List từ vựng</span>
                <select className="sketch-select" name="listId" required>
                  <option value="">Chọn list</option>
                  {lists.map((list) => (
                    <option key={list.id} value={list.id}>
                      {list.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="form-label">
                  <span>Từ tiếng Anh</span>
                  <input
                    className="sketch-input"
                    name="word"
                    placeholder="Apple"
                    required
                  />
                </label>
                <label className="form-label">
                  <span>Nghĩa tiếng Việt</span>
                  <input
                    className="sketch-input"
                    name="meaning"
                    placeholder="quả táo"
                    required
                  />
                </label>
              </div>
              <label className="form-label">
                <span>Link hình minh hoạ</span>
                <input
                  className="sketch-input"
                  name="imageUrl"
                  placeholder="https://..."
                  type="url"
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="form-label">
                  <span>Từ đồng nghĩa</span>
                  <input
                    className="sketch-input"
                    name="synonyms"
                    placeholder="big, large"
                  />
                </label>
                <label className="form-label">
                  <span>Từ trái nghĩa</span>
                  <input
                    className="sketch-input"
                    name="antonyms"
                    placeholder="small, tiny"
                  />
                </label>
              </div>
              <label className="form-label">
                <span>Câu ví dụ</span>
                <textarea
                  className="sketch-textarea"
                  name="exampleSentence"
                  placeholder="I eat an apple every day."
                />
              </label>
              <HandButton type="submit">
                <Plus size={20} strokeWidth={2.8} />
                Thêm từ
              </HandButton>
            </form>
          </PaperCard>

          <PaperCard className="p-6 md:p-8" decoration="tack">
            <h2 className="mb-5 font-heading text-4xl font-bold">
              Danh sách từ đã thêm
            </h2>
            {words.length > 0 ? (
              <div className="space-y-4">
                {words.map((word) => (
                  <details key={word.id} className="note-box group">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                      <div>
                        <h3 className="font-heading text-3xl font-bold">
                          {word.word}
                        </h3>
                        <p className="text-xl">{word.meaning}</p>
                        <p className="text-lg text-[color:var(--color-muted-ink)]">
                          {listNameById.get(word.listId) ?? "Không rõ list"}
                        </p>
                      </div>
                      <span className="rough-icon h-11 w-11 bg-[color:var(--color-postit)]">
                        {word.isKnown ? (
                          <CircleCheck size={22} strokeWidth={2.8} />
                        ) : (
                          <CircleDashed size={22} strokeWidth={2.8} />
                        )}
                      </span>
                    </summary>

                    <div className="mt-5 grid gap-5">
                      <form
                        action={updateVocabularyWordAction}
                        className="grid gap-4"
                      >
                        <input type="hidden" name="id" value={word.id} />
                        <label className="form-label">
                          <span>List từ vựng</span>
                          <select
                            className="sketch-select"
                            name="listId"
                            defaultValue={word.listId}
                            required
                          >
                            {lists.map((list) => (
                              <option key={list.id} value={list.id}>
                                {list.name}
                              </option>
                            ))}
                          </select>
                        </label>
                        <div className="grid gap-4 md:grid-cols-2">
                          <label className="form-label">
                            <span>Từ tiếng Anh</span>
                            <input
                              className="sketch-input"
                              name="word"
                              defaultValue={word.word}
                              required
                            />
                          </label>
                          <label className="form-label">
                            <span>Nghĩa tiếng Việt</span>
                            <input
                              className="sketch-input"
                              name="meaning"
                              defaultValue={word.meaning}
                              required
                            />
                          </label>
                        </div>
                        <label className="form-label">
                          <span>Link hình minh hoạ</span>
                          <input
                            className="sketch-input"
                            name="imageUrl"
                            defaultValue={word.imageUrl}
                            type="url"
                          />
                        </label>
                        <div className="grid gap-4 md:grid-cols-2">
                          <label className="form-label">
                            <span>Từ đồng nghĩa</span>
                            <input
                              className="sketch-input"
                              name="synonyms"
                              defaultValue={word.synonyms}
                            />
                          </label>
                          <label className="form-label">
                            <span>Từ trái nghĩa</span>
                            <input
                              className="sketch-input"
                              name="antonyms"
                              defaultValue={word.antonyms}
                            />
                          </label>
                        </div>
                        <label className="form-label">
                          <span>Câu ví dụ</span>
                          <textarea
                            className="sketch-textarea"
                            name="exampleSentence"
                            defaultValue={word.exampleSentence}
                          />
                        </label>
                        <HandButton type="submit">
                          <Pencil size={18} strokeWidth={2.8} />
                          Lưu thay đổi
                        </HandButton>
                      </form>
                      <form action={deleteVocabularyWordAction}>
                        <input type="hidden" name="id" value={word.id} />
                        <input type="hidden" name="listId" value={word.listId} />
                        <HandButton type="submit" variant="secondary">
                          <Trash2 size={18} strokeWidth={2.8} />
                          Xoá từ này
                        </HandButton>
                      </form>
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <p className="text-xl leading-8 text-[color:var(--color-muted-ink)]">
                Chưa có từ nào. Sau khi tạo list, thêm vài từ đầu tiên ở form
                phía trên.
              </p>
            )}
          </PaperCard>
        </div>
      </div>
      ) : null}
    </section>
  );
}
