import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { BiText } from "./BiText";
import { Link } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Home,
  ListOrdered,
  Map,
  Play,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import type { Localized, TrackLesson } from "@/data/track";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import { saveTrackPosition, useTrackPosition } from "@/lib/progress";

const LEVEL_LABELS: Record<TrackLesson["level"], TranslationKey> = {
  beginner: "levelBeginner",
  intermediate: "levelIntermediate",
  advanced: "levelAdvanced",
  expert: "levelExpert",
};
const LEVEL_COLORS: Record<TrackLesson["level"], string> = {
  beginner: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
  intermediate: "bg-green-500/15 text-green-600 dark:text-green-400 border-green-500/30",
  advanced: "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-500/30",
  expert: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
};

interface TrackPageProps {
  /** Route of this track, also the key its saved position lives under. */
  trackId: string;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  documentTitle: string;
  icon: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  lessons: TrackLesson[];
  prerequisite?: { text: Localized; href: string; linkLabel: Localized };
  /** Big hero name when it differs from the track title, e.g. Python. */
  heroName?: string;
  /** Real logo for the hero, in the language's own colors. */
  logo?: ReactNode;
  /** Rendered after the last lesson (reference sections). */
  extra?: ReactNode;
  /** Extra contents entries pointing at extra anchors. */
  extraToc?: { id: string; label: string }[];
}

/**
 * Shared lesson-track page, redesigned: a big clear hero with the name and
 * logo, exactly two buttons (all lessons first, then continue where you
 * left off or let's start), the lesson list opening in place, and inside
 * each lesson only a next-lesson button, right at its start.
 */
export function TrackPage({
  trackId,
  titleKey,
  subtitleKey,
  documentTitle,
  icon: Icon,
  color,
  lessons,
  prerequisite,
  heroName,
  logo,
  extra,
  extraToc,
}: TrackPageProps) {
  const { t, loc, dir } = useI18n();
  const reduceMotion = useReducedMotion();
  const [contentsOpen, setContentsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inLessons, setInLessons] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<number | undefined>(undefined);
  const saveTimerRef = useRef<number | undefined>(undefined);
  const jumpUntilRef = useRef(0);
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const saved = useTrackPosition(trackId);
  const savedIndex =
    saved && lessons[saved.index]?.id === saved.lessonId
      ? saved.index
      : saved
        ? lessons.findIndex((lesson) => lesson.id === saved.lessonId)
        : -1;
  const hasSaved = savedIndex > 0;
  const nextLesson = lessons[currentIndex + 1];

  useEffect(() => {
    document.title = documentTitle;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth" });
      const id = decodeURIComponent(hash).replace(/^lesson-/, "");
      const index = lessons.findIndex((lesson) => lesson.id === id);
      if (index > 0) saveTrackPosition(trackId, lessons[index].id, index);
    }, 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentTitle]);

  const jumpTo = (id: string) => {
    const index = lessons.findIndex((lesson) => lesson.id === id);
    if (index >= 0) {
      setCurrentIndex(index);
      if (index > 0) saveTrackPosition(trackId, id, index);
    }
    setContentsOpen(false);
    // A smooth jump passes other lessons on the way; do not let the
    // scroll handler save those passing lessons as the position.
    jumpUntilRef.current = Date.now() + 2200;
    const target = document.getElementById(`lesson-${id}`);
    // Long jumps land instantly: a long smooth scroll through dozens of
    // lazily rendered lessons is slow and lands in the wrong place.
    // Off-screen lessons render as they approach and change height, so
    // re-land a few times until the lesson really sits at the top.
    // behavior "instant" is required: the page CSS smooth scrolling
    // would otherwise turn an "auto" jump back into a long glide.
    const land = () => {
      const el = document.getElementById(`lesson-${id}`);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    };
    const far = target ? Math.abs(target.getBoundingClientRect().top) > 1600 : false;
    if (far || reduceMotion) {
      land();
      [250, 600, 1100, 1700].forEach((delay) => {
        window.setTimeout(() => {
          const el = document.getElementById(`lesson-${id}`);
          if (el && Math.abs(el.getBoundingClientRect().top - 84) > 160) land();
        }, delay);
      });
    } else {
      target?.scrollIntoView({ behavior: "smooth" });
    }
    window.history.replaceState(null, "", `#lesson-${id}`);
  };

  // Mark the lesson currently on screen, remember where the learner is,
  // and shrink the floating next button while the page is moving.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      setScrolling(true);
      window.clearTimeout(scrollTimerRef.current);
      window.clearTimeout(saveTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => setScrolling(false), 200);
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        let current = 0;
        let reached = false;
        lessons.forEach((lesson, index) => {
          const el = document.getElementById(`lesson-${lesson.id}`);
          if (el && el.getBoundingClientRect().top <= 180) {
            current = index;
            reached = true;
          }
        });
        setCurrentIndex((prev) => (prev === current ? prev : current));
        setInLessons(reached && window.scrollY > 320);
        // Only remember a position the learner actually stopped at:
        // save after the scroll settles, never lesson 1 on entry and
        // never a lesson merely passed during a smooth jump.
        if (reached && current > 0 && window.scrollY > 320 && Date.now() > jumpUntilRef.current) {
          window.clearTimeout(saveTimerRef.current);
          const target = lessons[current];
          saveTimerRef.current = window.setTimeout(() => {
            if (Date.now() > jumpUntilRef.current) saveTrackPosition(trackId, target.id, current);
          }, 700);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimerRef.current);
      window.clearTimeout(saveTimerRef.current);
    };
  }, [lessons, trackId]);

  useEffect(() => {
    const strip = stripRef.current;
    const chip = strip?.querySelector<HTMLElement>(`[data-lesson-chip="${currentIndex}"]`);
    if (!strip || !chip) return;
    const delta =
      chip.getBoundingClientRect().left -
      strip.getBoundingClientRect().left -
      (strip.clientWidth - chip.clientWidth) / 2;
    strip.scrollBy({ left: delta, behavior: "smooth" });
  }, [currentIndex]);

  const levelGroups: { level: TrackLesson["level"]; items: { lesson: TrackLesson; index: number }[] }[] = [];
  lessons.forEach((lesson, index) => {
    const last = levelGroups[levelGroups.length - 1];
    if (last && last.level === lesson.level) last.items.push({ lesson, index });
    else levelGroups.push({ level: lesson.level, items: [{ lesson, index }] });
  });

  const heroTitle = heroName ?? t(titleKey);

  return (
    <div className="container mx-auto max-w-4xl min-w-0 px-4 pb-24 pt-4 md:pt-10">
      <nav aria-label={t("mainNav")} className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground md:mb-8">
        <Link href="/" className="inline-flex min-h-9 items-center gap-1.5 py-1 transition-colors hover:text-foreground">
          <Home className="h-4 w-4" /> {t("homeLabel")}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/learning-path" className="inline-flex min-h-9 items-center gap-1.5 py-1 transition-colors hover:text-foreground">
          <Map className="h-4 w-4" /> {t("navLearningPath")}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-foreground" aria-current="page">{t(titleKey)}</span>
      </nav>

      {/* Hero: the name big, the real logo, what this course is. */}
      <header className="mb-5 md:mb-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
          className="flex items-center gap-4 md:gap-6"
        >
          <motion.div
            initial={reduceMotion ? false : { scale: 0.85, opacity: 0, rotate: -4 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 16, delay: 0.05 }}
            className="flex-none"
            style={{ color }}
            aria-hidden="true"
          >
            {logo ?? <Icon className="h-16 w-16 md:h-24 md:w-24" style={{ color }} />}
          </motion.div>
          <div className="min-w-0">
            <h1
              className="text-4xl font-extrabold leading-none md:text-6xl"
              dir={heroName ? "ltr" : undefined}
              style={heroName ? { textAlign: dir === "rtl" ? "right" : "left" } : undefined}
            >
              {heroTitle}
            </h1>
            <p className="mt-2 text-base font-bold md:text-xl" style={{ color }}>
              {t("courseFromZero")} · {lessons.length} {t("lessonsInTrack")}
            </p>
          </div>
        </motion.div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
        >
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t(subtitleKey)}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {t("coursePromise")}
          </p>
          {hasSaved && (
            <div className="mt-4 max-w-md" data-testid="track-progress">
              <div className="mb-1.5 flex items-center justify-between text-sm font-semibold">
                <span>{t("continueWhereLeft")}</span>
                <span style={{ color }}>
                  {t("lessonShort")} {savedIndex + 1} {t("of")} {lessons.length}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={savedIndex + 1} aria-valuemin={1} aria-valuemax={lessons.length}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                  initial={reduceMotion ? false : { width: 0 }}
                  animate={{ width: `${((savedIndex + 1) / lessons.length) * 100}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut", delay: 0.2 }}
                />
              </div>
            </div>
          )}
          {prerequisite && (
            <p className="mt-4 max-w-3xl text-sm leading-relaxed" dir="auto" data-testid="track-prerequisite">
              <span className="font-semibold text-primary">{t("prerequisiteLabel")}: </span>
              <span className="text-muted-foreground"><BiText text={loc(prerequisite.text)} /> </span>
              <Link href={prerequisite.href} className="font-semibold text-primary hover:underline">{loc(prerequisite.linkLabel)}</Link>
            </p>
          )}
        </motion.div>
      </header>

      {/* Exactly two buttons: all lessons first, then continue or start. */}
      <div className="mb-3 grid grid-cols-2 gap-3 md:mb-4 md:max-w-xl">
        <button
          type="button"
          onClick={() => setContentsOpen((open) => !open)}
          aria-expanded={contentsOpen}
          data-testid="btn-all-lessons"
          className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 text-base font-bold transition-all hover:-translate-y-0.5 active:translate-y-0"
          style={{ borderColor: color, color }}
        >
          <ListOrdered className="h-5 w-5 flex-none" />
          {t("allLessons")}
          <ChevronDown className={`h-4 w-4 flex-none transition-transform duration-300 ${contentsOpen ? "rotate-180" : ""}`} />
        </button>
        <button
          type="button"
          onClick={() => jumpTo(lessons[hasSaved ? savedIndex : 0].id)}
          data-testid={hasSaved ? "btn-continue-lesson" : "btn-lets-start"}
          className="flex min-h-14 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
          style={{ backgroundColor: color, boxShadow: `0 12px 28px -12px ${color}` }}
        >
          <Play className="h-5 w-5 flex-none" />
          <span className="min-w-0">
            {hasSaved ? (
              <>
                {t("continueWhereLeft")}
                <span className="block text-xs font-semibold opacity-90">
                  {t("lessonShort")} {savedIndex + 1}
                </span>
              </>
            ) : (
              t("letsStart")
            )}
          </span>
        </button>
      </div>

      {/* The lesson list, opening beautifully in place. */}
      <AnimatePresence initial={false}>
        {contentsOpen && (
          <motion.div
            key="contents"
            data-testid="track-contents"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="overflow-hidden"
          >
            <div className="mb-5 rounded-3xl border border-border/60 bg-card p-4 md:p-6">
              <div className="space-y-6">
                {levelGroups.map((group) => (
                  <div key={group.level}>
                    <h3 className="mb-2.5 flex items-center gap-2 text-sm font-bold">
                      <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[group.level]}`}>{t(LEVEL_LABELS[group.level])}</Badge>
                      <span className="font-semibold text-muted-foreground">{group.items.length} {t("levelSectionLessons")}</span>
                    </h3>
                    <ol className="grid gap-1 sm:grid-cols-2">
                      {group.items.map(({ lesson, index }) => {
                        const isSaved = index === savedIndex;
                        const isDone = savedIndex > 0 && index < savedIndex;
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => jumpTo(lesson.id)}
                              data-testid={`contents-lesson-${index + 1}`}
                              aria-current={isSaved ? "true" : undefined}
                              className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm transition-colors hover:bg-muted ${
                                isSaved ? "bg-muted font-bold" : ""
                              }`}
                            >
                              <span
                                className="flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white"
                                style={{ backgroundColor: isDone || isSaved ? color : "hsl(var(--muted-foreground) / 0.45)" }}
                              >
                                {isDone ? <Check className="h-3.5 w-3.5" /> : index + 1}
                              </span>
                              <span dir="auto" className="min-w-0 flex-1"><BiText text={loc(lesson.title)} /></span>
                              {isSaved && (
                                <span className="flex-none text-xs font-bold" style={{ color }}>{t("currentLessonLabel")}</span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </div>
              {extraToc && extraToc.length > 0 && (
                <div className="mt-6 border-t border-border/60 pt-4">
                  <div className="grid gap-1 sm:grid-cols-2">
                    {extraToc.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setContentsOpen(false);
                          document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                          window.history.replaceState(null, "", `#${item.id}`);
                        }}
                        className="min-h-11 w-full rounded-xl px-3 py-2 text-start text-sm font-semibold transition-colors hover:bg-muted"
                        data-testid={`toc-extra-${item.id}`}
                      >
                        <span dir="auto">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lesson strip: moving between lessons is visible on entry. */}
      <nav aria-label={t("trackContents")} data-testid="lesson-strip" className="mb-8 md:mb-12">
        <div ref={stripRef} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              type="button"
              data-lesson-chip={index}
              data-testid={`lesson-chip-${index + 1}`}
              aria-current={index === currentIndex ? "true" : undefined}
              onClick={() => jumpTo(lesson.id)}
              className={`flex min-h-11 max-w-44 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-sm transition-colors ${
                index === currentIndex
                  ? "border-transparent font-bold text-white"
                  : "border-border/70 bg-card font-medium text-foreground/85 hover:border-primary/60"
              }`}
              style={index === currentIndex ? { backgroundColor: color } : undefined}
            >
              {savedIndex > 0 && index < savedIndex ? (
                <Check className="h-3.5 w-3.5 flex-none" />
              ) : (
                <span className="flex-none font-bold">{index + 1}</span>
              )}
              <span dir="auto" className="truncate"><BiText text={loc(lesson.title)} /></span>
            </button>
          ))}
        </div>
      </nav>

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
                  <Badge variant="outline" className={`px-3 py-1 text-sm ${LEVEL_COLORS[lesson.level]}`}>{t(LEVEL_LABELS[lesson.level])}</Badge>
                  <span className="text-sm font-semibold text-muted-foreground">{levelCount} {t("levelSectionLessons")} · {t("lessonLabel")} {index + 1} {t("of")} {lessons.length}</span>
                </div>
              )}
              <motion.section
                id={`lesson-${lesson.id}`}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
                className="lesson-section scroll-mt-24"
              >
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: color }}>{index + 1}</span>
                  <h2 className="text-2xl font-bold" dir="auto"><BiText text={loc(lesson.title)} /></h2>
                  <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[lesson.level]}`}>{t(LEVEL_LABELS[lesson.level])}</Badge>
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t(titleKey)} · {t("lessonLabel")} {index + 1} {t("of")} {lessons.length}
                </p>
                {/* Only the next lesson, right at the start of this one. */}
                {next ? (
                  <button
                    type="button"
                    onClick={() => jumpTo(next.id)}
                    data-testid="btn-next-lesson"
                    className="mb-5 flex min-h-11 w-full items-center gap-2 rounded-2xl border px-4 py-2.5 text-start transition-all hover:-translate-y-0.5 sm:w-auto"
                    style={{ borderColor: color }}
                  >
                    <span className="text-sm font-bold" style={{ color }}>
                      {t("nextLesson")} · {index + 2}
                    </span>
                    <span dir="auto" className="min-w-0 flex-1 truncate text-sm font-semibold">
                      <BiText text={loc(next.title)} />
                    </span>
                    <NextIcon className="h-4 w-4 flex-none" style={{ color }} />
                  </button>
                ) : (
                  <Link
                    href="/learning-path"
                    data-testid="btn-back-learning-path"
                    className="mb-5 flex min-h-11 w-full items-center gap-2 rounded-2xl border px-4 py-2.5 text-start transition-all hover:-translate-y-0.5 sm:w-auto"
                    style={{ borderColor: color }}
                  >
                    <Map className="h-4 w-4 flex-none" style={{ color }} />
                    <span className="text-sm font-bold" style={{ color }}>{t("backToLearningPath")}</span>
                  </Link>
                )}
                <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={lessons.length} aria-label={`${t("lessonLabel")} ${index + 1} ${t("of")} ${lessons.length}`}>
                  <div className="h-full rounded-full" style={{ width: `${((index + 1) / lessons.length) * 100}%`, backgroundColor: color }} />
                </div>
                <p className="mb-6 text-base leading-8 text-muted-foreground" dir="auto"><BiText text={loc(lesson.description)} /></p>
                <CodeWithOutput code={lesson.code} language={lesson.language} output={lesson.output} steps={lesson.steps?.map(loc)} title={loc(lesson.title)} description={loc(lesson.description)} />
                <div className="mt-5 flex gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5">
                  <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: color }}>
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="mb-1 text-sm font-semibold">{t("exerciseLabel")}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground" dir="auto"><BiText text={loc(lesson.exercise)} /></p>
                  </div>
                </div>
              </motion.section>
            </div>
          );
        })}
      </div>

      {extra}

      {/* Floating next-lesson button: a down arrow with its label and
          number, small and half transparent, shrinking while scrolling. */}
      <AnimatePresence>
        {inLessons && nextLesson && (
          <motion.button
            type="button"
            key="floating-next"
            data-testid="btn-floating-next-lesson"
            aria-label={`${t("nextLesson")} · ${currentIndex + 2}`}
            title={`${t("nextLesson")} · ${currentIndex + 2}`}
            onClick={() => jumpTo(nextLesson.id)}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.9 }}
            animate={{
              opacity: scrolling ? 0.55 : 0.92,
              y: 0,
              scale: scrolling ? 0.82 : 1,
            }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            style={{
              bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
              backgroundColor: color,
              boxShadow: `0 14px 32px -12px ${color}`,
            }}
            className="fixed end-4 z-40 flex min-h-12 items-center gap-1.5 rounded-full px-4 py-2.5 font-bold text-white backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:end-6"
          >
            <motion.span
              animate={{ width: scrolling ? 0 : "auto", opacity: scrolling ? 0 : 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
              className="overflow-hidden whitespace-nowrap text-sm"
            >
              {t("nextShort")} · {currentIndex + 2}
            </motion.span>
            <ArrowDown className="h-5 w-5 flex-none" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
