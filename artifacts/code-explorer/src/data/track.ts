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
  htmlPreview?: string;
  exercise: Localized;
  steps?: Localized[];
}

/**
 * Reorder a track into a no-gaps learning sequence and fix level labels
 * where the authored label did not match the actual difficulty.
 * A lesson not named in `order` (for example the second half of a split
 * lesson) stays right after the nearest named lesson that precedes it in
 * the authored data, instead of being pushed to the end of the track.
 */
export function orderLessons(
  lessons: TrackLesson[],
  order: string[],
  levelOverrides: Record<string, TrackLesson["level"]> = {},
): TrackLesson[] {
  const rank = new Map(order.map((id, i) => [id, i]));
  let lastRank = -1;
  const placed = lessons.map((lesson, index) => {
    const named = rank.get(lesson.id);
    if (named !== undefined) lastRank = named;
    const effective = named ?? lastRank + (index + 1) / (lessons.length + 1);
    return { lesson, effective, index };
  });
  return placed
    .sort((a, b) => a.effective - b.effective || a.index - b.index)
    .map(({ lesson }) =>
      levelOverrides[lesson.id] ? { ...lesson, level: levelOverrides[lesson.id] } : lesson,
    );
}
