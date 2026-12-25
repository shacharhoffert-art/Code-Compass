import React, { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Code2, Search, LayoutGrid, Brain, Layers, GraduationCap, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { allLanguages } from "@/data/all";
import { LanguageIcon } from "@/components/LanguageIcon";
import { useI18n } from "@/lib/i18n";

export default function Home() {
  const { t, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.title = "Code Explorer | Cross-Language Reference";
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const features = [
    { icon: LayoutGrid, title: t("featureCompareTitle"), desc: t("featureCompareDesc") },
    { icon: Code2, title: t("featureOutputTitle"), desc: t("featureOutputDesc") },
    { icon: Search, title: t("featureStepsTitle"), desc: t("featureStepsDesc") },
    { icon: Brain, title: t("featureQuizTitle"), desc: t("featureQuizDesc") },
    { icon: Layers, title: t("featureProgramsTitle"), desc: t("featureProgramsDesc") },
    { icon: GraduationCap, title: t("featurePythonTitle"), desc: t("featurePythonDesc") },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]" />
        <div className="container px-4 md:px-6 relative z-10 mx-auto text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              {t("heroTitleA")} <span className="text-primary">{t("heroTitleB")}</span> {t("heroTitleC")}
            </h1>
            <p className="max-w-[700px] text-xl text-muted-foreground mb-8 mx-auto">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/compare" data-testid="link-hero-compare">
                <Button size="lg" className="h-12 px-8 text-base font-medium w-full sm:w-auto">
                  {t("heroCompare")} <Arrow className="ms-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/search" data-testid="link-hero-search">
                <Button variant="outline" size="lg" className="h-12 px-8 text-base font-medium w-full sm:w-auto">
                  {t("heroSearch")} <Search className="ms-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Languages Grid */}
      <section className="py-16 md:py-24 container px-4 md:px-6 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">{t("supportedLanguages")}</h2>
          <p className="text-muted-foreground max-w-[600px] mx-auto">
            {t("supportedSubtitle")}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {allLanguages.map((lang) => (
            <motion.div key={lang.id} variants={item}>
              <Link href={`/languages/${lang.id}`} data-testid={`link-lang-${lang.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden border-border/50 bg-card hover:border-[var(--hover-color)]" style={{ "--hover-color": lang.color } as React.CSSProperties}>
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div
                      className="p-4 rounded-full mb-4 bg-background shadow-sm"
                      style={{ color: lang.color }}
                    >
                      <LanguageIcon langId={lang.id} icon={lang.icon} className="w-12 h-12" />
                    </div>
                    <h3 className="text-xl font-bold mb-2" dir="ltr">{lang.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {lang.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-muted/50 border-y border-border/50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4 text-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
            <Link href="/quiz">
              <Button variant="outline" size="lg" className="h-12 px-8 w-full sm:w-auto" data-testid="link-hero-quiz">
                {t("takeQuiz")} <Brain className="ms-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="h-12 px-8 w-full sm:w-auto" data-testid="link-hero-programs">
                {t("explorePrograms")} <Layers className="ms-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/python-track">
              <Button variant="outline" size="lg" className="h-12 px-8 w-full sm:w-auto" data-testid="link-hero-python-track">
                {t("startPythonTrack")} <GraduationCap className="ms-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/environments">
              <Button variant="outline" size="lg" className="h-12 px-8 w-full sm:w-auto" data-testid="link-hero-environments">
                {t("startEnvironments")} <Terminal className="ms-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
