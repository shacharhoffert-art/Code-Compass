import { useEffect, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight, ChevronLeft, Brain, Shuffle, Crosshair } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CodeBlock } from "@/components/CodeBlock";
import { quizQuestions, type QuizQuestion } from "@/data/quiz";
import { extraQuizQuestions } from "@/data/quiz-extra";
import { topicQuizQuestions } from "@/data/quiz-topics";
import { allLanguages, getLanguage } from "@/data/all";
import { useI18n, type TranslationKey } from "@/lib/i18n";

type QuestionState = "unanswered" | "correct" | "incorrect";
type QuizMode = "mixed" | "language";
type DifficultyFilter = "all" | QuizQuestion["difficulty"];

interface AnswerRecord {
  questionId: string;
  selected: number;
  correct: boolean;
}

const allQuizQuestions: QuizQuestion[] = [...quizQuestions, ...extraQuizQuestions, ...topicQuizQuestions];

const DIFF_COLORS: Record<string, string> = {
  easy: "bg-green-500/20 text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  hard: "bg-red-500/20 text-red-400 border-red-500/30",
};

const DIFFICULTY_LABELS: Record<DifficultyFilter, TranslationKey> = {
  all: "difficultyAll",
  easy: "difficultyEasy",
  medium: "difficultyMedium",
  hard: "difficultyHard",
};

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function QuizPage() {
  const { t, dir } = useI18n();
  const Chevron = dir === "rtl" ? ChevronLeft : ChevronRight;
  const [mode, setMode] = useState<QuizMode>("mixed");
  const [langFilter, setLangFilter] = useState<string>(allLanguages[1]?.id ?? "python");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [questionState, setQuestionState] = useState<QuestionState>("unanswered");
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    document.title = "Quiz | Code Compass";
  }, []);

  const pool = useMemo(
    () =>
      allQuizQuestions.filter(
        (q) =>
          (mode === "mixed" || q.languageId === langFilter) &&
          (difficulty === "all" || q.difficulty === difficulty),
      ),
    [mode, langFilter, difficulty],
  );

  const buildQuiz = useCallback(() => {
    let picked: QuizQuestion[];
    if (mode === "mixed") {
      // Round-robin across languages so the mix really is mixed.
      const byLang = new Map<string, QuizQuestion[]>();
      shuffle(pool).forEach((q) => {
        const list = byLang.get(q.languageId) ?? [];
        list.push(q);
        byLang.set(q.languageId, list);
      });
      const queues = shuffle([...byLang.values()]);
      picked = [];
      while (picked.length < Math.min(10, pool.length)) {
        let progressed = false;
        for (const queue of queues) {
          const next = queue.shift();
          if (next) {
            picked.push(next);
            progressed = true;
            if (picked.length >= Math.min(10, pool.length)) break;
          }
        }
        if (!progressed) break;
      }
      picked = shuffle(picked);
    } else {
      picked = shuffle(pool).slice(0, Math.min(10, pool.length));
    }
    setQuestions(picked);
    setCurrentIndex(0);
    setQuestionState("unanswered");
    setSelectedAnswer(null);
    setAnswers([]);
    setQuizFinished(false);
    setStarted(true);
  }, [mode, pool]);

  const handleAnswer = (idx: number) => {
    if (questionState !== "unanswered") return;
    const q = questions[currentIndex];
    const correct = idx === q.correctAnswer;
    setSelectedAnswer(idx);
    setQuestionState(correct ? "correct" : "incorrect");
    setAnswers((prev) => [...prev, { questionId: q.id, selected: idx, correct }]);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setQuizFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setQuestionState("unanswered");
      setSelectedAnswer(null);
    }
  };

  const score = answers.filter((a) => a.correct).length;
  const totalQuestions = questions.length;
  const progressPct =
    totalQuestions > 0
      ? ((currentIndex + (questionState !== "unanswered" ? 1 : 0)) / totalQuestions) * 100
      : 0;

  // Languages that actually have questions, in canonical order (includes the new ones).
  const quizLanguages = allLanguages.filter((lang) =>
    allQuizQuestions.some((q) => q.languageId === lang.id),
  );

  if (!started) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6"
          >
            <Brain className="w-10 h-10 text-primary" />
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight mb-4"
          >
            {t("quizTitle")}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-xl mx-auto"
          >
            {t("quizSubtitle")}
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8"
        >
          <h2 className="text-lg font-semibold mb-4">{t("quizMode")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            <button
              onClick={() => setMode("mixed")}
              className={`p-4 rounded-xl border text-start transition-all ${
                mode === "mixed"
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/60"
              }`}
              data-testid="quiz-mode-mixed"
            >
              <span className="flex items-center gap-2 font-semibold mb-1">
                <Shuffle className="h-4 w-4 text-primary" /> {t("quizMixed")}
              </span>
              <span className="text-sm text-muted-foreground">{t("quizMixedDesc")}</span>
            </button>
            <button
              onClick={() => setMode("language")}
              className={`p-4 rounded-xl border text-start transition-all ${
                mode === "language"
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/60"
              }`}
              data-testid="quiz-mode-language"
            >
              <span className="flex items-center gap-2 font-semibold mb-1">
                <Crosshair className="h-4 w-4 text-primary" /> {t("quizByLanguage")}
              </span>
              <span className="text-sm text-muted-foreground">{t("quizByLanguageDesc")}</span>
            </button>
          </div>

          {mode === "language" && (
            <>
              <h2 className="text-lg font-semibold mb-4">{t("chooseLanguage")}</h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {quizLanguages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setLangFilter(lang.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                      langFilter === lang.id
                        ? "text-white border-transparent"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                    style={langFilter === lang.id ? { backgroundColor: lang.color } : {}}
                    data-testid={`quiz-filter-${lang.id}`}
                  >
                    <span dir="ltr">{lang.name}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          <h2 className="text-lg font-semibold mb-4">{t("chooseDifficulty")}</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {(Object.keys(DIFFICULTY_LABELS) as DifficultyFilter[]).map((level) => (
              <button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  difficulty === level
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
                data-testid={`quiz-difficulty-${level}`}
              >
                {t(DIFFICULTY_LABELS[level])}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 text-center">
            <div className="bg-muted/30 rounded-xl p-4">
              <div className="text-3xl font-bold text-primary">{pool.length}</div>
              <div className="text-sm text-muted-foreground mt-1">{t("questionsAvailable")}</div>
            </div>
            <div className="bg-muted/30 rounded-xl p-4">
              <div className="text-3xl font-bold text-primary">{Math.min(10, pool.length)}</div>
              <div className="text-sm text-muted-foreground mt-1">{t("perQuiz")}</div>
            </div>
            <div className="bg-muted/30 rounded-xl p-4">
              <div className="text-3xl font-bold text-primary">4</div>
              <div className="text-sm text-muted-foreground mt-1">{t("choicesEach")}</div>
            </div>
          </div>

          {pool.length === 0 && (
            <p className="text-sm text-muted-foreground text-center mb-4">{t("noQuestions")}</p>
          )}

          <Button
            onClick={buildQuiz}
            disabled={pool.length === 0}
            className="w-full h-12 text-base font-semibold"
            data-testid="btn-start-quiz"
          >
            {t("startQuiz")} <Chevron className="ms-2 h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    );
  }

  if (quizFinished) {
    const pct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8 text-center"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-extrabold mb-2">{t("quizComplete")}</h1>
          <p className="text-muted-foreground mb-8">
            {pct >= 80 ? t("excellent") : pct >= 60 ? t("goodEffort") : t("keepPracticing")}
          </p>

          <div className="text-7xl font-black text-primary mb-2">{pct}%</div>
          <p className="text-lg text-muted-foreground mb-8">
            {score} {t("of")} {totalQuestions} {t("outOfCorrect")}
          </p>

          <div className="w-full bg-muted/30 rounded-full h-3 mb-8 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full rounded-full bg-primary"
            />
          </div>

          <div className="space-y-3 mb-8 text-start">
            {answers.map((ans, i) => {
              const q = questions[i];
              if (!q) return null;
              return (
                <div
                  key={ans.questionId}
                  className={`p-3 rounded-lg border text-sm ${
                    ans.correct
                      ? "bg-green-500/10 border-green-500/30 text-green-400"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {ans.correct
                      ? <CheckCircle className="w-4 h-4 mt-0.5 flex-none" />
                      : <XCircle className="w-4 h-4 mt-0.5 flex-none" />}
                    <div className="min-w-0">
                      <span className="font-medium">{q.question}</span>
                      {!ans.correct && (
                        <p className="text-muted-foreground mt-0.5">
                          {t("correctAnswerLabel")} <span className="text-green-400">{q.options[q.correctAnswer]}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={buildQuiz}
              className="flex-1"
              data-testid="btn-restart-quiz"
            >
              <RotateCcw className="h-4 w-4 me-2" /> {t("tryAgain")}
            </Button>
            <Button
              onClick={() => setStarted(false)}
              className="flex-1"
              data-testid="btn-new-quiz"
            >
              {t("newQuiz")}
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const q = questions[currentIndex];
  if (!q) return null;
  const qLang = getLanguage(q.languageId);

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="flex items-center justify-between mb-6 gap-3">
        <span className="text-sm text-muted-foreground font-medium">
          {t("questionOf")} {currentIndex + 1} {t("of")} {totalQuestions}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-primary">{score} {t("pts")}</span>
          <Badge variant="outline" className={`text-xs ${DIFF_COLORS[q.difficulty]}`}>
            {t(DIFFICULTY_LABELS[q.difficulty])}
          </Badge>
        </div>
      </div>

      <Progress value={progressPct} className="mb-6 h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ x: dir === "rtl" ? -40 : 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: dir === "rtl" ? 40 : -40, opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6">
            <div className="px-4 py-3 bg-muted/20 border-b border-border flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: qLang?.color }}
              />
              <span className="text-sm font-semibold" dir="ltr">{qLang?.name ?? q.language}</span>
            </div>
            <CodeBlock code={q.code} language={qLang?.name ?? q.language} guide={false} />
          </div>

          <h2 className="text-xl font-bold mb-6">{q.question}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {q.options.map((opt, idx) => {
              let extraClass = "hover:border-primary hover:text-primary";
              if (questionState !== "unanswered") {
                if (idx === q.correctAnswer) {
                  extraClass = "border-green-500 bg-green-500/10 text-green-400";
                } else if (idx === selectedAnswer && idx !== q.correctAnswer) {
                  extraClass = "border-red-500 bg-red-500/10 text-red-400";
                } else {
                  extraClass = "opacity-40";
                }
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  disabled={questionState !== "unanswered"}
                  className={`p-4 rounded-xl border text-start text-sm font-medium transition-all duration-200 ${extraClass} ${
                    questionState === "unanswered" ? "cursor-pointer" : "cursor-default"
                  }`}
                  data-testid={`quiz-option-${idx}`}
                >
                  <span className="inline-block w-5 h-5 rounded-full border border-current text-center text-xs leading-5 me-2 opacity-60">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span dir="auto">{opt}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {questionState !== "unanswered" && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div
                  className={`rounded-xl p-4 mb-4 border text-sm ${
                    questionState === "correct"
                      ? "bg-green-500/10 border-green-500/30"
                      : "bg-red-500/10 border-red-500/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {questionState === "correct"
                      ? <CheckCircle className="w-5 h-5 text-green-400 flex-none mt-0.5" />
                      : <XCircle className="w-5 h-5 text-red-400 flex-none mt-0.5" />}
                    <div className="min-w-0">
                      <p className={`font-semibold mb-1 ${questionState === "correct" ? "text-green-400" : "text-red-400"}`}>
                        {questionState === "correct" ? t("correct") : t("notQuite")}
                      </p>
                      <p className="text-muted-foreground">{q.explanation}</p>
                    </div>
                  </div>
                </div>

                <Button onClick={handleNext} className="w-full" data-testid="btn-next-question">
                  {currentIndex + 1 >= totalQuestions ? t("seeResults") : t("nextQuestion")}
                  <Chevron className="ms-2 h-4 w-4" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
