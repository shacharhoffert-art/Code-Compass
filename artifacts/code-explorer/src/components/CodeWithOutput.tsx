import { useState } from "react";
import { Check, Copy, Terminal, Eye, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { HighlightedCode, copyText } from "./CodeBlock";
import { useI18n } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";

interface CodeWithOutputProps {
  code: string;
  language: string;
  output?: string;
  htmlPreview?: string;
  steps?: string[];
}

export function CodeWithOutput({ code, language, output, htmlPreview, steps }: CodeWithOutputProps) {
  const [showOutput, setShowOutput] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const { t } = useI18n();
  const hasOutput = !!(output || htmlPreview);

  const handleCopy = async () => {
    if (await copyText(code)) {
      setIsCopied(true);
      toast({ title: t("copiedTitle"), description: t("copiedDesc") });
      setTimeout(() => setIsCopied(false), 2000);
    } else {
      toast({ title: t("copyFailedTitle"), description: t("copyFailedDesc"), variant: "destructive" });
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-border/50 bg-[#1e1e2e]">
      <div dir="ltr" className="flex items-center justify-between px-4 py-2 bg-[#181825] border-b border-[#313244] text-xs text-[#a6adc8]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono uppercase tracking-wider">{language}</span>
          {hasOutput && (
            <div className="flex rounded-md overflow-hidden border border-[#313244]">
              <button
                onClick={() => setShowOutput(false)}
                className={`px-2 py-0.5 text-xs flex items-center gap-1 transition-colors ${
                  !showOutput ? "bg-[#313244] text-white" : "text-[#6c7086] hover:text-white"
                }`}
                data-testid="btn-show-code"
              >
                {t("codeLabel")}
              </button>
              <button
                onClick={() => setShowOutput(true)}
                className={`px-2 py-0.5 text-xs flex items-center gap-1 transition-colors ${
                  showOutput ? "bg-[#313244] text-white" : "text-[#6c7086] hover:text-white"
                }`}
                data-testid="btn-show-output"
              >
                {htmlPreview ? <><Eye className="h-3 w-3" /> {t("previewLabel")}</> : <><Terminal className="h-3 w-3" /> {t("outputLabel")}</>}
              </button>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 shrink-0 text-[#a6adc8] hover:text-[#cdd6f4] hover:bg-[#313244]"
          onClick={handleCopy}
          aria-label={t("copyCode")}
          title={t("copyCode")}
          data-testid="button-copy-code"
        >
          {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>

      <div className="relative">
        {!showOutput || !hasOutput ? (
          <div dir="ltr" className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-left">
            <HighlightedCode code={code} language={language} />
          </div>
        ) : htmlPreview ? (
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
              sandbox="allow-same-origin"
            />
          </div>
        ) : output ? (
          <div dir="ltr" className="p-4 font-mono text-sm leading-relaxed bg-[#181825] text-[#a6e3a1] text-left overflow-x-auto">
            <div className="flex items-center gap-2 mb-2 text-[#6c7086] text-xs">
              <Terminal className="h-3 w-3" />
              <span>{t("outputLabel")}</span>
            </div>
            <pre className="whitespace-pre-wrap">{output}</pre>
          </div>
        ) : null}
      </div>

      {steps && steps.length > 0 && (
        <div className="border-t border-[#313244]">
          <button
            onClick={() => setShowSteps(s => !s)}
            className="w-full px-4 py-2 flex items-center justify-between text-xs text-[#6c7086] hover:text-[#cdd6f4] hover:bg-[#313244]/30 transition-colors"
            data-testid="btn-toggle-steps"
          >
            <span className="font-semibold tracking-wide uppercase">{t("stepsLabel")}</span>
            {showSteps ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
          <AnimatePresence>
            {showSteps && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <ol className="px-4 pb-4 space-y-2">
                  {steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm text-[#cdd6f4]">
                      <span className="flex-none w-5 h-5 rounded-full bg-[#313244] text-[#cba6f7] flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </span>
                      <span dir="auto" className="min-w-0">{step}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
