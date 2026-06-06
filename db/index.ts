import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

type Database = ReturnType<typeof drizzle<typeof schema>>;

declare global {
  var flashcardSql: postgres.Sql | undefined;
  var flashcardDb: Database | undefined;
}

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL chưa được cấu hình.");
  }

  if (!globalThis.flashcardSql) {
    globalThis.flashcardSql = postgres(process.env.DATABASE_URL, {
      max: 1,
      prepare: false,
    });
  }

  if (!globalThis.flashcardDb) {
    globalThis.flashcardDb = drizzle(globalThis.flashcardSql, { schema });
  }

  return globalThis.flashcardDb;
}
