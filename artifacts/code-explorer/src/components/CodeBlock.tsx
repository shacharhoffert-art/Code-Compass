import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useI18n } from "@/lib/i18n";

interface CodeBlockProps {
  code: string;
  language: string;
  title?: string;
  description?: string;
  guide?: boolean;
}

/** Normalize display names and ids ("C++", "C#", "JavaScript") to a tokenizer key. */
export function normalizeLang(language: string): string {
  const key = language.trim().toLowerCase();
  const map: Record<string, string> = {
    "c++": "cpp",
    cpp: "cpp",
    "c#": "csharp",
    csharp: "csharp",
    "c sharp": "csharp",
    c: "c",
    js: "javascript",
    javascript: "javascript",
    ts: "javascript",
    typescript: "javascript",
    py: "python",
    python: "python",
    java: "java",
    html: "html",
    css: "css",
    bash: "shell",
    shell: "shell",
    sh: "shell",
    terminal: "shell",
  };
  return map[key] ?? key;
}

const KEYWORDS: Record<string, string[]> = {
  python: ["def", "class", "return", "if", "elif", "else", "for", "while", "import", "from", "as", "in", "not", "and", "or", "is", "lambda", "with", "try", "except", "finally", "raise", "pass", "break", "continue", "print", "range", "len", "True", "False", "None", "self", "super", "yield", "global", "nonlocal", "assert", "del", "async", "await", "match", "case"],
  javascript: ["let", "const", "var", "function", "return", "if", "else", "for", "while", "do", "class", "extends", "new", "import", "from", "export", "default", "this", "typeof", "instanceof", "null", "undefined", "true", "false", "async", "await", "try", "catch", "finally", "throw", "break", "continue", "switch", "case", "of", "in", "static", "get", "set", "delete", "void", "yield"],
  java: ["public", "private", "protected", "static", "void", "int", "double", "float", "long", "short", "byte", "char", "boolean", "String", "class", "enum", "record", "new", "return", "if", "else", "for", "while", "do", "import", "package", "extends", "implements", "interface", "null", "true", "false", "this", "super", "final", "abstract", "try", "catch", "finally", "throw", "throws", "var", "switch", "case", "break", "continue", "instanceof", "synchronized", "volatile", "transient"],
  cpp: ["int", "double", "float", "long", "short", "char", "bool", "string", "class", "struct", "enum", "union", "public", "private", "protected", "return", "if", "else", "for", "while", "do", "namespace", "using", "std", "cout", "cin", "cerr", "endl", "new", "delete", "nullptr", "NULL", "true", "false", "void", "const", "constexpr", "static", "virtual", "override", "final", "auto", "vector", "template", "typename", "try", "catch", "throw", "switch", "case", "break", "continue", "sizeof", "this", "friend", "inline", "unsigned", "signed", "typedef", "include"],
  c: ["int", "double", "float", "long", "short", "char", "void", "struct", "enum", "union", "typedef", "return", "if", "else", "for", "while", "do", "switch", "case", "default", "break", "continue", "sizeof", "static", "const", "volatile", "extern", "unsigned", "signed", "NULL", "include", "define", "printf", "scanf", "malloc", "calloc", "realloc", "free", "FILE", "size_t"],
  csharp: ["public", "private", "protected", "internal", "static", "void", "int", "double", "float", "long", "short", "byte", "char", "bool", "string", "var", "class", "struct", "enum", "interface", "record", "namespace", "using", "new", "return", "if", "else", "for", "foreach", "while", "do", "switch", "case", "break", "continue", "try", "catch", "finally", "throw", "null", "true", "false", "this", "base", "abstract", "virtual", "override", "sealed", "readonly", "const", "async", "await", "in", "out", "ref", "is", "as", "typeof", "nameof", "get", "set", "Console", "List", "Dictionary"],
  css: ["important", "inherit", "initial", "unset", "auto", "none", "block", "inline", "flex", "grid", "absolute", "relative", "fixed", "sticky", "static", "hidden", "visible", "center", "left", "right", "bold", "normal", "pointer", "solid", "dashed", "dotted", "transparent", "currentColor", "media", "keyframes", "root", "hover", "focus", "active", "first-child", "last-child", "nth-child", "before", "after"],
  html: [],
  shell: ["cd", "ls", "mkdir", "rm", "cp", "mv", "echo", "python", "python3", "node", "javac", "java", "gcc", "g++", "dotnet", "npm", "pip", "sudo", "apt", "brew", "choco", "winget"],
};

const CSS_PROPERTIES = new Set([
  "color", "background", "background-color", "background-image", "font-size", "font-family",
  "font-weight", "font-style", "line-height", "letter-spacing", "text-align", "text-decoration",
  "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
  "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
  "border", "border-radius", "border-color", "border-width", "border-style",
  "width", "height", "max-width", "min-width", "max-height", "min-height",
  "display", "position", "top", "right", "bottom", "left", "z-index",
  "flex", "flex-direction", "flex-wrap", "justify-content", "align-items", "align-content", "gap",
  "grid-template-columns", "grid-template-rows", "grid-column", "grid-row",
  "opacity", "overflow", "overflow-x", "overflow-y", "cursor", "transition", "transform",
  "animation", "box-shadow", "box-sizing", "object-fit", "list-style", "vertical-align",
  "white-space", "word-wrap", "content", "outline", "visibility", "float", "clear",
]);

type TokenType =
  | "keyword" | "string" | "number" | "comment" | "operator" | "bracket"
  | "tag" | "attribute" | "property" | "selector" | "preprocessor" | "function" | "type" | "default";

interface Token { text: string; type: TokenType }

function getTokenClass(type: TokenType): string {
  switch (type) {
    case "keyword": return "text-[#cba6f7]";
    case "string": return "text-[#a6e3a1]";
    case "number": return "text-[#fab387]";
    case "comment": return "text-[#6c7086] italic";
    case "operator": return "text-[#89dceb]";
    case "bracket": return "text-[#9399b2]";
    case "tag": return "text-[#f38ba8]";
    case "attribute": return "text-[#fab387]";
    case "property": return "text-[#89b4fa]";
    case "selector": return "text-[#f9e2af]";
    case "preprocessor": return "text-[#f38ba8]";
    case "function": return "text-[#89b4fa]";
    case "type": return "text-[#f9e2af]";
    default: return "text-[#cdd6f4]";
  }
}

interface ScanState { blockComment: boolean; htmlComment: boolean }

function tokenizeHtmlLine(line: string, state: ScanState): Token[] {
  const result: Token[] = [];
  let rest = line;
  while (rest.length > 0) {
    if (state.htmlComment) {
      const end = rest.indexOf("-->");
      if (end === -1) { result.push({ text: rest, type: "comment" }); break; }
      result.push({ text: rest.slice(0, end + 3), type: "comment" });
      rest = rest.slice(end + 3);
      state.htmlComment = false;
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = rest.match(/^<!--[\s\S]*?-->/))) {
      result.push({ text: m[0], type: "comment" });
    } else if (rest.startsWith("<!--")) {
      result.push({ text: rest, type: "comment" });
      state.htmlComment = true;
      break;
    } else if ((m = rest.match(/^<!DOCTYPE[^>]*>?/i))) {
      result.push({ text: m[0], type: "preprocessor" });
    } else if ((m = rest.match(/^<\/?[a-zA-Z][\w-]*/))) {
      result.push({ text: m[0], type: "tag" });
    } else if ((m = rest.match(/^\/?>/))) {
      result.push({ text: m[0], type: "tag" });
    } else if ((m = rest.match(/^"[^"]*"|^'[^']*'/))) {
      result.push({ text: m[0], type: "string" });
    } else if ((m = rest.match(/^[a-zA-Z-]+(?=\s*=)/))) {
      result.push({ text: m[0], type: "attribute" });
    } else if ((m = rest.match(/^\s+/))) {
      result.push({ text: m[0], type: "default" });
    } else if ((m = rest.match(/^[^<]+/))) {
      result.push({ text: m[0], type: "default" });
    } else {
      result.push({ text: rest[0], type: "default" });
      m = [rest[0]];
    }
    rest = rest.slice(m[0].length);
  }
  return result;
}

function tokenizeCssLine(line: string, state: ScanState): Token[] {
  const result: Token[] = [];
  let rest = line;
  const trimmed = line.trim();
  const isSelectorLine =
    !state.blockComment &&
    trimmed.length > 0 &&
    !trimmed.startsWith("@") &&
    (trimmed.endsWith("{") || trimmed.endsWith(",")) &&
    !CSS_PROPERTIES.has(trimmed.split(":")[0].trim());
  while (rest.length > 0) {
    if (state.blockComment) {
      const end = rest.indexOf("*/");
      if (end === -1) { result.push({ text: rest, type: "comment" }); break; }
      result.push({ text: rest.slice(0, end + 2), type: "comment" });
      rest = rest.slice(end + 2);
      state.blockComment = false;
      continue;
    }
    let m: RegExpMatchArray | null;
    if (rest.startsWith("/*")) {
      const end = rest.indexOf("*/", 2);
      if (end === -1) {
        result.push({ text: rest, type: "comment" });
        state.blockComment = true;
        break;
      }
      result.push({ text: rest.slice(0, end + 2), type: "comment" });
      rest = rest.slice(end + 2);
      continue;
    } else if ((m = rest.match(/^@[\w-]+/))) {
      result.push({ text: m[0], type: "keyword" });
    } else if ((m = rest.match(/^--[\w-]+/))) {
      result.push({ text: m[0], type: "property" });
    } else if ((m = rest.match(/^"[^"]*"|^'[^']*'/))) {
      result.push({ text: m[0], type: "string" });
    } else if ((m = rest.match(/^#[0-9a-fA-F]{3,8}\b/))) {
      result.push({ text: m[0], type: "number" });
    } else if ((m = rest.match(/^[.#][\w-]+/))) {
      result.push({ text: m[0], type: "selector" });
    } else if ((m = rest.match(/^::?[\w-]+(?:\([^)]*\))?/))) {
      result.push({ text: m[0], type: "keyword" });
    } else if ((m = rest.match(/^-?\d*\.?\d+(?:px|em|rem|%|vh|vw|vmin|vmax|s|ms|deg|fr|pt|cm|mm|in|ch|ex)?\b/))) {
      result.push({ text: m[0], type: "number" });
    } else if ((m = rest.match(/^[a-zA-Z-]+/))) {
      const word = m[0];
      if (CSS_PROPERTIES.has(word)) result.push({ text: word, type: "property" });
      else if (KEYWORDS.css.includes(word)) result.push({ text: word, type: "keyword" });
      else if (isSelectorLine) result.push({ text: word, type: "selector" });
      else if (/^\s*\(/.test(rest.slice(word.length))) result.push({ text: word, type: "function" });
      else result.push({ text: word, type: "default" });
    } else if ((m = rest.match(/^\s+/))) {
      result.push({ text: m[0], type: "default" });
    } else if ((m = rest.match(/^[{}();:,.]/))) {
      result.push({ text: m[0], type: "bracket" });
    } else {
      result.push({ text: rest[0], type: "operator" });
      m = [rest[0]];
    }
    rest = rest.slice(m[0].length);
  }
  return result;
}

function tokenizeCodeLine(line: string, lang: string, state: ScanState): Token[] {
  const keywords = KEYWORDS[lang] ?? KEYWORDS.javascript;
  const result: Token[] = [];
  let rest = line;

  if (!state.blockComment && (lang === "c" || lang === "cpp" || lang === "csharp") && /^\s*#/.test(line)) {
    const m = line.match(/^(\s*#\s*\w+)([\s\S]*)$/);
    if (m) {
      result.push({ text: m[1], type: "preprocessor" });
      rest = m[2];
    }
  }

  while (rest.length > 0) {
    if (state.blockComment) {
      const end = rest.indexOf("*/");
      if (end === -1) { result.push({ text: rest, type: "comment" }); break; }
      result.push({ text: rest.slice(0, end + 2), type: "comment" });
      rest = rest.slice(end + 2);
      state.blockComment = false;
      continue;
    }
    let m: RegExpMatchArray | null;
    if (lang !== "python" && rest.startsWith("/*")) {
      const end = rest.indexOf("*/", 2);
      if (end === -1) {
        result.push({ text: rest, type: "comment" });
        state.blockComment = true;
        break;
      }
      result.push({ text: rest.slice(0, end + 2), type: "comment" });
      rest = rest.slice(end + 2);
      continue;
    } else if (lang !== "python" && rest.startsWith("//")) {
      result.push({ text: rest, type: "comment" });
      break;
    } else if ((lang === "python" || lang === "shell") && rest.startsWith("#")) {
      result.push({ text: rest, type: "comment" });
      break;
    } else if ((m = rest.match(/^(?:[fFrRbBuU]{0,2})"(?:[^"\\]|\\.)*"|^(?:[fFrRbBuU]{0,2})'(?:[^'\\]|\\.)*'|^`(?:[^`\\]|\\.)*`/))) {
      result.push({ text: m[0], type: "string" });
    } else if ((m = rest.match(/^\b0[xX][0-9a-fA-F]+\b|^\b\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?[fFlLuU]*\b/))) {
      result.push({ text: m[0], type: "number" });
    } else if ((m = rest.match(/^[A-Za-z_$][\w$]*/))) {
      const word = m[0];
      if (keywords.includes(word)) result.push({ text: word, type: "keyword" });
      else if (/^\s*\(/.test(rest.slice(word.length))) result.push({ text: word, type: "function" });
      else if (/^[A-Z]/.test(word)) result.push({ text: word, type: "type" });
      else result.push({ text: word, type: "default" });
    } else if ((m = rest.match(/^\s+/))) {
      result.push({ text: m[0], type: "default" });
    } else if ((m = rest.match(/^[(){}[\];,.]/))) {
      result.push({ text: m[0], type: "bracket" });
    } else if ((m = rest.match(/^(?:===|!==|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|\*=|\/=|%=|=>|->|::|<<|>>|\*\*|\?\?|\?\.|[=+\-*/<>!&|^%~?:@])/))) {
      result.push({ text: m[0], type: "operator" });
    } else {
      result.push({ text: rest[0], type: "default" });
      m = [rest[0]];
    }
    rest = rest.slice(m[0].length);
  }
  return result;
}

function tokenize(code: string, lang: string): Token[][] {
  const state: ScanState = { blockComment: false, htmlComment: false };
  return code.split("\n").map((line) => {
    if (lang === "html") return tokenizeHtmlLine(line, state);
    if (lang === "css") return tokenizeCssLine(line, state);
    return tokenizeCodeLine(line, lang, state);
  });
}

/**
 * Syntax-highlighted code body, shared by CodeBlock and CodeWithOutput.
 * Always LTR, with small dimmed line numbers so the step-by-step
 * explanations below can point at exact lines. The numbers are
 * aria-hidden and not selectable, and copying uses the raw code string,
 * so they never leak into copied code.
 */
export function HighlightedCode({ code, language }: CodeBlockProps) {
  const lang = normalizeLang(language);
  const lines = tokenize(code, lang);
  const gutterWidth = `${String(lines.length).length}ch`;
  return (
    <pre dir="ltr" className="text-left w-max min-w-full">
      <code>
        {lines.map((tokens, i) => (
          <span key={i} className="flex min-h-[1.5em]">
            <span
              aria-hidden="true"
              data-line-number={i + 1}
              className="sticky left-0 z-10 shrink-0 select-none bg-[#1e1e2e] pr-2.5 mr-2.5 border-r border-[#313244] text-right text-[10px] leading-[2.275] text-[#585b70]"
              style={{ width: `calc(${gutterWidth} + 0.625rem)` }}
            >
              {i + 1}
            </span>
            <span className="whitespace-pre">
              {tokens.length === 0
                ? "\u00a0"
                : tokens.map((tok, j) => (
                    <span key={j} className={getTokenClass(tok.type)}>{tok.text}</span>
                  ))}
            </span>
          </span>
        ))}
      </code>
    </pre>
  );
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export function CodeBlock({ code, language, title, description, guide = true }: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();
  const { t, lang } = useI18n();
  // Comments follow the display language; copying still gives the raw code.
  const displayCode = localizeCodeComments(code, language, lang);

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
    <div dir="ltr" className="relative group rounded-lg overflow-hidden bg-[#1e1e2e] border border-[#313244] text-left">
      <div className="flex items-center justify-between px-4 py-2 bg-[#181825] border-b border-[#313244] text-xs text-[#a6adc8]">
        <span className="font-mono uppercase tracking-wider">{language}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-[#a6adc8] hover:text-[#cdd6f4] hover:bg-[#313244]"
          onClick={handleCopy}
          aria-label={t("copyCode")}
          title={t("copyCode")}
          data-testid="button-copy-code"
        >
          {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </Button>
      </div>
      <div className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
        <HighlightedCode code={displayCode} language={language} />
      </div>
      {guide && <GuideSlot code={code} language={language} title={title} description={description} />}
    </div>
  );
}

import { LearningGuide } from "./LearningGuide";
import { LazyMount } from "./LazyMount";
import { localizeCodeComments } from "@/lib/learningGuide";
function GuideSlot(props: { code: string; language: string; title?: string; description?: string }) {
  return (
    <LazyMount>
      <LearningGuide {...props} />
    </LazyMount>
  );
}
