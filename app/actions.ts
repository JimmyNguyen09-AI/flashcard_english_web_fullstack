"use server";

import { revalidatePath } from "next/cache";

import { getDb } from "@/db";
import { vocabularyLists, vocabularyWords } from "@/db/schema";
import { eq } from "drizzle-orm";

function readText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function requireText(formData: FormData, key: string, label: string) {
  const value = readText(formData, key);

  if (!value) {
    throw new Error(`${label} không được để trống.`);
  }

  return value;
}

function normalizeImageUrl(value: string) {
  if (!value) {
    return "";
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? value : "";
  } catch {
    return "";
  }
}

function revalidateVocabularyPages(listId?: string) {
  revalidatePath("/");
  revalidatePath("/topics");
  revalidatePath("/flashcards");
  revalidatePath("/manage");
  revalidatePath("/dashboard");

  if (listId) {
    revalidatePath(`/flashcards/${listId}`);
  }
}

export async function createVocabularyListAction(formData: FormData) {
  const db = getDb();
  const now = new Date();

  await db.insert(vocabularyLists).values({
    id: crypto.randomUUID(),
    name: requireText(formData, "name", "Tên danh sách"),
    description: readText(formData, "description"),
    createdAt: now,
    updatedAt: now,
  });

  revalidateVocabularyPages();
}

export async function deleteVocabularyListAction(formData: FormData) {
  const db = getDb();
  const id = requireText(formData, "id", "ID danh sách");

  await db.delete(vocabularyLists).where(eq(vocabularyLists.id, id));
  revalidateVocabularyPages(id);
}

export async function createVocabularyWordAction(formData: FormData) {
  const db = getDb();
  const listId = requireText(formData, "listId", "Danh sách");
  const now = new Date();

  await db.insert(vocabularyWords).values({
    id: crypto.randomUUID(),
    listId,
    word: requireText(formData, "word", "Từ tiếng Anh"),
    imageUrl: normalizeImageUrl(readText(formData, "imageUrl")),
    meaning: requireText(formData, "meaning", "Nghĩa tiếng Việt"),
    synonyms: readText(formData, "synonyms"),
    antonyms: readText(formData, "antonyms"),
    exampleSentence: readText(formData, "exampleSentence"),
    isKnown: false,
    createdAt: now,
    updatedAt: now,
  });

  revalidateVocabularyPages(listId);
}

export async function updateVocabularyWordAction(formData: FormData) {
  const db = getDb();
  const id = requireText(formData, "id", "ID từ vựng");
  const listId = requireText(formData, "listId", "Danh sách");

  await db
    .update(vocabularyWords)
    .set({
      listId,
      word: requireText(formData, "word", "Từ tiếng Anh"),
      imageUrl: normalizeImageUrl(readText(formData, "imageUrl")),
      meaning: requireText(formData, "meaning", "Nghĩa tiếng Việt"),
      synonyms: readText(formData, "synonyms"),
      antonyms: readText(formData, "antonyms"),
      exampleSentence: readText(formData, "exampleSentence"),
      updatedAt: new Date(),
    })
    .where(eq(vocabularyWords.id, id));

  revalidateVocabularyPages(listId);
}

export async function deleteVocabularyWordAction(formData: FormData) {
  const db = getDb();
  const id = requireText(formData, "id", "ID từ vựng");
  const listId = requireText(formData, "listId", "Danh sách");

  await db.delete(vocabularyWords).where(eq(vocabularyWords.id, id));
  revalidateVocabularyPages(listId);
}

export async function markVocabularyWordKnownAction(
  wordId: string,
  listId: string,
) {
  const db = getDb();

  await db
    .update(vocabularyWords)
    .set({ isKnown: true, updatedAt: new Date() })
    .where(eq(vocabularyWords.id, wordId));

  revalidateVocabularyPages(listId);
}
