import { BiText } from "./BiText";

/**
 * Renders a long explanation as readable paragraphs instead of one giant
 * block. The text itself is untouched: sentences are only grouped, two or
 * three per paragraph, so no explanation is shortened or rewritten.
 */
export function splitParagraphs(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  // Explicit blank lines in the source always win.
  const blocks = trimmed.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const paragraphs: string[] = [];
  for (const block of blocks) {
    const sentences = block
      .split(/(?<=[.!?])\s+(?=[A-Z\u0590-\u05FF"“'(])/)
      .map((s) => s.trim())
      .filter(Boolean);
    let current = "";
    for (const sentence of sentences) {
      if (current && (current.length + sentence.length > 340 || current.split(/[.!?]\s/).length >= 3)) {
        paragraphs.push(current);
        current = sentence;
      } else {
        current = current ? `${current} ${sentence}` : sentence;
      }
    }
    if (current) paragraphs.push(current);
  }
  return paragraphs;
}

export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  const paragraphs = splitParagraphs(text);
  if (paragraphs.length <= 1) {
    return (
      <p className={className} dir="auto">
        <BiText text={text} />
      </p>
    );
  }
  return (
    <div className={`space-y-3 ${className}`} dir="auto">
      {paragraphs.map((paragraph, i) => (
        <p key={i}>
          <BiText text={paragraph} />
        </p>
      ))}
    </div>
  );
}
