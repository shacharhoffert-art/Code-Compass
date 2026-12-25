export interface LanguageMeta {
  id: string;
  name: string;
  color: string;
  icon: string;
}

/** Lightweight language metadata for the shell, so the full content
 *  data stays in lazy page chunks instead of the main bundle. */
export const LANGUAGE_META: LanguageMeta[] = [
  { id: "html", name: "HTML", color: "hsl(15, 80%, 52%)", icon: "SiHtml5" },
  { id: "python", name: "Python", color: "hsl(207, 44%, 49%)", icon: "SiPython" },
  { id: "javascript", name: "JavaScript", color: "hsl(54, 87%, 45%)", icon: "SiJavascript" },
  { id: "java", name: "Java", color: "hsl(23, 86%, 53%)", icon: "SiJava" },
  { id: "cpp", name: "C++", color: "hsl(215, 60%, 53%)", icon: "SiCplusplus" },
  { id: "c", name: "C", color: "hsl(220, 25%, 42%)", icon: "SiC" },
  { id: "csharp", name: "C#", color: "hsl(262, 55%, 48%)", icon: "SiSharp" },
  { id: "css", name: "CSS", color: "hsl(199, 85%, 40%)", icon: "SiCss3" },
];
