import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Menu,
  X,
  Sun,
  Moon,
  Search,
  Brain,
  ChevronDown,
  Heart,
  Languages,
  ArrowUp,
  GitCompare,
  Code2,
  GraduationCap,
  Terminal,
  Workflow,
  Network,
  Database,
  Globe,
  Hammer,
  Map,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGE_META as allLanguages } from "@/data/lang-meta";
import { langHref } from "@/data/all";
import { LanguageIcon } from "@/components/LanguageIcon";
import { useI18n, THEME_STORAGE_KEY } from "@/lib/i18n";
import { AccordionProvider } from "@/components/Accordion";
import { prefetchLikelyRoutes, prefetchRoute } from "@/lib/prefetch";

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  // Mobile breadcrumb bar: appears after scrolling up a little, hides again
  // while scrolling down so it never steals reading space.
  const [, setShowCrumbs] = useState(false);
  const [currentSection, setCurrentSection] = useState<{ id: string; title: string } | null>(null);
  const lastScrollYRef = useRef(0);
  const scrollDeltaRef = useRef(0);
  const [location] = useLocation();
  const { lang, toggleLang, t } = useI18n();
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const previousLocationRef = useRef(location);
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

  // Route change: close the menu and start the new page at the top.
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowCrumbs(false);
    setCurrentSection(null);
    scrollDeltaRef.current = 0;
    lastScrollYRef.current = 0;
    if (previousLocationRef.current !== location) {
      previousLocationRef.current = location;
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location]);

  // Header shadow once scrolled, the floating back-to-top button, and the
  // mobile breadcrumb bar that slides in on a small upward scroll.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        handleScroll();
      });
    };
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 8);
      setShowBackToTop(y > 600);
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      if (dy !== 0 && Math.sign(dy) !== Math.sign(scrollDeltaRef.current)) scrollDeltaRef.current = 0;
      scrollDeltaRef.current += dy;
      if (y < 180) setShowCrumbs(false);
      else if (scrollDeltaRef.current <= -14) setShowCrumbs(true);
      else if (scrollDeltaRef.current >= 24) setShowCrumbs(false);
      // Which lesson is at the top of the screen right now, for the crumbs.
      const sections = document.querySelectorAll<HTMLElement>('[id^="lesson-"], [id^="cat-"], [id^="op-"], #getting-started, #unique-features');
      let current: { id: string; title: string } | null = null;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= 160) {
          const heading = section.querySelector("h2, h3");
          if (heading?.textContent) current = { id: section.id, title: heading.textContent.trim() };
        }
      });
      setCurrentSection((prev) => (prev?.id === current?.id && prev?.title === current?.title ? prev : current));
    };
    handleScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prefetch: warm likely next pages while idle, and any internal
  // link the moment a finger or cursor touches it, so route changes
  // never wait on a chunk download.
  useEffect(() => {
    prefetchLikelyRoutes(location);
  }, [location]);
  useEffect(() => {
    const onIntent = (event: Event) => {
      const anchor = (event.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      try {
        const url = new URL(anchor.href);
        if (url.origin !== window.location.origin) return;
        const base = import.meta.env.BASE_URL.replace(/\/$/, "");
        const path = url.pathname.startsWith(base) ? url.pathname.slice(base.length) || "/" : url.pathname;
        prefetchRoute(path);
      } catch {
        // not a routable link, ignore
      }
    };
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("touchstart", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);
    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("touchstart", onIntent);
      document.removeEventListener("focusin", onIntent);
    };
  }, []);

  // Escape closes the mobile menu and returns focus to its button.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const isActive = (path: string) => location === path || location.startsWith(path + "/");
  const navLinkClass = (path: string) =>
    `nav-underline whitespace-nowrap transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:text-foreground ${
      isActive(path) ? "text-foreground font-semibold" : "text-muted-foreground"
    }`;
  const languagesActive = location.startsWith("/languages/") || location === "/python-track";

  const trackLinks = [
    { href: "/learning-path", label: t("navLearningPath"), testId: "nav-learning-path", icon: Map },
    { href: "/python-track", label: t("navPythonTrack"), testId: "nav-python-track", icon: GraduationCap },
    { href: "/environments", label: t("navEnvironments"), testId: "nav-environments", icon: Terminal },
    { href: "/algorithms", label: t("navAlgorithms"), testId: "nav-algorithms", icon: Network },
    { href: "/databases", label: t("navDatabases"), testId: "nav-databases", icon: Database },
    { href: "/networks", label: t("navNetworks"), testId: "nav-networks", icon: Globe },
    { href: "/automation", label: t("navAutomation"), testId: "nav-automation", icon: Workflow },
    { href: "/craft", label: t("navCraft"), testId: "nav-craft", icon: Hammer },
  ];
  const mainLinks = [
    { href: "/compare", label: t("navCompare"), testId: "nav-compare", icon: GitCompare },
    { href: "/programs", label: t("navPrograms"), testId: "nav-programs", icon: Code2 },
    ...trackLinks,
    { href: "/favorites", label: t("navFavorites"), testId: "nav-favorites", icon: Heart },
    { href: "/search", label: t("navSearch"), testId: "nav-search-link", icon: Search },
  ];
  // Desktop keeps the bar uncrowded: tracks live in one dropdown, and the
  // search icon button already covers /search.
  const desktopLinks = mainLinks.filter(
    (link) => link.href !== "/search" && !trackLinks.some((track) => track.href === link.href),
  );
  const tracksActive = trackLinks.some((link) => isActive(link.href));

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  // Breadcrumb trail for the current page: home, then this page, then the
  // lesson currently on screen when there is one.
  const pageCrumb = (() => {
    if (location === "/") return null;
    const language = allLanguages.find((item) => location === `/languages/${item.id}`);
    if (language) return { href: langHref(language.id), label: language.name, ltr: true };
    const link = [...trackLinks, ...mainLinks].find((item) => item.href === location);
    if (link) return { href: link.href, label: link.label, ltr: false };
    if (location === "/quiz") return { href: "/quiz", label: t("navQuiz"), ltr: false };
    return null;
  })();
  const crumbsVisible = !isMobileMenuOpen && pageCrumb !== null;

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-clip bg-background transition-colors duration-300">
      <header
        className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-shadow duration-300 ${
          isScrolled ? "border-border shadow-[0_4px_24px_-12px_rgba(0,0,0,0.35)]" : "border-border/40"
        }`}
      >
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2 shrink-0" onClick={closeMobileMenu}>
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-[8px]"
            />
            <span className="text-lg xl:text-xl font-bold font-mono tracking-tighter text-primary" dir="ltr">
              <span className="text-foreground">Code</span>Bridge
            </span>
          </Link>

          <nav
            aria-label={t("mainNav")}
            className="hidden xl:flex items-center gap-4 2xl:gap-5 text-[13px] 2xl:text-sm font-medium min-w-0"
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`group nav-underline flex items-center gap-1 whitespace-nowrap transition-colors duration-200 hover:text-foreground outline-none focus-visible:text-foreground ${
                  languagesActive ? "text-foreground font-semibold" : "text-muted-foreground"
                }`}
                data-testid="nav-languages"
                data-active={languagesActive}
              >
                {t("navLanguages")}
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="glass w-52">
                {allLanguages.map((language) => (
                  <DropdownMenuItem key={language.id} asChild>
                    <Link
                      href={langHref(language.id)}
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
            <DropdownMenu>
              <DropdownMenuTrigger
                className={`group nav-underline flex items-center gap-1 whitespace-nowrap transition-colors duration-200 hover:text-foreground outline-none focus-visible:text-foreground ${
                  tracksActive ? "text-foreground font-semibold" : "text-muted-foreground"
                }`}
                data-testid="nav-tracks"
                data-active={tracksActive}
              >
                {t("navTracks")}
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="glass w-60">
                {trackLinks.map((link) => (
                  <DropdownMenuItem key={link.href} asChild>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2.5 cursor-pointer"
                      data-testid={link.testId}
                    >
                      <link.icon className="h-4 w-4 flex-none text-muted-foreground" />
                      {link.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(link.href)}
                data-testid={link.testId}
                data-active={isActive(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quiz"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium whitespace-nowrap transition-all duration-200 hover:-translate-y-px ${
                isActive("/quiz")
                  ? "bg-primary text-primary-foreground"
                  : "bg-primary/10 text-primary hover:bg-primary/20"
              }`}
              data-testid="nav-quiz"
              aria-current={isActive("/quiz") ? "page" : undefined}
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
            <Link href="/search" aria-label={t("navSearch")} onClick={closeMobileMenu}>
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
              ref={menuButtonRef}
              variant="ghost"
              size="icon"
              className="xl:hidden text-muted-foreground"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              data-testid="btn-mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "open"}
                  initial={reduceMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.15 }}
                  className="flex"
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </motion.span>
              </AnimatePresence>
            </Button>
          </div>
        </div>

        {/* Mobile breadcrumbs: slide in when scrolling up a little so going
            back is one tap away, slide away while reading downward. */}
        <AnimatePresence initial={false}>
          {crumbsVisible && pageCrumb && (
            <motion.nav
              key="breadcrumbs"
              aria-label={t("mainNav")}
              data-testid="mobile-breadcrumbs"
              initial={false}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-x-0 top-full overflow-hidden border-b border-border bg-background/95 shadow-[0_8px_20px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md supports-[backdrop-filter]:bg-background/95"
            >
              <div className="container mx-auto flex items-center gap-0.5 px-3 py-0.5 text-xs">
                <Link
                  href="/"
                  className="inline-flex min-h-8 items-center gap-1 rounded-md px-1.5 font-semibold text-foreground transition-colors hover:bg-muted"
                  data-testid="crumb-home"
                >
                  <Home className="h-3.5 w-3.5 flex-none" /> {t("homeLabel")}
                </Link>
                <span aria-hidden="true" className="text-muted-foreground/60">/</span>
                <Link
                  href={pageCrumb.href}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex min-h-8 min-w-0 items-center rounded-md px-1.5 font-semibold text-foreground transition-colors hover:bg-muted"
                  data-testid="crumb-page"
                >
                  <span className="truncate" dir={pageCrumb.ltr ? "ltr" : undefined}>{pageCrumb.label}</span>
                </Link>
                {currentSection && (
                  <>
                    <span aria-hidden="true" className="text-muted-foreground/60">/</span>
                    <button
                      type="button"
                      onClick={() => document.getElementById(currentSection.id)?.scrollIntoView({ behavior: "smooth" })}
                      className="inline-flex min-h-8 min-w-0 items-center rounded-md px-1.5 font-medium text-foreground transition-colors hover:bg-muted"
                      data-testid="crumb-section"
                    >
                      <span className="truncate" dir="auto">{currentSection.title}</span>
                    </button>
                  </>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* The mobile panel lives inside the sticky header, so it always
            opens right below the bar, wherever the page is scrolled. */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={false}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.32, 0.72, 0, 1] }}
              className="glass-soft xl:hidden overflow-hidden border-t border-border/60"
            >
              <nav
                aria-label={t("mainNav")}
                className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain px-4 py-4 space-y-4"
              >
                <div>
                  <p
                    className={`text-xs font-semibold text-muted-foreground mb-2 ${
                      lang === "en" ? "uppercase tracking-wider" : ""
                    }`}
                  >
                    {t("navLanguages")}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {allLanguages.map((language) => (
                      <Link
                        key={language.id}
                        href={langHref(language.id)}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-muted ${
                          isActive(langHref(language.id)) ? "bg-muted text-foreground" : ""
                        }`}
                        onClick={closeMobileMenu}
                        data-testid={`nav-mobile-${language.id}`}
                        aria-current={isActive(langHref(language.id)) ? "page" : undefined}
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
                <div className="space-y-1 pb-1">
                  {mainLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-muted ${
                        isActive(link.href) ? "bg-muted text-foreground" : ""
                      }`}
                      onClick={closeMobileMenu}
                      data-testid={`nav-mobile-${link.testId.replace("nav-", "")}`}
                      aria-current={isActive(link.href) ? "page" : undefined}
                    >
                      <link.icon
                        className={`h-4 w-4 flex-none ${link.href === "/favorites" ? "text-rose-500" : "text-muted-foreground"}`}
                      />
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/quiz"
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-primary transition-colors duration-200 hover:bg-primary/10 ${
                      isActive("/quiz") ? "bg-primary/10" : ""
                    }`}
                    onClick={closeMobileMenu}
                    data-testid="nav-mobile-quiz"
                    aria-current={isActive("/quiz") ? "page" : undefined}
                  >
                    <Brain className="h-4 w-4 flex-none" /> {t("navQuiz")}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main
        className="flex-1 w-full min-w-0"
        style={{ paddingTop: crumbsVisible ? 37 : 0 }}
      >
        <motion.div
          key={location}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
        >
          <AccordionProvider><div key={location} className="page-in">{children}</div></AccordionProvider>
        </motion.div>
      </main>

      <footer className="py-6 md:px-8 md:py-0 border-t border-border mt-auto">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-start">
            {t("footerText")}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/automation"
              className="text-sm text-primary hover:underline flex items-center gap-1 transition-colors"
            >
              <Workflow className="h-3.5 w-3.5" /> {t("navAutomation")}
            </Link>
            <Link href="/quiz" className="text-sm text-primary hover:underline flex items-center gap-1 transition-colors">
              <Brain className="h-3.5 w-3.5" /> {t("footerQuiz")}
            </Link>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {/* Learning pages get a next-lesson button instead of back-to-top. */}
        {showBackToTop &&
          !["/python-track", "/environments", "/automation", "/algorithms", "/databases", "/networks", "/craft"].includes(location.replace(/\/$/, "")) &&
          !location.startsWith("/languages/") && (
          <motion.button
            type="button"
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.94 }}
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
            }
            aria-label={t("backToTop")}
            title={t("backToTop")}
            data-testid="btn-back-to-top"
            style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
            className="fixed end-4 sm:end-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
