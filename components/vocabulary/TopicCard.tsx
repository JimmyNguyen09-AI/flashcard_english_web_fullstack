import {
  Activity,
  Apple,
  BookOpen,
  Briefcase,
  Bus,
  CloudSun,
  Clock3,
  Hash,
  Home,
  Leaf,
  Palette,
  PawPrint,
  School,
  Shirt,
  Smile,
  Users,
  type LucideIcon,
} from "lucide-react";

import { ButtonLink } from "@/components/shared/HandButton";
import { PaperCard } from "@/components/shared/PaperCard";
import { ProgressBar } from "@/components/shared/ProgressBar";
import type { Topic, TopicIcon } from "@/types/vocabulary";

const topicIcons: Record<TopicIcon, LucideIcon> = {
  school: School,
  family: Users,
  food: Apple,
  animals: PawPrint,
  colors: Palette,
  numbers: Hash,
  body: Activity,
  clothes: Shirt,
  weather: CloudSun,
  jobs: Briefcase,
  home: Home,
  daily: Clock3,
  transport: Bus,
  feelings: Smile,
  nature: Leaf,
};

const accentClasses = {
  yellow: "bg-[color:var(--color-postit)]",
  blue: "bg-[color:var(--color-blue)] text-white",
  red: "bg-[color:var(--color-red)] text-white",
  paper: "bg-[color:var(--color-muted)]",
};

interface TopicCardProps {
  topic: Topic;
  rotate?: "-2" | "-1" | "0" | "1" | "2";
}

export function TopicCard({ topic, rotate = "0" }: TopicCardProps) {
  const Icon = topicIcons[topic.icon] ?? BookOpen;

  return (
    <PaperCard className="flex h-full flex-col gap-5 p-6" rotate={rotate}>
      <div className="flex items-start justify-between gap-4">
        <div
          className={`rough-icon ${accentClasses[topic.accent]}`}
          aria-hidden="true"
        >
          <Icon size={30} strokeWidth={2.8} />
        </div>
        <span className="sticky-label rotate-1">{topic.difficulty}</span>
      </div>
      <div>
        <h3 className="font-heading text-3xl font-bold leading-tight">
          {topic.name}
        </h3>
        <p className="mt-2 text-lg leading-7 text-[color:var(--color-muted-ink)]">
          {topic.description}
        </p>
      </div>
      <div className="mt-auto space-y-4">
        <div className="flex items-center justify-between text-lg">
          <span>{topic.wordCount} từ</span>
          <span>{topic.progress}%</span>
        </div>
        <ProgressBar value={topic.progress} />
        <ButtonLink href="/flashcards" className="w-full">
          <BookOpen size={20} strokeWidth={2.8} />
          Học ngay
        </ButtonLink>
      </div>
    </PaperCard>
  );
}
