import { useEffect, useMemo, useState } from "react";
import { BiText } from "@/components/BiText";
import { useRoute, Link } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, ListOrdered, Play, Rocket, Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/CodeBlock";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { LanguageIcon } from "@/components/LanguageIcon";
import { allLanguages, ALL_CATEGORIES, categoryAnchor, langHref } from "@/data/all";
import { gettingStarted, uniqueFeatures } from "@/data/learning";
import { advancedFeatures } from "@/data/advanced-languages";
import { FavoriteButton } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import NotFound from "@/pages/not-found";

export default function LanguagePage() {
  const [match, params] = useRoute("/languages/:lang");
  const { t, loc, categoryName, dir } = useI18n();
  const BackArrow = dir === "rtl" ? ArrowRight : ArrowLeft;
  const reduceMotion = useReducedMotion();
  const [topicsOpen, setTopicsOpen] = useState(false);

  const language = useMemo(() => {
    if (!match || !params?.lang) return null;
    return allLanguages.find((l) => l.id === params.lang) ?? null;
  }, [match, params]);

  // Python lives in one unified home now; old links keep their anchor.
  useEffect(() => {
    if (params?.lang === "python") {
      window.location.replace(`${import.meta.env.BASE_URL.replace(/\/$/, "")}/python-track${window.location.hash}`);
    }
  }, [params]);

  useEffect(() => {
    if (language) {
      document.title = `${language.name} | Code Compass`;
    }
  }, [language]);

  // Honor #cat-... / #getting-started / #unique-features links from search
  // and favorites after the lazy page has rendered.
  useEffect(() => {
    if (!language) return;
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [language]);

  if (!match) return null;
  if (params?.lang === "python") return null;
  if (!language) return <NotFound />;

  // Programming languages follow the shared learning order. HTML and CSS
  // have their own real categories (document structure, forms, layout,
  // responsive design), shown in the order they are taught.
  const OWN_ORDER: Record<string, string[]> = {
    html: ["Document Structure", "Text & Headings", "Lists", "Links & Media", "Tables & Data", "Forms", "Form Validation", "Semantic Structure & Accessibility", "Styling Hooks", "Media & Files"],
    css: ["Selectors & Basics", "Layout: Flexbox & Grid", "Typography & Text", "Responsive Design", "Variables & Functions", "Interaction States", "Animation & Transitions"],
  };
  const categoryOrder = [
    ...(OWN_ORDER[language.id] ?? ALL_CATEGORIES),
    ...language.operations.map((o) => o.category),
  ].filter((cat, i, arr) => arr.indexOf(cat) === i);
  const operationsByCategory = categoryOrder.reduce((acc, cat) => {
    const ops = language.operations.filter((o) => o.category === cat);
    if (ops.length > 0) acc[cat] = ops;
    return acc;
  }, {} as Record<string, typeof language.operations>);

  const start = gettingStarted.find((g) => g.langId === language.id);
  const uniques = [...uniqueFeatures, ...advancedFeatures].filter((f) => f.langId === language.id);

  const tocItems: { id: string; label: string }[] = [
    ...(start ? [{ id: "getting-started", label: t("gettingStarted") }] : []),
    ...Object.keys(operationsByCategory).map((category) => ({
      id: categoryAnchor(category),
      label: categoryName(category),
    })),
    ...(uniques.length > 0
      ? [{ id: "unique-features", label: `${t("uniqueFeatures")} ${language.name}` }]
      : []),
  ];

  return (
    <div className="pb-20">
      <div className="container mx-auto max-w-4xl px-4 pt-4 md:pt-10">
        <Link href="/">
          <Button variant="ghost" className="mb-3 -ms-4 min-h-11 text-muted-foreground hover:text-foreground" data-testid="btn-back-home">
            <BackArrow className="me-2 h-4 w-4" /> {t("backHome")}
          </Button>
        </Link>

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
            style={{ color: language.color }}
            aria-hidden="true"
          >
            <LanguageIcon langId={language.id} icon={language.icon} className="h-16 w-16 md:h-24 md:w-24" />
          </motion.div>
          <div className="min-w-0">
            <h1
              className="text-4xl font-extrabold leading-none md:text-6xl"
              dir="ltr"
              style={{ textAlign: dir === "rtl" ? "right" : "left" }}
            >
              {language.name}
            </h1>
            <p className="mt-2 text-base font-bold md:text-xl" style={{ color: language.color }}>
              {t("courseFromZero")}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
        >
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {language.description}
          </p>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {t("coursePromise")}
          </p>
        </motion.div>

        {/* Exactly two buttons: all topics first, then let's start. */}
        <div className="mb-3 mt-5 grid grid-cols-2 gap-3 md:mb-4 md:max-w-xl">
          <button
            type="button"
            onClick={() => setTopicsOpen((open) => !open)}
            aria-expanded={topicsOpen}
            data-testid="btn-all-topics"
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border-2 px-3 py-3 text-base font-bold transition-all hover:-translate-y-0.5 active:translate-y-0"
            style={{ borderColor: language.color, color: language.color }}
          >
            <ListOrdered className="h-5 w-5 flex-none" />
            {t("allTopics")}
            <ChevronDown className={`h-4 w-4 flex-none transition-transform duration-300 ${topicsOpen ? "rotate-180" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => {
              const first = tocItems.find((item) => item.id !== "getting-started") ?? tocItems[0];
              if (first) document.getElementById(first.id)?.scrollIntoView({ behavior: "smooth" });
            }}
            data-testid="btn-lets-start"
            className="flex min-h-14 items-center justify-center gap-2 rounded-2xl px-3 py-3 text-base font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0"
            style={{ backgroundColor: language.color, boxShadow: `0 12px 28px -12px ${language.color}` }}
          >
            <Play className="h-5 w-5 flex-none" />
            {t("letsStart")}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {topicsOpen && (
            <motion.div
              key="topics"
              data-testid="language-topics"
              initial={reduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.32, 0.72, 0, 1] }}
              className="overflow-hidden"
            >
              <ol className="mb-5 grid gap-1 rounded-3xl border border-border/60 bg-card p-4 sm:grid-cols-2 md:p-6">
                {tocItems.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setTopicsOpen(false);
                        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                        window.history.replaceState(null, "", `#${item.id}`);
                      }}
                      data-testid={`topics-item-${item.id}`}
                      className="flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-sm transition-colors hover:bg-muted"
                    >
                      <span
                        className="flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: language.color }}
                      >
                        {index + 1}
                      </span>
                      <span dir="auto" className="min-w-0">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Topics first on mobile: every topic and moving between them is
          visible immediately on entry, no scrolling needed. */}
      <nav aria-label={t("contents")} data-testid="topic-strip" className="md:hidden border-b border-border/40">
        <div className="flex gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tocItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-testid={`topic-chip-${item.id}`}
              className={`flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-sm transition-colors ${
                index === 0
                  ? "border-primary bg-primary font-bold text-primary-foreground"
                  : "border-border/70 bg-card font-medium text-foreground/85"
              }`}
            >
              <span className="flex-none font-bold">{index + 1}</span>
              <span dir="auto" className="whitespace-nowrap">{item.label}</span>
            </a>
          ))}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6 md:py-12 flex flex-col md:flex-row gap-12">
        <aside className="hidden md:block w-56 shrink-0">
          <div className="sticky top-24 space-y-1">
            <h3 className="font-semibold text-xs tracking-wider uppercase text-muted-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> {t("contents")}
            </h3>
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                data-testid={`toc-link-${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </aside>

        <div className="flex-1 space-y-16 min-w-0">
          {Object.entries(operationsByCategory).map(([category, operations]) => (
            <motion.section
              key={category}
              id={categoryAnchor(category)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="scroll-mt-24"
            >
              <h2 className="text-3xl font-bold mb-6 pb-2 border-b border-border/40 inline-block w-full">
                {categoryName(category)}
              </h2>

              <div className="space-y-10">
                {operations.map((op) => (
                  <div key={op.id} id={`op-${op.id}`} className="scroll-mt-24">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold mb-1">{op.name}</h3>
                        <p className="text-muted-foreground mb-4 text-sm" dir="auto"><BiText text={op.description} /></p>
                      </div>
                      <FavoriteButton langId={language.id} opId={op.id} />
                    </div>
                    <CodeWithOutput
                      code={op.code}
                      language={language.name}
                      output={op.output}
                      htmlPreview={op.htmlPreview}
                      steps={op.steps}
                      title={op.name}
                      description={op.description}
                    />
                  </div>
                ))}
              </div>
            </motion.section>
          ))}

          {uniques.length > 0 && (
            <motion.section
              id="unique-features"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="scroll-mt-24"
            >
              <h2 className="text-3xl font-bold mb-2 pb-2 border-b border-border/40 flex items-center gap-3 w-full">
                <Sparkles className="w-7 h-7 shrink-0" style={{ color: language.color }} />
                <span>
                  {t("uniqueFeatures")} <span dir="ltr">{language.name}</span>
                </span>
              </h2>
              <p className="text-muted-foreground mb-8">{t("uniqueFeaturesSubtitle")}</p>

              <div className="space-y-10">
                {uniques.map((feature, i) => (
                  <div key={`${feature.langId}-${i}`}>
                    <h3 className="text-xl font-semibold mb-1" dir="auto"><BiText text={loc(feature.title)} /></h3>
                    <p className="text-muted-foreground mb-4 text-sm" dir="auto"><BiText text={loc(feature.description)} /></p>
                    <CodeWithOutput
                      code={feature.code}
                      language={language.name}
                      output={feature.output}
                      title={loc(feature.title)}
                      description={loc(feature.description)}
                    />
                  </div>
                ))}
              </div>
            </motion.section>
          )}
          {start && (
            <motion.section
              id="getting-started"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="scroll-mt-24"
            >
              <h2 className="text-3xl font-bold mb-6 pb-2 border-b border-border/40 flex items-center gap-3 w-full">
                <Rocket className="w-7 h-7 shrink-0" style={{ color: language.color }} />
                {t("gettingStarted")}
              </h2>

              <div className="space-y-8">
                {start.install.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{t("installSteps")}</h3>
                    <ol className="space-y-2.5">
                      {start.install.map((step, i) => (
                        <li key={i} className="flex gap-3 text-muted-foreground">
                          <span
                            className="flex-none w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
                            style={{ backgroundColor: language.color }}
                          >
                            {i + 1}
                          </span>
                          <span dir="auto" className="min-w-0"><BiText text={loc(step)} /></span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold mb-3">{t("firstProgram")}</h3>
                  <CodeBlock code={start.firstProgram} language={language.name} title={t("firstProgram")} description={language.description} />
                </div>

                {start.runCommand && (
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Terminal className="w-5 h-5" /> {t("runIt")}
                    </h3>
                    <CodeBlock code={start.runCommand} language="shell" />
                  </div>
                )}

                {start.notes.length > 0 && (
                  <div className="rounded-xl border border-border/50 bg-muted/20 p-5">
                    <h3 className="text-base font-semibold mb-3">{t("notes")}</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground list-disc ps-5">
                      {start.notes.map((note, i) => (
                        <li key={i} dir="auto"><BiText text={loc(note)} /></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.section>
          )}

        </div>
      </div>
    </div>
  );
}
