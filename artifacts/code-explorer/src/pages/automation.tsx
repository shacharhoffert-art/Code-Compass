import { Bot } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { automationTrack } from "@/data/automation";
import { orderLessons } from "@/data/track";

// Bash and logging are infrastructure: they come before webhooks and
// browser automation, which assume both. Playwright last, it is the heaviest.
const lessons = orderLessons(automationTrack, [
  "automation-mindset", "first-script-argparse", "pathlib-organize-downloads",
  "bash-scripting-deep", "logging-errors-retry-backoff", "safe-rename-dry-run",
  "csv-json-excel-data", "http-api-requests-secrets", "scheduling-cron-systemd",
  "backups-rsync-zip", "webhooks-small-server", "notifications-telegram-email",
  "cicd-github-actions-docker", "playwright-browser-automation",
], { "logging-errors-retry-backoff": "advanced" });

export default function AutomationPage() {
  return (
    <TrackPage
      trackId="/automation"
      titleKey="automationTitle"
      subtitleKey="automationSubtitle"
      documentTitle="Automations & Scripts | Code Compass"
      icon={Bot}
      color="hsl(262, 83%, 58%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "Python functions and files, Linux basics, and what an API is. Missing a piece?", he: "פונקציות וקבצים ב-Python, יסודות לינוקס, ומה זה API. חסר חלק?" },
        href: "/learning-path",
        linkLabel: { en: "See the learning path order", he: "ראו את סדר מסלול הלמידה" },
      }}
    />
  );
}
