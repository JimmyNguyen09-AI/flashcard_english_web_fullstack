export type Difficulty = "Cơ bản" | "Dễ" | "Trung bình";

export type TopicIcon =
  | "school"
  | "family"
  | "food"
  | "animals"
  | "colors"
  | "numbers"
  | "body"
  | "clothes"
  | "weather"
  | "jobs"
  | "home"
  | "daily"
  | "transport"
  | "feelings"
  | "nature";

export interface Topic {
  id: string;
  name: string;
  description: string;
  icon: TopicIcon;
  wordCount: number;
  difficulty: Difficulty;
  progress: number;
  accent: "yellow" | "blue" | "red" | "paper";
}

export interface VocabularyWord {
  id: string;
  word: string;
  pronunciation: string;
  wordType: string;
  meaningVi: string;
  exampleEn: string;
  exampleVi: string;
  topic: string;
  difficulty: Difficulty;
  imageUrl: string;
}

export interface QuizQuestion {
  id: string;
  type: "meaning" | "word";
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}
