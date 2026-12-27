import { Hammer } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { craftTrack } from "@/data/craft";
import { orderLessons } from "@/data/track";

// Debugging, regex and Git are daily infrastructure, so they come before
// design patterns and security, which assume them.
const lessons = orderLessons(craftTrack, [
  "clean-code-names-small-functions", "systematic-debugging-and-tests",
  "regex-extracting-data", "git-branches-merge-conflicts",
  "git-rebase-cherry-pick-stash-pr", "text-encodings-broken-files",
  "solid-principles", "singleton-and-factory", "observer-and-strategy",
  "mvc-layered-architecture", "security-passwords-and-secrets",
  "security-injection-xss-permissions",
], { "systematic-debugging-and-tests": "intermediate" });

export default function CraftPage() {
  return (
    <TrackPage
      trackId="/craft"
      titleKey="craftTitle"
      subtitleKey="craftSubtitle"
      documentTitle="Software Craft | Code Compass"
      icon={Hammer}
      color="hsl(340, 82%, 52%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "Comfort writing Python or Java, and basic Git. Missing a piece?", he: "נוחות בכתיבת Python או Java, ו-Git בסיסי. חסר חלק?" },
        href: "/learning-path",
        linkLabel: { en: "See the learning path order", he: "ראו את סדר מסלול הלמידה" },
      }}
    />
  );
}
