import { Bot } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { automationTrack } from "@/data/automation";

export default function AutomationPage() {
  return (
    <TrackPage
      titleKey="automationTitle"
      subtitleKey="automationSubtitle"
      documentTitle="Automations & Scripts | Code Explorer"
      icon={Bot}
      color="hsl(262, 83%, 58%)"
      lessons={automationTrack}
    />
  );
}
