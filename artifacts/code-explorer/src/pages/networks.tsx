import { Globe } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { networksTrack } from "@/data/networks";

export default function NetworksPage() {
  return (
    <TrackPage
      titleKey="networksTitle"
      subtitleKey="networksSubtitle"
      documentTitle="Networks & the Internet | Code Explorer"
      icon={Globe}
      color="hsl(24, 95%, 53%)"
      lessons={networksTrack}
    />
  );
}
