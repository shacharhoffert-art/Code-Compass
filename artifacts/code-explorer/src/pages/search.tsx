import { useState, useEffect, useMemo } from "react";
import { BiText } from "@/components/BiText";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ChevronRight, ChevronLeft, Hash, Code2, Sparkles, Layers, GraduationCap, Terminal, Bot, Network } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { allLanguages, categoryAnchor, getLanguage, langHref } from "@/data/all";
import { operationTitle } from "@/data/language-lessons";
import { uniqueFeatures, crossPrograms, syntaxDiffs, pythonTrack } from "@/data/learning";
import { pythonAdvancedLessons } from "@/data/python-advanced";
import { pythonBasicsLessons } from "@/data/python-basics";
import { advancedFeatures } from "@/data/advanced-languages";
import { linuxTrack } from "@/data/environments";
import { automationTrack } from "@/data/automation";
import { algorithmsTrack } from "@/data/algorithms";
import { databasesTrack } from "@/data/databases";
import { networksTrack } from "@/data/networks";
import { craftTrack } from "@/data/craft";
import type { TrackLesson } from "@/data/track";
import { useI18n } from "@/lib/i18n";
import { expandQuery, matchesQuery } from "@/lib/searchTerms";
import { guideSearchText } from "@/lib/learningGuide";

interface OperationHit {
  langId: string;
  langName: string;
  langColor: string;
  opId: string;
  opName: string;
  opCategory: string;
  opDesc: string;
  matchType: "title" | "desc" | "code";
}

interface LearningHit {
  key: string;
  title: string;
  description: string;
  href: string;
  badge: string;
  color?: string;
}

export default function SearchPage() {
  const { t, loc, categoryName, dir } = useI18n();
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = "Search | CodeBridge";
  }, []);

  const { operationHits, uniqueHits, programHits, syntaxHits, pythonHits, envHits, automationHits, trackHits } = useMemo(() => {
    const terms = expandQuery(query);
    const empty = {
      operationHits: [] as OperationHit[],
      uniqueHits: [] as LearningHit[],
      programHits: [] as LearningHit[],
      syntaxHits: [] as LearningHit[],
      pythonHits: [] as LearningHit[],
      envHits: [] as LearningHit[],
      automationHits: [] as LearningHit[],
      trackHits: [] as LearningHit[],
    };
    if (terms.length === 0) return empty;

    const operationHits: OperationHit[] = [];
    allLanguages.forEach((lang) => {
      lang.operations.forEach((op) => {
        let matchType: OperationHit["matchType"] | null = null;
        if (matchesQuery(`${op.name} ${operationTitle(op).he} ${op.category}`, terms)) {
          matchType = "title";
        } else if (matchesQuery(`${op.description.en} ${op.description.he}`, terms)) {
          matchType = "desc";
        } else if (matchesQuery(`${op.code} ${guideSearchText(op.code, lang.name, { title: op.name, description: op.description.en })}`, terms)) {
          matchType = "code";
        }
        if (matchType) {
          operationHits.push({
            langId: lang.id,
            langName: lang.name,
            langColor: lang.color,
            opId: op.id,
            opName: loc(operationTitle(op)),
            opCategory: op.category,
            opDesc: loc(op.description),
            matchType,
          });
        }
      });
    });

    const uniqueHits: LearningHit[] = [...uniqueFeatures, ...advancedFeatures]
      .filter((f) =>
        matchesQuery(
          `${f.title.en} ${f.title.he} ${f.description.en} ${f.description.he} ${f.code} ${guideSearchText(f.code, getLanguage(f.langId)?.name ?? f.langId, { title: f.title.en, description: f.description.en })}`,
          terms,
        ),
      )
      .map((f, i) => {
        const lang = getLanguage(f.langId);
        return {
          key: `unique-${f.langId}-${i}`,
          title: loc(f.title),
          description: loc(f.description),
          href: langHref(f.langId, "unique-features"),
          badge: lang?.name ?? f.langId,
          color: lang?.color,
        };
      });

    const programHits: LearningHit[] = crossPrograms
      .filter((p) =>
        matchesQuery(
          `${p.title.en} ${p.title.he} ${p.description.en} ${p.description.he} ${p.implementations
            .map((impl) => `${impl.code} ${impl.note.en} ${impl.note.he} ${guideSearchText(impl.code, getLanguage(impl.langId)?.name ?? impl.langId, { title: p.title.en, description: p.description.en })}`)
            .join(" ")}`,
          terms,
        ),
      )
      .map((p) => ({
        key: `program-${p.id}`,
        title: loc(p.title),
        description: loc(p.description),
        href: `/programs#program-${p.id}`,
        badge: t("navPrograms"),
      }));

    const syntaxHits: LearningHit[] = syntaxDiffs
      .filter((s) =>
        matchesQuery(
          `${s.topic.en} ${s.topic.he} ${s.rows
            .map((row) => `${row.syntax} ${row.note.en} ${row.note.he}`)
            .join(" ")}`,
          terms,
        ),
      )
      .map((s, i) => ({
        key: `syntax-${i}`,
        title: loc(s.topic),
        description: s.rows.map((row) => getLanguage(row.langId)?.name ?? row.langId).join(" · "),
        href: `/programs#syntax-${i}`,
        badge: t("syntaxDiffsTitle"),
      }));

    const pythonHits: LearningHit[] = [...pythonBasicsLessons, ...pythonTrack, ...pythonAdvancedLessons]
      .filter((lesson) =>
        matchesQuery(
          `${lesson.title.en} ${lesson.title.he} ${lesson.description.en} ${lesson.description.he} ${lesson.code} ${lesson.exercise.en} ${lesson.exercise.he} ${(lesson.steps ?? []).map((step) => `${step.en} ${step.he}`).join(" ")} ${guideSearchText(lesson.code, "language" in lesson ? String((lesson as { language?: string }).language ?? "Python") : "Python", { title: lesson.title.en, description: lesson.description.en })}`,
          terms,
        ),
      )
      .map((lesson) => ({
        key: `python-${lesson.id}`,
        title: loc(lesson.title),
        description: loc(lesson.description),
        href: `/python-track#lesson-${lesson.id}`,
        badge: t("navPythonTrack"),
      }));

    const envHits: LearningHit[] = linuxTrack
      .filter((lesson) =>
        matchesQuery(
          `${lesson.title.en} ${lesson.title.he} ${lesson.description.en} ${lesson.description.he} ${lesson.code} ${lesson.exercise.en} ${lesson.exercise.he} ${(lesson.steps ?? []).map((step) => `${step.en} ${step.he}`).join(" ")} ${guideSearchText(lesson.code, "language" in lesson ? String((lesson as { language?: string }).language ?? "Python") : "Python", { title: lesson.title.en, description: lesson.description.en })}`,
          terms,
        ),
      )
      .map((lesson) => ({
        key: `env-${lesson.id}`,
        title: loc(lesson.title),
        description: loc(lesson.description),
        href: `/environments#lesson-${lesson.id}`,
        badge: t("navEnvironments"),
      }));

    const automationHits: LearningHit[] = automationTrack
      .filter((lesson) =>
        matchesQuery(
          `${lesson.title.en} ${lesson.title.he} ${lesson.description.en} ${lesson.description.he} ${lesson.code} ${lesson.exercise.en} ${lesson.exercise.he} ${(lesson.steps ?? []).map((step) => `${step.en} ${step.he}`).join(" ")} ${guideSearchText(lesson.code, "language" in lesson ? String((lesson as { language?: string }).language ?? "Python") : "Python", { title: lesson.title.en, description: lesson.description.en })}`,
          terms,
        ),
      )
      .map((lesson) => ({
        key: `automation-${lesson.id}`,
        title: loc(lesson.title),
        description: loc(lesson.description),
        href: `/automation#lesson-${lesson.id}`,
        badge: t("navAutomation"),
      }));

    const trackGroups: { lessons: TrackLesson[]; href: string; badge: string }[] = [
      { lessons: algorithmsTrack, href: "/algorithms", badge: t("navAlgorithms") },
      { lessons: databasesTrack, href: "/databases", badge: t("navDatabases") },
      { lessons: networksTrack, href: "/networks", badge: t("navNetworks") },
      { lessons: craftTrack, href: "/craft", badge: t("navCraft") },
    ];
    const trackHits: LearningHit[] = trackGroups.flatMap((group) =>
      group.lessons
        .filter((lesson) =>
          matchesQuery(
            `${lesson.title.en} ${lesson.title.he} ${lesson.description.en} ${lesson.description.he} ${lesson.code} ${lesson.exercise.en} ${lesson.exercise.he} ${(lesson.steps ?? []).map((step) => `${step.en} ${step.he}`).join(" ")} ${guideSearchText(lesson.code, "language" in lesson ? String((lesson as { language?: string }).language ?? "Python") : "Python", { title: lesson.title.en, description: lesson.description.en })}`,
            terms,
          ),
        )
        .map((lesson) => ({
          key: `track-${group.href}-${lesson.id}`,
          title: loc(lesson.title),
          description: loc(lesson.description),
          href: `${group.href}#lesson-${lesson.id}`,
          badge: group.badge,
        })),
    );

    return { operationHits, uniqueHits, programHits, syntaxHits, pythonHits, envHits, automationHits, trackHits };
  }, [query, loc, t]);

  const totalResults =
    operationHits.length + uniqueHits.length + programHits.length + syntaxHits.length + pythonHits.length + envHits.length + automationHits.length + trackHits.length;

  const groupedResults = operationHits.reduce((acc, curr) => {
    if (!acc[curr.langId]) {
      acc[curr.langId] = { name: curr.langName, color: curr.langColor, items: [] };
    }
    acc[curr.langId].items.push(curr);
    return acc;
  }, {} as Record<string, { name: string; color: string; items: OperationHit[] }>);

  const learningSections: { title: string; icon: typeof Sparkles; hits: LearningHit[] }[] = [
    { title: t("resultsUnique"), icon: Sparkles, hits: uniqueHits },
    { title: t("resultsPrograms"), icon: Layers, hits: programHits },
    { title: t("resultsSyntax"), icon: Hash, hits: syntaxHits },
    { title: t("resultsPython"), icon: GraduationCap, hits: pythonHits },
    { title: t("resultsEnvironments"), icon: Terminal, hits: envHits },
    { title: t("resultsAutomation"), icon: Bot, hits: automationHits },
    { title: t("resultsTracks"), icon: Network, hits: trackHits },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl min-h-[80vh]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">{t("searchTitle")}</h1>
        <div className="relative max-w-2xl mx-auto group">
          <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            className="ps-14 h-16 text-lg md:text-xl rounded-2xl shadow-sm border-2 focus-visible:border-primary"
            placeholder={t("searchPlaceholder")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            data-testid="input-global-search"
          />
        </div>
      </div>

      {query && totalResults === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 text-muted-foreground"
        >
          <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
          <p className="text-xl">{t("noResultsFor")} "{query}"</p>
          <p className="mt-2 text-sm">
            {t("tryDifferent")}{" "}
            <Link href="/compare" className="text-primary hover:underline">{t("compareTool")}</Link>.
          </p>
        </motion.div>
      )}

      {query && totalResults > 0 && (
        <div className="space-y-12">
          <p className="text-muted-foreground text-sm font-medium">
            {totalResults} {t("foundResults")}
          </p>

          {operationHits.length > 0 && (
            <div className="space-y-10">
              <h2 className="text-xl font-bold">{t("resultsOperations")}</h2>
              {Object.entries(groupedResults).map(([langId, data]) => (
                <motion.div
                  key={langId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3 border-b border-border/50 pb-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: data.color }} />
                    <h3 className="text-2xl font-bold" dir="ltr">{data.name}</h3>
                  </div>

                  <div className="grid gap-4">
                    {data.items.map((item) => (
                      <Link
                        key={`${item.langId}-${item.opId}`}
                        href={langHref(item.langId, `op-${item.opId}`)}
                      >
                        <Card className="hover:border-primary/50 hover:bg-muted/30 transition-all cursor-pointer border-border/50 shadow-sm">
                          <CardContent className="p-5 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-2">
                                <Badge variant="outline" className="text-xs text-muted-foreground border-border bg-background">
                                  {categoryName(item.opCategory)}
                                </Badge>
                                {item.matchType === "code" && (
                                  <Badge variant="secondary" className="text-[10px] uppercase">{t("matchedCode")}</Badge>
                                )}
                              </div>
                              <h4 className="text-lg font-semibold text-foreground mb-1">{item.opName}</h4>
                              <p className="text-sm text-muted-foreground">{item.opDesc}</p>
                            </div>
                            <Chevron className="w-5 h-5 text-muted-foreground opacity-50 shrink-0" />
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {learningSections
            .filter((section) => section.hits.length > 0)
            .map((section) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 border-b border-border/50 pb-2">
                  <section.icon className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-bold">{section.title}</h2>
                </div>
                <div className="grid gap-4">
                  {section.hits.map((hit) => (
                    <Link key={hit.key} href={hit.href}>
                      <Card className="hover:border-primary/50 hover:bg-muted/30 transition-all cursor-pointer border-border/50 shadow-sm">
                        <CardContent className="p-5 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge
                                variant="outline"
                                className="text-xs border-border bg-background"
                                style={hit.color ? { color: hit.color, borderColor: hit.color } : undefined}
                              >
                                <span dir="auto"><BiText text={hit.badge} /></span>
                              </Badge>
                            </div>
                            <h3 className="text-lg font-semibold text-foreground mb-1" dir="auto"><BiText text={hit.title} /></h3>
                            <p className="text-sm text-muted-foreground" dir="auto"><BiText text={hit.description} /></p>
                          </div>
                          <Chevron className="w-5 h-5 text-muted-foreground opacity-50 shrink-0" />
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))}
        </div>
      )}

      {!query && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16 opacity-60">
          <div className="p-6 border border-border/50 border-dashed rounded-xl text-center">
            <Hash className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-medium mb-1">{t("searchByConcept")}</h3>
            <p className="text-sm text-muted-foreground">{t("searchByConceptDesc")}</p>
          </div>
          <div className="p-6 border border-border/50 border-dashed rounded-xl text-center">
            <Code2 className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
            <h3 className="font-medium mb-1">{t("searchBySyntax")}</h3>
            <p className="text-sm text-muted-foreground">{t("searchBySyntaxDesc")}</p>
          </div>
        </div>
      )}
    </div>
  );
}
