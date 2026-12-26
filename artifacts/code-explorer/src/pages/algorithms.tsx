import { Network } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { algorithmsTrack } from "@/data/algorithms";

export default function AlgorithmsPage() {
  return (
    <TrackPage
      titleKey="algorithmsTitle"
      subtitleKey="algorithmsSubtitle"
      documentTitle="Data Structures & Algorithms | Code Explorer"
      icon={Network}
      color="hsl(199, 89%, 48%)"
      lessons={algorithmsTrack}
    />
  );
}
