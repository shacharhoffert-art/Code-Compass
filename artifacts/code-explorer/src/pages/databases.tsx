import { Database } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { databasesTrack } from "@/data/databases";

export default function DatabasesPage() {
  return (
    <TrackPage
      titleKey="databasesTitle"
      subtitleKey="databasesSubtitle"
      documentTitle="Databases & SQL | Code Explorer"
      icon={Database}
      color="hsl(160, 84%, 39%)"
      lessons={databasesTrack}
    />
  );
}
