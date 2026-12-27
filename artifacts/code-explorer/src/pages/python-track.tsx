import { GraduationCap, Rocket, Sparkles, Terminal } from "lucide-react";
import { BiText } from "@/components/BiText";
import { TrackPage } from "@/components/TrackPage";
import { CodeBlock } from "@/components/CodeBlock";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { LanguageIcon } from "@/components/LanguageIcon";
import { allLanguages, ALL_CATEGORIES, categoryAnchor } from "@/data/all";
import { pythonTrack as baseTrack, gettingStarted, uniqueFeatures } from "@/data/learning";
import { advancedFeatures } from "@/data/advanced-languages";
import { pythonBasicsLessons } from "@/data/python-basics";
import { pythonAdvancedLessons } from "@/data/python-advanced";
import { FavoriteButton } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import type { TrackLesson } from "@/data/track";

const LEVEL_ORDER: Record<TrackLesson["level"], number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
  expert: 3,
};

// Foundations first, then a smooth climb: beginner, intermediate, advanced, expert.
// The sort is stable, so lessons keep their authored order inside each level.
const lessons: TrackLesson[] = [...pythonBasicsLessons, ...baseTrack, ...pythonAdvancedLessons]
  .map((lesson) => ({ ...lesson, language: "Python" }))
  .sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

/**
 * The one Python home. The track lessons, the getting-started material, all
 * 27 operations from the old language page and the 9 unique-to-Python
 * features live here together, foundations first and reference after.
 * Old /languages/python links redirect here with their anchor intact.
 */
export default function PythonTrackPage() {
  const { t, loc, categoryName } = useI18n();
  const language = allLanguages.find((l) => l.id === "python")!;
  const start = gettingStarted.find((g) => g.langId === "python");
  const uniques = [...uniqueFeatures, ...advancedFeatures].filter((f) => f.langId === "python");
  const operationsByCategory = ALL_CATEGORIES.reduce((acc, cat) => {
    const ops = language.operations.filter((o) => o.category === cat);
    if (ops.length > 0) acc[cat] = ops;
    return acc;
  }, {} as Record<string, typeof language.operations>);

  const intro = (
    <div className="mb-8 md:mb-12 space-y-8 md:space-y-10">
      <div className="flex items-center gap-4 md:gap-5 rounded-2xl border border-border/60 bg-card p-4 md:p-5">
        <div
          className="shrink-0 rounded-2xl border border-border/50 bg-background/50 p-4 shadow-sm"
          style={{ color: language.color }}
        >
          <LanguageIcon langId={language.id} icon={language.icon} className="h-10 w-10 md:h-16 md:w-16" />
        </div>
        <div className="min-w-0">
          <p className="text-2xl font-extrabold tracking-tight" dir="ltr">
            Python
          </p>
          {language.tagline && (
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest" dir="ltr" style={{ color: language.color }}>
              {language.tagline}
            </p>
          )}
          <p className="mt-2 leading-relaxed text-muted-foreground line-clamp-2 md:line-clamp-none" dir="auto">
            {language.description}
          </p>
        </div>
      </div>

      {start && (
        <section id="getting-started" className="scroll-mt-28" data-testid="python-getting-started">
          <h2 className="mb-6 flex items-center gap-3 border-b border-border/40 pb-2 text-3xl font-bold">
            <Rocket className="h-7 w-7 shrink-0" style={{ color: language.color }} />
            {t("gettingStarted")}
          </h2>
          <div className="space-y-8">
            {start.install.length > 0 && (
              <div>
                <h3 className="mb-3 text-xl font-semibold">{t("installSteps")}</h3>
                <ol className="space-y-2.5">
                  {start.install.map((step, i) => (
                    <li key={i} className="flex gap-3 text-muted-foreground">
                      <span
                        className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white"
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
              <h3 className="mb-3 text-xl font-semibold">{t("firstProgram")}</h3>
              <CodeBlock code={start.firstProgram} language="Python" title={t("firstProgram")} description={language.description} />
            </div>
            {start.runCommand && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-xl font-semibold">
                  <Terminal className="h-5 w-5" /> {t("runIt")}
                </h3>
                <CodeBlock code={start.runCommand} language="shell" />
              </div>
            )}
            {start.notes.length > 0 && (
              <div className="rounded-xl border border-border/50 bg-muted/20 p-5">
                <h3 className="mb-3 text-base font-semibold">{t("notes")}</h3>
                <ul className="list-disc space-y-2 ps-5 text-sm text-muted-foreground">
                  {start.notes.map((note, i) => (
                    <li key={i} dir="auto"><BiText text={loc(note)} /></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );

  const extra = (
    <div className="mt-20 space-y-16">
      <div>
        <h2 className="mb-2 text-3xl font-bold">{t("pythonReferenceTitle")}</h2>
        <p className="text-muted-foreground">{t("pythonReferenceSubtitle")}</p>
      </div>

      {Object.entries(operationsByCategory).map(([category, operations]) => (
        <section key={category} id={categoryAnchor(category)} className="scroll-mt-28">
          <h3 className="mb-6 w-full border-b border-border/40 pb-2 text-2xl font-bold">
            {categoryName(category)}
          </h3>
          <div className="space-y-10">
            {operations.map((op) => (
              <div key={op.id} id={`op-${op.id}`} className="scroll-mt-28">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="mb-1 text-xl font-semibold">{op.name}</h4>
                    <p className="mb-4 text-sm text-muted-foreground" dir="auto"><BiText text={op.description} /></p>
                  </div>
                  <FavoriteButton langId="python" opId={op.id} />
                </div>
                <CodeWithOutput
                  code={op.code}
                  language="Python"
                  output={op.output}
                  htmlPreview={op.htmlPreview}
                  steps={op.steps}
                  title={op.name}
                  description={op.description}
                />
              </div>
            ))}
          </div>
        </section>
      ))}

      {uniques.length > 0 && (
        <section id="unique-features" className="scroll-mt-28">
          <h3 className="mb-2 flex items-center gap-3 border-b border-border/40 pb-2 text-2xl font-bold">
            <Sparkles className="h-6 w-6 shrink-0" style={{ color: language.color }} />
            <span>
              {t("uniqueFeatures")} <span dir="ltr">Python</span>
            </span>
          </h3>
          <p className="mb-8 text-muted-foreground">{t("uniqueFeaturesSubtitle")}</p>
          <div className="space-y-10">
            {uniques.map((feature, i) => (
              <div key={`python-unique-${i}`}>
                <h4 className="mb-1 text-xl font-semibold" dir="auto"><BiText text={loc(feature.title)} /></h4>
                <p className="mb-4 text-sm text-muted-foreground" dir="auto"><BiText text={loc(feature.description)} /></p>
                <CodeWithOutput
                  code={feature.code}
                  language="Python"
                  output={feature.output}
                  title={loc(feature.title)}
                  description={loc(feature.description)}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );

  return (
    <TrackPage
      titleKey="pythonTrackTitle"
      subtitleKey="pythonTrackSubtitle"
      documentTitle="Python | Code Compass"
      icon={GraduationCap}
      color="hsl(207, 44%, 49%)"
      lessons={lessons}
      intro={intro}
      extra={extra}
      extraToc={[
        ...(start ? [{ id: "getting-started", label: t("gettingStarted") }] : []),
        ...Object.keys(operationsByCategory).map((category) => ({
          id: categoryAnchor(category),
          label: `${t("pythonReferenceTitle")}: ${categoryName(category)}`,
        })),
        ...(uniques.length > 0
          ? [{ id: "unique-features", label: `${t("uniqueFeatures")} Python` }]
          : []),
      ]}
    />
  );
}
