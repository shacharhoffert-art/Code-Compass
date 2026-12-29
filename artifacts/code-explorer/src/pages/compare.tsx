import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeftRight, Info, Plus, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { allLanguages, ALL_CATEGORIES, type Operation, langHref } from "@/data/all";
import { FavoriteButton } from "@/lib/favorites";
import { useI18n, type LocalizedText } from "@/lib/i18n";
import { Paragraphs } from "@/components/Paragraphs";
import { BiText } from "@/components/BiText";
import { operationsToLessons, operationTitle } from "@/data/language-lessons";
import { expandQuery, matchesQuery } from "@/lib/searchTerms";

// Programming languages only. HTML describes structure and CSS describes
// appearance; neither has functions or programs to compare fairly.
const COMPARE_LANG_IDS = ["python", "javascript", "java", "cpp", "c", "csharp"];
const compareLanguages = COMPARE_LANG_IDS
  .map((id) => allLanguages.find((l) => l.id === id))
  .filter((l): l is NonNullable<typeof l> => Boolean(l));

const STORAGE_KEY = "code-explorer-compare-choice";

interface Topic {
  id: string;
  category: string;
  name: string;
  description: LocalizedText;
  langs: Record<string, Operation>;
}

function loadChoice(): { langs: string[]; topicId: string | null } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { langs?: unknown; topicId?: unknown };
      const langs = Array.isArray(parsed.langs)
        ? parsed.langs.filter((id): id is string => typeof id === "string" && COMPARE_LANG_IDS.includes(id))
        : [];
      const unique = [...new Set(langs)].slice(0, 3);
      if (unique.length >= 2) {
        return { langs: unique, topicId: typeof parsed.topicId === "string" ? parsed.topicId : null };
      }
    }
  } catch {
    // storage unavailable, fall through to the default
  }
  return { langs: ["python", "java"], topicId: null };
}

export default function ComparePage() {
  const { t, loc, categoryName } = useI18n();
  const [initial] = useState(loadChoice);
  const [selectedLangs, setSelectedLangs] = useState<string[]>(initial.langs);
  const [topicId, setTopicId] = useState<string | null>(initial.topicId);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileTab, setMobileTab] = useState<string>(initial.langs[0]);

  useEffect(() => {
    document.title = "Compare | CodeBridge";
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ langs: selectedLangs, topicId }));
    } catch {
      // storage unavailable, choice still applies for this session
    }
    if (!selectedLangs.includes(mobileTab)) setMobileTab(selectedLangs[0]);
  }, [selectedLangs, topicId, mobileTab]);

  const topics = useMemo<Topic[]>(() => {
    const matrix: Record<string, Topic> = {};
    compareLanguages.forEach((lang) => {
      lang.operations.forEach((op) => {
        if (!matrix[op.id]) {
          matrix[op.id] = { id: op.id, category: op.category, name: op.name, description: op.description, langs: {} };
        }
        matrix[op.id].langs[lang.id] = op;
      });
    });
    return Object.values(matrix).sort((a, b) => {
      if (a.category !== b.category) return ALL_CATEGORIES.indexOf(a.category) - ALL_CATEGORIES.indexOf(b.category);
      return a.name.localeCompare(b.name);
    });
  }, []);

  const visibleTopics = useMemo(() => {
    const terms = expandQuery(searchQuery);
    if (terms.length === 0) return topics;
    return topics.filter((topic) => matchesQuery(`${topic.name} ${topic.description.en} ${topic.description.he} ${topic.category}`, terms));
  }, [topics, searchQuery]);

  const topic = topics.find((x) => x.id === topicId) ?? visibleTopics[0] ?? topics[0];

  const setLangAt = (slot: number, id: string) => {
    setSelectedLangs((prev) => {
      const next = [...prev];
      const existing = next.indexOf(id);
      if (existing >= 0 && existing !== slot) next[existing] = next[slot];
      next[slot] = id;
      return next;
    });
    setMobileTab(id);
  };

  const addThird = () => {
    const candidate = COMPARE_LANG_IDS.find((id) => !selectedLangs.includes(id));
    if (candidate) setSelectedLangs((prev) => [...prev, candidate]);
  };

  const topicsByCategory = useMemo(() => {
    const groups = new Map<string, Topic[]>();
    visibleTopics.forEach((x) => {
      const list = groups.get(x.category) ?? [];
      list.push(x);
      groups.set(x.category, list);
    });
    return [...groups.entries()];
  }, [visibleTopics]);

  if (!topic) return null;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 min-w-0">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t("compareTitle")}</h1>
        <p className="text-muted-foreground text-lg max-w-3xl">{t("compareSubtitle")}</p>
      </div>

      <section aria-label={t("comparePickLanguages")} className="mb-8 rounded-2xl border border-border/60 bg-card p-4 md:p-5">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">{t("comparePickLanguages")}</h2>
        <div className="flex flex-wrap items-end gap-3">
          {selectedLangs.map((langId, slot) => {
            const lang = compareLanguages.find((l) => l.id === langId);
            return (
              <div key={slot} className="flex items-end gap-2">
                <label className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: lang?.color }} />
                    {t("compareLanguageSlot")} {slot + 1}
                  </span>
                  <select
                    value={langId}
                    onChange={(e) => setLangAt(slot, e.target.value)}
                    data-testid={`select-compare-lang-${slot}`}
                    className="h-11 rounded-xl border border-border bg-background px-3 text-base font-semibold"
                    dir="ltr"
                  >
                    {compareLanguages.map((l) => (
                      <option key={l.id} value={l.id}>{l.name}</option>
                    ))}
                  </select>
                </label>
                {slot === 0 && selectedLangs.length >= 2 && (
                  <Button type="button" variant="outline" size="icon" className="h-11 w-11 shrink-0"
                    aria-label={t("compareSwap")} title={t("compareSwap")} data-testid="btn-compare-swap"
                    onClick={() => setSelectedLangs((prev) => [prev[1], prev[0], ...prev.slice(2)])}>
                    <ArrowLeftRight className="h-4 w-4" />
                  </Button>
                )}
                {slot === 2 && (
                  <Button type="button" variant="ghost" size="icon" className="h-11 w-11 shrink-0"
                    aria-label={t("compareRemoveThird")} title={t("compareRemoveThird")} data-testid="btn-compare-remove-third"
                    onClick={() => setSelectedLangs((prev) => prev.slice(0, 2))}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            );
          })}
          {selectedLangs.length < 3 && (
            <Button type="button" variant="outline" className="h-11 gap-1.5" onClick={addThird} data-testid="btn-compare-add-third">
              <Plus className="h-4 w-4" /> {t("compareAddThird")}
            </Button>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">{t("comparePickTopic")}</h2>
          <div className="relative mb-3">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="ps-10 h-11" placeholder={t("compareTopicSearch")} value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} data-testid="input-compare-search" />
          </div>
          <div className="max-h-[420px] overflow-y-auto rounded-2xl border border-border/60 bg-card p-2 lg:max-h-[70vh]" data-testid="compare-topic-list">
            {topicsByCategory.length === 0 ? (
              <p className="p-4 text-sm text-muted-foreground">{t("noOperations")}</p>
            ) : (
              topicsByCategory.map(([category, list]) => (
                <div key={category} className="mb-2">
                  <h3 className="px-2 pb-1 pt-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{categoryName(category)}</h3>
                  <ul className="space-y-0.5">
                    {list.map((x) => (
                      <li key={x.id}>
                        <button type="button" onClick={() => setTopicId(x.id)} data-testid={`btn-compare-topic-${x.id}`}
                          aria-current={topic.id === x.id ? "true" : undefined}
                          className={`w-full rounded-lg px-3 py-2 text-start text-sm transition-colors ${topic.id === x.id ? "bg-primary font-semibold text-primary-foreground" : "hover:bg-muted"}`}>
                          <span dir="auto"><BiText text={loc(operationTitle(x))} /></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        </aside>

        <section className="min-w-0" aria-label={loc(operationTitle(topic))}>
          {(() => {
            const topicIndex = topics.indexOf(topic);
            const firstLang = compareLanguages.find((l) => topic.langs[l.id]);
            const lesson = firstLang ? operationsToLessons(firstLang, [topic.langs[firstLang.id]])[0] : null;
            return (
              <>
                <div className="mb-2 flex items-center gap-3">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">{topicIndex + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-snug" dir="auto"><BiText text={loc(operationTitle(topic))} /></h2>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <Badge variant="outline" className="text-xs">{categoryName(topic.category)}</Badge>
                      {lesson && <Badge variant="outline" className="text-xs">{t(lesson.level === "beginner" ? "levelBeginner" : lesson.level === "intermediate" ? "levelIntermediate" : lesson.level === "advanced" ? "levelAdvanced" : "levelExpert")}</Badge>}
                    </div>
                  </div>
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("compareTitle")} · {t("lessonLabel")} {topicIndex + 1} {t("of")} {topics.length}
                </p>
                <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={topicIndex + 1} aria-valuemin={1} aria-valuemax={topics.length}>
                  <div className="h-full rounded-full bg-primary" style={{ width: `${((topicIndex + 1) / topics.length) * 100}%` }} />
                </div>
              </>
            );
          })()}
          <Paragraphs text={loc(topic.description)} className="mb-6 max-w-3xl text-base leading-8 text-muted-foreground" />

          <div className="mb-4 flex gap-1 overflow-x-auto border-b border-border lg:hidden" role="tablist" aria-label={t("comparePickLanguages")}>
            {selectedLangs.map((langId) => {
              const lang = compareLanguages.find((l) => l.id === langId);
              if (!lang) return null;
              return (
                <button key={langId} type="button" role="tab" aria-selected={mobileTab === langId}
                  onClick={() => setMobileTab(langId)} data-testid={`tab-compare-${langId}`}
                  className={`whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors ${mobileTab === langId ? "" : "border-transparent text-muted-foreground"}`}
                  style={mobileTab === langId ? { color: lang.color, borderColor: lang.color } : {}}>
                  <span dir="ltr">{lang.name}</span>
                </button>
              );
            })}
          </div>

          <motion.div key={`${topic.id}-${selectedLangs.join("-")}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }} className={`grid gap-5 ${selectedLangs.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {selectedLangs.map((langId) => {
              const lang = compareLanguages.find((l) => l.id === langId);
              if (!lang) return null;
              const opData = topic.langs[langId];
              return (
                <div key={langId} className={`min-w-0 ${mobileTab === langId ? "block" : "hidden"} lg:block`}>
                  <div className="mb-2 flex items-center gap-2" dir="ltr">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: lang.color }} />
                    <Link href={langHref(lang.id)} className="text-sm font-semibold hover:underline">{lang.name}</Link>
                    {opData && <span className="ms-auto"><FavoriteButton langId={lang.id} opId={opData.id} /></span>}
                  </div>
                  {opData ? (
                    <CodeWithOutput code={opData.code} language={lang.name} output={opData.output} steps={opData.steps?.map(loc)} title={loc(operationTitle(opData))} description={loc(opData.description)} />
                  ) : (
                    <div dir="auto" className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border/50 bg-muted/20 p-6 text-center">
                      <Info className="h-5 w-5 text-muted-foreground/60" />
                      <p className="text-sm font-semibold text-foreground/80">{t("notAvailableTitle")}</p>
                      <p className="text-xs leading-relaxed text-muted-foreground">{t("notAvailableGeneric")}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
          {(() => {
            const firstLang = compareLanguages.find((l) => topic.langs[l.id]);
            if (!firstLang) return null;
            const lesson = operationsToLessons(firstLang, [topic.langs[firstLang.id]])[0];
            return (
              <div className="mt-5 flex gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{topics.indexOf(topic) + 1}</span>
                <div className="min-w-0">
                  <p className="mb-1 text-sm font-semibold">{t("exerciseLabel")}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground" dir="auto"><BiText text={loc(lesson.exercise)} /></p>
                </div>
              </div>
            );
          })()}
        </section>
      </div>
    </div>
  );
}
