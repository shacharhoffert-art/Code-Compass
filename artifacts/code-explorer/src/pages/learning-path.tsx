import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Map,
  GraduationCap,
  Terminal,
  Workflow,
  Network,
  Database,
  Globe,
  Hammer,
  LayoutGrid,
  Brain,
  Check,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n, type TranslationKey } from "@/lib/i18n";
import type { Localized } from "@/data/track";

const STORAGE_KEY = "code-explorer-learning-path-done";

interface Stage {
  id: string;
  href: string;
  icon: LucideIcon;
  color: string;
  titleKey: TranslationKey;
  why: Localized;
  prerequisite: Localized;
  meta?: Localized;
}

const STAGES: Stage[] = [
  {
    id: "python",
    href: "/python-track",
    icon: GraduationCap,
    color: "hsl(199, 89%, 48%)",
    titleKey: "navPythonTrack",
    why: {
      en: "Start here, from zero. Python is your home language: foundations first, then intermediate, advanced and expert, with no gaps.",
      he: "מתחילים כאן, מאפס. Python היא שפת הבית שלכם: קודם יסודות, אחר כך בינוני, מתקדם ומומחה, בלי חוסרים.",
    },
    prerequisite: {
      en: "Nothing. This stage starts from zero.",
      he: "כלום. השלב הזה מתחיל מאפס.",
    },
    meta: { en: "39 lessons", he: "39 שיעורים" },
  },
  {
    id: "linux",
    href: "/environments",
    icon: Terminal,
    color: "hsl(160, 84%, 39%)",
    titleKey: "navEnvironments",
    why: {
      en: "The terminal is where real work happens. Linux, permissions, processes, Git and SSH make every other skill faster.",
      he: "הטרמינל הוא המקום שבו העבודה האמיתית קורית. לינוקס, הרשאות, תהליכים, Git ו־SSH הופכים כל כישור אחר למהיר יותר.",
    },
    prerequisite: {
      en: "Python foundations: running a program, files and functions.",
      he: "יסודות Python: הרצת תוכנית, קבצים ופונקציות.",
    },
    meta: { en: "12 lessons", he: "12 שיעורים" },
  },
  {
    id: "algorithms",
    href: "/algorithms",
    icon: Network,
    color: "hsl(199, 89%, 48%)",
    titleKey: "algorithmsTitle",
    why: {
      en: "Data structures and Big O are the difference between code that works and code that scales. Also the heart of every interview.",
      he: "מבני נתונים ו־Big O הם ההבדל בין קוד שעובד לקוד שמחזיק מעמד. וגם הלב של כל ריאיון עבודה.",
    },
    prerequisite: {
      en: "Python lists, dicts, functions and loops.",
      he: "רשימות, מילונים, פונקציות ולולאות ב-Python.",
    },
    meta: { en: "12 lessons", he: "12 שיעורים" },
  },
  {
    id: "databases",
    href: "/databases",
    icon: Database,
    color: "hsl(160, 84%, 39%)",
    titleKey: "databasesTitle",
    why: {
      en: "Almost every real program stores data. SQL, JOINs, indexes and transactions are daily tools, not theory.",
      he: "כמעט כל תוכנית אמיתית שומרת נתונים. SQL, JOIN, אינדקסים וטרנזקציות הם כלים יומיומיים, לא תיאוריה.",
    },
    prerequisite: {
      en: "Python basics and how data is organized in lists and dicts.",
      he: "יסודות Python ואיך נתונים מאורגנים ברשימות ובמילונים.",
    },
    meta: { en: "10 lessons", he: "10 שיעורים" },
  },
  {
    id: "networks",
    href: "/networks",
    icon: Globe,
    color: "hsl(24, 95%, 53%)",
    titleKey: "networksTitle",
    why: {
      en: "Your code talks to the world over HTTP. Understand DNS, TCP, REST and HTTPS and APIs stop being magic.",
      he: "הקוד שלכם מדבר עם העולם דרך HTTP. מבינים DNS, TCP, REST ו־HTTPS, וממשקי API מפסיקים להיות קסם.",
    },
    prerequisite: {
      en: "Python functions, files and basic error handling.",
      he: "פונקציות, קבצים וטיפול בסיסי בחריגות ב-Python.",
    },
    meta: { en: "10 lessons", he: "10 שיעורים" },
  },
  {
    id: "automation",
    href: "/automation",
    icon: Workflow,
    color: "hsl(262, 83%, 58%)",
    titleKey: "navAutomation",
    why: {
      en: "Now combine Python, Linux and APIs into scripts that do repetitive work for you, safely and on schedule.",
      he: "עכשיו משלבים Python, לינוקס ו־API לסקריפטים שעושים את העבודה החוזרת בשבילכם, בבטחה ובתזמון.",
    },
    prerequisite: {
      en: "Python, Linux basics, and what an API is from the networks stage.",
      he: "Python, יסודות לינוקס, ומה זה API משלב הרשתות.",
    },
    meta: { en: "14 lessons", he: "14 שיעורים" },
  },
  {
    id: "craft",
    href: "/craft",
    icon: Hammer,
    color: "hsl(340, 82%, 52%)",
    titleKey: "craftTitle",
    why: {
      en: "Clean code, SOLID, patterns, Git in depth, security and debugging: the craft that turns a coder into a developer.",
      he: "קוד נקי, SOLID, תבניות, Git לעומק, אבטחה ודיבוג: האומנות שהופכת מקודד למפתח.",
    },
    prerequisite: {
      en: "Comfort writing Python or Java, and basic Git from the Linux stage.",
      he: "נוחות בכתיבת Python או Java, ו-Git בסיסי משלב הלינוקס.",
    },
    meta: { en: "12 lessons", he: "12 שיעורים" },
  },
  {
    id: "compare",
    href: "/compare",
    icon: LayoutGrid,
    color: "hsl(38, 92%, 50%)",
    titleKey: "navCompare",
    why: {
      en: "Broaden out: the same operation in Java, C++, C, C# and JavaScript, side by side with the Python you know.",
      he: "מרחיבים: אותה פעולה ב־Java, C++, C, C# ו־JavaScript, זה לצד זה עם ה־Python שאתם מכירים.",
    },
    prerequisite: {
      en: "One language well, ideally Python from stage 1.",
      he: "שפה אחת היטב, עדיף Python משלב 1.",
    },
    meta: { en: "6 languages side by side", he: "6 שפות זה לצד זה" },
  },
  {
    id: "quiz",
    href: "/quiz",
    icon: Brain,
    color: "hsl(262, 83%, 58%)",
    titleKey: "navQuiz",
    why: {
      en: "Test yourself regularly. Predicting output before running code is how understanding becomes instinct.",
      he: "בוחנים את עצמכם באופן קבוע. ניבוי הפלט לפני הרצת הקוד הוא הדרך שבה הבנה הופכת לאינסטינקט.",
    },
    prerequisite: {
      en: "Any stage you have finished. Best after each stage, not only at the end.",
      he: "כל שלב שסיימתם. הכי טוב אחרי כל שלב, לא רק בסוף.",
    },
    meta: { en: "Predict the output", he: "מנבאים את הפלט" },
  },
];

function loadDone(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export default function LearningPathPage() {
  const { t, loc } = useI18n();
  const [done, setDone] = useState<string[]>(loadDone);

  useEffect(() => {
    document.title = "Learning Path | Code Explorer";
  }, []);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable, progress still applies for this session
      }
      return next;
    });
  };

  const reset = () => {
    setDone([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const percent = Math.round((done.length / STAGES.length) * 100);
  const nextStage = STAGES.find((stage) => !done.includes(stage.id));

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl min-w-0">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 flex items-center gap-3">
          <Map className="h-9 w-9 shrink-0 text-primary" />
          {t("learningPathTitle")}
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl">{t("learningPathSubtitle")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <div className="h-3 flex-1 min-w-40 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="text-sm font-semibold">
            {done.length} / {STAGES.length} {t("learningPathDone")} ({percent}%)
          </span>
          {done.length > 0 && (
            <Button variant="ghost" size="sm" onClick={reset} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              {t("learningPathReset")}
            </Button>
          )}
        </div>
        {nextStage ? (
          <Link
            href={nextStage.href}
            data-testid="link-continue-learning"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/40 bg-primary/5 px-5 py-4 hover:border-primary transition-colors"
          >
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-primary">{t("nextStage")}</span>
              <span className="mt-1 block text-lg font-bold">{t(nextStage.titleKey)}</span>
            </span>
            <span className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t("continueLearning")}</span>
          </Link>
        ) : (
          <p className="mt-6 rounded-2xl border border-primary/40 bg-primary/5 px-5 py-4 font-semibold">{t("allStagesDone")}</p>
        )}
      </div>

      <div className="space-y-4">
        {STAGES.map((stage, index) => {
          const isDone = done.includes(stage.id);
          const isNext = nextStage?.id === stage.id;
          const Icon = stage.icon;
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              className={`flex gap-4 rounded-2xl border p-5 transition-colors ${
                isNext
                  ? "border-primary ring-2 ring-primary/30 bg-primary/5"
                  : isDone
                    ? "border-primary/40 bg-primary/5"
                    : "border-border/60 bg-card"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(stage.id)}
                aria-pressed={isDone}
                aria-label={t(stage.titleKey)}
                className={`flex-none w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                  isDone
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-muted-foreground/40 text-transparent hover:border-primary"
                }`}
              >
                <Check className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <span>{t("stageLabel")} {index + 1}{stage.meta ? ` · ${loc(stage.meta)}` : ""}</span>
                  {isNext && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground normal-case tracking-normal">{t("nextStage")}</span>}
                </p>
                <Link href={stage.href} className="group inline-flex items-center gap-2">
                  <Icon className="h-5 w-5 shrink-0" style={{ color: stage.color }} />
                  <span
                    className={`text-xl font-bold group-hover:text-primary transition-colors ${
                      isDone ? "line-through opacity-70" : ""
                    }`}
                  >
                    {t(stage.titleKey)}
                  </span>
                </Link>
                <p className="text-sm text-muted-foreground leading-relaxed mt-1" dir="auto">
                  {loc(stage.why)}
                </p>
                <p className="text-sm leading-relaxed mt-2" dir="auto">
                  <span className="font-semibold text-primary">{t("prerequisiteLabel")}: </span>
                  <span className="text-muted-foreground">{loc(stage.prerequisite)}</span>
                </p>
                <Link href={stage.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  {t("openStage")}: {t(stage.titleKey)}
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
