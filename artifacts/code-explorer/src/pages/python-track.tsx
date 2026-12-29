import { GraduationCap, Rocket, Sparkles, Terminal } from "lucide-react";
import { BiText } from "@/components/BiText";
import { LessonSections, TrackPage } from "@/components/TrackPage";
import { CodeBlock } from "@/components/CodeBlock";
import { LanguageIcon } from "@/components/LanguageIcon";
import { allLanguages, ALL_CATEGORIES } from "@/data/all";
import { pythonTrack as baseTrack, gettingStarted, uniqueFeatures } from "@/data/learning";
import { advancedFeatures } from "@/data/advanced-languages";
import { pythonBasicsLessons } from "@/data/python-basics";
import { pythonAdvancedLessons } from "@/data/python-advanced";
import { FavoriteButton } from "@/lib/favorites";
import { operationsToLessons, uniqueFeatureToLesson } from "@/data/language-lessons";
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
  const { t, loc } = useI18n();
  const language = allLanguages.find((l) => l.id === "python")!;
  const start = gettingStarted.find((g) => g.langId === "python");
  const uniques = [...uniqueFeatures, ...advancedFeatures].filter((f) => f.langId === "python");

  const extra = (
    <div className="mt-20 space-y-16">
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
              <CodeBlock code={start.firstProgram} language="Python" title={t("firstProgram")} description={loc(language.description)} />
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

      <div id="python-reference" className="scroll-mt-28">
        <h2 className="mb-2 text-3xl font-bold">{t("pythonReferenceTitle")}</h2>
        <p className="text-muted-foreground">{t("pythonReferenceSubtitle")}</p>
      </div>

      <LessonSections
        lessons={operationsToLessons(language, ALL_CATEGORIES.flatMap((cat) => language.operations.filter((o) => o.category === cat)))}
        color={language.color}
        titleLabel={t("pythonReferenceTitle")}
        lessonAction={(lesson) => <FavoriteButton langId="python" opId={lesson.id} />}
        idAlias={(lesson) => `op-${lesson.id}`}
      />

      {uniques.length > 0 && (
        <section id="unique-features" className="scroll-mt-28">
          <h3 className="mb-2 flex items-center gap-3 border-b border-border/40 pb-2 text-2xl font-bold">
            <Sparkles className="h-6 w-6 shrink-0" style={{ color: language.color }} />
            <span>
              {t("uniqueFeatures")} <span dir="ltr">Python</span>
            </span>
          </h3>
          <p className="mb-8 text-base leading-8 text-muted-foreground">{t("uniqueFeaturesSubtitle")}</p>
          <LessonSections
            lessons={uniques.map((f, i) => uniqueFeatureToLesson(f, "Python", i))}
            color={language.color}
            titleLabel={`${t("uniqueFeatures")} Python`}
          />
        </section>
      )}
    </div>
  );

  return (
    <TrackPage
      trackId="/python-track"
      titleKey="pythonTrackTitle"
      subtitleKey="pythonTrackSubtitle"
      documentTitle="Python | CodeBridge"
      icon={GraduationCap}
      color="hsl(207, 44%, 49%)"
      heroName="Python"
      logo={<LanguageIcon langId="python" icon={language.icon} className="h-16 w-16 md:h-24 md:w-24" />}
      lessons={lessons}
      extra={extra}
      extraToc={[
        ...(start ? [{ id: "getting-started", label: t("gettingStarted") }] : []),
        { id: "python-reference", label: t("pythonReferenceTitle") },
        ...(uniques.length > 0
          ? [{ id: "unique-features", label: `${t("uniqueFeatures")} Python` }]
          : []),
      ]}
    />
  );
}
