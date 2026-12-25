import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

const STORAGE_KEY = "code-explorer-favorites";

export function favoriteKey(langId: string, opId: string): string {
  return `${langId}:${opId}`;
}

function readFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

interface FavoritesContextValue {
  favorites: string[];
  isFavorite: (langId: string, opId: string) => boolean;
  toggleFavorite: (langId: string, opId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : readFavorites(),
  );

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setFavorites(readFavorites());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const toggleFavorite = useCallback((langId: string, opId: string) => {
    setFavorites((prev) => {
      const key = favoriteKey(langId, opId);
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // storage unavailable, keep in-memory state
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (langId: string, opId: string) => favorites.includes(favoriteKey(langId, opId)),
    [favorites],
  );

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}

export function FavoriteButton({
  langId,
  opId,
  className = "",
}: {
  langId: string;
  opId: string;
  className?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useI18n();
  const active = isFavorite(langId, opId);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-pressed={active}
      aria-label={active ? t("removeFavorite") : t("addFavorite")}
      title={active ? t("removeFavorite") : t("addFavorite")}
      onClick={() => toggleFavorite(langId, opId)}
      className={`h-8 w-8 shrink-0 ${active ? "text-rose-500 hover:text-rose-400" : "text-muted-foreground hover:text-rose-500"} ${className}`}
      data-testid={`btn-favorite-${langId}-${opId}`}
    >
      <Heart className={`h-4.5 w-4.5 ${active ? "fill-current" : ""}`} />
    </Button>
  );
}
