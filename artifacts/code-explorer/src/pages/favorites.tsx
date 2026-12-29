import { useEffect, useMemo } from "react";
import { Paragraphs } from "@/components/Paragraphs";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, ArrowRight, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeWithOutput } from "@/components/CodeWithOutput";
import { allLanguages, categoryAnchor, langHref } from "@/data/all";
import { useFavorites, FavoriteButton } from "@/lib/favorites";
import { useI18n } from "@/lib/i18n";
import { operationTitle } from "@/data/language-lessons";
import { BiText } from "@/components/BiText";

export default function FavoritesPage() {
  const { t, loc, categoryName, dir } = useI18n();
  const { favorites } = useFavorites();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.title = "Favorites | CodeBridge";
  }, []);

  const items = useMemo(() => {
    const resolved = favorites
      .map((key) => {
        const [langId, ...rest] = key.split(":");
        const opId = rest.join(":");
        const lang = allLanguages.find((l) => l.id === langId);
        const op = lang?.operations.find((o) => o.id === opId);
        return lang && op ? { lang, op } : null;
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
    // Group by language in canonical order, keep save order inside a language.
    return resolved.sort(
      (a, b) =>
        allLanguages.findIndex((l) => l.id === a.lang.id) -
        allLanguages.findIndex((l) => l.id === b.lang.id),
    );
  }, [favorites]);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl min-w-0">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3 flex items-center gap-3">
          <Heart className="h-8 w-8 text-rose-500 fill-rose-500 shrink-0" />
          {t("favoritesTitle")}
        </h1>
        <p className="text-muted-foreground text-lg">{t("favoritesSubtitle")}</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-border border-dashed px-4">
          <Heart className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
          <p className="text-xl font-semibold mb-2">{t("favoritesEmpty")}</p>
          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
            {t("favoritesEmptyDesc")}
          </p>
          <Link href="/">
            <Button data-testid="btn-browse-languages">
              {t("browseLanguages")} <Arrow className="ms-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-10">
          {items.map(({ lang, op }) => (
            <motion.div
              key={`${lang.id}:${op.id}`}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-border/50 rounded-xl overflow-hidden bg-card/50"
            >
              <div className="p-4 md:p-5 border-b border-border/50 bg-muted/10">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <span className="inline-flex items-center gap-2 font-semibold text-sm">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    <span dir="ltr">{lang.name}</span>
                  </span>
                  <Badge variant="outline" className="bg-background text-xs">
                    {categoryName(op.category)}
                  </Badge>
                  <span className="ms-auto">
                    <FavoriteButton langId={lang.id} opId={op.id} />
                  </span>
                </div>
                <h2 className="text-2xl font-bold leading-snug" dir="auto"><BiText text={loc(operationTitle(op))} /></h2>
                <Paragraphs text={loc(op.description)} className="text-base leading-8 text-muted-foreground" />
              </div>
              <div className="p-4 md:p-5 space-y-4">
                <CodeWithOutput
                  code={op.code}
                  language={lang.name}
                  output={op.output}
                  htmlPreview={op.htmlPreview}
                  steps={op.steps?.map(loc)}
                  title={loc(operationTitle(op))}
                  description={loc(op.description)}
                />
                <Link
                  href={langHref(lang.id, `op-${op.id}`)}
                  className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
                  data-testid={`fav-view-${lang.id}-${op.id}`}
                >
                  {t("viewInLanguage")} <span dir="ltr">{lang.name}</span>
                  <Arrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
