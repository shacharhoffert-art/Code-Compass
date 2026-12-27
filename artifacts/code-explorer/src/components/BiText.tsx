import { Fragment } from "react";
import { bidiSegments } from "@/lib/bidi";
import { useI18n } from "@/lib/i18n";

export function BiText({ text }: { text?: string | null }) {
  if (!text) return null;
  const { lang } = useI18n();
  const segments = bidiSegments(text, lang === "he");
  if (segments.length === 1 && segments[0].dir === null) return <>{text}</>;
  return (
    <>
      {segments.map((s, i) =>
        s.dir ? (
          <bdi key={i} dir={s.dir} className={s.text.length <= 40 ? "bidi-isolate bidi-nowrap" : "bidi-isolate"}>
            {s.text}
          </bdi>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  );
}
