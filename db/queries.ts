import { asc, desc, eq, sql } from "drizzle-orm";

import { getDb, isDatabaseConfigured } from "@/db";
import { vocabularyLists, vocabularyWords } from "@/db/schema";

export interface VocabularyListSummary {
  id: string;
  name: string;
  description: string;
  totalWords: number;
  knownWords: number;
  createdAt: Date;
  updatedAt: Date;
}

export async function getVocabularyListSummaries() {
  if (!isDatabaseConfigured()) {
    return [];
  }

  const db = getDb();

  return db
    .select({
      id: vocabularyLists.id,
      name: vocabularyLists.name,
      description: vocabularyLists.description,
      createdAt: vocabularyLists.createdAt,
      updatedAt: vocabularyLists.updatedAt,
      totalWords: sql<number>`cast(count(${vocabularyWords.id}) as integer)`,
      knownWords: sql<number>`cast(coalesce(sum(case when ${vocabularyWords.isKnown} then 1 else 0 end), 0) as integer)`,
    })
    .from(vocabularyLists)
    .leftJoin(vocabularyWords, eq(vocabularyWords.listId, vocabularyLists.id))
    .groupBy(
      vocabularyLists.id,
      vocabularyLists.name,
      vocabularyLists.description,
      vocabularyLists.createdAt,
      vocabularyLists.updatedAt,
    )
    .orderBy(desc(vocabularyLists.createdAt));
}

export async function getVocabularyListWithWords(listId: string) {
  if (!isDatabaseConfigured()) {
    return null;
  }

  const db = getDb();
  const [list] = await db
    .select()
    .from(vocabularyLists)
    .where(eq(vocabularyLists.id, listId))
    .limit(1);

  if (!list) {
    return null;
  }

  const words = await db
    .select()
    .from(vocabularyWords)
    .where(eq(vocabularyWords.listId, listId))
    .orderBy(asc(vocabularyWords.createdAt));

  return { list, words };
}

export async function getAllVocabularyWords() {
  if (!isDatabaseConfigured()) {
    return [];
  }

  const db = getDb();

  return db
    .select()
    .from(vocabularyWords)
    .orderBy(desc(vocabularyWords.createdAt));
}
