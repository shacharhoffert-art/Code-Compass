import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type UiLanguage = "en" | "he";

export const LANG_STORAGE_KEY = "code-explorer-lang";
export const THEME_STORAGE_KEY = "code-explorer-theme";

const en = {
  // Navigation
  navLanguages: "Languages",
  navCompare: "Compare",
  navPrograms: "Programs",
  navPythonTrack: "Python Track",
  navEnvironments: "Linux & Tools",
  navAutomation: "Automation",
  navTracks: "Tracks",
  navAlgorithms: "Algorithms",
  navDatabases: "Databases & SQL",
  navNetworks: "Networks",
  navCraft: "Software Craft",
  navLearningPath: "Learning Path",
  navQuiz: "Quiz",
  navFavorites: "Favorites",
  navSearch: "Search",
  mainNav: "Main navigation",
  backToTop: "Back to top",
  footerText: "Built for developers. Compare and learn across languages.",
  footerQuiz: "Test your knowledge",
  toggleTheme: "Toggle theme",
  toggleLanguage: "Switch to Hebrew",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  loading: "Loading…",

  // Home
  heroTitleA: "The Ultimate",
  heroTitleB: "Cross-Language",
  heroTitleC: "Reference",
  heroSubtitle:
    "Master new programming languages instantly by comparing syntax, structures, and common operations side by side.",
  heroCompare: "Try the Comparison Tool",
  heroSearch: "Search Operations",
  heroBadge: "Learn by comparing, not by memorizing",
  searchHint: "Search loops, functions, print, def…",
  quickStartTitle: "Start here",
  quickStartSubtitle: "Paths into the site. Pick the one that fits what you need right now, or follow the learning path in order.",
  quickPythonDesc: "Python from zero to expert, foundations first, with exercises.",
  quickEnvironmentsDesc: "Linux, Git, SSH and the tools around your code.",
  quickAutomationDesc: "Scripts that do the repetitive work for you.",
  quickCompareDesc: "The same operation in every language, side by side.",
  featuresTitle: "What you will find here",
  featuresSubtitle: "Everything is built around seeing real code and its real output.",
  supportedLanguages: "Supported Languages",
  supportedSubtitle:
    "Deep dive into the core concepts and syntax of the most popular programming languages.",
  featureCompareTitle: "Side-by-Side Comparison",
  featureCompareDesc: "See how to perform the same operation across all languages at a glance.",
  featureOutputTitle: "Code + Output",
  featureOutputDesc:
    "Every example shows the real output. HTML and CSS render live, other languages show simulated console output.",
  featureStepsTitle: "Step-by-Step",
  featureStepsDesc: "Advanced examples include line-by-line explanations of what the code does and why.",
  featureQuizTitle: "Interactive Quiz",
  featureQuizDesc:
    "Test yourself by predicting code output across languages with instant feedback and scoring.",
  featureProgramsTitle: "Cross-Language Programs",
  featureProgramsDesc: "The same complete program written in every language, with notes on what makes each version unique.",
  featurePythonTitle: "Python Track",
  featurePythonDesc: "Python from zero to expert, foundations first, with lessons and exercises at every level.",
  featureAutomationTitle: "Automation",
  featureAutomationDesc:
    "Practical recipes that save time: rename files, pull data from pages, send reports and schedule tasks.",
  takeQuiz: "Take the Quiz",
  explorePrograms: "Explore Programs",
  startPythonTrack: "Start the Python Track",
  startEnvironments: "Linux & Work Environments",
  startAutomation: "Start automating",

  // Language page
  backHome: "Back to Home",
  contents: "Contents",
  gettingStarted: "Getting Started",
  installSteps: "Install",
  firstProgram: "Your first program",
  runIt: "Run it",
  notes: "Good to know",
  uniqueFeatures: "Unique to",
  uniqueFeaturesSubtitle: "Things this language does in its own special way.",
  outputLabel: "Output",

  // Compare
  compareTitle: "Cross-Language Comparison",
  compareSubtitle:
    "Pick two or three programming languages and one topic. HTML and CSS are not here: they describe structure and appearance, not programs, so there is nothing fair to compare.",
  searchOperations: "Search operations...",
  languagesFilter: "Languages:",
  sideBySide: "Side by side",
  tabView: "Tab view",
  all: "All",
  noOperations: "No operations found.",
  clearFilters: "Clear filters",
  alsoIn: "Also in:",
  notAvailableTitle: "No direct equivalent",
  notAvailableHtml:
    "HTML is a markup language for structure, not a programming language, so this concept does not exist in it.",
  notAvailableCss:
    "CSS is a styling language for appearance, not a programming language, so this concept does not exist in it.",
  notAvailableGeneric:
    "This language handles the idea differently, so there is no one-to-one example here. Check its unique features on the language page.",
  scrollHint: "Scroll sideways to see all languages",
  comparePickLanguages: "Languages to compare",
  compareAddThird: "Add a third language",
  compareRemoveThird: "Remove third language",
  compareSwap: "Swap languages",
  comparePickTopic: "Pick a topic",
  compareTopicSearch: "Search a topic...",
  compareLanguageSlot: "Language",

  // Search
  searchTitle: "Search Operations",
  searchPlaceholder: "Search syntax, functions, descriptions...",
  noResultsFor: "No results found for",
  tryDifferent: "Try different keywords or check out the",
  compareTool: "Compare tool",
  foundResults: "results found",
  matchedCode: "Matched Code",
  searchByConcept: "Search by concept",
  searchByConceptDesc: 'Try "loops", "variables", or "classes"',
  searchBySyntax: "Search by syntax",
  searchBySyntaxDesc: 'Try "print", "console.log", or "def"',
  resultsOperations: "Operations",
  resultsUnique: "Unique Features",
  resultsPrograms: "Cross-Language Programs",
  resultsSyntax: "Syntax Differences",
  resultsPython: "Python Track Lessons",
  resultsAutomation: "Automation",

  // Quiz
  quizTitle: "Code Knowledge Quiz",
  quizSubtitle:
    "Predict code output, identify syntax rules, and test your understanding across programming languages.",
  quizMode: "Quiz Mode",
  quizMixed: "Mixed Languages",
  quizMixedDesc: "Questions from all languages, shuffled together.",
  quizByLanguage: "One Language",
  quizByLanguageDesc: "Focus on a single language.",
  chooseLanguage: "Choose Language",
  chooseDifficulty: "Choose Difficulty",
  difficultyAll: "All Levels",
  difficultyEasy: "Easy",
  difficultyMedium: "Medium",
  difficultyHard: "Hard",
  questionsAvailable: "Questions Available",
  perQuiz: "Per Quiz",
  choicesEach: "Choices Each",
  startQuiz: "Start Quiz",
  noQuestions: "No questions match this combination yet. Try another language or difficulty.",
  quizComplete: "Quiz Complete!",
  excellent: "Excellent work!",
  goodEffort: "Good effort!",
  keepPracticing: "Keep practicing!",
  outOfCorrect: "correct",
  correctAnswerLabel: "Correct:",
  tryAgain: "Try Again",
  newQuiz: "New Quiz",
  questionOf: "Question",
  of: "of",
  pts: "pts",
  correct: "Correct!",
  notQuite: "Not quite.",
  nextQuestion: "Next Question",
  seeResults: "See Results",

  // Programs
  programsTitle: "Cross-Language Programs",
  programsSubtitle:
    "The same complete program, written in every language. Switch tabs to see how each language thinks.",
  uniquenessNote: "What is unique here",
  syntaxDiffsTitle: "Syntax Differences",
  syntaxDiffsSubtitle: "The same idea, spelled differently in each language.",
  syntaxColumn: "Syntax",
  noteColumn: "Note",
  languageColumn: "Language",

  // Python track
  pythonTrackTitle: "Python Track",
  pythonTrackSubtitle:
    "From your first program to expert topics: functions, classes, files, automation, testing and performance, with no gaps and no jumps.",
  pythonReferenceTitle: "Python quick reference: every operation",
  pythonReferenceSubtitle: "The same topics as the lessons, in short form for quick lookup and extra practice. Each example opens with the full learning explanations.",
  environmentsTitle: "Linux & Work Environments",
  environmentsSubtitle:
    "Master the terminal and the tools around your code: Linux, Git, virtual environments and SSH, lesson by lesson.",
  resultsEnvironments: "Linux & Environments",

  // Automation
  automationTitle: "Automation",
  automationSubtitle:
    "Let the computer do the repetitive work: scripts, files, web tasks, scheduling and more, step by step.",
  algorithmsTitle: "Data Structures & Algorithms",
  algorithmsSubtitle:
    "How data is organized and how fast your code really is: Big O, hash tables, trees, graphs and the algorithms every serious programmer knows.",
  databasesTitle: "Databases & SQL",
  databasesSubtitle:
    "Store data properly and ask it questions: tables, JOINs, indexes, transactions, and connecting from Python and Java.",
  networksTitle: "Networks & the Internet",
  networksSubtitle:
    "What really happens between your code and the world: DNS, TCP, HTTP, REST APIs, HTTPS and WebSockets, explained from the wire up.",
  craftTitle: "Software Craft",
  craftSubtitle:
    "Writing code other humans can live with: clean code, SOLID, design patterns, Git in depth, regex, security and systematic debugging.",
  resultsTracks: "Topic Tracks",
  quickAlgorithmsDesc: "Data structures, Big O, trees and graphs.",
  quickDatabasesDesc: "SQL, JOINs, indexes and transactions.",
  quickNetworksDesc: "HTTP, DNS, REST APIs and how the internet works.",
  quickCraftDesc: "Clean code, patterns, Git, security, debugging.",
  quickLearningPathDesc: "A recommended order to learn everything here.",
  learningPathTitle: "Learning Path",
  learningPathSubtitle:
    "A recommended route through everything on this site, in order. Tick off each stage as you finish it; progress is saved on this device.",
  learningPathDone: "stages done",
  learningPathReset: "Reset progress",
  stageLabel: "Stage",
  levelBeginner: "Beginner",
  levelIntermediate: "Intermediate",
  levelAdvanced: "Advanced",
  levelExpert: "Expert",
  lessonLabel: "Lesson",
  exerciseLabel: "Exercise",
  homeLabel: "Home",
  prevLesson: "Previous lesson",
  nextLesson: "Next lesson",
  backToLearningPath: "Back to the learning path",
  prerequisiteLabel: "Before this stage",
  levelSectionLessons: "lessons",
  trackContents: "Lessons in this track",
  startFirstLesson: "Start with lesson 1",
  lessonsInTrack: "lessons",
  courseFromZero: "A course from zero to expert",
  coursePromise:
    "Every lesson explains what each line does and why, name by name, with examples, counter-examples and an exercise. Nothing is left to guess, and you never need to look elsewhere.",
  allLessons: "All lessons",
  allTopics: "All topics",
  letsStart: "Let's start",
  continueWhereLeft: "Continue where you left off",
  lessonShort: "Lesson",
  nextShort: "Next",
  closeLabel: "Close",
  homeSubtitle: "Lessons that explain every line, side-by-side comparison, and a short quiz.",
  currentLessonLabel: "You are here",
  recommendedTracks: "Recommended tracks",
  allLanguagesTitle: "All the languages you can learn",
  homeTitle: "Learn programming languages, and compare them side by side",
  homeSearchHint: "Search a lesson, a function, a topic…",
  startLearning: "Start learning",
  quizButton: "Quiz",
  compareButton: "Compare languages",
  nextStage: "Next up",
  continueLearning: "Continue learning",
  openStage: "Open",
  allStagesDone: "All stages done. Revisit any stage or take the quiz.",

  // Favorites
  favoritesTitle: "My Favorites",
  favoritesSubtitle: "Operations you saved with the heart button, kept on this device.",
  favoritesEmpty: "No favorites yet.",
  favoritesEmptyDesc: "Tap the heart on any operation in a language page or in the comparison to save it here.",
  browseLanguages: "Browse Languages",
  removeFavorite: "Remove from favorites",
  addFavorite: "Add to favorites",
  viewInLanguage: "View in",

  // Code block
  copyCode: "Copy code",
  copiedTitle: "Copied!",
  copiedDesc: "Code copied to clipboard.",
  copyFailedTitle: "Failed to copy",
  copyFailedDesc: "Could not copy text to clipboard.",
  codeLabel: "Code",
  previewLabel: "Preview",
  stepsLabel: "Step-by-Step Explanation",

  // Not found
  notFoundTitle: "404 Page Not Found",
  notFoundDesc: "This page does not exist. Head back home and pick a language.",
} as const;

export type TranslationKey = keyof typeof en;

const he: Record<TranslationKey, string> = {
  navLanguages: "שפות",
  navCompare: "השוואה",
  navPrograms: "תוכניות",
  navPythonTrack: "מסלול פייתון",
  navEnvironments: "לינוקס וכלים",
  navAutomation: "אוטומציות",
  navTracks: "מסלולים",
  navAlgorithms: "אלגוריתמים",
  navDatabases: "מסדי נתונים ו־SQL",
  navNetworks: "רשתות",
  navCraft: "אומנות התוכנה",
  navLearningPath: "מסלול למידה",
  navQuiz: "חידון",
  navFavorites: "מועדפים",
  navSearch: "חיפוש",
  mainNav: "ניווט ראשי",
  backToTop: "חזרה למעלה",
  footerText: "נבנה בשביל מפתחים. משווים ולומדים בין שפות.",
  footerQuiz: "בדקו את הידע שלכם",
  toggleTheme: "החלפת ערכת נושא",
  toggleLanguage: "Switch to English",
  openMenu: "פתיחת תפריט",
  closeMenu: "סגירת תפריט",
  loading: "טוען…",

  heroTitleA: "המדריך השלם",
  heroTitleB: "להשוואה בין",
  heroTitleC: "שפות תכנות",
  heroSubtitle:
    "לומדים שפה חדשה מהר יותר כשמשווים תחביר, מבנים ופעולות נפוצות זה לצד זה.",
  heroCompare: "נסו את כלי ההשוואה",
  heroSearch: "חיפוש פעולות",
  heroBadge: "לומדים מהשוואה, לא משינון",
  searchHint: "חיפוש: לולאות, פונקציות, print, def…",
  quickStartTitle: "מתחילים מכאן",
  quickStartSubtitle: "מסלולים לתוך האתר. בחרו את מה שמתאים למה שאתם צריכים עכשיו, או עקבו אחרי מסלול הלמידה לפי הסדר.",
  quickPythonDesc: "Python מאפס ועד מומחה, יסודות קודם, עם תרגילים.",
  quickEnvironmentsDesc: "לינוקס, Git, SSH והכלים שסביב הקוד.",
  quickAutomationDesc: "סקריפטים שעושים בשבילכם את העבודה החוזרת.",
  quickCompareDesc: "אותה פעולה בכל שפה, זה לצד זה.",
  featuresTitle: "מה מחכה לכם כאן",
  featuresSubtitle: "הכול בנוי סביב קוד אמיתי והפלט האמיתי שלו.",
  supportedLanguages: "השפות הנתמכות",
  supportedSubtitle: "היכרות מעמיקה עם מושגי היסוד והתחביר של שפות התכנות הפופולריות ביותר.",
  featureCompareTitle: "השוואה זה לצד זה",
  featureCompareDesc: "רואים במבט אחד איך מבצעים את אותה פעולה בכל השפות.",
  featureOutputTitle: "קוד + פלט",
  featureOutputDesc:
    "כל דוגמה מציגה את הפלט האמיתי. HTML ו־CSS מוצגים בתצוגה חיה, ובשאר השפות מוצג פלט טרמינל מדומה.",
  featureStepsTitle: "צעד אחר צעד",
  featureStepsDesc: "בדוגמאות המתקדמות יש הסבר שורה אחר שורה: מה הקוד עושה, ולמה.",
  featureQuizTitle: "חידון אינטראקטיבי",
  featureQuizDesc: "מנבאים את הפלט של קוד בשפות שונות ובודקים את עצמכם, עם משוב מיידי וניקוד.",
  featureProgramsTitle: "תוכניות בין שפות",
  featureProgramsDesc: "אותה תוכנית שלמה, כתובה בכל שפה, עם הערות על הייחוד של כל גרסה.",
  featurePythonTitle: "מסלול פייתון",
  featurePythonDesc: "Python מאפס ועד מומחה, קודם יסודות, עם שיעורים ותרגילים בכל רמה.",
  featureAutomationTitle: "אוטומציות",
  featureAutomationDesc:
    "מתכונים מעשיים שחוסכים זמן: שינוי שמות קבצים, שליפת מידע מדפים, שליחת דוחות ותזמון משימות.",
  takeQuiz: "לחידון",
  explorePrograms: "לתוכניות",
  startPythonTrack: "למסלול הפייתון",
  startEnvironments: "ללינוקס ולסביבות עבודה",
  startAutomation: "מתחילים עם אוטומציות",

  backHome: "חזרה לדף הבית",
  contents: "תוכן העניינים",
  gettingStarted: "איך מתחילים",
  installSteps: "התקנה",
  firstProgram: "התוכנית הראשונה שלכם",
  runIt: "הרצה",
  notes: "כדאי לדעת",
  uniqueFeatures: "מה ייחודי ב",
  uniqueFeaturesSubtitle: "הדברים שהשפה הזו עושה בדרך שלה.",
  outputLabel: "פלט",

  compareTitle: "השוואה בין שפות",
  compareSubtitle:
    "בוחרים שתי שפות תכנות או שלוש, ונושא אחד. HTML ו-CSS לא כאן: הן מתארות מבנה ומראה, לא תוכניות, אז אין מה להשוות בהן בצורה הוגנת.",
  searchOperations: "חיפוש פעולות…",
  languagesFilter: "שפות:",
  sideBySide: "זה לצד זה",
  tabView: "לשוניות",
  all: "הכול",
  noOperations: "לא נמצאו פעולות.",
  clearFilters: "ניקוי מסננים",
  alsoIn: "קיים גם ב:",
  notAvailableTitle: "אין מקבילה ישירה",
  notAvailableHtml:
    "HTML היא שפת סימון למבנה, לא שפת תכנות, ולכן המושג הזה לא קיים בה.",
  notAvailableCss:
    "CSS היא שפת עיצוב למראה, לא שפת תכנות, ולכן המושג הזה לא קיים בה.",
  notAvailableGeneric:
    "השפה הזו מטפלת ברעיון בצורה אחרת, ולכן אין כאן דוגמה אחת לאחת. בדקו את הפונקציות הייחודיות שלה בעמוד השפה.",
  scrollHint: "גללו הצידה כדי לראות את כל השפות",
  comparePickLanguages: "שפות להשוואה",
  compareAddThird: "הוספת שפה שלישית",
  compareRemoveThird: "הסרת השפה השלישית",
  compareSwap: "החלפת שפות",
  comparePickTopic: "בחירת נושא",
  compareTopicSearch: "חיפוש נושא…",
  compareLanguageSlot: "שפה",

  searchTitle: "חיפוש פעולות",
  searchPlaceholder: "חיפוש תחביר, פונקציות ותיאורים…",
  noResultsFor: "לא נמצאו תוצאות עבור",
  tryDifferent: "נסו מילות מפתח אחרות או בדקו את",
  compareTool: "כלי ההשוואה",
  foundResults: "תוצאות",
  matchedCode: "התאמה בקוד",
  searchByConcept: "חיפוש לפי מושג",
  searchByConceptDesc: 'נסו "לולאות", "משתנים" או "מחלקות"',
  searchBySyntax: "חיפוש לפי תחביר",
  searchBySyntaxDesc: 'נסו "print", "console.log" או "def"',
  resultsOperations: "פעולות",
  resultsUnique: "פונקציות ייחודיות",
  resultsPrograms: "תוכניות בין שפות",
  resultsSyntax: "הבדלי תחביר",
  resultsPython: "שיעורי מסלול הפייתון",
  resultsAutomation: "אוטומציות",

  quizTitle: "חידון ידע בקוד",
  quizSubtitle: "מנבאים פלט של קוד, מזהים כללי תחביר ובוחנים את ההבנה שלכם בשפות תכנות.",
  quizMode: "מצב חידון",
  quizMixed: "ערבוב שפות",
  quizMixedDesc: "שאלות מכל השפות, מעורבבות יחד.",
  quizByLanguage: "שפה אחת",
  quizByLanguageDesc: "מתמקדים בשפה אחת בלבד.",
  chooseLanguage: "בחירת שפה",
  chooseDifficulty: "בחירת רמת קושי",
  difficultyAll: "כל הרמות",
  difficultyEasy: "קל",
  difficultyMedium: "בינוני",
  difficultyHard: "קשה",
  questionsAvailable: "שאלות זמינות",
  perQuiz: "בכל חידון",
  choicesEach: "אפשרויות לשאלה",
  startQuiz: "התחלת החידון",
  noQuestions: "עדיין אין שאלות שמתאימות לשילוב הזה. נסו שפה או רמת קושי אחרת.",
  quizComplete: "החידון הסתיים!",
  excellent: "עבודה מצוינת!",
  goodEffort: "מאמץ יפה!",
  keepPracticing: "המשיכו להתאמן!",
  outOfCorrect: "תשובות נכונות",
  correctAnswerLabel: "התשובה הנכונה:",
  tryAgain: "ניסיון נוסף",
  newQuiz: "חידון חדש",
  questionOf: "שאלה",
  of: "מתוך",
  pts: "נק׳",
  correct: "נכון!",
  notQuite: "לא בדיוק.",
  nextQuestion: "השאלה הבאה",
  seeResults: "לראות תוצאות",

  programsTitle: "תוכניות בין שפות",
  programsSubtitle: "אותה תוכנית שלמה, כתובה בכל שפה. החליפו לשונית כדי לראות איך כל שפה חושבת.",
  uniquenessNote: "מה ייחודי כאן",
  syntaxDiffsTitle: "הבדלי תחביר",
  syntaxDiffsSubtitle: "אותו רעיון, כתוב אחרת בכל שפה.",
  syntaxColumn: "תחביר",
  noteColumn: "הערה",
  languageColumn: "שפה",

  pythonTrackTitle: "מסלול פייתון",
  pythonTrackSubtitle:
    "מהתוכנית הראשונה ועד נושאי מומחה: פונקציות, מחלקות, קבצים, אוטומציות, בדיקות וביצועים, בלי חוסרים ובלי קפיצות.",
  pythonReferenceTitle: "עיון מהיר בפייתון: כל הפעולות",
  pythonReferenceSubtitle: "אותם נושאים כמו בשיעורים, בצורה קצרה לעיון מהיר ולתרגול נוסף. כל דוגמה נפתחת עם כל שכבות ההסבר הלימודיות.",
  environmentsTitle: "לינוקס וסביבות עבודה",
  environmentsSubtitle:
    "שולטים בטרמינל ובכלים שסביב הקוד: לינוקס, Git, סביבות וירטואליות ו־SSH, שיעור אחרי שיעור.",
  resultsEnvironments: "לינוקס וסביבות עבודה",
  automationTitle: "אוטומציות",
  automationSubtitle:
    "נותנים למחשב לעשות את העבודה החוזרת: סקריפטים, קבצים, משימות ברשת, תזמון ועוד, צעד אחר צעד.",
  algorithmsTitle: "מבני נתונים ואלגוריתמים",
  algorithmsSubtitle:
    "איך נתונים מאורגנים וכמה מהר הקוד שלכם באמת: Big O, טבלאות hash, עצים, גרפים והאלגוריתמים שכל מתכנת רציני מכיר.",
  databasesTitle: "מסדי נתונים ו־SQL",
  databasesSubtitle:
    "שומרים נתונים כמו שצריך ושואלים אותם שאלות: טבלאות, JOIN, אינדקסים, טרנזקציות, וחיבור מ־Python ומ־Java.",
  networksTitle: "רשתות ואינטרנט",
  networksSubtitle:
    "מה באמת קורה בין הקוד שלכם לעולם: DNS, TCP, HTTP, REST API, HTTPS ו־WebSocket, מוסבר מהחוט ומעלה.",
  craftTitle: "אומנות התוכנה",
  craftSubtitle:
    "כותבים קוד שאנשים אחרים יכולים לחיות איתו: קוד נקי, SOLID, תבניות עיצוב, Git לעומק, ביטויים רגולריים, אבטחה ודיבוג שיטתי.",
  resultsTracks: "מסלולי נושאים",
  quickAlgorithmsDesc: "מבני נתונים, Big O, עצים וגרפים.",
  quickDatabasesDesc: "SQL, JOIN, אינדקסים וטרנזקציות.",
  quickNetworksDesc: "HTTP, DNS, REST API ואיך האינטרנט עובד.",
  quickCraftDesc: "קוד נקי, תבניות, Git, אבטחה, דיבוג.",
  quickLearningPathDesc: "סדר מומלץ ללמוד את כל מה שיש כאן.",
  learningPathTitle: "מסלול למידה",
  learningPathSubtitle:
    "מסלול מומלץ דרך כל מה שיש באתר, לפי סדר. סמנו כל שלב כשסיימתם אותו, ההתקדמות נשמרת במכשיר הזה.",
  learningPathDone: "שלבים הושלמו",
  learningPathReset: "איפוס התקדמות",
  stageLabel: "שלב",
  levelBeginner: "מתחילים",
  levelIntermediate: "בינוני",
  levelAdvanced: "מתקדם",
  levelExpert: "מומחה",
  lessonLabel: "שיעור",
  exerciseLabel: "תרגיל",
  homeLabel: "בית",
  prevLesson: "השיעור הקודם",
  nextLesson: "השיעור הבא",
  backToLearningPath: "חזרה למסלול הלמידה",
  prerequisiteLabel: "לפני השלב הזה",
  levelSectionLessons: "שיעורים",
  trackContents: "השיעורים במסלול",
  startFirstLesson: "מתחילים בשיעור 1",
  lessonsInTrack: "שיעורים",
  courseFromZero: "קורס מאפס ועד מומחה",
  coursePromise:
    "בכל שיעור מוסבר מה כל שורה עושה ולמה, שם אחרי שם, עם דוגמאות, דוגמאות נגדיות ותרגיל. שום דבר לא נשאר לניחוש, ולא צריך לחפש בשום מקום אחר.",
  allLessons: "כל השיעורים",
  allTopics: "כל הנושאים",
  letsStart: "בואו נתחיל",
  continueWhereLeft: "המשך מאיפה שהפסקת",
  lessonShort: "שיעור",
  nextShort: "הבא",
  closeLabel: "סגירה",
  homeSubtitle: "שיעורים עם הסבר לכל שורה, השוואה בין שפות וחידון קצר.",
  currentLessonLabel: "אתה כאן",
  recommendedTracks: "מסלולים מומלצים",
  allLanguagesTitle: "כל השפות שאפשר ללמוד",
  homeTitle: "לומדים שפות תכנות, ומשווים ביניהן זה לצד זה",
  homeSearchHint: "חיפוש שיעור, פונקציה, נושא…",
  startLearning: "התחל למידה",
  quizButton: "חידון",
  compareButton: "השוואה בין שפות",
  nextStage: "הבא בתור",
  continueLearning: "ממשיכים ללמוד",
  openStage: "לפתיחה",
  allStagesDone: "כל השלבים הושלמו. אפשר לחזור לכל שלב או לעשות חידון.",

  favoritesTitle: "המועדפים שלי",
  favoritesSubtitle: "פעולות ששמרתם עם כפתור הלב, נשמרות במכשיר הזה.",
  favoritesEmpty: "עדיין אין מועדפים.",
  favoritesEmptyDesc: "לחצו על הלב ליד כל פעולה בעמוד שפה או בהשוואה כדי לשמור אותה כאן.",
  browseLanguages: "לדפדוף בשפות",
  removeFavorite: "הסרה מהמועדפים",
  addFavorite: "הוספה למועדפים",
  viewInLanguage: "לצפייה ב",

  copyCode: "העתקת קוד",
  copiedTitle: "הועתק!",
  copiedDesc: "הקוד הועתק ללוח.",
  copyFailedTitle: "ההעתקה נכשלה",
  copyFailedDesc: "לא הצלחנו להעתיק את הטקסט ללוח.",
  codeLabel: "קוד",
  previewLabel: "תצוגה מקדימה",
  stepsLabel: "הסבר צעד אחר צעד",

  notFoundTitle: "404 העמוד לא נמצא",
  notFoundDesc: "העמוד הזה לא קיים. חזרו לדף הבית ובחרו שפה.",
};

const dictionaries: Record<UiLanguage, Record<TranslationKey, string>> = { en, he };

const CATEGORY_HE: Record<string, string> = {
  Output: "פלט",
  Variables: "משתנים",
  Loops: "לולאות",
  Functions: "פונקציות",
  Conditionals: "תנאים",
  Arrays: "מערכים",
  Strings: "מחרוזות",
  Classes: "מחלקות",
  Advanced: "מתקדם",
  Input: "קלט",
  Files: "קבצים",
  "Error Handling": "טיפול בשגיאות",
  "Sorting & Searching": "מיון וחיפוש",
  "Document Structure": "מבנה המסמך",
  "Text & Headings": "טקסט וכותרות",
  Lists: "רשימות",
  "Links & Media": "קישורים ומדיה",
  "Tables & Data": "טבלאות ונתונים",
  Forms: "טפסים",
  "Semantic Structure & Accessibility": "מבנה סמנטי ונגישות",
  "Styling Hooks": "חיבור לעיצוב",
  "Media & Files": "מדיה וקבצים",
  "Form Validation": "אימות טפסים",
  "Selectors & Basics": "בוררים ויסודות",
  "Variables & Functions": "משתנים ופונקציות CSS",
  "Animation & Transitions": "אנימציה ומעברים",
  "Responsive Design": "עיצוב רספונסיבי",
  "Layout: Flexbox & Grid": "פריסה: Flexbox ו-Grid",
  "Typography & Text": "טיפוגרפיה וטקסט",
  "Interaction States": "מצבי אינטראקציה",
};

export interface LocalizedText {
  en: string;
  he: string;
}

interface I18nContextValue {
  lang: UiLanguage;
  dir: "ltr" | "rtl";
  setLang: (lang: UiLanguage) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
  loc: (text: LocalizedText) => string;
  categoryName: (category: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function readStoredLanguage(): UiLanguage {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY) === "he" ? "he" : "en";
  } catch {
    return "en";
  }
}

export function applyDocumentLanguage(lang: UiLanguage) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<UiLanguage>(() =>
    typeof window === "undefined" ? "en" : readStoredLanguage(),
  );

  useEffect(() => {
    applyDocumentLanguage(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // storage unavailable, language still applies for this session
    }
  }, [lang]);

  const setLang = useCallback((next: UiLanguage) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === "he" ? "en" : "he")),
    [],
  );
  const t = useCallback((key: TranslationKey) => dictionaries[lang][key] ?? en[key], [lang]);
  const loc = useCallback((text: LocalizedText) => text[lang] ?? text.en, [lang]);
  const categoryName = useCallback(
    (category: string) => (lang === "he" ? CATEGORY_HE[category] ?? category : category),
    [lang],
  );

  return (
    <I18nContext.Provider
      value={{ lang, dir: lang === "he" ? "rtl" : "ltr", setLang, toggleLang, t, loc, categoryName }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
