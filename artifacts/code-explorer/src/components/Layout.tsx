import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Sun, Moon, Search, Brain, ChevronDown, Heart, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGE_META as allLanguages } from "@/data/lang-meta";
import { LanguageIcon } from "@/components/LanguageIcon";
import { useI18n, THEME_STORAGE_KEY } from "@/lib/i18n";

export function readStoredTheme(): "light" | "dark" {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // fall through to default
  }
  return "dark";
}

export function applyTheme(theme: "light" | "dark") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { lang, toggleLang, t } = useI18n();
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof window === "undefined" ? "dark" : readStoredTheme(),
  );

  useEffect(() => {
    applyTheme(theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // storage unavailable, theme still applies for this session
    }
  }, [theme]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const isActive = (path: string) => location === path || location.startsWith(path + "/");
  const navLinkClass = (path: string) =>
    `hover:text-foreground transition-colors whitespace-nowrap ${isActive(path) ? "text-foreground font-semibold" : "text-muted-foreground"}`;
  const languagesActive = location.startsWith("/languages/");

  const mainLinks = [
    { href: "/compare", label: t("navCompare"), testId: "nav-compare" },
    { href: "/programs", label: t("navPrograms"), testId: "nav-programs" },
    { href: "/python-track", label: t("navPythonTrack"), testId: "nav-python-track" },
    { href: "/environments", label: t("navEnvironments"), testId: "nav-environments" },
    { href: "/favorites", label: t("navFavorites"), testId: "nav-favorites" },
    { href: "/search", label: t("navSearch"), testId: "nav-search-link" },
  ];

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-clip bg-background transition-colors duration-300">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-xl font-bold font-mono tracking-tighter text-primary" dir="ltr">
              <span className="text-foreground">Code</span>Explorer
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`flex items-center gap-1 hover:text-foreground transition-colors outline-none ${languagesActive ? "text-foreground font-semibold" : "text-muted-foreground"}`}
                data-testid="nav-languages"
              >
                {t("navLanguages")}
                <ChevronDown className="h-3.5 w-3.5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                {allLanguages.map((language) => (
                  <DropdownMenuItem key={language.id} asChild>
                    <Link
                      href={`/languages/${language.id}`}
                      className="flex items-center gap-2.5 cursor-pointer"
                      data-testid={`nav-${language.id}`}
                    >
                      <span style={{ color: language.color }} className="flex-none">
                        <LanguageIcon langId={language.id} icon={language.icon} className="w-4 h-4" />
                      </span>
                      <span dir="ltr">{language.name}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {mainLinks.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass(link.href)} data-testid={link.testId}>
                {link.label}
              </Link>
            ))}
            <Link
              href="/quiz"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                isActive("/quiz")
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              }`}
              data-testid="nav-quiz"
            >
              <Brain className="h-3.5 w-3.5" />
              {t("navQuiz")}
            </Link>
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLang}
              className="text-muted-foreground hover:text-foreground gap-1.5 px-2"
              aria-label={t("toggleLanguage")}
              title={t("toggleLanguage")}
              data-testid="btn-toggle-language"
            >
              <Languages className="h-4.5 w-4.5" />
              <span className="text-xs font-semibold">{lang === "he" ? "EN" : "עב"}</span>
            </Button>
            <Link href="/search" aria-label={t("navSearch")}>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" data-testid="nav-search">
                <Search className="h-5 w-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground"
              aria-label={t("toggleTheme")}
              title={t("toggleTheme")}
              data-testid="btn-toggle-theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-muted-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isMobileMenuOpen}
              data-testid="btn-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-background/95 backdrop-blur px-4 py-4 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              {t("navLanguages")}
            </p>
            <div className="grid grid-cols-2 gap-1">
              {allLanguages.map((language) => (
                <Link
                  key={language.id}
                  href={`/languages/${language.id}`}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted transition-colors ${isActive(`/languages/${language.id}`) ? "bg-muted text-foreground" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  data-testid={`nav-mobile-${language.id}`}
                >
                  <span style={{ color: language.color }} className="flex-none">
                    <LanguageIcon langId={language.id} icon={language.icon} className="w-4.5 h-4.5" />
                  </span>
                  <span dir="ltr">{language.name}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="h-px bg-border w-full" />
          <div className="space-y-1">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted transition-colors ${isActive(link.href) ? "bg-muted text-foreground" : ""}`}
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid={`nav-mobile-${link.testId.replace("nav-", "")}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quiz"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
              data-testid="nav-mobile-quiz"
            >
              <Brain className="h-4 w-4" /> {t("navQuiz")}
            </Link>
            <Link
              href="/favorites"
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Heart className="h-4 w-4 text-rose-500" /> {t("navFavorites")}
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1 w-full min-w-0">
        {children}
      </main>

      <footer className="py-6 md:px-8 md:py-0 border-t border-border mt-auto">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-start">
            {t("footerText")}
          </p>
          <Link href="/quiz" className="text-sm text-primary hover:underline flex items-center gap-1">
            <Brain className="h-3.5 w-3.5" /> {t("footerQuiz")}
          </Link>
        </div>
      </footer>
    </div>
  );
}
