import { GraduationCap } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { pythonTrack as baseTrack } from "@/data/learning";
import { pythonBasicsLessons } from "@/data/python-basics";
import { pythonAdvancedLessons } from "@/data/python-advanced";
import type { TrackLesson } from "@/data/track";

const LEVEL_ORDER: Record<TrackLesson["level"], number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
  expert: 3,
};

// Foundations first, then a smooth climb: beginner, intermediate, advanced, expert.
// The sort is stable, so lessons keep their authored order inside each level.
const lessons: TrackLesson[] = [...pythonBasicsLessons, ...baseTrack, ...pythonAdvancedLessons]
  .map((lesson) => ({ ...lesson, language: "Python" }))
  .sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

export default function PythonTrackPage() {
  return (
    <TrackPage
      titleKey="pythonTrackTitle"
      subtitleKey="pythonTrackSubtitle"
      documentTitle="Python Track | Code Explorer"
      icon={GraduationCap}
      color="hsl(207, 44%, 49%)"
      lessons={lessons}
    />
  );
}
