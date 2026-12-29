import { useEffect, useId, useMemo, useRef, useState } from "react";
import { BiText } from "./BiText";
import { Check, Copy, Terminal, Eye, ChevronDown, MessageSquareText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { HighlightedCode, copyText } from "./CodeBlock";
import { useI18n } from "@/lib/i18n";
import { LearningGuide } from "./LearningGuide";
import { LazyMount } from "./LazyMount";
import { toggleAnchored, useAccordionOpen } from "./Accordion";
import { buildLearningGuide, localizeCodeComments } from "@/lib/learningGuide";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface CodeWithOutputProps {
  code: string;
  language: string;
  output?: string;
  htmlPreview?: string;
  steps?: string[];
  /** Context for the learning layers under the code. */
  title?: string;
  description?: string;
  /** Set false where the guide would spoil the answer, e.g. the quiz. */
  guide?: boolean;
}

export function CodeWithOutput({ code, language, output, htmlPreview, steps, title, description, guide = true }: CodeWithOutputProps) {
  const [showOutput, setShowOutput] = useState(false);
  const [showComments, setShowComments] = useState(true);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const { t, lang } = useI18n();
  const reduceMotion = useReducedMotion();
  const instanceId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const stepsId = `steps-${instanceId}`;
  // Steps share the page accordion with the learning layers below:
  // opening one closes the other, in this box and every other box.
  const { open: showSteps, toggle: toggleSteps } = useAccordionOpen(`${instanceId}:steps`);
  const hasOutput = !!(output || htmlPreview);
  // Even with added comments off, existing comments follow the display language.
  const localizedCode = useMemo(
    () => localizeCodeComments(code, language, lang),
    [code, language, lang],
  );
  // Building the guide for every box on a long page up front is what
  // made scrolling stutter; build it when the box nears the screen.
  const rootRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = rootRef.current;
    if (!el || near) return;
    if (typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) { setNear(true); io.disconnect(); } },
      { rootMargin: "700px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);
  const annotatedCode = useMemo(
    () => (guide && near ? buildLearningGuide(code, language, lang, { title, description, steps }).annotatedCode : localizedCode),
    [guide, near, code, language, lang, title, description, steps, localizedCode],
  );
  const hasAnnotations = annotatedCode !== localizedCode;
  const displayCode = showComments && hasAnnotations ? annotatedCode : localizedCode;
  const view = showOutput && hasOutput ? (htmlPreview ? "preview" : "output") : "code";

  const handleCopy = async () => {
    if (await copyText(code)) {
      setIsCopied(true);
      toast({ title: t("copiedTitle"), description: t("copiedDesc") });
      setTimeout(() => setIsCopied(false), 2000);
    } else {
      toast({ title: t("copyFailedTitle"), description: t("copyFailedDesc"), variant: "destructive" });
    }
  };

  const tabClass = (active: boolean) =>
    `relative px-3 py-2 min-h-9 text-xs flex items-center gap-1 rounded-[5px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa] ${
      active ? "text-white" : "text-[#6c7086] hover:text-white"
    }`;

  const tabPill = (active: boolean) =>
    active ? (
      <motion.span
        layoutId={`code-tab-${instanceId}`}
        className="absolute inset-0 rounded-[5px] bg-[#313244]"
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
      />
    ) : null;

  return (
    <div ref={rootRef} className="rounded-xl overflow-hidden border border-border/50 bg-[#1e1e2e]">
      <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#181825] border-b border-[#313244] text-xs text-[#a6adc8]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono uppercase tracking-wider">{language}</span>
          {hasOutput && (
            <div
              role="tablist"
              aria-label={t("codeLabel")}
              className="flex rounded-md border border-[#313244] p-0.5"
            >
              <button
                role="tab"
                aria-selected={view === "code"}
                onClick={() => setShowOutput(false)}
                className={tabClass(view === "code")}
                data-testid="btn-show-code"
              >
                {tabPill(view === "code")}
                <span className="relative z-10">{t("codeLabel")}</span>
              </button>
              <button
                role="tab"
                aria-selected={view !== "code"}
                onClick={() => setShowOutput(true)}
                className={tabClass(view !== "code")}
                data-testid="btn-show-output"
              >
                {tabPill(view !== "code")}
                <span className="relative z-10 flex items-center gap-1">
                  {htmlPreview ? (
                    <>
                      <Eye className="h-3 w-3" /> {t("previewLabel")}
                    </>
                  ) : (
                    <>
                      <Terminal className="h-3 w-3" /> {t("outputLabel")}
                    </>
                  )}
                </span>
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
        {hasAnnotations && (
          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            aria-pressed={showComments}
            data-testid="btn-toggle-comments"
            className={`flex min-h-9 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#89b4fa] ${
              showComments ? "bg-[#313244] text-white" : "text-[#6c7086] hover:text-white"
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            {lang === "he" ? "הערות בקוד" : "Code comments"}
          </button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0 text-[#a6adc8] hover:text-[#cdd6f4] hover:bg-[#313244]"
          onClick={handleCopy}
          aria-label={t("copyCode")}
          title={t("copyCode")}
          data-testid="button-copy-code"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isCopied ? "copied" : "copy"}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
              className="flex"
            >
              {isCopied ? <Check className="h-3.5 w-3.5 text-[#a6e3a1]" /> : <Copy className="h-3.5 w-3.5" />}
            </motion.span>
          </AnimatePresence>
        </Button>
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
          >
            {view === "code" ? (
              <div dir="ltr" className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-left [unicode-bidi:isolate]">
                <HighlightedCode code={displayCode} language={language} />
              </div>
            ) : view === "preview" ? (
              <div className="w-full bg-white" style={{ minHeight: 160 }}>
                <iframe
                  srcDoc={htmlPreview}
                  title="HTML Preview"
                  className="w-full border-0"
                  style={{ minHeight: 160, height: "auto" }}
                  onLoad={(e) => {
                    const frame = e.currentTarget;
                    try {
                      const body = frame.contentDocument?.body;
                      if (body) {
                        frame.style.height = Math.max(body.scrollHeight + 16, 160) + "px";
                      }
                    } catch {}
                  }}
                  sandbox=""
                />
              </div>
            ) : (
              <div dir="ltr" className="p-4 font-mono text-sm leading-relaxed bg-[#181825] text-[#a6e3a1] text-left overflow-x-auto [unicode-bidi:isolate]">
                <div className="flex items-center gap-2 mb-2 text-[#6c7086] text-xs">
                  <Terminal className="h-3 w-3" />
                  <span>{t("outputLabel")}</span>
                </div>
                <pre className="whitespace-pre-wrap">{output}</pre>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {steps && steps.length > 0 && (
        <div className="border-t border-[#313244]">
          <button
            onClick={(event) => toggleAnchored(event.currentTarget, toggleSteps)}
            aria-expanded={showSteps}
            aria-controls={stepsId}
            className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-[#6c7086] hover:text-[#cdd6f4] hover:bg-[#313244]/30 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#89b4fa]"
            data-testid="btn-toggle-steps"
          >
            <span className={`font-semibold ${lang === "en" ? "tracking-wide uppercase" : ""}`}>
              {t("stepsLabel")}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 flex-none transition-transform duration-200 ${showSteps ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence initial={false}>
            {showSteps && (
              <motion.div
                id={stepsId}
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.32, 0.72, 0, 1] }}
                className="overflow-hidden"
              >
                <ol className="px-4 pb-4 pt-1 space-y-2.5">
                  {steps.map((step, i) => (
                    <motion.li
                      key={i}
                      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.2,
                        delay: reduceMotion ? 0 : Math.min(i, 8) * 0.04,
                        ease: "easeOut",
                      }}
                      className="flex gap-3 text-sm leading-relaxed text-[#cdd6f4]"
                    >
                      <span className="flex-none w-5 h-5 mt-0.5 rounded-full bg-[#313244] text-[#cba6f7] flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <span dir="auto" className="min-w-0 text-start">
                        {(() => {
                          const m = step.match(
                            /^((?:Line|Lines) [^:]{1,30}:|Before the code:|שור(?:ה|ות) [^:]{1,30}:|לפני הקוד:)\s*/,
                          );
                          if (!m) return <BiText text={step} />;
                          return (
                            <>
                              <strong className="font-semibold text-[#89b4fa]">{m[1]}</strong>{" "}
                              <BiText text={step.slice(m[0].length)} />
                            </>
                          );
                        })()}
                      </span>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      {guide && (
        <LazyMount>
          <LearningGuide code={code} language={language} title={title} description={description} steps={steps} />
        </LazyMount>
      )}
    </div>
  );
}
