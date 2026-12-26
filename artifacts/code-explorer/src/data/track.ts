import type { Localized } from "./learning";

export type { Localized };

/** One deep-learning lesson inside a topic track (algorithms, databases...). */
export interface TrackLesson {
  id: string;
  title: Localized;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  description: Localized;
  /** Display name of the code language, e.g. "Python", "SQL", "Bash". */
  language: string;
  code: string;
  output?: string;
  exercise: Localized;
  steps?: Localized[];
}

/**
 * Reorder a track into a no-gaps learning sequence and fix level labels
 * where the authored label did not match the actual difficulty.
 * Lessons not named in `order` keep their relative order at the end.
 */
export function orderLessons(
  lessons: TrackLesson[],
  order: string[],
  levelOverrides: Record<string, TrackLesson["level"]> = {},
): TrackLesson[] {
  const rank = new Map(order.map((id, i) => [id, i]));
  return [...lessons]
    .map((lesson) => (levelOverrides[lesson.id] ? { ...lesson, level: levelOverrides[lesson.id] } : lesson))
    .sort((a, b) => (rank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (rank.get(b.id) ?? Number.MAX_SAFE_INTEGER));
}
