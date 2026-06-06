import { notFound } from "next/navigation";

import { markVocabularyWordKnownAction } from "@/app/actions";
import {
  FlashcardDeck,
  type FlashcardWord,
} from "@/components/flashcard/FlashcardDeck";
import { ButtonLink } from "@/components/shared/HandButton";
import { DatabaseSetupCard } from "@/components/shared/DatabaseSetupCard";
import { PaperCard } from "@/components/shared/PaperCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { isDatabaseConfigured } from "@/db";
import { getVocabularyListWithWords } from "@/db/queries";

export const dynamic = "force-dynamic";

interface FlashcardsByListPageProps {
  params: Promise<{ listId: string }>;
}

export default async function FlashcardsByListPage({
  params,
}: FlashcardsByListPageProps) {
  const { listId } = await params;
  let databaseError = "";
  let data: Awaited<ReturnType<typeof getVocabularyListWithWords>> = null;

  if (!isDatabaseConfigured()) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-14">
        <DatabaseSetupCard />
      </section>
    );
  }

  try {
    data = await getVocabularyListWithWords(listId);
  } catch (error) {
    databaseError =
      error instanceof Error
        ? error.message
        : "Không thể kết nối database.";
  }

  if (databaseError) {
    return (
      <section className="mx-auto max-w-5xl px-6 py-14">
        <DatabaseSetupCard />
        <p className="mt-4 text-xl text-[color:var(--color-red)]">
          Lỗi hiện tại: {databaseError}
        </p>
      </section>
    );
  }

  if (!data) {
    notFound();
  }

  const words: FlashcardWord[] = data.words.map((word) => ({
    id: word.id,
    word: word.word,
    imageUrl: word.imageUrl,
    meaningVi: word.meaning,
    synonyms: word.synonyms,
    antonyms: word.antonyms,
    exampleSentence: word.exampleSentence,
    topic: data.list.name,
    isKnown: word.isKnown,
  }));

  async function markKnown(wordId: string) {
    "use server";

    await markVocabularyWordKnownAction(wordId, listId);
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-14">
      <SectionHeader
        eyebrow="Đang học flashcard"
        title={data.list.name}
        description={
          data.list.description ||
          "Lật thẻ để xem nghĩa, đồng nghĩa, trái nghĩa và câu ví dụ."
        }
        action={
          <ButtonLink href="/manage" variant="secondary">
            Quản lí list
          </ButtonLink>
        }
      />
      {words.length > 0 ? (
        <FlashcardDeck words={words} onMarkKnown={markKnown} />
      ) : (
        <PaperCard className="p-8 text-center" decoration="tape">
          <h2 className="font-heading text-4xl font-bold">
            List này chưa có từ nào
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xl leading-8 text-[color:var(--color-muted-ink)]">
            Vào trang quản lí để thêm từ, hình minh hoạ, nghĩa, đồng nghĩa,
            trái nghĩa và câu ví dụ cho list này.
          </p>
          <ButtonLink href="/manage" className="mt-6">
            Thêm từ vào list
          </ButtonLink>
        </PaperCard>
      )}
    </section>
  );
}
