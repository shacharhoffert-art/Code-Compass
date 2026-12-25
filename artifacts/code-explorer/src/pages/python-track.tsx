import { useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Dumbbell } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { pythonTrack as baseTrack, type PythonLesson } from "@/data/learning";
import { pythonAdvancedLessons } from "@/data/python-advanced";

const pythonTrack: PythonLesson[] = [...baseTrack, ...pythonAdvancedLessons];
import { useI18n, type TranslationKey } from "@/lib/i18n";

const LEVEL_LABELS: Record<PythonLesson["level"], TranslationKey> = {
  intermediate: "levelIntermediate",
  advanced: "levelAdvanced",
  expert: "levelExpert",
};

const LEVEL_COLORS: Record<PythonLesson["level"], string> = {
  intermediate: "bg-green-500/20 text-green-400 border-green-500/30",
  advanced: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  expert: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function PythonTrackPage() {
  const { t, loc } = useI18n();

  useEffect(() => {
    document.title = "Python Track | Code Explorer";
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl min-w-0">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 flex items-center gap-3">
          <GraduationCap className="h-9 w-9 shrink-0" style={{ color: "hsl(207, 44%, 49%)" }} />
          {t("pythonTrackTitle")}
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl">{t("pythonTrackSubtitle")}</p>
      </div>

      <div className="space-y-14">
        {pythonTrack.map((lesson, index) => (
          <motion.section
            key={lesson.id}
            id={`lesson-${lesson.id}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="scroll-mt-24"
          >
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span
                className="flex-none w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
                style={{ backgroundColor: "hsl(207, 44%, 49%)" }}
              >
                {index + 1}
              </span>
              <h2 className="text-2xl font-bold" dir="auto">{loc(lesson.title)}</h2>
              <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[lesson.level]}`}>
                {t(LEVEL_LABELS[lesson.level])}
              </Badge>
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {t("lessonLabel")} {index + 1} {t("of")} {pythonTrack.length}
            </p>
            <p className="text-muted-foreground mb-5 leading-relaxed" dir="auto">
              {loc(lesson.description)}
            </p>

            <CodeWithOutput code={lesson.code} language="Python" output={lesson.output} steps={lesson.steps?.map(loc)} />

            <div className="mt-5 flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-5">
              <Dumbbell className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
              <div className="min-w-0">
                <p className="text-sm font-semibold mb-1">{t("exerciseLabel")}</p>
                <p className="text-sm text-muted-foreground leading-relaxed" dir="auto">
                  {loc(lesson.exercise)}
                </p>
              </div>
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
