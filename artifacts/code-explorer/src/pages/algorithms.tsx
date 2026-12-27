import { Network } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { algorithmsTrack } from "@/data/algorithms";
import { orderLessons } from "@/data/track";

// Sorting before binary search: binary search needs sorted input.
const lessons = orderLessons(algorithmsTrack, [
  "big-o-complexity", "dynamic-arrays", "linked-list", "stack-queue-deque",
  "hash-tables", "recursion-memoization", "sorting-algorithms", "binary-search",
  "binary-trees-bst", "heap-priority-queue", "graphs-bfs-dfs", "dijkstra-dynamic-programming",
]);

export default function AlgorithmsPage() {
  return (
    <TrackPage
      trackId="/algorithms"
      titleKey="algorithmsTitle"
      subtitleKey="algorithmsSubtitle"
      documentTitle="Data Structures & Algorithms | Code Compass"
      icon={Network}
      color="hsl(199, 89%, 48%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "Python lists, dicts, functions and loops. Shaky there?", he: "רשימות, מילונים, פונקציות ולולאות ב-Python. לא בטוחים שם?" },
        href: "/python-track#lesson-py-basics-lists-tuples",
        linkLabel: { en: "Review Python foundations", he: "חוזרים על יסודות Python" },
      }}
    />
  );
}
