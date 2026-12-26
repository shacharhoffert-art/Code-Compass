import { useEffect, type ComponentType } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Dumbbell, ChevronLeft, ChevronRight, Home, Map, ListOrdered } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import type { TrackLesson } from "@/data/track";
import { useI18n, type TranslationKey } from "@/lib/i18n";

const LEVEL_LABELS: Record<TrackLesson["level"], TranslationKey> = {
  intermediate: "levelIntermediate",
  advanced: "levelAdvanced",
  expert: "levelExpert",
};
const LEVEL_COLORS: Record<TrackLesson["level"], string> = {
  intermediate: "bg-green-500/20 text-green-400 border-green-500/30",
  advanced: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  expert: "bg-red-500/20 text-red-400 border-red-500/30",
};

interface TrackPageProps {
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  documentTitle: string;
  icon: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  lessons: TrackLesson[];
}

/** Shared lesson-track page: where am I, contents, lesson, prev/next. */
export function TrackPage({ titleKey, subtitleKey, documentTitle, icon: Icon, color, lessons }: TrackPageProps) {
  const { t, loc, dir } = useI18n();
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  useEffect(() => {
    document.title = documentTitle;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [documentTitle]);

  const jumpTo = (id: string) => {
    document.getElementById(`lesson-${id}`)?.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#lesson-${id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl min-w-0">
      <nav aria-label={t("mainNav")} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
          <Home className="h-4 w-4" /> {t("homeLabel")}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/learning-path" className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors">
          <Map className="h-4 w-4" /> {t("navLearningPath")}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-foreground" aria-current="page">{t(titleKey)}</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 flex items-center gap-3">
          <Icon className="h-9 w-9 shrink-0" style={{ color }} />
          {t(titleKey)}
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">{t(subtitleKey)}</p>
        <p className="mt-3 text-sm font-semibold text-muted-foreground">{lessons.length} {t("lessonsInTrack")}</p>
      </div>

      <details className="mb-12 rounded-2xl border border-border/60 bg-card p-5" data-testid="track-contents">
        <summary className="cursor-pointer list-none flex items-center gap-2 font-bold">
          <ListOrdered className="h-5 w-5 text-primary" />
          {t("trackContents")} ({lessons.length})
        </summary>
        <ol className="mt-4 grid gap-1 sm:grid-cols-2">
          {lessons.map((lesson, index) => (
            <li key={lesson.id}>
              <button type="button" onClick={() => jumpTo(lesson.id)} className="w-full text-start rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors flex gap-2.5">
                <span className="flex-none font-bold" style={{ color }}>{index + 1}.</span>
                <span dir="auto" className="min-w-0">{loc(lesson.title)}</span>
              </button>
            </li>
          ))}
        </ol>
        {lessons[0] && (
          <button type="button" onClick={() => jumpTo(lessons[0].id)} className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            {t("startFirstLesson")} <NextIcon className="h-4 w-4" />
          </button>
        )}
      </details>

      <div className="space-y-16">
        {lessons.map((lesson, index) => {
          const prev = lessons[index - 1];
          const next = lessons[index + 1];
          return (
            <motion.section key={lesson.id} id={`lesson-${lesson.id}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} className="scroll-mt-24">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="flex-none w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: color }}>{index + 1}</span>
                <h2 className="text-2xl font-bold" dir="auto">{loc(lesson.title)}</h2>
                <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[lesson.level]}`}>{t(LEVEL_LABELS[lesson.level])}</Badge>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {t(titleKey)} · {t("lessonLabel")} {index + 1} {t("of")} {lessons.length}
              </p>
              <div className="mb-5 h-1.5 rounded-full bg-muted overflow-hidden" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={lessons.length} aria-label={`${t("lessonLabel")} ${index + 1} ${t("of")} ${lessons.length}`}>
                <div className="h-full rounded-full" style={{ width: `${((index + 1) / lessons.length) * 100}%`, backgroundColor: color }} />
              </div>
              <p className="text-muted-foreground mb-6 leading-8 text-base" dir="auto">{loc(lesson.description)}</p>
              <CodeWithOutput code={lesson.code} language={lesson.language} output={lesson.output} steps={lesson.steps?.map(loc)} />
              <div className="mt-5 flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-5">
                <Dumbbell className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold mb-1">{t("exerciseLabel")}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed" dir="auto">{loc(lesson.exercise)}</p>
                </div>
              </div>
              <nav aria-label={`${t("prevLesson")} / ${t("nextLesson")}`} className="mt-6 grid gap-3 sm:grid-cols-2">
                {prev ? (
                  <button type="button" onClick={() => jumpTo(prev.id)} data-testid="btn-prev-lesson" className="rounded-xl border border-border/60 bg-card px-4 py-3 text-start hover:border-primary/50 transition-colors">
                    <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground"><PrevIcon className="h-4 w-4" /> {t("prevLesson")} · {index}</span>
                    <span dir="auto" className="mt-1 block font-semibold">{loc(prev.title)}</span>
                  </button>
                ) : (
                  <Link href="/learning-path" className="rounded-xl border border-border/60 bg-card px-4 py-3 hover:border-primary/50 transition-colors">
                    <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground"><Map className="h-4 w-4" /> {t("navLearningPath")}</span>
                    <span className="mt-1 block font-semibold">{t("backToLearningPath")}</span>
                  </Link>
                )}
                {next ? (
                  <button type="button" onClick={() => jumpTo(next.id)} data-testid="btn-next-lesson" className="rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 text-start hover:border-primary transition-colors">
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary">{t("nextLesson")} · {index + 2} <NextIcon className="h-4 w-4" /></span>
                    <span dir="auto" className="mt-1 block font-semibold">{loc(next.title)}</span>
                  </button>
                ) : (
                  <Link href="/learning-path" data-testid="btn-back-learning-path" className="rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 hover:border-primary transition-colors">
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary"><Map className="h-4 w-4" /> {t("navLearningPath")}</span>
                    <span className="mt-1 block font-semibold">{t("backToLearningPath")}</span>
                  </Link>
                )}
              </nav>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
