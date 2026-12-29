import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { Layout } from "@/components/Layout";
import { LanguageProvider, useI18n } from "@/lib/i18n";
import { FavoritesProvider } from "@/lib/favorites";

const Home = lazy(() => import("@/pages/home"));
const LanguagePage = lazy(() => import("@/pages/language"));
const ComparePage = lazy(() => import("@/pages/compare"));
const SearchPage = lazy(() => import("@/pages/search"));
const QuizPage = lazy(() => import("@/pages/quiz"));
const ProgramsPage = lazy(() => import("@/pages/programs"));
const PythonTrackPage = lazy(() => import("@/pages/python-track"));
const EnvironmentsPage = lazy(() => import("@/pages/environments"));
const AutomationPage = lazy(() => import("@/pages/automation"));
const AlgorithmsPage = lazy(() => import("@/pages/algorithms"));
const DatabasesPage = lazy(() => import("@/pages/databases"));
const NetworksPage = lazy(() => import("@/pages/networks"));
const CraftPage = lazy(() => import("@/pages/craft"));
const LearningPathPage = lazy(() => import("@/pages/learning-path"));
const FavoritesPage = lazy(() => import("@/pages/favorites"));
const NotFound = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient();

function PageFallback() {
  const { t } = useI18n();
  // Skeleton in the shape of a learning page, shown the instant a
  // route starts loading so the screen never feels stuck or empty.
  return (
    <div className="container mx-auto max-w-4xl px-4 pb-24 pt-6 md:pt-10" role="status" aria-label={t("loading")}>
      <div className="flex items-center gap-4 md:gap-6">
        <div className="skeleton h-16 w-16 flex-none rounded-3xl md:h-24 md:w-24" />
        <div className="min-w-0 flex-1 space-y-3">
          <div className="skeleton h-9 w-2/3 max-w-xs md:h-12" />
          <div className="skeleton h-5 w-1/2 max-w-[220px]" />
        </div>
      </div>
      <div className="mt-6 space-y-2.5">
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-11/12" />
        <div className="skeleton h-4 w-3/5" />
      </div>
      <div className="mt-7 grid grid-cols-2 gap-3 md:max-w-xl">
        <div className="skeleton h-14 rounded-2xl" />
        <div className="skeleton h-14 rounded-2xl" />
      </div>
      <div className="mt-10 space-y-3">
        <div className="skeleton h-7 w-1/2 max-w-[280px]" />
        <div className="skeleton h-44 w-full rounded-3xl" />
        <div className="skeleton h-4 w-4/5" />
        <div className="skeleton h-4 w-2/3" />
      </div>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/languages/:lang" component={LanguagePage} />
          <Route path="/compare" component={ComparePage} />
          <Route path="/programs" component={ProgramsPage} />
          <Route path="/python-track" component={PythonTrackPage} />
          <Route path="/environments" component={EnvironmentsPage} />
          <Route path="/automation" component={AutomationPage} />
          <Route path="/algorithms" component={AlgorithmsPage} />
          <Route path="/databases" component={DatabasesPage} />
          <Route path="/networks" component={NetworksPage} />
          <Route path="/craft" component={CraftPage} />
          <Route path="/learning-path" component={LearningPathPage} />
          <Route path="/favorites" component={FavoritesPage} />
          <Route path="/search" component={SearchPage} />
          <Route path="/quiz" component={QuizPage} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LanguageProvider>
          <FavoritesProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </FavoritesProvider>
        </LanguageProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
