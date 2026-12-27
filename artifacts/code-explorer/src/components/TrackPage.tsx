import { useEffect, type ComponentType } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Dumbbell, ChevronLeft, ChevronRight, Home, Map, ListOrdered } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import type { Localized, TrackLesson } from "@/data/track";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { useAccordion } from "@/components/Accordion";

const LEVEL_LABELS: Record<TrackLesson["level"], TranslationKey> = {
  beginner: "levelBeginner",
  intermediate: "levelIntermediate",
  advanced: "levelAdvanced",
  expert: "levelExpert",
};
const LEVEL_COLORS: Record<TrackLesson["level"], string> = {
  beginner: "bg-sky-500/20 text-sky-400 border-sky-500/30",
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
  prerequisite?: { text: Localized; href: string; linkLabel: Localized };
  /** Rendered after the subtitle, before the contents (hero, getting started). */
  intro?: React.ReactNode;
  /** Rendered after the last lesson (reference sections). */
  extra?: React.ReactNode;
  /** Extra contents entries pointing at intro/extra anchors. */
  extraToc?: { id: string; label: string }[];
}

/** Shared lesson-track page: where am I, contents, lesson, prev/next. */
export function TrackPage({ titleKey, subtitleKey, documentTitle, icon: Icon, color, lessons, prerequisite, intro, extra, extraToc }: TrackPageProps) {
  const { t, loc, dir } = useI18n();
  const accordion = useAccordion();
  const contentsOpen = accordion.openId === "track-contents";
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

  const levelGroups: { level: TrackLesson["level"]; items: { lesson: TrackLesson; index: number }[] }[] = [];
  lessons.forEach((lesson, index) => {
    const last = levelGroups[levelGroups.length - 1];
    if (last && last.level === lesson.level) last.items.push({ lesson, index });
    else levelGroups.push({ level: lesson.level, items: [{ lesson, index }] });
  });

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl min-w-0">
      <nav aria-label={t("mainNav")} className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="inline-flex min-h-9 items-center gap-1.5 py-1 hover:text-foreground transition-colors">
          <Home className="h-4 w-4" /> {t("homeLabel")}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/learning-path" className="inline-flex min-h-9 items-center gap-1.5 py-1 hover:text-foreground transition-colors">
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
        {prerequisite && (
          <p className="mt-4 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm leading-relaxed" dir="auto" data-testid="track-prerequisite">
            <span className="font-semibold text-primary">{t("prerequisiteLabel")}: </span>
            <span className="text-muted-foreground">{loc(prerequisite.text)} </span>
            <Link href={prerequisite.href} className="font-semibold text-primary hover:underline">{loc(prerequisite.linkLabel)}</Link>
          </p>
        )}
      </div>

      {intro}

      <div className="mb-12 rounded-2xl border border-border/60 bg-card p-5" data-testid="track-contents">
        <button
          type="button"
          onClick={() => accordion.toggle("track-contents")}
          aria-expanded={contentsOpen}
          className="flex min-h-11 w-full cursor-pointer items-center gap-2 text-start font-bold"
        >
          <ListOrdered className="h-5 w-5 text-primary" />
          {t("trackContents")} ({lessons.length})
        </button>
        {contentsOpen && (<>
        <div className="mt-4 space-y-5">
          {levelGroups.map((group) => (
            <div key={group.level}>
              <h3 className="mb-2 flex items-center gap-2 text-sm font-bold">
                <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[group.level]}`}>{t(LEVEL_LABELS[group.level])}</Badge>
                <span className="text-muted-foreground font-semibold">{group.items.length} {t("levelSectionLessons")}</span>
              </h3>
              <ol className="grid gap-1 sm:grid-cols-2">
                {group.items.map(({ lesson, index }) => (
                  <li key={lesson.id}>
                    <button type="button" onClick={() => jumpTo(lesson.id)} className="w-full text-start rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors flex gap-2.5">
                      <span className="flex-none font-bold" style={{ color }}>{index + 1}.</span>
                      <span dir="auto" className="min-w-0">{loc(lesson.title)}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        {extraToc && extraToc.length > 0 && (
          <div className="mt-5 border-t border-border/60 pt-4">
            <div className="grid gap-1 sm:grid-cols-2">
              {extraToc.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                    window.history.replaceState(null, "", `#${item.id}`);
                  }}
                  className="min-h-11 w-full rounded-lg px-3 py-2 text-start text-sm font-semibold hover:bg-muted transition-colors"
                  data-testid={`toc-extra-${item.id}`}
                >
                  <span dir="auto">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        {lessons[0] && (
          <button type="button" onClick={() => jumpTo(lessons[0].id)} className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
            {t("startFirstLesson")} <NextIcon className="h-4 w-4" />
          </button>
        )}
        </>)}
      </div>

      <div className="space-y-16">
        {lessons.map((lesson, index) => {
          const prev = lessons[index - 1];
          const next = lessons[index + 1];
          const showLevelHeading = !prev || prev.level !== lesson.level;
          const levelCount = lessons.filter((l) => l.level === lesson.level).length;
          return (
            <div key={lesson.id} className="space-y-8">
            {showLevelHeading && (
              <div className="flex flex-wrap items-center gap-3 border-b border-border/60 pb-3" data-testid={`level-section-${lesson.level}`}>
                <Badge variant="outline" className={`text-sm px-3 py-1 ${LEVEL_COLORS[lesson.level]}`}>{t(LEVEL_LABELS[lesson.level])}</Badge>
                <span className="text-sm font-semibold text-muted-foreground">{levelCount} {t("levelSectionLessons")} · {t("lessonLabel")} {index + 1} {t("of")} {lessons.length}</span>
              </div>
            )}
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
              <CodeWithOutput code={lesson.code} language={lesson.language} output={lesson.output} steps={lesson.steps?.map(loc)} title={loc(lesson.title)} description={loc(lesson.description)} />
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
            </div>
          );
        })}
      </div>

      {extra}
    </div>
  );
}
