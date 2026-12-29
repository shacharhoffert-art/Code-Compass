import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Table2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CodeBlock, HighlightedCode } from "@/components/CodeBlock";
import { getLanguage, LANGUAGE_ORDER, langHref } from "@/data/all";
import { crossPrograms, syntaxDiffs, type CrossProgram } from "@/data/learning";
import { useI18n } from "@/lib/i18n";
import { Paragraphs } from "@/components/Paragraphs";
import { BiText } from "@/components/BiText";

function ProgramCard({ program, index, total }: { program: CrossProgram; index: number; total: number }) {
  const { t, loc } = useI18n();
  const implementations = [...program.implementations].sort(
    (a, b) => LANGUAGE_ORDER.indexOf(a.langId) - LANGUAGE_ORDER.indexOf(b.langId),
  );
  const [activeLang, setActiveLang] = useState<string>(implementations[0]?.langId ?? "");
  const active = implementations.find((impl) => impl.langId === activeLang) ?? implementations[0];
  const activeLanguage = active ? getLanguage(active.langId) : undefined;

  return (
    <motion.section
      id={`program-${program.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="border border-border/50 rounded-xl overflow-hidden bg-card/50 scroll-mt-24"
    >
      <div className="p-4 md:p-5 border-b border-border/50 bg-muted/10">
        <div className="mb-2 flex items-center gap-3">
          <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white">{index + 1}</span>
          <h2 className="min-w-0 flex-1 text-2xl font-bold leading-snug" dir="auto"><BiText text={loc(program.title)} /></h2>
        </div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {t("programsTitle")} · {t("lessonLabel")} {index + 1} {t("of")} {total}
        </p>
        <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={index + 1} aria-valuemin={1} aria-valuemax={total}>
          <div className="h-full rounded-full bg-primary" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <Paragraphs text={loc(program.description)} className="text-base leading-8 text-muted-foreground" />
      </div>

      <div className="flex gap-1 px-3 pt-3 overflow-x-auto compare-scroll">
        {implementations.map((impl) => {
          const lang = getLanguage(impl.langId);
          const isActive = impl.langId === active?.langId;
          return (
            <button
              key={impl.langId}
              onClick={() => setActiveLang(impl.langId)}
              className={`px-4 py-2 text-sm font-semibold whitespace-nowrap rounded-t-lg border-b-2 transition-colors ${
                isActive
                  ? "bg-muted/40"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
              style={
                isActive && lang
                  ? { color: lang.color, borderColor: lang.color }
                  : undefined
              }
              data-testid={`program-${program.id}-tab-${impl.langId}`}
            >
              <span dir="ltr">{lang?.name ?? impl.langId}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={active.langId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="p-4 md:p-5 pt-3 space-y-4"
          >
            <div className="flex gap-3 rounded-2xl border border-border/50 bg-muted/20 p-5">
              <Sparkles
                className="h-5 w-5 shrink-0 mt-0.5"
                style={{ color: activeLanguage?.color }}
              />
              <div className="min-w-0">
                <p className="text-sm font-semibold mb-1">
                  {t("uniquenessNote")}
                  {activeLanguage && (
                    <>
                      {" · "}
                      <Link href={langHref(activeLanguage.id)} className="hover:underline" dir="ltr">
                        {activeLanguage.name}
                      </Link>
                    </>
                  )}
                </p>
                <p className="text-base leading-8 text-muted-foreground" dir="auto"><BiText text={loc(active.note)} /></p>
              </div>
            </div>
            <CodeBlock code={active.code} language={activeLanguage?.name ?? active.langId} title={loc(program.title)} description={`${loc(program.description)} ${loc(active.note)}`} />
            <div className="flex gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5">
              <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary text-xs font-bold text-white">{index + 1}</span>
              <div className="min-w-0">
                <p className="mb-1 text-sm font-semibold">{t("exerciseLabel")}</p>
                <p className="text-sm leading-relaxed text-muted-foreground" dir="auto">
                  <BiText text={loc({
                    en: `Change one input value in the ${activeLanguage?.name ?? active.langId} version, predict the output before running, then switch to another language tab and find the exact line that does the same job there.`,
                    he: `שנה ערך קלט אחד בגרסת ${activeLanguage?.name ?? active.langId}, נחש את הפלט לפני ההרצה, ואז עבור ללשונית שפה אחרת ומצא את השורה המדויקת שעושה שם את אותה עבודה.`,
                  })} />
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default function ProgramsPage() {
  const { t, loc } = useI18n();

  useEffect(() => {
    document.title = "Programs | CodeBridge";
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash))?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 min-w-0">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 flex items-center gap-3">
          <Layers className="h-8 w-8 text-primary shrink-0" />
          {t("programsTitle")}
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl">{t("programsSubtitle")}</p>
      </div>

      <div className="space-y-10 mb-20">
        {crossPrograms.map((program, index) => (
          <ProgramCard key={program.id} program={program} index={index} total={crossPrograms.length} />
        ))}
      </div>

      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 flex items-center gap-3">
          <Table2 className="h-8 w-8 text-primary shrink-0" />
          {t("syntaxDiffsTitle")}
        </h2>
        <p className="text-muted-foreground text-lg max-w-3xl">{t("syntaxDiffsSubtitle")}</p>
      </div>

      <div className="space-y-10">
        {syntaxDiffs.map((diff, diffIndex) => (
          <motion.section
            key={diffIndex}
            id={`syntax-${diffIndex}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="border border-border/50 rounded-xl overflow-hidden bg-card/50 scroll-mt-24"
          >
            <div className="p-4 md:p-5 border-b border-border/50 bg-muted/10">
              <h3 className="text-lg md:text-xl font-bold" dir="auto">{loc(diff.topic)}</h3>
            </div>
            <div className="compare-scroll">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-border/50 text-start text-muted-foreground">
                    <th className="px-4 py-3 font-semibold text-start w-36">{t("languageColumn")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("syntaxColumn")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("noteColumn")}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...diff.rows]
                    .sort((a, b) => LANGUAGE_ORDER.indexOf(a.langId) - LANGUAGE_ORDER.indexOf(b.langId))
                    .map((row) => {
                      const lang = getLanguage(row.langId);
                      return (
                        <tr key={row.langId} className="border-b border-border/30 last:border-0 align-top">
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="inline-flex items-center gap-2 font-semibold">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: lang?.color }}
                              />
                              {lang ? (
                                <Link href={langHref(lang.id)} className="hover:underline" dir="ltr">
                                  {lang.name}
                                </Link>
                              ) : (
                                <span dir="ltr">{row.langId}</span>
                              )}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div
                              dir="ltr"
                              className="overflow-x-auto text-left font-mono text-[13px] leading-relaxed rounded-md bg-[#1e1e2e] text-[#cdd6f4] px-3 py-2"
                            >
                              <HighlightedCode code={row.syntax} language={lang?.name ?? row.langId} />
                            </div>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground" dir="auto">
                            {loc(row.note)}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-border/30">
              <Badge variant="outline" className="text-xs">
                {diff.rows.length} {t("navLanguages")}
              </Badge>
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
