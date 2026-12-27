import { Terminal } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { linuxTrack } from "@/data/environments";
import { orderLessons, type TrackLesson } from "@/data/track";

// Foundations first: navigate, files, search, install, edit, and only then
// pipes, permissions and processes. SSH before Git, because pushing needs it.
const lessons: TrackLesson[] = orderLessons(
  linuxTrack.map((lesson) => ({ ...lesson, language: "Bash" as const })),
  [
    "env-command-line-navigation", "env-working-with-files", "env-searching-find-grep",
    "env-package-managers", "env-terminal-editors", "env-pipes-and-redirection",
    "env-permissions-and-ownership", "env-processes", "env-environment-variables-shell",
    "env-ssh-and-servers", "env-git-from-terminal", "env-virtual-envs-and-tools",
  ],
  {
    "env-command-line-navigation": "beginner", "env-working-with-files": "beginner",
    "env-searching-find-grep": "beginner", "env-package-managers": "beginner",
    "env-terminal-editors": "beginner",
    "env-ssh-and-servers": "advanced", "env-git-from-terminal": "advanced",
  },
);

export default function EnvironmentsPage() {
  return (
    <TrackPage
      trackId="/environments"
      titleKey="environmentsTitle"
      subtitleKey="environmentsSubtitle"
      documentTitle="Linux & Work Environments | Code Compass"
      icon={Terminal}
      color="hsl(32, 95%, 44%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "Running a Python program, files and functions. New to that?", he: "הרצת תוכנית Python, קבצים ופונקציות. חדשים בזה?" },
        href: "/python-track#lesson-py-basics-install-run",
        linkLabel: { en: "Start with Python foundations", he: "מתחילים מיסודות Python" },
      }}
    />
  );
}
