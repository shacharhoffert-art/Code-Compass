import { Terminal } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { linuxTrack } from "@/data/environments";
import type { TrackLesson } from "@/data/track";

const lessons: TrackLesson[] = linuxTrack.map((lesson) => ({ ...lesson, language: "Bash" }));

export default function EnvironmentsPage() {
  return (
    <TrackPage
      titleKey="environmentsTitle"
      subtitleKey="environmentsSubtitle"
      documentTitle="Linux & Work Environments | Code Explorer"
      icon={Terminal}
      color="hsl(32, 95%, 44%)"
      lessons={lessons}
    />
  );
}
