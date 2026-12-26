import { GraduationCap } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { pythonTrack as baseTrack } from "@/data/learning";
import { pythonAdvancedLessons } from "@/data/python-advanced";
import type { TrackLesson } from "@/data/track";

const lessons: TrackLesson[] = [...baseTrack, ...pythonAdvancedLessons].map((lesson) => ({
  ...lesson,
  language: "Python",
}));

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
