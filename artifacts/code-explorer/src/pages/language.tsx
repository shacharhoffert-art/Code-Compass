import { useEffect, useMemo } from "react";
import { BiText } from "@/components/BiText";
import { useRoute } from "wouter";
import { GraduationCap, Rocket, Sparkles, Terminal } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { LanguageIcon } from "@/components/LanguageIcon";
import { LessonSections, TrackPage } from "@/components/TrackPage";
import { allLanguages, ALL_CATEGORIES, categoryAnchor } from "@/data/all";
import { gettingStarted, uniqueFeatures } from "@/data/learning";
import { advancedFeatures } from "@/data/advanced-languages";
import { operationsToLessons, uniqueFeatureToLesson } from "@/data/language-lessons";
import { FavoriteButton } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import NotFound from "@/pages/not-found";

/**
 * A language page is a lesson track like every other: the same
 * TrackPage template as Python and the topic tracks, with numbered
 * lessons, levels, progress, exercises and the all-lessons menu.
 * Getting-started and unique features follow as reference sections in
 * the same lesson template.
 */
export default function LanguagePage() {
  const [match, params] = useRoute("/languages/:lang");
  const { t, loc } = useI18n();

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
  const orderedOperations = categoryOrder.flatMap((cat) =>
    language.operations.filter((o) => o.category === cat),
  );
  const lessons = operationsToLessons(language, orderedOperations);
  // Legacy category anchors (#cat-...) land on the category's first lesson.
  const categoryFirstIndex = new Map<string, number>();
  orderedOperations.forEach((op, index) => {
    if (!categoryFirstIndex.has(op.category)) categoryFirstIndex.set(op.category, index);
  });
  const categoryAnchorAt = new Map<number, string>();
  categoryFirstIndex.forEach((index, cat) => categoryAnchorAt.set(index, categoryAnchor(cat)));

  const start = gettingStarted.find((g) => g.langId === language.id);
  const uniques = [...uniqueFeatures, ...advancedFeatures].filter((f) => f.langId === language.id);
  const uniqueLessons = uniques.map((f, i) => uniqueFeatureToLesson(f, language.name, i));

  const extra = (
    <div className="mt-20 space-y-16">
      {start && (
        <section id="getting-started" className="scroll-mt-28" data-testid="language-getting-started">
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
                    <li key={i} className="flex gap-3 text-base leading-8 text-muted-foreground">
                      <span
                        className="mt-1.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs font-bold text-white"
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
              <CodeBlock code={start.firstProgram} language={language.name} title={t("firstProgram")} description={loc(language.description)} />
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
              <div className="rounded-2xl border border-border/50 bg-muted/20 p-5">
                <h3 className="mb-3 text-base font-semibold">{t("notes")}</h3>
                <ul className="list-disc space-y-2 ps-5 text-base leading-8 text-muted-foreground">
                  {start.notes.map((note, i) => (
                    <li key={i} dir="auto"><BiText text={loc(note)} /></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {uniqueLessons.length > 0 && (
        <section id="unique-features" className="scroll-mt-28">
          <h2 className="mb-2 flex items-center gap-3 border-b border-border/40 pb-2 text-3xl font-bold">
            <Sparkles className="h-7 w-7 shrink-0" style={{ color: language.color }} />
            <span>
              {t("uniqueFeatures")} <span dir="ltr">{language.name}</span>
            </span>
          </h2>
          <p className="mb-8 text-base leading-8 text-muted-foreground">{t("uniqueFeaturesSubtitle")}</p>
          <LessonSections
            lessons={uniqueLessons}
            color={language.color}
            titleLabel={`${t("uniqueFeatures")} ${language.name}`}
          />
        </section>
      )}
    </div>
  );

  return (
    <TrackPage
      trackId={`/languages/${language.id}`}
      titleText={language.name}
      subtitleText={language.description}
      documentTitle={`${language.name} | CodeBridge`}
      icon={GraduationCap}
      color={language.color}
      heroName={language.name}
      logo={<LanguageIcon langId={language.id} icon={language.icon} className="h-16 w-16 md:h-24 md:w-24" />}
      lessons={lessons}
      lessonAction={(_lesson, index) => (
        <>
          {categoryAnchorAt.has(index) && (
            <span id={categoryAnchorAt.get(index)} className="scroll-mt-[112px]" aria-hidden="true" />
          )}
          <FavoriteButton langId={language.id} opId={orderedOperations[index].id} />
        </>
      )}
      idAlias={(lesson) => `op-${lesson.id}`}
      extra={extra}
      extraToc={[
        ...(start ? [{ id: "getting-started", label: t("gettingStarted") }] : []),
        ...(uniqueLessons.length > 0
          ? [{ id: "unique-features", label: `${t("uniqueFeatures")} ${language.name}` }]
          : []),
      ]}
    />
  );
}
