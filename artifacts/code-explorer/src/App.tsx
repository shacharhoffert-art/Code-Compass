import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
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
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-32 text-muted-foreground">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <p className="text-sm font-medium">{t("loading")}</p>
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
