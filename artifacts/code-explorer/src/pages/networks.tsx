import { Globe } from "lucide-react";
import { TrackPage } from "@/components/TrackPage";
import { networksTrack } from "@/data/networks";
import { orderLessons } from "@/data/track";

// HTTPS before consuming APIs and building servers, which both use it.
const lessons = orderLessons(networksTrack, [
  "networks-how-internet-works", "networks-dns", "networks-tcp-vs-udp",
  "networks-http-deep-dive", "networks-rest-api-design", "networks-https-tls",
  "networks-consuming-apis-python", "networks-build-http-server",
  "networks-websocket-realtime", "networks-network-diagnostics",
], {
  "networks-how-internet-works": "beginner", "networks-dns": "beginner",
});

export default function NetworksPage() {
  return (
    <TrackPage
      trackId="/networks"
      titleKey="networksTitle"
      subtitleKey="networksSubtitle"
      documentTitle="Networks & the Internet | Code Compass"
      icon={Globe}
      color="hsl(24, 95%, 53%)"
      lessons={lessons}
      prerequisite={{
        text: { en: "Python functions, files and basic error handling. Missing a piece?", he: "פונקציות, קבצים וטיפול בסיסי בחריגות ב-Python. חסר חלק?" },
        href: "/python-track#lesson-py-basics-functions",
        linkLabel: { en: "Review Python foundations", he: "חוזרים על יסודות Python" },
      }}
    />
  );
}
