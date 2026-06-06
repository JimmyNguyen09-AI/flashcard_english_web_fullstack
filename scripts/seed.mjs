import { config } from "dotenv";
import postgres from "postgres";

config({ path: ".env.local" });
config();

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL chưa được cấu hình trong .env.local hoặc .env.");
}

const sql = postgres(process.env.DATABASE_URL, { max: 1 });
const now = new Date();

const lists = [
  {
    id: "seed-animals",
    name: "Animals",
    description: "Các con vật quen thuộc với học sinh.",
  },
  {
    id: "seed-food",
    name: "Food",
    description: "Đồ ăn, trái cây và món ăn hằng ngày.",
  },
  {
    id: "seed-school",
    name: "School Objects",
    description: "Đồ dùng học tập và vật dụng trong lớp.",
  },
];

const words = [
  {
    id: "seed-apple",
    listId: "seed-food",
    word: "Apple",
    imageUrl:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=80",
    meaning: "quả táo",
    synonyms: "fruit",
    antonyms: "",
    exampleSentence: "I eat an apple every day.",
  },
  {
    id: "seed-cat",
    listId: "seed-animals",
    word: "Cat",
    imageUrl:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
    meaning: "con mèo",
    synonyms: "kitten",
    antonyms: "",
    exampleSentence: "The cat sleeps on the chair.",
  },
  {
    id: "seed-dog",
    listId: "seed-animals",
    word: "Dog",
    imageUrl:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
    meaning: "con chó",
    synonyms: "puppy",
    antonyms: "",
    exampleSentence: "The dog runs in the park.",
  },
  {
    id: "seed-book",
    listId: "seed-school",
    word: "Book",
    imageUrl:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",
    meaning: "quyển sách",
    synonyms: "notebook",
    antonyms: "",
    exampleSentence: "This book is about animals.",
  },
  {
    id: "seed-pencil",
    listId: "seed-school",
    word: "Pencil",
    imageUrl:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    meaning: "bút chì",
    synonyms: "writing tool",
    antonyms: "",
    exampleSentence: "I write with a pencil.",
  },
];

try {
  await sql.begin(async (tx) => {
    for (const list of lists) {
      await tx`
        insert into vocabulary_lists (id, name, description, created_at, updated_at)
        values (${list.id}, ${list.name}, ${list.description}, ${now}, ${now})
        on conflict (id) do update set
          name = excluded.name,
          description = excluded.description,
          updated_at = excluded.updated_at
      `;
    }

    for (const word of words) {
      await tx`
        insert into vocabulary_words (
          id,
          list_id,
          word,
          image_url,
          meaning,
          synonyms,
          antonyms,
          example_sentence,
          is_known,
          created_at,
          updated_at
        )
        values (
          ${word.id},
          ${word.listId},
          ${word.word},
          ${word.imageUrl},
          ${word.meaning},
          ${word.synonyms},
          ${word.antonyms},
          ${word.exampleSentence},
          false,
          ${now},
          ${now}
        )
        on conflict (id) do update set
          list_id = excluded.list_id,
          word = excluded.word,
          image_url = excluded.image_url,
          meaning = excluded.meaning,
          synonyms = excluded.synonyms,
          antonyms = excluded.antonyms,
          example_sentence = excluded.example_sentence,
          updated_at = excluded.updated_at
      `;
    }
  });

  console.log("Seed data created.");
} finally {
  await sql.end();
}
