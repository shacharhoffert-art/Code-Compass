import { useEffect, useState, useMemo } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, LayoutGrid, Columns, Info, MoveHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { allLanguages, ALL_CATEGORIES, type Operation } from "@/data/all";
import { FavoriteButton } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import { expandQuery, matchesQuery } from "@/lib/searchTerms";

type ViewMode = "side-by-side" | "tabs";

function notAvailableText(langId: string, t: ReturnType<typeof useI18n>["t"]): string {
  if (langId === "html") return t("notAvailableHtml");
  if (langId === "css") return t("notAvailableCss");
  return t("notAvailableGeneric");
}

export default function ComparePage() {
  const { t, categoryName } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeLanguages, setActiveLanguages] = useState<string[]>(allLanguages.map((l) => l.id));
  const [viewMode, setViewMode] = useState<ViewMode>("side-by-side");
  const [activeTabLang, setActiveTabLang] = useState<string>(allLanguages[0].id);

  useEffect(() => {
    document.title = "Compare | Code Explorer";
  }, []);

  const toggleLanguage = (id: string) => {
    setActiveLanguages((prev) =>
      prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id],
    );
  };

  const filteredOperations = useMemo(() => {
    const matrix: Record<string, {
      category: string;
      name: string;
      description: string;
      langs: Record<string, Operation>;
    }> = {};

    allLanguages.forEach((lang) => {
      lang.operations.forEach((op) => {
        if (!matrix[op.id]) {
          matrix[op.id] = {
            category: op.category,
            name: op.name,
            description: op.description,
            langs: {},
          };
        }
        matrix[op.id].langs[lang.id] = op;
      });
    });

    const terms = expandQuery(searchQuery);
    return Object.entries(matrix)
      .map(([id, data]) => ({ id, ...data }))
      .filter((op) => {
        const matchesSearch =
          terms.length === 0 ||
          matchesQuery(`${op.name} ${op.description} ${op.category}`, terms);
        const matchesCategory = activeCategory === "All" || op.category === activeCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (a.category !== b.category) {
          return ALL_CATEGORIES.indexOf(a.category) - ALL_CATEGORIES.indexOf(b.category);
        }
        return a.name.localeCompare(b.name);
      });
  }, [searchQuery, activeCategory]);

  const visibleLangs = allLanguages.filter((l) => activeLanguages.includes(l.id));

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 min-w-0">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t("compareTitle")}</h1>
        <p className="text-muted-foreground text-lg mb-8 max-w-3xl">
          {t("compareSubtitle")}
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="w-full md:w-64 relative shrink-0">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="ps-10 h-10"
              placeholder={t("searchOperations")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-compare-search"
            />
          </div>

          <div className="flex items-center border border-border rounded-lg overflow-hidden self-start">
            <button
              onClick={() => setViewMode("side-by-side")}
              className={`px-3 py-2 text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                viewMode === "side-by-side"
                  ? "bg-muted text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="btn-view-side-by-side"
            >
              <Columns className="h-3.5 w-3.5" /> {t("sideBySide")}
            </button>
            <button
              onClick={() => setViewMode("tabs")}
              className={`px-3 py-2 text-xs flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                viewMode === "tabs"
                  ? "bg-muted text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="btn-view-tabs"
            >
              <LayoutGrid className="h-3.5 w-3.5" /> {t("tabView")}
            </button>
          </div>
        </div>

        <ScrollArea className="w-full whitespace-nowrap mb-4">
          <div className="flex gap-2 pb-2">
            <Button
              variant={activeCategory === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory("All")}
              className="rounded-full text-xs shrink-0"
            >
              {t("all")}
            </Button>
            {ALL_CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category)}
                className="rounded-full text-xs shrink-0"
              >
                {categoryName(category)}
              </Button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* Sticky language bar: stays under the header while scrolling operations */}
      <div className="sticky top-16 z-30 -mx-4 px-4 py-2.5 mb-8 bg-background/95 backdrop-blur border-y border-border/40">
        <div className="flex items-center gap-2 overflow-x-auto compare-scroll">
          <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> {t("languagesFilter")}
          </span>
          {allLanguages.map((lang) => (
            <Badge
              key={lang.id}
              variant={activeLanguages.includes(lang.id) ? "default" : "outline"}
              className={`cursor-pointer px-3 py-1 text-xs transition-colors shrink-0 ${
                activeLanguages.includes(lang.id) ? "" : "opacity-50"
              }`}
              style={activeLanguages.includes(lang.id) ? { backgroundColor: lang.color, color: "#fff" } : {}}
              onClick={() => toggleLanguage(lang.id)}
              data-testid={`badge-toggle-${lang.id}`}
            >
              <span dir="ltr">{lang.name}</span>
            </Badge>
          ))}
          {viewMode === "side-by-side" && visibleLangs.length > 2 && (
            <span className="ms-auto hidden md:flex items-center gap-1.5 text-xs text-muted-foreground shrink-0 ps-4">
              <MoveHorizontal className="h-3.5 w-3.5" /> {t("scrollHint")}
            </span>
          )}
        </div>
      </div>

      {filteredOperations.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-lg border border-border border-dashed">
          <p className="text-lg text-muted-foreground font-medium">{t("noOperations")}</p>
          <Button variant="link" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }} className="mt-2">
            {t("clearFilters")}
          </Button>
        </div>
      ) : viewMode === "side-by-side" ? (
        <div className="space-y-14">
          {filteredOperations.map((op) => (
            <motion.div
              key={op.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="border border-border/50 rounded-xl overflow-hidden bg-card/50"
            >
              <div className="p-4 md:p-5 border-b border-border/50 bg-muted/10">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <Badge variant="outline" className="bg-background text-xs">{categoryName(op.category)}</Badge>
                  <h2 className="text-lg md:text-xl font-bold">{op.name}</h2>
                </div>
                <p className="text-muted-foreground text-sm">{op.description}</p>
              </div>

              <div className="compare-scroll p-4 md:p-5" dir="ltr">
                <div className="flex gap-5 w-max">
                  {visibleLangs.map((lang) => {
                    const opData = op.langs[lang.id];
                    return (
                      <div key={lang.id} className="flex-none w-[300px] sm:w-[360px] lg:w-[400px]">
                        <div className="flex items-center gap-2 mb-2" dir="ltr">
                          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: lang.color }} />
                          <Link href={`/languages/${lang.id}`} className="font-semibold text-sm hover:underline">
                            {lang.name}
                          </Link>
                          {opData && (
                            <span className="ms-auto">
                              <FavoriteButton langId={lang.id} opId={opData.id} />
                            </span>
                          )}
                        </div>
                        {opData ? (
                          <CodeWithOutput
                            code={opData.code}
                            language={lang.name}
                            output={opData.output}
                            htmlPreview={opData.htmlPreview}
                            steps={opData.steps}
                          />
                        ) : (
                          <div
                            dir="auto"
                            className="flex flex-col items-center justify-center gap-2 p-6 bg-muted/20 rounded-xl border border-border/50 border-dashed text-center min-h-40"
                          >
                            <Info className="h-5 w-5 text-muted-foreground/60" />
                            <p className="text-sm font-semibold text-foreground/80">
                              {t("notAvailableTitle")}
                            </p>
                            <p className="text-xs leading-relaxed text-muted-foreground">
                              {notAvailableText(lang.id, t)}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        // Tab view
        <div>
          <div className="flex gap-1 mb-8 border-b border-border overflow-x-auto compare-scroll">
            {visibleLangs.map((lang) => (
              <button
                key={lang.id}
                onClick={() => setActiveTabLang(lang.id)}
                className={`px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  activeTabLang === lang.id
                    ? "border-current"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
                style={activeTabLang === lang.id ? { color: lang.color, borderColor: lang.color } : {}}
                data-testid={`tab-lang-${lang.id}`}
              >
                <span dir="ltr">{lang.name}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTabLang}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {(() => {
                const lang = allLanguages.find((l) => l.id === activeTabLang);
                if (!lang) return null;
                const tabOps = filteredOperations.filter((op) => op.langs[activeTabLang]);

                return (
                  <div className="space-y-10">
                    {tabOps.map((op) => {
                      const opData = op.langs[activeTabLang];
                      return (
                        <div key={op.id} className="border border-border/50 rounded-xl overflow-hidden bg-card/50">
                          <div className="p-4 border-b border-border/50 bg-muted/10 flex flex-wrap items-center gap-3">
                            <Badge variant="outline" className="text-xs">{categoryName(op.category)}</Badge>
                            <h2 className="font-bold">{op.name}</h2>
                            <span className="text-muted-foreground text-sm">{op.description}</span>
                            <span className="ms-auto">
                              <FavoriteButton langId={lang.id} opId={opData.id} />
                            </span>
                          </div>
                          <div className="p-4">
                            <div className="flex gap-4">
                              <div className="flex-1 min-w-0">
                                <CodeWithOutput
                                  code={opData.code}
                                  language={lang.name}
                                  output={opData.output}
                                  htmlPreview={opData.htmlPreview}
                                  steps={opData.steps}
                                />
                              </div>
                              {visibleLangs.length > 1 && (
                                <div className="hidden lg:flex flex-col gap-2 w-36 shrink-0">
                                  <p className="text-xs text-muted-foreground font-medium mb-1">{t("alsoIn")}</p>
                                  {visibleLangs
                                    .filter((l) => l.id !== activeTabLang && op.langs[l.id])
                                    .map((l) => (
                                      <button
                                        key={l.id}
                                        onClick={() => setActiveTabLang(l.id)}
                                        className="text-start text-xs px-2 py-1.5 rounded-md border border-border/50 hover:border-border transition-colors flex items-center gap-1.5"
                                      >
                                        <span className="w-2 h-2 rounded-full flex-none" style={{ backgroundColor: l.color }} />
                                        <span dir="ltr">{l.name}</span>
                                      </button>
                                    ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
