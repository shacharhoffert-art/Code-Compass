import React, { useEffect } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Database,
  GitCompare,
  Globe,
  GraduationCap,
  Hammer,
  Map,
  Network,
  Play,
  Search,
  Terminal,
  Workflow,
} from "lucide-react";
import { allLanguages, langHref } from "@/data/all";
import { LanguageIcon } from "@/components/LanguageIcon";
import { useI18n } from "@/lib/i18n";
import { useLastPosition } from "@/lib/progress";

/** Short, honest one-liners per language, in both interface languages. */
const LANG_BLURB: Record<string, { he: string; en: string }> = {
  python: { he: "קריאה, גמישה וחזקה. הבחירה הראשונה לאוטומציות וללמידה.", en: "Readable, versatile and powerful. The first choice for automation and learning." },
  javascript: { he: "השפה של הדפדפן, וגם של השרת עם Node.", en: "The language of the browser, and of the server with Node." },
  java: { he: "מבנית וחזקה, רצה בכל מקום שיש JVM.", en: "Structured and strong, runs anywhere with a JVM." },
  cpp: { he: "מהירות ושליטה מלאה בזיכרון, למשחקים ולמערכות.", en: "Speed and full memory control, for games and systems." },
  c: { he: "היסוד של מערכות ההפעלה ושל רוב השפות האחרות.", en: "The foundation of operating systems and most other languages." },
  csharp: { he: "השפה של מיקרוסופט: אפליקציות, משחקים ושרתים.", en: "Microsoft's language: apps, games and servers." },
  html: { he: "השלד של כל עמוד ברשת: מבנה ותוכן.", en: "The skeleton of every web page: structure and content." },
  css: { he: "המראה של הרשת: פריסה, צבעים ואנימציות.", en: "The look of the web: layout, color and animation." },
};

/** Track names for the continue button, by route. */
const TRACK_NAMES: Record<string, { he: string; en: string }> = {
  "/python-track": { he: "Python", en: "Python" },
  "/environments": { he: "לינוקס וכלים", en: "Linux & Tools" },
  "/automation": { he: "אוטומציות", en: "Automation" },
  "/algorithms": { he: "אלגוריתמים", en: "Algorithms" },
  "/databases": { he: "מסדי נתונים ו־SQL", en: "Databases & SQL" },
  "/networks": { he: "רשתות", en: "Networks" },
  "/craft": { he: "אומנות התוכנה", en: "Software Craft" },
};

export default function Home() {
  const { t, dir, lang } = useI18n();
  const reduceMotion = useReducedMotion();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const last = useLastPosition();
  const lastTrack = last ? TRACK_NAMES[last.trackId] : undefined;

  useEffect(() => {
    document.title = "Code Compass | Cross-Language Reference";
  }, []);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.06 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.4, ease: "easeOut" } },
  };

  const mainButtons = [
    { href: "/learning-path", icon: Map, label: t("startLearning"), testId: "link-home-start", primary: true },
    { href: "/quiz", icon: Brain, label: t("quizButton"), testId: "link-home-quiz", primary: false },
    { href: "/compare", icon: GitCompare, label: t("compareButton"), testId: "link-home-compare", primary: false },
  ];

  const tracks = [
    { href: "/python-track", icon: GraduationCap, title: t("navPythonTrack"), desc: t("quickPythonDesc"), color: "hsl(207, 44%, 49%)", testId: "link-quick-python-track" },
    { href: "/environments", icon: Terminal, title: t("navEnvironments"), desc: t("quickEnvironmentsDesc"), color: "hsl(32, 95%, 44%)", testId: "link-quick-environments" },
    { href: "/automation", icon: Workflow, title: t("navAutomation"), desc: t("quickAutomationDesc"), color: "hsl(262, 83%, 58%)", testId: "link-quick-automation" },
    { href: "/algorithms", icon: Network, title: t("navAlgorithms"), desc: t("quickAlgorithmsDesc"), color: "hsl(199, 89%, 48%)", testId: "link-quick-algorithms" },
    { href: "/databases", icon: Database, title: t("navDatabases"), desc: t("quickDatabasesDesc"), color: "hsl(160, 84%, 39%)", testId: "link-quick-databases" },
    { href: "/networks", icon: Globe, title: t("navNetworks"), desc: t("quickNetworksDesc"), color: "hsl(24, 95%, 53%)", testId: "link-quick-networks" },
    { href: "/craft", icon: Hammer, title: t("navCraft"), desc: t("quickCraftDesc"), color: "hsl(340, 82%, 52%)", testId: "link-quick-craft" },
    { href: "/learning-path", icon: Map, title: t("navLearningPath"), desc: t("quickLearningPathDesc"), color: "hsl(221, 83%, 53%)", testId: "link-quick-learning-path" },
  ];

  return (
    <div className="flex w-full max-w-full flex-col overflow-x-clip">
      {/* Impressive top: big title, floating language logos, designed
          search, three equal buttons. The rest of the page is untouched. */}
      <section className="relative container mx-auto max-w-4xl px-4 pb-12 pt-12 md:pb-16 md:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.55, 0.8, 0.55] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 start-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl rtl:translate-x-1/2 md:h-80 md:w-80"
          />
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1.1, 1, 1.1], opacity: [0.4, 0.65, 0.4] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 -start-16 h-48 w-48 rounded-full bg-orange-400/10 blur-3xl md:h-64 md:w-64"
          />
          <motion.div
            animate={reduceMotion ? undefined : { scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute top-32 -end-16 h-48 w-48 rounded-full bg-sky-400/10 blur-3xl md:h-64 md:w-64"
          />
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={item} className="mb-7 flex items-end justify-center gap-3.5 md:mb-9 md:gap-6" aria-hidden="true">
            {allLanguages.map((language, index) => (
              <motion.span
                key={language.id}
                animate={reduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, index % 2 ? 3 : -3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.22 }}
                style={{ color: language.color }}
                className="flex-none"
              >
                <LanguageIcon langId={language.id} icon={language.icon} className="h-8 w-8 drop-shadow-sm md:h-12 md:w-12" />
              </motion.span>
            ))}
          </motion.div>

          <motion.h1 variants={item} className="max-w-3xl text-balance text-[2.55rem] font-black leading-[1.14] tracking-tight md:text-6xl md:leading-[1.1]">
            {t("homeTitle")}
          </motion.h1>
          <motion.div
            variants={item}
            aria-hidden="true"
            className="mt-5 h-1.5 w-28 rounded-full bg-gradient-to-l from-primary via-sky-500 to-orange-500 rtl:bg-gradient-to-r md:mt-6 md:w-36"
          />
          <motion.p variants={item} className="mt-4 max-w-xl text-balance text-base leading-relaxed text-muted-foreground md:mt-5 md:text-lg">
            {t("homeSubtitle")}
          </motion.p>

          <motion.div variants={item} className="mt-7 w-full max-w-lg md:mt-9">
            <Link
              href="/search"
              data-testid="link-hero-search"
              aria-label={t("heroSearch")}
              className="group flex min-h-14 items-center gap-3 rounded-full border border-border bg-card/90 px-5 py-3 text-start shadow-lg shadow-primary/5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="h-5 w-5 flex-none text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="min-w-0 flex-1 text-[15px] text-muted-foreground">{t("homeSearchHint")}</span>
              <span className="flex-none rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground">
                {t("navSearch")}
              </span>
            </Link>
          </motion.div>

          <motion.div variants={item} className="mt-5 grid w-full max-w-xl grid-cols-3 gap-2.5 md:mt-6 md:gap-3.5">
            {mainButtons.map((button) => (
              <Link
                key={button.href}
                href={button.href}
                data-testid={button.testId}
                className={`flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-3xl px-2 py-3.5 text-center text-sm font-extrabold transition-all duration-300 hover:-translate-y-1 active:translate-y-0 md:min-h-[4.5rem] md:flex-row md:gap-2.5 md:text-lg ${
                  button.primary
                    ? "bg-primary text-primary-foreground shadow-xl shadow-primary/30 hover:brightness-110"
                    : "border-2 border-border bg-card/90 text-foreground shadow-md shadow-black/[0.03] backdrop-blur hover:border-primary/60 hover:shadow-lg"
                }`}
              >
                <button.icon className="h-6 w-6 flex-none" />
                <span className="leading-tight">{button.label}</span>
              </Link>
            ))}
          </motion.div>

          {last && lastTrack && last.index > 0 && (
            <motion.div variants={item} className="mt-4 w-full max-w-xl">
              <Link
                href={`${last.trackId}#lesson-${last.lessonId}`}
                data-testid="link-home-continue"
                className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 border-primary/50 bg-primary/5 px-4 py-3 text-base font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary"
              >
                <Play className="h-5 w-5 flex-none" />
                {t("continueWhereLeft")}
                <span className="text-sm font-semibold opacity-80" dir="auto">
                  {lastTrack[lang]} · {t("lessonShort")} {last.index + 1}
                </span>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Recommended tracks: clean rows, one color each, no card wall. */}
      <section className="container mx-auto max-w-4xl px-4 pb-12 md:pb-16">
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
          className="mb-2 text-2xl font-extrabold md:text-3xl"
        >
          {t("recommendedTracks")}
        </motion.h2>
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-40px" }}>
          {tracks.map((track) => (
            <motion.div key={track.href} variants={item}>
              <Link
                href={track.href}
                data-testid={track.testId}
                className="group flex items-center gap-4 border-b border-border/60 py-4 transition-colors hover:bg-muted/40 md:py-5"
              >
                <span
                  className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${track.color.replace(")", " / 0.12)")}`, color: track.color }}
                >
                  <track.icon className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1 text-start">
                  <span className="block text-lg font-bold leading-snug">{track.title}</span>
                  <span className="block text-sm leading-relaxed text-muted-foreground">{track.desc}</span>
                </span>
                <Arrow className="h-5 w-5 flex-none text-muted-foreground transition-all duration-300 group-hover:-translate-x-0.5 group-hover:text-foreground rtl:group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Every language, real logo and its own color. */}
      <section className="container mx-auto max-w-4xl px-4 pb-16 md:pb-24">
        <motion.h2
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
          className="mb-6 text-2xl font-extrabold md:text-3xl"
        >
          {t("allLanguagesTitle")}
        </motion.h2>
        <motion.div
          className="grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
        >
          {allLanguages.map((language) => (
            <motion.div key={language.id} variants={item} className="min-w-0">
              <Link href={langHref(language.id)} data-testid={`link-lang-${language.id}`} className="group block text-start">
                <span
                  className="mb-3 flex h-16 w-16 items-center justify-center rounded-3xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                  style={{ backgroundColor: `${language.color.replace(")", " / 0.12)")}`, color: language.color }}
                >
                  <LanguageIcon langId={language.id} icon={language.icon} className="h-9 w-9" />
                </span>
                <span className="block text-xl font-extrabold" dir="ltr" style={{ textAlign: dir === "rtl" ? "right" : "left" }}>
                  {language.name}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {LANG_BLURB[language.id]?.[lang] ?? language.description}
                </span>
              </Link>
            </motion.div>
          ))}
        
        </motion.div>
      </section>
    </div>
  );
}
