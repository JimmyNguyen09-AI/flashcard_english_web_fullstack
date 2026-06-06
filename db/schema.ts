import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const vocabularyLists = pgTable("vocabulary_lists", {
  id: text("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const vocabularyWords = pgTable(
  "vocabulary_words",
  {
    id: text("id").primaryKey(),
    listId: text("list_id")
      .notNull()
      .references(() => vocabularyLists.id, { onDelete: "cascade" }),
    word: varchar("word", { length: 120 }).notNull(),
    imageUrl: text("image_url").notNull().default(""),
    meaning: text("meaning").notNull(),
    synonyms: text("synonyms").notNull().default(""),
    antonyms: text("antonyms").notNull().default(""),
    exampleSentence: text("example_sentence").notNull().default(""),
    isKnown: boolean("is_known").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("vocabulary_words_list_id_idx").on(table.listId)],
);

export const vocabularyListsRelations = relations(
  vocabularyLists,
  ({ many }) => ({
    words: many(vocabularyWords),
  }),
);

export const vocabularyWordsRelations = relations(
  vocabularyWords,
  ({ one }) => ({
    list: one(vocabularyLists, {
      fields: [vocabularyWords.listId],
      references: [vocabularyLists.id],
    }),
  }),
);

export type VocabularyList = typeof vocabularyLists.$inferSelect;
export type NewVocabularyList = typeof vocabularyLists.$inferInsert;
export type VocabularyWord = typeof vocabularyWords.$inferSelect;
export type NewVocabularyWord = typeof vocabularyWords.$inferInsert;
