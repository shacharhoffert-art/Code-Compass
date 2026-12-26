import { Hammer } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { craftTrack } from "@/data/craft";

export default function CraftPage() {
  return (
    <TrackPage
      titleKey="craftTitle"
      subtitleKey="craftSubtitle"
      documentTitle="Software Craft | Code Explorer"
      icon={Hammer}
      color="hsl(340, 82%, 52%)"
      lessons={craftTrack}
    />
  );
}
