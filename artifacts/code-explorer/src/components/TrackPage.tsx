import { memo, useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { Paragraphs } from "./Paragraphs";
import { BiText } from "./BiText";
import { Link } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  Map,
  Play,
  X,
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
  titleKey?: TranslationKey;
  /** Track name as plain text, for language pages (e.g. Java). */
  titleText?: string;
  subtitleKey?: TranslationKey;
  /** Hero description as localized text, for language pages. */
  subtitleText?: Localized;
  /** Per-lesson action, e.g. the favorite star on language pages. */
  lessonAction?: (lesson: TrackLesson, index: number) => ReactNode;
  /** Legacy anchor id kept on each lesson, e.g. op-<id>. */
  idAlias?: (lesson: TrackLesson, index: number) => string | undefined;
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
 * The 47 lessons, memoized: opening the lesson menu or tracking the
 * current lesson on scroll must never re-render every code box on
 * the page. That re-render was the real cost behind slow buttons.
 */
const LessonsList = memo(function LessonsList({
  lessons,
  color,
  titleLabel,
  lessonAction,
  idAlias,
  jumpTo,
  reduceMotion,
  nextIcon: NextIcon,
}: {
  lessons: TrackLesson[];
  color: string;
  titleLabel: string;
  lessonAction?: (lesson: TrackLesson, index: number) => ReactNode;
  idAlias?: (lesson: TrackLesson, index: number) => string | undefined;
  jumpTo: (id: string) => void;
  reduceMotion: boolean;
  nextIcon: ComponentType<{ className?: string; style?: React.CSSProperties }>;
}) {
  const { t, loc } = useI18n();
  return (
      <div id="lessons-list" className="space-y-16">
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
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  // A realistic height estimate while off-screen, from
                  // the code and text volume, so a glide to a far
                  // lesson aims at nearly the true place instead of a
                  // 900px guess that overshoots the title.
                  containIntrinsicSize: `auto ${Math.round(
                    780 +
                      lesson.code.split("\n").length * 25 +
                      (loc(lesson.description).length / 36) * 28 +
                      (loc(lesson.exercise).length / 36) * 24,
                  )}px`,
                }}
                className="lesson-section scroll-mt-[112px]"
              >
                {/* The lesson number always sits in a small circle on
                    the same line as the title, in every lesson. The
                    row never wraps, so a long title wraps inside its
                    own column instead of pushing the circle above it. */}
                {idAlias?.(lesson, index) && <span id={idAlias(lesson, index)} className="block scroll-mt-[112px]" aria-hidden="true" />}
                <div className="mb-2 flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-[13px] font-bold text-white" style={{ backgroundColor: color }}>{index + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-snug" dir="auto"><BiText text={loc(lesson.title)} /></h2>
                    <Badge variant="outline" className={`mt-1.5 text-xs ${LEVEL_COLORS[lesson.level]}`}>{t(LEVEL_LABELS[lesson.level])}</Badge>
                  </div>
                  {lessonAction?.(lesson, index)}
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {titleLabel} · {t("lessonLabel")} {index + 1} {t("of")} {lessons.length}
                </p>
                {/* Only the next lesson, right at the start of this one. */}
                {next ? (
                  <button
                    type="button"
                    onClick={() => jumpTo(next.id)}
                    data-testid="btn-next-lesson"
                    className="glass-soft press mb-5 flex min-h-11 w-full items-center gap-2 rounded-2xl border px-4 py-2.5 text-start hover:-translate-y-0.5 sm:w-auto"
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
                    className="glass-soft press mb-5 flex min-h-11 w-full items-center gap-2 rounded-2xl border px-4 py-2.5 text-start hover:-translate-y-0.5 sm:w-auto"
                    style={{ borderColor: color }}
                  >
                    <Map className="h-4 w-4 flex-none" style={{ color }} />
                    <span className="text-sm font-bold" style={{ color }}>{t("backToLearningPath")}</span>
                  </Link>
                )}
                <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={lessons.length} aria-label={`${t("lessonLabel")} ${index + 1} ${t("of")} ${lessons.length}`}>
                  <div className="h-full rounded-full" style={{ width: `${((index + 1) / lessons.length) * 100}%`, backgroundColor: color }} />
                </div>
                <Paragraphs text={loc(lesson.description)} className="mb-6 text-base leading-8 text-muted-foreground" />
                <CodeWithOutput code={lesson.code} language={lesson.language} output={lesson.output} htmlPreview={lesson.htmlPreview} steps={lesson.steps?.map(loc)} title={loc(lesson.title)} description={loc(lesson.description)} />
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
  );
});

/**
 * Shared lesson-track page, redesigned: a big clear hero with the name and
 * logo, exactly two buttons (all lessons first, then continue where you
 * left off or let's start), the lesson list opening in place, and inside
 * each lesson only a next-lesson button, right at its start.
 */
export function TrackPage({
  trackId,
  titleKey,
  titleText,
  subtitleKey,
  subtitleText,
  lessonAction,
  idAlias,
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
  // The lesson menu is built once, quietly after the page settles,
  // and stays mounted. Opening it is then only a transform, never a
  // 47-row render paid for by the tap.
  const [menuMounted, setMenuMounted] = useState(false);
  useEffect(() => {
    const mount = () => setMenuMounted(true);
    if ("requestIdleCallback" in window) {
      const id = (window as unknown as { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback(mount, { timeout: 2500 });
      return () => (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const id = (window as Window).setTimeout(mount, 600);
    return () => (window as Window).clearTimeout(id);
  }, []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inLessons, setInLessons] = useState(false);
  const menuListRef = useRef<HTMLDivElement>(null);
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
  // The lesson the menu marks: the one on screen while learning, else
  // the saved position, else the first lesson.
  const menuCurrentIndex = inLessons ? currentIndex : hasSaved ? savedIndex : 0;
  const menuNextLesson = lessons[menuCurrentIndex + 1];

  useEffect(() => {
    document.title = documentTitle;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      const hashEl = document.getElementById(decodeURIComponent(hash));
      if (hashEl) window.scrollTo({ top: hashEl.getBoundingClientRect().top + window.scrollY - 112, behavior: "smooth" });
      const id = decodeURIComponent(hash).replace(/^lesson-/, "");
      const index = lessons.findIndex((lesson) => lesson.id === id);
      if (index > 0) saveTrackPosition(trackId, lessons[index].id, index);
    }, 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [documentTitle]);

  const jumpTo = useCallback((id: string) => {
    const index = lessons.findIndex((lesson) => lesson.id === id);
    if (index >= 0) {
      setCurrentIndex(index);
      if (index > 0) saveTrackPosition(trackId, id, index);
    }
    setContentsOpen(false);
    // A smooth jump passes other lessons on the way; do not let the
    // scroll handler save those passing lessons as the position.
    jumpUntilRef.current = Date.now() + 2200;
    // Glide to the lesson, fast, never a teleport jump. The target is
    // re-measured every frame because off-screen lessons render as
    // they approach and change height on the way; easing toward the
    // live target absorbs those shifts and still lands exactly under
    // the floating bar. Duration grows with distance but caps out,
    // so lesson 40 feels as quick as lesson 4. A touch or wheel from
    // the learner cancels the glide at once.
    const OFFSET = 112;
    const targetTop = () => {
      const el = document.getElementById(`lesson-${id}`);
      return el ? el.getBoundingClientRect().top + window.scrollY - OFFSET : null;
    };
    const first = targetTop();
    if (first === null) return;
    if (reduceMotion) {
      window.scrollTo({ top: first, behavior: "instant" as ScrollBehavior });
    } else if (Math.abs(first - window.scrollY) > 3000) {
      // Far lesson: physically scrolling through dozens of lessons
      // renders each one on the way, which lurches and shifts heights
      // so the landing overshoots the title. Instead the list fades
      // and rises into the lesson, landing exactly under the bar.
      const list = document.getElementById("lessons-list");
      if (list) {
        list.style.transition = "opacity 0.16s ease-out, transform 0.16s ease-out";
        list.style.opacity = "0";
        list.style.transform = "translateY(14px)";
      }
      window.setTimeout(() => {
        const top = targetTop();
        if (top !== null) window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
        if (list) {
          list.style.transition = "opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)";
          list.style.opacity = "1";
          list.style.transform = "translateY(0)";
          window.setTimeout(() => {
            list.style.transition = "";
            list.style.opacity = "";
            list.style.transform = "";
          }, 340);
        }
        // Pin the title under the floating bar while nearby guides
        // mount and heights settle; a touch or wheel releases it.
        let released = false;
        const release = () => { released = true; };
        window.addEventListener("touchstart", release, { passive: true, once: true });
        window.addEventListener("wheel", release, { passive: true, once: true });
        const settleStart = performance.now();
        const hold = () => {
          if (released) return;
          const el = document.getElementById(`lesson-${id}`);
          if (el) {
            const drift = el.getBoundingClientRect().top - OFFSET;
            if (Math.abs(drift) > 0.5) {
              window.scrollBy({
                top: Math.abs(drift) < 2 ? drift : drift * 0.2,
                behavior: "instant" as ScrollBehavior,
              });
            }
          }
          if (performance.now() - settleStart < 2600) requestAnimationFrame(hold);
        };
        requestAnimationFrame(hold);
      }, 170);
    } else {
      const startY = window.scrollY;
      const distance = Math.abs(first - startY);
      const duration = Math.min(850, Math.max(320, distance * 0.28));
      const started = performance.now();
      let cancelled = false;
      const cancel = () => { cancelled = true; };
      window.addEventListener("touchstart", cancel, { passive: true, once: true });
      window.addEventListener("wheel", cancel, { passive: true, once: true });
      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      // Lessons rendering on the way can move the true target in one
      // step; follow a smoothed copy of it so the glide never lurches.
      let smoothedTarget = first;
      const step = (now: number) => {
        if (cancelled) return;
        const target = targetTop();
        if (target === null) return;
        smoothedTarget += (target - smoothedTarget) * 0.22;
        const t = Math.min(1, (now - started) / duration);
        const y = startY + (smoothedTarget - startY) * ease(t);
        window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          // Landed. Guides mounting nearby can still nudge heights for
          // a beat, so pin the lesson title exactly under the floating
          // bar until the page settles. A touch or wheel releases it.
          const settleStart = performance.now();
          const hold = () => {
            if (cancelled) return;
            const el = document.getElementById(`lesson-${id}`);
            if (el) {
              // Ease the leftover drift out, frame by frame, ending
              // with the title exactly under the floating bar.
              const drift = el.getBoundingClientRect().top - OFFSET;
              if (Math.abs(drift) > 0.5) {
                window.scrollBy({
                  top: Math.abs(drift) < 2 ? drift : drift * 0.2,
                  behavior: "instant" as ScrollBehavior,
                });
              }
            }
            if (performance.now() - settleStart < 2600) {
              requestAnimationFrame(hold);
            } else {
              window.removeEventListener("touchstart", cancel);
              window.removeEventListener("wheel", cancel);
            }
          };
          requestAnimationFrame(hold);
        }
      };
      requestAnimationFrame(step);
    }
    window.history.replaceState(null, "", `#lesson-${id}`);
  }, [lessons, trackId, reduceMotion]);

  // Mark the lesson currently on screen and remember where the learner
  // stopped. Nothing resizes or moves on scroll, so scrolling stays smooth.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      window.clearTimeout(saveTimerRef.current);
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
      window.clearTimeout(saveTimerRef.current);
    };
  }, [lessons, trackId]);

  // Lesson menu: close on Escape, and land scrolled to the current
  // lesson so it is visible the moment it opens. No body scroll lock:
  // toggling overflow on a 47-lesson page forces a full relayout and
  // was the real cost of opening the menu. The backdrop swallows
  // touch scrolling instead.
  const menuScrolledForRef = useRef(-1);
  useEffect(() => {
    if (!contentsOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setContentsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    if (menuScrolledForRef.current !== menuCurrentIndex) {
      menuScrolledForRef.current = menuCurrentIndex;
      menuListRef.current
        ?.querySelector<HTMLElement>("[data-menu-current='true']")
        ?.scrollIntoView({ block: "center", behavior: "instant" as ScrollBehavior });
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [contentsOpen, menuCurrentIndex]);

  const levelGroups: { level: TrackLesson["level"]; items: { lesson: TrackLesson; index: number }[] }[] = [];
  lessons.forEach((lesson, index) => {
    const last = levelGroups[levelGroups.length - 1];
    if (last && last.level === lesson.level) last.items.push({ lesson, index });
    else levelGroups.push({ level: lesson.level, items: [{ lesson, index }] });
  });

  const heroTitle = heroName ?? titleText ?? (titleKey ? t(titleKey) : "");
  const titleLabel = titleText ?? (titleKey ? t(titleKey) : heroTitle);

  return (
    <div className="container mx-auto max-w-4xl min-w-0 px-4 pb-24 pt-6 md:pt-10">
      {/* Hero: the name big, the real logo, what this course is. */}
      <header className="relative isolate mb-5 md:mb-8">
        {/* A soft wash of the track color behind the title, warm but
            quiet. Decorative only, clipped to the header's width. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 start-0 -z-10 h-56 w-72 max-w-full rounded-full opacity-25 blur-3xl dark:opacity-30"
          style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
        />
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
            className="glass-soft flex h-[84px] w-[84px] flex-none items-center justify-center rounded-full md:h-32 md:w-32"
            style={{ color, boxShadow: `0 18px 40px -18px ${color}, inset 0 1px 0 hsl(var(--foreground) / 0.08)` }}
            aria-hidden="true"
          >
            {logo ?? <Icon className="h-14 w-14 md:h-20 md:w-20" style={{ color }} />}
          </motion.div>
          <div className="min-w-0">
            <h1
              className="text-4xl font-extrabold leading-none md:text-6xl"
              dir={heroName ? "ltr" : undefined}
              style={heroName ? { textAlign: dir === "rtl" ? "right" : "left" } : undefined}
            >
              {heroTitle}
            </h1>
            <p className="mt-2 text-[15px] font-bold md:text-xl" style={{ color }}>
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
            {subtitleText ? loc(subtitleText) : subtitleKey ? t(subtitleKey) : null}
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
              <div className="h-2.5 overflow-hidden rounded-full bg-muted shadow-inner" role="progressbar" aria-valuenow={savedIndex + 1} aria-valuemin={1} aria-valuemax={lessons.length}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, color-mix(in srgb, ${color} 65%, white), ${color})`, boxShadow: `0 0 12px ${color}` }}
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
          onClick={() => setContentsOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={contentsOpen}
          data-testid="btn-all-lessons"
          className="glass-soft press flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 text-base font-bold hover:-translate-y-0.5"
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
          className="press flex min-h-14 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-base font-bold text-white shadow-lg hover:-translate-y-0.5 hover:brightness-110"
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

      <LessonsList
        lessons={lessons}
        color={color}
        titleLabel={titleLabel}
        lessonAction={lessonAction}
        idAlias={idAlias}
        jumpTo={jumpTo}
        reduceMotion={!!reduceMotion}
        nextIcon={NextIcon}
      />

      {extra}

      {/* Floating lessons button: fixed size, never resizes on scroll.
          It opens the lesson menu, marked where the learner is. */}
      <AnimatePresence>
        {inLessons && !contentsOpen && (
          <motion.button
            type="button"
            key="floating-lessons"
            data-testid="btn-floating-lessons"
            aria-label={t("allLessons")}
            aria-haspopup="dialog"
            onClick={() => setContentsOpen(true)}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
            whileTap={reduceMotion ? undefined : { scale: 0.96 }}
            style={{
              bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
              backgroundColor: `color-mix(in srgb, ${color} 78%, transparent)`,
              backdropFilter: "blur(14px) saturate(1.6)",
              WebkitBackdropFilter: "blur(14px) saturate(1.6)",
              border: "1px solid rgba(255,255,255,0.35)",
              boxShadow: `0 14px 32px -12px ${color}`,
            }}
            className="fixed end-4 z-40 flex min-h-10 items-center gap-1.5 rounded-full px-3 py-1.5 font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:end-6"
          >
            <ListOrdered className="h-[18px] w-[18px] flex-none" />
            <span className="whitespace-nowrap text-sm tabular-nums" dir="ltr">
              {currentIndex + 1}/{lessons.length}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lesson menu: an animated sheet over the page. Comfortable rows,
          smooth scrolling, the current lesson marked with a ring and a
          dot only, and a quick next-lesson button in the header. */}
      {(menuMounted || contentsOpen) && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-hidden={!contentsOpen}
            aria-label={t("allLessons")}
            data-testid="lesson-menu"
            style={{
              visibility: contentsOpen ? "visible" : "hidden",
              pointerEvents: contentsOpen ? "auto" : "none",
              transition: contentsOpen ? "none" : "visibility 0s linear 0.3s",
            }}
          >
            <button
              type="button"
              aria-label={t("closeLabel")}
              tabIndex={contentsOpen ? 0 : -1}
              onClick={() => setContentsOpen(false)}
              className="sheet-backdrop absolute inset-0 cursor-default touch-none overscroll-none bg-black/45"
              style={{ opacity: contentsOpen ? 1 : 0 }}
            />
            <div
              className={`glass sheet-panel relative flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl ${contentsOpen && !reduceMotion ? "sheet-open" : ""}`}
              style={{
                opacity: contentsOpen ? 1 : 0,
                transform: contentsOpen || reduceMotion ? "translateY(0) scale(1)" : "translateY(56px) scale(0.985)",
              }}
            >
              <div className="flex-none border-b border-border/60 px-4 pb-3 pt-3 sm:px-6">
                <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-muted-foreground/30 sm:hidden" aria-hidden="true" />
                <div className="flex items-center gap-3">
                  <h2 className="min-w-0 flex-1 text-lg font-extrabold">
                    {t("allLessons")}
                    <span className="ms-2 text-sm font-semibold text-muted-foreground">
                      {menuCurrentIndex + 1} {t("of")} {lessons.length}
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setContentsOpen(false)}
                    aria-label={t("closeLabel")}
                    data-testid="btn-close-lesson-menu"
                    className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-muted-foreground/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {menuNextLesson && (
                  <button
                    type="button"
                    onClick={() => jumpTo(menuNextLesson.id)}
                    data-testid="btn-menu-next-lesson"
                    className="mt-3 flex min-h-12 w-full items-center gap-2 rounded-2xl px-4 py-2.5 text-start font-bold text-white transition-all hover:brightness-110 active:scale-[0.99]"
                    style={{ backgroundColor: color, boxShadow: `0 10px 24px -12px ${color}` }}
                  >
                    <ArrowDown className="h-5 w-5 flex-none" />
                    <span className="flex-none text-sm">
                      {t("nextLesson")} · {menuCurrentIndex + 2}
                    </span>
                    <span dir="auto" className="min-w-0 flex-1 truncate text-sm font-semibold opacity-95">
                      <BiText text={loc(menuNextLesson.title)} />
                    </span>
                  </button>
                )}
              </div>
              <div
                ref={menuListRef}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth px-4 py-4 sm:px-6"
                style={{ paddingBottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
              >
                <div className="space-y-6">
                  {levelGroups.map((group) => (
                    <div key={group.level} className="menu-group">
                      <h3 className="mb-2 flex items-center gap-2 text-sm font-bold">
                        <Badge variant="outline" className={`text-xs ${LEVEL_COLORS[group.level]}`}>{t(LEVEL_LABELS[group.level])}</Badge>
                        <span className="font-semibold text-muted-foreground">{group.items.length} {t("levelSectionLessons")}</span>
                      </h3>
                      <ol className="grid gap-1 sm:grid-cols-2">
                        {group.items.map(({ lesson, index }) => {
                          const isCurrent = index === menuCurrentIndex;
                          const isDone = savedIndex > 0 && index < savedIndex && !isCurrent;
                          return (
                            <li key={lesson.id}>
                              <button
                                type="button"
                                onClick={() => jumpTo(lesson.id)}
                                data-testid={`contents-lesson-${index + 1}`}
                                data-menu-current={isCurrent ? "true" : undefined}
                                tabIndex={contentsOpen ? 0 : -1}
                                aria-current={isCurrent ? "true" : undefined}
                                style={{ animationDelay: `${Math.min(index, 14) * 22}ms` }}
                                className={`menu-row press flex min-h-12 w-full items-center gap-2.5 rounded-2xl px-3 py-2.5 text-start text-[15px] hover:bg-muted active:bg-muted ${
                                  isCurrent ? "bg-muted font-extrabold" : "font-medium"
                                }`}
                              >
                                <span
                                  className="flex h-7 w-7 flex-none items-center justify-center rounded-full text-xs font-bold text-white"
                                  style={{
                                    backgroundColor: isDone || isCurrent ? color : "hsl(var(--muted-foreground) / 0.45)",
                                    boxShadow: isCurrent ? `0 0 0 2px hsl(var(--card)), 0 0 0 4px ${color}` : undefined,
                                  }}
                                >
                                  {isDone ? <Check className="h-4 w-4" /> : index + 1}
                                </span>
                                <span dir="auto" className="min-w-0 flex-1"><BiText text={loc(lesson.title)} /></span>
                                {isCurrent && (
                                  <span
                                    aria-hidden="true"
                                    className="h-2.5 w-2.5 flex-none rounded-full motion-safe:animate-pulse"
                                    style={{ backgroundColor: color }}
                                  />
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
                          className="min-h-12 w-full rounded-2xl px-3 py-2.5 text-start text-[15px] font-semibold transition-colors hover:bg-muted"
                          data-testid={`toc-extra-${item.id}`}
                        >
                          <span dir="auto">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
      )}
    </div>
  );
}

/**
 * The same lesson sections, standalone, for reference material that
 * lives after a track's main lessons. Identical template, numbering
 * and next-lesson button; jumping stays inside this list.
 */
export function LessonSections({
  lessons,
  color,
  titleLabel,
  lessonAction,
  idAlias,
}: {
  lessons: TrackLesson[];
  color: string;
  titleLabel: string;
  lessonAction?: (lesson: TrackLesson, index: number) => ReactNode;
  idAlias?: (lesson: TrackLesson, index: number) => string | undefined;
}) {
  const { dir } = useI18n();
  const reduceMotion = useReducedMotion();
  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(`lesson-${id}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top, behavior: reduceMotion ? "instant" as ScrollBehavior : "smooth" });
    window.history.replaceState(null, "", `#lesson-${id}`);
  }, [reduceMotion]);
  return (
    <LessonsList
      lessons={lessons}
      color={color}
      titleLabel={titleLabel}
      lessonAction={lessonAction}
      idAlias={idAlias}
      jumpTo={jumpTo}
      reduceMotion={!!reduceMotion}
      nextIcon={dir === "rtl" ? ChevronLeft : ChevronRight}
    />
  );
}
