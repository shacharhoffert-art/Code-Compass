import type { Localized } from "./learning";

export type { Localized };

/** One deep-learning lesson inside a topic track (algorithms, databases...). */
export interface TrackLesson {
  id: string;
  title: Localized;
  level: "intermediate" | "advanced" | "expert";
  description: Localized;
  /** Display name of the code language, e.g. "Python", "SQL", "Bash". */
  language: string;
  code: string;
  output?: string;
  exercise: Localized;
  steps?: Localized[];
}
