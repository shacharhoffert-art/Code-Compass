import { memo, useId, useMemo, useState, type ReactNode } from "react";
import { BiText } from "./BiText";
import { Link } from "wouter";
import { BookOpen, ChevronDown, FlaskConical, HelpCircle, ListTree, Puzzle, Shapes, TriangleAlert, Waypoints } from "lucide-react";
import { buildLearningGuide } from "@/lib/learningGuide";
import { toggleAnchored, useAccordionSection } from "./Accordion";
import { useI18n } from "@/lib/i18n";

interface LearningGuideProps {
  code: string;
  language: string;
  title?: string;
  description?: string;
  steps?: string[];
}

/**
 * The teaching layers under every code box: name dictionary, why this
 * way, value trace, changed-value example, counter-example, glossary
 * with internal links, and a check-yourself question. Each layer is a
 * collapsible section with a finger-sized header so a phone screen is
 * never flooded; the learner opens only what they need.
 */
export const LearningGuide = memo(function LearningGuide({ code, language, title, description, steps }: LearningGuideProps) {
  const { lang } = useI18n();
  const guide = useMemo(
    () => buildLearningGuide(code, language, lang, { title, description, steps }),
    [code, language, lang, title, description, steps],
  );
  const he = lang === "he";
  // Page-wide accordion: opening a layer closes any other open layer,
  // in this code box or any other, so the page never grows endless.
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { open, toggle } = useAccordionSection(instanceId);

  const section = (id: string, icon: ReactNode, label: string, body: () => ReactNode) => (
    <div key={id} className="border-t border-[#313244]">
      <button
        type="button"
        onClick={(event) => toggleAnchored(event.currentTarget, () => toggle(id))}
        aria-expanded={open === id}
        data-testid={`btn-guide-${id}`}
        className="flex min-h-11 w-full items-center justify-between gap-2 px-4 py-2.5 text-start text-xs text-[#a6adc8] transition-colors hover:bg-[#313244]/30 hover:text-[#cdd6f4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#89b4fa]"
      >
        <span className="flex items-center gap-2 font-semibold">
          {icon}
          {label}
        </span>
        <ChevronDown className={`h-4 w-4 flex-none transition-transform duration-200 ${open === id ? "rotate-180" : ""}`} />
      </button>
      {open === id && (
        <div className="guide-panel px-4 pb-4 pt-1 text-sm leading-relaxed text-[#cdd6f4]">{body()}</div>
      )}
    </div>
  );

  const lineRef = (line: number) => (
    <span className="font-semibold text-[#89b4fa]">{he ? `שורה ${line}` : `Line ${line}`}</span>
  );

  return (
    <div data-testid="learning-guide">
      {guide.names.length > 0 &&
        section(
          "names",
          <Shapes className="h-4 w-4 text-[#cba6f7]" />,
          he ? "מילון שמות: מי זה מי בקוד" : "Name dictionary: who is who in this code",
          () => (
          <ul className="space-y-2.5">
            {guide.names.map((n) => (
              <li key={n.name} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <code dir="ltr" className="rounded bg-[#313244] px-1.5 py-0.5 font-mono text-[13px] text-[#f9e2af]">{n.name}</code>
                <span className="rounded-full border border-[#45475a] px-2 py-0.5 text-[11px] font-semibold text-[#89b4fa]">{n.kind}</span>
                <span className="rounded-full bg-[#313244]/70 px-2 py-0.5 text-[11px] text-[#a6adc8]">{n.origin}</span>
                {lineRef(n.line)}
                {n.alsoLines && n.alsoLines.length > 0 && (
                  <span className="text-xs text-[#6c7086]">
                    {he ? `וגם בשורות ${n.alsoLines.join(", ")}` : `also on lines ${n.alsoLines.join(", ")}`}
                  </span>
                )}
                <span dir="auto" className="min-w-0 basis-full text-[#a6adc8] sm:basis-auto sm:flex-1">
                  <BiText text={n.meaning} />
                </span>
              </li>
            ))}
          </ul>
          ),
        )}

      {guide.parts.length > 0 &&
        section(
          "parts",
          <Puzzle className="h-4 w-4 text-[#89dceb]" />,
          he ? "מה כל חלק: מפתח וערך, אינדקס וערך" : "What each part is: key and value, index and value",
          () => (
          <div className="space-y-4">
            {guide.parts.map((part, i) => (
              <div key={i}>
                <p className="font-semibold">
                  {lineRef(part.line)} · <span dir="auto"><BiText text={part.title} /></span>
                </p>
                <ul className="mt-1.5 space-y-1">
                  {part.rows.map(([label, value], j) => (
                    <li key={j} dir="auto" className="flex flex-wrap items-baseline gap-x-2">
                      <code dir="ltr" className="rounded bg-[#313244] px-1.5 py-0.5 font-mono text-[13px] text-[#f9e2af]">{label}</code>
                      <span aria-hidden="true" className="text-[#6c7086]">{he ? "←" : "→"}</span>
                      <span className="min-w-0 text-[#a6adc8]"><BiText text={value} /></span>
                    </li>
                  ))}
                </ul>
                <p dir="auto" className="mt-1.5 text-[#a6adc8]"><BiText text={part.note} /></p>
              </div>
            ))}
          </div>
          ),
        )}

      {guide.why.length > 0 &&
        section(
          "why",
          <Waypoints className="h-4 w-4 text-[#a6e3a1]" />,
          he ? "למה כתוב ככה, ומה החלופה" : "Why it is written this way, and the alternative",
          () => (
          <div className="space-y-4">
            {guide.why.map((w) => (
              <div key={w.title}>
                <p className="font-semibold">
                  {lineRef(w.line)} · <span dir="auto"><BiText text={w.title} /></span>
                </p>
                <p dir="auto" className="mt-1 text-[#a6adc8]"><BiText text={w.what} /></p>
                <p dir="auto" className="mt-1">
                  <strong className="text-[#a6e3a1]">{he ? "למה ככה: " : "Why this way: "}</strong>
                  <BiText text={w.why} />
                </p>
                <p dir="auto" className="mt-1">
                  <strong className="text-[#89b4fa]">{he ? "החלופה: " : "The alternative: "}</strong>
                  <BiText text={w.alternative} />
                </p>
                <p dir="auto" className="mt-1">
                  <strong className="text-[#f38ba8]">{he ? "טעות נפוצה: " : "Common mistake: "}</strong>
                  <BiText text={w.mistake} />
                </p>
              </div>
            ))}
          </div>
          ),
        )}

      {guide.trace.length > 0 &&
        section(
          "trace",
          <ListTree className="h-4 w-4 text-[#fab387]" />,
          he ? "מעקב ערכים: איך המשתנים משתנים" : "Value trace: how the variables change",
          () => (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[280px] text-sm">
              <thead>
                <tr className="text-start text-xs text-[#6c7086]">
                  <th className="py-1 pe-3 font-semibold">{he ? "שורה" : "Line"}</th>
                  <th className="py-1 pe-3 font-semibold">{he ? "משתנה" : "Variable"}</th>
                  <th className="py-1 font-semibold">{he ? "ערך אחרי השורה" : "Value after the line"}</th>
                </tr>
              </thead>
              <tbody>
                {guide.trace.map((row, i) => (
                  <tr key={i} className="border-t border-[#313244]/60">
                    <td className="py-1.5 pe-3 text-[#89b4fa]">{row.line}</td>
                    <td className="py-1.5 pe-3"><code dir="ltr" className="font-mono text-[13px] text-[#f9e2af]">{row.name}</code></td>
                    <td className="py-1.5"><code dir="ltr" className="break-all font-mono text-[13px] text-[#a6e3a1]">{row.value}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p dir="auto" className="mt-2 text-xs text-[#6c7086]">
              {he
                ? "המעקב מחושב מהקוד עצמו, רק מהשמות שאפשר לחשב בוודאות."
                : "The trace is computed from the code itself, only from assignments that can be evaluated with certainty."}
            </p>
          </div>
          ),
        )}

      {(guide.variant || guide.counter) &&
        section(
          "examples",
          <FlaskConical className="h-4 w-4 text-[#89dceb]" />,
          he ? "דוגמה נוספת ודוגמה נגדית" : "Another example and a counter-example",
          () => (
          <div className="space-y-4">
            {guide.variant && (
              <div>
                <p className="font-semibold" dir="auto"><BiText text={guide.variant.title} /></p>
                <pre dir="ltr" className="mt-1.5 overflow-x-auto rounded-md bg-[#181825] px-3 py-2 text-left font-mono text-[13px] text-[#cdd6f4]">{guide.variant.code}</pre>
                <p dir="auto" className="mt-1.5 text-[#a6adc8]"><BiText text={guide.variant.result} /></p>
              </div>
            )}
            {guide.counter && (
              <div>
                <p className="flex items-center gap-1.5 font-semibold" dir="auto">
                  <TriangleAlert className="h-4 w-4 shrink-0 text-[#f38ba8]" />
                  <BiText text={guide.counter.title} />
                </p>
                <pre dir="ltr" className="mt-1.5 overflow-x-auto rounded-md bg-[#181825] px-3 py-2 text-left font-mono text-[13px] text-[#f38ba8]">{guide.counter.code}</pre>
                <p dir="auto" className="mt-1.5 text-[#a6adc8]"><BiText text={guide.counter.result} /></p>
              </div>
            )}
          </div>
          ),
        )}

      {guide.terms.length > 0 &&
        section(
          "terms",
          <BookOpen className="h-4 w-4 text-[#f9e2af]" />,
          he ? "מונחים, מוסברים כאן" : "Terms, explained right here",
          () => (
          <ul className="space-y-2.5">
            {guide.terms.map((t) => (
              <li key={t.term} dir="auto">
                {lineRef(t.line)}{" "}
                <code dir="ltr" className="rounded bg-[#313244] px-1.5 py-0.5 font-mono text-[13px] text-[#f9e2af]">{t.term}</code>{" "}
                <span className="text-[#a6adc8]"><BiText text={t.definition} />. </span>
                <Link href={t.href} className="font-semibold text-[#89b4fa] hover:underline">
                  <BiText text={t.linkLabel} />
                </Link>
              </li>
            ))}
          </ul>
          ),
        )}

      {guide.check &&
        section(
          "check",
          <HelpCircle className="h-4 w-4 text-[#cba6f7]" />,
          he ? "בדיקת הבנה" : "Check your understanding",
          () => guide.check ? <CheckQuestion question={guide.check.question} answer={guide.check.answer} he={he} /> : null,
        )}
    </div>
  );
});

function CheckQuestion({ question, answer, he }: { question: string; answer: string; he: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <p dir="auto" className="font-medium"><BiText text={question} /></p>
      {shown ? (
        <p dir="auto" className="mt-2 rounded-lg border border-[#a6e3a1]/30 bg-[#a6e3a1]/10 px-3 py-2 text-[#cdd6f4]">
          <BiText text={answer} />
        </p>
      ) : (
        <button
          type="button"
          onClick={() => setShown(true)}
          data-testid="btn-guide-show-answer"
          className="mt-2.5 min-h-11 rounded-full bg-[#313244] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#45475a] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa]"
        >
          {he ? "חשבתי, להראות תשובה מוסברת" : "I thought about it, show the explained answer"}
        </button>
      )}
    </div>
  );
}
