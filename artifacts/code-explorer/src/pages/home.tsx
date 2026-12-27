import React, { useEffect } from "react";
import { BiText } from "@/components/BiText";
import { Link } from "wouter";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Code2,
  Search,
  LayoutGrid,
  Brain,
  Layers,
  GraduationCap,
  Terminal,
  Workflow,
  Sparkles,
  Network,
  Database,
  Globe,
  Hammer,
  Map,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allLanguages, langHref } from "@/data/all";
import { LanguageIcon } from "@/components/LanguageIcon";
import { useI18n } from "@/lib/i18n";

export default function Home() {
  const { t, dir, lang } = useI18n();
  const reduceMotion = useReducedMotion();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  // Letter-spacing tightens Latin display type but harms Hebrew.
  const displayTracking = lang === "en" ? "tracking-tight" : "";

  useEffect(() => {
    document.title = "Code Compass | Cross-Language Reference";
  }, []);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.07 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.4, ease: "easeOut" },
    },
  };

  const quickPaths = [
    {
      href: "/python-track",
      icon: GraduationCap,
      title: t("navPythonTrack"),
      desc: t("quickPythonDesc"),
      testId: "link-quick-python-track",
      iconClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
      hoverClass: "hover:border-sky-500/50",
    },
    {
      href: "/environments",
      icon: Terminal,
      title: t("navEnvironments"),
      desc: t("quickEnvironmentsDesc"),
      testId: "link-quick-environments",
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      hoverClass: "hover:border-emerald-500/50",
    },
    {
      href: "/automation",
      icon: Workflow,
      title: t("navAutomation"),
      desc: t("quickAutomationDesc"),
      testId: "link-quick-automation",
      iconClass: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
      hoverClass: "hover:border-violet-500/50",
    },
    {
      href: "/algorithms",
      icon: Network,
      title: t("navAlgorithms"),
      desc: t("quickAlgorithmsDesc"),
      testId: "link-quick-algorithms",
      iconClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
      hoverClass: "hover:border-sky-500/50",
    },
    {
      href: "/databases",
      icon: Database,
      title: t("navDatabases"),
      desc: t("quickDatabasesDesc"),
      testId: "link-quick-databases",
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      hoverClass: "hover:border-emerald-500/50",
    },
    {
      href: "/networks",
      icon: Globe,
      title: t("navNetworks"),
      desc: t("quickNetworksDesc"),
      testId: "link-quick-networks",
      iconClass: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      hoverClass: "hover:border-orange-500/50",
    },
    {
      href: "/craft",
      icon: Hammer,
      title: t("navCraft"),
      desc: t("quickCraftDesc"),
      testId: "link-quick-craft",
      iconClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      hoverClass: "hover:border-rose-500/50",
    },
    {
      href: "/learning-path",
      icon: Map,
      title: t("navLearningPath"),
      desc: t("quickLearningPathDesc"),
      testId: "link-quick-learning-path",
      iconClass: "bg-primary/10 text-primary",
      hoverClass: "hover:border-primary/50",
    },
    {
      href: "/compare",
      icon: LayoutGrid,
      title: t("navCompare"),
      desc: t("quickCompareDesc"),
      testId: "link-quick-compare",
      iconClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      hoverClass: "hover:border-amber-500/50",
    },
  ];

  const features = [
    { icon: LayoutGrid, title: t("featureCompareTitle"), desc: t("featureCompareDesc") },
    { icon: Code2, title: t("featureOutputTitle"), desc: t("featureOutputDesc") },
    { icon: Search, title: t("featureStepsTitle"), desc: t("featureStepsDesc") },
    { icon: Workflow, title: t("featureAutomationTitle"), desc: t("featureAutomationDesc") },
    { icon: Layers, title: t("featureProgramsTitle"), desc: t("featureProgramsDesc") },
    { icon: Brain, title: t("featureQuizTitle"), desc: t("featureQuizDesc") },
  ];

  return (
    <div className="flex flex-col w-full max-w-full overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 sm:py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" aria-hidden="true" />
        <div
          className="absolute -top-32 -start-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -end-32 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="container relative z-10 mx-auto flex flex-col items-center px-4 text-center md:px-6">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
            className="flex w-full flex-col items-center"
          >
            <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary sm:text-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {t("heroBadge")}
            </span>
            <h1
              className={`mb-5 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl ${displayTracking}`}
            >
              {t("heroTitleA")} <span className="text-primary">{t("heroTitleB")}</span>{" "}
              {t("heroTitleC")}
            </h1>
            <p className="mx-auto mb-9 max-w-[700px] text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {t("heroSubtitle")}
            </p>

            {/* Prominent search entry that leads to /search */}
            <Link
              href="/search"
              data-testid="link-hero-search"
              aria-label={t("heroSearch")}
              className="group flex w-full max-w-xl items-center gap-3 rounded-2xl border border-border bg-card/90 p-2 ps-4 text-start shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="h-5 w-5 flex-none text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="min-w-0 flex-1 truncate text-base text-muted-foreground">
                {t("searchHint")}
              </span>
              <span className="flex flex-none items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors group-hover:bg-primary/90">
                {t("navSearch")}
                <Arrow className="h-4 w-4" />
              </span>
            </Link>

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
              <Link href="/compare" data-testid="link-hero-compare">
                <Button size="lg" className="h-12 w-full px-7 text-base font-medium sm:w-auto">
                  {t("heroCompare")} <Arrow className="ms-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/quiz" data-testid="link-hero-quiz">
                <Button variant="outline" size="lg" className="h-12 w-full px-7 text-base font-medium sm:w-auto">
                  {t("takeQuiz")} <Brain className="ms-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick paths */}
      <section className="container mx-auto px-4 py-14 md:px-6 md:py-20">
        <div className="mb-9 text-center">
          <h2 className={`mb-3 text-3xl font-bold ${displayTracking}`}>{t("quickStartTitle")}</h2>
          <p className="mx-auto max-w-[600px] leading-relaxed text-muted-foreground">
            {t("quickStartSubtitle")}
          </p>
        </div>
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {quickPaths.map((path) => (
            <motion.div key={path.href} variants={item} className="min-w-0">
              <Link href={path.href} data-testid={path.testId} className="block h-full">
                <Card
                  className={`group h-full border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${path.hoverClass}`}
                >
                  <CardContent className="flex h-full flex-col p-5 text-start sm:p-6">
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${path.iconClass}`}
                    >
                      <path.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-1.5 flex items-center gap-2 text-lg font-bold">
                      {path.title}
                      <Arrow className="h-4 w-4 flex-none text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100" />
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{path.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Languages grid */}
      <section className="container mx-auto px-4 pb-16 md:px-6 md:pb-24">
        <div className="mb-10 text-center">
          <h2 className={`mb-3 text-3xl font-bold ${displayTracking}`}>{t("supportedLanguages")}</h2>
          <p className="mx-auto max-w-[600px] leading-relaxed text-muted-foreground">
            {t("supportedSubtitle")}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {allLanguages.map((language) => (
            <motion.div key={language.id} variants={item} className="min-w-0">
              <Link href={langHref(language.id)} data-testid={`link-lang-${language.id}`} className="block h-full">
                <Card
                  className="group h-full overflow-hidden border-border/50 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-[var(--hover-color)] hover:shadow-lg"
                  style={{ "--hover-color": language.color } as React.CSSProperties}
                >
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div
                      className="mb-4 rounded-full bg-background p-4 shadow-sm transition-transform duration-300 group-hover:scale-110"
                      style={{ color: language.color }}
                    >
                      <LanguageIcon langId={language.id} icon={language.icon} className="h-12 w-12" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold" dir="ltr">
                      {language.name}
                    </h3>
                    <p dir="auto" className="text-sm leading-relaxed text-muted-foreground">
                      <BiText text={language.description} />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="border-y border-border/50 bg-muted/50 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className={`mb-3 text-3xl font-bold ${displayTracking}`}>{t("featuresTitle")}</h2>
            <p className="mx-auto max-w-[600px] leading-relaxed text-muted-foreground">
              {t("featuresSubtitle")}
            </p>
          </div>
          <motion.div
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="group flex flex-col items-center text-center"
              >
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary transition-transform duration-300 group-hover:scale-110">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-base font-bold">{feature.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link href="/automation">
              <Button size="lg" className="h-12 w-full px-7 sm:w-auto" data-testid="link-hero-automation">
                {t("startAutomation")} <Workflow className="ms-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="h-12 w-full px-7 sm:w-auto" data-testid="link-hero-programs">
                {t("explorePrograms")} <Layers className="ms-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/python-track">
              <Button variant="outline" size="lg" className="h-12 w-full px-7 sm:w-auto" data-testid="link-hero-python-track">
                {t("startPythonTrack")} <GraduationCap className="ms-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/environments">
              <Button variant="outline" size="lg" className="h-12 w-full px-7 sm:w-auto" data-testid="link-hero-environments">
                {t("startEnvironments")} <Terminal className="ms-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
