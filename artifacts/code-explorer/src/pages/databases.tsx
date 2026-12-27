import { Database } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { databasesTrack } from "@/data/databases";
import { orderLessons } from "@/data/track";

// The first four lessons start from zero, so they are labeled beginner.
// Normalization is schema design, so it comes before indexes.
const lessons = orderLessons(databasesTrack, [
  "why-databases", "create-table-constraints", "insert-update-delete", "select-filtering",
  "aggregation-group-by", "joins-deep", "normalization", "indexes-explain",
  "transactions-acid", "python-sqlite-jdbc-pool",
], {
  "why-databases": "beginner", "create-table-constraints": "beginner",
  "insert-update-delete": "beginner", "select-filtering": "beginner",
  "aggregation-group-by": "intermediate", "joins-deep": "intermediate",
  "normalization": "intermediate",
});

export default function DatabasesPage() {
  return (
    <TrackPage
      trackId="/databases"
      titleKey="databasesTitle"
      subtitleKey="databasesSubtitle"
      documentTitle="Databases & SQL | Code Compass"
      icon={Database}
      color="hsl(160, 84%, 39%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "How data sits in Python lists and dicts. New to that?", he: "איך נתונים יושבים ברשימות ובמילונים ב-Python. חדשים בזה?" },
        href: "/python-track#lesson-py-basics-dicts-sets",
        linkLabel: { en: "Start with dicts and sets", he: "מתחילים ממילונים וסטים" },
      }}
    />
  );
}
