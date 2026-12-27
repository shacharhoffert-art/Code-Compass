export interface Localized { en: string; he: string }
export interface UniqueFeature { langId: string; title: Localized; description: Localized; code: string; output?: string }
export interface CrossProgram { id: string; title: Localized; description: Localized; implementations: { langId: string; code: string; note: Localized }[] }
export interface SyntaxDiff { topic: Localized; rows: { langId: string; syntax: string; note: Localized }[] }
export interface PythonLesson { id: string; title: Localized; level: "intermediate" | "advanced" | "expert"; description: Localized; code: string; output?: string; steps?: Localized[]; exercise: Localized }
export interface GettingStarted { langId: string; install: Localized[]; firstProgram: string; runCommand: string; notes: Localized[] }

export const uniqueFeatures: UniqueFeature[] = [
  // HTML
  {
    langId: "html",
    title: { en: "Semantic elements", he: "אלמנטים סמנטיים" },
    description: {
      en: "What it is: HTML is the language that marks up the content of a page with tags. A semantic element is a tag whose name says what the content means, not how it looks: header is the top banner area, nav is navigation links, main is the one main content of the page, article is a self-contained piece that could stand alone, aside is side content, footer is the closing area. Why it exists: a page built only from generic div boxes looks identical to a human, but a screen reader (software that reads the page aloud for blind users), a search engine, and the next developer see only anonymous boxes and must guess. Without semantics, a screen-reader user cannot jump straight to the main content or skip the menu, and search engines guess worse what the page is about. How to read the code: the header wraps a nav with two links (a href is the address the link leads to). Inside main, the article holds an h1 heading, a time element whose datetime attribute gives the machine-readable date 2026-12-25 while the visible text stays friendly, and a figure that groups an image with its caption; alt is the text read aloud instead of the image and shown if it fails to load. The aside sits beside the article as related material, and the footer closes with small print. Use semantic tags whenever one matches the meaning; keep div and span for pure layout wrappers with no meaning. They do not style anything by themselves, CSS still does the visual work, so semantics is about meaning, never a replacement for design.",
      he: "מה זה: HTML היא השפה שמסמנת את תוכן הדף בתגיות. אלמנט סמנטי הוא תגית שהשם שלה אומר מה משמעות התוכן, לא איך הוא נראה: header הוא אזור הכותרת העליון, nav הוא קישורי ניווט, main הוא התוכן המרכזי היחיד של הדף, article הוא יחידה עצמאית שיכולה לעמוד לבד, aside הוא תוכן צדדי, ו-footer הוא אזור הסיום. למה זה קיים: דף שבנוי רק מקופסאות div גנריות נראה זהה לעין אנושית, אבל קורא מסך (תוכנה שמקריאה את הדף לעיוורים), מנוע חיפוש והמפתח הבא רואים רק קופסאות אנונימיות ונאלצים לנחש. בלי סמנטיקה משתמש קורא מסך לא יכול לקפוץ ישר לתוכן המרכזי או לדלג על התפריט, ומנועי חיפוש מנחשים פחות טוב על מה הדף. איך לקרוא את הקוד: ה-header עוטף nav עם שני קישורים (href היא הכתובת שאליה הקישור מוביל). בתוך main, ה-article מחזיק כותרת h1, אלמנט time שהמאפיין datetime שלו נותן תאריך קריא למכונה, 2026-12-25, כשהטקסט הנראה נשאר ידידותי, ו-figure שמקבץ תמונה עם הכיתוב שלה; alt הוא הטקסט שמוקרא במקום התמונה ומוצג אם היא לא נטענת. ה-aside יושב לצד הכתבה כחומר קשור, וה-footer סוגר באותיות קטנות. השתמשו בתגית סמנטית בכל פעם שיש אחת שמתאימה למשמעות; שמרו div ו-span לעטיפות פריסה בלבד בלי משמעות. הן לא מעצבות כלום בעצמן, CSS עדיין עושה את העבודה הוויזואלית, אז סמנטיקה היא עניין של משמעות, לא תחליף לעיצוב."
    },
    code: `<header>
  <nav><a href="/">Home</a> <a href="/about">About</a></nav>
</header>
<main>
  <article>
    <h1>Why semantics matter</h1>
    <p>Published <time datetime="2026-12-25">25 Dec 2026</time></p>
    <figure>
      <img src="cat.jpg" alt="A cat sleeping">
      <figcaption>Our office cat</figcaption>
    </figure>
  </article>
  <aside><h2>Related</h2><p>More articles...</p></aside>
</main>
<footer><small>&copy; 2026 My Site</small></footer>`
  },
  {
    langId: "html",
    title: { en: "Built-in form validation", he: "ולידציה מובנית בטפסים" },
    description: {
      en: "What it is: a form is the part of a page that collects typed input, and validation means checking that input before accepting it. HTML lets you declare the rules as attributes (settings written inside a tag) and the browser enforces them for free, showing an error message in the user's own language and refusing to submit. Why it exists: without it, every site hand-writes the same JavaScript checks for empty fields and malformed emails, and each one forgets a case. Reading the code line by line: type=email tells the browser the field must look like an email address and also brings up the email keyboard on phones; required means empty is not allowed; placeholder is only a grey hint, not a value. The age field is type=number with min=1 and max=120, so 0 or 500 is rejected. The username uses pattern, a regular expression (a small pattern language for text): [A-Za-z]{3,12} means 3 to 12 English letters and nothing else, and title is the explanation shown when it fails. The password field hides the typing and demands minlength=8. Pressing the button only submits if every rule passes. Use this always as the first line of defense, because it is instant and accessible, but never as the only one: anyone can bypass the browser and send raw data, so the server must check everything again. Do not use pattern for complex rules you cannot explain in the title, users get stuck.",
      he: "מה זה: טופס הוא חלק הדף שאוסף קלט מוקלד, וולידציה היא בדיקת הקלט לפני שמקבלים אותו. HTML מאפשר להצהיר על הכללים כמאפיינים (הגדרות שכתובות בתוך תגית) והדפדפן אוכף אותם בחינם, מציג הודעת שגיאה בשפת המשתמש ומסרב לשלוח. למה זה קיים: בלעדיו כל אתר כותב ידנית ב-JavaScript את אותן בדיקות של שדות ריקים ואימיילים פגומים, וכל אחד שוכח מקרה. קריאת הקוד שורה שורה: type=email אומר לדפדפן שהשדה חייב להיראות כמו כתובת אימייל וגם מעלה מקלדת אימייל בטלפון; required אומר שאסור להשאיר ריק; placeholder הוא רק רמז אפור, לא ערך. שדה הגיל הוא type=number עם min=1 ו-max=120, אז 0 או 500 נדחים. שם המשתמש משתמש ב-pattern, ביטוי רגולרי (שפת תבניות קטנה לטקסט): [A-Za-z]{3,12} פירושו 3 עד 12 אותיות אנגליות ולא יותר, ו-title הוא ההסבר שמוצג כשנכשלים. שדה הסיסמה מסתיר את ההקלדה ודורש minlength=8. לחיצה על הכפתור שולחת רק אם כל הכללים עוברים. השתמשו בזה תמיד כקו הגנה ראשון, כי זה מיידי ונגיש, אבל לעולם לא כיחיד: כל אחד יכול לעקוף את הדפדפן ולשלוח נתונים גולמיים, אז השרת חייב לבדוק הכול שוב. אל תשתמשו ב-pattern לכללים מורכבים שאי אפשר להסביר ב-title, משתמשים נתקעים."
    },
    code: `<form>
  <label>Email
    <input type="email" required placeholder="you@example.com">
  </label>
  <label>Age
    <input type="number" min="1" max="120" required>
  </label>
  <label>Username (3-12 letters)
    <input pattern="[A-Za-z]{3,12}" required
           title="3 to 12 English letters">
  </label>
  <label>Password
    <input type="password" minlength="8" required>
  </label>
  <button>Sign up</button>
</form>`
  },
  {
    langId: "html",
    title: { en: "details, summary and dialog", he: "details, summary ו-dialog" },
    description: {
      en: "What it is: two interactive widgets, meaning ready-made controls the user can open and close, built into HTML itself. details with a summary child is an accordion: only the summary line shows, clicking it reveals the rest, clicking again hides it. dialog is a modal, a box that appears on top of the page and blocks everything behind it until answered. Why they exist: before them, every FAQ accordion and confirmation popup needed custom JavaScript for open/close state, keyboard support and focus management (keeping the Tab key inside the popup, which keyboard and screen-reader users depend on), and most hand-made versions got accessibility wrong. Reading the code: the first block shows the question as summary and hides the answer paragraph until clicked, with zero JavaScript. The dialog has id=confirm so code can find it; inside, a form with method=dialog means pressing either button closes the dialog and records which value was chosen, cancel or ok. The last button is the only JavaScript: onclick runs document.getElementById('confirm').showModal(), which finds that dialog and opens it as a true modal, so Esc closes it and focus is trapped inside automatically. Use details for FAQs and expandable help, dialog for confirmations and focused tasks. Do not use dialog for ordinary page content or for messages the user can ignore, and remember showModal is needed for the blocking behavior; plain show() does not trap focus.",
      he: "מה זה: שני רכיבים אינטראקטיביים, כלומר פקדים מוכנים שהמשתמש יכול לפתוח ולסגור, מובנים ב-HTML עצמו. details עם ילד summary הוא אקורדיון: רק שורת ה-summary נראית, לחיצה חושפת את השאר, לחיצה נוספת מסתירה. dialog הוא חלון מודאלי, קופסה שמופיעה מעל הדף וחוסמת הכול מאחוריה עד שעונים. למה הם קיימים: לפניהם כל אקורדיון שאלות וכל חלון אישור דרשו JavaScript מותאם למצב פתוח/סגור, לתמיכת מקלדת ולניהול פוקוס (שמירת מקש Tab בתוך החלון, שמשתמשי מקלדת וקורא מסך תלויים בה), ורוב הגרסאות הידניות טעו בנגישות. קריאת הקוד: הבלוק הראשון מציג את השאלה כ-summary ומסתיר את פסקת התשובה עד לחיצה, בלי שורת JavaScript. ל-dialog יש id=confirm כדי שקוד ימצא אותו; בפנים, form עם method=dialog אומר שלחיצה על כל כפתור סוגרת את החלון ורושמת איזה ערך נבחר, cancel או ok. הכפתור האחרון הוא ה-JavaScript היחיד: onclick מריץ document.getElementById('confirm').showModal(), שמוצא את החלון ופותח אותו כמודאלי אמיתי, כך ש-Esc סוגר והפוקוס נכלא בפנים אוטומטית. השתמשו ב-details לשאלות נפוצות ולעזרה מתרחבת, וב-dialog לאישורים ולמשימות ממוקדות. אל תשתמשו ב-dialog לתוכן דף רגיל או להודעות שאפשר להתעלם מהן, וזכרו ש-showModal נדרש להתנהגות החוסמת; show() רגיל לא כולא פוקוס."
    },
    code: `<details>
  <summary>How do I reset my password?</summary>
  <p>Click "Forgot password" on the login page.</p>
</details>

<dialog id="confirm">
  <p>Delete this item?</p>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="ok">Delete</button>
  </form>
</dialog>
<button onclick="document.getElementById('confirm').showModal()">
  Delete
</button>`
  },
  // CSS
  {
    langId: "css",
    title: { en: "Flexbox and Grid layout", he: "פריסת Flexbox ו-Grid" },
    description: {
      en: "What it is: CSS is the language that styles a page, and layout means deciding where boxes sit and how big they are. Flexbox and Grid are its two modern layout systems. Flexbox arranges items along one direction, a row or a column, and shares out leftover space. Grid arranges in rows and columns at the same time, like a table you design. Why they exist: before them, layouts were built with floats and tables, hacks meant for other purposes, and simple things like centering a box or equal-height columns were painful and broke on different screen sizes. Reading the code: .toolbar selects elements with class toolbar; display:flex turns it into a flex container, justify-content:space-between pushes the first item to the start, the last to the end and spreads the rest, align-items:center centers them vertically, and gap adds space between items without margins. The .page block uses display:grid with grid-template-columns:240px 1fr, meaning a fixed 240-pixel sidebar column and one fraction (1fr) of all remaining width for the rest. grid-template-areas draws the map in text: sidebar spans both rows on the left, main top-right, footer bottom-right, and the last three rules assign each element to its named area. Use Flexbox for toolbars, menus and centering in one line; use Grid for whole-page skeletons and card galleries in two dimensions. Do not force Grid onto a simple row or Flexbox onto a full page grid, each fights you outside its dimension.",
      he: "מה זה: CSS היא השפה שמעצבת דף, ופריסה היא ההחלטה איפה קופסאות יושבות ומה גודלן. Flexbox ו-Grid הן שתי מערכות הפריסה המודרניות שלה. Flexbox מסדר פריטים בכיוון אחד, שורה או עמודה, ומחלק את המקום שנשאר. Grid מסדר בשורות ובעמודות בו זמנית, כמו טבלה שמתכננים. למה הן קיימות: לפניהן פריסות נבנו עם floats וטבלאות, האקים שנועדו לדברים אחרים, ודברים פשוטים כמו מרכוז קופסה או עמודות בגובה שווה היו כואבים ונשברו בגדלי מסך שונים. קריאת הקוד: .toolbar בוחר אלמנטים עם class בשם toolbar; display:flex הופך אותו למכולת flex, justify-content:space-between דוחף את הפריט הראשון להתחלה, האחרון לסוף ומפזר את השאר, align-items:center ממרכז אותם אנכית, ו-gap מוסיף רווח בין פריטים בלי שוליים. בלוק .page משתמש ב-display:grid עם grid-template-columns:240px 1fr, כלומר עמודת סרגל צד קבועה של 240 פיקסלים ושבר אחד (1fr) מכל הרוחב שנותר לשאר. grid-template-areas מצייר את המפה בטקסט: sidebar תופס את שתי השורות משמאל, main למעלה מימין, footer למטה מימין, ושלושת הכללים האחרונים משייכים כל אלמנט לאזור בשמו. השתמשו ב-Flexbox לסרגלי כלים, לתפריטים ולמרכוז בשורה אחת; ב-Grid לשלד דף שלם ולגלריות כרטיסים בשני ממדים. אל תכפו Grid על שורה פשוטה או Flexbox על גריד דף מלא, כל אחד נלחם בכם מחוץ לממד שלו."
    },
    code: `.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.page {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-areas:
    "sidebar main"
    "sidebar footer";
  gap: 1rem;
}
.sidebar { grid-area: sidebar; }
main     { grid-area: main; }
footer   { grid-area: footer; }`
  },
  {
    langId: "css",
    title: { en: "Custom properties (variables)", he: "משתני CSS" },
    description: {
      en: "What it is: a CSS custom property, usually called a CSS variable, is a named value you define once, like --brand: #e65923, and reuse everywhere with var(--brand). Unlike variables in programming languages, these are live: the browser resolves them at use time, and they inherit, meaning a value set on a parent element flows down to its children unless overridden. Why they exist: without them, a brand color repeated in fifty rules must be edited in fifty places, and a dark theme means duplicating the whole stylesheet. Reading the code: :root means the top element of the page, so the four variables defined there are available everywhere: brand orange, background, text color and corner radius. The @media block is a conditional rule: when the operating system is in dark mode (prefers-color-scheme: dark), only --bg and --text are redefined, and every rule using them flips automatically. The .card rule consumes the variables, and padding: calc(var(--radius) * 1.5) shows calc(), CSS arithmetic, computing 18px from the 12px radius, so changing the radius rescales the padding too. The button inside a card uses the brand color. Use variables for colors, spacing scales, fonts and anything a theme might change. Do not use them for one-off values used once, that only adds indirection, and remember a variable holds a raw value, so var(--radius) * 1.5 outside calc() is invalid.",
      he: "מה זה: מאפיין מותאם של CSS, בדרך כלל נקרא משתנה CSS, הוא ערך בעל שם שמגדירים פעם אחת, כמו --brand: #e65923, ומשתמשים בו שוב בכל מקום עם var(--brand). בניגוד למשתנים בשפות תכנות, אלה חיים: הדפדפן מחשב אותם בזמן השימוש, והם עוברים בירושה, כלומר ערך שנקבע באלמנט אב זורם לילדיו אלא אם נדרס. למה הם קיימים: בלעדיהם צבע מותג שחוזר בחמישים כללים צריך עריכה בחמישים מקומות, וערכת נושא כהה פירושה שכפול כל גיליון הסגנונות. קריאת הקוד: :root הוא האלמנט העליון של הדף, אז ארבעת המשתנים שמוגדרים שם זמינים בכל מקום: כתום המותג, רקע, צבע טקסט ורדיוס פינות. בלוק @media הוא כלל מותנה: כשמערכת ההפעלה במצב כהה (prefers-color-scheme: dark), רק --bg ו---text מוגדרים מחדש, וכל כלל שמשתמש בהם מתהפך אוטומטית. כלל .card צורך את המשתנים, ו-padding: calc(var(--radius) * 1.5) מראה את calc(), חשבון בתוך CSS, שמחשב 18px מהרדיוס 12px, כך ששינוי הרדיוס משנה גם את הריפוד. הכפתור בתוך כרטיס משתמש בצבע המותג. השתמשו במשתנים לצבעים, לסולמות ריווח, לגופנים ולכל מה שערכת נושא עשויה לשנות. אל תשתמשו בהם לערכים חד פעמיים, זה רק מוסיף עקיפות, וזכרו שמשתנה מחזיק ערך גולמי, אז var(--radius) * 1.5 מחוץ ל-calc() אינו תקין."
    },
    code: `:root {
  --brand: #e65923;
  --bg: #ffffff;
  --text: #1a1a2e;
  --radius: 12px;
}
@media (prefers-color-scheme: dark) {
  :root { --bg: #12121f; --text: #f2f2f7; }
}
.card {
  background: var(--bg);
  color: var(--text);
  border-radius: var(--radius);
  padding: calc(var(--radius) * 1.5);
}
.card button { background: var(--brand); color: white; }`
  },
  {
    langId: "css",
    title: { en: "Container queries and animations", he: "שאילתות קונטיינר ואנימציות" },
    description: {
      en: "What it is: a media query applies CSS only when a condition about the whole window holds, for example window narrower than 600px. A container query applies CSS based on the size of one component's own box, so the same card can be compact in a narrow sidebar and wide in the main area, on the very same screen. An animation here means CSS keyframes: you describe the start and end states and the browser fills in the frames between. Why container queries exist: with media queries alone, a reusable component cannot know how much room it actually got, so designs break when the component is moved. Reading the code: .card-wrap declares container-type:inline-size, marking itself as a measurable container. The card starts as a one-column grid; @container (min-width:480px) says when the container is at least 480px wide, switch the card to two columns, 160px plus the rest. Then @keyframes fade-up defines from (invisible, pushed 12px down) to (fully visible, natural place), and animation runs it over 0.4 seconds with ease-out (fast start, gentle landing) and both (keep the end state). The hover rule lifts the card 4px with a 0.2s transition, a smooth change between two states. Use container queries for reusable components, media queries for whole-page breakpoints, and animate transform and opacity, which browsers can do cheaply; animating width or top forces layout work every frame and stutters.",
      he: "מה זה: שאילתת מדיה מפעילה CSS רק כשתנאי על כל החלון מתקיים, למשל חלון צר מ-600px. שאילתת קונטיינר מפעילה CSS לפי גודל הקופסה של רכיב אחד, כך שאותו כרטיס יכול להיות קומפקטי בסרגל צד צר ורחב באזור המרכזי, באותו מסך ממש. אנימציה כאן היא keyframes של CSS: מתארים מצב התחלה ומצב סוף והדפדפן ממלא את הפריימים ביניהם. למה שאילתות קונטיינר קיימות: עם שאילתות מדיה בלבד רכיב לשימוש חוזר לא יכול לדעת כמה מקום באמת קיבל, אז עיצובים נשברים כשמזיזים את הרכיב. קריאת הקוד: .card-wrap מצהיר container-type:inline-size ומסמן את עצמו כקונטיינר מדיד. הכרטיס מתחיל כגריד בעמודה אחת; @container (min-width:480px) אומר כשהקונטיינר ברוחב 480px לפחות, עבור את הכרטיס לשתי עמודות, 160px והשאר. אז @keyframes fade-up מגדיר from (בלתי נראה, דחוף 12px למטה) עד to (נראה לגמרי, במקום הטבעי), ו-animation מריץ זאת ב-0.4 שניות עם ease-out (התחלה מהירה, נחיתה רכה) ו-both (שמירת מצב הסוף). כלל ה-hover מרים את הכרטיס 4px עם transition של 0.2 שניות, שינוי חלק בין שני מצבים. השתמשו בשאילתות קונטיינר לרכיבים לשימוש חוזר, בשאילתות מדיה לנקודות שבירה של כל הדף, והנפישו transform ו-opacity שהדפדפן עושה בזול; הנפשת width או top מכריחה חישובי פריסה בכל פריים ומגמגמת."
    },
    code: `.card-wrap { container-type: inline-size; }

.card { display: grid; gap: 0.5rem; }
@container (min-width: 480px) {
  .card { grid-template-columns: 160px 1fr; }
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}
.card { animation: fade-up 0.4s ease-out both; }
.card:hover { transform: translateY(-4px); transition: transform 0.2s; }`
  },
  // Python
  {
    langId: "python",
    title: { en: "List, dict and set comprehensions", he: "Comprehensions לרשימות, מילונים וקבוצות" },
    description: {
      en: "What it is: a comprehension is a compact expression that builds a new collection by walking an existing one. A collection is a container of values: a list keeps order, a dict maps keys to values, a set keeps unique values only. Why it exists: the alternative is boilerplate, creating an empty list, looping, testing, appending, repeated everywhere; the comprehension states the result directly: what to keep, where it comes from, and optionally which items pass a filter. Reading the code: prices is a dict of fruit to price. In cheap, prices.items() yields (name, price) pairs one by one; the for part unpacks each pair into name and p, the if p < 5 filter keeps apple (3) and banana (2) and drops mango (7) and kiwi (5, not under 5), and the expression before for, just name, is what lands in the list. doubled uses braces with name: p*2, so it builds a dict with every price doubled. lengths uses braces without a colon, so it is a set of name lengths: apple 5, banana 6, mango 5, kiwi 4, duplicates collapse to {4, 5, 6}. total passes a generator expression (parentheses, no brackets) into sum: values are produced one at a time and never stored as a list, which saves memory on big data. Use comprehensions when the transformation fits one readable line; switch to a normal loop when there are several steps, side effects like printing, or nested conditions, because a clever one-liner nobody can read is worse than five clear lines.",
      he: "מה זה: comprehension הוא ביטוי קומפקטי שבונה אוסף חדש תוך מעבר על אוסף קיים. אוסף הוא מכולה של ערכים: רשימה שומרת סדר, מילון ממפה מפתחות לערכים, וקבוצה שומרת רק ערכים ייחודיים. למה זה קיים: החלופה היא קוד חוזר, יצירת רשימה ריקה, לולאה, בדיקה, הוספה, שוב ושוב בכל מקום; ה-comprehension מצהיר על התוצאה ישירות: מה לשמור, מאיפה זה בא, ואופציונלית אילו פריטים עוברים סינון. קריאת הקוד: prices הוא מילון של פרי למחיר. ב-cheap, הביטוי prices.items() מוסר זוגות (שם, מחיר) אחד אחד; חלק ה-for מפרק כל זוג ל-name ול-p, הסינון if p < 5 משאיר תפוח (3) ובננה (2) וזורק מנגו (7) וקיווי (5, לא מתחת ל-5), והביטוי שלפני ה-for, פשוט name, הוא מה שנוחת ברשימה. doubled משתמש בסוגריים מסולסלים עם name: p*2, אז הוא בונה מילון עם כל מחיר מוכפל. lengths משתמש בסוגריים מסולסלים בלי נקודתיים, אז זו קבוצה של אורכי שמות: apple הוא 5, banana הוא 6, mango הוא 5, kiwi הוא 4, וכפילויות מתכווצות ל-{4, 5, 6}. total מעביר ביטוי גנרטור (סוגריים עגולים, בלי מרובעים) לתוך sum: הערכים נוצרים אחד אחד ולעולם לא נשמרים כרשימה, מה שחוסך זיכרון בנתונים גדולים. השתמשו ב-comprehensions כשההמרה נכנסת בשורה קריאה אחת; עברו ללולאה רגילה כשיש כמה צעדים, תופעות לוואי כמו הדפסה, או תנאים מקוננים, כי שורה חכמה שאיש לא קורא גרועה מחמש שורות ברורות."
    },
    code: `prices = {"apple": 3, "banana": 2, "mango": 7, "kiwi": 5}

cheap = [name for name, p in prices.items() if p < 5]
doubled = {name: p * 2 for name, p in prices.items()}
lengths = {len(name) for name in prices}
total = sum(p for p in prices.values())  # generator, no list built

print(cheap)
print(doubled)
print(sorted(lengths), total)`,
    output: `['apple', 'banana']
{'apple': 6, 'banana': 4, 'mango': 14, 'kiwi': 10}
[4, 5, 6] 17`
  },
  {
    langId: "python",
    title: { en: "Decorators", he: "דקורטורים" },
    description: {
      en: "What it is: in Python a function is a value, so it can be passed into another function and returned from one. A decorator uses that: it receives a function, wraps it in a new function that adds behavior before or after the original runs, and returns the wrapper. Writing @timed above a function means total = timed(total). Why it exists: cross-cutting concerns, behavior needed by many functions such as timing, caching, retrying or permission checks, would otherwise be copy-pasted into every function and mixed with its real job. Reading the code: timed(fn) receives the original function. Inside, wrapper(*args, **kwargs) accepts any positional arguments (args, a tuple) and any keyword arguments (kwargs, a dict), so it can wrap any function signature. It records start with time.perf_counter(), a precise clock for measuring durations, calls fn with the same arguments, prints the elapsed time formatted to 4 decimal places, and returns the real result unchanged, which is essential: forgetting return would silently turn every result into None. @wraps(fn) copies the original name and documentation onto wrapper, so total.__name__ stays total instead of wrapper. Then @timed decorates total, and print(total(1_000_000)) runs the wrapper, which times sum(range(1000000)) and prints both lines of output. Use decorators for reusable wrapping behavior; do not use one when the added behavior is needed in only one place or when it hides surprising side effects, because the call site no longer shows everything that happens.",
      he: "מה זה: ב-Python פונקציה היא ערך, אז אפשר להעביר אותה לפונקציה אחרת ולהחזיר אותה מפונקציה. דקורטור מנצל זאת: הוא מקבל פונקציה, עוטף אותה בפונקציה חדשה שמוסיפה התנהגות לפני או אחרי שהמקורית רצה, ומחזיר את העוטפת. כתיבת @timed מעל פונקציה פירושה total = timed(total). למה זה קיים: התנהגות חוצת פונקציות, כמו מדידת זמן, מטמון, ניסיון חוזר או בדיקת הרשאות, אחרת הייתה מועתקת לכל פונקציה ומתערבבת בעבודה האמיתית שלה. קריאת הקוד: timed(fn) מקבל את הפונקציה המקורית. בפנים, wrapper(*args, **kwargs) מקבל כל ארגומנטים לפי מיקום (args, טאפל) וכל ארגומנטים בשם (kwargs, מילון), אז היא יכולה לעטוף כל חתימת פונקציה. היא רושמת start עם time.perf_counter(), שעון מדויק למדידת משכים, קוראת ל-fn עם אותם ארגומנטים, מדפיסה את הזמן שחלף מעוצב ל-4 ספרות אחרי הנקודה, ומחזירה את התוצאה האמיתית בלי שינוי, וזה חיוני: שכחת return הייתה הופכת בשקט כל תוצאה ל-None. הביטוי @wraps(fn) מעתיק את השם והתיעוד המקוריים על wrapper, כך ש-total.__name__ נשאר total ולא wrapper. אז @timed מקשט את total, ו-print(total(1_000_000)) מריץ את העוטפת, שמודדת את sum(range(1000000)) ומדפיסה את שתי שורות הפלט. השתמשו בדקורטורים להתנהגות עוטפת לשימוש חוזר; אל תשתמשו כשצריך את התוספת במקום אחד בלבד או כשהיא מסתירה תופעות לוואי מפתיעות, כי מקום הקריאה כבר לא מראה הכול."
    },
    code: `import time
from functools import wraps

def timed(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        print(f"{fn.__name__} took {time.perf_counter() - start:.4f}s")
        return result
    return wrapper

@timed
def total(n):
    return sum(range(n))

print(total(1_000_000))`,
    output: `total took 0.0123s
499999500000`
  },
  {
    langId: "python",
    title: { en: "Generators and context managers", he: "גנרטורים ומנהלי הקשר" },
    description: {
      en: "Two ideas share this example because both are about pausing and resuming. First, a generator: a normal function runs to completion and returns one value; a function containing yield is a generator function, and calling it runs nothing at all, it returns a generator object that remembers where it stopped. Each next() runs the body until a yield, hands that value out and freezes there with local variables kept; the next call resumes right after that yield. An iterator is anything you can pull values from one by one like this, and StopIteration is the internal signal that it is finished. Trace: countdown(5) yields 5, then n becomes 4, yields 4, and so on; list(...) keeps pulling until the while condition fails, giving [5, 4, 3, 2, 1]. The sum line squares 1..100 through a generator expression, never building the list, so huge or even endless sequences cost almost no memory; without generators you would build the whole list first or hand-write a stateful class. Second, a context manager: the with statement guarantees setup and cleanup around a block, even if an exception (a runtime error that jumps out of the block) occurs. @contextmanager turns a generator function into one: code before yield is setup, the with block runs at the yield, code after is cleanup. So with tag(p) prints the opening tag, then hello, then the closing tag, in that order, and the closing print would still run if hello raised. Use generators for lazy sequences and streaming data, with for files, locks and connections that must be released; do not use a generator when you need random access by index or to iterate twice, it is exhausted after one pass.",
      he: "שני רעיונות חולקים את הדוגמה כי שניהם עוסקים בעצירה והמשך. ראשון, גנרטור: פונקציה רגילה רצה עד הסוף ומחזירה ערך אחד; פונקציה שמכילה yield היא פונקציית גנרטור, וקריאה לה לא מריצה כלום, היא מחזירה אובייקט גנרטור שזוכר איפה עצר. כל next() מריץ את הגוף עד yield, מוסר את הערך וקופא שם כשהמשתנים המקומיים שמורים; הקריאה הבאה ממשיכה בדיוק אחרי אותו yield. איטרטור הוא כל דבר שאפשר למשוך ממנו ערכים אחד אחד כך, ו-StopIteration הוא האות הפנימי שנגמר. מעקב: countdown(5) מוסר 5, אז n נעשה 4, מוסר 4, וכן הלאה; list(...) ממשיך למשוך עד שתנאי ה-while נכשל, ונותן [5, 4, 3, 2, 1]. שורת ה-sum מעלה בריבוע את 1 עד 100 דרך ביטוי גנרטור, בלי לבנות את הרשימה, כך שרצפים ענקיים או אפילו אינסופיים כמעט לא עולים בזיכרון; בלי גנרטורים הייתם בונים את כל הרשימה קודם או כותבים ידנית מחלקה עם מצב. שני, מנהל הקשר: פקודת with מבטיחה הכנה וניקוי סביב בלוק, גם אם מתרחשת חריגה (שגיאת ריצה שקופצת החוצה מהבלוק). הדקורטור @contextmanager הופך פונקציית גנרטור לכזה: קוד לפני yield הוא הכנה, בלוק ה-with רץ ב-yield, קוד אחרי הוא ניקוי. אז with tag(p) מדפיס תג פותח, אז hello, אז תג סוגר, בסדר הזה, וההדפסה הסוגרת הייתה רצה גם אם hello היה זורק שגיאה. השתמשו בגנרטורים לרצפים עצלים ולנתונים זורמים, ב-with לקבצים, מנעולים וחיבורים שחייבים להשתחרר; אל תשתמשו בגנרטור כשצריך גישה לפי אינדקס או מעבר פעמיים, הוא מתרוקן אחרי מעבר אחד."
    },
    code: `from contextlib import contextmanager

def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(5)))
print(sum(x * x for x in countdown(100)))  # lazy, no big list

@contextmanager
def tag(name):
    print(f"<{name}>")
    yield
    print(f"</{name}>")

with tag("p"):
    print("hello")`,
    output: `[5, 4, 3, 2, 1]
338350
<p>
hello
</p>`
  },
  // JavaScript
  {
    langId: "javascript",
    title: { en: "Destructuring and spread", he: "פירוק ופיזור (destructuring ו-spread)" },
    description: {
      en: "What it is: destructuring is unpacking syntax: instead of writing user.name, user.age one by one, you declare variables shaped like the object or array and JavaScript fills them. Spread, the three dots, does the opposite direction: it unpacks a collection into a new one, copying its items. Why they exist: modern JavaScript constantly extracts a few fields from objects (props, API responses) and updates state immutably, meaning creating a changed copy instead of mutating the original, which frameworks like React rely on to detect changes. Without these, both jobs are verbose and mutation bugs creep in. Reading the code: const { name, age, role = guest } = user pulls name Dana and age 28 out by matching property names; role does not exist on user, so the default guest is used. The array line takes first=10, skips 20 with the empty slot, third=30, and ...rest collects everything left, [40, 50]. Then { ...user, age: 29 } copies all of user into a new object and then overwrites age, so updated.age is 29 while user.age stays 28, exactly what the output proves. The last line merges two arrays into [1, 2, 3, 4]. Use destructuring when you need several fields, spread for copies and merges; beware the copy is shallow, nested objects are still shared, so changing updated.address.city would also change the original. Do not destructure deeply nested paths blindly, a missing middle value throws an error.",
      he: "מה זה: פירוק (destructuring) הוא תחביר חילוץ: במקום לכתוב user.name, user.age אחד אחד, מצהירים משתנים בצורת האובייקט או המערך ו-JavaScript ממלא אותם. פיזור (spread), שלוש הנקודות, עושה את הכיוון ההפוך: הוא פורק אוסף לתוך אוסף חדש ומעתיק את פריטיו. למה הם קיימים: JavaScript מודרני כל הזמן שולף כמה שדות מאובייקטים (props, תשובות API) ומעדכן state בלי לשנות מקור, כלומר יוצר עותק שונה במקום לשנות את המקורי, שעל זה מסגרות כמו React מסתמכות לזיהוי שינויים. בלעדיהם שתי המשימות מילוליות ובאגי שינוי מתגנבים. קריאת הקוד: const { name, age, role = guest } = user שולף name שהוא Dana ו-age שהוא 28 לפי התאמת שמות מאפיינים; role לא קיים על user, אז ברירת המחדל guest בשימוש. שורת המערך לוקחת first=10, מדלגת על 20 עם המקום הריק, third=30, ו-...rest אוסף את כל השאר, [40, 50]. אז { ...user, age: 29 } מעתיק את כל user לאובייקט חדש ואז דורס את age, כך ש-updated.age הוא 29 בזמן ש-user.age נשאר 28, בדיוק מה שהפלט מוכיח. השורה האחרונה ממזגת שני מערכים ל-[1, 2, 3, 4]. השתמשו בפירוק כשצריך כמה שדות, בפיזור להעתקות ומיזוגים; שימו לב שההעתקה שטחית, אובייקטים מקוננים עדיין משותפים, אז שינוי updated.address.city ישנה גם את המקורי. אל תפרקו נתיבים מקוננים עמוק בעיוורון, ערך אמצעי חסר זורק שגיאה."
    },
    code: `const user = { name: "Dana", age: 28, city: "Haifa" };
const { name, age, role = "guest" } = user;
console.log(name, age, role);

const [first, , third, ...rest] = [10, 20, 30, 40, 50];
console.log(first, third, rest);

const updated = { ...user, age: 29 };   // copy, original untouched
const merged = [...[1, 2], ...[3, 4]];
console.log(updated.age, user.age, merged);`,
    output: `Dana 28 guest
10 30 [ 40, 50 ]
29 28 [ 1, 2, 3, 4 ]`
  },
  {
    langId: "javascript",
    title: { en: "Closures", he: "סגירות (closures)" },
    description: {
      en: "What it is: a closure is a function bundled together with the variables that existed where it was created. Scope means the region of code where a variable is visible. Normally local variables die when their function returns; a closure keeps them alive as long as the inner function exists, and only that inner function can reach them. Why it exists: it gives JavaScript private state without classes, and lets you manufacture specialized functions. Without closures, a counter would need a global variable anyone can corrupt, or a class. Reading the code: makeCounter(10) creates a fresh count variable set to 10 and returns an object of three arrow functions (short function syntax, x => x+1) that all close over that same count. inc uses ++count, add one first then return it; value just reads it. Calling makeCounter() again creates a second, independent count starting at 0, which is why after a.inc() twice and b.inc() once the output is 12 and 1: the counters share nothing. The last lines show currying, turning a two-argument function into a chain of one-argument functions: add(5) returns a function that remembers x=5, and calling it with 3 gives 8. Use closures for private state, factories, event handlers that remember their context, and currying; be careful in loops and long-lived handlers, because a closure keeps everything it captured in memory, which can leak if it captures something huge.",
      he: "מה זה: סגירה (closure) היא פונקציה ארוזה יחד עם המשתנים שהתקיימו במקום שבו נוצרה. סקופ הוא אזור הקוד שבו משתנה נראה. בדרך כלל משתנים מקומיים מתים כשהפונקציה שלהם חוזרת; סגירה משאירה אותם חיים כל עוד הפונקציה הפנימית קיימת, ורק היא יכולה להגיע אליהם. למה זה קיים: זה נותן ל-JavaScript מצב פרטי בלי מחלקות, ומאפשר לייצר פונקציות מתמחות. בלי סגירות מונה היה צריך משתנה גלובלי שכל אחד יכול להשחית, או מחלקה. קריאת הקוד: makeCounter(10) יוצר משתנה count חדש עם 10 ומחזיר אובייקט של שלוש פונקציות חץ (תחביר פונקציה קצר, x => x+1) שכולן סוגרות על אותו count. inc משתמש ב-++count, הוסף אחד קודם ואז החזר; value רק קורא. קריאה נוספת ל-makeCounter() יוצרת count שני ועצמאי שמתחיל ב-0, ולכן אחרי a.inc() פעמיים ו-b.inc() פעם הפלט הוא 12 ו-1: המונים לא חולקים כלום. השורות האחרונות מראות currying, הפיכת פונקציה של שני ארגומנטים לשרשרת של פונקציות ארגומנט אחד: add(5) מחזיר פונקציה שזוכרת x=5, וקריאה לה עם 3 נותנת 8. השתמשו בסגירות למצב פרטי, לפונקציות יוצרות, למטפלי אירועים שזוכרים הקשר ול-currying; היזהרו בלולאות ובמטפלים ארוכי חיים, כי סגירה שומרת בזיכרון כל מה שלכדה, וזה עלול לדלוף אם לכדה משהו ענק."
    },
    code: `function makeCounter(start = 0) {
  let count = start;              // private, only reachable via closures
  return {
    inc: () => ++count,
    dec: () => --count,
    value: () => count,
  };
}

const a = makeCounter(10);
const b = makeCounter();
a.inc(); a.inc(); b.inc();
console.log(a.value(), b.value());  // independent counters

const add = x => y => x + y;       // currying
console.log(add(5)(3));`,
    output: `12 1
8`
  },
  {
    langId: "javascript",
    title: { en: "Promises and async/await", he: "Promises ו-async/await" },
    description: {
      en: "What it is: JavaScript runs on a single thread, one line at a time, so waiting for a network or timer must not freeze the page. A Promise is an object representing a value that is not ready yet: it will later resolve (succeed with a value) or reject (fail with an error). An async function always returns a Promise, and await inside it pauses only that function until the Promise settles, while the rest of the program keeps running. Why it exists: the older style was callbacks nested inside callbacks, unreadable and error-prone; async/await lets asynchronous code read top to bottom like ordinary code. Reading the code: delay(ms) wraps setTimeout in a Promise that resolves after ms milliseconds; the r parameter is the resolve function handed to us. loadUser is async: it awaits 50ms, then either throws an Error for a bad id, which automatically rejects its Promise, or returns the user object, which resolves it. In main, Promise.all starts loadUser(1) and loadUser(2) together and awaits both, so they overlap instead of queueing; destructuring [a, b] names the two results, and the first output line prints Dana and 2. Then await loadUser(-1) throws, execution jumps to catch, and err.message prints caught: bad id. Use async/await for I/O, meaning input/output like network and files; use Promise.all when independent operations can run together, sequential awaits when each needs the previous result. Never forget await, without it you hold a Promise object, not the value, and unhandled rejections can crash Node.",
      he: "מה זה: JavaScript רץ בחוט אחד, שורה אחת בכל פעם, אז המתנה לרשת או לטיימר אסור שתקפיא את הדף. Promise הוא אובייקט שמייצג ערך שעוד לא מוכן: בהמשך הוא יתממש (resolve, יצליח עם ערך) או יידחה (reject, ייכשל עם שגיאה). פונקציית async תמיד מחזירה Promise, ו-await בתוכה עוצר רק את הפונקציה הזו עד שה-Promise מתיישב, בזמן ששאר התוכנית ממשיכה. למה זה קיים: הסגנון הישן היה callbacks מקוננים בתוך callbacks, לא קריא ומועד לשגיאות; async/await מאפשר לקוד אסינכרוני להיקרא מלמעלה למטה כמו קוד רגיל. קריאת הקוד: delay(ms) עוטף את setTimeout ב-Promise שמתממש אחרי ms אלפיות שנייה; הפרמטר r הוא פונקציית ה-resolve שנמסרת לנו. loadUser היא async: היא ממתינה 50ms, אז או זורקת Error על id רע, מה שדוחה אוטומטית את ה-Promise שלה, או מחזירה את אובייקט המשתמש, מה שמממש אותו. ב-main, הביטוי Promise.all מפעיל את loadUser(1) ואת loadUser(2) יחד וממתין לשניהם, כך שהם חופפים במקום להמתין בתור; הפירוק [a, b] נותן שמות לשתי התוצאות, ושורת הפלט הראשונה מדפיסה Dana ו-2. אז await loadUser(-1) זורק, הביצוע קופץ ל-catch, ו-err.message מדפיס caught: bad id. השתמשו ב-async/await לקלט/פלט כמו רשת וקבצים; ב-Promise.all כשפעולות עצמאיות יכולות לרוץ יחד, ב-await רציף כשכל אחת צריכה את תוצאת הקודמת. לעולם אל תשכחו await, בלעדיו מחזיקים אובייקט Promise ולא את הערך, ודחיות לא מטופלות יכולות להקריס את Node."
    },
    code: `const delay = ms => new Promise(r => setTimeout(r, ms));

async function loadUser(id) {
  await delay(50);
  if (id <= 0) throw new Error("bad id");
  return { id, name: "Dana" };
}

async function main() {
  try {
    const [a, b] = await Promise.all([loadUser(1), loadUser(2)]);
    console.log("both loaded:", a.name, b.id);
    await loadUser(-1);
  } catch (err) {
    console.log("caught:", err.message);
  }
}
main();`,
    output: `both loaded: Dana 2
caught: bad id`
  },
  // Java
  {
    langId: "java",
    title: { en: "Streams", he: "Streams" },
    description: {
      en: "What it is: a Stream in Java is a pipeline for processing a collection: you describe a chain of operations (filter keep some, map transform each, sorted order them, collect/toList gather the result) instead of writing loops with temporary lists. A lambda, written p -> p.age() >= 18, is a small anonymous function passed as an argument. Streams are lazy: intermediate steps do nothing until a terminal operation like toList() or average() pulls values through. Why it exists: loop code buries intent under bookkeeping (index variables, accumulator lists, ifs), and parallelizing it by hand is hard; a stream states the what and can switch to parallelStream() when data is large. Reading the code: record Person(String name, int age) declares an immutable data class in one line, with accessors p.name() and p.age() generated. List.of creates the four people. The pipeline filters adults (Dana 28, Maya 34, Itay 21; Noam 17 drops out), sorts by age using Comparator.comparingInt(Person::age), where Person::age is a method reference, shorthand for p -> p.age(), then maps each person to just the name, giving [Itay, Dana, Maya] in age order 21, 28, 34. The second pipeline mapToInt extracts ages as primitive ints, average() returns an OptionalDouble because an empty stream has no average, and orElse(0) supplies the fallback; (28+17+34+21)/4 = 25.0. Use streams for transforming and aggregating collections; use a plain loop when you need early exit with break, index positions, or several statements per item, and do not reuse a stream after a terminal operation, it is consumed.",
      he: "מה זה: Stream ב-Java הוא צינור לעיבוד אוסף: מתארים שרשרת פעולות (filter משאיר חלק, map ממיר כל אחד, sorted ממיין, collect/toList אוסף את התוצאה) במקום לכתוב לולאות עם רשימות זמניות. למדא, שנכתבת p -> p.age() >= 18, היא פונקציה אנונימית קטנה שמועברת כארגומנט. Streams עצלים: שלבי ביניים לא עושים כלום עד שפעולת סיום כמו toList() או average() מושכת ערכים דרכם. למה זה קיים: קוד לולאות קובר כוונה תחת הנהלת חשבונות (משתני אינדקס, רשימות צוברות, תנאים), וקשה להפוך אותו למקבילי ידנית; stream מצהיר על מה, ויכול לעבור ל-parallelStream() כשהנתונים גדולים. קריאת הקוד: record Person(String name, int age) מצהיר מחלקת נתונים שלא משתנה בשורה אחת, עם גישות p.name() ו-p.age() שנוצרות אוטומטית. List.of יוצר את ארבעת האנשים. הצינור מסנן מבוגרים (Dana בת 28, Maya בת 34, Itay בן 21; Noam בן 17 נופל), ממיין לפי גיל עם Comparator.comparingInt(Person::age), כאשר Person::age הוא הפניית שיטה, קיצור ל-p -> p.age(), אז ממפה כל אדם לשם בלבד, ונותן [Itay, Dana, Maya] בסדר גיל 21, 28, 34. הצינור השני עם mapToInt שולף גילים כ-int פרימיטיבי, average() מחזיר OptionalDouble כי ל-stream ריק אין ממוצע, ו-orElse(0) נותן את ברירת המחדל; (28+17+34+21)/4 = 25.0. השתמשו ב-streams להמרה ולסיכום אוספים; בלולאה רגילה כשצריך יציאה מוקדמת עם break, מיקומי אינדקס או כמה פקודות לפריט, ואל תשתמשו שוב ב-stream אחרי פעולת סיום, הוא נצרך."
    },
    code: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Person(String name, int age) {}

    public static void main(String[] args) {
        List<Person> people = List.of(
            new Person("Dana", 28), new Person("Noam", 17),
            new Person("Maya", 34), new Person("Itay", 21));

        List<String> adults = people.stream()
            .filter(p -> p.age() >= 18)
            .sorted(Comparator.comparingInt(Person::age))
            .map(Person::name)
            .toList();
        System.out.println(adults);

        double avg = people.stream().mapToInt(Person::age).average().orElse(0);
        System.out.printf("average age: %.1f%n", avg);
    }
}`,
    output: `[Itay, Dana, Maya]
average age: 25.0`
  },
  {
    langId: "java",
    title: { en: "Generics", he: "גנריקס" },
    description: {
      en: "What it is: generics let a class or method take a type as a parameter, written in angle brackets. List<String> means a list that may only hold strings; the compiler, the program that translates your code before it runs, checks every use and rejects mistakes before the program ever starts. Why it exists: without generics, containers held plain Object, so every retrieval needed a cast, a forced type conversion, and putting an Integer into a list of strings compiled fine and exploded at runtime with ClassCastException, possibly far from the bug. Reading the code: sum takes List<? extends Number>: the ? is a wildcard meaning some unknown type, and extends Number bounds it to Number or a subclass like Integer or Double, so one method accepts List<Integer>, List<Double> or the mixed List.of(1, 2.5, 3) here; inside, n.doubleValue() converts each to double and the total prints 6.5. firstOrNull declares its own type parameter <T> before the return type: whatever element type the list has, T is that type, so List<String> in means String out with no cast; it returns null for an empty list, here a. The commented line shows the protection: assigning List.of(1, 2) to List<String> is a compile error. Use generics for any container or algorithm that should work for many types safely. Know the limit: because of type erasure, Java forgets T at runtime, so you cannot write new T() or check instanceof List<String>; and a ? extends list is read-only in practice, you cannot add to it safely.",
      he: "מה זה: גנריקס מאפשרים למחלקה או לשיטה לקבל טיפוס כפרמטר, כתוב בסוגריים משולשים. List<String> פירושו רשימה שיכולה להחזיק רק מחרוזות; המהדר, התוכנית שמתרגמת את הקוד לפני שהוא רץ, בודק כל שימוש ודוחה טעויות לפני שהתוכנית בכלל מתחילה. למה זה קיים: בלי גנריקס מכולות החזיקו Object רגיל, אז כל שליפה דרשה cast, המרת טיפוס כפויה, והכנסת Integer לרשימת מחרוזות עברה קומפילציה והתפוצצה בזמן ריצה עם ClassCastException, אולי רחוק מהבאג. קריאת הקוד: sum מקבל List<? extends Number>: סימן השאלה הוא תו כלל שפירושו טיפוס לא ידוע כלשהו, ו-extends Number מגביל אותו ל-Number או תת מחלקה כמו Integer או Double, כך ששיטה אחת מקבלת List<Integer>, List<Double> או את הרשימה המעורבת List.of(1, 2.5, 3) כאן; בפנים, n.doubleValue() ממיר כל אחד ל-double והסכום מדפיס 6.5. firstOrNull מצהיר פרמטר טיפוס משלו <T> לפני טיפוס ההחזרה: מה שלא יהיה טיפוס האיברים ברשימה, T הוא הטיפוס הזה, אז List<String> נכנס ו-String יוצא בלי cast; הוא מחזיר null לרשימה ריקה, כאן a. השורה בהערה מראה את ההגנה: שיוך List.of(1, 2) ל-List<String> הוא שגיאת קומפילציה. השתמשו בגנריקס לכל מכולה או אלגוריתם שצריכים לעבוד בבטחה להרבה טיפוסים. דעו את הגבול: בגלל מחיקת טיפוסים Java שוכחת את T בזמן ריצה, אז אי אפשר לכתוב new T() או לבדוק instanceof List<String>; ורשימת ? extends היא לקריאה בלבד בפועל, אי אפשר להוסיף לה בבטחה."
    },
    code: `import java.util.*;

public class Main {
    // Works for any list of numbers
    static double sum(List<? extends Number> nums) {
        double total = 0;
        for (Number n : nums) total += n.doubleValue();
        return total;
    }

    static <T> T firstOrNull(List<T> list) {
        return list.isEmpty() ? null : list.get(0);
    }

    public static void main(String[] args) {
        System.out.println(sum(List.of(1, 2.5, 3)));
        System.out.println(firstOrNull(List.of("a", "b")));
        // List<String> bad = List.of(1, 2); // compile error, caught early
    }
}`,
    output: `6.5
a`
  },
  {
    langId: "java",
    title: { en: "Annotations", he: "אנוטציות" },
    description: {
      en: "What it is: an annotation is metadata, data about code, attached to a class, method or field with an @ sign. It does not run by itself; something else reads it: the compiler, a test runner, or a framework. Reflection is the ability of a running program to inspect its own classes and methods, and that is how frameworks discover annotations at runtime. Why they exist: without them, configuration lives in separate XML files or naming conventions that drift away from the code; annotations keep the instruction right on the element it describes. Reading the code: @interface Route declares a new annotation type with one element, path. @Retention(RUNTIME) says keep it available while the program runs (without this, reflection cannot see it), and @Target(METHOD) restricts it to methods. The Controller class marks two methods with routes /users and /health. In main, Controller.class.getDeclaredMethods() lists the methods via reflection, getAnnotation(Route.class) fetches the annotation or null, and the if skips unannotated methods, printing each path with its method name. This tiny loop is exactly how web frameworks build their routing table. You already know built-in ones: @Override makes the compiler verify you really override a parent method, catching typos. Use annotations for declarative configuration a tool consumes; do not hide complex logic inside annotation processing, because invisible behavior is hard to debug, and remember an annotation nobody reads does nothing at all.",
      he: "מה זה: אנוטציה היא מטא-נתונים, נתונים על הקוד, שמצורפים למחלקה, לשיטה או לשדה עם סימן @. היא לא רצה בעצמה; משהו אחר קורא אותה: המהדר, מריץ בדיקות או מסגרת. רפלקציה היא יכולת של תוכנית רצה לבדוק את המחלקות והשיטות של עצמה, וכך מסגרות מגלות אנוטציות בזמן ריצה. למה הן קיימות: בלעדיהן הגדרות חיות בקבצי XML נפרדים או במוסכמות שמות שנסחפות מהקוד; אנוטציות שומרות את ההוראה בדיוק על האלמנט שהיא מתארת. קריאת הקוד: @interface Route מצהיר טיפוס אנוטציה חדש עם אלמנט אחד, path. הביטוי @Retention(RUNTIME) אומר לשמור אותה זמינה בזמן שהתוכנית רצה (בלי זה רפלקציה לא רואה אותה), ו-@Target(METHOD) מגביל אותה לשיטות. מחלקת Controller מסמנת שתי שיטות בנתיבים /users ו-/health. ב-main, הביטוי Controller.class.getDeclaredMethods() מונה את השיטות ברפלקציה, getAnnotation(Route.class) מביא את האנוטציה או null, וה-if מדלג על שיטות בלי אנוטציה ומדפיס כל נתיב עם שם השיטה. הלולאה הקטנה הזו היא בדיוק איך מסגרות ווב בונות את טבלת הניתוב שלהן. אתם כבר מכירים מובנות: @Override גורם למהדר לוודא שבאמת דורסים שיטת אב, ותופס שגיאות כתיב. השתמשו באנוטציות להגדרות הצהרתיות שכלי צורך; אל תסתירו לוגיקה מורכבת בעיבוד אנוטציות, כי התנהגות בלתי נראית קשה לדיבוג, וזכרו שאנוטציה שאיש לא קורא לא עושה כלום."
    },
    code: `import java.lang.annotation.*;
import java.lang.reflect.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Route { String path(); }

class Controller {
    @Route(path = "/users")
    public String users() { return "user list"; }

    @Route(path = "/health")
    public String health() { return "ok"; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        for (Method m : Controller.class.getDeclaredMethods()) {
            Route r = m.getAnnotation(Route.class);
            if (r != null) System.out.println(r.path() + " -> " + m.getName());
        }
    }
}`,
    output: `/users -> users
/health -> health`
  },
  // C++
  {
    langId: "cpp",
    title: { en: "Templates", he: "תבניות (templates)" },
    description: {
      en: "What it is: a template is a blueprint for code parameterized by type. You write one function with a placeholder type T, and at compile time, when the code is translated before running, the compiler stamps out a concrete version for each type actually used, like a cookie cutter. This is called generic programming: one algorithm, many types, full type checking, and zero runtime cost because each stamped version is ordinary optimized code. Why it exists: without templates you either copy-paste the function per type, or use void pointers and lose type safety and speed; the entire STL, C++ standard library of containers and algorithms, is built this way. Reading the code: template <typename T> announces T as a placeholder; clampValue forces a value into [low, high]. The three calls stamp out int, double and string versions: 15 clamps to 10, 3.7 clamps to 3.5, and the string m already sits between a and z alphabetically, so it passes through. The second template takes both a type T and a size N deduced from an array reference const T (&)[N], so length(arr) knows N=4 from the type itself, something a plain pointer parameter could never tell you. The included <concepts> header hints at C++20 concepts, named requirements like std::integral that state up front what T must support, turning cryptic error messages into clear ones. Use templates for type-independent algorithms and containers; avoid them when a normal function or runtime polymorphism is simpler, because template errors and compile times grow fast, and every instantiation adds code size.",
      he: "מה זה: תבנית (template) היא שרטוט לקוד עם טיפוס כפרמטר. כותבים פונקציה אחת עם טיפוס מציין מקום T, ובזמן קומפילציה, כשהקוד מתורגם לפני ריצה, המהדר מטביע גרסה קונקרטית לכל טיפוס שבאמת בשימוש, כמו חותכן עוגיות. זה נקרא תכנות גנרי: אלגוריתם אחד, הרבה טיפוסים, בדיקת טיפוסים מלאה, ואפס עלות בזמן ריצה כי כל גרסה מוטבעת היא קוד רגיל וממוטב. למה זה קיים: בלי תבניות או מעתיקים את הפונקציה לכל טיפוס, או משתמשים במצביעי void ומאבדים בטיחות טיפוסים ומהירות; כל ה-STL, הספרייה הסטנדרטית של C++ למכולות ואלגוריתמים, בנוי כך. קריאת הקוד: template <typename T> מכריז על T כמציין מקום; clampValue מכריח ערך לתוך הטווח [low, high]. שלוש הקריאות מטביעות גרסאות int, double ו-string: הערך 15 נחתך ל-10, 3.7 נחתך ל-3.5, והמחרוזת m כבר יושבת בין a ל-z אלפביתית, אז היא עוברת. התבנית השנייה מקבלת גם טיפוס T וגם גודל N שנגזר מהפניית מערך const T (&)[N], כך ש-length(arr) יודע N=4 מהטיפוס עצמו, משהו שפרמטר מצביע רגיל לעולם לא יגלה. כותרת <concepts> מרמזת על concepts של C++20, דרישות בעלות שם כמו std::integral שמצהירות מראש מה T חייב לתמוך, והופכות הודעות שגיאה סתומות לברורות. השתמשו בתבניות לאלגוריתמים ולמכולות שלא תלויים בטיפוס; הימנעו כשפונקציה רגילה או פולימורפיזם בזמן ריצה פשוטים יותר, כי שגיאות תבניות וזמני קומפילציה גדלים מהר, וכל הטבעה מוסיפה גודל קוד."
    },
    code: `#include <iostream>
#include <string>
#include <concepts>
using namespace std;

template <typename T>
T clampValue(T value, T low, T high) {
    if (value < low) return low;
    if (value > high) return high;
    return value;
}

template <typename T, size_t N>
constexpr size_t length(const T (&)[N]) { return N; }

int main() {
    cout << clampValue(15, 0, 10) << endl;        // int version
    cout << clampValue(3.7, 0.0, 3.5) << endl;    // double version
    cout << clampValue(string("m"), string("a"), string("z")) << endl;
    int arr[] = {1, 2, 3, 4};
    cout << length(arr) << endl;
}`,
    output: `10
3.5
m
4`
  },
  {
    langId: "cpp",
    title: { en: "RAII and smart pointers", he: "RAII ומצביעים חכמים" },
    description: {
      en: "What it is: RAII stands for Resource Acquisition Is Initialization, an ugly name for a beautiful rule: tie a resource (memory, a file, a network connection, a lock) to an object's lifetime. The constructor, the function that runs when an object is created, acquires it; the destructor, written ~Connection, runs automatically when the object leaves scope, the region where it exists, and releases it. Scope exit happens on every path, including when an exception unwinds the function, so cleanup cannot be forgotten. Why it exists: in C you must remember to free/close on every exit path, and missed paths leak memory or file handles until the program dies. A smart pointer is an object that owns heap memory (memory allocated dynamically, outside the automatic stack) and deletes it in its destructor; unique_ptr means exactly one owner, shared_ptr counts owners and deletes when the count reaches zero. Reading the code: make_unique creates a Connection on the heap owned by conn, printing open; send prints the message; there is no delete anywhere. shared holds the integer 42, copy shares ownership so use_count is 2, and *copy dereferences, reads through the pointer, printing 42 refs=2. Only at the end of main does conn leave scope, so close (automatic) prints last, exactly as the output shows. Use unique_ptr by default, shared_ptr only when ownership is genuinely shared, and RAII wrappers for every resource. Avoid raw new/delete and avoid shared_ptr cycles, two objects owning each other never reach zero and leak; use weak_ptr there.",
      he: "מה זה: RAII הוא קיצור של Resource Acquisition Is Initialization, שם מכוער לכלל יפה: קושרים משאב (זיכרון, קובץ, חיבור רשת, מנעול) לחיי אובייקט. הבנאי, הפונקציה שרצה כשאובייקט נוצר, רוכש אותו; ההורס, שנכתב ~Connection, רץ אוטומטית כשהאובייקט יוצא מהסקופ, האזור שבו הוא קיים, ומשחרר אותו. יציאה מהסקופ קורית בכל נתיב, גם כשחריגה מפרקת את הפונקציה, אז אי אפשר לשכוח ניקוי. למה זה קיים: ב-C חייבים לזכור לשחרר ולסגור בכל נתיב יציאה, ונתיבים שנשכחו מדליפים זיכרון או ידיות קבצים עד שהתוכנית מתה. מצביע חכם הוא אובייקט שבעליו של זיכרון ערימה (זיכרון שמוקצה דינמית, מחוץ למחסנית האוטומטית) ומוחק אותו בהורס שלו; unique_ptr פירושו בעלים אחד בדיוק, shared_ptr סופר בעלים ומוחק כשהספירה מגיעה לאפס. קריאת הקוד: make_unique יוצר Connection בערימה בבעלות conn ומדפיס open; send מדפיס את ההודעה; אין delete בשום מקום. shared מחזיק את המספר 42, copy חולק בעלות אז use_count הוא 2, ו-*copy מבצע דה-רפרנס, קריאה דרך המצביע, ומדפיס 42 refs=2. רק בסוף main יוצא conn מהסקופ, אז close (automatic) מודפס אחרון, בדיוק כמו בפלט. השתמשו ב-unique_ptr כברירת מחדל, ב-shared_ptr רק כשבעלות באמת משותפת, ובעטיפות RAII לכל משאב. הימנעו מ-new ו-delete גולמיים וממעגלי shared_ptr, שני אובייקטים שבבעלות הדדית לעולם לא מגיעים לאפס ודולפים; שם השתמשו ב-weak_ptr."
    },
    code: `#include <iostream>
#include <memory>
#include <fstream>
using namespace std;

struct Connection {
    Connection()  { cout << "open\\n"; }
    ~Connection() { cout << "close (automatic)\\n"; }
    void send(const string& msg) { cout << "send: " << msg << "\\n"; }
};

int main() {
    auto conn = make_unique<Connection>();  // sole owner
    conn->send("hello");
    // no delete needed: destructor runs at end of scope

    auto shared = make_shared<int>(42);
    auto copy = shared;                     // ref count = 2
    cout << *copy << " refs=" << shared.use_count() << endl;
}`,
    output: `open
send: hello
42 refs=2
close (automatic)`
  },
  {
    langId: "cpp",
    title: { en: "STL algorithms and ranges", he: "אלגוריתמי STL ו-ranges" },
    description: {
      en: "What it is: the STL is C++ standard library of containers (vector, a growable array) and algorithms (sort, find_if, accumulate) that work on any container through iterators. An iterator is an object that points at an element and can step to the next, like a generalized pointer; begin() points at the first element and end() just past the last. A lambda, [](int n){...}, is an anonymous function written inline. Ranges, from C++20, let you pipe a container through views with the | operator; a view is a lazy adapter that transforms elements on the fly without copying them into a new container. Why it exists: hand-written loops for sort/search/sum are where off-by-one and boundary bugs live; tested algorithms state intent and are usually faster. Reading the code: nums starts {5,2,8,1,9,3}; sort orders it to 1,2,3,5,8,9; accumulate sums from initial 0 giving 28; find_if with the lambda n > 6 returns an iterator to 8, and *it reads the value, so the line prints sum=28 first>6=8. The range pipeline filters even numbers (2, 8) and transforms each by multiplying by 10, printing 20 80, all lazily inside the for loop, no intermediate vector created. Use algorithms instead of raw loops whenever one matches; use ranges when chaining steps reads better than nested calls. Beware: iterators can be invalidated, for example erasing from a vector while iterating it, and a view does not own data, so the underlying container must outlive the view.",
      he: "מה זה: ה-STL היא הספרייה הסטנדרטית של C++ למכולות (vector, מערך שגדל) ולאלגוריתמים (sort, find_if, accumulate) שעובדים על כל מכולה דרך איטרטורים. איטרטור הוא אובייקט שמצביע על איבר ויכול לצעוד לבא, כמו מצביע מוכלל; begin() מצביע על האיבר הראשון ו-end() בדיוק אחרי האחרון. למדא, [](int n){...}, היא פונקציה אנונימית כתובה בתוך השורה. ranges, מ-C++20, מאפשרים להעביר מכולה דרך views עם האופרטור |; view הוא מתאם עצל שממיר איברים תוך כדי תנועה בלי להעתיק אותם למכולה חדשה. למה זה קיים: לולאות ידניות למיון, חיפוש וסכום הן המקום שבו חיים באגי גבול; אלגוריתמים בדוקים מצהירים כוונה ובדרך כלל מהירים יותר. קריאת הקוד: nums מתחיל {5,2,8,1,9,3}; sort מסדר אותו ל-1,2,3,5,8,9; accumulate מסכם מאפס התחלתי ונותן 28; find_if עם הלמדא n > 6 מחזיר איטרטור ל-8, ו-*it קורא את הערך, אז השורה מדפיסה sum=28 first>6=8. צינור ה-ranges מסנן מספרים זוגיים (2, 8) וממיר כל אחד בכפל ב-10, מדפיס 20 80, הכול בעצלות בתוך לולאת ה-for, בלי vector ביניים. השתמשו באלגוריתמים במקום לולאות גולמיות בכל פעם שיש התאמה; ב-ranges כששרשור שלבים נקרא טוב יותר מקריאות מקוננות. היזהרו: איטרטורים עלולים להתבטל, למשל מחיקה מ-vector תוך מעבר עליו, ו-view לא בעלים של נתונים, אז המכולה שמתחת חייבת לחיות יותר מה-view."
    },
    code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <ranges>
using namespace std;

int main() {
    vector<int> nums = {5, 2, 8, 1, 9, 3};
    sort(nums.begin(), nums.end());
    int sum = accumulate(nums.begin(), nums.end(), 0);
    auto it = find_if(nums.begin(), nums.end(), [](int n) { return n > 6; });
    cout << "sum=" << sum << " first>6=" << *it << endl;

    // ranges: lazy pipeline, no intermediate containers
    for (int n : nums | views::filter([](int n) { return n % 2 == 0; })
                      | views::transform([](int n) { return n * 10; })) {
        cout << n << " ";
    }
    cout << endl;
}`,
    output: `sum=28 first>6=8
20 80`
  },
  // C
  {
    langId: "c",
    title: { en: "Pointers", he: "מצביעים" },
    description: {
      en: "What it is: memory is a huge row of numbered slots, and an address is the number of a slot. A pointer is a variable whose value is an address. The & operator takes the address of a variable; the * operator dereferences, meaning go to that address and read or write the value there. Why pointers exist: C passes arguments by value, meaning a function receives copies, so without pointers swap could only swap its own copies and the caller would see no change. Pointers are also how C builds arrays, strings and linked data structures, and how it talks directly to hardware. Reading the code: swap(int *a, int *b) receives two addresses. tmp = *a copies the value at address a (3); *a = *b writes 7 into x itself; *b = tmp writes 3 into y. In main, swap(&x, &y) passes the addresses, so the output is x=7 y=3. Then int *p = arr: an array name decays, converts, into a pointer to its first element. *p reads 10, *(p+1) moves one element forward (pointer arithmetic scales by the element size automatically) and reads 20, and p[2] is exactly the same as *(p+2), reading 30. Use pointers when a function must modify the caller data, for arrays and strings, and for optional outputs. The danger is total: a pointer to freed or wrong memory reads or corrupts arbitrary data with no error message, so initialize pointers, check for NULL, and never return the address of a local variable, it dies when the function returns.",
      he: "מה זה: הזיכרון הוא שורה ענקית של תאים ממוספרים, וכתובת היא מספר של תא. מצביע הוא משתנה שהערך שלו הוא כתובת. האופרטור & לוקח את הכתובת של משתנה; האופרטור * מבצע דה-רפרנס, כלומר לך לכתובת הזו וקרא או כתוב את הערך שם. למה מצביעים קיימים: C מעבירה ארגומנטים לפי ערך, כלומר פונקציה מקבלת עותקים, אז בלי מצביעים swap יכלה להחליף רק את העותקים שלה והקורא לא היה רואה שינוי. מצביעים הם גם איך C בונה מערכים, מחרוזות ומבני נתונים מקושרים, ואיך היא מדברת ישירות עם חומרה. קריאת הקוד: swap(int *a, int *b) מקבלת שתי כתובות. tmp = *a מעתיק את הערך בכתובת a, שהוא 3; *a = *b כותב 7 לתוך x עצמו; *b = tmp כותב 3 לתוך y. ב-main, הקריאה swap(&x, &y) מעבירה את הכתובות, אז הפלט x=7 y=3. אז int *p = arr: שם מערך דועך, מומר, למצביע לאיבר הראשון שלו. *p קורא 10, *(p+1) זז איבר אחד קדימה (חשבון מצביעים מתאים את עצמו לגודל האיבר אוטומטית) וקורא 20, ו-p[2] זה בדיוק *(p+2), קורא 30. השתמשו במצביעים כשפונקציה חייבת לשנות את נתוני הקורא, למערכים ולמחרוזות, ולפלטים אופציונליים. הסכנה מוחלטת: מצביע לזיכרון משוחרר או שגוי קורא או משחית נתונים שרירותיים בלי הודעת שגיאה, אז אתחלו מצביעים, בדקו NULL, ולעולם אל תחזירו כתובת של משתנה מקומי, הוא מת כשהפונקציה חוזרת."
    },
    code: `#include <stdio.h>

void swap(int *a, int *b) {   // pass by reference, C style
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 3, y = 7;
    swap(&x, &y);
    printf("x=%d y=%d\\n", x, y);

    int arr[] = {10, 20, 30};
    int *p = arr;             // array decays to pointer to first element
    printf("%d %d %d\\n", *p, *(p + 1), p[2]);  // pointer arithmetic
    return 0;
}`,
    output: `x=7 y=3
10 20 30`
  },
  {
    langId: "c",
    title: { en: "Structs", he: "מבנים (structs)" },
    description: {
      en: "What it is: a struct groups related fields of different types into one new type, so a student is one value carrying name, age and grade together instead of three loose variables that can drift apart. typedef gives the struct a short name, Student, so you do not write struct Student everywhere. C has no classes and no methods, functions attached to a type, so the C pattern is data in structs plus ordinary functions that receive a pointer to the struct. Why it exists: real programs model records (a file entry, a network packet, a person), and passing one struct pointer beats passing ten separate parameters. Reading the code: the struct reserves char name[32], a fixed 32-byte array for the name text, plus int age and double grade. print_student takes const Student *s: a pointer so no copy is made, const promising the function will not modify it. Inside, s->name is shorthand for (*s).name, read the field through the pointer, and printf uses %s for text, %d for int, %.1f for a double with one decimal. In main, an array of two Students is initialized with braces, and the loop count sizeof(students)/sizeof(students[0]) divides total bytes by one element bytes to get 2, a classic C idiom; &students[i] passes each address. Use structs for any record; remember assignment copies the whole struct including arrays, which is handy but can be expensive for large structs, and a struct cannot contain a flexible string, only a fixed buffer or a pointer to memory managed elsewhere.",
      he: "מה זה: struct מקבץ שדות קשורים מטיפוסים שונים לטיפוס חדש אחד, כך שתלמיד הוא ערך אחד שנושא שם, גיל וציון יחד במקום שלושה משתנים רופפים שיכולים להיפרד. typedef נותן ל-struct שם קצר, Student, כדי לא לכתוב struct Student בכל מקום. ב-C אין מחלקות ואין שיטות, פונקציות שמחוברות לטיפוס, אז הדפוס של C הוא נתונים ב-structs ועוד פונקציות רגילות שמקבלות מצביע ל-struct. למה זה קיים: תוכניות אמיתיות ממדלות רשומות (רשומת קובץ, חבילת רשת, אדם), והעברת מצביע struct אחד מנצחת העברת עשרה פרמטרים נפרדים. קריאת הקוד: ה-struct שומר char name[32], מערך קבוע של 32 בתים לטקסט השם, ועוד int age ו-double grade. הפונקציה print_student מקבלת const Student *s: מצביע כדי שלא ייעשה עותק, ו-const מבטיח שהפונקציה לא תשנה אותו. בפנים, s->name הוא קיצור ל-(*s).name, קריאת השדה דרך המצביע, ו-printf משתמש ב-%s לטקסט, %d ל-int, ו-%.1f ל-double עם ספרה עשרונית אחת. ב-main מערך של שני Student מאותחל בסוגריים מסולסלים, וספירת הלולאה sizeof(students)/sizeof(students[0]) מחלקת סך בתים בבתים של איבר אחד ומקבלת 2, ביטוי קלאסי ב-C; &students[i] מעביר כל כתובת. השתמשו ב-structs לכל רשומה; זכרו ששיוך מעתיק את כל ה-struct כולל מערכים, נוח אבל יקר ל-structs גדולים, ו-struct לא יכול להכיל מחרוזת גמישה, רק מאגר קבוע או מצביע לזיכרון שמנוהל במקום אחר."
    },
    code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    int age;
    double grade;
} Student;

void print_student(const Student *s) {
    printf("%s, age %d, grade %.1f\\n", s->name, s->age, s->grade);
}

int main(void) {
    Student students[] = {
        {"Dana", 17, 92.5},
        {"Noam", 18, 85.0},
    };
    for (size_t i = 0; i < sizeof(students) / sizeof(students[0]); i++) {
        print_student(&students[i]);
    }
    return 0;
}`,
    output: `Dana, age 17, grade 92.5
Noam, age 18, grade 85.0`
  },
  {
    langId: "c",
    title: { en: "Manual memory management", he: "ניהול זיכרון ידני" },
    description: {
      en: "What it is: there are two main places variables live. The stack is automatic memory for local variables, freed when the function returns, but fixed in size and lifetime. The heap is a large pool you request from at runtime with malloc (memory allocate), which returns a pointer to a block of the requested bytes, or NULL if none is available; free returns the block. A garbage collector, which languages like Python and Java have, finds and frees unused heap memory automatically; C has none, you are the collector. Why manual control exists: kernels, embedded systems and performance-critical code need exact control of when memory is taken and released, with no collector pauses; the price is that leaks (never freeing), double-free (freeing twice) and use-after-free (touching freed memory) are classic, sometimes security-critical, C bugs. Reading the code: malloc(5 * sizeof(int)) asks for exactly five ints, sizeof giving the byte size of one int on this machine, and the NULL check handles failure. The loop fills squares 1,4,9,16,25. realloc grows the block to eight ints, possibly moving it and copying the data, which is why its return value must be assigned back; then 36, 49, 64 are stored. After printing, free(nums) releases the block and nums = NULL makes any accidental later use fail loudly instead of corrupting memory silently, a dangling pointer being a pointer to memory you no longer own. Use malloc when size is known only at runtime or data must outlive the function; prefer stack arrays for small fixed sizes. Every malloc needs exactly one free on every path, including error paths.",
      he: "מה זה: יש שני מקומות עיקריים שבהם משתנים חיים. המחסנית היא זיכרון אוטומטי למשתנים מקומיים, שמשתחרר כשהפונקציה חוזרת, אבל קבוע בגודל ובחיים. הערימה היא מאגר גדול שמבקשים ממנו בזמן ריצה עם malloc (הקצאת זיכרון), שמחזיר מצביע לבלוק של הבתים המבוקשים, או NULL אם אין; free מחזיר את הבלוק. אוסף זבל, שיש לשפות כמו Python ו-Java, מוצא ומשחרר זיכרון ערימה לא בשימוש אוטומטית; ב-C אין, אתם האוסף. למה שליטה ידנית קיימת: ליבות, מערכות משובצות וקוד קריטי לביצועים צריכים שליטה מדויקת מתי זיכרון נלקח ומשוחרר, בלי הפסקות אוסף; המחיר הוא שדליפות (אף פעם לא משחררים), שחרור כפול ושימוש אחרי שחרור הם באגים קלאסיים ב-C, לפעמים קריטיים לאבטחה. קריאת הקוד: malloc(5 * sizeof(int)) מבקש בדיוק חמישה int, כאשר sizeof נותן את גודל הבתים של int אחד במכונה הזו, ובדיקת NULL מטפלת בכשל. הלולאה ממלאת ריבועים 1,4,9,16,25. realloc מגדיל את הבלוק לשמונה int, אולי מזיז אותו ומעתיק את הנתונים, ולכן חייבים לשייך את ערך ההחזרה בחזרה; אז נשמרים 36, 49, 64. אחרי ההדפסה free(nums) משחרר את הבלוק ו-nums = NULL גורם לכל שימוש מאוחר מקרי להיכשל בקול במקום להשחית זיכרון בשקט, כאשר מצביע תלוי הוא מצביע לזיכרון שכבר לא שלכם. השתמשו ב-malloc כשהגודל ידוע רק בזמן ריצה או שנתונים חייבים לחיות אחרי הפונקציה; העדיפו מערכי מחסנית לגדלים קבועים קטנים. כל malloc צריך בדיוק free אחד בכל נתיב, כולל נתיבי שגיאה."
    },
    code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *nums = malloc(n * sizeof(int));  // heap allocation
    if (nums == NULL) { perror("malloc"); return 1; }

    for (int i = 0; i < n; i++) nums[i] = (i + 1) * (i + 1);

    nums = realloc(nums, 8 * sizeof(int)); // grow the block
    nums[5] = 36; nums[6] = 49; nums[7] = 64;

    for (int i = 0; i < 8; i++) printf("%d ", nums[i]);
    printf("\\n");

    free(nums);      // give it back
    nums = NULL;     // avoid dangling pointer
    return 0;
}`,
    output: `1 4 9 16 25 36 49 64`
  },
  // C#
  {
    langId: "csharp",
    title: { en: "LINQ", he: "LINQ" },
    description: {
      en: "What it is: LINQ, Language Integrated Query, brings database-style querying into C# itself. Instead of loops that build result lists by hand, you chain operators: Where filters, GroupBy buckets items by a key, Select transforms each item, OrderByDescending sorts. A lambda like p => p.Category is a small anonymous function. Execution is deferred: the query is a recipe that runs when you iterate it, not when you write it. Why it exists: filtering, grouping and aggregating collections is most of everyday programming, and hand loops hide the intent; LINQ also works unchanged over databases via Entity Framework, translating the same code to SQL. Reading the code: record Product declares an immutable data type with Name, Category, Price; decimal is the money type, and 3m is a decimal literal. GroupBy(p => p.Category) makes two groups, Fruit and Bakery; Select builds an anonymous type (a temporary shape with Category, Avg, Count) per group, where g.Key is the category and g.Average computes over the group items; OrderByDescending puts Bakery (avg 16.50) before Fruit (5.00), matching the output. The second query uses query syntax, from/where/select, which the compiler translates into the same method calls; it keeps fruits under 5, only Apple. Use LINQ for collection transformations and database queries; use a plain foreach when you need side effects, early exit, or the LINQ version needs three nested lambdas nobody can read, and remember deferred execution can surprise you if the source changes between defining and iterating.",
      he: "מה זה: LINQ, קיצור של Language Integrated Query, מביא שאילתות בסגנון מסד נתונים לתוך C# עצמה. במקום לולאות שבונות רשימות תוצאה ידנית, משרשרים אופרטורים: Where מסנן, GroupBy מקבץ פריטים לפי מפתח, Select ממיר כל פריט, OrderByDescending ממיין. למדא כמו p => p.Category היא פונקציה אנונימית קטנה. הביצוע דחוי: השאילתה היא מתכון שרץ כשעוברים עליה, לא כשכותבים אותה. למה זה קיים: סינון, קיבוץ וסיכום אוספים הם רוב התכנות היומיומי, ולולאות ידניות מסתירות את הכוונה; LINQ גם עובד בלי שינוי על מסדי נתונים דרך Entity Framework ומתרגם את אותו קוד ל-SQL. קריאת הקוד: record Product מצהיר טיפוס נתונים שלא משתנה עם Name, Category, Price; decimal הוא טיפוס הכסף, ו-3m הוא ליטרל decimal. GroupBy(p => p.Category) יוצר שתי קבוצות, Fruit ו-Bakery; Select בונה טיפוס אנונימי (צורה זמנית עם Category, Avg, Count) לכל קבוצה, כאשר g.Key הוא הקטגוריה ו-g.Average מחשב על פריטי הקבוצה; OrderByDescending שם את Bakery (ממוצע 16.50) לפני Fruit (5.00), כמו בפלט. השאילתה השנייה משתמשת בתחביר שאילתה, from/where/select, שהמהדר מתרגם לאותן קריאות שיטה; היא משאירה פירות מתחת ל-5, רק Apple. השתמשו ב-LINQ להמרות אוספים ולשאילתות מסד נתונים; ב-foreach רגיל כשצריך תופעות לוואי, יציאה מוקדמת, או שגרסת LINQ צריכה שלוש למדאות מקוננות שאיש לא קורא, וזכרו שביצוע דחוי יכול להפתיע אם המקור משתנה בין ההגדרה למעבר."
    },
    code: `using System;
using System.Collections.Generic;
using System.Linq;

record Product(string Name, string Category, decimal Price);

class Program
{
    static void Main()
    {
        var products = new List<Product>
        {
            new("Apple", "Fruit", 3m),
            new("Bread", "Bakery", 8m),
            new("Mango", "Fruit", 7m),
            new("Cake", "Bakery", 25m),
        };

        var summary = products
            .GroupBy(p => p.Category)
            .Select(g => new { Category = g.Key, Avg = g.Average(p => p.Price), Count = g.Count() })
            .OrderByDescending(x => x.Avg);

        foreach (var row in summary)
            Console.WriteLine($"{row.Category}: {row.Count} items, avg {row.Avg:F2}");

        var cheapFruits = from p in products
                          where p.Category == "Fruit" && p.Price < 5
                          select p.Name;
        Console.WriteLine(string.Join(", ", cheapFruits));
    }
}`,
    output: `Bakery: 2 items, avg 16.50
Fruit: 2 items, avg 5.00
Apple`
  },
  {
    langId: "csharp",
    title: { en: "async/await and Task", he: "async/await ו-Task" },
    description: {
      en: "What it is: I/O means input/output, waiting on network, disk or a database. A thread is one line of execution; blocking a thread while waiting wastes it, and servers have limited threads. In C#, an async method returns a Task, an object representing work in progress that will produce a result or an exception. await suspends the method at that point and frees the thread to do other work; when the awaited operation finishes, the method resumes right after the await with its local variables intact. Why it exists: C# pioneered this syntax (2012) because callback-based async code was unreadable; the same model later spread to JavaScript and Python. Reading the code: FetchTitleAsync returns Task<string>, a future string. await http.GetStringAsync(url) downloads the page without blocking a thread, then IndexOf finds the title tags and Substring cuts out the text between them; the +7 skips past the opening tag length. In Main, using var http creates an HttpClient that is disposed, cleaned up, automatically at the end of scope. Task.WhenAll starts both fetches and awaits them together, so total time is roughly the slower one, not the sum; results arrive in the order requested, both Example Domain. The catch handles HttpRequestException, the specific failure type, instead of every possible error. Use async/await for all I/O; do not use it for pure computation, which needs Task.Run or parallelism, never block with .Result or .Wait(), which can deadlock, and name async methods with the Async suffix by convention.",
      he: "מה זה: קלט/פלט פירושו המתנה לרשת, לדיסק או למסד נתונים. חוט הוא קו ביצוע אחד; חסימת חוט בזמן המתנה מבזבזת אותו, ולשרתים יש חוטים מוגבלים. ב-C# שיטת async מחזירה Task, אובייקט שמייצג עבודה בתהליך שתפיק תוצאה או חריגה. await משעה את השיטה בנקודה הזו ומשחרר את החוט לעבודה אחרת; כשהפעולה המומתנת מסתיימת, השיטה ממשיכה בדיוק אחרי ה-await כשהמשתנים המקומיים שלמים. למה זה קיים: C# הייתה חלוצת התחביר הזה (2012) כי קוד אסינכרוני מבוסס callbacks לא היה קריא; אותו מודל התפשט אחר כך ל-JavaScript ול-Python. קריאת הקוד: FetchTitleAsync מחזירה Task<string>, מחרוזת עתידית. await http.GetStringAsync(url) מוריד את הדף בלי לחסום חוט, אז IndexOf מוצא את תגיות הכותרת ו-Substring חותך את הטקסט ביניהן; ה-+7 מדלג מעבר לאורך התג הפותח. ב-Main, הביטוי using var http יוצר HttpClient שנפטר, מנוקה, אוטומטית בסוף הסקופ. Task.WhenAll מפעיל את שתי ההורדות וממתין להן יחד, כך שהזמן הכולל הוא בערך האיטית, לא הסכום; התוצאות מגיעות בסדר המבוקש, שתיהן Example Domain. ה-catch מטפל ב-HttpRequestException, טיפוס הכשל הספציפי, במקום כל שגיאה אפשרית. השתמשו ב-async/await לכל קלט/פלט; אל תשתמשו לחישוב טהור, שצריך Task.Run או מקביליות, לעולם אל תחסמו עם .Result או .Wait() שעלולים לגרום לקיפאון, וקראו לשיטות async בסיומת Async לפי המוסכמה."
    },
    code: `using System;
using System.Net.Http;
using System.Threading.Tasks;

class Program
{
    static async Task<string> FetchTitleAsync(HttpClient http, string url)
    {
        string html = await http.GetStringAsync(url);
        int start = html.IndexOf("<title>") + 7;
        int end = html.IndexOf("</title>");
        return html.Substring(start, end - start);
    }

    static async Task Main()
    {
        using var http = new HttpClient();
        try
        {
            string[] titles = await Task.WhenAll(
                FetchTitleAsync(http, "https://example.com"),
                FetchTitleAsync(http, "https://example.org"));
            foreach (var t in titles) Console.WriteLine(t);
        }
        catch (HttpRequestException ex)
        {
            Console.WriteLine($"Network error: {ex.Message}");
        }
    }
}`,
    output: `Example Domain
Example Domain`
  },
  {
    langId: "csharp",
    title: { en: "Properties and records", he: "מאפיינים ו-records" },
    description: {
      en: "What it is: a property looks like a field from outside, acc.Balance, but is really a pair of methods: get runs when read, set runs when written, with value being the incoming data. Encapsulation means hiding internal state behind such controlled access so invariants, rules that must always hold, cannot be broken from outside. A record is a class designed for data: the compiler generates a constructor, properties, readable ToString, and equality by value. Why they exist: public fields let anyone set a negative balance and cannot later add validation without breaking callers; hand-writing equality and ToString for every data class is boilerplate that invites bugs. Reading the code: record Person(string Name, int Age) is immutable by default, its properties can be set only at creation. dana with { Age = 29 } copies dana changing only Age, leaving the original untouched, and older == new Person(Dana, 29) is True because records compare values, unlike ordinary classes which compare identity, whether it is the same object. In Account, the private field _balance is the real storage; the Balance setter uses a conditional expression: if value >= 0 store it, otherwise throw ArgumentException, so an invalid balance can never exist. Owner uses init, settable only during object creation, and the object initializer { Owner = Dana, Balance = 100m } sets both at birth. Use properties for anything public, records for data that flows around (DTOs, results, events), and plain classes when identity and mutable behavior matter. Do not put heavy computation or surprising side effects in a getter, readers expect property access to be cheap.",
      he: "מה זה: מאפיין נראה כמו שדה מבחוץ, acc.Balance, אבל באמת הוא זוג שיטות: get רץ בקריאה, set רץ בכתיבה, כאשר value הוא הנתון הנכנס. כימוס פירושו הסתרת מצב פנימי מאחורי גישה מבוקרת כזו כדי שאינווריאנטים, כללים שחייבים תמיד להתקיים, לא יישברו מבחוץ. record הוא מחלקה שמיועדת לנתונים: המהדר מייצר בנאי, מאפיינים, ToString קריא ושוויון לפי ערך. למה הם קיימים: שדות ציבוריים מאפשרים לכל אחד לקבוע יתרה שלילית ואי אפשר להוסיף ולידציה אחר כך בלי לשבור קוראים; כתיבה ידנית של שוויון ו-ToString לכל מחלקת נתונים היא קוד חוזר שמזמין באגים. קריאת הקוד: record Person(string Name, int Age) אינו משתנה כברירת מחדל, מאפייניו נקבעים רק ביצירה. dana with { Age = 29 } מעתיק את dana ומשנה רק Age, משאיר את המקורי שלם, ו-older == new Person(Dana, 29) הוא True כי records משווים ערכים, בניגוד למחלקות רגילות שמשוות זהות, אם זה אותו אובייקט. ב-Account השדה הפרטי _balance הוא האחסון האמיתי; ה-setter של Balance משתמש בביטוי מותנה: אם value >= 0 שמור, אחרת זרוק ArgumentException, כך שיתרה לא תקינה לא יכולה להתקיים. Owner משתמש ב-init, ניתן לקביעה רק בזמן יצירת האובייקט, ומאתחל האובייקט { Owner = Dana, Balance = 100m } קובע את שניהם בלידה. השתמשו במאפיינים לכל דבר ציבורי, ב-records לנתונים שזורמים (DTO, תוצאות, אירועים), ובמחלקות רגילות כשזהות והתנהגות משתנה חשובות. אל תשימו חישוב כבד או תופעות לוואי מפתיעות ב-getter, קוראים מצפים שגישה למאפיין תהיה זולה."
    },
    code: `using System;

record Person(string Name, int Age);   // immutable, value equality

class Account
{
    private decimal _balance;
    public decimal Balance
    {
        get => _balance;
        set => _balance = value >= 0
            ? value
            : throw new ArgumentException("Balance cannot be negative");
    }
    public string Owner { get; init; } = "";  // settable only at creation
}

class Program
{
    static void Main()
    {
        var dana = new Person("Dana", 28);
        var older = dana with { Age = 29 };       // copy with change
        Console.WriteLine(dana);
        Console.WriteLine(older == new Person("Dana", 29));  // True: value equality

        var acc = new Account { Owner = "Dana", Balance = 100m };
        Console.WriteLine($"{acc.Owner}: {acc.Balance}");
    }
}`,
    output: `Person { Name = Dana, Age = 28 }
True
Dana: 100`
  }
];

export const crossPrograms: CrossProgram[] = [
  {
    id: "task-manager",
    title: { en: "Task manager", he: "מנהל משימות" },
    description: {
      en: "The problem: keep a list of tasks, each with a title and a done flag (a boolean, true or false). You must support four operations: add a task, mark one done, remove one, and list the ones still pending, plus print the whole list with a checkbox mark. It sounds trivial, and that is the point: the logic is identical everywhere, so every difference you see is the language itself, how it models a small record, how it stores a growable collection, how it filters, and how much ceremony (boilerplate code the language forces you to write) surrounds each idea. Watch three things in each version. First, identity: do tasks get an id, or are they addressed by position index, which shifts after deletion? Second, filtering pending tasks: a comprehension, array methods, a stream, an STL algorithm, LINQ, or a manual loop. Third, safety: what happens on a bad index, a full list, or a too-long title, and does the language check it for you or leave it to you? The demo script is also the same shape everywhere: add Buy milk, Study X, Call Dana, complete the first task, show the list, print pending titles, so outputs are directly comparable. Read one version fully, then compare the same operation across tabs instead of rereading whole programs.",
      he: "הבעיה: לשמור רשימת משימות, לכל אחת כותרת ודגל done (בוליאני, אמת או שקר). חייבים לתמוך בארבע פעולות: הוספת משימה, סימון אחת כהושלמה, מחיקת אחת, והצגת אלה שעדיין פתוחות, ועוד הדפסת כל הרשימה עם סימן תיבה. זה נשמע טריוויאלי, וזו הנקודה: הלוגיקה זהה בכל מקום, אז כל הבדל שרואים הוא השפה עצמה, איך היא ממדלת רשומה קטנה, איך היא שומרת אוסף שגדל, איך היא מסננת, וכמה טקס (קוד חוזר שהשפה מכריחה לכתוב) מקיף כל רעיון. שימו לב לשלושה דברים בכל גרסה. ראשון, זהות: האם משימות מקבלות id, או פונים אליהן לפי אינדקס מיקום, שזז אחרי מחיקה? שני, סינון משימות פתוחות: comprehension, שיטות מערך, stream, אלגוריתם STL, LINQ או לולאה ידנית. שלישי, בטיחות: מה קורה באינדקס רע, ברשימה מלאה או בכותרת ארוכה מדי, והאם השפה בודקת בשבילכם או משאירה לכם? תסריט ההדגמה גם באותה צורה בכל מקום: מוסיפים Buy milk, Study X, Call Dana, משלימים את המשימה הראשונה, מציגים את הרשימה ומדפיסים כותרות פתוחות, כך שהפלטים ניתנים להשוואה ישירה. קראו גרסה אחת במלואה, אז השוו את אותה פעולה בין הלשוניות במקום לקרוא תוכניות שלמות מחדש."
    },
    implementations: [
      {
        langId: "python",
        code: `from dataclasses import dataclass, field

@dataclass
class Task:
    title: str
    done: bool = False

@dataclass
class TaskManager:
    tasks: list[Task] = field(default_factory=list)

    def add(self, title: str) -> None:
        self.tasks.append(Task(title))

    def complete(self, index: int) -> None:
        self.tasks[index].done = True

    def remove(self, index: int) -> None:
        del self.tasks[index]

    def pending(self) -> list[Task]:
        return [t for t in self.tasks if not t.done]

    def show(self) -> None:
        for i, t in enumerate(self.tasks):
            mark = "x" if t.done else " "
            print(f"{i}. [{mark}] {t.title}")

if __name__ == "__main__":
    tm = TaskManager()
    tm.add("Buy milk")
    tm.add("Study Python")
    tm.add("Call Dana")
    tm.complete(0)
    tm.show()
    print("Pending:", [t.title for t in tm.pending()])`,
        note: { en: "How Python does it, line by line. @dataclass is a decorator that generates the constructor (__init__), readable printing (__repr__) and equality from the field declarations, so Task is just title: str and done: bool = False; the annotations document types but Python does not enforce them at runtime. TaskManager is also a dataclass, and its tasks field uses field(default_factory=list): a factory function that creates a fresh empty list per instance. Writing = [] directly would share one list between all managers, a classic Python bug, because default values are created once. Methods receive self, the instance, explicitly. add appends a new Task; complete sets tasks[index].done = True, addressing by position, so a bad index raises IndexError; remove uses del to delete by position and later tasks shift down. pending is one list comprehension keeping tasks where not t.done. show uses enumerate to get index and task together, picks mark x or space with a conditional expression, and prints with an f-string, a string with embedded expressions in braces. The if __name__ == __main__ guard runs the demo only when the file is executed directly, not when imported. Trace: three adds, complete(0) marks Buy milk, show prints 0. [x] Buy milk and the two open tasks, pending prints the two titles. Python uniqueness here: least ceremony, types as documentation, and data modeling in three lines; the trade-off is runtime-only error detection.", he: "איך Python עושה זאת, שורה שורה. @dataclass הוא דקורטור שמייצר את הבנאי (__init__), הדפסה קריאה (__repr__) ושוויון מהצהרות השדות, אז Task הוא רק title: str ו-done: bool = False; האנוטציות מתעדות טיפוסים אבל Python לא אוכפת אותם בזמן ריצה. גם TaskManager הוא dataclass, ושדה tasks שלו משתמש ב-field(default_factory=list): פונקציית מפעל שיוצרת רשימה ריקה חדשה לכל מופע. כתיבת = [] ישירות הייתה חולקת רשימה אחת בין כל המנהלים, באג קלאסי ב-Python, כי ערכי ברירת מחדל נוצרים פעם אחת. שיטות מקבלות את self, המופע, במפורש. add מוסיף Task חדש; complete קובע tasks[index].done = True, פנייה לפי מיקום, אז אינדקס רע זורק IndexError; remove משתמש ב-del למחיקה לפי מיקום ומשימות מאוחרות זזות למטה. pending הוא list comprehension אחד שמשאיר משימות שבהן not t.done. show משתמש ב-enumerate לקבלת אינדקס ומשימה יחד, בוחר סימן x או רווח בביטוי מותנה, ומדפיס ב-f-string, מחרוזת עם ביטויים מוטמעים בסוגריים מסולסלים. שומר if __name__ == __main__ מריץ את ההדגמה רק כשהקובץ מורץ ישירות, לא כשהוא מיובא. מעקב: שלוש הוספות, complete(0) מסמן את Buy milk, show מדפיס 0. [x] Buy milk ואת שתי המשימות הפתוחות, pending מדפיס את שתי הכותרות. הייחוד של Python כאן: הכי מעט טקס, טיפוסים כתיעוד, ומידול נתונים בשלוש שורות; המחיר הוא גילוי שגיאות רק בזמן ריצה." }
      },
      {
        langId: "javascript",
        code: `class TaskManager {
  #tasks = [];
  #nextId = 1;

  add(title) {
    const task = { id: this.#nextId++, title, done: false };
    this.#tasks.push(task);
    return task.id;
  }

  complete(id) {
    const task = this.#tasks.find(t => t.id === id);
    if (task) task.done = true;
  }

  remove(id) {
    this.#tasks = this.#tasks.filter(t => t.id !== id);
  }

  pending() {
    return this.#tasks.filter(t => !t.done);
  }

  show() {
    for (const t of this.#tasks) {
      console.log(\`\${t.id}. [\${t.done ? "x" : " "}] \${t.title}\`);
    }
  }
}

const tm = new TaskManager();
tm.add("Buy milk");
const study = tm.add("Study JavaScript");
tm.add("Call Dana");
tm.complete(1);
tm.show();
console.log("Pending:", tm.pending().map(t => t.title));`,
        note: { en: "How JavaScript does it, line by line. A task is a plain object { id, title, done }, no class needed for data. The manager is a class with private fields: #tasks and #nextId, where the # prefix makes them truly inaccessible from outside, enforced by the language. Notice the design choice: tasks get stable ids from a counter, so complete(id) and remove(id) address a task by identity, not by position, and deletions never renumber the survivors. add builds the object, pushes it, and returns the new id; the demo saves the id of Study JavaScript in a variable (though it then completes id 1, Buy milk). complete uses find with an arrow function, a short anonymous function t => t.id === id, to locate the task, and the if (task) guard means an unknown id is silently ignored instead of throwing. remove reassigns #tasks to a filtered copy excluding that id, creating a new array rather than mutating in place, the immutable style React prefers; pending is the same filter idea keeping !t.done. show loops with for...of over values and prints a template literal, a backtick string with ${} placeholders. Pending titles come from map, transforming each task to its title. JavaScript uniqueness: objects as records, real private fields, and array methods with arrow functions replacing most loops; the trade-off is no type checking, a misspelled property quietly becomes undefined.", he: "איך JavaScript עושה זאת, שורה שורה. משימה היא אובייקט פשוט { id, title, done }, לא צריך מחלקה לנתונים. המנהל הוא מחלקה עם שדות פרטיים: #tasks ו-#nextId, כאשר קידומת # הופכת אותם לבלתי נגישים באמת מבחוץ, באכיפת השפה. שימו לב לבחירת התכנון: משימות מקבלות id יציב ממונה, אז complete(id) ו-remove(id) פונים למשימה לפי זהות, לא לפי מיקום, ומחיקות לעולם לא ממספרות מחדש את הנותרות. add בונה את האובייקט, דוחף אותו ומחזיר את ה-id החדש; ההדגמה שומרת את ה-id של Study JavaScript במשתנה (אף שהיא משלימה אז את id 1, כלומר Buy milk). complete משתמש ב-find עם פונקציית חץ, פונקציה אנונימית קצרה t => t.id === id, לאיתור המשימה, ושומר if (task) אומר ש-id לא ידוע מתעלם בשקט במקום לזרוק. remove משייך מחדש את #tasks לעותק מסונן בלי אותו id, יוצר מערך חדש במקום לשנות במקום, הסגנון הבלתי משתנה ש-React מעדיף; pending הוא אותו רעיון סינון שמשאיר !t.done. show עובר ב-for...of על ערכים ומדפיס template literal, מחרוזת גרשיים הפוכים עם מצייני ${}. כותרות פתוחות מגיעות מ-map, שהופך כל משימה לכותרתה. הייחוד של JavaScript: אובייקטים כרשומות, שדות פרטיים אמיתיים, ושיטות מערך עם פונקציות חץ שמחליפות רוב הלולאות; המחיר הוא היעדר בדיקת טיפוסים, מאפיין עם שגיאת כתיב נעשה בשקט undefined." }
      },
      {
        langId: "java",
        code: `import java.util.*;

public class TaskManager {
    static class Task {
        final String title;
        boolean done;
        Task(String title) { this.title = title; }
    }

    private final List<Task> tasks = new ArrayList<>();

    void add(String title) { tasks.add(new Task(title)); }
    void complete(int index) { tasks.get(index).done = true; }
    void remove(int index) { tasks.remove(index); }

    List<Task> pending() {
        return tasks.stream().filter(t -> !t.done).toList();
    }

    void show() {
        for (int i = 0; i < tasks.size(); i++) {
            Task t = tasks.get(i);
            System.out.printf("%d. [%s] %s%n", i, t.done ? "x" : " ", t.title);
        }
    }

    public static void main(String[] args) {
        TaskManager tm = new TaskManager();
        tm.add("Buy milk");
        tm.add("Study Java");
        tm.add("Call Dana");
        tm.complete(0);
        tm.show();
        System.out.println("Pending: " +
            tm.pending().stream().map(t -> t.title).toList());
    }
}`,
        note: { en: "How Java does it, line by line. Everything lives in classes: Task is a static nested class, static meaning it does not need an outer instance, with a final title (assigned once in the constructor, the method that builds an object) and a mutable boolean done, false by default. The manager holds private final List<Task> tasks = new ArrayList<>(): List is the interface, the contract of operations, ArrayList is the growable-array implementation behind it, and programming to the interface lets you swap implementations later. The diamond <> infers Task from the left side. add, complete and remove are one-liners addressing by index; tasks.get(index) on a bad index throws IndexOutOfBoundsException, checked for you. pending uses a Stream pipeline: stream() starts it, filter with lambda t -> !t.done keeps open tasks, toList() collects into a new list, leaving the original untouched. show uses a classic indexed for loop because it needs the index, and printf with %d, %s placeholders and %n for a platform newline; the ternary t.done ? x : space picks the mark. main is the entry point the JVM, the Java virtual machine, calls; String[] args are command-line arguments. Trace: complete(0) marks Buy milk, show prints the three lines, and the pending stream maps tasks to titles. Java uniqueness: types declared and checked everywhere before running, explicit structure; the trade-off is the most ceremony of the six for the same logic.", he: "איך Java עושה זאת, שורה שורה. הכול חי במחלקות: Task היא מחלקה מקוננת static, כאשר static אומר שהיא לא צריכה מופע חיצוני, עם title שהוא final (נקבע פעם אחת בבנאי, השיטה שבונה אובייקט) ו-boolean done משתנה, false כברירת מחדל. המנהל מחזיק private final List<Task> tasks = new ArrayList<>(): List הוא הממשק, חוזה הפעולות, ArrayList הוא מימוש המערך הגדל מאחוריו, ותכנות לממשק מאפשר להחליף מימוש אחר כך. היהלום <> מסיק Task מהצד השמאלי. add, complete ו-remove הם שורה אחת ופונים לפי אינדקס; tasks.get(index) באינדקס רע זורק IndexOutOfBoundsException, נבדק בשבילכם. pending משתמש בצינור Stream: stream() מתחיל, filter עם למדא t -> !t.done משאיר פתוחות, toList() אוסף לרשימה חדשה ומשאיר את המקור שלם. show משתמש בלולאת for קלאסית עם אינדקס כי הוא צריך את האינדקס, וב-printf עם מצייני %d, %s ו-%n לשורה חדשה של הפלטפורמה; התנאי המקוצר t.done ? x : רווח בוחר את הסימן. main היא נקודת הכניסה שה-JVM, המכונה הווירטואלית של Java, קוראת לה; String[] args הם ארגומנטי שורת פקודה. מעקב: complete(0) מסמן את Buy milk, show מדפיס שלוש שורות, ו-stream הפתוחות ממפה משימות לכותרות. הייחוד של Java: טיפוסים מוצהרים ונבדקים בכל מקום לפני ריצה, מבנה מפורש; המחיר הוא הכי הרבה טקס מבין השש לאותה לוגיקה." }
      },
      {
        langId: "cpp",
        code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

struct Task {
    string title;
    bool done = false;
};

class TaskManager {
    vector<Task> tasks;
public:
    void add(const string& title) { tasks.push_back({title}); }
    void complete(size_t i) { tasks.at(i).done = true; }
    void remove(size_t i) { tasks.erase(tasks.begin() + i); }

    vector<Task> pending() const {
        vector<Task> out;
        copy_if(tasks.begin(), tasks.end(), back_inserter(out),
                [](const Task& t) { return !t.done; });
        return out;
    }

    void show() const {
        for (size_t i = 0; i < tasks.size(); i++) {
            cout << i << ". [" << (tasks[i].done ? "x" : " ") << "] "
                 << tasks[i].title << "\\n";
        }
    }
};

int main() {
    TaskManager tm;
    tm.add("Buy milk");
    tm.add("Study C++");
    tm.add("Call Dana");
    tm.complete(0);
    tm.show();
    cout << "Pending:";
    for (const auto& t : tm.pending()) cout << " " << t.title << ";";
    cout << "\\n";
}`,
        note: { en: "How C++ does it, line by line. Task is a struct, by default everything public, with string title and bool done = false as a default member initializer, so every new Task starts open. The manager class keeps vector<Task> tasks private (class members are private until public: appears); a vector is a growable array that owns its elements by value, meaning the Task objects live inside the vector memory and are destroyed automatically with it, no new and no delete anywhere, RAII doing the cleanup. add takes const string& title: a reference, an alias to the caller string, const promising not to modify it, avoiding a copy; push_back({title}) builds a Task from the title in place. complete uses tasks.at(i), the bounds-checked access that throws std::out_of_range on a bad index, unlike tasks[i] which does not check. remove erases at begin()+i, an iterator, an object pointing into the vector, and elements shift down. pending is marked const, promising not to modify the manager, and uses the STL algorithm copy_if with back_inserter, an adapter that appends copied elements to out, and a lambda [](const Task& t){ return !t.done; }. show is also const and streams pieces with <<. Trace: complete(0), show prints the list, pending titles print with semicolons. C++ uniqueness: value ownership and zero-cost abstractions, the vector and algorithms compile down to tight code; the trade-off is you must know which access checks and which does not.", he: "איך C++ עושה זאת, שורה שורה. Task הוא struct, כברירת מחדל הכול ציבורי, עם string title ו-bool done = false כמאתחל שדה ברירת מחדל, כך שכל Task חדש מתחיל פתוח. מחלקת המנהל שומרת vector<Task> tasks כפרטי (חברי class פרטיים עד ש-public: מופיע); vector הוא מערך שגדל ובעליו של איבריו לפי ערך, כלומר אובייקטי Task חיים בתוך זיכרון ה-vector ונהרסים אוטומטית איתו, בלי new ובלי delete בשום מקום, RAII עושה את הניקוי. add מקבל const string& title: הפניה, כינוי למחרוזת הקורא, const מבטיח לא לשנות, בלי עותק; push_back({title}) בונה Task מהכותרת במקום. complete משתמש ב-tasks.at(i), הגישה עם בדיקת גבולות שזורקת std::out_of_range באינדקס רע, בניגוד ל-tasks[i] שלא בודק. remove מוחק ב-begin()+i, איטרטור, אובייקט שמצביע לתוך ה-vector, ואיברים זזים למטה. pending מסומן const, מבטיח לא לשנות את המנהל, ומשתמש באלגוריתם STL בשם copy_if עם back_inserter, מתאם שמוסיף איברים מועתקים ל-out, ובלמדא [](const Task& t){ return !t.done; }. גם show הוא const ומזרים חלקים עם <<. מעקב: complete(0), show מדפיס את הרשימה, כותרות פתוחות מודפסות עם נקודה פסיק. הייחוד של C++: בעלות לפי ערך והפשטות באפס עלות, ה-vector והאלגוריתמים מתקמפלים לקוד הדוק; המחיר הוא שחייבים לדעת איזו גישה בודקת ואיזו לא." }
      },
      {
        langId: "c",
        code: `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

#define MAX_TASKS 100
#define TITLE_LEN 64

typedef struct {
    char title[TITLE_LEN];
    bool done;
} Task;

typedef struct {
    Task tasks[MAX_TASKS];
    int count;
} TaskManager;

void add(TaskManager *tm, const char *title) {
    if (tm->count >= MAX_TASKS) return;
    strncpy(tm->tasks[tm->count].title, title, TITLE_LEN - 1);
    tm->tasks[tm->count].title[TITLE_LEN - 1] = '\\0';
    tm->tasks[tm->count].done = false;
    tm->count++;
}

void complete(TaskManager *tm, int index) {
    if (index >= 0 && index < tm->count) tm->tasks[index].done = true;
}

void remove_task(TaskManager *tm, int index) {
    for (int i = index; i < tm->count - 1; i++) tm->tasks[i] = tm->tasks[i + 1];
    tm->count--;
}

void show(const TaskManager *tm) {
    for (int i = 0; i < tm->count; i++) {
        printf("%d. [%s] %s\\n", i, tm->tasks[i].done ? "x" : " ",
               tm->tasks[i].title);
    }
}

int main(void) {
    TaskManager tm = {.count = 0};
    add(&tm, "Buy milk");
    add(&tm, "Study C");
    add(&tm, "Call Dana");
    complete(&tm, 0);
    show(&tm);
    printf("Pending:\\n");
    for (int i = 0; i < tm.count; i++)
        if (!tm.tasks[i].done) printf("- %s\\n", tm.tasks[i].title);
    return 0;
}`,
        note: { en: "How C does it, line by line, and notice how much the other languages were doing for you. There are no classes, no strings, no growable list. A task is a struct with char title[64], a fixed 64-byte buffer, and bool done from stdbool.h. The manager is a struct containing Task tasks[100], a fixed array of one hundred tasks embedded directly inside it, plus count, how many slots are used; capacity is decided at compile time by #define constants. Functions are free-standing and take TaskManager *tm, a pointer to the manager, because C passes by value and they must modify the original; tm->count reads a field through the pointer. add checks capacity and silently returns if full, copies the title with strncpy limited to 63 bytes, then forces the last byte to the null terminator, the zero byte that marks end of string in C, because strncpy does not guarantee it; forgetting that line is a classic buffer bug. complete bounds-checks the index manually. remove_task shifts every later task one slot left in a loop, copying whole structs, then decrements count. There is no pending function returning a list, because C has no list type to return; main just loops and prints open tasks directly. Trace: complete(&tm, 0) passes the address, show prints, pending prints as a bulleted list. C uniqueness: total control and zero hidden cost, you see every byte; the trade-off is fixed limits, manual checks, and bugs the language will not catch.", he: "איך C עושה זאת, שורה שורה, ושימו לב כמה השפות האחרות עשו בשבילכם. אין מחלקות, אין מחרוזות, אין רשימה שגדלה. משימה היא struct עם char title[64], מאגר קבוע של 64 בתים, ו-bool done מ-stdbool.h. המנהל הוא struct שמכיל Task tasks[100], מערך קבוע של מאה משימות מוטמע ישירות בתוכו, ועוד count, כמה מקומות בשימוש; הקיבולת נקבעת בזמן קומפילציה בקבועי #define. פונקציות עומדות לבד ומקבלות TaskManager *tm, מצביע למנהל, כי C מעבירה לפי ערך והן חייבות לשנות את המקור; tm->count קורא שדה דרך המצביע. add בודק קיבולת וחוזר בשקט אם מלא, מעתיק את הכותרת ב-strncpy מוגבל ל-63 בתים, אז מכריח את הבית האחרון למסיים האפס, בית האפס שמסמן סוף מחרוזת ב-C, כי strncpy לא מבטיח זאת; שכחת השורה הזו היא באג מאגר קלאסי. complete בודק גבולות אינדקס ידנית. remove_task מזיז כל משימה מאוחרת מקום אחד שמאלה בלולאה, מעתיק structs שלמים, אז מקטין count. אין פונקציית pending שמחזירה רשימה, כי ל-C אין טיפוס רשימה להחזיר; main פשוט עובר ומדפיס משימות פתוחות ישירות. מעקב: complete(&tm, 0) מעביר את הכתובת, show מדפיס, הפתוחות מודפסות כרשימת נקודות. הייחוד של C: שליטה מלאה ואפס עלות נסתרת, רואים כל בייט; המחיר הוא גבולות קבועים, בדיקות ידניות ובאגים שהשפה לא תתפוס." }
      },
      {
        langId: "csharp",
        code: `using System;
using System.Collections.Generic;
using System.Linq;

class TaskItem
{
    public required string Title { get; init; }
    public bool Done { get; set; }
}

class TaskManager
{
    private readonly List<TaskItem> _tasks = new();

    public void Add(string title) => _tasks.Add(new TaskItem { Title = title });
    public void Complete(int index) => _tasks[index].Done = true;
    public void Remove(int index) => _tasks.RemoveAt(index);

    public IEnumerable<TaskItem> Pending() => _tasks.Where(t => !t.Done);

    public void Show()
    {
        for (int i = 0; i < _tasks.Count; i++)
            Console.WriteLine($"{i}. [{(_tasks[i].Done ? "x" : " ")}] {_tasks[i].Title}");
    }
}

class Program
{
    static void Main()
    {
        var tm = new TaskManager();
        tm.Add("Buy milk");
        tm.Add("Study C#");
        tm.Add("Call Dana");
        tm.Complete(0);
        tm.Show();
        Console.WriteLine("Pending: " +
            string.Join(", ", tm.Pending().Select(t => t.Title)));
    }
}`,
        note: { en: "How C# does it, line by line. TaskItem uses properties: public required string Title { get; init; } means Title must be supplied at creation (required, checked by the compiler) and can be set only then (init), while Done { get; set; } is freely readable and writable; the compiler generates hidden backing fields. The manager holds private readonly List<TaskItem> _tasks = new(): readonly means the list reference cannot be replaced after construction, though its contents change; new() infers the type from the declaration. Add, Complete and Remove are expression-bodied members, the => shorthand for a one-expression method body. Pending returns IEnumerable<TaskItem>, the interface for anything you can iterate, and is implemented with LINQ: _tasks.Where(t => !t.Done) filters lazily, nothing is computed until the caller iterates. Show loops by index and prints an interpolated string, where {i} and the conditional mark are embedded in the text. In Main, var tm infers the type, and string.Join(\", \", tm.Pending().Select(t => t.Title)) projects pending tasks to titles with Select and joins them with commas. Trace: Complete(0) marks Buy milk, Show prints the three lines, pending prints Study C#, Call Dana. C# uniqueness: properties and init/required give Python-like brevity with compile-time guarantees, and LINQ reads like the Python comprehension but type-checked; the trade-off is a larger language surface to learn.", he: "איך C# עושה זאת, שורה שורה. TaskItem משתמש במאפיינים: public required string Title { get; init; } פירושו Title חייב להינתן ביצירה (required, נבדק על ידי המהדר) וניתן לקביעה רק אז (init), בזמן ש-Done { get; set; } קריא וכתיב בחופשיות; המהדר מייצר שדות אחסון נסתרים. המנהל מחזיק private readonly List<TaskItem> _tasks = new(): readonly אומר שהפניית הרשימה לא יכולה להתחלף אחרי הבנייה, אף שתוכנה משתנה; new() מסיק את הטיפוס מההצהרה. Add, Complete ו-Remove הם שיטות בצורת ביטוי, קיצור => לגוף שיטה של ביטוי אחד. Pending מחזיר IEnumerable<TaskItem>, הממשק לכל דבר שניתן לעבור עליו, וממומש ב-LINQ: הביטוי _tasks.Where(t => !t.Done) מסנן בעצלות, כלום לא מחושב עד שהקורא עובר. Show עובר לפי אינדקס ומדפיס מחרוזת אינטרפולציה, שבה {i} וסימן התנאי מוטמעים בטקסט. ב-Main, var tm מסיק את הטיפוס, ו-string.Join(\", \", tm.Pending().Select(t => t.Title)) מקרין משימות פתוחות לכותרות עם Select ומחבר בפסיקים. מעקב: Complete(0) מסמן את Buy milk, Show מדפיס שלוש שורות, הפתוחות מדפיסות Study C#, Call Dana. הייחוד של C#: מאפיינים ו-init/required נותנים קיצור כמו Python עם הבטחות זמן קומפילציה, ו-LINQ נקרא כמו ה-comprehension של Python אבל עם בדיקת טיפוסים; המחיר הוא שפה גדולה יותר ללמוד." }
      }
    ]
  },
  {
    id: "guess-the-number",
    title: { en: "Guess the number game", he: "משחק ניחוש מספר" },
    description: {
      en: "The problem: the computer secretly picks a whole number from 1 to 100. The player types guesses; after each wrong guess the program answers Higher or Lower, and when the guess is right it reports how many attempts it took. The algorithm is a feedback loop: generate randomness, read input, compare, repeat until equal. It is small, but it forces every language to show four things that differ a lot between them. First, randomness: a ready-made randint, a float you scale yourself, a Random object, an engine plus distribution, or an old C generator you must seed, meaning give it a starting value so the sequence differs each run. Second, input: blocking line reading, typed parsing, formatted scanning, or asynchronous callbacks. Third, validation: what happens if the player types letters instead of a number, a crash, a retry, or undefined behavior? Fourth, loop shape: while True with a return inside is the common pattern because the exit condition is in the middle. Note the optimal strategy hiding inside: always guessing the middle halves the range, so at most 7 guesses always suffice for 1..100; that is binary search in disguise. Compare the same line of the game across languages rather than reading six whole programs.",
      he: "הבעיה: המחשב בוחר בסוד מספר שלם מ-1 עד 100. השחקן מקליד ניחושים; אחרי כל ניחוש שגוי התוכנית עונה גבוה יותר או נמוך יותר, וכשהניחוש נכון היא מדווחת כמה ניסיונות לקח. האלגוריתם הוא לולאת משוב: יצירת אקראיות, קריאת קלט, השוואה, חזרה עד שוויון. זה קטן, אבל מכריח כל שפה להראות ארבעה דברים ששונים מאוד ביניהן. ראשון, אקראיות: randint מוכן, מספר עשרוני שמכפילים לבד, אובייקט Random, מנוע ועוד התפלגות, או מחולל C ישן שחייבים לזרוע, כלומר לתת לו ערך התחלה כדי שהרצף ישתנה בכל הרצה. שני, קלט: קריאת שורה חוסמת, פענוח לפי טיפוס, סריקה מעוצבת או callbacks אסינכרוניים. שלישי, ולידציה: מה קורה אם השחקן מקליד אותיות במקום מספר, קריסה, ניסיון חוזר או התנהגות לא מוגדרת? רביעי, צורת לולאה: while True עם return בפנים הוא הדפוס הנפוץ כי תנאי היציאה באמצע. שימו לב לאסטרטגיה האופטימלית שמסתתרת בפנים: ניחוש האמצע תמיד חוצה את הטווח, אז לכל היותר 7 ניחושים תמיד מספיקים ל-1 עד 100; זה חיפוש בינארי בתחפושת. השוו את אותה שורת משחק בין השפות במקום לקרוא שש תוכניות שלמות."
    },
    implementations: [
      {
        langId: "python",
        code: `import random

def play() -> None:
    secret = random.randint(1, 100)
    attempts = 0
    print("I picked a number between 1 and 100.")
    while True:
        guess = int(input("Your guess: "))
        attempts += 1
        if guess < secret:
            print("Higher!")
        elif guess > secret:
            print("Lower!")
        else:
            print(f"Correct in {attempts} attempts!")
            return

if __name__ == "__main__":
    play()`,
        note: { en: "How Python does it. import random loads the standard library module; random.randint(1, 100) returns an integer including both ends, already seeded from the operating system, so no setup. The loop is while True, loop forever, with the exit as return inside the else branch, because you only know you are done after reading a guess. input(\"Your guess: \") prints the prompt and blocks, waits, until Enter, returning the typed line as a string; int(...) converts that string to a number. attempts increments after a successful conversion, so a crashed conversion would not count. The if/elif/else chain compares guess to secret and prints the hint; the success branch prints an f-string with the count and returns, ending play(). The __main__ guard runs play() only when executed directly. Weakness to notice: typing letters makes int() raise ValueError and the program crashes with a traceback, because this version does no validation; the fix is try/except around the conversion. Also note input is blocking and synchronous, the natural style for a console script. Python uniqueness: the whole game in about fifteen readable lines with inclusive randint; the trade-off is errors surface at runtime, not before.", he: "איך Python עושה זאת. import random טוען את מודול הספרייה הסטנדרטית; random.randint(1, 100) מחזיר מספר שלם כולל שני הקצוות, כבר זרוע ממערכת ההפעלה, אז אין הכנה. הלולאה היא while True, לולאה לנצח, עם היציאה כ-return בתוך ענף ה-else, כי יודעים שסיימנו רק אחרי קריאת ניחוש. input(\"Your guess: \") מדפיס את ההנחיה וחוסם, ממתין, עד Enter, ומחזיר את השורה המוקלדת כמחרוזת; int(...) ממיר את המחרוזת למספר. attempts גדל אחרי המרה מוצלחת, אז המרה שקרסה לא תיספר. שרשרת if/elif/else משווה ניחוש לסוד ומדפיסה את הרמז; ענף ההצלחה מדפיס f-string עם הספירה וחוזר, מסיים את play(). שומר __main__ מריץ play() רק בהרצה ישירה. חולשה לשים לב: הקלדת אותיות גורמת ל-int() לזרוק ValueError והתוכנית קורסת עם traceback, כי הגרסה הזו לא עושה ולידציה; התיקון הוא try/except סביב ההמרה. שימו לב גם שהקלט חוסם וסינכרוני, הסגנון הטבעי לסקריפט קונסול. הייחוד של Python: כל המשחק בכחמש עשרה שורות קריאות עם randint כולל קצוות; המחיר הוא ששגיאות צפות בזמן ריצה, לא לפניה." }
      },
      {
        langId: "javascript",
        code: `const readline = require("node:readline");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

console.log("I picked a number between 1 and 100.");

function ask() {
  rl.question("Your guess: ", answer => {
    const guess = Number(answer);
    attempts++;
    if (guess < secret) {
      console.log("Higher!");
      ask();
    } else if (guess > secret) {
      console.log("Lower!");
      ask();
    } else {
      console.log(\`Correct in \${attempts} attempts!\`);
      rl.close();
    }
  });
}
ask();`,
        note: { en: "How JavaScript in Node does it, and why it looks structurally different. Node is built for servers handling many connections, so it has no blocking read-line: waiting must not freeze the single thread. Instead require(\"node:readline\") loads the built-in readline module, createInterface connects it to standard input and output (process.stdin/stdout, the terminal streams), and rl.question(prompt, callback) asks and later calls your callback function with the answer when the user presses Enter. That is why the game is a function ask() that calls itself after each wrong guess: recursion here is not computing, it is re-arming the next question; each call returns immediately, so the call stack does not grow. Randomness: Math.random() returns a float in [0, 1), including 0, excluding 1; multiplying by 100 gives [0, 100), Math.floor rounds down to 0..99, and +1 shifts to 1..100. Forgetting the +1 or using round instead of floor are classic off-by-one bugs. Number(answer) converts the string; letters become NaN, not-a-number, both comparisons are false, so the else branch would wrongly declare Correct, a validation hole worth noticing. On success rl.close() releases the interface so the process can exit; without it Node would hang waiting for input. JavaScript uniqueness: asynchronous, event-driven input even for a toy console game; the trade-off is control flow turned inside out compared with the blocking versions.", he: "איך JavaScript ב-Node עושה זאת, ולמה זה נראה שונה מבנית. Node בנוי לשרתים שמטפלים בהרבה חיבורים, אז אין לו קריאת שורה חוסמת: המתנה אסור שתקפיא את החוט היחיד. במקום זה require(\"node:readline\") טוען את מודול readline המובנה, createInterface מחבר אותו לקלט ולפלט הסטנדרטיים (process.stdin/stdout, זרמי המסוף), ו-rl.question(prompt, callback) שואל ובהמשך קורא לפונקציית ה-callback שלכם עם התשובה כשהמשתמש לוחץ Enter. לכן המשחק הוא פונקציה ask() שקוראת לעצמה אחרי כל ניחוש שגוי: הרקורסיה כאן לא מחשבת, היא מחמשת מחדש את השאלה הבאה; כל קריאה חוזרת מיד, אז מחסנית הקריאות לא גדלה. אקראיות: Math.random() מחזיר מספר עשרוני ב-[0, 1), כולל 0, לא כולל 1; כפל ב-100 נותן [0, 100), Math.floor מעגל למטה ל-0 עד 99, ו-+1 מזיז ל-1 עד 100. שכחת ה-+1 או שימוש ב-round במקום floor הם באגי גבול קלאסיים. Number(answer) ממיר את המחרוזת; אותיות נעשות NaN, לא מספר, שתי ההשוואות שקר, אז ענף ה-else יצהיר בטעות Correct, חור ולידציה שכדאי לשים לב אליו. בהצלחה rl.close() משחרר את הממשק כדי שהתהליך יוכל לצאת; בלעדיו Node ייתקע בהמתנה לקלט. הייחוד של JavaScript: קלט אסינכרוני מונע אירועים גם למשחק קונסול צעצוע; המחיר הוא זרימת בקרה הפוכה לעומת הגרסאות החוסמות." }
      },
      {
        langId: "java",
        code: `import java.util.Random;
import java.util.Scanner;

public class GuessGame {
    public static void main(String[] args) {
        int secret = new Random().nextInt(100) + 1;
        int attempts = 0;
        try (Scanner in = new Scanner(System.in)) {
            System.out.println("I picked a number between 1 and 100.");
            while (true) {
                System.out.print("Your guess: ");
                int guess = in.nextInt();
                attempts++;
                if (guess < secret) System.out.println("Higher!");
                else if (guess > secret) System.out.println("Lower!");
                else {
                    System.out.printf("Correct in %d attempts!%n", attempts);
                    return;
                }
            }
        }
    }
}`,
        note: { en: "How Java does it. new Random().nextInt(100) returns 0..99, the bound is exclusive, so +1 makes 1..100; Java also has nextInt(origin, bound) in newer versions. Input uses Scanner, an object that parses typed values from a stream: new Scanner(System.in) wraps the keyboard stream, and in.nextInt() blocks until the user types something parseable as an int, skipping whitespace. Typing letters throws InputMismatchException and crashes this version, since nothing catches it. The try (Scanner in = ...) syntax is try-with-resources: resources declared in the parentheses are closed automatically when the block ends, on every path including the return inside the loop, Java equivalent of Python with. Closing System.in scanner is harmless here because the program ends anyway. The loop is while (true) with return on success, attempts counted after each successful read, and printf with %d and %n formats the final message. Note everything sits inside a class with public static void main(String[] args), the exact signature the JVM looks for; static means callable without creating an object. Java uniqueness: typed input parsing and automatic resource closing are built into the standard library with compile-time type checks; the trade-off is ceremony, imports, class wrapper and explicit types for a fifteen-line game.", he: "איך Java עושה זאת. new Random().nextInt(100) מחזיר 0 עד 99, הגבול בלעדי, אז +1 עושה 1 עד 100; ל-Java יש גם nextInt(origin, bound) בגרסאות חדשות. הקלט משתמש ב-Scanner, אובייקט שמפענח ערכים לפי טיפוס מזרם: new Scanner(System.in) עוטף את זרם המקלדת, ו-in.nextInt() חוסם עד שהמשתמש מקליד משהו שניתן לפענוח כ-int, מדלג על רווחים. הקלדת אותיות זורקת InputMismatchException ומקריסה את הגרסה הזו, כי כלום לא תופס אותה. תחביר try (Scanner in = ...) הוא try-with-resources: משאבים שמוצהרים בסוגריים נסגרים אוטומטית כשהבלוק מסתיים, בכל נתיב כולל ה-return בתוך הלולאה, המקבילה של Java ל-with של Python. סגירת scanner של System.in לא מזיקה כאן כי התוכנית מסתיימת ממילא. הלולאה היא while (true) עם return בהצלחה, ניסיונות נספרים אחרי כל קריאה מוצלחת, ו-printf עם %d ו-%n מעצב את ההודעה האחרונה. שימו לב שהכול יושב בתוך מחלקה עם public static void main(String[] args), החתימה המדויקת שה-JVM מחפשת; static אומר שניתן לקריאה בלי ליצור אובייקט. הייחוד של Java: פענוח קלט לפי טיפוס וסגירת משאבים אוטומטית מובנים בספרייה הסטנדרטית עם בדיקות טיפוס בזמן קומפילציה; המחיר הוא טקס, imports, עטיפת מחלקה וטיפוסים מפורשים למשחק של חמש עשרה שורות." }
      },
      {
        langId: "cpp",
        code: `#include <iostream>
#include <random>
using namespace std;

int main() {
    random_device rd;
    mt19937 gen(rd());
    uniform_int_distribution<int> dist(1, 100);
    int secret = dist(gen);
    int attempts = 0;

    cout << "I picked a number between 1 and 100.\\n";
    while (true) {
        cout << "Your guess: ";
        int guess;
        if (!(cin >> guess)) return 1;
        attempts++;
        if (guess < secret) cout << "Higher!\\n";
        else if (guess > secret) cout << "Lower!\\n";
        else {
            cout << "Correct in " << attempts << " attempts!\\n";
            return 0;
        }
    }
}`,
        note: { en: "How C++ does it. Randomness is split into an engine and a distribution, the modern C++ design. random_device rd is a source of unpredictable seed values from the operating system; mt19937 gen(rd()) is the Mersenne Twister engine, a fast high-quality generator, seeded with that value; uniform_int_distribution<int> dist(1, 100) shapes engine output into evenly distributed integers including both ends, and dist(gen) draws the secret. This replaces the old rand() % 100 trick, which is biased and low quality. Input and output are streams: cout << text inserts into the output stream, cin >> guess extracts a typed int, skipping whitespace and blocking for the keyboard. The check if (!(cin >> guess)) return 1; tests whether extraction succeeded; on letters or end-of-input the stream enters a fail state and the program exits with code 1 instead of looping forever on garbage, a guard the Python and Java versions lack. attempts increments only after a successful read. The loop is while (true) with return 0 on success, 0 being the conventional success exit code. using namespace std lets the code write cout instead of std::cout, convenient in examples, discouraged in headers. C++ uniqueness: properly engineered randomness and type-aware stream I/O with explicit failure checks; the trade-off is three objects to learn before your first random number.", he: "איך C++ עושה זאת. אקראיות מתחלקת למנוע ולהתפלגות, התכנון המודרני של C++. random_device rd הוא מקור לערכי זרע בלתי צפויים ממערכת ההפעלה; mt19937 gen(rd()) הוא מנוע Mersenne Twister, מחולל מהיר ואיכותי, זרוע בערך הזה; uniform_int_distribution<int> dist(1, 100) מעצב את פלט המנוע למספרים שלמים בהתפלגות אחידה כולל שני הקצוות, ו-dist(gen) שולף את הסוד. זה מחליף את טריק rand() % 100 הישן, שמוטה ודל איכות. קלט ופלט הם זרמים: cout << text מכניס לזרם הפלט, cin >> guess מחלץ int לפי טיפוס, מדלג על רווחים וחוסם למקלדת. הבדיקה if (!(cin >> guess)) return 1; בודקת אם החילוץ הצליח; באותיות או בסוף קלט הזרם נכנס למצב כשל והתוכנית יוצאת עם קוד 1 במקום ללולא לנצח על זבל, שומר שלגרסאות Python ו-Java אין. attempts גדל רק אחרי קריאה מוצלחת. הלולאה היא while (true) עם return 0 בהצלחה, כאשר 0 הוא קוד היציאה המוסכם להצלחה. using namespace std מאפשר לכתוב cout במקום std::cout, נוח בדוגמאות, לא מומלץ בכותרות. הייחוד של C++: אקראיות מהונדסת כראוי וקלט/פלט זרמים מודע טיפוסים עם בדיקות כשל מפורשות; המחיר הוא שלושה אובייקטים ללמוד לפני המספר האקראי הראשון." }
      },
      {
        langId: "c",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    srand((unsigned)time(NULL));       // seed the generator
    int secret = rand() % 100 + 1;     // 1..100
    int attempts = 0;

    printf("I picked a number between 1 and 100.\\n");
    while (1) {
        int guess;
        printf("Your guess: ");
        if (scanf("%d", &guess) != 1) return 1;
        attempts++;
        if (guess < secret) printf("Higher!\\n");
        else if (guess > secret) printf("Lower!\\n");
        else {
            printf("Correct in %d attempts!\\n", attempts);
            return 0;
        }
    }
}`,
        note: { en: "How C does it, with the oldest tools. srand((unsigned)time(NULL)) seeds the generator with the current time in seconds; seed means the starting value of a deterministic sequence, so without this line rand() produces the identical sequence every run and the secret is always the same, the classic beginner bug. rand() % 100 + 1 takes the remainder modulo 100, giving 0..99, plus 1; this is slightly biased because RAND_MAX is not a multiple of 100, and rand quality is poor, fine for a game, never for security. Output is printf with format specifiers: %d where an int goes. Input is scanf(\"%d\", &guess): scanf needs the address of guess, &guess, because it must write into your variable, and C passes by value; forgetting the & is a famous crash. scanf returns how many items it successfully converted, so != 1 catches letters or end-of-input and exits instead of looping on an uninitialized guess. The loop while (1) is C idiom for forever, since C originally had no boolean type; return 0 ends with success. Note the prompt has no newline: printf buffers output, and on most terminals reading from stdin flushes it, but in pipes the prompt can appear late, another C sharp edge. C uniqueness: everything explicit, seed, address, format, return code; the trade-off is every safety net is your own responsibility.", he: "איך C עושה זאת, עם הכלים הישנים ביותר. srand((unsigned)time(NULL)) זורע את המחולל בזמן הנוכחי בשניות; זרע הוא ערך ההתחלה של רצף דטרמיניסטי, אז בלי השורה הזו rand() מפיק את אותו רצף בכל הרצה והסוד תמיד זהה, באג המתחילים הקלאסי. rand() % 100 + 1 לוקח שארית מודולו 100, נותן 0 עד 99, ועוד 1; זה מוטה מעט כי RAND_MAX אינו כפולה של 100, ואיכות rand ירודה, בסדר למשחק, לעולם לא לאבטחה. הפלט הוא printf עם מצייני פורמט: %d במקום שבו נכנס int. הקלט הוא scanf(\"%d\", &guess): scanf צריך את הכתובת של guess, &guess, כי הוא חייב לכתוב לתוך המשתנה שלכם, ו-C מעבירה לפי ערך; שכחת ה-& היא קריסה מפורסמת. scanf מחזיר כמה פריטים המיר בהצלחה, אז != 1 תופס אותיות או סוף קלט ויוצא במקום ללולא על guess לא מאותחל. הלולאה while (1) היא ביטוי C ללנצח, כי ל-C במקור לא היה טיפוס בוליאני; return 0 מסיים בהצלחה. שימו לב שלנחיה אין שורה חדשה: printf מאגר פלט, וברוב המסופים קריאה מ-stdin שוטפת אותו, אבל בצינורות ההנחיה יכולה להופיע באיחור, עוד קצה חד של C. הייחוד של C: הכול מפורש, זרע, כתובת, פורמט, קוד החזרה; המחיר הוא שכל רשת ביטחון היא באחריותכם." }
      },
      {
        langId: "csharp",
        code: `using System;

class Program
{
    static void Main()
    {
        int secret = Random.Shared.Next(1, 101);  // upper bound exclusive
        int attempts = 0;
        Console.WriteLine("I picked a number between 1 and 100.");

        while (true)
        {
            Console.Write("Your guess: ");
            if (!int.TryParse(Console.ReadLine(), out int guess))
            {
                Console.WriteLine("Please type a whole number.");
                continue;
            }
            attempts++;
            if (guess < secret) Console.WriteLine("Higher!");
            else if (guess > secret) Console.WriteLine("Lower!");
            else
            {
                Console.WriteLine($"Correct in {attempts} attempts!");
                return;
            }
        }
    }
}`,
        note: { en: "How C# does it. Random.Shared is a ready-made, thread-safe random generator provided by the runtime, no seeding or object creation needed; Next(1, 101) returns 1..100 because the upper bound is exclusive, the most common off-by-one trap in this game, which is why the comment spells it out. Input is two steps: Console.ReadLine() blocks and returns the whole typed line as a string (or null at end-of-input), then int.TryParse converts it. TryParse is the Try pattern: instead of throwing an exception on bad input like int.Parse, it returns true or false and delivers the parsed value through an out parameter, out int guess, a variable the method fills in. That makes validation one if: on letters it prints Please type a whole number and continue jumps to the next loop iteration without counting an attempt, the friendliest behavior of the six versions. Console.Write prints the prompt without a newline, WriteLine with one, and the final message uses string interpolation, $\"...{attempts}...\". The loop is while (true) with return on success. C# uniqueness: safe parsing without exceptions and a shared random generator are first-class library citizens; the trade-off is more concepts, out parameters and exclusive bounds, before the game starts.", he: "איך C# עושה זאת. Random.Shared הוא מחולל אקראי מוכן ובטוח לחוטים שמספק זמן הריצה, בלי זריעה או יצירת אובייקט; Next(1, 101) מחזיר 1 עד 100 כי הגבול העליון בלעדי, מלכודת הגבול הנפוצה ביותר במשחק הזה, ולכן ההערה מפרטת זאת. הקלט בשני צעדים: Console.ReadLine() חוסם ומחזיר את כל השורה המוקלדת כמחרוזת (או null בסוף קלט), אז int.TryParse ממיר אותה. TryParse הוא דפוס Try: במקום לזרוק חריגה על קלט רע כמו int.Parse, הוא מחזיר true או false ומוסר את הערך המפוענח דרך פרמטר out, out int guess, משתנה שהשיטה ממלאת. זה הופך ולידציה ל-if אחד: באותיות מדפיס Please type a whole number ו-continue קופץ לאיטרציה הבאה בלי לספור ניסיון, ההתנהגות הידידותית ביותר מבין שש הגרסאות. Console.Write מדפיס הנחיה בלי שורה חדשה, WriteLine עם, וההודעה האחרונה משתמשת באינטרפולציית מחרוזות, $\"...{attempts}...\". הלולאה היא while (true) עם return בהצלחה. הייחוד של C#: פענוח בטוח בלי חריגות ומחולל אקראי משותף הם אזרחים ממדרגה ראשונה בספרייה; המחיר הוא יותר מושגים, פרמטרי out וגבולות בלעדיים, לפני שהמשחק מתחיל." }
      }
    ]
  },
  {
    id: "word-counter",
    title: { en: "Text file word counter", he: "ספירת מילים בקובץ טקסט" },
    description: {
      en: "The problem: given a text file whose name arrives as a command-line argument (extra words typed after the program name, like python word_counter.py book.txt), count how often each word appears and print the ten most common with their counts, plus how many unique words exist. A word here is defined by the program, usually a run of letters and apostrophes, lowercased so The and the count as one; punctuation and digits act as separators. This is the classic first real program because it touches the four pillars at once: file input, string processing, a dictionary or map (a key-to-value store, here word to count), and sorting by value. The interesting comparison is where the counting structure comes from: a ready-made Counter, a Map you increment by hand, a stream collector, an unordered_map, a hand-built array with linear search because C has no dictionary, or LINQ GroupBy. Also watch argument handling: every version checks that a filename was actually given and prints a usage message otherwise, and what happens with a missing file or a huge file read fully into memory. Ties in counts are ordered differently by each language, so outputs may differ in order for equal counts; that is correct behavior, not a bug.",
      he: "הבעיה: בהינתן קובץ טקסט ששמו מגיע כארגומנט שורת פקודה (מילים נוספות שמוקלדות אחרי שם התוכנית, כמו python word_counter.py book.txt), ספרו כמה פעמים כל מילה מופיעה והדפיסו את עשר הנפוצות ביותר עם ספירותיהן, ועוד כמה מילים ייחודיות קיימות. מילה כאן מוגדרת על ידי התוכנית, בדרך כלל רצף אותיות וגרשיים, באותיות קטנות כך ש-The ו-the נספרות כאחת; פיסוק וספרות הם מפרידים. זו התוכנית האמיתית הראשונה הקלאסית כי היא נוגעת בארבעת העמודים בבת אחת: קלט קבצים, עיבוד מחרוזות, מילון או מפה (אחסון מפתח לערך, כאן מילה לספירה), ומיון לפי ערך. ההשוואה המעניינת היא מאיפה מגיע מבנה הספירה: Counter מוכן, Map שמגדילים ידנית, אספן stream, unordered_map, מערך בנוי ידנית עם חיפוש ליניארי כי ל-C אין מילון, או LINQ GroupBy. שימו לב גם לטיפול בארגומנטים: כל גרסה בודקת ששם קובץ באמת ניתן ומדפיסה הודעת שימוש אחרת, ומה קורה עם קובץ חסר או קובץ ענק שנקרא כולו לזיכרון. שוויונות בספירה מסודרים אחרת בכל שפה, אז פלטים יכולים להיות שונים בסדר לספירות שוות; זו התנהגות נכונה, לא באג."
    },
    implementations: [
      {
        langId: "python",
        code: `import re
import sys
from collections import Counter
from pathlib import Path

def count_words(path: str) -> Counter:
    text = Path(path).read_text(encoding="utf-8").lower()
    words = re.findall(r"[a-z']+", text)
    return Counter(words)

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python word_counter.py <file>")
        raise SystemExit(1)
    counts = count_words(sys.argv[1])
    print(f"Total words: {sum(counts.values())}, unique: {len(counts)}")
    for word, n in counts.most_common(10):
        print(f"{word}: {n}")`,
        note: { en: "How Python does it. Path(path).read_text(encoding=\"utf-8\") reads the whole file into one string, pathlib being the modern object-oriented path API; .lower() normalizes case. re.findall(r\"[a-z']+\", text) applies a regular expression: the character class [a-z'] means lowercase letters or apostrophe, + means one or more in a row, and findall returns every maximal run, so punctuation, spaces and digits simply separate words and never appear in results; the r prefix makes it a raw string so backslashes stay literal. Counter(words) is a dict subclass from collections built exactly for counting: it tallies each word, and counts.most_common(10) returns the ten highest (word, count) pairs already sorted, the step other languages write manually. sys.argv is the argument list where argv[0] is the script name and argv[1] the filename; the length check prints usage and raise SystemExit(1) exits with an error code. sum(counts.values()) totals all occurrences, len(counts) is the unique count. The function returns the Counter and the __main__ guard handles command-line concerns, separating logic from I/O so count_words can be imported and tested. Python uniqueness: three standard-library tools, pathlib, re and Counter, replace pages of manual code; the trade-off is the whole file sits in memory, fine for books, wrong for gigabytes.", he: "איך Python עושה זאת. Path(path).read_text(encoding=\"utf-8\") קורא את כל הקובץ למחרוזת אחת, כאשר pathlib הוא ממשק הנתיבים המודרני מונחה האובייקטים; .lower() מנרמל אותיות. re.findall(r\"[a-z']+\", text) מפעיל ביטוי רגולרי: מחלקת התווים [a-z'] פירושה אותיות קטנות או גרש, + פירושו אחד או יותר ברצף, ו-findall מחזיר כל רצף מרבי, כך שפיסוק, רווחים וספרות פשוט מפרידים מילים ולעולם לא מופיעים בתוצאות; קידומת r הופכת זאת למחרוזת גולמית כדי שקווים נטויים יישארו מילוליים. Counter(words) הוא תת מחלקה של dict מ-collections שנבנתה בדיוק לספירה: היא סופרת כל מילה, ו-counts.most_common(10) מחזיר את עשרת הזוגות (מילה, ספירה) הגבוהים כבר ממוינים, הצעד ששפות אחרות כותבות ידנית. sys.argv היא רשימת הארגומנטים שבה argv[0] הוא שם הסקריפט ו-argv[1] שם הקובץ; בדיקת האורך מדפיסה שימוש ו-raise SystemExit(1) יוצא עם קוד שגיאה. sum(counts.values()) מסכם כל הופעות, len(counts) הוא ספירת הייחודיות. הפונקציה מחזירה את Counter ושומר __main__ מטפל בענייני שורת פקודה, מפריד לוגיקה מקלט/פלט כדי ש-count_words יוכל להיות מיובא ונבדק. הייחוד של Python: שלושה כלי ספרייה סטנדרטית, pathlib, re ו-Counter, מחליפים עמודי קוד ידני; המחיר הוא שכל הקובץ יושב בזיכרון, בסדר לספרים, שגוי לגיגה-בתים." }
      },
      {
        langId: "javascript",
        code: `const fs = require("node:fs");

function countWords(path) {
  const text = fs.readFileSync(path, "utf8").toLowerCase();
  const words = text.match(/[a-z']+/g) ?? [];
  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

const file = process.argv[2];
if (!file) {
  console.log("Usage: node word_counter.js <file>");
  process.exit(1);
}
const counts = countWords(file);
const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
console.log(\`Unique words: \${counts.size}\`);
for (const [word, n] of top) console.log(\`\${word}: \${n}\`);`,
        note: { en: "How JavaScript in Node does it. require(\"node:fs\") loads the filesystem module; fs.readFileSync(path, \"utf8\") reads the whole file synchronously, blocking until done, which is acceptable in a command-line tool but would freeze a server; the async version is fs.promises.readFile. text.match(/[a-z']+/g) is a regex literal: slashes delimit the pattern, [a-z']+ matches runs of lowercase letters and apostrophes, and the g flag means global, find all matches, returning an array or null when nothing matches, hence ?? []: the nullish coalescing operator substitutes an empty array only for null or undefined. Counting uses a Map, the proper key-value structure (a plain object would also work but inherits prototype keys like constructor that can collide with real words). The increment idiom counts.set(word, (counts.get(word) ?? 0) + 1) reads the current count or 0 the first time, adds one, stores back. For ranking, [...counts.entries()] spreads the map entries, [word, count] pairs, into an array because Maps preserve insertion order but do not sort; sort((a, b) => b[1] - a[1]) orders descending by count, since a comparator returning negative means a first; slice(0, 10) takes the top ten. process.argv[2] is the first user argument because argv[0] is node and argv[1] is the script. JavaScript uniqueness: regex literals and Map are built into the language; the trade-off is manual counting and sorting steps Python and C# package for you.", he: "איך JavaScript ב-Node עושה זאת. require(\"node:fs\") טוען את מודול מערכת הקבצים; fs.readFileSync(path, \"utf8\") קורא את כל הקובץ סינכרונית, חוסם עד הסיום, מקובל בכלי שורת פקודה אבל יקפיא שרת; הגרסה האסינכרונית היא fs.promises.readFile. text.match(/[a-z']+/g) הוא ליטרל ביטוי רגולרי: קווים נטויים תוחמים את התבנית, [a-z']+ מתאים רצפי אותיות קטנות וגרשיים, ודגל g פירושו גלובלי, מצא כל ההתאמות, מחזיר מערך או null כשכלום לא מתאים, ולכן ?? []: אופרטור האיחוד האפסי מחליף במערך ריק רק עבור null או undefined. הספירה משתמשת ב-Map, מבנה מפתח-ערך הראוי (אובייקט פשוט גם יעבוד אבל יורש מפתחות אב-טיפוס כמו constructor שיכולים להתנגש במילים אמיתיות). ביטוי ההגדלה counts.set(word, (counts.get(word) ?? 0) + 1) קורא את הספירה הנוכחית או 0 בפעם הראשונה, מוסיף אחד, שומר בחזרה. לדירוג, [...counts.entries()] מפזר את רשומות המפה, זוגות [מילה, ספירה], למערך כי Map שומר סדר הכנסה אבל לא ממיין; sort((a, b) => b[1] - a[1]) מסדר יורד לפי ספירה, כי משווה שמחזיר שלילי פירושו a קודם; slice(0, 10) לוקח את עשרת הראשונים. process.argv[2] הוא ארגומנט המשתמש הראשון כי argv[0] הוא node ו-argv[1] הוא הסקריפט. הייחוד של JavaScript: ליטרלי ביטויים רגולריים ו-Map מובנים בשפה; המחיר הוא צעדי ספירה ומיון ידניים ש-Python ו-C# אורזות בשבילכם." }
      },
      {
        langId: "java",
        code: `import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import java.util.stream.*;

public class WordCounter {
    public static void main(String[] args) throws IOException {
        if (args.length < 1) {
            System.out.println("Usage: java WordCounter <file>");
            return;
        }
        String text = Files.readString(Path.of(args[0])).toLowerCase();
        Map<String, Long> counts = Arrays.stream(text.split("[^a-z']+"))
            .filter(w -> !w.isEmpty())
            .collect(Collectors.groupingBy(w -> w, Collectors.counting()));

        System.out.println("Unique words: " + counts.size());
        counts.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
            .limit(10)
            .forEach(e -> System.out.println(e.getKey() + ": " + e.getValue()));
    }
}`,
        note: { en: "How Java does it, as one stream pipeline. Files.readString(Path.of(args[0])) reads the whole file as text using the modern NIO file API; main declares throws IOException, meaning file errors propagate and crash with a stack trace instead of being handled, acceptable in a demo, not in production. The counting pipeline: text.split(\"[^a-z']+\") splits on runs of characters that are not lowercase letters or apostrophes, the ^ inside brackets meaning negation, producing words plus empty strings at boundaries; Arrays.stream turns the array into a stream; filter removes empties; collect(Collectors.groupingBy(w -> w, Collectors.counting())) groups identical words and counts each group, producing Map<String, Long>, Long because counting returns long. Ranking is a second pipeline over counts.entrySet(), the set of key-value pairs: sorted with Map.Entry.comparingByValue().reversed() orders by count descending, limit(10) keeps ten, forEach prints each entry. The explicit type witness Map.Entry.<String, Long>comparingByValue() helps the compiler infer types in this spot. Notice there is no manual loop or mutable counter anywhere; the whole algorithm is two declarative pipelines. Java uniqueness: collectors turn grouping and counting into composable library operations with full type checking; the trade-off is verbosity and generics syntax that takes time to read fluently.", he: "איך Java עושה זאת, כצינור stream אחד. Files.readString(Path.of(args[0])) קורא את כל הקובץ כטקסט בממשק הקבצים המודרני NIO; main מצהיר throws IOException, כלומר שגיאות קבצים מתפשטות ומקריסות עם stack trace במקום להיות מטופלות, מקובל בהדגמה, לא בייצור. צינור הספירה: text.split(\"[^a-z']+\") מפצל על רצפי תווים שאינם אותיות קטנות או גרשיים, כאשר ^ בתוך סוגריים פירושו שלילה, מפיק מילים ועוד מחרוזות ריקות בגבולות; Arrays.stream הופך את המערך ל-stream; filter מסיר ריקים; collect(Collectors.groupingBy(w -> w, Collectors.counting())) מקבץ מילים זהות וסופר כל קבוצה, מפיק Map<String, Long>, כאשר Long כי counting מחזיר long. הדירוג הוא צינור שני על counts.entrySet(), קבוצת זוגות המפתח-ערך: sorted עם Map.Entry.comparingByValue().reversed() מסדר לפי ספירה יורד, limit(10) משאיר עשר, forEach מדפיס כל רשומה. עד הטיפוס המפורש Map.Entry.<String, Long>comparingByValue() עוזר למהדר להסיק טיפוסים בנקודה הזו. שימו לב שאין לולאה ידנית או מונה משתנה בשום מקום; כל האלגוריתם הוא שני צינורות הצהרתיים. הייחוד של Java: collectors הופכים קיבוץ וספירה לפעולות ספרייה ניתנות להרכבה עם בדיקת טיפוסים מלאה; המחיר הוא מילוליות ותחביר גנריקס שלוקח זמן לקרוא בשטף." }
      },
      {
        langId: "cpp",
        code: `#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <unordered_map>
#include <vector>
#include <algorithm>
#include <cctype>
using namespace std;

int main(int argc, char* argv[]) {
    if (argc < 2) {
        cout << "Usage: ./word_counter <file>\\n";
        return 1;
    }
    ifstream in(argv[1]);
    if (!in) { cerr << "Cannot open file\\n"; return 1; }

    unordered_map<string, int> counts;
    string token;
    while (in >> token) {                 // whitespace-separated tokens
        string word;
        for (char c : token)
            if (isalpha((unsigned char)c) || c == '\\'')
                word += tolower((unsigned char)c);
        if (!word.empty()) counts[word]++;
    }

    vector<pair<string, int>> sorted(counts.begin(), counts.end());
    sort(sorted.begin(), sorted.end(),
         [](const auto& a, const auto& b) { return a.second > b.second; });

    cout << "Unique words: " << counts.size() << "\\n";
    for (size_t i = 0; i < min<size_t>(sorted.size(), 10); i++)
        cout << sorted[i].first << ": " << sorted[i].second << "\\n";
    return 0;
}`,
        note: { en: "How C++ does it, streaming instead of reading the whole file. ifstream in(argv[1]) opens the file as an input stream; if (!in) checks it actually opened, and cerr is the error output stream, separate from cout so errors do not pollute normal output. The loop while (in >> token) extracts whitespace-separated tokens one at a time until the stream ends, so memory stays small regardless of file size, unlike the read-everything versions. Each token is then cleaned character by character: isalpha keeps letters, apostrophes are kept, tolower lowercases; the cast to unsigned char matters because passing a negative char value to these functions is undefined behavior. Counting uses unordered_map<string, int>, a hash table: counts[word]++ looks up the word, creates it with value 0 if absent, then increments, average O(1) per word. A hash map has no useful order, so ranking copies entries into vector<pair<string,int>> and sorts with a lambda comparing .second, the count, descending. min<size_t>(sorted.size(), 10) guards files with fewer than ten unique words. argc counts arguments including the program name, argv holds them. C++ uniqueness: streaming input, hash-map counting and algorithm sorting with no garbage collector and full control; the trade-off is manual token cleaning and sharp edges like the unsigned char cast.", he: "איך C++ עושה זאת, בזרימה במקום קריאת כל הקובץ. ifstream in(argv[1]) פותח את הקובץ כזרם קלט; if (!in) בודק שהוא באמת נפתח, ו-cerr הוא זרם פלט השגיאות, נפרד מ-cout כדי ששגיאות לא יזהמו פלט רגיל. הלולאה while (in >> token) מחלצת טוקנים מופרדי רווחים אחד אחד עד שהזרם מסתיים, כך שהזיכרון נשאר קטן בלי קשר לגודל הקובץ, בניגוד לגרסאות קוראות הכול. כל טוקן אז מנוקה תו אחר תו: isalpha משאיר אותיות, גרשיים נשמרים, tolower מקטין; ההמרה ל-unsigned char חשובה כי העברת ערך char שלילי לפונקציות האלה היא התנהגות לא מוגדרת. הספירה משתמשת ב-unordered_map<string, int>, טבלת גיבוב: counts[word]++ מחפש את המילה, יוצר אותה עם ערך 0 אם חסרה, אז מגדיל, בממוצע O(1) למילה. למפת גיבוב אין סדר שימושי, אז הדירוג מעתיק רשומות ל-vector<pair<string,int>> וממיין בלמדא שמשווה .second, הספירה, יורד. min<size_t>(sorted.size(), 10) שומר על קבצים עם פחות מעשר מילים ייחודיות. argc סופר ארגומנטים כולל שם התוכנית, argv מחזיק אותם. הייחוד של C++: קלט זורם, ספירת מפת גיבוב ומיון אלגוריתמי בלי אוסף זבל ועם שליטה מלאה; המחיר הוא ניקוי טוקנים ידני וקצוות חדים כמו המרת unsigned char." }
      },
      {
        langId: "c",
        code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

#define MAX_WORDS 4096
#define WORD_LEN 64

typedef struct {
    char word[WORD_LEN];
    int count;
} Entry;

static int by_count_desc(const void *a, const void *b) {
    return ((const Entry *)b)->count - ((const Entry *)a)->count;
}

int main(int argc, char *argv[]) {
    if (argc < 2) { printf("Usage: ./word_counter <file>\\n"); return 1; }
    FILE *f = fopen(argv[1], "r");
    if (!f) { perror("fopen"); return 1; }

    static Entry entries[MAX_WORDS];
    int unique = 0;
    char buf[WORD_LEN];
    int len = 0, c;
    while ((c = fgetc(f)) != EOF) {
        if (isalpha(c) || c == '\\'') {
            if (len < WORD_LEN - 1) buf[len++] = tolower(c);
        } else if (len > 0) {
            buf[len] = '\\0';
            int found = -1;
            for (int i = 0; i < unique; i++)
                if (strcmp(entries[i].word, buf) == 0) { found = i; break; }
            if (found >= 0) entries[found].count++;
            else if (unique < MAX_WORDS) {
                strcpy(entries[unique].word, buf);
                entries[unique].count = 1;
                unique++;
            }
            len = 0;
        }
    }
    fclose(f);

    qsort(entries, unique, sizeof(Entry), by_count_desc);
    printf("Unique words: %d\\n", unique);
    for (int i = 0; i < unique && i < 10; i++)
        printf("%s: %d\\n", entries[i].word, entries[i].count);
    return 0;
}`,
        note: { en: "How C does it, building every piece by hand, because the standard library has no dictionary, no string type and no regex. The dictionary is a fixed array static Entry entries[4096], each Entry a struct with char word[64] and int count; static keeps this large array off the stack. unique tracks how many slots are used, so capacity limits are hard: words beyond 4096 unique, or longer than 63 letters, are silently truncated or dropped. Tokenizing is character by character: fgetc(f) reads one character, returning EOF, a special end-of-file value, at the end; letters and apostrophes accumulate lowercased into buf, and any other character ends the current word if len > 0. The word is then looked up by linear search, strcmp comparing strings character by character returning 0 when equal, scanning all known words for every new word, which is O(unique) per word and gets slow on large vocabularies; a hash table would fix it but C makes you write it. Found words increment count; new words are strcpy-copied into the next slot. Ranking uses qsort, the standard quicksort, with a comparator function pointer by_count_desc that receives void pointers, untyped addresses, casts them back to Entry*, and returns the count difference so larger counts sort first. C uniqueness: zero hidden machinery, this is literally what Counter does under the hood; the trade-off is fixed limits, quadratic lookup, and every buffer your responsibility.", he: "איך C עושה זאת, בונה כל חלק ידנית, כי לספרייה הסטנדרטית אין מילון, אין טיפוס מחרוזת ואין ביטויים רגולריים. המילון הוא מערך קבוע static Entry entries[4096], כל Entry הוא struct עם char word[64] ו-int count; static שומר את המערך הגדול הזה מחוץ למחסנית. unique עוקב כמה מקומות בשימוש, אז גבולות הקיבולת קשיחים: מילים מעבר ל-4096 ייחודיות, או ארוכות מ-63 אותיות, נחתכות או נזרקות בשקט. הפירוק הוא תו אחר תו: fgetc(f) קורא תו אחד, מחזיר EOF, ערך סוף קובץ מיוחד, בסוף; אותיות וגרשיים מצטברים באותיות קטנות לתוך buf, וכל תו אחר מסיים את המילה הנוכחית אם len > 0. המילה אז מחופשת בחיפוש ליניארי, strcmp משווה מחרוזות תו אחר תו ומחזיר 0 בשוויון, סורק את כל המילים הידועות לכל מילה חדשה, שהוא O(unique) למילה ומאט באוצרות מילים גדולים; טבלת גיבוב תתקן זאת אבל C מכריחה לכתוב אותה. מילים שנמצאו מגדילות count; מילים חדשות מועתקות ב-strcpy למקום הבא. הדירוג משתמש ב-qsort, המיון המהיר הסטנדרטי, עם מצביע לפונקציית השוואה by_count_desc שמקבלת מצביעי void, כתובות בלי טיפוס, ממירה אותם בחזרה ל-Entry*, ומחזירה את הפרש הספירות כך שספירות גדולות ממוינות ראשונות. הייחוד של C: אפס מנגנונים נסתרים, זה מילולית מה ש-Counter עושה מתחת למכסה; המחיר הוא גבולות קבועים, חיפוש ריבועי, וכל מאגר באחריותכם." }
      },
      {
        langId: "csharp",
        code: `using System;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;

class Program
{
    static void Main(string[] args)
    {
        if (args.Length < 1)
        {
            Console.WriteLine("Usage: dotnet run -- <file>");
            return;
        }
        string text = File.ReadAllText(args[0]).ToLowerInvariant();
        var counts = Regex.Matches(text, "[a-z']+")
            .Select(m => m.Value)
            .GroupBy(w => w)
            .Select(g => new { Word = g.Key, Count = g.Count() })
            .OrderByDescending(x => x.Count)
            .ToList();

        Console.WriteLine($"Unique words: {counts.Count}");
        foreach (var row in counts.Take(10))
            Console.WriteLine($"{row.Word}: {row.Count}");
    }
}`,
        note: { en: "How C# does it, as a LINQ pipeline. File.ReadAllText(args[0]) reads the whole file into a string in one call; ToLowerInvariant lowercases using culture-independent rules, avoiding surprises like the Turkish dotted I. Regex.Matches(text, \"[a-z']+\") finds every run of lowercase letters and apostrophes, returning a collection of Match objects; Select(m => m.Value) projects each match to its text. Then GroupBy(w => w) buckets identical words together, each group having Key, the word, and being itself a sequence of the occurrences; Select builds an anonymous type, a temporary compiler-generated shape with Word and Count properties, where g.Count() counts the group. OrderByDescending(x => x.Count) sorts by count, ToList() executes the deferred query and materializes the results, so counts.Count is the unique-word total and Take(10) yields the top ten for printing with interpolated strings. Notice the algorithm reads in the order you would describe it: matches, words, groups, counts, sorted. C# uniqueness: regex, file reading and LINQ compose into a sentence-like pipeline with compile-time type safety; the trade-off is the whole file in memory and deferred execution semantics to understand, the query does nothing until ToList or iteration.", he: "איך C# עושה זאת, כצינור LINQ. File.ReadAllText(args[0]) קורא את כל הקובץ למחרוזת בקריאה אחת; ToLowerInvariant מקטין אותיות בכללים שלא תלויים בתרבות, מונע הפתעות כמו ה-I המנוקד הטורקי. Regex.Matches(text, \"[a-z']+\") מוצא כל רצף אותיות קטנות וגרשיים, מחזיר אוסף אובייקטי Match; Select(m => m.Value) מקרין כל התאמה לטקסט שלה. אז GroupBy(w => w) מקבץ מילים זהות יחד, לכל קבוצה יש Key, המילה, והיא עצמה רצף ההופעות; Select בונה טיפוס אנונימי, צורה זמנית שנוצרת על ידי המהדר עם מאפייני Word ו-Count, כאשר g.Count() סופר את הקבוצה. OrderByDescending(x => x.Count) ממיין לפי ספירה, ToList() מבצע את השאילתה הדחויה ומממש את התוצאות, כך ש-counts.Count הוא סך המילים הייחודיות ו-Take(10) מוסר את עשרת הראשונים להדפסה במחרוזות אינטרפולציה. שימו לב שהאלגוריתם נקרא בסדר שהייתם מתארים אותו: התאמות, מילים, קבוצות, ספירות, ממוין. הייחוד של C#: ביטויים רגולריים, קריאת קבצים ו-LINQ מתרכבים לצינור דמוי משפט עם בטיחות טיפוסים בזמן קומפילציה; המחיר הוא כל הקובץ בזיכרון וסמנטיקת ביצוע דחוי להבין, השאילתה לא עושה כלום עד ToList או מעבר." }
      }
    ]
  }
];

export const syntaxDiffs: SyntaxDiff[] = [
  {
    topic: { en: "Printing output", he: "הדפסת פלט" },
    rows: [
      { langId: "python", syntax: `print("Hello", name)`, note: { en: "Printing means writing text to the console, the terminal window, for the user or for debugging. Python print is a built-in function: print(\"Hello\", name) converts each argument to text, joins them with a single space automatically, and adds a newline at the end. If name is Dana the output is Hello Dana. You can change the separator with sep= and the ending with end=\"\" to stay on the same line. Use print for scripts and debugging; for formatted numbers prefer f-strings inside print. It always writes text, so printing a list shows its representation, which is handy while debugging.", he: "הדפסה היא כתיבת טקסט לקונסול, חלון המסוף, למשתמש או לדיבוג. print של Python היא פונקציה מובנית: print(\"Hello\", name) ממיר כל ארגומנט לטקסט, מחבר אותם ברווח אחד אוטומטית, ומוסיף שורה חדשה בסוף. אם name הוא Dana הפלט הוא Hello Dana. אפשר לשנות מפריד עם sep= וסיום עם end=\"\" כדי להישאר באותה שורה. השתמשו ב-print לסקריפטים ולדיבוג; למספרים מעוצבים העדיפו f-strings בתוך print. היא תמיד כותבת טקסט, אז הדפסת רשימה מראה את הייצוג שלה, נוח בזמן דיבוג." } },
      { langId: "javascript", syntax: `console.log("Hello", name);`, note: { en: "In JavaScript, console is an object provided by the browser or Node, and console.log writes to the developer console, not onto the web page itself; page content needs DOM manipulation instead. It accepts any values separated by commas, prints them space-separated with a newline, and importantly can print objects and arrays in an expandable, inspectable form, which makes it the main debugging tool. console.error and console.warn print at different severity levels, often colored and filterable. In production code, remove or silence debug logs, they leak information and slow things down.", he: "ב-JavaScript, console הוא אובייקט שמספק הדפדפן או Node, ו-console.log כותב לקונסול המפתחים, לא לתוך דף הווב עצמו; תוכן דף צריך מניפולציית DOM במקום. הוא מקבל כל ערכים מופרדים בפסיקים, מדפיס אותם מופרדי רווח עם שורה חדשה, וחשוב מכך יכול להדפיס אובייקטים ומערכים בצורה ניתנת להרחבה ולבדיקה, מה שהופך אותו לכלי הדיבוג העיקרי. console.error ו-console.warn מדפיסים ברמות חומרה שונות, לרוב צבעוניות וניתנות לסינון. בקוד ייצור הסירו או השתיקו לוגי דיבוג, הם מדליפים מידע ומאטים." } },
      { langId: "java", syntax: `System.out.println("Hello " + name);`, note: { en: "Java printing goes through System.out, the standard output stream object. println prints its argument plus a newline, print stays on the same line, and printf formats with placeholders like %s for text and %d for integers. Because Java is statically typed, \"Hello \" + name uses string concatenation: the + operator converts name to text and glues it. There is no print function standing alone, everything is a method on an object, which is why the call is long. For real logging in applications use a logging framework instead of System.out, so messages get levels, timestamps and destinations.", he: "הדפסה ב-Java עוברת דרך System.out, אובייקט זרם הפלט הסטנדרטי. println מדפיס את הארגומנט שלו ועוד שורה חדשה, print נשאר באותה שורה, ו-printf מעצב עם מצייני מקום כמו %s לטקסט ו-%d למספרים שלמים. כי Java בעלת טיפוסים סטטיים, \"Hello \" + name משתמש בשרשור מחרוזות: אופרטור + ממיר את name לטקסט ומדביק אותו. אין פונקציית print שעומדת לבד, הכול שיטה על אובייקט, ולכן הקריאה ארוכה. ללוגינג אמיתי ביישומים השתמשו במסגרת לוגינג במקום System.out, כדי שהודעות יקבלו רמות, חותמות זמן ויעדים." } },
      { langId: "cpp", syntax: `cout << "Hello " << name << '\\n';`, note: { en: "C++ prints by streaming values into cout, the console output stream, with the insertion operator <<, read it as send this into cout. Each << sends one piece, so \"Hello \", then name, then a newline character, chained left to right. You must #include <iostream> to get cout, and it lives in the std namespace, hence std::cout in strict code. The type of each value decides how it prints, no format specifiers needed, which is safer than C printf. Prefer a plain newline character over std::endl in loops, because endl also flushes the buffer every time and is slower.", he: "C++ מדפיסה בהזרמת ערכים לתוך cout, זרם פלט הקונסול, עם אופרטור ההכנסה <<, קראו זאת שלח את זה לתוך cout. כל << שולח חלק אחד, אז \"Hello \", אז name, אז תו שורה חדשה, בשרשרת משמאל לימין. חייבים #include <iostream> כדי לקבל cout, והוא חי במרחב השמות std, לכן std::cout בקוד קפדני. הטיפוס של כל ערך מחליט איך הוא מודפס, בלי מצייני פורמט, בטוח יותר מ-printf של C. העדיפו תו שורה חדשה רגיל על std::endl בלולאות, כי endl גם שוטף את המאגר בכל פעם ואיטי יותר." } },
      { langId: "c", syntax: `printf("Hello %s\\n", name);`, note: { en: "C printf prints according to a format string: the text contains placeholders, %s for a string, %d for an int, %f for a double, and the following arguments fill them in order. The newline is not automatic; the backslash-n in the string is an escape sequence meaning newline character, and without it the next output continues on the same line. The danger: printf trusts the format string completely. If %d receives a string, or placeholders outnumber arguments, behavior is undefined, garbage or a crash, and the compiler can only warn. This is also why user input must never be the format string itself, a classic security hole.", he: "printf של C מדפיס לפי מחרוזת פורמט: הטקסט מכיל מצייני מקום, %s למחרוזת, %d ל-int, %f ל-double, והארגומנטים הבאים ממלאים אותם לפי הסדר. השורה החדשה לא אוטומטית; הקו הנטוי ו-n במחרוזת הם רצף בריחה שפירושו תו שורה חדשה, ובלעדיו הפלט הבא ממשיך באותה שורה. הסכנה: printf בוטח במחרוזת הפורמט לגמרי. אם %d מקבל מחרוזת, או מצייני מקום רבים מהארגומנטים, ההתנהגות לא מוגדרת, זבל או קריסה, והמהדר יכול רק להזהיר. לכן גם קלט משתמש לעולם לא יהיה מחרוזת הפורמט עצמה, חור אבטחה קלאסי." } },
      { langId: "csharp", syntax: `Console.WriteLine($"Hello {name}");`, note: { en: "C# prints through the Console class: Console.WriteLine adds a newline, Console.Write does not. The dollar sign before the string enables interpolation: {name} inside the text is replaced by the variable value, and format specifiers after a colon, like {price:F2}, control decimal places. This reads better than concatenation and avoids placeholder-order mistakes of the C style. WriteLine also accepts format strings with {0}, {1} placeholders. For application logging use a logger rather than Console, so output can be leveled, structured and redirected without code changes.", he: "C# מדפיסה דרך מחלקת Console: Console.WriteLine מוסיף שורה חדשה, Console.Write לא. סימן הדולר לפני המחרוזת מאפשר אינטרפולציה: {name} בתוך הטקסט מוחלף בערך המשתנה, ומפרטי פורמט אחרי נקודתיים, כמו {price:F2}, שולטים בספרות עשרוניות. זה נקרא טוב יותר משרשור ומונע טעויות סדר מצייני מקום בסגנון C. WriteLine מקבל גם מחרוזות פורמט עם מצייני {0}, {1}. ללוגינג יישומי השתמשו בלוגר במקום Console, כדי שפלט יוכל לקבל רמות, מבנה והפניה בלי שינויי קוד." } }
    ]
  },
  {
    topic: { en: "Variables and types", he: "משתנים וטיפוסים" },
    rows: [
      { langId: "python", syntax: `age = 28\nname = "Dana"\npi = 3.14`, note: { en: "A variable is a name bound to a value. Python is dynamically typed: the name has no fixed type, the value does, so age = 28 binds age to an int and later age = \"old\" is legal, if unwise. There is no declaration keyword; first assignment creates the name. Optional type hints, age: int = 28, document intent and let tools like mypy check your code, but Python itself ignores them at runtime. The flexibility speeds writing small programs; the cost is type mistakes surface only when that line runs, so tests matter more.", he: "משתנה הוא שם קשור לערך. Python בעלת טיפוסים דינמיים: לשם אין טיפוס קבוע, לערך יש, אז age = 28 קושר את age ל-int ואחר כך age = \"old\" חוקי, אם לא חכם. אין מילת הצהרה; שיוך ראשון יוצר את השם. רמזי טיפוס אופציונליים, age: int = 28, מתעדים כוונה ומאפשרים לכלים כמו mypy לבדוק את הקוד, אבל Python עצמה מתעלמת מהם בזמן ריצה. הגמישות מזרזת כתיבת תוכניות קטנות; המחיר הוא שטעויות טיפוס צפות רק כשהשורה רצה, אז בדיקות חשובות יותר." } },
      { langId: "javascript", syntax: `let age = 28;\nconst name = "Dana";`, note: { en: "JavaScript is also dynamically typed, but declaration keywords matter. let age = 28 creates a reassignable variable scoped to the enclosing block, the braces it sits in. const name = \"Dana\" creates a binding that cannot be reassigned; note the object it points to can still be mutated, const freezes the name, not the contents. The old var is function-scoped and hoisted, meaning usable before its line in confusing ways, so modern code avoids it. Default to const, use let only when reassignment is truly needed; that signals intent and prevents accidental overwrites.", he: "גם JavaScript בעלת טיפוסים דינמיים, אבל מילות ההצהרה חשובות. let age = 28 יוצר משתנה שניתן לשיוך מחדש, מוגבל לבלוק המקיף, הסוגריים המסולסלים שבהם הוא יושב. const name = \"Dana\" יוצר קישור שלא ניתן לשיוך מחדש; שימו לב שהאובייקט שהוא מצביע עליו עדיין יכול להשתנות, const מקפיא את השם, לא את התוכן. var הישן מוגבל לפונקציה ומורם, כלומר שמיש לפני השורה שלו בדרכים מבלבלות, אז קוד מודרני נמנע ממנו. ברירת מחדל const, let רק כששיוך מחדש באמת נדרש; זה מסמן כוונה ומונע דריסות מקריות." } },
      { langId: "java", syntax: `int age = 28;\nString name = "Dana";\nfinal double PI = 3.14;`, note: { en: "Java is statically typed: every variable declares its type first, int age, String name, and the compiler verifies assignments before the program runs, so age = \"old\" never compiles. final double PI makes a constant that cannot be reassigned; by convention constants are UPPER_CASE. var, since Java 10, infers the type from the initializer for local variables, var age = 28 is still an int, just spelled shorter; it does not make Java dynamic. Primitive types like int and double store values directly, while String is an object type. The strictness catches errors early; the cost is more text per declaration.", he: "Java בעלת טיפוסים סטטיים: כל משתנה מצהיר את טיפוסו קודם, int age, String name, והמהדר מאמת שיוכים לפני שהתוכנית רצה, אז age = \"old\" לעולם לא מתקמפל. final double PI יוצר קבוע שלא ניתן לשיוך מחדש; לפי המוסכמה קבועים באותיות גדולות. var, מאז Java 10, מסיק את הטיפוס מהמאתחל למשתנים מקומיים, var age = 28 עדיין int, רק כתוב קצר יותר; זה לא הופך את Java לדינמית. טיפוסים פרימיטיביים כמו int ו-double שומרים ערכים ישירות, בזמן ש-String הוא טיפוס אובייקט. הקפדנות תופסת שגיאות מוקדם; המחיר הוא יותר טקסט להצהרה." } },
      { langId: "cpp", syntax: `int age = 28;\nstring name = "Dana";\nconst double PI = 3.14;`, note: { en: "C++ is statically typed like Java: int age, string name (std::string, a real string class, unlike C), and the compiler checks everything. const double PI is a constant; constexpr goes further, a value computed at compile time, usable where the compiler needs a fixed number, like array sizes. auto infers the type from the initializer, auto age = 28 is int, essential when types are long template names. A key C++ trait: variables hold values directly and are destroyed at scope exit, which is what makes RAII work. References, int& r = age, create aliases, a second name for the same variable.", he: "C++ בעלת טיפוסים סטטיים כמו Java: int age, string name (std::string, מחלקת מחרוזת אמיתית, בניגוד ל-C), והמהדר בודק הכול. const double PI הוא קבוע; constexpr הולך רחוק יותר, ערך שמחושב בזמן קומפילציה, שמיש היכן שהמהדר צריך מספר קבוע, כמו גדלי מערכים. auto מסיק את הטיפוס מהמאתחל, auto age = 28 הוא int, חיוני כשטיפוסים הם שמות תבניות ארוכים. תכונת מפתח של C++: משתנים מחזיקים ערכים ישירות ונהרסים ביציאה מהסקופ, מה שגורם ל-RAII לעבוד. הפניות, int& r = age, יוצרות כינויים, שם שני לאותו משתנה." } },
      { langId: "c", syntax: `int age = 28;\nchar name[] = "Dana";\nconst double PI = 3.14;`, note: { en: "C is statically typed with the smallest set of types: int, double, char for a single character. There is no string type; char name[] = \"Dana\" creates an array of characters D, a, n, a plus a terminating zero byte, and the array size is fixed at creation. const double PI promises not to modify, checked by the compiler. Sizes of types can vary by platform, int is usually 4 bytes but not guaranteed, so portable code uses fixed-width types like int32_t from stdint.h. Uninitialized local variables contain garbage, whatever was in memory; C never zeroes them for you.", he: "C בעלת טיפוסים סטטיים עם קבוצת הטיפוסים הקטנה ביותר: int, double, char לתו יחיד. אין טיפוס מחרוזת; char name[] = \"Dana\" יוצר מערך תווים D, a, n, a ועוד בית אפס מסיים, וגודל המערך קבוע ביצירה. const double PI מבטיח לא לשנות, נבדק על ידי המהדר. גדלי טיפוסים יכולים להשתנות בין פלטפורמות, int בדרך כלל 4 בתים אבל לא מובטח, אז קוד נייד משתמש בטיפוסי רוחב קבוע כמו int32_t מ-stdint.h. משתנים מקומיים לא מאותחלים מכילים זבל, מה שהיה בזיכרון; C לעולם לא מאפסת אותם בשבילכם." } },
      { langId: "csharp", syntax: `int age = 28;\nstring name = "Dana";\nvar pi = 3.14;`, note: { en: "C# is statically typed: int age, string name, checked at compile time. var pi = 3.14 infers double from the initializer; var is not dynamic, the type is fixed once inferred, and var requires an initializer. const declares a compile-time constant, readonly a field assignable only during construction, so each object can have its own readonly value. string is a built-in alias for System.String, and int for System.Int32; value types like int copy on assignment, reference types like string share the object. Nullable types, int? age = null, explicitly allow absence, with the compiler warning about possible nulls.", he: "C# בעלת טיפוסים סטטיים: int age, string name, נבדק בזמן קומפילציה. var pi = 3.14 מסיק double מהמאתחל; var אינו דינמי, הטיפוס קבוע אחרי ההסקה, ו-var דורש מאתחל. const מצהיר קבוע זמן קומפילציה, readonly שדה שניתן לשיוך רק בזמן בנייה, כך שלכל אובייקט יכול להיות ערך readonly משלו. string הוא כינוי מובנה ל-System.String, ו-int ל-System.Int32; טיפוסי ערך כמו int מועתקים בשיוך, טיפוסי הפניה כמו string חולקים את האובייקט. טיפוסים ניתנים לאפס, int? age = null, מאפשרים היעדר במפורש, עם אזהרות מהדר על null אפשרי." } },
      { langId: "css", syntax: `:root { --brand: #e65923; }\ncolor: var(--brand);`, note: { en: "CSS custom properties are the closest thing CSS has to variables, but they behave differently from programming variables: they are live values resolved where used, they inherit down the element tree, and they can be redefined for a subtree or a media condition, which is what makes theming work. Define --brand on :root for global availability, use it with var(--brand), and var(--brand, red) supplies a fallback if undefined. They hold raw token values, so arithmetic needs calc(). A component can expose its own variables as a styling API for whoever uses it.", he: "מאפיינים מותאמים של CSS הם הדבר הקרוב ביותר למשתנים ב-CSS, אבל הם מתנהגים אחרת ממשתני תכנות: הם ערכים חיים שמחושבים היכן שבשימוש, עוברים בירושה במורד עץ האלמנטים, וניתנים להגדרה מחדש לתת עץ או לתנאי מדיה, מה שגורם לערכות נושא לעבוד. הגדירו --brand על :root לזמינות גלובלית, השתמשו בו עם var(--brand), ו-var(--brand, red) נותן חלופה אם לא מוגדר. הם מחזיקים ערכי טוקן גולמיים, אז חשבון צריך calc(). רכיב יכול לחשוף משתנים משלו כממשק עיצוב למי שמשתמש בו." } }
    ]
  },
  {
    topic: { en: "For loop", he: "לולאת for" },
    rows: [
      { langId: "python", syntax: `for i in range(5):\n    print(i)\nfor fruit in fruits:\n    print(fruit)`, note: { en: "Python for always iterates over items of an iterable, something that can produce values one by one: a list, a string, a file, a generator. There is no C-style counter loop; for numbers use range(5), which lazily produces 0,1,2,3,4, end exclusive. for fruit in fruits gives each value directly, no index bookkeeping. When you need both, enumerate(fruits) yields (index, value) pairs, and zip(a, b) walks two collections in parallel. Modifying a list while iterating it skips elements; iterate over a copy, list(items), if you must remove during the loop.", he: "for של Python תמיד עובר על פריטי דבר שניתן לעבור עליו, משהו שיכול להפיק ערכים אחד אחד: רשימה, מחרוזת, קובץ, גנרטור. אין לולאת מונה בסגנון C; למספרים השתמשו ב-range(5), שמפיק בעצלות 0,1,2,3,4, סוף בלעדי. for fruit in fruits נותן כל ערך ישירות, בלי הנהלת אינדקס. כשצריך שניהם, enumerate(fruits) מוסר זוגות (אינדקס, ערך), ו-zip(a, b) עובר על שני אוספים במקביל. שינוי רשימה תוך מעבר עליה מדלג על איברים; עברו על עותק, list(items), אם חייבים להסיר במהלך הלולאה." } },
      { langId: "javascript", syntax: `for (let i = 0; i < 5; i++) { }\nfor (const fruit of fruits) { }`, note: { en: "JavaScript has both shapes. The classic for (let i = 0; i < 5; i++) has three parts: initialize once, condition checked before each round, update after each round; use it when the index itself matters. for (const fruit of fruits) iterates values of any iterable, arrays, strings, Maps, and is the default choice. The trap is for...in, with in instead of of: it iterates property keys as strings, including inherited ones, meant for objects, and using it on arrays gives string indexes and surprises. Array methods like forEach, map and filter often replace loops entirely.", he: "ל-JavaScript יש שתי הצורות. ה-for הקלאסי (let i = 0; i < 5; i++) בעל שלושה חלקים: אתחול פעם אחת, תנאי שנבדק לפני כל סיבוב, עדכון אחרי כל סיבוב; השתמשו בו כשהאינדקס עצמו חשוב. for (const fruit of fruits) עובר על ערכי כל דבר שניתן לעבור עליו, מערכים, מחרוזות, Maps, והוא בחירת ברירת המחדל. המלכודת היא for...in, עם in במקום of: הוא עובר על מפתחות מאפיינים כמחרוזות, כולל מורשים, מיועד לאובייקטים, ושימוש בו על מערכים נותן אינדקסי מחרוזת והפתעות. שיטות מערך כמו forEach, map ו-filter לרוב מחליפות לולאות לגמרי." } },
      { langId: "java", syntax: `for (int i = 0; i < 5; i++) { }\nfor (String fruit : fruits) { }`, note: { en: "Java classic for matches C style: initialize, condition, update, with the counter scoped to the loop. The enhanced for, for (String fruit : fruits), reads for each fruit in fruits, the colon separating variable from collection; it works on arrays and anything Iterable. It gives no index and cannot modify the collection structure during iteration; if you need position or removal while looping, use the classic loop or an Iterator with its remove method. Removing from a list inside for-each throws ConcurrentModificationException, a fail-fast guard. Streams often replace transformation loops.", he: "for קלאסי של Java תואם סגנון C: אתחול, תנאי, עדכון, כשהמונה מוגבל ללולאה. ה-for המשופר, for (String fruit : fruits), נקרא לכל fruit ב-fruits, הנקודתיים מפרידות משתנה מאוסף; הוא עובד על מערכים ועל כל Iterable. הוא לא נותן אינדקס ולא יכול לשנות את מבנה האוסף במהלך מעבר; אם צריך מיקום או הסרה תוך לולאה, השתמשו בלולאה הקלאסית או ב-Iterator עם שיטת remove שלו. הסרה מרשימה בתוך for-each זורקת ConcurrentModificationException, שומר כשל מהיר. Streams לרוב מחליפים לולאות המרה." } },
      { langId: "cpp", syntax: `for (int i = 0; i < 5; i++) { }\nfor (const auto& fruit : fruits) { }`, note: { en: "C++ classic for is C style. The range-based for, for (const auto& fruit : fruits), iterates any container with begin/end. The const auto& part matters: auto deduces the element type, & takes a reference so elements are not copied each round, const promises not to modify; dropping the & silently copies every element, expensive for strings and objects. Use auto& without const when you intend to modify elements in place. Structured bindings, for (auto& [key, value] : map), unpack pairs directly. Erasing from a container while range-looping it invalidates iterators and is undefined behavior.", he: "for קלאסי של C++ הוא סגנון C. ה-for מבוסס הטווח, for (const auto& fruit : fruits), עובר על כל מכולה עם begin/end. חלק const auto& חשוב: auto מסיק את טיפוס האיבר, & לוקח הפניה כדי שאיברים לא יועתקו בכל סיבוב, const מבטיח לא לשנות; השמטת ה-& מעתיקה בשקט כל איבר, יקר למחרוזות ולאובייקטים. השתמשו ב-auto& בלי const כשמתכוונים לשנות איברים במקום. קשירות מבניות, for (auto& [key, value] : map), מפרקות זוגות ישירות. מחיקה ממכולה תוך לולאת טווח מבטלת איטרטורים והיא התנהגות לא מוגדרת." } },
      { langId: "c", syntax: `for (int i = 0; i < 5; i++) { }\nfor (int i = 0; i < count; i++) { }`, note: { en: "C has only the classic for: initialize, condition, update. There is no for-each because arrays do not carry their length; a function receiving an array actually receives a pointer to the first element, so the count must travel as a separate parameter, for (int i = 0; i < count; i++). The sizeof trick for length works only where the array was declared, not after passing it to a function. The loop variable declared in the for, int i, is scoped to the loop in modern C (C99 and later). Off-by-one errors, using <= instead of <, read one element past the end with no error message.", he: "ל-C יש רק for קלאסי: אתחול, תנאי, עדכון. אין for-each כי מערכים לא נושאים את אורכם; פונקציה שמקבלת מערך באמת מקבלת מצביע לאיבר הראשון, אז הספירה חייבת לנסוע כפרמטר נפרד, for (int i = 0; i < count; i++). טריק sizeof לאורך עובד רק היכן שהמערך הוצהר, לא אחרי העברתו לפונקציה. משתנה הלולאה שמוצהר ב-for, int i, מוגבל ללולאה ב-C מודרני (C99 ומעלה). שגיאות גבול, שימוש ב-<= במקום <, קוראות איבר אחד מעבר לסוף בלי הודעת שגיאה." } },
      { langId: "csharp", syntax: `for (int i = 0; i < 5; i++) { }\nforeach (var fruit in fruits) { }`, note: { en: "C# classic for is C style. foreach (var fruit in fruits) is its own keyword iterating anything IEnumerable, the interface for sequences; arrays, lists, dictionaries and LINQ queries all qualify. Like Java, foreach gives no index and forbids modifying the collection during iteration, throwing InvalidOperationException. When you need the index, either classic for or LINQ Select with an index overload. foreach over a string yields char values. Because LINQ queries are lazy, foreach is also the moment a query actually executes, which can surprise if the source changed since the query was defined.", he: "for קלאסי של C# הוא סגנון C. foreach (var fruit in fruits) היא מילת מפתח בפני עצמה שעוברת על כל IEnumerable, הממשק לרצפים; מערכים, רשימות, מילונים ושאילתות LINQ כולם מתאימים. כמו Java, foreach לא נותן אינדקס ואוסר לשנות את האוסף במהלך מעבר, זורק InvalidOperationException. כשצריך אינדקס, או for קלאסי או LINQ Select עם עומס אינדקס. foreach על מחרוזת מוסר ערכי char. כי שאילתות LINQ עצלות, foreach הוא גם הרגע שבו שאילתה באמת מבוצעת, מה שיכול להפתיע אם המקור השתנה מאז שהשאילתה הוגדרה." } }
    ]
  },
  {
    topic: { en: "Functions", he: "פונקציות" },
    rows: [
      { langId: "python", syntax: `def greet(name: str, punct: str = "!") -> str:\n    return f"Hello {name}{punct}"`, note: { en: "A function packages reusable logic with inputs, parameters, and an output, return value. Python defines with def, a colon, and an indented body; no braces. Parameters can have defaults, punct = \"!\", used when the caller omits them, and callers can pass by name, greet(name=\"Dana\", punct=\"?\"), making call sites self-documenting. *args collects extra positional arguments into a tuple, **kwargs extra named ones into a dict. Type hints, name: str -> str, are documentation checked by external tools, not enforced at runtime. Functions are values: you can store, pass and return them, which enables decorators and callbacks.", he: "פונקציה אורזת לוגיקה לשימוש חוזר עם קלטים, פרמטרים, ופלט, ערך החזרה. Python מגדירה עם def, נקודתיים וגוף מוזח; בלי סוגריים מסולסלים. לפרמטרים יכולות להיות ברירות מחדל, punct = \"!\", בשימוש כשהקורא משמיט אותם, וקוראים יכולים להעביר בשם, greet(name=\"Dana\", punct=\"?\"), מה שהופך מקומות קריאה למתעדים את עצמם. *args אוסף ארגומנטים נוספים לפי מיקום לטאפל, **kwargs נוספים בשם למילון. רמזי טיפוס, name: str -> str, הם תיעוד שנבדק על ידי כלים חיצוניים, לא נאכף בזמן ריצה. פונקציות הן ערכים: אפשר לאחסן, להעביר ולהחזיר אותן, מה שמאפשר דקורטורים ו-callbacks." } },
      { langId: "javascript", syntax: `function greet(name) { return "Hello " + name; }\nconst greet2 = (name) => \`Hello \${name}\`;`, note: { en: "JavaScript functions are values, first-class citizens. A declaration, function greet(name) {...}, is hoisted, usable before its line. An arrow function, const greet2 = (name) => `Hello ${name}`, is a compact expression form, ideal for callbacks passed to map, filter and event handlers; with one expression the return is implicit. Arrow functions do not have their own this, they inherit it from the surrounding scope, which is usually what you want in callbacks and a bug source when used as object methods. Parameters can have defaults, and rest parameters, ...args, collect extras into a real array.", he: "פונקציות JavaScript הן ערכים, אזרחיות ממדרגה ראשונה. הצהרה, function greet(name) {...}, מורמת, שמישה לפני השורה שלה. פונקציית חץ, const greet2 = (name) => `Hello ${name}`, היא צורת ביטוי קומפקטית, אידיאלית ל-callbacks שמועברים ל-map, filter ומטפלי אירועים; עם ביטוי אחד ההחזרה מרומזת. לפונקציות חץ אין this משלהן, הן יורשות אותו מהסקופ המקיף, בדרך כלל מה שרוצים ב-callbacks ומקור באגים כשמשתמשים בהן כשיטות אובייקט. לפרמטרים יכולות להיות ברירות מחדל, ופרמטרי שארית, ...args, אוספים נוספים למערך אמיתי." } },
      { langId: "java", syntax: `static String greet(String name) {\n    return "Hello " + name;\n}`, note: { en: "In Java, functions are called methods and must live inside a class; there are no free-standing functions. The signature declares return type first, then name, then typed parameters: static String greet(String name). static means the method belongs to the class, callable as ClassName.greet(...) without an object; instance methods instead operate on an object and can access its fields. Overloading allows several methods with the same name and different parameter types, chosen at compile time. Java passes everything by value: primitives copy, object references copy the reference, so a method can mutate an object but not reseat the caller variable.", he: "ב-Java פונקציות נקראות שיטות וחייבות לחיות בתוך מחלקה; אין פונקציות חופשיות. החתימה מצהירה טיפוס החזרה קודם, אז שם, אז פרמטרים עם טיפוס: static String greet(String name). static אומר שהשיטה שייכת למחלקה, ניתנת לקריאה כ-ClassName.greet(...) בלי אובייקט; שיטות מופע במקום זאת פועלות על אובייקט ויכולות לגשת לשדותיו. העמסה מאפשרת כמה שיטות באותו שם וטיפוסי פרמטרים שונים, נבחרת בזמן קומפילציה. Java מעבירה הכול לפי ערך: פרימיטיביים מועתקים, הפניות אובייקט מעתיקות את ההפניה, אז שיטה יכולה לשנות אובייקט אבל לא להחליף את משתנה הקורא." } },
      { langId: "cpp", syntax: `string greet(const string& name) {\n    return "Hello " + name;\n}`, note: { en: "C++ allows free functions outside classes, like C, plus methods inside classes. The signature is return type, name, typed parameters. const string& name passes by reference, an alias to the caller string with a no-modify promise, avoiding a copy; passing string by value would copy the whole text. Overloading works like Java, and templates generalize one function across types. Default parameter values are allowed, declared in the header. A function must be declared before use, which is why header files list declarations and .cpp files hold definitions. Marking a method const promises it does not modify the object.", he: "C++ מאפשרת פונקציות חופשיות מחוץ למחלקות, כמו C, ועוד שיטות בתוך מחלקות. החתימה היא טיפוס החזרה, שם, פרמטרים עם טיפוס. const string& name מעביר בהפניה, כינוי למחרוזת הקורא עם הבטחת אי שינוי, בלי עותק; העברת string לפי ערך הייתה מעתיקה את כל הטקסט. העמסה עובדת כמו Java, ותבניות מכלילות פונקציה אחת על פני טיפוסים. ערכי פרמטר ברירת מחדל מותרים, מוצהרים בכותרת. פונקציה חייבת להיות מוצהרת לפני שימוש, ולכן קבצי כותרת מונים הצהרות וקבצי .cpp מחזיקים הגדרות. סימון שיטה const מבטיח שהיא לא משנה את האובייקט." } },
      { langId: "c", syntax: `const char *greet(void) {\n    return "Hello";\n}`, note: { en: "C functions declare return type first and typed parameters; void in the parameter list explicitly means no parameters, while empty parentheses historically meant unspecified, so always write void. There is no overloading: one name, one function, which is why the standard library has printf, fprintf, sprintf variants. There are no default values and no references; to modify caller data you pass pointers. Returning const char* here returns a pointer to a string literal, which lives for the whole program, so it is safe; returning a pointer to a local array would dangle. Functions must be declared before use, hence prototypes in headers.", he: "פונקציות C מצהירות טיפוס החזרה קודם ופרמטרים עם טיפוס; void ברשימת הפרמטרים פירושו במפורש אין פרמטרים, בזמן שסוגריים ריקים היסטורית פירושם לא צוין, אז תמיד כתבו void. אין העמסה: שם אחד, פונקציה אחת, ולכן לספרייה הסטנדרטית יש גרסאות printf, fprintf, sprintf. אין ערכי ברירת מחדל ואין הפניות; כדי לשנות נתוני קורא מעבירים מצביעים. החזרת const char* כאן מחזירה מצביע לליטרל מחרוזת, שחי כל התוכנית, אז בטוח; החזרת מצביע למערך מקומי הייתה תלויה. פונקציות חייבות להיות מוצהרות לפני שימוש, לכן אבטיפוסים בכותרות." } },
      { langId: "csharp", syntax: `static string Greet(string name, string punct = "!")\n    => $"Hello {name}{punct}";`, note: { en: "C# methods live in classes like Java, with PascalCase names by convention: Greet, not greet. The example is an expression-bodied member: => followed by one expression replaces braces and return. Optional parameters with defaults, string punct = \"!\", and named arguments at the call site mirror Python convenience, checked at compile time. Local functions can be declared inside another method, capturing its variables. Parameters pass by value by default; ref, out and in modifiers change that explicitly. async methods return Task and are named with the Async suffix by convention. Overloading and generics are both available.", he: "שיטות C# חיות במחלקות כמו Java, עם שמות PascalCase לפי המוסכמה: Greet, לא greet. הדוגמה היא שיטה בצורת ביטוי: => ואחריו ביטוי אחד מחליף סוגריים מסולסלים ו-return. פרמטרים אופציונליים עם ברירות מחדל, string punct = \"!\", וארגומנטים בשם במקום הקריאה משקפים את נוחות Python, נבדקים בזמן קומפילציה. פונקציות מקומיות יכולות להיות מוצהרות בתוך שיטה אחרת וללכוד את משתניה. פרמטרים עוברים לפי ערך כברירת מחדל; משני ref, out ו-in משנים זאת במפורש. שיטות async מחזירות Task ונקראות בסיומת Async לפי המוסכמה. העמסה וגנריקס שניהם זמינים." } }
    ]
  },
  {
    topic: { en: "Conditionals", he: "תנאים" },
    rows: [
      { langId: "python", syntax: `if score >= 90:\n    grade = "A"\nelif score >= 70:\n    grade = "C"\nelse:\n    grade = "F"`, note: { en: "A conditional runs different code depending on a boolean test. Python writes if, elif (else if contracted), else, each followed by a colon, and indentation, consistent spaces, defines which lines belong to each branch; there are no braces, so indentation is syntax, not style. Comparisons chain naturally: 70 <= score < 90 works. Truthiness: empty list, empty string, 0 and None count as false, everything else true, so if items: means if non-empty. The ternary form, \"pass\" if ok else \"fail\", is an expression producing a value, read it as value-if-condition-else-other. Beware comparing floats with ==, use a tolerance.", he: "תנאי מריץ קוד שונה לפי מבחן בוליאני. Python כותבת if, elif (else if מכווץ), else, כל אחד ואחריו נקודתיים, והזחה, רווחים עקביים, מגדירה אילו שורות שייכות לכל ענף; אין סוגריים מסולסלים, אז הזחה היא תחביר, לא סגנון. השוואות משורשרות טבעית: 70 <= score < 90 עובד. אמיתיות: רשימה ריקה, מחרוזת ריקה, 0 ו-None נחשבים שקר, כל השאר אמת, אז if items: פירושו אם לא ריק. הצורה המקוצרת, \"pass\" if ok else \"fail\", היא ביטוי שמפיק ערך, קראו זאת ערך-אם-תנאי-אחרת-אחר. היזהרו מהשוואת מספרים עשרוניים ב-==, השתמשו בסובלנות." } },
      { langId: "javascript", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "JavaScript conditionals use parentheses around the test and braces for blocks; single statements may omit braces, but keeping them prevents bugs when adding lines later. The critical trap is equality: == performs type coercion, converting operands, so \"5\" == 5 is true and \"\" == 0 is true; === is strict equality, same type and value, and is the default choice. Truthiness: false, 0, \"\", null, undefined and NaN are falsy, everything else including empty arrays and objects is truthy. The ternary condition ? a : b produces a value, and switch compares with strict equality.", he: "תנאי JavaScript משתמשים בסוגריים סביב המבחן ובסוגריים מסולסלים לבלוקים; פקודות יחידות יכולות להשמיט סוגריים מסולסלים, אבל שמירתם מונעת באגים כשמוסיפים שורות אחר כך. המלכודת הקריטית היא שוויון: == מבצע המרת טיפוסים, ממיר אופרנדים, אז \"5\" == 5 הוא אמת ו-\"\" == 0 הוא אמת; === הוא שוויון קפדני, אותו טיפוס וערך, והוא בחירת ברירת המחדל. אמיתיות: false, 0, \"\", null, undefined ו-NaN הם שקריים, כל השאר כולל מערכים ואובייקטים ריקים הוא אמיתי. התנאי המקוצר condition ? a : b מפיק ערך, ו-switch משווה בשוויון קפדני." } },
      { langId: "java", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "Java conditionals look like JavaScript but the test must be a real boolean; if (score) with an int does not compile, there is no truthiness. That strictness catches the classic bug of assignment inside a condition. Braces define blocks, else if chains work as expected, and the ternary ?: produces a value. Modern Java switch expressions return values and use arrow labels without fall-through: String g = switch (score / 10) { case 9, 10 -> \"A\"; default -> \"F\"; };. Comparing strings needs .equals(), because == compares object identity, whether it is the same object, not the text.", he: "תנאי Java נראים כמו JavaScript אבל המבחן חייב להיות בוליאני אמיתי; if (score) עם int לא מתקמפל, אין אמיתיות. הקפדנות הזו תופסת את הבאג הקלאסי של שיוך בתוך תנאי. סוגריים מסולסלים מגדירים בלוקים, שרשראות else if עובדות כמצופה, והמקוצר ?: מפיק ערך. ביטויי switch מודרניים של Java מחזירים ערכים ומשתמשים בתוויות חץ בלי נפילה דרך: String g = switch (score / 10) { case 9, 10 -> \"A\"; default -> \"F\"; };. השוואת מחרוזות צריכה .equals(), כי == משווה זהות אובייקט, אם זה אותו אובייקט, לא את הטקסט." } },
      { langId: "cpp", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "C++ conditionals follow C: parentheses, braces, else if. Any nonzero number or non-null pointer counts as true, so if (count) means if not zero; that convenience also lets if (x = 5), assignment instead of comparison, compile with only a warning. C++17 added if with initializer: if (auto it = map.find(key); it != map.end()) declares and tests in one statement, keeping it scoped to the branch. The ternary ?: requires both branches to have compatible types. Comparing std::string with == compares text, unlike C char arrays. Prefer explicit comparisons over implicit truthiness for readability.", he: "תנאי C++ עוקבים אחרי C: סוגריים, סוגריים מסולסלים, else if. כל מספר שאינו אפס או מצביע שאינו null נחשב אמת, אז if (count) פירושו אם לא אפס; הנוחות הזו גם מאפשרת ל-if (x = 5), שיוך במקום השוואה, להתקמפל עם אזהרה בלבד. C++17 הוסיף if עם מאתחל: if (auto it = map.find(key); it != map.end()) מצהיר ובודק בפקודה אחת, שומר את it מוגבל לענף. המקוצר ?: דורש ששני הענפים בעלי טיפוסים תואמים. השוואת std::string ב-== משווה טקסט, בניגוד למערכי char של C. העדיפו השוואות מפורשות על אמיתיות מרומזת לקריאות." } },
      { langId: "c", syntax: `if (score >= 90) grade = 'A';\nelse if (score >= 70) grade = 'C';\nelse grade = 'F';`, note: { en: "C conditionals are the original: if, else if, else, parentheses, braces. Originally C had no boolean type; comparisons produce int 1 or 0, and any nonzero value is true. stdbool.h (C99) adds bool, true and false as proper names. Note grade here is a char, a single character in single quotes, 'A', not a string in double quotes; confusing the two is a classic error. The ternary ?: exists. Assignment inside a condition, if (x = 5), is legal and almost always a bug; compilers warn, and some programmers write if (5 == x) so a typo becomes a compile error.", he: "תנאי C הם המקור: if, else if, else, סוגריים, סוגריים מסולסלים. במקור ל-C לא היה טיפוס בוליאני; השוואות מפיקות int 1 או 0, וכל ערך שאינו אפס הוא אמת. stdbool.h (C99) מוסיף bool, true ו-false כשמות ראויים. שימו לב ש-grade כאן הוא char, תו יחיד בגרשיים בודדים, 'A', לא מחרוזת בגרשיים כפולים; בלבול בין השניים הוא שגיאה קלאסית. המקוצר ?: קיים. שיוך בתוך תנאי, if (x = 5), חוקי וכמעט תמיד באג; מהדרים מזהירים, וחלק מהמתכנתים כותבים if (5 == x) כדי ששגיאת כתיב תהפוך לשגיאת קומפילציה." } },
      { langId: "csharp", syntax: `string grade = score switch\n{\n    >= 90 => "A",\n    >= 70 => "C",\n    _ => "F"\n};`, note: { en: "C# conditionals require a boolean test like Java, no truthiness. The example shows a switch expression with pattern matching: score switch { >= 90 => \"A\", >= 70 => \"C\", _ => \"F\" } tests relational patterns top to bottom, first match wins, and _ is the discard pattern, the catch-all. Because it is an expression, the result assigns directly to grade, and the compiler warns if some value is uncovered. Ordinary if/else and ternary ?: also exist. Pattern matching extends further: type patterns, property patterns like { Age: >= 18 }, making complex branching declarative instead of nested ifs.", he: "תנאי C# דורשים מבחן בוליאני כמו Java, בלי אמיתיות. הדוגמה מראה ביטוי switch עם התאמת תבניות: score switch { >= 90 => \"A\", >= 70 => \"C\", _ => \"F\" } בודק תבניות יחס מלמעלה למטה, ההתאמה הראשונה מנצחת, ו-_ הוא תבנית ההשלכה, תופס הכול. כי זה ביטוי, התוצאה משויכת ישירות ל-grade, והמהדר מזהיר אם ערך כלשהו לא מכוסה. if/else רגיל ומקוצר ?: גם קיימים. התאמת תבניות מתרחבת הלאה: תבניות טיפוס, תבניות מאפיין כמו { Age: >= 18 }, שהופכות הסתעפות מורכבת להצהרתית במקום if מקוננים." } }
    ]
  },
  {
    topic: { en: "Strings and interpolation", he: "מחרוזות ואינטרפולציה" },
    rows: [
      { langId: "python", syntax: `msg = f"{name} is {age} years old"\nmsg = f"{price:.2f} NIS"`, note: { en: "A string is text data. Python f-strings embed expressions directly: f\"{name} is {age}\" evaluates inside the braces, and a format spec after a colon, {price:.2f}, means fixed-point with two decimals. Strings are immutable: operations create new strings, never modify in place. Slicing s[1:4] takes characters at indexes 1,2,3, end exclusive; negative indexes count from the end, s[-1] is the last character. Strings are sequences, so len, in and iteration all work. For building text in a loop, collect parts in a list and \"\".join(parts) instead of repeated concatenation.", he: "מחרוזת היא נתון טקסט. f-strings של Python מטמיעים ביטויים ישירות: f\"{name} is {age}\" מחשב בתוך הסוגריים המסולסלים, ומפרט פורמט אחרי נקודתיים, {price:.2f}, פירושו נקודה קבועה עם שתי ספרות עשרוניות. מחרוזות לא משתנות: פעולות יוצרות מחרוזות חדשות, לעולם לא משנות במקום. חיתוך s[1:4] לוקח תווים באינדקסים 1,2,3, סוף בלעדי; אינדקסים שליליים סופרים מהסוף, s[-1] הוא התו האחרון. מחרוזות הן רצפים, אז len, in ומעבר כולם עובדים. לבניית טקסט בלולאה אספו חלקים ברשימה ו-\"\".join(parts) במקום שרשור חוזר." } },
      { langId: "javascript", syntax: "const msg = `${name} is ${age} years old`;", note: { en: "JavaScript template literals use backticks instead of quotes and embed expressions with ${...}: `${name} is ${age}`. They can span multiple lines literally, preserving line breaks, which ordinary quotes cannot. Concatenation with + also works but converts types implicitly, so \"5\" + 3 is \"53\" while \"5\" - 3 is 2, a coercion trap. Strings are immutable and indexed by UTF-16 code units, so some emoji count as length 2 and slicing can split them; the spread [...str] iterates real characters. Useful methods: includes, startsWith, slice, split, trim, replaceAll.", he: "template literals של JavaScript משתמשים בגרשיים הפוכים במקום גרשיים ומטמיעים ביטויים עם ${...}: `${name} is ${age}`. הם יכולים להתפרס על כמה שורות מילולית, שומרים מעברי שורה, מה שגרשיים רגילים לא יכולים. שרשור עם + גם עובד אבל ממיר טיפוסים מרומז, אז \"5\" + 3 הוא \"53\" בזמן ש-\"5\" - 3 הוא 2, מלכודת המרה. מחרוזות לא משתנות ומאונדקסות ביחידות קוד UTF-16, אז חלק מהאימוג'י נספרים כאורך 2 וחיתוך יכול לפצל אותם; הפיזור [...str] עובר על תווים אמיתיים. שיטות שימושיות: includes, startsWith, slice, split, trim, replaceAll." } },
      { langId: "java", syntax: `String msg = name + " is " + age;\nString msg2 = "%s is %d".formatted(name, age);`, note: { en: "Java strings are immutable objects. Concatenation with + works, and the compiler turns it into efficient building code, but inside a long loop use StringBuilder explicitly to avoid quadratic copying. \"%s is %d\".formatted(name, age) fills placeholders in order, %s text, %d integer; String.format does the same statically. Text blocks with triple quotes hold multiline text with indentation stripped intelligently. Equality is .equals(), never ==, which compares identity. Strings are UTF-16 based; length() counts code units, and codePoints() handles full Unicode characters. Common methods: contains, startsWith, substring, split, strip, replace.", he: "מחרוזות Java הן אובייקטים שלא משתנים. שרשור עם + עובד, והמהדר הופך אותו לקוד בנייה יעיל, אבל בתוך לולאה ארוכה השתמשו ב-StringBuilder במפורש כדי להימנע מהעתקה ריבועית. \"%s is %d\".formatted(name, age) ממלא מצייני מקום לפי הסדר, %s טקסט, %d מספר שלם; String.format עושה אותו דבר סטטית. בלוקי טקסט עם גרשיים משולשים מחזיקים טקסט רב שורות עם הזחה שמוסרת בחוכמה. שוויון הוא .equals(), לעולם לא ==, שמשווה זהות. מחרוזות מבוססות UTF-16; length() סופר יחידות קוד, ו-codePoints() מטפל בתווי Unicode מלאים. שיטות נפוצות: contains, startsWith, substring, split, strip, replace." } },
      { langId: "cpp", syntax: `string msg = name + " is " + to_string(age);\nstring msg2 = format("{} is {}", name, age);`, note: { en: "C++ std::string is a real class owning its characters, mutable, with size(), substr, find and concatenation via +. Numbers do not convert automatically: name + age fails, you need to_string(age). Since C++20, std::format(\"{} is {}\", name, age) from the <format> header gives type-safe placeholders in the style of Python, checked at compile time, replacing printf-style risks. String literals are const char arrays; adding \"s\" suffix, \"hello\"s, makes a std::string literal. Passing strings to functions: const string& to read without copying, string by value when you intend to keep or modify a copy, string_view for a non-owning look at text.", he: "std::string של C++ היא מחלקה אמיתית שבעליה של תוויה, משתנה, עם size(), substr, find ושרשור דרך +. מספרים לא מומרים אוטומטית: name + age נכשל, צריך to_string(age). מאז C++20, std::format(\"{} is {}\", name, age) מכותרת <format> נותן מצייני מקום בטוחי טיפוס בסגנון Python, נבדקים בזמן קומפילציה, מחליפים סיכוני סגנון printf. ליטרלי מחרוזת הם מערכי const char; הוספת סיומת \"s\", \"hello\"s, יוצרת ליטרל std::string. העברת מחרוזות לפונקציות: const string& לקריאה בלי העתקה, string לפי ערך כשמתכוונים לשמור או לשנות עותק, string_view למבט לא בעלים על טקסט." } },
      { langId: "c", syntax: `char msg[64];\nsnprintf(msg, sizeof(msg), "%s is %d", name, age);`, note: { en: "C has no string type: a string is a char array ending with a null byte, value 0, and functions scan until they find it. char msg[64] reserves a 64-byte buffer on the stack; snprintf(msg, sizeof(msg), \"%s is %d\", name, age) formats into it, never writing past the size, and truncates safely if too long; its older sibling sprintf has no limit and is a classic buffer-overflow security hole. strlen counts characters by scanning, O(n) every call. Comparing needs strcmp, copying needs strcpy/strncpy with care. Forgetting the null terminator makes functions read into unrelated memory.", he: "ל-C אין טיפוס מחרוזת: מחרוזת היא מערך char שמסתיים בבית אפס, ערך 0, ופונקציות סורקות עד שהן מוצאות אותו. char msg[64] שומר מאגר 64 בתים על המחסנית; snprintf(msg, sizeof(msg), \"%s is %d\", name, age) מעצב לתוכו, לעולם לא כותב מעבר לגודל, וחותך בבטחה אם ארוך מדי; האח הישן sprintf בלי גבול והוא חור אבטחת גלישת מאגר קלאסי. strlen סופר תווים בסריקה, O(n) בכל קריאה. השוואה צריכה strcmp, העתקה צריכה strcpy/strncpy בזהירות. שכחת מסיים האפס גורמת לפונקציות לקרוא לתוך זיכרון לא קשור." } },
      { langId: "csharp", syntax: `string msg = $"{name} is {age} years old";\nstring msg2 = $"{price:F2} NIS";`, note: { en: "C# strings are immutable reference types with rich methods. Interpolation $\"...\" embeds expressions, with format specifiers after a colon: {price:F2} fixed two decimals, {date:yyyy-MM-dd} a date pattern. Verbatim strings @\"C:\\path\" treat backslashes literally, and raw strings with triple quotes hold text containing quotes. Equality with == compares text in C#, unlike Java, because the operator is overloaded for strings. Building in loops uses StringBuilder. StringComparison.OrdinalIgnoreCase gives explicit case-insensitive comparison rules instead of culture-dependent surprises. string.IsNullOrWhiteSpace is the standard emptiness check.", he: "מחרוזות C# הן טיפוסי הפניה שלא משתנים עם שיטות עשירות. אינטרפולציה $\"...\" מטמיעה ביטויים, עם מפרטי פורמט אחרי נקודתיים: {price:F2} קבוע שתי ספרות עשרוניות, {date:yyyy-MM-dd} תבנית תאריך. מחרוזות מילוליות @\"C:\\path\" מתייחסות לקווים נטויים מילולית, ומחרוזות גולמיות עם גרשיים משולשים מחזיקות טקסט עם גרשיים. שוויון ב-== משווה טקסט ב-C#, בניגוד ל-Java, כי האופרטור מועמס למחרוזות. בנייה בלולאות משתמשת ב-StringBuilder. StringComparison.OrdinalIgnoreCase נותן כללי השוואה מפורשים בלי רגישות לאותיות במקום הפתעות תלויות תרבות. string.IsNullOrWhiteSpace הוא בדיקת הריקות הסטנדרטית." } }
    ]
  },
  {
    topic: { en: "Arrays and lists", he: "מערכים ורשימות" },
    rows: [
      { langId: "python", syntax: `nums = [3, 1, 4]\nnums.append(5)\nprint(nums[-1], len(nums), nums[1:3])`, note: { en: "A list is Python growable ordered collection: nums = [3, 1, 4] creates it, append(5) adds at the end in amortized O(1), meaning usually instant with occasional resizing. Lists can mix types, [1, \"two\", 3.0] is legal, though uniform types are clearer. nums[-1] is the last element, len(nums) the count, and slicing nums[1:3] copies elements at indexes 1 and 2 into a new list. Indexing past the end raises IndexError immediately, no silent corruption. sort() orders in place, sorted() returns a new list. For numeric arrays at scale, the array module or NumPy beats lists on memory and speed.", he: "רשימה היא האוסף המסודר הגדל של Python: nums = [3, 1, 4] יוצר אותה, append(5) מוסיף בסוף ב-O(1) מופחת, כלומר בדרך כלל מיידי עם שינוי גודל מדי פעם. רשימות יכולות לערבב טיפוסים, [1, \"two\", 3.0] חוקי, אף שטיפוסים אחידים ברורים יותר. nums[-1] הוא האיבר האחרון, len(nums) הספירה, וחיתוך nums[1:3] מעתיק איברים באינדקסים 1 ו-2 לרשימה חדשה. אינדוקס מעבר לסוף זורק IndexError מיד, בלי השחתה שקטה. sort() מסדר במקום, sorted() מחזיר רשימה חדשה. למערכים מספריים בקנה מידה, מודול array או NumPy מנצחים רשימות בזיכרון ובמהירות." } },
      { langId: "javascript", syntax: `const nums = [3, 1, 4];\nnums.push(5);\nconsole.log(nums.at(-1), nums.length);`, note: { en: "JavaScript arrays are dynamic objects with numeric indexes and a length property that updates automatically. push adds at the end, pop removes from the end, both O(1); shift and unshift work at the front but reindex everything, O(n). nums.at(-1) reads the last element, since nums[-1] would look up a property named -1 and give undefined. map, filter, reduce and find transform arrays functionally. Arrays can hold mixed types and even holes; typed arrays like Uint8Array store raw bytes for binary data. const nums prevents rebinding the name, not mutating the contents.", he: "מערכי JavaScript הם אובייקטים דינמיים עם אינדקסים מספריים ומאפיין length שמתעדכן אוטומטית. push מוסיף בסוף, pop מסיר מהסוף, שניהם O(1); shift ו-unshift עובדים בחזית אבל ממספרים הכול מחדש, O(n). nums.at(-1) קורא את האיבר האחרון, כי nums[-1] יחפש מאפיין בשם -1 וייתן undefined. map, filter, reduce ו-find ממירים מערכים פונקציונלית. מערכים יכולים להחזיק טיפוסים מעורבים ואפילו חורים; מערכים עם טיפוס כמו Uint8Array שומרים בתים גולמיים לנתונים בינאריים. const nums מונע שיוך מחדש של השם, לא שינוי התוכן." } },
      { langId: "java", syntax: `int[] fixed = {3, 1, 4};\nList<Integer> nums = new ArrayList<>(List.of(3, 1, 4));\nnums.add(5);`, note: { en: "Java splits fixed arrays from growable lists. int[] fixed = {3, 1, 4} has length 3 forever, accessed fixed[0], length via fixed.length without parentheses. List<Integer> nums = new ArrayList<>(List.of(3, 1, 4)) is growable: add appends, get(i) reads, size() counts. Generics enforce element type at compile time; note Integer, the object wrapper, because generics cannot hold primitive int, and autoboxing converts between them automatically, with a small cost. List.of creates an unmodifiable list, hence wrapping it in ArrayList to allow add. Arrays of objects hold references, initially null.", he: "Java מפרידה מערכים קבועים מרשימות גדלות. int[] fixed = {3, 1, 4} בעל אורך 3 לנצח, גישה fixed[0], אורך דרך fixed.length בלי סוגריים. List<Integer> nums = new ArrayList<>(List.of(3, 1, 4)) גדל: add מוסיף, get(i) קורא, size() סופר. גנריקס אוכפים טיפוס איבר בזמן קומפילציה; שימו לב Integer, עטיפת האובייקט, כי גנריקס לא יכולים להחזיק int פרימיטיבי, ואריזה אוטומטית ממירה ביניהם אוטומטית, בעלות קטנה. List.of יוצר רשימה שלא ניתנת לשינוי, לכן עטיפתה ב-ArrayList כדי לאפשר add. מערכי אובייקטים מחזיקים הפניות, בתחילה null." } },
      { langId: "cpp", syntax: `vector<int> nums = {3, 1, 4};\nnums.push_back(5);\ncout << nums.back() << nums.size();`, note: { en: "C++ vector<int> is the dynamic array: contiguous memory, grows automatically, push_back appends in amortized O(1), back() reads the last, size() counts. Elements are stored by value inside the vector, destroyed with it. operator[] is unchecked for speed; at(i) bounds-checks and throws. std::array<int, 3> is the fixed-size alternative that knows its size and can be passed and returned by value, unlike C arrays. A raw C array int nums[3] also exists but decays to a pointer when passed. Growth may reallocate, invalidating pointers and iterators into the vector; reserve(n) preallocates when size is known.", he: "vector<int> של C++ הוא המערך הדינמי: זיכרון רציף, גדל אוטומטית, push_back מוסיף ב-O(1) מופחת, back() קורא את האחרון, size() סופר. איברים נשמרים לפי ערך בתוך ה-vector, נהרסים איתו. operator[] לא נבדק למען מהירות; at(i) בודק גבולות וזורק. std::array<int, 3> הוא חלופת הגודל הקבוע שיודעת את גודלה וניתנת להעברה ולהחזרה לפי ערך, בניגוד למערכי C. מערך C גולמי int nums[3] גם קיים אבל דועך למצביע כשמועבר. גדילה עלולה להקצות מחדש ולבטל מצביעים ואיטרטורים לתוך ה-vector; reserve(n) מקצה מראש כשהגודל ידוע." } },
      { langId: "c", syntax: `int nums[] = {3, 1, 4};\nint count = sizeof(nums) / sizeof(nums[0]);`, note: { en: "C arrays are fixed blocks of contiguous elements: int nums[] = {3, 1, 4} infers size 3 from the initializer, and that size can never change. The array does not store its length; sizeof(nums)/sizeof(nums[0]) computes it only in the declaring scope, because passing nums to a function decays it to a pointer to the first element and sizeof then measures the pointer. There is no bounds checking: nums[10] reads whatever memory follows, undefined behavior. Dynamic arrays are manual: malloc a block, track capacity and count yourself, realloc to grow, free when done, exactly the work vector does automatically in C++.", he: "מערכי C הם בלוקים קבועים של איברים רציפים: int nums[] = {3, 1, 4} מסיק גודל 3 מהמאתחל, והגודל הזה לעולם לא ישתנה. המערך לא שומר את אורכו; sizeof(nums)/sizeof(nums[0]) מחשב אותו רק בסקופ ההצהרה, כי העברת nums לפונקציה מדעיכה אותו למצביע לאיבר הראשון ו-sizeof אז מודד את המצביע. אין בדיקת גבולות: nums[10] קורא איזה זיכרון שבא אחר כך, התנהגות לא מוגדרת. מערכים דינמיים ידניים: malloc לבלוק, מעקב קיבולת וספירה בעצמכם, realloc לגדילה, free בסיום, בדיוק העבודה ש-vector עושה אוטומטית ב-C++." } },
      { langId: "csharp", syntax: `int[] fixedArr = { 3, 1, 4 };\nvar nums = new List<int> { 3, 1, 4 };\nnums.Add(5);`, note: { en: "C# has fixed arrays, int[] fixedArr = { 3, 1, 4 }, with Length property, and List<T>, the growable workhorse: new List<int> { 3, 1, 4 }, Add appends, Count counts, indexer nums[0] reads. LINQ works over both. Index from the end uses the hat operator: nums[^1] is the last element, and ranges nums[1..3] slice. Arrays are objects on the heap with bounds checking that throws IndexOutOfRangeException instead of corrupting memory. List<T> growth doubles capacity internally. For high-performance slices without copying, Span<T> views a region of an array.", he: "ל-C# יש מערכים קבועים, int[] fixedArr = { 3, 1, 4 }, עם מאפיין Length, ו-List<T>, סוס העבודה הגדל: new List<int> { 3, 1, 4 }, Add מוסיף, Count סופר, אינדקסר nums[0] קורא. LINQ עובד על שניהם. אינדקס מהסוף משתמש באופרטור הכובע: nums[^1] הוא האיבר האחרון, וטווחים nums[1..3] חותכים. מערכים הם אובייקטים על הערימה עם בדיקת גבולות שזורקת IndexOutOfRangeException במקום להשחית זיכרון. גדילת List<T> מכפילה קיבולת פנימית. לפרוסות ביצועים גבוהים בלי העתקה, Span<T> צופה באזור של מערך." } }
    ]
  },
  {
    topic: { en: "Comments", he: "הערות" },
    rows: [
      { langId: "python", syntax: `# single line\n\"\"\"docstring for a function\"\"\"`, note: { en: "A comment is text for humans that the language ignores. Python uses # to end of line; there is no block comment syntax, so multi-line comments are consecutive # lines, which editors generate with a shortcut. A docstring is different: a triple-quoted string as the first statement of a module, class or function becomes its documentation, accessible as __doc__ and shown by help() and IDEs. Write comments that explain why, not what the code obviously does; a comment repeating the code rots when code changes. TODO comments mark known unfinished work.", he: "הערה היא טקסט לבני אדם שהשפה מתעלמת ממנו. Python משתמשת ב-# עד סוף שורה; אין תחביר הערת בלוק, אז הערות רב שורות הן שורות # רצופות, שעורכים מייצרים בקיצור דרך. docstring שונה: מחרוזת בגרשיים משולשים כפקודה הראשונה של מודול, מחלקה או פונקציה נעשית התיעוד שלה, נגישה כ-__doc__ ומוצגת על ידי help() וסביבות פיתוח. כתבו הערות שמסבירות למה, לא מה הקוד בבירור עושה; הערה שחוזרת על הקוד נרקבת כשהקוד משתנה. הערות TODO מסמנות עבודה לא גמורה ידועה." } },
      { langId: "javascript", syntax: `// single line\n/* multi\n   line */`, note: { en: "JavaScript comments follow C style: // to end of line, and /* ... */ block comments that can span lines but cannot nest, the first closing marker ends the comment even inside what looks like another comment. JSDoc comments start with /** and carry structured tags like @param {string} name and @returns, giving editors type information and hover documentation in plain JavaScript, and tools can type-check from them. Comments are stripped by minifiers in production. Like everywhere, explain why and warn about traps; commented-out code should be deleted, version control remembers it.", he: "הערות JavaScript עוקבות אחרי סגנון C: // עד סוף שורה, והערות בלוק /* ... */ שיכולות להתפרס על שורות אבל לא להתקנן, סמן הסגירה הראשון מסיים את ההערה גם בתוך מה שנראה כהערה אחרת. הערות JSDoc מתחילות ב-/** ונושאות תגיות מבניות כמו @param {string} name ו-@returns, נותנות לעורכים מידע טיפוסים ותיעוד ריחוף ב-JavaScript רגיל, וכלים יכולים לבדוק טיפוסים מהן. הערות מוסרות על ידי ממזערים בייצור. כמו בכל מקום, הסבירו למה והזהירו ממלכודות; קוד מוער צריך להימחק, בקרת גרסאות זוכרת אותו." } },
      { langId: "java", syntax: `// single line\n/* multi line */\n/** Javadoc */`, note: { en: "Java has // line comments, /* */ block comments, and Javadoc comments starting /** placed before classes and methods. Javadoc tags like @param, @return and @throws are processed by the javadoc tool into HTML API documentation, and IDEs show them on hover. Public APIs in libraries are expected to carry Javadoc; inside method bodies, ordinary comments explain non-obvious decisions. Block comments do not nest. A comment that contradicts the code is worse than none, update or delete it when behavior changes.", he: "ל-Java יש הערות שורה //, הערות בלוק /* */, והערות Javadoc שמתחילות /** ומונחות לפני מחלקות ושיטות. תגיות Javadoc כמו @param, @return ו-@throws מעובדות על ידי כלי javadoc לתיעוד API ב-HTML, וסביבות פיתוח מציגות אותן בריחוף. ממשקי API ציבוריים בספריות מצופים לשאת Javadoc; בתוך גופי שיטות, הערות רגילות מסבירות החלטות לא מובנות מאליהן. הערות בלוק לא מתקננות. הערה שסותרת את הקוד גרועה מאין הערה, עדכנו או מחקו כשההתנהגות משתנה." } },
      { langId: "cpp", syntax: `// single line\n/* multi line */`, note: { en: "C++ comments are // and /* */ like Java and C#. Documentation tools such as Doxygen read /// or /** comments with commands like @param and @return to generate reference docs, common for libraries. A C++-specific trick: wrapping code in #if 0 ... #endif disables it including nested block comments, which plain /* */ cannot do since comments do not nest. Header files carry the documentation for declarations, since that is what users of the code read. Explain ownership and lifetime in comments where raw pointers appear, that is where readers need help most.", he: "הערות C++ הן // ו-/* */ כמו Java ו-C#. כלי תיעוד כמו Doxygen קוראים הערות /// או /** עם פקודות כמו @param ו-@return לייצור תיעוד עזר, נפוץ לספריות. טריק ספציפי ל-C++: עטיפת קוד ב-#if 0 ... #endif משביתה אותו כולל הערות בלוק מקוננות, מה ש-/* */ רגיל לא יכול כי הערות לא מתקננות. קבצי כותרת נושאים את התיעוד להצהרות, כי זה מה שמשתמשי הקוד קוראים. הסבירו בעלות וחיי אובייקט בהערות היכן שמצביעים גולמיים מופיעים, שם קוראים צריכים עזרה הכי הרבה." } },
      { langId: "c", syntax: `/* classic C comment */\n// allowed since C99`, note: { en: "Classic C comments are /* ... */ blocks, possibly spanning lines, not nesting. Line comments // arrived in C99 and are universally supported now. Because block comments cannot nest, commenting out code that already contains a block comment breaks: the first */ ends your comment early and the rest becomes code. The #if 0 preprocessor trick avoids that. Comments are replaced by a single space before compilation, so int/**/x is two tokens. In headers, comment each function contract: parameters, return value, ownership of returned pointers, error behavior, that contract is the API.", he: "הערות C קלאסיות הן בלוקי /* ... */, אולי מתפרסים על שורות, לא מתקננים. הערות שורה // הגיעו ב-C99 ונתמכות אוניברסלית עכשיו. כי הערות בלוק לא יכולות להתקנן, הערת קוד שכבר מכיל הערת בלוק נשברת: ה-*/ הראשון מסיים את ההערה מוקדם והשאר נעשה קוד. טריק הקדם-מעבד #if 0 מונע זאת. הערות מוחלפות ברווח יחיד לפני קומפילציה, אז int/**/x הוא שני טוקנים. בכותרות, העירו על חוזה כל פונקציה: פרמטרים, ערך החזרה, בעלות על מצביעים מוחזרים, התנהגות שגיאה, החוזה הזה הוא ה-API." } },
      { langId: "csharp", syntax: `// single line\n/// <summary>XML doc comment</summary>`, note: { en: "C# has // and /* */ comments, plus XML documentation comments starting ///. Tags like <summary>, <param name=\"x\"> and <returns> are structured XML that the compiler can emit as a documentation file; IntelliSense in Visual Studio and other IDEs shows summaries while you type, making public APIs self-documenting. Malformed XML in doc comments produces compiler warnings, keeping docs honest. Inside methods, plain comments explain why. Region directives, #region, fold code in editors but are often a sign a class should be split instead.", he: "ל-C# יש הערות // ו-/* */, ועוד הערות תיעוד XML שמתחילות ///. תגיות כמו <summary>, <param name=\"x\"> ו-<returns> הן XML מבני שהמהדר יכול לפלוט כקובץ תיעוד; IntelliSense ב-Visual Studio וסביבות פיתוח אחרות מציג סיכומים בזמן הקלדה, הופך ממשקי API ציבוריים למתעדים את עצמם. XML פגום בהערות תיעוד מפיק אזהרות מהדר, שומר על תיעוד ישר. בתוך שיטות, הערות רגילות מסבירות למה. הוראות אזור, #region, מקפלות קוד בעורכים אבל לרוב סימן שמחלקה צריכה להתפצל במקום." } },
      { langId: "html", syntax: `<!-- a comment -->`, note: { en: "HTML comments <!-- ... --> are for developers reading the source. Crucially, they are sent to the browser with the page: anyone can read them via view-source, so never put secrets, internal URLs or candid remarks in them, and they add page weight. They cannot nest. Conditional comments for old Internet Explorer are obsolete. For notes that must not ship, keep them in your build templates or version control, not in delivered HTML. A legitimate use is marking major page sections in large templates, or license notices.", he: "הערות HTML <!-- ... --> הן למפתחים שקוראים את המקור. באופן קריטי, הן נשלחות לדפדפן עם הדף: כל אחד יכול לקרוא אותן בצפייה במקור, אז לעולם אל תשימו בהן סודות, כתובות פנימיות או הערות גלויות, והן מוסיפות משקל לדף. הן לא יכולות להתקנן. הערות מותנות לאינטרנט אקספלורר ישן מיושנות. להערות שאסור שישלחו, שמרו אותן בתבניות הבנייה או בבקרת גרסאות, לא ב-HTML שנמסר. שימוש לגיטימי הוא סימון חלקי דף מרכזיים בתבניות גדולות, או הודעות רישיון." } },
      { langId: "css", syntax: `/* a comment */`, note: { en: "CSS has only block comments /* ... */, no line comments; // in a stylesheet is invalid and can break the following rule. Comments can appear between declarations and inside values. Like HTML comments, they ship to the browser, so keep them purposeful: section banners in large files, explanations of magic numbers and browser workarounds, license headers. Build tools minify CSS for production and strip comments there, so source comments cost nothing in delivery when a build step exists. Commenting out a declaration to test is common; delete dead code before committing.", he: "ב-CSS יש רק הערות בלוק /* ... */, אין הערות שורה; // בגיליון סגנונות לא תקין ויכול לשבור את הכלל הבא. הערות יכולות להופיע בין הצהרות ובתוך ערכים. כמו הערות HTML, הן נשלחות לדפדפן, אז שמרו אותן תכליתיות: כותרות חלקים בקבצים גדולים, הסברי מספרי קסם ומעקפי דפדפן, כותרות רישיון. כלי בנייה ממזערים CSS לייצור ומסירים הערות שם, אז הערות מקור לא עולות כלום במסירה כשיש שלב בנייה. הערת הצהרה לבדיקה נפוצה; מחקו קוד מת לפני commit." } }
    ]
  },
  {
    topic: { en: "Semicolons and braces", he: "נקודה פסיק וסוגריים" },
    rows: [
      { langId: "python", syntax: `if ready:\n    start()\n    print("go")`, note: { en: "Python separates statements by line breaks and blocks by indentation, so no semicolons and no braces; a colon introduces a block and the indented lines belong to it. Indentation must be consistent: mixing tabs and spaces raises TabError, and the convention is four spaces. A semicolon can join simple statements on one line, a = 1; b = 2, but style guides discourage it. The upside is code structure is visually enforced, you cannot have misleading indentation like in brace languages. The downside is copy-pasting code between levels requires re-indenting, and a stray space changes meaning.", he: "Python מפרידה פקודות במעברי שורה ובלוקים בהזחה, אז אין נקודה פסיק ואין סוגריים מסולסלים; נקודתיים מציגות בלוק והשורות המוזחות שייכות לו. הזחה חייבת להיות עקבית: ערבוב טאבים ורווחים זורק TabError, והמוסכמה היא ארבעה רווחים. נקודה פסיק יכולה לחבר פקודות פשוטות בשורה אחת, a = 1; b = 2, אבל מדריכי סגנון מרתיעים מכך. היתרון הוא שמבנה הקוד נאכף ויזואלית, אי אפשר הזחה מטעה כמו בשפות סוגריים. החיסרון הוא שהעתקה והדבקה של קוד בין רמות דורשת הזחה מחדש, ורווח תועה משנה משמעות." } },
      { langId: "javascript", syntax: `if (ready) {\n  start();\n}`, note: { en: "JavaScript uses braces for blocks and semicolons to end statements, but semicolons are technically optional because of Automatic Semicolon Insertion: the parser inserts them at line ends in many cases. The trap is lines starting with ( or [ : a = b then (function(){})() on the next line is parsed as calling b result, not a new statement. Most style guides either require semicolons everywhere or forbid them with care around those cases; consistency is what matters. Braces after if are optional for one statement but omitting them caused real security bugs, so keep them.", he: "JavaScript משתמשת בסוגריים מסולסלים לבלוקים ובנקודה פסיק לסיום פקודות, אבל נקודה פסיק טכנית אופציונלית בגלל הכנסת נקודה פסיק אוטומטית: המפענח מכניס אותן בסופי שורות במקרים רבים. המלכודת היא שורות שמתחילות ב-( או [: a = b ואז (function(){})() בשורה הבאה מפוענח כקריאה לתוצאת b, לא פקודה חדשה. רוב מדריכי הסגנון או דורשים נקודה פסיק בכל מקום או אוסרים אותה בזהירות סביב המקרים האלה; עקביות היא מה שחשוב. סוגריים מסולסלים אחרי if אופציונליים לפקודה אחת אבל השמטתם גרמה באגי אבטחה אמיתיים, אז שמרו אותם." } },
      { langId: "java", syntax: `if (ready) {\n    start();\n}`, note: { en: "Java requires semicolons after every statement and braces to define blocks; forgetting a semicolon is a compile error pointing at the next line, a classic beginner confusion. Braces after if are optional for a single statement, but the convention is to always write them, preventing the bug where an added line looks guarded but runs unconditionally. Class and method bodies are brace blocks; there is no significant indentation, formatting is pure convention, usually four spaces and opening brace on the same line. The strictness means the compiler, not whitespace, defines structure.", he: "Java דורשת נקודה פסיק אחרי כל פקודה וסוגריים מסולסלים להגדרת בלוקים; שכחת נקודה פסיק היא שגיאת קומפילציה שמצביעה על השורה הבאה, בלבול מתחילים קלאסי. סוגריים מסולסלים אחרי if אופציונליים לפקודה יחידה, אבל המוסכמה היא תמיד לכתוב אותם, מונעת את הבאג שבו שורה נוספת נראית מוגנת אבל רצה ללא תנאי. גופי מחלקות ושיטות הם בלוקי סוגריים; אין הזחה משמעותית, עיצוב הוא מוסכמה טהורה, בדרך כלל ארבעה רווחים וסוגר פותח באותה שורה. הקפדנות אומרת שהמהדר, לא רווחים, מגדיר מבנה." } },
      { langId: "cpp", syntax: `if (ready) {\n    start();\n}`, note: { en: "C++ follows C: semicolons end statements, braces define blocks, indentation is cosmetic. Two C++ specifics catch newcomers: a class or struct definition must end with a semicolon after the closing brace, class Foo { ... };, because it is a declaration; forgetting it produces errors far from the cause. Function definitions, by contrast, take no semicolon after the body. Braces also create scope: variables declared inside die at the closing brace, which is exactly the mechanism RAII relies on for automatic cleanup. Always brace if bodies, same reasoning as Java.", he: "C++ עוקבת אחרי C: נקודה פסיק מסיימת פקודות, סוגריים מסולסלים מגדירים בלוקים, הזחה קוסמטית. שני פרטי C++ תופסים חדשים: הגדרת class או struct חייבת להסתיים בנקודה פסיק אחרי הסוגר הסוגר, class Foo { ... };, כי זו הצהרה; שכחתה מפיקה שגיאות רחוק מהסיבה. הגדרות פונקציות, לעומת זאת, לא לוקחות נקודה פסיק אחרי הגוף. סוגריים מסולסלים גם יוצרים סקופ: משתנים שמוצהרים בפנים מתים בסוגר הסוגר, בדיוק המנגנון ש-RAII מסתמך עליו לניקוי אוטומטי. תמיד שימו סוגריים לגופי if, אותו נימוק כמו Java." } },
      { langId: "c", syntax: `if (ready) {\n    start();\n}`, note: { en: "C is the origin of this family style: semicolons terminate statements, braces group them into blocks and create scope. A struct definition ends with a semicolon, struct Point { int x; int y; };, because a declaration may list variables after the brace. The preprocessor directives, lines starting with #, take no semicolon and end at the line break. Braces after if are optional for one statement; the famous Apple goto fail bug came from a duplicated line under an unbraced if. Indentation means nothing to the compiler, so keep it honest for human readers.", he: "C היא מקור סגנון המשפחה הזה: נקודה פסיק מסיימת פקודות, סוגריים מסולסלים מקבצים אותן לבלוקים ויוצרים סקופ. הגדרת struct מסתיימת בנקודה פסיק, struct Point { int x; int y; };, כי הצהרה יכולה למנות משתנים אחרי הסוגר. הוראות הקדם-מעבד, שורות שמתחילות ב-#, לא לוקחות נקודה פסיק ומסתיימות במעבר השורה. סוגריים מסולסלים אחרי if אופציונליים לפקודה אחת; באג goto fail המפורסם של Apple בא משורה כפולה תחת if בלי סוגריים. להזחה אין משמעות למהדר, אז שמרו אותה ישרה לקוראים אנושיים." } },
      { langId: "csharp", syntax: `if (ready)\n{\n    Start();\n}`, note: { en: "C# requires semicolons and uses braces for blocks, like Java. The visible difference is convention: Allman style puts the opening brace on its own line, aligned with the closing brace, which Visual Studio formats by default; Java and JavaScript usually keep it on the same line. This is pure formatting, the compiler ignores it, but matching the project convention matters for readability and diffs. Braces after if are optional for one statement, style analyzers often enforce always-brace. Namespaces can use file-scoped form, namespace Foo;, removing one level of braces for the whole file.", he: "C# דורשת נקודה פסיק ומשתמשת בסוגריים מסולסלים לבלוקים, כמו Java. ההבדל הנראה הוא מוסכמה: סגנון Allman שם את הסוגר הפותח בשורה משלו, מיושר עם הסוגר הסוגר, ש-Visual Studio מעצב כברירת מחדל; Java ו-JavaScript בדרך כלל שומרות אותו באותה שורה. זה עיצוב טהור, המהדר מתעלם, אבל התאמה למוסכמת הפרויקט חשובה לקריאות ולהשוואות. סוגריים מסולסלים אחרי if אופציונליים לפקודה אחת, מנתחי סגנון לרוב אוכפים תמיד סוגריים. מרחבי שמות יכולים להשתמש בצורת קובץ, namespace Foo;, מסירים רמת סוגריים אחת לכל הקובץ." } },
      { langId: "html", syntax: `<p>Hello</p>\n<img src="cat.jpg" alt="Cat">`, note: { en: "HTML has neither semicolons nor braces: structure is tags. Most elements open and close around content, <p>Hello</p>, and nesting must be proper, close inner tags before outer ones. Void elements like img, br, input and hr have no content and no closing tag; writing </img> is invalid. Attributes go in the opening tag, quoted values are the safe convention. Browsers are forgiving and repair broken HTML silently, which hides bugs; validators and careful nesting keep the document tree what you intended. Indentation is purely for humans.", he: "ב-HTML אין נקודה פסיק ואין סוגריים מסולסלים: המבנה הוא תגיות. רוב האלמנטים נפתחים ונסגרים סביב תוכן, <p>Hello</p>, וקינון חייב להיות תקין, סגרו תגיות פנימיות לפני חיצוניות. לאלמנטים ריקים כמו img, br, input ו-hr אין תוכן ואין תג סוגר; כתיבת </img> לא תקינה. מאפיינים נכנסים בתג הפותח, ערכים בגרשיים הם המוסכמה הבטוחה. דפדפנים סלחניים ומתקנים HTML שבור בשקט, מה שמסתיר באגים; מאמתים וקינון זהיר שומרים על עץ המסמך כפי שהתכוונתם. הזחה היא לבני אדם בלבד." } },
      { langId: "css", syntax: `.card {\n  color: red;\n  padding: 1rem;\n}`, note: { en: "CSS structure is rules: a selector, then braces containing declarations, each declaration a property, colon, value, ended by a semicolon: .card { color: red; padding: 1rem; }. The semicolon separates declarations; the last one before the closing brace is optional, but always writing it prevents a subtle bug when you later add a declaration and the previous value swallows it. Forgetting a colon or brace makes the browser silently drop the declaration or rule, CSS never errors loudly, so when a style does not apply, check punctuation first, then specificity.", he: "מבנה CSS הוא כללים: בורר, אז סוגריים מסולסלים שמכילים הצהרות, כל הצהרה מאפיין, נקודתיים, ערך, מסתיימת בנקודה פסיק: .card { color: red; padding: 1rem; }. נקודה פסיק מפרידה בין הצהרות; האחרונה לפני הסוגר הסוגר אופציונלית, אבל כתיבתה תמיד מונעת באג עדין כשמוסיפים אחר כך הצהרה והערך הקודם בולע אותה. שכחת נקודתיים או סוגר גורמת לדפדפן לזרוק בשקט את ההצהרה או הכלל, CSS לעולם לא שוגה בקול, אז כשסגנון לא חל, בדקו פיסוק קודם, אז ספציפיות." } }
    ]
  }
];

export const pythonTrack: PythonLesson[] = [
  {
    id: "py-advanced-comprehensions",
    title: { en: "Advanced comprehensions", he: "Comprehensions מתקדמים" },
    level: "intermediate",
    description: {
      en: "You already know a comprehension from the previous lesson: an expression, a for part, and an optional if filter, building a whole list at once. This lesson adds four tools, each explained before the code uses it. Nested comprehension: two for parts in one comprehension mean two nested loops, read left to right, outer first; here it flattens a list of lists into one list. The walrus operator := assigns a value to a variable inside an expression, so (n := len(w)) stores the length in n and the comparison can reuse it instead of calling len twice; the parentheses around it are required. A conditional expression, A if condition else B, chooses a value instead of filtering: every item stays, some transformed, some not, which is different from the filter if at the end that drops items. A dict comprehension {key: value for ...} builds a dictionary instead of a list. Rule of thumb: if a comprehension needs a comment to explain it, write a normal loop instead; readability wins.",
      he: "אתם כבר מכירים comprehension מהשיעור הקודם: ביטוי, חלק for, ומסנן if אופציונלי, שבונה רשימה שלמה בבת אחת. השיעור הזה מוסיף ארבעה כלים, כל אחד מוסבר לפני שהקוד משתמש בו. Comprehension מקונן: שני חלקי for ב-comprehension אחד פירושם שתי לולאות מקוננות, נקראות משמאל לימין, החיצונית קודם; כאן הוא משטח רשימה של רשימות לרשימה אחת. אופרטור ה-walrus בצורה := משייך ערך למשתנה בתוך ביטוי, כך ש-(n := len(w)) שומר את האורך ב-n וההשוואה יכולה להשתמש בו שוב במקום לקרוא ל-len פעמיים; הסוגריים סביבו חובה. ביטוי תנאי, A if condition else B, בוחר ערך במקום לסנן: כל פריט נשאר, חלק מומרים וחלק לא, וזה שונה ממסנן ה-if בסוף שזורק פריטים. Comprehension של מילון בצורה {key: value for ...} בונה מילון במקום רשימה. כלל אצבע: אם comprehension צריך הערה כדי להסביר אותו, כתבו לולאה רגילה במקום; קריאות מנצחת."
    },
    code: `matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
flat = [n for row in matrix for n in row]  # nested loops, flattened
print(flat)

words = ["hi", "python", "code", "compass", "go"]
long_words = [w for w in words if (n := len(w)) > 3]  # walrus stores len in n
print(long_words)

labels = [w.upper() if len(w) > 3 else w for w in words]  # transform, no filter
print(labels)

pairs = {w: len(w) for w in words}  # dict comprehension
print(pairs)`,
    output: `[1, 2, 3, 4, 5, 6, 7, 8, 9]
['python', 'code', 'compass']
['hi', 'PYTHON', 'CODE', 'COMPASS', 'go']
{'hi': 2, 'python': 6, 'code': 4, 'compass': 7, 'go': 2}`,
    steps: [
      { en: "Line 2: flat = [n for row in matrix for n in row] reads like nested loops in order: outer for row in matrix, inner for n in row, collecting n. The result is the matrix flattened row by row into one list of 1 to 9.", he: "שורה 2: השורה flat = [n for row in matrix for n in row] נקראת כמו לולאות מקוננות לפי הסדר: החיצונית for row in matrix, הפנימית for n in row, ואוספת את n. התוצאה היא המטריצה משוטחת שורה אחר שורה לרשימה אחת של 1 עד 9." },
      { en: "Line 6: In long_words, the walrus operator (n := len(w)) computes the length, stores it in n, and the comparison > 3 uses that stored value. Without it you would call len(w) twice or restructure the code; here it also documents intent.", he: "שורה 6: ב-long_words, אופרטור ה-walrus בצורה (n := len(w)) מחשב את האורך, שומר אותו ב-n, וההשוואה > 3 משתמשת בערך השמור. בלעדיו הייתם קוראים ל-len(w) פעמיים או בונים את הקוד מחדש; כאן הוא גם מתעד כוונה." },
      { en: "Lines 6 and 9: The if at the end of a comprehension filters: only words longer than 3 enter the list. Position matters, because a filter if comes after the for, while a conditional expression comes before it.", he: "שורות 6 ו־9: ה-if בסוף comprehension מסנן: רק מילים ארוכות מ-3 נכנסות לרשימה. המיקום חשוב, כי if מסנן בא אחרי ה-for, בעוד ביטוי תנאי בא לפניו." },
      { en: "Lines 6-7 and 9-10: labels uses that conditional expression: w.upper() if len(w) > 3 else w. Every word appears in the output, transformed or not, which is why labels has five items while long_words has three.", he: "שורות 6 עד 7 ו־9 עד 10: הרשימה labels משתמשת בביטוי התנאי הזה: w.upper() if len(w) > 3 else w. כל מילה מופיעה בפלט, מומרת או לא, ולכן ל-labels יש חמישה פריטים בעוד ל-long_words יש שלושה." },
      { en: "Line 12: pairs = {w: len(w) for w in words} is a dict comprehension: key w, value its length. If a word repeated, the later entry would overwrite the earlier one, since dict keys are unique.", he: "שורה 12: השורה pairs = {w: len(w) for w in words} היא comprehension של מילון: מפתח w, ערך האורך שלו. אם מילה הייתה חוזרת, הרשומה המאוחרת הייתה דורסת את המוקדמת, כי מפתחות מילון ייחודיים." },
    ],
    exercise: {
      en: "Given a list of sentences, build a set of all unique words longer than 4 letters, lowercased, using one comprehension.",
      he: "בהינתן רשימת משפטים, בנו קבוצה של כל המילים הייחודיות הארוכות מ-4 אותיות, באותיות קטנות, בעזרת comprehension אחד."
    }
  },
  {
    id: "py-generators-iterators",
    title: { en: "Generators and the iterator protocol", he: "גנרטורים ופרוטוקול האיטרטור" },
    level: "intermediate",
    description: {
      en: "This lesson names the machinery you already used with next and yield. Recall: an iterable can be walked with for, and an iterator remembers its place and hands out one value per next call, raising StopIteration when finished. The iterator protocol is simply the agreement behind that: an iterable provides a method __iter__ that returns an iterator, and an iterator provides __next__ that returns the next value or raises StopIteration. You rarely call these directly; iter(x) calls x.__iter__() for you, next(it) calls it.__next__(), and a for loop does both. A generator built with yield already follows this protocol, which is why next, for, list and sum all work on it without extra code. Three new tools appear in the code, explained here first. yield from inner means: hand out every value from inner, one by one, exactly as if you wrote for value in inner: yield value, but shorter and with correct closing behavior. A pipeline means chaining generators so each stage pulls from the previous one only when asked, so a million lines flow one at a time and memory stays flat; nothing moves until the final consumer, here list, asks. islice(iterator, n) from itertools takes only the first n values from an iterator, which is how you safely take from an endless generator: list(fib()) alone would never finish, because fib yields forever and list keeps asking. In fib, a and b are the last two Fibonacci numbers; each round yields a, then a, b = b, a + b shifts the pair forward using the old values on the right before either assignment happens.",
      he: "השיעור הזה נותן שם למנגנון שכבר השתמשתם בו עם next ו-yield. היזכרו: iterable אפשר לעבור עליו עם for, ו-iterator זוכר את מקומו ומוסר ערך אחד לכל קריאת next, וזורק StopIteration כשנגמר. פרוטוקול האיטרטור הוא פשוט ההסכם שמאחורי זה: iterable מספק מתודה __iter__ שמחזירה איטרטור, ואיטרטור מספק __next__ שמחזירה את הערך הבא או זורקת StopIteration. לעתים רחוקות קוראים לאלה ישירות; הקריאה iter(x) קוראת ל-x.__iter__() בשבילכם, next(it) קוראת ל-it.__next__(), ולולאת for עושה את שניהם. גנרטור שנבנה עם yield כבר עוקב אחרי הפרוטוקול הזה, ולכן next, for, list ו-sum כולם עובדים עליו בלי קוד נוסף. שלושה כלים חדשים מופיעים בקוד, מוסברים כאן קודם. הביטוי yield from inner אומר: מסור כל ערך מ-inner, אחד אחד, בדיוק כאילו כתבתם for value in inner: yield value, אבל קצר יותר ועם התנהגות סגירה נכונה. צינור פירושו שרשור גנרטורים כך שכל שלב מושך מהקודם רק כשמבקשים, כך שמיליון שורות זורמות אחת בכל פעם והזיכרון נשאר שטוח; שום דבר לא זז עד שהצרכן הסופי, כאן list, מבקש. הפונקציה islice(iterator, n) מתוך itertools לוקחת רק את n הערכים הראשונים מאיטרטור, וכך לוקחים בבטחה מגנרטור אינסופי: list(fib()) לבדו אף פעם לא היה מסתיים, כי fib מוסר לנצח ו-list ממשיך לבקש. ב-fib, המשתנים a ו-b הם שני מספרי פיבונאצ'י האחרונים; כל סיבוב מוסר את a, ואז a, b = b, a + b מזיז את הזוג קדימה בעזרת הערכים הישנים בצד ימין לפני שכל השמה קורית."
    },
    code: `def read_chunks(lines):
    for line in lines:
        yield line.strip().lower()

def only_long(words, min_len=4):
    yield from (w for w in words if len(w) >= min_len)

def fib():
    a, b = 0, 1
    while True:          # infinite, but lazy
        yield a
        a, b = b, a + b

from itertools import islice
print(list(islice(fib(), 10)))
print(list(only_long(read_chunks([" Hi ", "Python", "Code", "go"]))))`,
    output: `[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
['python', 'code']`,
    steps: [
      { en: "Lines 1-3: read_chunks contains yield, so calling it returns a generator object without running any of its body. Each next() runs the loop until the next yield, hands out the cleaned line, and pauses with all local state preserved.", he: "שורות 1 עד 3: הפונקציה read_chunks מכילה yield, אז קריאה לה מחזירה אובייקט גנרטור בלי להריץ שום חלק מגופה. כל next() מריץ את הלולאה עד ה-yield הבא, מוסר את השורה הנקייה, ועוצר עם כל המצב המקומי שמור." },
      { en: "Lines 3 and 16: line.strip().lower() removes surrounding whitespace and lowercases, so \" Hi \" becomes \"hi\". Cleaning at the source means every later stage can assume normalized input.", he: "שורות 3 ו־16: הביטוי line.strip().lower() מסיר רווחים מסביב ומוריד לאותיות קטנות, כך ש-\" Hi \" הופך ל-\"hi\". ניקוי במקור אומר שכל שלב מאוחר יכול להניח קלט מנורמל." },
      { en: "Lines 5-6: only_long uses yield from to delegate to a generator expression that filters by length. yield from forwards each value, and also handles closing and exceptions correctly, which a manual for loop with yield mostly does but less completely.", he: "שורות 5 עד 6: הפונקציה only_long משתמשת ב-yield from כדי להאציל לביטוי גנרטור שמסנן לפי אורך. הביטוי yield from מעביר כל ערך, וגם מטפל בסגירה ובחריגות נכון, מה שלולאת for ידנית עם yield עושה לרוב אבל פחות בשלמות." },
      { en: "Lines 8-12: fib loops forever, yet it is safe because it is lazy: values exist only when requested. a, b = b, a + b updates the pair in one step, using the old values on the right side before either assignment happens.", he: "שורות 8 עד 12: הפונקציה fib מסתובבת לנצח, ובכל זאת היא בטוחה כי היא עצלה: ערכים קיימים רק כשמבקשים. השורה a, b = b, a + b מעדכנת את הזוג בצעד אחד, בעזרת הערכים הישנים בצד ימין לפני שכל השמה קורית." },
      { en: "Lines 14-15: islice(fib(), 10) takes the first 10 values from the infinite generator, and list() collects them. Without islice, list(fib()) would run forever and consume all memory.", he: "שורות 14 עד 15: הקריאה islice(fib(), 10) לוקחת את 10 הערכים הראשונים מהגנרטור האינסופי, ו-list() אוסף אותם. בלי islice, הקריאה list(fib()) הייתה רצה לנצח וצורכת את כל הזיכרון." },
      { en: "Line 16: The last line composes a pipeline: read_chunks cleans, only_long filters, list collects. Data flows one item at a time through both stages, so the same code would handle a million lines in constant memory.", he: "שורה 16: השורה האחרונה מרכיבה צינור: read_chunks מנקה, only_long מסנן, list אוסף. נתונים זורמים פריט אחד בכל פעם דרך שני השלבים, כך שאותו קוד היה מטפל במיליון שורות בזיכרון קבוע." },
      { en: "Trace fib by hand: fib() creates the generator and runs nothing. First next: a=0, b=1 are set, yield a hands out 0 and pauses with a=0, b=1. Second next: resume, a, b = b, a + b makes a=1, b=1, yield hands out 1. Third: a, b become 1, 2, yield 1. Fourth: a, b become 2, 3, yield 2. Then 3, 5, 8, and so on. The while True never ends on its own; it is islice on line 14 that stops asking after 10 values, and only then does list finish.", he: "עקבו אחרי fib ביד: הקריאה fib() יוצרת את הגנרטור ולא מריצה כלום. next ראשון: a=0 ו-b=1 נקבעים, yield a מוסר 0 ועוצר כש-a=0 ו-b=1. next שני: ממשיכים, a, b = b, a + b הופך את a ל-1 ואת b ל-1, yield מוסר 1. שלישי: a ו-b הופכים ל-1 ו-2, נמסר 1. רביעי: a ו-b הופכים ל-2 ו-3, נמסר 2. אחר כך 3, 5, 8, וכן הלאה. לולאת ה-while True אף פעם לא מסתיימת בעצמה; islice בשורה 14 הוא שמפסיק לבקש אחרי 10 ערכים, ורק אז list מסיים." },
      { en: "Trace the pipeline on line 16 with the actual input: list asks only_long for a value; only_long asks its inner generator expression, which asks read_chunks; read_chunks takes ' Hi ', cleans it to 'hi', yields it; the filter len >= 4 rejects 'hi', so it asks again; ' Python' becomes 'python', passes, and is handed out to list. Then 'Code' becomes 'code' and passes, 'go' is rejected, read_chunks ends, StopIteration travels back through both stages, and list stops with ['python', 'code']. One line was in flight at a time, never a whole cleaned list.", he: "עקבו אחרי הצינור בשורה 16 עם הקלט האמיתי: list מבקש ערך מ-only_long; only_long מבקש מביטוי הגנרטור הפנימי שלו, שמבקש מ-read_chunks; הפונקציה read_chunks לוקחת ' Hi ', מנקה ל-'hi', מוסרת אותה; המסנן len >= 4 דוחה את 'hi', אז מבקשים שוב; ' Python' הופך ל-'python', עובר, ונמסר ל-list. אחר כך 'Code' הופך ל-'code' ועובר, 'go' נדחה, read_chunks מסתיימת, StopIteration נוסעת חזרה דרך שני השלבים, ו-list עוצר עם ['python', 'code']. שורה אחת הייתה בתנועה בכל פעם, אף פעם לא רשימה מנוקה שלמה." },
    ],
    exercise: {
      en: "Write a generator batches(iterable, size) that yields lists of the given size, then use it to process range(10) in batches of 3.",
      he: "כתבו גנרטור batches(iterable, size) שמחזיר רשימות בגודל נתון, והשתמשו בו לעיבוד range(10) בקבוצות של 3."
    }
  },
  {
    id: "py-decorators-deep",
    title: { en: "Decorators in depth", he: "דקורטורים לעומק" },
    level: "advanced",
    description: {
      en: "Recall the basic decorator from earlier: a function is a value, a decorator receives a function and returns a replacement function, and writing @name above a def is the same as name = decorator(name) after it. This lesson answers the next question: what if the decorator itself needs a setting, here how many retries? A plain decorator has no place to receive that setting, because Python passes it exactly one thing, the decorated function. The solution is one extra layer, called a decorator factory: retry(times=3) is an ordinary call that returns the real decorator, and only then does that decorator receive flaky and return wrapper, the function that actually runs on every call. Wrapper is a closure, meaning it remembers variables from the scope where it was created, here times and fn, even after retry and decorator have finished. Inside wrapper, *args collects positional arguments into a tuple and **kwargs collects keyword arguments into a dict, so wrapper can stand in for any signature and forward everything unchanged with fn(*args, **kwargs). Why build this? Without it, every flaky network call site repeats its own try, except and loop, and fixing the policy means editing every copy. With it, the retry policy lives in one place and each function just declares @retry(times=3). One trap remains: without help, the replacement wrapper would report its own name and docstring, so help(), logs and debuggers would all say wrapper. functools.wraps(fn) copies that metadata, the name, docstring and related attributes, from the original onto wrapper. Use a decorator with arguments when the same wrapping behavior needs a tunable setting, such as retries, a timeout or a permission name. Do not use it when a plain function call or a simple decorator without arguments says the same thing more clearly, and be careful retrying operations that are not safe to repeat, such as charging a card twice.",
      he: "היזכרו בדקורטור הבסיסי מקודם: פונקציה היא ערך, דקורטור מקבל פונקציה ומחזיר פונקציה מחליפה, וכתיבת @name מעל def זהה ל-name = decorator(name) אחריו. השיעור הזה עונה על השאלה הבאה: מה אם הדקורטור עצמו צריך הגדרה, כאן כמה ניסיונות חוזרים? לדקורטור רגיל אין מקום לקבל את ההגדרה הזו, כי Python מעביר לו בדיוק דבר אחד, את הפונקציה המעוטרת. הפתרון הוא שכבה נוספת אחת, שנקראת מפעל דקורטורים: הקריאה retry(times=3) היא קריאה רגילה שמחזירה את הדקורטור האמיתי, ורק אז הדקורטור הזה מקבל את flaky ומחזיר את wrapper, הפונקציה שבאמת רצה בכל קריאה. הפונקציה wrapper היא closure, כלומר היא זוכרת משתנים מהמרחב שבו נוצרה, כאן times ו-fn, גם אחרי ש-retry ו-decorator סיימו. בתוך wrapper, הביטוי *args אוסף ארגומנטים מיקומיים לטאפל ו-**kwargs אוסף ארגומנטי מילת מפתח למילון, כך ש-wrapper יכול לעמוד במקום כל חתימה ולהעביר הכול ללא שינוי עם fn(*args, **kwargs). למה לבנות את זה? בלעדיו, כל אתר קריאת רשת לא יציב חוזר על try, except ולולאה משלו, ותיקון המדיניות אומר עריכת כל עותק. איתו, מדיניות הניסיון החוזר חיה במקום אחד וכל פונקציה רק מצהירה @retry(times=3). מלכודת אחת נשארת: בלי עזרה, ה-wrapper המחליף היה מדווח את השם והתיעוד שלו עצמו, כך ש-help(), לוגים ודיבאגרים כולם היו אומרים wrapper. הדקורטור functools.wraps(fn) מעתיק את המטא-נתונים האלה, השם, התיעוד ותכונות קשורות, מהמקור ל-wrapper. השתמשו בדקורטור עם ארגומנטים כשאותה התנהגות עטיפה צריכה הגדרה מתכווננת, כמו ניסיונות חוזרים, פסק זמן או שם הרשאה. אל תשתמשו בו כשקריאת פונקציה רגילה או דקורטור פשוט בלי ארגומנטים אומרים אותו דבר ברור יותר, והיזהרו מניסיון חוזר של פעולות שלא בטוח לחזור עליהן, כמו חיוב כרטיס פעמיים."
    },
    code: `from functools import wraps

def retry(times=3):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            last = None
            for attempt in range(1, times + 1):
                try:
                    return fn(*args, **kwargs)
                except Exception as exc:
                    last = exc
                    print(f"attempt {attempt} failed: {exc}")
            raise last
        return wrapper
    return decorator

calls = 0
@retry(times=3)
def flaky():
    global calls
    calls += 1
    if calls < 3:
        raise ConnectionError("server busy")
    return "ok"

print(flaky())
print(flaky.__name__)  # preserved by @wraps`,
    output: `attempt 1 failed: server busy
attempt 2 failed: server busy
ok
flaky`,
    steps: [
      { en: "Line 1: from functools import wraps imports wraps, the metadata copier described above. functools is the standard library module for tools that operate on functions; nothing runs yet, the name wraps is simply bound in this file.", he: "שורה 1: השורה from functools import wraps מייבאת את wraps, מעתיק המטא-נתונים שתואר למעלה. המודול functools הוא מודול הספרייה הסטנדרטית לכלים שפועלים על פונקציות; שום דבר עדיין לא רץ, השם wraps פשוט נקשר בקובץ הזה." },
      { en: "Line 3: def retry(times=3) defines the factory. Its job is not to wrap anything itself; it receives the setting times, with default 3, and will return the real decorator. Defining it runs none of its body.", he: "שורה 3: השורה def retry(times=3) מגדירה את המפעל. תפקידו אינו לעטוף משהו בעצמו; הוא מקבל את ההגדרה times, עם ברירת מחדל 3, ויחזיר את הדקורטור האמיתי. הגדרתו לא מריצה שום חלק מגופו." },
      { en: "Line 4: def decorator(fn) is the real decorator, nested inside retry so it can close over times. When Python applies it, fn will be the original flaky function object.", he: "שורה 4: השורה def decorator(fn) היא הדקורטור האמיתי, מקונן בתוך retry כדי שיוכל לסגור על times. כש-Python יחיל אותו, fn יהיה אובייקט פונקציית flaky המקורי." },
      { en: "Line 5: @wraps(fn) decorates wrapper before wrapper even exists as a name. It will copy __name__, __doc__ and other metadata from fn onto wrapper, which is why line 28 later prints flaky.", he: "שורה 5: השורה @wraps(fn) מעטרת את wrapper עוד לפני ש-wrapper קיים כשם. היא תעתיק __name__, __doc__ ומטא-נתונים אחרים מ-fn ל-wrapper, ולכן שורה 28 מדפיסה אחר כך flaky." },
      { en: "Line 6: def wrapper(*args, **kwargs) defines the replacement that callers will actually invoke. The star parameters accept any positional and keyword arguments, so this one wrapper fits functions of any signature.", he: "שורה 6: השורה def wrapper(*args, **kwargs) מגדירה את המחליף שקוראים באמת יפעילו. פרמטרי הכוכבית מקבלים כל ארגומנטים מיקומיים ומילת מפתח, כך ש-wrapper אחד מתאים לפונקציות בכל חתימה." },
      { en: "Line 7: last = None prepares a place to remember the most recent exception. It starts empty because no attempt has failed yet; line 14 will need it only if every attempt fails.", he: "שורה 7: השורה last = None מכינה מקום לזכור את החריגה האחרונה ביותר. היא מתחילה ריקה כי שום ניסיון עדיין לא נכשל; שורה 14 תצטרך אותה רק אם כל ניסיון נכשל." },
      { en: "Line 8: for attempt in range(1, times + 1) loops attempt through 1, 2, 3 when times is 3. The + 1 exists because range stops before its end value; numbering from 1 makes the printed messages human friendly.", he: "שורה 8: השורה for attempt in range(1, times + 1) מסובבת את attempt דרך 1, 2, 3 כש-times הוא 3. ה-+ 1 קיים כי range עוצר לפני ערך הסיום שלו; מספור מ-1 הופך את ההודעות המודפסות לידידותיות לאדם." },
      { en: "Line 9: try: opens the guarded region. If line 10 succeeds, its return exits wrapper immediately; if it raises, control jumps to line 11 instead of crashing the caller.", he: "שורה 9: השורה try: פותחת את האזור המוגן. אם שורה 10 מצליחה, ה-return שלה יוצא מ-wrapper מיד; אם היא זורקת, השליטה קופצת לשורה 11 במקום לקרוס את הקורא." },
      { en: "Line 10: return fn(*args, **kwargs) calls the original function, unpacking the collected arguments back into a normal call, and returns its result unchanged. This transparency is what lets callers ignore the decorator entirely.", he: "שורה 10: השורה return fn(*args, **kwargs) קוראת לפונקציה המקורית, פורקת את הארגומנטים שנאספו חזרה לקריאה רגילה, ומחזירה את התוצאה שלה ללא שינוי. השקיפות הזו היא מה שמאפשר לקוראים להתעלם מהדקורטור לגמרי." },
      { en: "Line 11: except Exception as exc catches almost any failure from line 10 and binds it to exc. Catching broadly is deliberate here because retry must react to unknown failures; a narrower except would let other errors escape unretried.", he: "שורה 11: השורה except Exception as exc תופסת כמעט כל כישלון משורה 10 וקושרת אותו ל-exc. תפיסה רחבה היא מכוונת כאן כי ניסיון חוזר חייב להגיב לכישלונות לא ידועים; except צר יותר היה נותן לשגיאות אחרות לברוח בלי ניסיון חוזר." },
      { en: "Line 12: last = exc saves this failure, overwriting any earlier one, so after the loop last holds the final, most relevant error.", he: "שורה 12: השורה last = exc שומרת את הכישלון הזה, דורסת כל קודם, כך שאחרי הלולאה last מחזיק את השגיאה האחרונה והרלוונטית ביותר." },
      { en: "Line 13: The f-string print reports which attempt failed and why, using exc text. In real code this would usually be a log call; here printing makes the invisible retries visible in the output.", he: "שורה 13: הדפסת ה-f-string מדווחת איזה ניסיון נכשל ולמה, בעזרת טקסט exc. בקוד אמיתי זו הייתה לרוב קריאת לוג; כאן הדפסה הופכת את הניסיונות החוזרים הבלתי נראים לנראים בפלט." },
      { en: "Line 14: raise last runs only when the loop finished without a successful return. It re-raises the final exception, so the caller sees the real ConnectionError instead of a misleading None or a generic failure.", he: "שורה 14: השורה raise last רצה רק כשהלולאה הסתיימה בלי return מוצלח. היא זורקת מחדש את החריגה האחרונה, כך שהקורא רואה את ConnectionError האמיתי במקום None מטעה או כישלון גנרי." },
      { en: "Line 15: return wrapper hands the replacement back to decorator's caller, which is Python's decoration machinery on line 19. From now on the name flaky points at wrapper, not at the original.", he: "שורה 15: השורה return wrapper מוסרת את המחליף חזרה לקורא של decorator, שהוא מנגנון העיטור של Python בשורה 19. מעכשיו השם flaky מצביע על wrapper, לא על המקור." },
      { en: "Line 16: return decorator completes the factory: retry(times=3) evaluates to this decorator function, ready to receive flaky. Notice the order: the parentheses call happens first, decoration second.", he: "שורה 16: השורה return decorator משלימה את המפעל: הביטוי retry(times=3) מתערך לפונקציית decorator הזו, מוכנה לקבל את flaky. שימו לב לסדר: קריאת הסוגריים קורית קודם, העיטור שני." },
      { en: "Line 18: calls = 0 creates the counter flaky will use to simulate a server that fails twice, then recovers. It lives outside the function so it survives between attempts.", he: "שורה 18: השורה calls = 0 יוצרת את המונה ש-flaky ישתמש בו כדי לדמות שרת שנכשל פעמיים, ואז מתאושש. הוא חי מחוץ לפונקציה כדי לשרוד בין ניסיונות." },
      { en: "Line 19: @retry(times=3) first calls retry with times=3, gets decorator back, then passes the freshly defined flaky into it. The result, wrapper, is bound to the name flaky.", he: "שורה 19: השורה @retry(times=3) קודם קוראת ל-retry עם times=3, מקבלת חזרה את decorator, ואז מעבירה לתוכו את flaky שהוגדר הרגע. התוצאה, wrapper, נקשרת לשם flaky." },
      { en: "Line 20: def flaky() defines the original function. By the time line 27 calls flaky, this body is reachable only through wrapper's fn reference.", he: "שורה 20: השורה def flaky() מגדירה את הפונקציה המקורית. עד ששורה 27 קוראת ל-flaky, הגוף הזה נגיש רק דרך הפניית fn של wrapper." },
      { en: "Line 21: global calls declares that assignments to calls inside flaky mean the module level counter from line 18, not a new local variable. Without it, line 22 would fail because Python would treat calls as local and unread.", he: "שורה 21: השורה global calls מצהירה שהשמות ל-calls בתוך flaky מתכוונות למונה ברמת המודול משורה 18, לא למשתנה מקומי חדש. בלעדיה, שורה 22 הייתה נכשלת כי Python היה מתייחס ל-calls כמקומי ולא נקרא." },
      { en: "Line 22: calls += 1 increments the shared counter on every real execution of the original body, so attempts are counted across retries.", he: "שורה 22: השורה calls += 1 מגדילה את המונה המשותף בכל ביצוע אמיתי של הגוף המקורי, כך שניסיונות נספרים לאורך הניסיונות החוזרים." },
      { en: "Line 23: if calls < 3 decides failure versus success: attempts 1 and 2 take the branch, attempt 3 falls through to line 25.", he: "שורה 23: השורה if calls < 3 מחליטה כישלון מול הצלחה: ניסיונות 1 ו-2 לוקחים את הענף, ניסיון 3 נופל הלאה לשורה 25." },
      { en: "Line 24: raise ConnectionError(\"server busy\") simulates the network failure. The exception travels up into wrapper's except on line 11; flaky itself knows nothing about retrying.", he: "שורה 24: השורה raise ConnectionError(\"server busy\") מדמה את כישלון הרשת. החריגה נוסעת למעלה לתוך ה-except של wrapper בשורה 11; flaky עצמו לא יודע כלום על ניסיון חוזר." },
      { en: "Line 25: return \"ok\" is reached only on the third attempt. The value travels back through line 10's return to the caller on line 27.", he: "שורה 25: השורה return \"ok\" מושגת רק בניסיון השלישי. הערך נוסע חזרה דרך ה-return של שורה 10 לקורא בשורה 27." },
      { en: "Line 27: print(flaky()) invokes wrapper, not the original directly. One visible call causes three hidden executions of the original body, and the final ok is printed.", he: "שורה 27: השורה print(flaky()) מפעילה את wrapper, לא את המקור ישירות. קריאה נראית אחת גורמת לשלושה ביצועים נסתרים של הגוף המקורי, וה-ok הסופי מודפס." },
      { en: "Line 28: print(flaky.__name__) proves wraps worked: the name is flaky, not wrapper. Remove line 5 and this line would print wrapper, misleading every tool that inspects the function.", he: "שורה 28: השורה print(flaky.__name__) מוכיחה ש-wraps עבד: השם הוא flaky, לא wrapper. הסירו את שורה 5 והשורה הזו הייתה מדפיסה wrapper, ומטעה כל כלי שבודק את הפונקציה." },
      { en: "Trace the whole run: line 19 calls retry(times=3), which returns decorator remembering times=3; decorator receives flaky as fn and returns wrapper remembering both; the name flaky now points at wrapper. Line 27 calls wrapper: attempt 1 sets calls to 1, raises, prints attempt 1 failed; attempt 2 sets calls to 2, raises, prints attempt 2 failed; attempt 3 sets calls to 3, returns ok through line 10, wrapper returns it, and print shows ok. Line 28 then shows the preserved name. Three executions, one call site, no retry code inside flaky.", he: "מעקב אחרי כל ההרצה: שורה 19 קוראת ל-retry(times=3), שמחזיר decorator שזוכר times=3; decorator מקבל את flaky כ-fn ומחזיר wrapper שזוכר את שניהם; השם flaky מצביע עכשיו על wrapper. שורה 27 קוראת ל-wrapper: ניסיון 1 קובע calls ל-1, זורק, מדפיס attempt 1 failed; ניסיון 2 קובע calls ל-2, זורק, מדפיס attempt 2 failed; ניסיון 3 קובע calls ל-3, מחזיר ok דרך שורה 10, wrapper מחזיר אותו, ו-print מראה ok. שורה 28 אז מראה את השם השמור. שלושה ביצועים, אתר קריאה אחד, בלי קוד ניסיון חוזר בתוך flaky." },
    ],
    exercise: {
      en: "Write a @cache_result decorator that memoizes based on positional arguments, then test it on a slow recursive fib. First predict: does it need the factory layer, or is a plain decorator enough?",
      he: "כתבו דקורטור @cache_result ששומר תוצאות לפי ארגומנטים מיקומיים, ובדקו אותו על fib רקורסיבי איטי. קודם נבאו: האם הוא צריך את שכבת המפעל, או שדקורטור רגיל מספיק?"
    }
  },
  {
    id: "py-context-managers",
    title: { en: "Context managers", he: "מנהלי הקשר" },
    level: "advanced",
    description: {
      en: "Many operations come in pairs: open a file and close it, start a timer and report it, acquire a lock and release it. The danger is the second half: if the code in between raises an exception or returns early, a plain closing line after it never runs, and the file stays open or the lock stays held. A context manager is an object that guarantees the closing half runs. You use it with the with statement: with manager: body. Python calls the manager's __enter__ method before the body and its __exit__ method after the body, no matter how the body ends, normally, by return, or by exception. If __exit__ returns a true value it suppresses, meaning swallows, the exception; returning a false value or None lets it propagate, meaning continue upward to crash or be caught elsewhere. Writing a class with __enter__ and __exit__ is one way; the shorter way shown here is @contextmanager from contextlib, which turns a generator function, a function containing yield, into a context manager: code before the yield is the entering half, the yield itself is where your with body runs, and code after the yield is the exiting half. Wrapping that yield in try and finally guarantees the exiting half even when the body raises, because finally always executes. Two supporting tools appear: time.perf_counter() is a monotonic clock, a clock that only moves forward and is meant for measuring durations, unlike time.time() which can jump when the system clock is adjusted; and suppress(SomeError), a ready made context manager whose __exit__ swallows exactly the listed exception type and nothing else. Use with whenever setup must be undone reliably, files, locks, database transactions, temporary settings. Do not reach for suppress to hide errors you have not understood: swallowing the wrong exception turns a loud bug into silent wrong data, so list the narrowest type that is genuinely expected.",
      he: "פעולות רבות באות בזוגות: פתח קובץ וסגור אותו, התחל טיימר ודווח עליו, תפוס נעילה ושחרר אותה. הסכנה היא החצי השני: אם הקוד באמצע זורק חריגה או חוזר מוקדם, שורת סגירה רגילה אחריו אף פעם לא רצה, והקובץ נשאר פתוח או הנעילה נשארת תפוסה. מנהל הקשר הוא אובייקט שמבטיח שהחצי הסוגר ירוץ. משתמשים בו עם פקודת with: בצורה with manager: body. Python קורא למתודת __enter__ של המנהל לפני הגוף ולמתודת __exit__ שלו אחרי הגוף, לא משנה איך הגוף מסתיים, רגיל, ב-return, או בחריגה. אם __exit__ מחזיר ערך אמיתי הוא מדכא, כלומר בולע, את החריגה; החזרת ערך שקר או None נותנת לה להתפשט, כלומר להמשיך למעלה לקרוס או להיתפס במקום אחר. כתיבת מחלקה עם __enter__ ו-__exit__ היא דרך אחת; הדרך הקצרה שמוצגת כאן היא @contextmanager מתוך contextlib, שהופך פונקציית גנרטור, פונקציה שמכילה yield, למנהל הקשר: קוד לפני ה-yield הוא החצי הנכנס, ה-yield עצמו הוא המקום שבו גוף ה-with שלכם רץ, וקוד אחרי ה-yield הוא החצי היוצא. עטיפת ה-yield הזה ב-try וב-finally מבטיחה את החצי היוצא גם כשהגוף זורק, כי finally תמיד מתבצע. שני כלי עזר מופיעים: הפונקציה time.perf_counter() היא שעון מונוטוני, שעון שזז רק קדימה ונועד למדידת משכים, בניגוד ל-time.time() שיכול לקפוץ כששעון המערכת מתכוונן; ו-suppress(SomeError), מנהל הקשר מוכן שה-__exit__ שלו בולע בדיוק את סוג החריגה הרשום ושום דבר אחר. השתמשו ב-with בכל פעם שהכנה חייבת להתבטל באמינות, קבצים, נעילות, טרנזקציות מסד נתונים, הגדרות זמניות. אל תושיטו יד ל-suppress כדי להסתיר שגיאות שלא הבנתם: בליעת החריגה הלא נכונה הופכת באג רועש לנתונים שגויים שקטים, אז רשמו את הסוג הצר ביותר שבאמת צפוי."
    },
    code: `import time
from contextlib import contextmanager, suppress

@contextmanager
def timer(label):
    start = time.perf_counter()
    try:
        yield
    finally:
        print(f"{label}: {time.perf_counter() - start:.4f}s")

with timer("sum"):
    total = sum(range(1_000_000))
print(total)

with suppress(FileNotFoundError):
    open("does-not-exist.txt").read()
print("still running")`,
    output: `sum: 0.0123s
499999500000
still running`,
    steps: [
      { en: "Line 1: import time brings in the time module so line 6 can call time.perf_counter. Importing runs the module once and binds the name time; no clock is read yet.", he: "שורה 1: השורה import time מביאה את מודול time כדי ששורה 6 תוכל לקרוא ל-time.perf_counter. ייבוא מריץ את המודול פעם אחת וקושר את השם time; שום שעון עדיין לא נקרא." },
      { en: "Line 2: from contextlib import contextmanager, suppress imports the two tools explained above. contextlib is the standard library home for context manager helpers.", he: "שורה 2: השורה from contextlib import contextmanager, suppress מייבאת את שני הכלים שהוסברו למעלה. המודול contextlib הוא בית הספרייה הסטנדרטית לעוזרי מנהלי הקשר." },
      { en: "Line 4: @contextmanager decorates timer, converting the generator function below into a factory of context managers. After this line, timer(\"sum\") will not run the body; it will build a manager object.", he: "שורה 4: השורה @contextmanager מעטרת את timer, וממירה את פונקציית הגנרטור שמתחת למפעל של מנהלי הקשר. אחרי השורה הזו, timer(\"sum\") לא יריץ את הגוף; הוא יבנה אובייקט מנהל." },
      { en: "Line 5: def timer(label) defines the generator; label is the text printed later, here \"sum\". Because the body contains yield, calling timer only creates the generator, paused before line 6.", he: "שורה 5: השורה def timer(label) מגדירה את הגנרטור; label הוא הטקסט שיודפס אחר כך, כאן \"sum\". כי הגוף מכיל yield, קריאה ל-timer רק יוצרת את הגנרטור, מושהה לפני שורה 6." },
      { en: "Line 6: start = time.perf_counter() runs when the with block is entered, recording the monotonic clock reading. Only differences between readings mean anything; the absolute value is arbitrary.", he: "שורה 6: השורה start = time.perf_counter() רצה כשנכנסים לבלוק ה-with, ורושמת את קריאת השעון המונוטוני. רק הפרשים בין קריאות אומרים משהו; הערך המוחלט שרירותי." },
      { en: "Line 7: try: begins the protection around the yield. Its finally partner on line 9 is what makes the timing print unavoidable.", he: "שורה 7: השורה try: מתחילה את ההגנה סביב ה-yield. שותף ה-finally שלה בשורה 9 הוא מה שהופך את הדפסת התזמון לבלתי נמנעת." },
      { en: "Line 8: yield hands control to the with body, lines 12 and 13. timer pauses here, keeping start alive, while the body runs. If the body raises, the exception is thrown back in at this exact point.", he: "שורה 8: השורה yield מוסרת שליטה לגוף ה-with, שורות 12 ו-13. הפונקציה timer עוצרת כאן, שומרת את start בחיים, בזמן שהגוף רץ. אם הגוף זורק, החריגה נזרקת חזרה פנימה בנקודה המדויקת הזו." },
      { en: "Line 9: finally: marks code that runs on every exit path: normal finish, return, or exception. This is the guarantee a plain line after the body could not give.", he: "שורה 9: השורה finally: מסמנת קוד שרץ בכל נתיב יציאה: סיום רגיל, return, או חריגה. זו ההבטחה ששורה רגילה אחרי הגוף לא יכלה לתת." },
      { en: "Line 10: The print subtracts start from a fresh perf_counter reading to get elapsed seconds, formatted to 4 decimal places by :.4f. Your machine will print a different number; the shape, label colon seconds, is the point.", he: "שורה 10: ההדפסה מחסרת את start מקריאת perf_counter טרייה כדי לקבל שניות שחלפו, מעוצבות ל-4 מקומות עשרוניים על ידי :.4f. המחשב שלכם ידפיס מספר שונה; הצורה, תווית נקודתיים שניות, היא העניין." },
      { en: "Line 12: with timer(\"sum\"): builds the manager, enters it, which runs lines 6 to 8, and then starts the indented body. Entering and exiting are now welded to this block.", he: "שורה 12: השורה with timer(\"sum\"): בונה את המנהל, נכנסת אליו, מה שמריץ שורות 6 עד 8, ואז מתחילה את הגוף המוזח. כניסה ויציאה מרותכות עכשיו לבלוק הזה." },
      { en: "Line 13: total = sum(range(1_000_000)) adds the numbers 0 through 999999 without building a list; the underscores are visual separators only. This is the work being timed.", he: "שורה 13: השורה total = sum(range(1_000_000)) מחברת את המספרים 0 עד 999999 בלי לבנות רשימה; הקווים התחתונים הם מפרידים חזותיים בלבד. זו העבודה שמתוזמנת." },
      { en: "Line 14: print(total) runs after the with block, so the timer line prints first, then 499999500000. That order in the output proves exit code ran before execution continued here.", he: "שורה 14: השורה print(total) רצה אחרי בלוק ה-with, אז שורת הטיימר מודפסת קודם, ואז 499999500000. הסדר הזה בפלט מוכיח שקוד היציאה רץ לפני שהביצוע המשיך לכאן." },
      { en: "Line 16: with suppress(FileNotFoundError): enters a manager whose only job is swallowing that one exception type if the body raises it. Any other exception would pass through untouched.", he: "שורה 16: השורה with suppress(FileNotFoundError): נכנסת למנהל שהתפקיד היחיד שלו הוא בליעת סוג החריגה האחד הזה אם הגוף זורק אותו. כל חריגה אחרת הייתה עוברת ללא מגע." },
      { en: "Line 17: open(\"does-not-exist.txt\").read() tries to open a missing file and raises FileNotFoundError immediately; read never happens. The exception travels to suppress, which swallows it.", he: "שורה 17: השורה open(\"does-not-exist.txt\").read() מנסה לפתוח קובץ חסר וזורקת FileNotFoundError מיד; read אף פעם לא קורה. החריגה נוסעת ל-suppress, שבולע אותה." },
      { en: "Line 18: print(\"still running\") is reached precisely because the exception was suppressed. Without line 16, the program would have crashed on line 17 and this line would never print.", he: "שורה 18: השורה print(\"still running\") מושגת בדיוק כי החריגה דוכאה. בלי שורה 16, התוכנית הייתה קורסת בשורה 17 והשורה הזו אף פעם לא הייתה מודפסת." },
      { en: "Trace the timing block step by step: line 12 enters timer, line 6 stores start, line 8 yields and pauses. Line 13 computes total while timer waits. The block ends, so Python resumes timer after the yield, line 9 finally runs line 10, printing sum with the elapsed seconds, and only then does line 14 print the total. If line 13 had raised instead, lines 9 and 10 would still run, and then the exception would continue upward, because timer never suppresses anything.", he: "מעקב אחרי בלוק התזמון צעד צעד: שורה 12 נכנסת ל-timer, שורה 6 שומרת start, שורה 8 מוסרת ועוצרת. שורה 13 מחשבת total בזמן ש-timer מחכה. הבלוק מסתיים, אז Python ממשיך את timer אחרי ה-yield, שורה 9 finally מריצה את שורה 10, מדפיסה sum עם השניות שחלפו, ורק אז שורה 14 מדפיסה את הסכום. אם שורה 13 הייתה זורקת במקום, שורות 9 ו-10 עדיין היו רצות, ואז החריגה הייתה ממשיכה למעלה, כי timer אף פעם לא מדכא כלום." },
    ],
    exercise: {
      en: "Write a context manager that temporarily changes the working directory and always restores it, even if the block raises. Hint: os.getcwd() reads the current directory and os.chdir(path) changes it.",
      he: "כתבו מנהל הקשר שמשנה זמנית את תיקיית העבודה ותמיד משחזר אותה, גם אם הבלוק זורק חריגה. רמז: os.getcwd() קורא את התיקייה הנוכחית ו-os.chdir(path) משנה אותה."
    }
  },
  {
    id: "py-dataclasses",
    title: { en: "Dataclasses", he: "Dataclasses" },
    level: "intermediate",
    description: {
      en: "A class that mainly holds data needs the same boilerplate every time: boilerplate means repetitive code you must write but that contains no real idea. Here it is __init__ to store each field, __repr__ to print something readable instead of a memory address, and __eq__ to compare two objects by their values instead of by identity, meaning whether they are literally the same object in memory. Writing those by hand is long and easy to get subtly wrong, for example forgetting a new field in __eq__. A dataclass removes that work: you declare fields as annotated class variables, name: type, and the @dataclass decorator generates __init__, __repr__ and __eq__ from those declarations. The annotations, such as x: float, tell the generator the field names and order and tell type checkers the expected types; Python itself does not enforce them at runtime. Two options matter here. frozen=True makes instances immutable, meaning fields cannot be reassigned after creation, and makes them hashable, meaning usable as dict keys and set members, which requires that their value never changes. field(default_factory=list) solves the mutable default trap: a default written as = [] would be one list created once and shared by every instance, so appending through one team would appear in all teams; default_factory instead stores a function, list, that is called fresh for each new instance. Methods you write yourself, like distance and add, stay ordinary methods; the dataclass only generates the boilerplate around them. A related option you will meet in the exercise is order=True, which also generates comparison methods such as __lt__ so instances can be sorted, comparing fields in declaration order. Use dataclasses for plain data holders, points, records, configuration. Do not use them when the class is mostly behavior with complex invariants to protect, or when you need full control over construction; a regular class, or a frozen dataclass with validation in a __post_init__ method that runs right after the generated __init__, fits better there.",
      he: "מחלקה שבעיקר מחזיקה נתונים צריכה את אותה תבנית חוזרת בכל פעם: תבנית חוזרת פירושה קוד חוזר שחייבים לכתוב אבל לא מכיל רעיון אמיתי. כאן אלה __init__ לשמירת כל שדה, __repr__ להדפסת משהו קריא במקום כתובת זיכרון, ו-__eq__ להשוואת שני אובייקטים לפי הערכים שלהם במקום לפי זהות, כלומר האם הם ממש אותו אובייקט בזיכרון. כתיבת אלה ביד ארוכה וקל לטעות בה בעדינות, למשל לשכוח שדה חדש ב-__eq__. Dataclass מסיר את העבודה הזו: מצהירים שדות כמשתני מחלקה עם הערות, name: type, והדקורטור @dataclass מייצר __init__, __repr__ ו-__eq__ מההצהרות האלה. ההערות, כמו x: float, אומרות למחולל את שמות השדות והסדר ואומרות לבודקי טיפוסים את הטיפוסים הצפויים; Python עצמו לא אוכף אותן בזמן ריצה. שתי אפשרויות חשובות כאן. הערך frozen=True הופך מופעים לבלתי משתנים, כלומר אי אפשר להקצות שדות מחדש אחרי יצירה, והופך אותם לניתנים לגיבוב, כלומר שמישים כמפתחות מילון וחברי קבוצה, מה שדורש שהערך שלהם לעולם לא משתנה. הביטוי field(default_factory=list) פותר את מלכודת ברירת המחדל המשתנה: ברירת מחדל שנכתבת כ-= [] הייתה רשימה אחת שנוצרת פעם אחת ומשותפת לכל מופע, אז הוספה דרך קבוצה אחת הייתה מופיעה בכל הקבוצות; default_factory במקום זאת שומר פונקציה, list, שנקראת טרייה לכל מופע חדש. מתודות שכותבים בעצמכם, כמו distance ו-add, נשארות מתודות רגילות; ה-dataclass מייצר רק את התבנית סביבן. אפשרות קשורה שתפגשו בתרגיל היא order=True, שגם מייצרת מתודות השוואה כמו __lt__ כך שאפשר למיין מופעים, בהשוואת שדות בסדר ההצהרה. השתמשו ב-dataclasses למחזיקי נתונים פשוטים, נקודות, רשומות, הגדרות. אל תשתמשו בהם כשהמחלקה היא בעיקר התנהגות עם אינווריאנטים מורכבים להגן עליהם, או כשצריכים שליטה מלאה על בנייה; מחלקה רגילה, או dataclass קפוא עם אימות במתודת __post_init__ שרצה מיד אחרי ה-__init__ המיוצר, מתאימים יותר שם."
    },
    code: `from dataclasses import dataclass, field

@dataclass(frozen=True)  # immutable + hashable, eq/repr generated
class Point:
    x: float
    y: float
    def distance(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

@dataclass
class Team:
    name: str
    members: list[str] = field(default_factory=list)  # fresh list per Team
    def add(self, member: str) -> None:
        self.members.append(member)

p = Point(3, 4)
print(p, p.distance())
print(p == Point(3, 4))

a, b = Team("Red"), Team("Blue")
a.add("Dana")
print(a.members, b.members)  # independent lists`,
    output: `Point(x=3, y=4) 5.0
True
['Dana'] []`,
    steps: [
      { en: "Line 1: from dataclasses import dataclass, field imports the decorator and the field helper. dataclasses is a standard library module, so nothing to install.", he: "שורה 1: השורה from dataclasses import dataclass, field מייבאת את הדקורטור ואת עוזר ה-field. המודול dataclasses הוא מודול ספרייה סטנדרטית, אז אין מה להתקין." },
      { en: "Line 3: @dataclass(frozen=True) tells the generator to build __init__, __repr__ and __eq__ for Point and to forbid field reassignment. The comment summarizes exactly those two effects.", he: "שורה 3: השורה @dataclass(frozen=True) אומרת למחולל לבנות __init__, __repr__ ו-__eq__ עבור Point ולאסור הקצאת שדות מחדש. ההערה מסכמת בדיוק את שני האפקטים האלה." },
      { en: "Line 4: class Point: begins the class body. Until the decorator runs, this is an ordinary class with only annotations and one method.", he: "שורה 4: השורה class Point: מתחילה את גוף המחלקה. עד שהדקורטור רץ, זו מחלקה רגילה עם רק הערות ומתודה אחת." },
      { en: "Line 5: x: float declares the first field, named x, expected to hold a float. Declaration order matters: it becomes the first __init__ parameter and the first field compared by __eq__.", he: "שורה 5: השורה x: float מצהירה את השדה הראשון, בשם x, שצפוי להחזיק float. סדר ההצהרה חשוב: הוא הופך לפרמטר __init__ הראשון ולשדה הראשון שמושווה על ידי __eq__." },
      { en: "Line 6: y: float declares the second field the same way. Together lines 5 and 6 are the entire data definition; no __init__ body is written anywhere.", he: "שורה 6: השורה y: float מצהירה את השדה השני באותה דרך. יחד שורות 5 ו-6 הן כל הגדרת הנתונים; שום גוף __init__ לא נכתב בשום מקום." },
      { en: "Line 7: def distance(self) -> float is a hand written method; self is the instance, and -> float annotates the return type for readers and checkers.", he: "שורה 7: השורה def distance(self) -> float היא מתודה שנכתבה ביד; self הוא המופע, ו--> float מעיר את טיפוס ההחזרה לקוראים ולבודקים." },
      { en: "Line 8: return (self.x ** 2 + self.y ** 2) ** 0.5 computes the Pythagorean length: square both fields, add, take the square root by raising to 0.5. For x=3 and y=4 that is the square root of 25, which is 5.0.", he: "שורה 8: השורה return (self.x ** 2 + self.y ** 2) ** 0.5 מחשבת את האורך הפיתגורי: מעלים בריבוע את שני השדות, מחברים, לוקחים שורש ריבועי בהעלאה ל-0.5. עבור x=3 ו-y=4 זה שורש ריבועי של 25, שהוא 5.0." },
      { en: "Line 10: @dataclass without parentheses or options decorates Team with defaults: mutable instances, generated __init__, __repr__ and __eq__, and no hash, because a mutable object must not be a dict key.", he: "שורה 10: השורה @dataclass בלי סוגריים או אפשרויות מעטרת את Team עם ברירות מחדל: מופעים משתנים, __init__, __repr__ ו-__eq__ מיוצרים, ובלי גיבוב, כי אובייקט משתנה אסור שיהיה מפתח מילון." },
      { en: "Line 11: class Team: begins the second data holder, deliberately not frozen because a team roster is meant to change.", he: "שורה 11: השורה class Team: מתחילה את מחזיק הנתונים השני, בכוונה לא קפוא כי סגל קבוצה נועד להשתנות." },
      { en: "Line 12: name: str declares a required field with no default, so Team() without a name is an error and Team(\"Red\") is the normal call.", he: "שורה 12: השורה name: str מצהירה שדה נדרש בלי ברירת מחדל, אז Team() בלי שם הוא שגיאה ו-Team(\"Red\") היא הקריאה הרגילה." },
      { en: "Line 13: members: list[str] = field(default_factory=list) declares a field whose default is produced by calling list() for each new Team. list[str] means a list of strings. Writing = [] here would share one list across all teams, and dataclasses actually raise an error if you try.", he: "שורה 13: השורה members: list[str] = field(default_factory=list) מצהירה שדה שברירת המחדל שלו מיוצרת בקריאה ל-list() לכל Team חדש. הביטוי list[str] אומר רשימה של מחרוזות. כתיבת = [] כאן הייתה משתפת רשימה אחת בכל הקבוצות, ו-dataclasses בעצם זורקים שגיאה אם מנסים." },
      { en: "Line 14: def add(self, member: str) -> None is another hand written method; -> None announces it returns nothing useful, it acts by mutation instead.", he: "שורה 14: השורה def add(self, member: str) -> None היא מתודה נוספת שנכתבה ביד; הביטוי -> None מכריז שהיא לא מחזירה שום דבר שימושי, היא פועלת בשינוי במקום." },
      { en: "Line 15: self.members.append(member) appends to this instance's own list, the one default_factory created for it on line 13. No other team sees this change.", he: "שורה 15: השורה self.members.append(member) מוסיפה לרשימה של המופע הזה עצמו, זו ש-default_factory יצר עבורו בשורה 13. שום קבוצה אחרת לא רואה את השינוי הזה." },
      { en: "Line 17: p = Point(3, 4) calls the generated __init__, storing 3 in p.x and 4 in p.y in declaration order. Note the ints are accepted even though the annotation says float; annotations are not runtime checks.", he: "שורה 17: השורה p = Point(3, 4) קוראת ל-__init__ המיוצר, שומרת 3 ב-p.x ו-4 ב-p.y בסדר ההצהרה. שימו לב שהשלמים מתקבלים למרות שההערה אומרת float; הערות אינן בדיקות זמן ריצה." },
      { en: "Line 18: print(p, p.distance()) prints p through the generated __repr__, Point(x=3, y=4), then the distance 5.0 from line 8. Two values, one print, separated by a space.", he: "שורה 18: השורה print(p, p.distance()) מדפיסה את p דרך ה-__repr__ המיוצר, Point(x=3, y=4), ואז את המרחק 5.0 משורה 8. שני ערכים, הדפסה אחת, מופרדים ברווח." },
      { en: "Line 19: print(p == Point(3, 4)) builds a second, separate Point and compares values with the generated __eq__, printing True. Identity would be False, because these are two different objects; equality asks about fields, not memory.", he: "שורה 19: השורה print(p == Point(3, 4)) בונה Point שני ונפרד ומשווה ערכים עם ה-__eq__ המיוצר, ומדפיסה True. זהות הייתה False, כי אלה שני אובייקטים שונים; שוויון שואל על שדות, לא על זיכרון." },
      { en: "Line 21: a, b = Team(\"Red\"), Team(\"Blue\") creates two teams in one unpacking assignment. Each call triggers default_factory separately, so a.members and b.members are two distinct empty lists.", he: "שורה 21: השורה a, b = Team(\"Red\"), Team(\"Blue\") יוצרת שתי קבוצות בהשמת פירוק אחת. כל קריאה מפעילה default_factory בנפרד, אז a.members ו-b.members הן שתי רשימות ריקות נבדלות." },
      { en: "Line 22: a.add(\"Dana\") runs lines 14 and 15 with self bound to a, appending Dana to a's list only.", he: "שורה 22: השורה a.add(\"Dana\") מריצה שורות 14 ו-15 כש-self קשור ל-a, ומוסיפה את Dana לרשימה של a בלבד." },
      { en: "Line 23: print(a.members, b.members) shows ['Dana'] and [], proving the lists are independent. This single output line is the whole default_factory lesson made visible.", he: "שורה 23: השורה print(a.members, b.members) מראה ['Dana'] ו-[], ומוכיחה שהרשימות עצמאיות. שורת הפלט היחידה הזו היא כל שיעור ה-default_factory שנעשה נראה." },
      { en: "Trace construction and mutation: line 17 stores x=3, y=4 inside p; trying p.x = 9 afterwards would raise FrozenInstanceError because of frozen=True. Line 21 calls list() twice, once per team, producing two empty lists. Line 22 appends Dana to the first list only. Line 23 therefore prints ['Dana'] [] and not ['Dana'] ['Dana'], which is exactly the bug a shared = [] default would have caused.", he: "מעקב אחרי בנייה ושינוי: שורה 17 שומרת x=3, y=4 בתוך p; ניסיון p.x = 9 אחר כך היה זורק FrozenInstanceError בגלל frozen=True. שורה 21 קוראת ל-list() פעמיים, פעם לכל קבוצה, ומייצרת שתי רשימות ריקות. שורה 22 מוסיפה את Dana לרשימה הראשונה בלבד. שורה 23 לכן מדפיסה ['Dana'] [] ולא ['Dana'] ['Dana'], שהוא בדיוק הבאג שברירת מחדל משותפת = [] הייתה גורמת." },
    ],
    exercise: {
      en: "Model a Book dataclass (title, author, pages, tags) with a frozen option, and sort a list of books by pages using the order=True option or a key function. Notice: frozen plus a list field is allowed, but is the result truly immutable?",
      he: "מדלו dataclass של ספר (כותרת, מחבר, עמודים, תגיות) עם אפשרות frozen, ומיינו רשימת ספרים לפי עמודים בעזרת order=True או פונקציית key. שימו לב: frozen ועוד שדה רשימה מותר, אבל האם התוצאה באמת בלתי משתנה?"
    }
  },
  {
    id: "py-typing",
    title: { en: "Type hints and static checking", he: "רמזי טיפוס ובדיקה סטטית" },
    level: "advanced",
    description: {
      en: "Python does not check types when your code runs: passing a string where a number was expected fails only later, wherever the wrong value is finally used, often far from the mistake. Type hints, also called annotations, are notes you attach to variables, parameters and returns, such as age: int or def first(...) -> T | None, stating what types are intended. By themselves they change nothing at runtime. Their power comes from a static checker, a separate program such as mypy or pyright that reads your code without running it, static means before execution, and reports every place where the stated types disagree, in your editor and in CI, the automated checks that run on each commit. Three tools are shown. TypedDict describes the shape of a dict: which keys exist and what type each value has, so a checker catches a misspelled key or age used as a string, even though at runtime the value is an ordinary dict. Protocol describes required behavior instead of inheritance: a class matches if it has the listed methods with matching signatures, signature meaning parameter and return types; this is structural typing, matching by shape, as opposed to nominal typing, matching by declared family name. TypeVar creates a generic: generic means the function works for many types while remembering the relationship between them, so first(list of int) returns int and first(list of str) returns str, instead of the useless answer object. The union notation T | None means T or None, honestly admitting the empty case, which forces callers to handle None before using the value. The three dots ... as a method body mean no implementation here, this is only a declaration. Use hints on function boundaries, public APIs and data shapes, where they prevent whole classes of bugs and document intent. Do not expect hints to validate user input at runtime, they do not; that needs real checks in code. And avoid Any, the annotation meaning anything goes, except at genuine boundaries, because Any silently switches the checker off wherever it spreads.",
      he: "Python לא בודק טיפוסים כשהקוד שלכם רץ: העברת מחרוזת איפה שצפו למספר נכשלת רק אחר כך, איפה שהערך הלא נכון סוף סוף בשימוש, לרוב רחוק מהטעות. רמזי טיפוס, שנקראים גם הערות, הם פתקים שמצמידים למשתנים, פרמטרים והחזרות, כמו age: int או def first(...) -> T | None, שמצהירים אילו טיפוסים מיועדים. בעצמם הם לא משנים כלום בזמן ריצה. הכוח שלהם בא מבודק סטטי, תוכנית נפרדת כמו mypy או pyright שקוראת את הקוד שלכם בלי להריץ אותו, סטטי פירושו לפני ביצוע, ומדווחת כל מקום שבו הטיפוסים המוצהרים לא מסכימים, בעורך שלכם וב-CI, הבדיקות האוטומטיות שרצות בכל commit. שלושה כלים מוצגים. TypedDict מתאר את צורת מילון: אילו מפתחות קיימים ואיזה טיפוס יש לכל ערך, כך שבודק תופס מפתח מאוית לא נכון או age בשימוש כמחרוזת, למרות שבזמן ריצה הערך הוא מילון רגיל. Protocol מתאר התנהגות נדרשת במקום ירושה: מחלקה מתאימה אם יש לה את המתודות הרשומות עם חתימות תואמות, חתימה פירושה טיפוסי פרמטרים והחזרה; זה טיפוס מבני, התאמה לפי צורה, בניגוד לטיפוס שמי, התאמה לפי שם משפחה מוצהר. TypeVar יוצר גנריק: גנריק פירושו שהפונקציה עובדת להרבה טיפוסים תוך זכירת הקשר ביניהם, כך ש-first של רשימת int מחזיר int ו-first של רשימת str מחזיר str, במקום התשובה חסרת התועלת object. סימון האיחוד T | None אומר T או None, מודה בכנות במקרה הריק, מה שמכריח קוראים לטפל ב-None לפני השימוש בערך. שלוש הנקודות ... כגוף מתודה אומרות אין מימוש כאן, זו רק הצהרה. השתמשו ברמזים על גבולות פונקציות, API ציבוריים וצורות נתונים, איפה שהם מונעים מחלקות שלמות של באגים ומתעדים כוונה. אל תצפו שרמזים יאמתו קלט משתמש בזמן ריצה, הם לא; זה צריך בדיקות אמיתיות בקוד. והימנעו מ-Any, ההערה שאומרת הכול הולך, חוץ מבגבולות אמיתיים, כי Any מכבה בשקט את הבודק איפה שהוא מתפשט."
    },
    code: `from typing import Protocol, TypedDict, TypeVar

class User(TypedDict):
    name: str
    age: int

class Drawable(Protocol):
    def draw(self) -> str: ...

T = TypeVar("T")

def first(items: list[T]) -> T | None:  # generic: return type follows input
    return items[0] if items else None

def render(shape: Drawable) -> str:
    return shape.draw()

class Circle:
    def draw(self) -> str:
        return "drawing a circle"

user: User = {"name": "Dana", "age": 28}
print(user["name"], first([10, 20]), first([]))
print(render(Circle()))  # no inheritance needed, Protocol matches shape`,
    output: `Dana 10 None
drawing a circle`,
    steps: [
      { en: "Line 1: from typing import Protocol, TypedDict, TypeVar imports the three declaration tools. typing is standard library; importing it changes no behavior, it only provides names for annotations.", he: "שורה 1: השורה from typing import Protocol, TypedDict, TypeVar מייבאת את שלושת כלי ההצהרה. המודול typing הוא ספרייה סטנדרטית; ייבואו לא משנה התנהגות, הוא רק מספק שמות להערות." },
      { en: "Line 3: class User(TypedDict): declares a dict shape named User. It looks like a class but creates no new runtime type; values remain plain dicts.", he: "שורה 3: השורה class User(TypedDict): מצהירה צורת מילון בשם User. היא נראית כמו מחלקה אבל לא יוצרת טיפוס זמן ריצה חדש; ערכים נשארים מילונים רגילים." },
      { en: "Line 4: name: str states that the key \"name\" must exist and hold a string. A checker flags a User dict missing it or holding a number there.", he: "שורה 4: השורה name: str מצהירה שהמפתח \"name\" חייב להתקיים ולהחזיק מחרוזת. בודק מסמן מילון User שחסר אותו או מחזיק שם מספר." },
      { en: "Line 5: age: int states the key \"age\" holds an integer, so user[\"age\"] + 1 type checks while user[\"age\"] + \"x\" is reported before the code ever runs.", he: "שורה 5: השורה age: int מצהירה שהמפתח \"age\" מחזיק שלם, כך ש-user[\"age\"] + 1 עובר בדיקת טיפוסים בעוד user[\"age\"] + \"x\" מדווח לפני שהקוד בכלל רץ." },
      { en: "Line 7: class Drawable(Protocol): declares required behavior named Drawable. Anything with a matching draw method qualifies, with no inheritance declaration anywhere.", he: "שורה 7: השורה class Drawable(Protocol): מצהירה התנהגות נדרשת בשם Drawable. כל דבר עם מתודת draw תואמת מתאים, בלי שום הצהרת ירושה בשום מקום." },
      { en: "Line 8: def draw(self) -> str: ... is the whole requirement: a draw method taking only self and returning a string. The ... body means declaration only; a Protocol is never instantiated itself.", he: "שורה 8: השורה def draw(self) -> str: ... היא כל הדרישה: מתודת draw שלוקחת רק self ומחזירה מחרוזת. גוף ה-... אומר הצהרה בלבד; Protocol אף פעם לא נוצר בעצמו." },
      { en: "Line 10: T = TypeVar(\"T\") creates the type variable T, a placeholder the checker fills in per call site. It is the link between the input element type and the return type on line 12.", he: "שורה 10: השורה T = TypeVar(\"T\") יוצרת את משתנה הטיפוס T, מקום שמור שהבודק ממלא לכל אתר קריאה. הוא החוליה בין טיפוס אלמנט הקלט לטיפוס ההחזרה בשורה 12." },
      { en: "Line 12: def first(items: list[T]) -> T | None reads: given a list of some type T, return a T or None. The same T in both places is the generic relationship; list[T] and T | None are annotations only.", he: "שורה 12: השורה def first(items: list[T]) -> T | None נקראת: בהינתן רשימה של טיפוס כלשהו T, החזר T או None. אותו T בשני המקומות הוא הקשר הגנרי; list[T] ו-T | None הן הערות בלבד." },
      { en: "Line 13: return items[0] if items else None is a conditional expression: first element when the list is non empty, None when empty. This is the runtime behavior the T | None annotation honestly describes.", he: "שורה 13: השורה return items[0] if items else None היא ביטוי תנאי: אלמנט ראשון כשהרשימה לא ריקה, None כשריקה. זו התנהגות זמן הריצה שהערת T | None מתארת בכנות." },
      { en: "Line 15: def render(shape: Drawable) -> str promises render accepts anything Drawable shaped. The checker, not Python, will verify arguments against line 8.", he: "שורה 15: השורה def render(shape: Drawable) -> str מבטיחה ש-render מקבל כל דבר בצורת Drawable. הבודק, לא Python, יאמת ארגומנטים מול שורה 8." },
      { en: "Line 16: return shape.draw() calls the promised method and returns its string. At runtime Python simply looks up draw on the object; the Protocol played no part in executing this line.", he: "שורה 16: השורה return shape.draw() קוראת למתודה המובטחת ומחזירה את המחרוזת שלה. בזמן ריצה Python פשוט מחפש draw על האובייקט; ה-Protocol לא שיחק שום תפקיד בביצוע השורה הזו." },
      { en: "Line 18: class Circle: defines an ordinary class that inherits from nothing. Its qualification as Drawable comes purely from having the right method shape.", he: "שורה 18: השורה class Circle: מגדירה מחלקה רגילה שלא יורשת מכלום. ההתאמה שלה כ-Drawable באה אך ורק מהיות לה צורת המתודה הנכונה." },
      { en: "Line 19: def draw(self) -> str: matches the Protocol signature from line 8 exactly, same name, same return annotation. Rename it or return an int and the checker would reject Circle at line 24.", he: "שורה 19: השורה def draw(self) -> str: תואמת את חתימת ה-Protocol משורה 8 בדיוק, אותו שם, אותה הערת החזרה. שנו את שמה או החזירו int והבודק היה דוחה את Circle בשורה 24." },
      { en: "Line 20: return \"drawing a circle\" is the real implementation the Protocol deliberately lacked. This string is what the last output line shows.", he: "שורה 20: השורה return \"drawing a circle\" היא המימוש האמיתי של-Protocol בכוונה חסר. המחרוזת הזו היא מה ששורת הפלט האחרונה מראה." },
      { en: "Line 22: user: User = {\"name\": \"Dana\", \"age\": 28} annotates the variable as User and assigns a dict matching lines 4 and 5. A checker verifies the keys and value types here; Python just stores the dict.", he: "שורה 22: השורה user: User = {\"name\": \"Dana\", \"age\": 28} מעירה את המשתנה כ-User ומקצה מילון שתואם שורות 4 ו-5. בודק מאמת את המפתחות וטיפוסי הערכים כאן; Python פשוט שומר את המילון." },
      { en: "Line 23: print(user[\"name\"], first([10, 20]), first([])) prints Dana, 10 and None. The checker infers T as int for the first call and knows the result may be None; the second call demonstrates the empty case returning None instead of raising IndexError.", he: "שורה 23: השורה print(user[\"name\"], first([10, 20]), first([])) מדפיסה Dana, 10 ו-None. הבודק מסיק T כ-int לקריאה הראשונה ויודע שהתוצאה עלולה להיות None; הקריאה השנייה מדגימה את המקרה הריק שמחזיר None במקום לזרוק IndexError." },
      { en: "Line 24: print(render(Circle())) creates a Circle, passes it where Drawable is expected, and prints its draw result. The comment states the lesson: shape matched, no inheritance needed.", he: "שורה 24: השורה print(render(Circle())) יוצרת Circle, מעבירה אותו איפה ש-Drawable צפוי, ומדפיסה את תוצאת ה-draw שלו. ההערה מצהירה את השיעור: הצורה תאמה, לא צריך ירושה." },
      { en: "Trace what the checker sees versus what Python runs: Python executes lines 13, 16, 20 and 22 to 24 and ignores every annotation, printing Dana 10 None and drawing a circle. The checker, reading without running, additionally proves user has both keys with right types, first([10, 20]) returns int or None, and Circle satisfies Drawable. Change line 22 to age as \"28\" and Python would still run happily while mypy would report the error at line 22, which is exactly the early warning hints exist for.", he: "מעקב אחרי מה שהבודק רואה מול מה ש-Python מריץ: Python מבצע שורות 13, 16, 20 ו-22 עד 24 ומתעלם מכל הערה, מדפיס Dana 10 None ו-drawing a circle. הבודק, קורא בלי להריץ, מוכיח בנוסף של-user יש שני המפתחות עם טיפוסים נכונים, first([10, 20]) מחזיר int או None, ו-Circle מספק Drawable. שנו שורה 22 ל-age כ-\"28\" ו-Python עדיין היה רץ בשמחה בעוד mypy היה מדווח את השגיאה בשורה 22, שהיא בדיוק האזהרה המוקדמת שרמזים קיימים בשבילה." },
    ],
    exercise: {
      en: "Add full type hints to a small module of yours and run mypy on it. Fix every error without using Any. Install with pip install mypy if needed.",
      he: "הוסיפו רמזי טיפוס מלאים למודול קטן שלכם והריצו עליו mypy. תקנו כל שגיאה בלי להשתמש ב-Any. התקינו עם pip install mypy אם צריך."
    }
  },
  {
    id: "py-collections",
    title: { en: "collections and data structures", he: "collections ומבני נתונים" },
    level: "intermediate",
    description: {
      en: "A data structure is a way of organizing values so certain operations are fast. Choosing the wrong one is the most common cause of slow Python, because costs multiply: Big O notation describes how cost grows with input size n, so O(1) means constant cost however large n gets, O(n) means cost grows in proportion to n, and O(log n) means cost grows very slowly, doubling n adds one small step. Membership testing shows the gap: x in a list scans element by element, O(n), while x in a set or dict uses hashing, computing a number from the value to jump almost directly to its slot, O(1) on average. This lesson covers four ready made structures from the collections module plus heapq. Counter counts occurrences of each item in one pass and answers most_common(k), the k most frequent. defaultdict is a dict with a factory, a function called automatically to create a missing value, so grouping code needs no check whether the key exists yet. deque, pronounced deck, is a double ended queue: appending and removing at either end is O(1), unlike a list where removing from the front shifts every remaining element, O(n). A heap is a list kept in a special partial order where the smallest element is always at index 0; heapq maintains that order, heappop removes and returns the smallest in O(log n), and that is exactly a priority queue, a queue where the most urgent item leaves first instead of the oldest. Use these when the operation matches: counting, grouping, queueing from both ends, repeatedly taking the smallest. Do not reach for them when a plain list or dict already fits, and remember defaultdict creates keys on mere lookup, which can silently grow a dict during what looked like a read; converting back to a plain dict, as the code does, removes that behavior.",
      he: "מבנה נתונים הוא דרך לארגן ערכים כך שפעולות מסוימות מהירות. בחירת הלא נכון היא הסיבה הנפוצה ביותר ל-Python איטי, כי עלויות מתכפלות: סימון Big O מתאר איך עלות גדלה עם גודל קלט n, אז O(1) אומר עלות קבועה לא משנה כמה n גדל, O(n) אומר עלות גדלה ביחס ל-n, ו-O(log n) אומר עלות גדלה לאט מאוד, הכפלת n מוסיפה צעד קטן אחד. בדיקת חברות מראה את הפער: x ברשימה סורק אלמנט אחר אלמנט, O(n), בעוד x בקבוצה או מילון משתמש בגיבוב, חישוב מספר מהערך כדי לקפוץ כמעט ישירות למשבצת שלו, O(1) בממוצע. השיעור הזה מכסה ארבעה מבנים מוכנים ממודול collections ועוד heapq. המחלקה Counter סופרת מופעים של כל פריט במעבר אחד ועונה most_common(k), k התכופים ביותר. המחלקה defaultdict היא מילון עם מפעל, פונקציה שנקראת אוטומטית ליצירת ערך חסר, כך שקוד קיבוץ לא צריך בדיקה האם המפתח כבר קיים. המחלקה deque, מבוטאת דק, היא תור דו קצווי: הוספה והסרה בכל קצה הן O(1), בניגוד לרשימה שבה הסרה מהחזית מזיזה כל אלמנט נותר, O(n). ערימה היא רשימה שנשמרת בסדר חלקי מיוחד שבו האלמנט הקטן ביותר תמיד באינדקס 0; המודול heapq שומר את הסדר הזה, heappop מסיר ומחזיר את הקטן ביותר ב-O(log n), וזה בדיוק תור עדיפות, תור שבו הפריט הדחוף ביותר יוצא ראשון במקום הישן ביותר. השתמשו באלה כשהפעולה מתאימה: ספירה, קיבוץ, תור משני קצוות, לקיחת הקטן ביותר שוב ושוב. אל תושיטו יד אליהם כש-רשימה או מילון רגילים כבר מתאימים, וזכרו ש-defaultdict יוצר מפתחות בחיפוש בלבד, מה שיכול לגדל מילון בשקט במהלך מה שנראה כמו קריאה; המרה חזרה למילון רגיל, כפי שהקוד עושה, מסירה את ההתנהגות הזו."
    },
    code: `from collections import Counter, defaultdict, deque
import heapq

words = "the quick brown fox jumps over the lazy dog the".split()
print(Counter(words).most_common(2))  # two most frequent words

groups = defaultdict(list)  # missing key auto-creates an empty list
for w in words:
    groups[len(w)].append(w)
print(dict(groups))

queue = deque(["a", "b"])
queue.appendleft("start")
queue.append("end")
print(queue.popleft(), list(queue))

heap = [5, 1, 8, 3]
heapq.heapify(heap)
print([heapq.heappop(heap) for _ in range(len(heap))])`,
    output: `[('the', 3), ('quick', 1)]
{3: ['the', 'fox', 'the', 'dog', 'the'], 5: ['quick', 'brown', 'jumps'], 4: ['over', 'lazy']}
start ['a', 'b', 'end']
[1, 3, 5, 8]`,
    steps: [
      { en: "Line 1: from collections import Counter, defaultdict, deque imports three of the four structures. collections is the standard library module of specialized containers.", he: "שורה 1: השורה from collections import Counter, defaultdict, deque מייבאת שלושה מארבעת המבנים. המודול collections הוא מודול הספרייה הסטנדרטית של מיכלים מיוחדים." },
      { en: "Line 2: import heapq imports the heap module as a whole, so its functions are called as heapq.heapify and heapq.heappop, making their origin obvious at each call.", he: "שורה 2: השורה import heapq מייבאת את מודול הערימה בשלמותו, כך שהפונקציות שלו נקראות כ-heapq.heapify ו-heapq.heappop, מה שהופך את מקורן לברור בכל קריאה." },
      { en: "Line 4: words = \"...\".split() splits the sentence on whitespace into a list of 10 words, with the appearing three times. This one list feeds both the Counter and the grouping below.", he: "שורה 4: השורה words = \"...\".split() מפצלת את המשפט על רווחים לרשימה של 10 מילים, כש-the מופיע שלוש פעמים. הרשימה האחת הזו מזינה גם את ה-Counter וגם את הקיבוץ מתחת." },
      { en: "Line 5: print(Counter(words).most_common(2)) counts all words in one pass, then takes the two most frequent as (word, count) tuples. the leads with 3; every other word has count 1, and ties keep first seen order, so quick, the first of the count 1 words, takes second place.", he: "שורה 5: השורה print(Counter(words).most_common(2)) סופרת את כל המילים במעבר אחד, ואז לוקחת את שתיים התכופות ביותר כטאפלי (מילה, ספירה). המילה the מובילה עם 3; לכל מילה אחרת ספירה 1, ושוויונות שומרים סדר הופעה ראשונה, אז quick, הראשונה ממילות ספירה 1, לוקחת מקום שני." },
      { en: "Line 7: groups = defaultdict(list) creates the grouping dict whose factory is list itself. Note list without parentheses: the function is stored, not called yet; it will be called once per new key.", he: "שורה 7: השורה groups = defaultdict(list) יוצרת את מילון הקיבוץ שהמפעל שלו הוא list עצמו. שימו לב ל-list בלי סוגריים: הפונקציה נשמרת, לא נקראת עדיין; היא תיקרא פעם אחת לכל מפתח חדש." },
      { en: "Line 8: for w in words: walks the 10 words in order, binding each to w for line 9.", he: "שורה 8: השורה for w in words: עוברת על 10 המילים בסדר, קושרת כל אחת ל-w עבור שורה 9." },
      { en: "Line 9: groups[len(w)].append(w) is the payoff line: len(w) is the key, word length; if that key is missing, defaultdict calls list() to create an empty list, stores it, and append then adds w. No if key not in groups check anywhere.", he: "שורה 9: השורה groups[len(w)].append(w) היא שורת התמורה: len(w) הוא המפתח, אורך מילה; אם המפתח הזה חסר, defaultdict קורא ל-list() ליצירת רשימה ריקה, שומר אותה, ו-append אז מוסיף את w. אין שום בדיקת if key not in groups בשום מקום." },
      { en: "Line 10: print(dict(groups)) converts to a plain dict for display and, in real code, for handing onward, so later lookups of missing keys raise KeyError instead of silently creating entries. Keys appear in first created order: 3, then 5, then 4.", he: "שורה 10: השורה print(dict(groups)) ממירה למילון רגיל לתצוגה ובקוד אמיתי למסירה הלאה, כך שחיפושים מאוחרים של מפתחות חסרים זורקים KeyError במקום ליצור רשומות בשקט. מפתחות מופיעים בסדר יצירה ראשונה: 3, ואז 5, ואז 4." },
      { en: "Line 12: queue = deque([\"a\", \"b\"]) builds a deque holding a then b. From here both ends are cheap to touch.", he: "שורה 12: השורה queue = deque([\"a\", \"b\"]) בונה deque שמחזיק a ואז b. מכאן שני הקצוות זולים לגעת בהם." },
      { en: "Line 13: queue.appendleft(\"start\") adds at the front in O(1), giving start, a, b. The list equivalent, insert(0, ...), would shift a and b and cost O(n).", he: "שורה 13: השורה queue.appendleft(\"start\") מוסיפה בחזית ב-O(1), ונותנת start, a, b. המקבילה ברשימה, insert(0, ...), הייתה מזיזה את a ו-b ועולה O(n)." },
      { en: "Line 14: queue.append(\"end\") adds at the back, also O(1), giving start, a, b, end. Ordinary append is cheap on lists too; the deque advantage is the front operations.", he: "שורה 14: השורה queue.append(\"end\") מוסיפה מאחור, גם O(1), ונותנת start, a, b, end. הוספה רגילה זולה גם ברשימות; יתרון ה-deque הוא פעולות החזית." },
      { en: "Line 15: print(queue.popleft(), list(queue)) removes and returns the front item start, then converts what remains to a list for printing: a, b, end. popleft is the queue operation a list does badly with pop(0).", he: "שורה 15: השורה print(queue.popleft(), list(queue)) מסירה ומחזירה את פריט החזית start, ואז ממירה את מה שנשאר לרשימה להדפסה: a, b, end. הפעולה popleft היא פעולת התור שרשימה עושה רע עם pop(0)." },
      { en: "Line 17: heap = [5, 1, 8, 3] is just an ordinary unsorted list at this point. A heap is not a separate type; it is a discipline imposed on a list.", he: "שורה 17: השורה heap = [5, 1, 8, 3] היא רק רשימה רגילה לא ממוינת בנקודה זו. ערימה אינה טיפוס נפרד; היא משמעת שמוטלת על רשימה." },
      { en: "Line 18: heapq.heapify(heap) rearranges the list in place so the smallest element, 1, sits at index 0 and every parent is no larger than its children. The list is still not fully sorted, and does not need to be.", he: "שורה 18: השורה heapq.heapify(heap) מסדרת מחדש את הרשימה במקום כך שהאלמנט הקטן ביותר, 1, יושב באינדקס 0 וכל הורה לא גדול מילדיו. הרשימה עדיין לא ממוינת לגמרי, ולא צריכה להיות." },
      { en: "Line 19: The comprehension calls heapq.heappop(heap) once per element, each time removing the current smallest and restoring heap order in O(log n), collecting 1, 3, 5, 8. The underscore variable means the loop value itself is unused; only the count of repetitions matters, and len(heap) is read once before popping starts.", he: "שורה 19: ה-comprehension קורא ל-heapq.heappop(heap) פעם אחת לכל אלמנט, בכל פעם מסיר את הקטן ביותר הנוכחי ומשחזר סדר ערימה ב-O(log n), ואוסף 1, 3, 5, 8. משתנה הקו התחתון אומר שערך הלולאה עצמו לא בשימוש; רק מספר החזרות חשוב, ו-len(heap) נקרא פעם אחת לפני שההוצאה מתחילה." },
      { en: "Trace the grouping loop concretely: w=the has length 3, key 3 is missing so the factory creates [], append gives 3: [the]. w=quick has length 5, creates 5: [quick]. brown and jumps join key 5, fox joins key 3, over creates key 4, lazy joins it, dog and the final the join key 3. The result matches output line 2 exactly, and the loop never wrote an existence check.", he: "מעקב אחרי לולאת הקיבוץ קונקרטית: w=the באורך 3, מפתח 3 חסר אז המפעל יוצר [], append נותן 3: [the]. המילה w=quick באורך 5, יוצרת 5: [quick]. המילים brown ו-jumps מצטרפות למפתח 5, fox מצטרפת למפתח 3, over יוצרת מפתח 4, lazy מצטרפת אליו, dog ו-the האחרון מצטרפים למפתח 3. התוצאה תואמת שורת פלט 2 בדיוק, והלולאה אף פעם לא כתבה בדיקת קיום." },
    ],
    exercise: {
      en: "Given a list of (student, subject) pairs, group subjects by student with defaultdict, then find the student with the most subjects. Which structure from this lesson finds that maximum cleanly?",
      he: "בהינתן רשימת זוגות (תלמיד, מקצוע), קבצו מקצועות לפי תלמיד עם defaultdict, ומצאו את התלמיד עם הכי הרבה מקצועות. איזה מבנה מהשיעור הזה מוצא את המקסימום הזה בצורה נקייה?"
    }
  },
  {
    id: "py-itertools-functools",
    title: { en: "itertools: lazy iteration tools", he: "itertools: כלי איטרציה עצלים" },
    level: "advanced",
    description: {
      en: "Recall from the generators lesson that an iterator hands out values one at a time, only when asked; that laziness means a pipeline can process huge or even endless input in constant memory, because values are never all stored at once. itertools is the standard library module of ready made lazy building blocks for such pipelines, each one an iterator you feed into the next stage or finally collect with list. Writing these by hand means nested loops and index bookkeeping that are easy to get wrong; the library versions are tested and state their intent in their names. Three tools are shown. accumulate yields running totals: each output is the sum of all inputs so far, and with a different combining function it can do running maximums or products. combinations(iterable, r) yields every unordered selection of r items exactly once, unordered meaning AB and BA are the same selection, so only one appears; its sibling permutations treats order as significant and yields both. groupby(iterable, key) groups consecutive items whose key values are equal, yielding pairs of key and a group iterator; consecutive is the crucial word, because groupby does not sort for you, so equal keys separated by other values form separate groups, which is why input is normally sorted by the same key first. The key argument is a function extracting the grouping value from each item, here a lambda, a small anonymous function defined inline. One more rule: each group iterator must be consumed before moving to the next group, because all groups share the one underlying iterator; storing groups for later finds them empty. Use itertools when a loop is really a standard pattern, running totals, combinations, grouping, chaining, taking from endless streams. Do not use it when you need random access by index or repeated passes over the data; materialize a list first in that case, and prefer a plain loop when it reads clearer than a clever chain.",
      he: "היזכרו משיעור הגנרטורים שאיטרטור מוסר ערכים אחד בכל פעם, רק כשמבקשים; העצלות הזו אומרת שצינור יכול לעבד קלט ענק או אפילו אינסופי בזיכרון קבוע, כי ערכים אף פעם לא נשמרים כולם בבת אחת. המודול itertools הוא מודול הספרייה הסטנדרטית של אבני בניין עצלות מוכנות לצינורות כאלה, כל אחת איטרטור שמזינים לשלב הבא או אוספים בסוף עם list. כתיבת אלה ביד אומרת לולאות מקוננות וניהול אינדקסים שקל לטעות בהם; גרסאות הספרייה בדוקות ומצהירות את כוונתן בשמן. שלושה כלים מוצגים. הפונקציה accumulate מניבה סכומים רצים: כל פלט הוא סכום כל הקלטים עד כה, ועם פונקציית שילוב אחרת היא יכולה לעשות מקסימומים או מכפלות רצים. הפונקציה combinations(iterable, r) מניבה כל בחירה לא מסודרת של r פריטים בדיוק פעם אחת, לא מסודרת אומר AB ו-BA הן אותה בחירה, אז רק אחת מופיעה; האחות שלה permutations מתייחסת לסדר כמשמעותי ומניבה את שתיהן. הפונקציה groupby(iterable, key) מקבצת פריטים רצופים שערכי המפתח שלהם שווים, ומניבה זוגות של מפתח ואיטרטור קבוצה; רצופים היא המילה הקריטית, כי groupby לא ממיין בשבילכם, אז מפתחות שווים המופרדים בערכים אחרים יוצרים קבוצות נפרדות, ולכן קלט ממוין בדרך כלל לפי אותו מפתח קודם. הארגומנט key הוא פונקציה שמחלצת את ערך הקיבוץ מכל פריט, כאן lambda, פונקציה אנונימית קטנה שמוגדרת בתוך השורה. כלל נוסף: כל איטרטור קבוצה חייב להיצרך לפני מעבר לקבוצה הבאה, כי כל הקבוצות חולקות את האיטרטור האחד שמתחת; שמירת קבוצות לאחר כך מוצאת אותן ריקות. השתמשו ב-itertools כשלולאה היא באמת תבנית סטנדרטית, סכומים רצים, צירופים, קיבוץ, שרשור, לקיחה מזרמים אינסופיים. אל תשתמשו בו כשצריכים גישה אקראית לפי אינדקס או מעברים חוזרים על הנתונים; ממשו רשימה קודם במקרה הזה, והעדיפו לולאה רגילה כשהיא נקראת ברור יותר משרשרת חכמה."
    },
    code: `from itertools import accumulate, combinations, groupby

print(list(accumulate([1, 2, 3, 4])))  # running totals
print(list(combinations("ABC", 2)))

data = [("fruit", "apple"), ("fruit", "mango"), ("veg", "carrot")]
for key, group in groupby(data, key=lambda pair: pair[0]):
    print(key, [name for _, name in group])`,
    output: `[1, 3, 6, 10]
[('A', 'B'), ('A', 'C'), ('B', 'C')]
fruit ['apple', 'mango']
veg ['carrot']`,
    steps: [
      { en: "Line 1: from itertools import accumulate, combinations, groupby imports exactly the three tools used, so each later call reads as a plain name.", he: "שורה 1: השורה from itertools import accumulate, combinations, groupby מייבאת בדיוק את שלושת הכלים בשימוש, כך שכל קריאה מאוחרת נקראת כשם רגיל." },
      { en: "Line 3: print(list(accumulate([1, 2, 3, 4]))) builds the lazy accumulate iterator and immediately collects it with list, because printing an iterator directly would show an object address, not values. The outputs are 1, 1+2=3, 1+2+3=6, 1+2+3+4=10.", he: "שורה 3: השורה print(list(accumulate([1, 2, 3, 4]))) בונה את איטרטור ה-accumulate העצל ואוספת אותו מיד עם list, כי הדפסת איטרטור ישירות הייתה מראה כתובת אובייקט, לא ערכים. הפלטים הם 1, 1+2=3, 1+2+3=6, 1+2+3+4=10." },
      { en: "Line 4: print(list(combinations(\"ABC\", 2))) treats the string as an iterable of characters and yields each unordered pair once: AB, AC, BC. BA never appears because it is the same selection as AB; permutations would include it.", he: "שורה 4: השורה print(list(combinations(\"ABC\", 2))) מתייחסת למחרוזת כ-iterable של תווים ומניבה כל זוג לא מסודר פעם אחת: AB, AC, BC. הצירוף BA אף פעם לא מופיע כי הוא אותה בחירה כמו AB; permutations היה כולל אותו." },
      { en: "Line 6: data = [...] is a list of (category, name) tuples, already arranged so equal categories are consecutive: both fruit entries together, then veg. That arrangement is the precondition groupby needs on line 7.", he: "שורה 6: השורה data = [...] היא רשימת טאפלי (קטגוריה, שם), כבר מסודרת כך שקטגוריות שוות רצופות: שני רשומות fruit יחד, ואז veg. הסידור הזה הוא התנאי המוקדם ש-groupby צריך בשורה 7." },
      { en: "Line 7: for key, group in groupby(data, key=lambda pair: pair[0]): runs the grouping. The lambda extracts element 0, the category, from each tuple; groupby compares consecutive extracted keys and yields (key, group) pairs, fruit first, then veg.", he: "שורה 7: השורה for key, group in groupby(data, key=lambda pair: pair[0]): מריצה את הקיבוץ. ה-lambda מחלצת אלמנט 0, הקטגוריה, מכל טאפל; groupby משווה מפתחות מחולצים רצופים ומניב זוגות (key, group), fruit קודם, ואז veg." },
      { en: "Line 8: print(key, [name for _, name in group]) consumes the current group immediately, inside the loop, as the rules require. The comprehension unpacks each tuple, discarding the category into underscore and keeping name, producing ['apple', 'mango'] for fruit and ['carrot'] for veg.", he: "שורה 8: השורה print(key, [name for _, name in group]) צורכת את הקבוצה הנוכחית מיד, בתוך הלולאה, כפי שהכללים דורשים. ה-comprehension מפרק כל טאפל, זורק את הקטגוריה לקו תחתון ושומר name, ומייצר ['apple', 'mango'] עבור fruit ו-['carrot'] עבור veg." },
      { en: "Trace groupby on this data: it pulls (fruit, apple), key fruit, starts a group; pulls (fruit, mango), same key, same group; pulls (veg, carrot), key changes, so the fruit group is closed and yielded, and a veg group starts; input ends, veg group is yielded. Now imagine data ordered fruit, veg, fruit: groupby would yield fruit, veg, fruit as three groups, silently splitting fruit in two. Sorting by the key first is what prevents that classic bug.", he: "מעקב אחרי groupby על הנתונים האלה: הוא מושך (fruit, apple), מפתח fruit, מתחיל קבוצה; מושך (fruit, mango), אותו מפתח, אותה קבוצה; מושך (veg, carrot), המפתח משתנה, אז קבוצת fruit נסגרת ונמסרת, וקבוצת veg מתחילה; הקלט מסתיים, קבוצת veg נמסרת. עכשיו דמיינו נתונים בסדר fruit, veg, fruit: הפונקציה groupby הייתה מניבה fruit, veg, fruit כשלוש קבוצות, מפצלת בשקט את fruit לשניים. מיון לפי המפתח קודם הוא מה שמונע את הבאג הקלאסי הזה." },
    ],
    exercise: {
      en: "Use itertools.product to generate all 3-letter codes from 'AB' (product means every combination with repetition, order matters), and groupby to group a sorted list of names by first letter.",
      he: "השתמשו ב-itertools.product כדי לייצר את כל הקודים בני 3 האותיות מ-'AB' (product אומר כל צירוף עם חזרות, הסדר חשוב), וב-groupby כדי לקבץ רשימת שמות ממוינת לפי אות ראשונה."
    }
  },
  {
    id: "py-functools",
    title: { en: "functools: cache and partial", he: "functools: מטמון ו-partial" },
    level: "advanced",
    description: {
      en: "functools is the standard library module for tools that transform functions into other functions; you already met its wraps in the decorators lesson. This lesson covers its two most useful transformers. First, memoization: storing the result of a function call so that a later call with the same arguments returns the stored value instead of recomputing. It matters most for recursion, a function calling itself on smaller inputs, when the same subproblem is solved again and again: naive fib(50) would make over a hundred billion calls, because fib(48) is computed inside both fib(49) and fib(50), and so on down. The @lru_cache decorator adds memoization automatically, keyed by the arguments, which must therefore be hashable, usable as dict keys; LRU means least recently used, the eviction policy when the cache reaches maxsize and must drop the entry unused for longest, and maxsize=None means never evict, keep everything. Cached functions must be pure, same arguments always same result and no side effects that callers depend on, otherwise the cache returns stale answers or skips effects. Second, partial: partial(func, fixed_args) returns a new function with some arguments already filled in, so the new function needs only the remaining ones. It exists for APIs that expect a callback, a function passed in to be called later, with a specific signature: instead of writing a small wrapper def, you adapt an existing function by fixing arguments. Use lru_cache when the same inputs repeat and computing is expensive; do not use it when inputs are almost always new, when results change over time, or when memory for stored results is a problem. Use partial when it makes a call site clearer; prefer a named def or a lambda when the adapted logic is more than fixing arguments, because a named function is easier to debug.",
      he: "המודול functools הוא מודול הספרייה הסטנדרטית לכלים שממירים פונקציות לפונקציות אחרות; כבר פגשתם את wraps שלו בשיעור הדקורטורים. השיעור הזה מכסה את שני הממירים השימושיים ביותר שלו. ראשון, מזכור: שמירת תוצאת קריאת פונקציה כך שקריאה מאוחרת עם אותם ארגומנטים מחזירה את הערך השמור במקום לחשב מחדש. זה חשוב ביותר לרקורסיה, פונקציה שקוראת לעצמה על קלטים קטנים יותר, כשאותה תת בעיה נפתרת שוב ושוב: fib(50) נאיבי היה עושה מעל מאה מיליארד קריאות, כי fib(48) מחושב בתוך גם fib(49) וגם fib(50), וכן הלאה למטה. הדקורטור @lru_cache מוסיף מזכור אוטומטית, מפתח לפי הארגומנטים, שחייבים לכן להיות ניתנים לגיבוב, שמישים כמפתחות מילון; LRU אומר הכי פחות בשימוש לאחרונה, מדיניות הפינוי כשהמטמון מגיע ל-maxsize וחייב להפיל את הרשומה שלא הייתה בשימוש הכי הרבה זמן, ו-maxsize=None אומר לעולם לא לפנות, לשמור הכול. פונקציות במטמון חייבות להיות טהורות, אותם ארגומנטים תמיד אותה תוצאה ובלי תופעות לוואי שקוראים תלויים בהן, אחרת המטמון מחזיר תשובות ישנות או מדלג על אפקטים. שני, partial: הביטוי partial(func, fixed_args) מחזיר פונקציה חדשה עם חלק מהארגומנטים כבר ממולאים, כך שהפונקציה החדשה צריכה רק את הנותרים. הוא קיים ל-API שמצפים ל-callback, פונקציה שמועברת פנימה כדי להיקרא אחר כך, עם חתימה מסוימת: במקום לכתוב def עוטף קטן, מתאימים פונקציה קיימת בקיבוע ארגומנטים. השתמשו ב-lru_cache כשאותם קלטים חוזרים וחישוב יקר; אל תשתמשו בו כשקלטים כמעט תמיד חדשים, כשמתוצאות משתנות עם הזמן, או כשזיכרון לתוצאות שמורות הוא בעיה. השתמשו ב-partial כשהוא הופך אתר קריאה לברור יותר; העדיפו def עם שם או lambda כשהלוגיקה המותאמת היא יותר מקיבוע ארגומנטים, כי פונקציה עם שם קלה יותר לדיבוג."
    },
    code: `from functools import lru_cache, partial

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
print(fib.cache_info())

power_of_two = partial(pow, 2)
print(power_of_two(10))  # pow(2, 10)`,
    output: `12586269025
CacheInfo(hits=48, misses=51, maxsize=None, currsize=51)
1024`,
    steps: [
      { en: "Line 1: from functools import lru_cache, partial imports the two transformers. Both return functions; neither runs your code at import time.", he: "שורה 1: השורה from functools import lru_cache, partial מייבאת את שני הממירים. שניהם מחזירים פונקציות; אף אחד לא מריץ את הקוד שלכם בזמן ייבוא." },
      { en: "Line 3: @lru_cache(maxsize=None) decorates fib with an unbounded cache. The parentheses are needed because lru_cache is a decorator factory, like retry in the decorators lesson: the call returns the decorator that then wraps fib.", he: "שורה 3: השורה @lru_cache(maxsize=None) מעטרת את fib במטמון לא מוגבל. הסוגריים נחוצים כי lru_cache הוא מפעל דקורטורים, כמו retry בשיעור הדקורטורים: הקריאה מחזירה את הדקורטור שאז עוטף את fib." },
      { en: "Line 4: def fib(n: int) -> int defines the recursive function with type annotations: integer in, integer out. Inside the body, the name fib refers to the cached wrapper, which is why recursive calls also hit the cache.", he: "שורה 4: השורה def fib(n: int) -> int מגדירה את הפונקציה הרקורסיבית עם הערות טיפוס: שלם פנימה, שלם החוצה. בתוך הגוף, השם fib מתייחס ל-wrapper עם המטמון, ולכן קריאות רקורסיביות גם פוגעות במטמון." },
      { en: "Line 5: return n if n < 2 else fib(n - 1) + fib(n - 2) is the definition: base cases fib(0)=0 and fib(1)=1 return n directly, stopping the recursion; every other n adds the two previous values, requesting them through the cache.", he: "שורה 5: השורה return n if n < 2 else fib(n - 1) + fib(n - 2) היא ההגדרה: מקרי בסיס fib(0)=0 ו-fib(1)=1 מחזירים n ישירות, עוצרים את הרקורסיה; כל n אחר מחבר את שני הערכים הקודמים, מבקש אותם דרך המטמון." },
      { en: "Line 7: print(fib(50)) computes and prints 12586269025 almost instantly. Without line 3 this same call would effectively never finish; with it, each value from 0 to 50 is computed once.", he: "שורה 7: השורה print(fib(50)) מחשבת ומדפיסה 12586269025 כמעט מיד. בלי שורה 3 אותה קריאה בעצם אף פעם לא הייתה מסתיימת; איתה, כל ערך מ-0 עד 50 מחושב פעם אחת." },
      { en: "Line 8: print(fib.cache_info()) asks the wrapper for its statistics. misses=51 means 51 real computations, one per n from 0 to 50; hits=48 means 48 calls were answered from storage; currsize=51 is the number of stored entries. This line proves the cache did the work.", he: "שורה 8: השורה print(fib.cache_info()) שואלת את ה-wrapper על הסטטיסטיקה שלו. misses=51 אומר 51 חישובים אמיתיים, אחד לכל n מ-0 עד 50; hits=48 אומר 48 קריאות נענו מהאחסון; currsize=51 הוא מספר הרשומות השמורות. השורה הזו מוכיחה שהמטמון עשה את העבודה." },
      { en: "Line 10: power_of_two = partial(pow, 2) fixes pow's first argument, the base, to 2. pow(base, exponent) becomes a new one argument function waiting for the exponent; nothing is computed yet.", he: "שורה 10: השורה power_of_two = partial(pow, 2) מקבעת את הארגומנט הראשון של pow, הבסיס, ל-2. הביטוי pow(base, exponent) הופך לפונקציה חדשה עם ארגומנט אחד שמחכה למעריך; שום דבר עדיין לא מחושב." },
      { en: "Line 11: print(power_of_two(10)) supplies the remaining argument, so Python effectively calls pow(2, 10) and prints 1024. The comment states that equivalence explicitly.", he: "שורה 11: השורה print(power_of_two(10)) מספקת את הארגומנט הנותר, אז Python בעצם קורא ל-pow(2, 10) ומדפיס 1024. ההערה מצהירה את השקילות הזו במפורש." },
      { en: "Trace fib(5) with the cache to see hits happen: fib(5) needs fib(4) and fib(3). fib(4) needs fib(3) and fib(2); fib(3) needs fib(2) and fib(1); fib(2) needs fib(1)=1 and fib(0)=0, so fib(2)=1 is stored. Back up: fib(3)=1+1=2 stored, then fib(4)'s second request fib(2) is a hit, answered from storage, fib(4)=2+1=3 stored; fib(5)'s second request fib(3) is another hit, fib(5)=3+2=5. Every repeated subproblem after the first is a lookup, which is why fib(50) needs only 51 computations.", he: "מעקב אחרי fib(5) עם המטמון כדי לראות פגיעות קורות: fib(5) צריך fib(4) ו-fib(3). הביטוי fib(4) צריך fib(3) ו-fib(2); fib(3) צריך fib(2) ו-fib(1); fib(2) צריך fib(1)=1 ו-fib(0)=0, אז fib(2)=1 נשמר. חזרה למעלה: fib(3)=1+1=2 נשמר, ואז הבקשה השנייה של fib(4) ל-fib(2) היא פגיעה, נענתה מהאחסון, fib(4)=2+1=3 נשמר; הבקשה השנייה של fib(5) ל-fib(3) היא פגיעה נוספת, fib(5)=3+2=5. כל תת בעיה חוזרת אחרי הראשונה היא חיפוש, ולכן fib(50) צריך רק 51 חישובים." },
    ],
    exercise: {
      en: "Use partial to build a greet function from a general format_message(template, name) and map it over a list of names. Then add @lru_cache to a function of yours and print cache_info before and after repeated calls.",
      he: "השתמשו ב-partial כדי לבנות פונקציית greet מ-format_message(template, name) כללי ולהפעיל אותה על רשימת שמות. ואז הוסיפו @lru_cache לפונקציה שלכם והדפיסו cache_info לפני ואחרי קריאות חוזרות."
    }
  },
  {
    id: "py-asyncio",
    title: { en: "async/await with asyncio", he: "async/await עם asyncio" },
    level: "advanced",
    description: {
      en: "Some programs spend most of their time waiting: for a server to answer, a file to load, a database to reply. Waiting work is called I/O bound, I/O meaning input and output, as opposed to CPU bound work that is busy computing. Running I/O bound tasks one after another wastes all that waiting: three requests taking 0.3, 0.2 and 0.1 seconds cost 0.6 seconds in sequence, although the computer did almost nothing during them. asyncio solves this on a single thread, one sequence of execution, by switching between tasks whenever one starts waiting. The vocabulary: async def defines a coroutine function; calling it creates a coroutine object but runs nothing yet, like calling a generator function. Inside, await marks a waiting point: await something suspends this coroutine, hands control back to the event loop, the scheduler that tracks which tasks are waiting and which are ready, and resumes here later when the awaited thing completes. asyncio.sleep(delay) is the async way to wait, simulating network I/O here; the ordinary time.sleep would block the whole thread and freeze every task, because the loop cannot switch while the thread sleeps synchronously. asyncio.gather takes several coroutines, schedules them all concurrently, concurrent meaning their waiting overlaps, not that they compute in parallel on multiple cores, and returns their results as a list in argument order, even if they finish in a different order. asyncio.run(main()) is the entry point from ordinary synchronous code: it creates the event loop, runs main to completion, then closes the loop. Two related tools you will meet next, defined now so their names are not magic: asyncio.wait_for(coro, timeout) cancels a coroutine that takes too long, and an async HTTP client such as httpx or aiohttp performs real network requests with await instead of blocking. Use asyncio when many independent I/O waits can overlap, fetching many URLs, handling many connections. Do not use it for CPU bound computation, where it adds complexity and gains nothing; processes or plain loops fit there, and do not sprinkle async through code that has nothing to wait for.",
      he: "תוכניות מסוימות מבלות את רוב זמנן בהמתנה: לשרת שיענה, לקובץ שייטען, למסד נתונים שישיב. עבודת המתנה נקראת תלוית קלט ופלט, קלט ופלט פירושם input ו-output, בניגוד לעבודה תלוית מעבד שעסוקה בחישוב. הרצת משימות תלויות קלט ופלט אחת אחרי השנייה מבזבזת את כל ההמתנה הזו: שלוש בקשות שלוקחות 0.3, 0.2 ו-0.1 שניות עולות 0.6 שניות ברצף, למרות שהמחשב לא עשה כמעט כלום במהלכן. המודול asyncio פותר את זה על thread אחד, רצף ביצוע אחד, במעבר בין משימות בכל פעם שאחת מתחילה לחכות. המילון: ההגדרה async def מגדירה פונקציית קורוטינה; קריאה לה יוצרת אובייקט קורוטינה אבל לא מריצה כלום עדיין, כמו קריאה לפונקציית גנרטור. בפנים, await מסמן נקודת המתנה: הביטוי await something משהה את הקורוטינה הזו, מחזיר שליטה ללולאת האירועים, המתזמן שעוקב אילו משימות מחכות ואילו מוכנות, וממשיך כאן אחר כך כשהדבר המומתן מסתיים. הפונקציה asyncio.sleep(delay) היא הדרך האסינכרונית לחכות, מדמה קלט ופלט רשת כאן; הפונקציה הרגילה time.sleep הייתה חוסמת את כל ה-thread ומקפיאה כל משימה, כי הלולאה לא יכולה להחליף בזמן שה-thread ישן סינכרונית. הפונקציה asyncio.gather לוקחת כמה קורוטינות, מתזמנת את כולן במקביל, במקביל אומר שההמתנה שלהן חופפת, לא שהן מחשבות במקביל על כמה ליבות, ומחזירה את התוצאות שלהן כרשימה בסדר הארגומנטים, גם אם הן מסיימות בסדר שונה. הקריאה asyncio.run(main()) היא נקודת הכניסה מקוד סינכרוני רגיל: היא יוצרת את לולאת האירועים, מריצה את main עד סיום, ואז סוגרת את הלולאה. שני כלים קשורים שתפגשו בהמשך, מוגדרים עכשיו כדי ששמם לא יהיה קסם: asyncio.wait_for(coro, timeout) מבטל קורוטינה שלוקחת יותר מדי זמן, ולקוח HTTP אסינכרוני כמו httpx או aiohttp מבצע בקשות רשת אמיתיות עם await במקום חסימה. השתמשו ב-asyncio כשהרבה המתנות קלט ופלט עצמאיות יכולות לחפוף, שליפת כתובות רבות, טיפול בחיבורים רבים. אל תשתמשו בו לחישוב תלוי מעבד, איפה שהוא מוסיף מורכבות ולא מרוויח כלום; תהליכים או לולאות רגילות מתאימים שם, ואל תפזרו async בקוד שאין לו למה לחכות."
    },
    code: `import asyncio
import time

async def fetch(name: str, delay: float) -> str:
    await asyncio.sleep(delay)   # simulates network I/O
    return f"{name} done"

async def main() -> None:
    start = time.perf_counter()
    results = await asyncio.gather(
        fetch("a", 0.3),
        fetch("b", 0.2),
        fetch("c", 0.1),
    )
    print(results)
    print(f"elapsed {time.perf_counter() - start:.2f}s, not 0.60s")

asyncio.run(main())`,
    output: `['a done', 'b done', 'c done']
elapsed 0.30s, not 0.60s`,
    steps: [
      { en: "Line 1: import asyncio brings in the event loop machinery and the sleep and gather functions used below.", he: "שורה 1: השורה import asyncio מביאה את מנגנון לולאת האירועים ואת פונקציות sleep ו-gather שבשימוש מתחת." },
      { en: "Line 2: import time is needed only for perf_counter, the monotonic duration clock from the context managers lesson, used to prove the overlap on line 16.", he: "שורה 2: השורה import time נחוצה רק ל-perf_counter, שעון המשך המונוטוני משיעור מנהלי ההקשר, שבשימוש להוכחת החפיפה בשורה 16." },
      { en: "Line 4: async def fetch(name: str, delay: float) -> str defines a coroutine function: name labels the task, delay is how long it pretends the network takes, and it will eventually return a string. Defining it runs nothing.", he: "שורה 4: השורה async def fetch(name: str, delay: float) -> str מגדירה פונקציית קורוטינה: name מתייג את המשימה, delay הוא כמה זמן היא מעמידה פנים שהרשת לוקחת, והיא בסוף תחזיר מחרוזת. הגדרתה לא מריצה כלום." },
      { en: "Line 5: await asyncio.sleep(delay) is the waiting point. The coroutine suspends here, the event loop runs other ready tasks, and after delay seconds this coroutine resumes at line 6. The comment says what it simulates: network I/O.", he: "שורה 5: השורה await asyncio.sleep(delay) היא נקודת ההמתנה. הקורוטינה מושהית כאן, לולאת האירועים מריצה משימות מוכנות אחרות, ואחרי delay שניות הקורוטינה הזו ממשיכה בשורה 6. ההערה אומרת מה היא מדמה: קלט ופלט רשת." },
      { en: "Line 6: return f\"{name} done\" produces this task's result once its wait finishes. The value goes to gather, which collects it into the results list.", he: "שורה 6: השורה return f\"{name} done\" מייצרת את תוצאת המשימה הזו ברגע שההמתנה שלה מסתיימת. הערך הולך ל-gather, שאוסף אותו לרשימת התוצאות." },
      { en: "Line 8: async def main() -> None defines the top level coroutine that coordinates everything; -> None says it returns nothing, it acts by printing.", he: "שורה 8: השורה async def main() -> None מגדירה את קורוטינת הרמה העליונה שמתאמת הכול; הביטוי -> None אומר שהיא לא מחזירה כלום, היא פועלת בהדפסה." },
      { en: "Line 9: start = time.perf_counter() records the clock before the concurrent work begins, so line 16 can measure the whole batch.", he: "שורה 9: השורה start = time.perf_counter() רושמת את השעון לפני שהעבודה המקבילה מתחילה, כך ששורה 16 יכולה למדוד את כל האצווה." },
      { en: "Line 10: results = await asyncio.gather( begins scheduling all the coroutines listed on lines 11 to 13 and suspends main until every one of them has finished. main waiting here is what lets the loop run the fetches.", he: "שורה 10: השורה results = await asyncio.gather( מתחילה לתזמן את כל הקורוטינות הרשומות בשורות 11 עד 13 ומשהה את main עד שכל אחת מהן הסתיימה. ההמתנה של main כאן היא מה שנותן ללולאה להריץ את השליפות." },
      { en: "Line 11: fetch(\"a\", 0.3) creates coroutine a with the longest delay. Creating it runs none of fetch's body; gather schedules it.", he: "שורה 11: השורה fetch(\"a\", 0.3) יוצרת קורוטינה a עם ההשהיה הארוכה ביותר. יצירתה לא מריצה שום חלק מגוף fetch; הפונקציה gather מתזמנת אותה." },
      { en: "Line 12: fetch(\"b\", 0.2) creates coroutine b. Its wait will overlap with a's instead of starting after a finishes.", he: "שורה 12: השורה fetch(\"b\", 0.2) יוצרת קורוטינה b. ההמתנה שלה תחפוף עם של a במקום להתחיל אחרי ש-a מסיים." },
      { en: "Line 13: fetch(\"c\", 0.1) creates coroutine c, the shortest wait, so c finishes first even though its result will be listed last.", he: "שורה 13: השורה fetch(\"c\", 0.1) יוצרת קורוטינה c, ההמתנה הקצרה ביותר, אז c מסיים ראשון למרות שהתוצאה שלו תירשם אחרונה." },
      { en: "Line 14: The closing parenthesis ends the gather call. When all three complete, gather returns the list and main resumes with results bound to it.", he: "שורה 14: הסוגר הסוגר מסיים את קריאת gather. כששלושתן מסתיימות, gather מחזיר את הרשימה ו-main ממשיך כש-results קשור אליה." },
      { en: "Line 15: print(results) shows ['a done', 'b done', 'c done'], argument order, not completion order c, b, a. Gather deliberately separates those two orders so callers can match results to requests.", he: "שורה 15: השורה print(results) מראה ['a done', 'b done', 'c done'], סדר ארגומנטים, לא סדר סיום c, b, a. הפונקציה gather מפרידה בכוונה את שני הסדרים האלה כדי שקוראים יוכלו להתאים תוצאות לבקשות." },
      { en: "Line 16: The elapsed print subtracts start from a fresh clock reading and formats to 2 decimals: about 0.30s, the longest single delay, proving the waits overlapped. Sequential awaits would have printed about 0.60s.", he: "שורה 16: הדפסת הזמן שחלף מחסרת start מקריאת שעון טרייה ומעצבת ל-2 עשרוניים: בערך 0.30 שניות, ההשהיה הבודדת הארוכה ביותר, ומוכיחה שההמתנות חפפו. המתנות רצופות היו מדפיסות בערך 0.60 שניות." },
      { en: "Line 18: asyncio.run(main()) creates the main coroutine, builds an event loop, runs it until main completes, then closes the loop. This is the single bridge from synchronous code into async code; calling it twice or inside a coroutine is an error.", he: "שורה 18: השורה asyncio.run(main()) יוצרת את קורוטינת main, בונה לולאת אירועים, מריצה אותה עד ש-main מסתיים, ואז סוגרת את הלולאה. זה הגשר היחיד מקוד סינכרוני לקוד אסינכרוני; קריאה לו פעמיים או בתוך קורוטינה היא שגיאה." },
      { en: "Trace the timeline: at 0.00s main starts, gather schedules a, b and c, each reaches line 5 and suspends; the loop now has nothing ready and waits. At 0.10s c wakes, returns c done, gather stores it in slot 3. At 0.20s b wakes into slot 2. At 0.30s a wakes into slot 1, gather completes, main resumes and prints results in slot order, then elapsed 0.30s. One thread did all of this; the only concurrency was overlapping waits.", he: "מעקב אחרי ציר הזמן: ב-0.00 שניות main מתחיל, gather מתזמן a, b ו-c, כל אחת מגיעה לשורה 5 ומושהית; ללולאה עכשיו אין כלום מוכן והיא מחכה. ב-0.10 שניות c מתעורר, מחזיר c done, gather שומר אותו במשבצת 3. ב-0.20 שניות b מתעורר למשבצת 2. ב-0.30 שניות a מתעורר למשבצת 1, gather מסתיים, main ממשיך ומדפיס תוצאות בסדר משבצות, ואז זמן שחלף 0.30 שניות. Thread אחד עשה את כל זה; המקביליות היחידה הייתה המתנות חופפות." },
    ],
    exercise: {
      en: "Fetch three URLs concurrently with an async HTTP client (httpx or aiohttp) and a 5 second timeout per request using asyncio.wait_for, collecting successes and failures separately.",
      he: "שלפו שלוש כתובות במקביל עם לקוח HTTP אסינכרוני (httpx או aiohttp) ופסק זמן של 5 שניות לבקשה בעזרת asyncio.wait_for, ואספו הצלחות וכישלונות בנפרד."
    }
  },
  {
    id: "py-pytest",
    title: { en: "Testing with pytest", he: "בדיקות עם pytest" },
    level: "intermediate",
    description: {
      en: "A test is a small program that runs your code with a known input and checks the output is what you intended, so that future changes which break behavior are caught immediately instead of by users. Tests are executable documentation: they state, in runnable form, what the code promises. pytest is the most common Python test runner, a program that finds tests, runs them and reports results; install it with pip install pytest. Discovery is its finding rule: files named test_*.py and functions inside them named test_* are collected automatically, no registration and no base class needed. Inside a test you use plain assert, Python's built in check statement: assert condition does nothing when the condition is true and raises AssertionError when false. pytest rewrites assert statements so a failure shows both sides of the comparison, the actual value next to the expected one, which is why plain assert beats older assertEqual style calls. parametrize is a decorator, @pytest.mark.parametrize, that runs one test function many times, once per case tuple, injecting each tuple's values as the function's arguments; it replaces copy pasted near identical tests. A fixture, which you will meet next, is a reusable setup function pytest injects into tests that ask for it by parameter name, for shared data or temporary files. The code below shows two files: the module under test and its test file, separated by comment headers. A pure function, same input always same output and no side effects, like count_words is the easiest kind to test, which is one more reason to write pure functions where you can. Test behavior and edge cases, empty input, boundaries, unusual but legal values, not implementation details, because tests tied to internals break on every refactor even when behavior is fine. Do not test trivial getters or the standard library itself, and do not write tests after the fact that merely mirror the code's current output without asking whether that output is correct.",
      he: "בדיקה היא תוכנית קטנה שמריצה את הקוד שלכם עם קלט ידוע ובודקת שהפלט הוא מה שהתכוונתם, כך ששינויים עתידיים ששוברים התנהגות נתפסים מיד במקום על ידי משתמשים. בדיקות הן תיעוד שניתן להריץ: הן מצהירות, בצורה ניתנת להרצה, מה הקוד מבטיח. הכלי pytest הוא מריץ הבדיקות הנפוץ ביותר ב-Python, תוכנית שמוצאת בדיקות, מריצה אותן ומדווחת תוצאות; התקינו אותו עם pip install pytest. גילוי הוא כלל המציאה שלו: קבצים בשם test_*.py ופונקציות בתוכם בשם test_* נאספים אוטומטית, לא צריך רישום ולא מחלקת בסיס. בתוך בדיקה משתמשים ב-assert רגיל, פקודת הבדיקה המובנית של Python: הביטוי assert condition לא עושה כלום כשהתנאי אמיתי וזורק AssertionError כששקר. הכלי pytest משכתב פקודות assert כך שכישלון מראה את שני צדי ההשוואה, הערך בפועל ליד הצפוי, ולכן assert רגיל מנצח קריאות בסגנון assertEqual הישן. המילה parametrize היא דקורטור, @pytest.mark.parametrize, שמריץ פונקציית בדיקה אחת פעמים רבות, פעם אחת לכל טאפל מקרה, ומזריק את ערכי כל טאפל כארגומנטי הפונקציה; הוא מחליף בדיקות כמעט זהות שהועתקו. Fixture, שתפגשו בהמשך, הוא פונקציית הכנה ניתנת לשימוש חוזר ש-pytest מזריק לבדיקות שמבקשות אותה בשם פרמטר, לנתונים משותפים או קבצים זמניים. הקוד מתחת מראה שני קבצים: המודול הנבדק וקובץ הבדיקה שלו, מופרדים בכותרות הערה. פונקציה טהורה, אותו קלט תמיד אותו פלט ובלי תופעות לוואי, כמו count_words היא הסוג הקל ביותר לבדיקה, וזו עוד סיבה לכתוב פונקציות טהורות איפה שאפשר. בדקו התנהגות ומקרי קצה, קלט ריק, גבולות, ערכים חריגים אבל חוקיים, לא פרטי מימוש, כי בדיקות הקשורות לפנים נשברות בכל שכתוב גם כשההתנהגות בסדר. אל תבדקו getters טריוויאליים או את הספרייה הסטנדרטית עצמה, ואל תכתבו בדיקות בדיעבד שרק משקפות את פלט הקוד הנוכחי בלי לשאול האם הפלט הזה נכון."
    },
    code: `# word_counter.py
def count_words(text: str) -> dict[str, int]:
    counts: dict[str, int] = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

# test_word_counter.py
import pytest
from word_counter import count_words

def test_counts_repeats():
    assert count_words("a b a") == {"a": 2, "b": 1}

def test_empty_text():
    assert count_words("") == {}

@pytest.mark.parametrize("text,expected", [
    ("Hello hello", {"hello": 2}),
    ("one", {"one": 1}),
])
def test_cases(text, expected):
    assert count_words(text) == expected`,
    output: `....                                     [100%]
4 passed in 0.02s`,
    steps: [
      { en: "Line 1: The comment # word_counter.py announces the first file, the module under test. Everything until line 7 lives in that file.", he: "שורה 1: ההערה # word_counter.py מכריזה על הקובץ הראשון, המודול הנבדק. הכול עד שורה 7 חי בקובץ הזה." },
      { en: "Line 2: def count_words(text: str) -> dict[str, int]: defines the function being tested: text in, dict of word to count out. The annotations document the contract the tests will enforce.", he: "שורה 2: השורה def count_words(text: str) -> dict[str, int]: מגדירה את הפונקציה הנבדקת: טקסט פנימה, מילון ממילה לספירה החוצה. ההערות מתעדות את החוזה שהבדיקות יאכפו." },
      { en: "Line 3: counts: dict[str, int] = {} starts with an empty dict, annotated so a checker knows keys are strings and values ints throughout the function.", he: "שורה 3: השורה counts: dict[str, int] = {} מתחילה במילון ריק, עם הערה כדי שבודק ידע שמפתחות הם מחרוזות וערכים שלמים לאורך הפונקציה." },
      { en: "Line 4: for word in text.lower().split(): lowercases first, making counting case insensitive, then splits on whitespace and walks each word. Empty text splits to an empty list, so the loop body simply never runs, which line 16 tests.", he: "שורה 4: השורה for word in text.lower().split(): מורידה לאותיות קטנות קודם, הופכת ספירה לאי-רגישה לאותיות, ואז מפצלת על רווחים ועוברת על כל מילה. טקסט ריק מתפצל לרשימה ריקה, אז גוף הלולאה פשוט אף פעם לא רץ, מה ששורה 16 בודקת." },
      { en: "Line 5: counts[word] = counts.get(word, 0) + 1 reads the current count, defaulting to 0 for a word not seen yet instead of raising KeyError, adds one and stores it back. This one line is the counting logic every test exercises.", he: "שורה 5: השורה counts[word] = counts.get(word, 0) + 1 קוראת את הספירה הנוכחית, ברירת מחדל 0 למילה שטרם נראתה במקום לזרוק KeyError, מוסיפה אחד ושומרת חזרה. השורה האחת הזו היא לוגיקת הספירה שכל בדיקה מפעילה." },
      { en: "Line 6: return counts hands back the finished dict. The function changed nothing outside itself, which is the purity that makes these tests trivial to write.", he: "שורה 6: השורה return counts מוסרת חזרה את המילון הגמור. הפונקציה לא שינתה כלום מחוץ לעצמה, וזו הטהורות שהופכת את הבדיקות האלה לטריוויאליות לכתיבה." },
      { en: "Line 8: The comment # test_word_counter.py starts the second file. Its name matches the test_*.py discovery pattern, so pytest will look inside it.", he: "שורה 8: ההערה # test_word_counter.py מתחילה את הקובץ השני. שמו תואם את תבנית הגילוי test_*.py, אז pytest יסתכל בתוכו." },
      { en: "Line 9: import pytest brings in the parametrize decorator used on line 18. The two plain tests above it need no import at all; discovery and assert are enough.", he: "שורה 9: השורה import pytest מביאה את דקורטור ה-parametrize שבשימוש בשורה 18. שתי הבדיקות הרגילות מעליו לא צריכות שום ייבוא; גילוי ו-assert מספיקים." },
      { en: "Line 10: from word_counter import count_words imports the function from the sibling file. The test file sits next to the module, so the import resolves without any package setup.", he: "שורה 10: השורה from word_counter import count_words מייבאת את הפונקציה מהקובץ השכן. קובץ הבדיקה יושב ליד המודול, אז הייבוא נפתר בלי שום הכנת חבילה." },
      { en: "Line 12: def test_counts_repeats(): defines the first test. The test_ prefix is what discovery collects; the rest of the name states the behavior being promised.", he: "שורה 12: השורה def test_counts_repeats(): מגדירה את הבדיקה הראשונה. הקידומת test_ היא מה שהגילוי אוסף; שאר השם מצהיר את ההתנהגות המובטחת." },
      { en: "Line 13: assert count_words(\"a b a\") == {\"a\": 2, \"b\": 1} runs the function and compares the whole dict at once. If it differed, pytest would print both dicts side by side, showing exactly which key or count is wrong.", he: "שורה 13: השורה assert count_words(\"a b a\") == {\"a\": 2, \"b\": 1} מריצה את הפונקציה ומשווה את כל המילון בבת אחת. אם הוא היה שונה, pytest היה מדפיס את שני המילונים זה לצד זה, מראה בדיוק איזה מפתח או ספירה שגויים." },
      { en: "Line 15: def test_empty_text(): names the edge case test. Empty input is where crashes and off by one bugs hide, so it earns its own test despite looking trivial.", he: "שורה 15: השורה def test_empty_text(): נותנת שם לבדיקת מקרה הקצה. קלט ריק הוא המקום שבו קריסות ובאגי off by one מסתתרים, אז הוא מרוויח בדיקה משלו למרות שהוא נראה טריוויאלי." },
      { en: "Line 16: assert count_words(\"\") == {} promises empty text gives an empty dict, not an error and not {\"\": 1}. This pins down behavior a future refactor might otherwise change silently.", he: "שורה 16: השורה assert count_words(\"\") == {} מבטיחה שטקסט ריק נותן מילון ריק, לא שגיאה ולא {\"\": 1}. זה מקבע התנהגות ששכתוב עתידי עלול אחרת לשנות בשקט." },
      { en: "Line 18: @pytest.mark.parametrize(\"text,expected\", [ starts the case table. The string names the two arguments each case supplies, in order, matching the parameter names on line 22.", he: "שורה 18: השורה @pytest.mark.parametrize(\"text,expected\", [ מתחילה את טבלת המקרים. המחרוזת נותנת שם לשני הארגומנטים שכל מקרה מספק, בסדר, תואם את שמות הפרמטרים בשורה 22." },
      { en: "Line 19: The case (\"Hello hello\", {\"hello\": 2}) verifies case insensitivity, the lowercasing on line 4. If someone removed .lower(), this case fails while others still pass, pointing straight at the change.", he: "שורה 19: המקרה (\"Hello hello\", {\"hello\": 2}) מאמת אי-רגישות לאותיות, ההורדה לאותיות קטנות בשורה 4. אם מישהו היה מסיר .lower(), המקרה הזה נכשל בעוד אחרים עדיין עוברים, ומצביע ישר על השינוי." },
      { en: "Line 20: The case (\"one\", {\"one\": 1}) covers the single word minimum, the smallest non empty input.", he: "שורה 20: המקרה (\"one\", {\"one\": 1}) מכסה את מינימום המילה הבודדת, הקלט הלא ריק הקטן ביותר." },
      { en: "Line 21: The closing ]) ends the case list and the decorator call. Two cases listed here will become two separate test runs.", he: "שורה 21: הסוגר הסוגר ]) מסיים את רשימת המקרים וקריאת הדקורטור. שני מקרים הרשומים כאן יהפכו לשתי הרצות בדיקה נפרדות." },
      { en: "Line 22: def test_cases(text, expected): defines the parametrized test; pytest calls it once per case, injecting that case's values into text and expected.", he: "שורה 22: השורה def test_cases(text, expected): מגדירה את הבדיקה המפרמטרת; pytest קורא לה פעם אחת לכל מקרה, ומזריק את ערכי המקרה הזה ל-text ול-expected." },
      { en: "Line 23: assert count_words(text) == expected is the single assertion reused by every case. One line of checking logic, many inputs, which is exactly what parametrize is for.", he: "שורה 23: השורה assert count_words(text) == expected היא הטענה היחידה שנעשה בה שימוש חוזר על ידי כל מקרה. שורת לוגיקת בדיקה אחת, קלטים רבים, שזה בדיוק בשביל מה parametrize קיים." },
      { en: "Trace the run: pytest discovers test_counts_repeats, test_empty_text and test_cases expanded into two cases, four tests total. Each runs count_words and its assert holds, so pytest prints one dot per passing test, ...., then 4 passed. If line 5 mistakenly used counts.get(word, 1), the first test would report assert {'a': 3, 'b': 2} == {'a': 2, 'b': 1} and the run would show a failure instead of a dot.", he: "מעקב אחרי ההרצה: pytest מגלה את test_counts_repeats, test_empty_text ו-test_cases מורחב לשני מקרים, ארבע בדיקות בסך הכול. כל אחת מריצה count_words וה-assert שלה מחזיק, אז pytest מדפיס נקודה אחת לכל בדיקה עוברת, ...., ואז 4 passed. אם שורה 5 הייתה משתמשת בטעות ב-counts.get(word, 1), הבדיקה הראשונה הייתה מדווחת assert {'a': 3, 'b': 2} == {'a': 2, 'b': 1} וההרצה הייתה מראה כישלון במקום נקודה." },
    ],
    exercise: {
      en: "Write tests for a password validator: too short, no digit, no uppercase, and a valid password. Use parametrize for the invalid cases.",
      he: "כתבו בדיקות למאמת סיסמה: קצרה מדי, בלי ספרה, בלי אות גדולה, וסיסמה תקינה. השתמשו ב-parametrize למקרים הלא תקינים."
    }
  },
  {
    id: "py-performance",
    title: { en: "Performance and profiling", he: "ביצועים ופרופיילינג" },
    level: "expert",
    description: {
      en: "Optimizing means making code faster or lighter, and the first rule is measure before optimizing, because intuition about what is slow is usually wrong and optimizing the wrong place wastes effort and readability. Two measuring tools, defined here: timeit runs a small snippet many times and reports total time, a micro benchmark for comparing two ways of doing one small thing; cProfile runs a whole program and reports how much time each function consumed, profiling, so you find the hot spots, the few functions where most time actually goes; a third, tracemalloc, tracks memory allocations when memory, not time, is the problem. timeit takes a setup, code run once before timing to prepare data, the snippet to time, given either as a string of code or as a callable, a function or lambda it can call, and number, how many repetitions to run, because one run is too fast and noisy to measure. The example compares membership testing, recalling Big O from the collections lesson: t in a list scans element by element, O(n) per lookup, while t in a set uses hashing for O(1) average lookup, after a one time O(n) conversion to build the set. It also shows string building: \" \".join(words) allocates the final string once, while repeated += in a loop can copy the growing string again and again. The usual real wins are algorithmic, a better data structure or fewer passes, then using built in functions implemented in C such as sum, join and sorted with a key, which run far faster than equivalent Python loops. Exact seconds differ per machine and per run, so compare ratios between alternatives measured the same way, and re-measure after every change: a change that does not move the number was not an optimization. Do not optimize code that is not measurably slow, premature optimization trades clarity for nothing; profile first, fix the hottest spot, measure again.",
      he: "מיטוב אומר הפיכת קוד למהיר או קל יותר, והכלל הראשון הוא מדדו לפני שממטבים, כי אינטואיציה על מה איטי לרוב שגויה ומיטוב המקום הלא נכון מבזבז מאמץ וקריאות. שני כלי מדידה, מוגדרים כאן: הפונקציה timeit מריצה קטע קטן פעמים רבות ומדווחת זמן כולל, מדידה קטנה להשוואת שתי דרכים לעשות דבר קטן אחד; הכלי cProfile מריץ תוכנית שלמה ומדווח כמה זמן כל פונקציה צרכה, פרופיילינג, כך שמוצאים את הנקודות החמות, הפונקציות המעטות שבהן רוב הזמן באמת הולך; שלישי, tracemalloc, עוקב אחרי הקצאות זיכרון כשזיכרון, לא זמן, הוא הבעיה. הפונקציה timeit לוקחת setup, קוד שרץ פעם אחת לפני תזמון להכנת נתונים, את הקטע לתזמן, נתון או כמחרוזת קוד או כ-callable, פונקציה או lambda שהיא יכולה לקרוא, ו-number, כמה חזרות להריץ, כי הרצה אחת מהירה ורועשת מדי למדידה. הדוגמה משווה בדיקת חברות, נזכרת ב-Big O משיעור collections: הביטוי t ברשימה סורק אלמנט אחר אלמנט, O(n) לכל חיפוש, בעוד t בקבוצה משתמש בגיבוב לחיפוש O(1) בממוצע, אחרי המרה חד פעמית O(n) לבניית הקבוצה. היא גם מראה בניית מחרוזת: הביטוי \" \".join(words) מקצה את המחרוזת הסופית פעם אחת, בעוד += חוזר בלולאה יכול להעתיק את המחרוזת הגדלה שוב ושוב. הניצחונות האמיתיים הרגילים הם אלגוריתמיים, מבנה נתונים טוב יותר או פחות מעברים, ואז שימוש בפונקציות מובנות הממומשות ב-C כמו sum, join ו-sorted עם key, שרצות הרבה יותר מהר מלולאות Python מקבילות. שניות מדויקות שונות בכל מחשב ובכל הרצה, אז השוו יחסים בין חלופות שנמדדו באותה דרך, ומדדו מחדש אחרי כל שינוי: שינוי שלא מזיז את המספר לא היה מיטוב. אל תמטבו קוד שלא איטי באופן מדיד, מיטוב מוקדם מחליף בהירות בשום דבר; עשו פרופיילינג קודם, תקנו את הנקודה החמה ביותר, מדדו שוב."
    },
    code: `import timeit

setup = "data = list(range(10_000)); targets = list(range(0, 10_000, 100))"
slow = "found = [t for t in targets if t in data]"        # O(n) per lookup
fast = "s = set(data); found = [t for t in targets if t in s]"  # O(1)

print("list lookup:", round(timeit.timeit(slow, setup, number=50), 4), "s")
print("set lookup: ", round(timeit.timeit(fast, setup, number=50), 4), "s")

# Join beats += in a loop for building strings
words = ["word"] * 1000
print("join:", round(timeit.timeit(lambda: " ".join(words), number=1000), 4), "s")`,
    output: `list lookup: 0.0210 s
set lookup:  0.0021 s
join: 0.0035 s`,
    steps: [
      { en: "Line 1: import timeit brings in the micro benchmark module. Everything measured below goes through timeit.timeit.", he: "שורה 1: השורה import timeit מביאה את מודול המדידה הקטנה. הכול שנמדד מתחת עובר דרך timeit.timeit." },
      { en: "Line 3: setup is a string of code, not yet executed: it builds data, the list 0 to 9999, and targets, every hundredth number, 100 values. timeit will run this once, untimed, so preparation never pollutes the measurement. The semicolon separates two statements on one line.", he: "שורה 3: המשתנה setup הוא מחרוזת קוד, טרם בוצעה: היא בונה data, הרשימה 0 עד 9999, ו-targets, כל מספר מאה, 100 ערכים. הפונקציה timeit תריץ את זה פעם אחת, ללא תזמון, כך שהכנה אף פעם לא מזהמת את המדידה. נקודה פסיק מפרידה שתי פקודות בשורה אחת." },
      { en: "Line 4: slow is the first snippet as a string: a comprehension keeping each target t that is in data, the list. Each in test scans the list from the start until found, up to 10000 comparisons per target, O(n) per lookup. The comprehension is fine; the data structure is the problem.", he: "שורה 4: המשתנה slow הוא הקטע הראשון כמחרוזת: comprehension ששומר כל יעד t שנמצא ב-data, הרשימה. כל בדיקת in סורקת את הרשימה מההתחלה עד שנמצא, עד 10000 השוואות ליעד, O(n) לכל חיפוש. ה-comprehension בסדר; מבנה הנתונים הוא הבעיה." },
      { en: "Line 5: fast is the competing snippet: it first converts data to a set s, one O(n) pass, then the same comprehension tests membership in s by hashing, O(1) average per lookup. The conversion cost is included in the timing, and it still wins easily.", he: "שורה 5: המשתנה fast הוא הקטע המתחרה: הוא קודם ממיר data לקבוצה s, מעבר O(n) אחד, ואז אותו comprehension בודק חברות ב-s בגיבוב, O(1) בממוצע לכל חיפוש. עלות ההמרה כלולה בתזמון, והוא עדיין מנצח בקלות." },
      { en: "Line 7: print(\"list lookup:\", round(timeit.timeit(slow, setup, number=50), 4), \"s\") runs the slow snippet 50 times after one setup, returns total seconds, rounds to 4 decimals for readable output, and prints it. Repetition averages out timer noise and one off hiccups.", he: "שורה 7: השורה print(\"list lookup:\", round(timeit.timeit(slow, setup, number=50), 4), \"s\") מריצה את הקטע האיטי 50 פעמים אחרי setup אחד, מחזירה סך שניות, מעגלת ל-4 עשרוניים לפלט קריא, ומדפיסה אותו. חזרה ממצעת רעש טיימר ותקלות חד פעמיות." },
      { en: "Line 8: The set lookup line mirrors line 7 exactly, same setup, same number=50, so the comparison is fair; only the snippet differs. The extra space in the label aligns the two outputs. Expect it to be many times faster, with a bigger gap as data grows; the exact ratio depends on the machine.", he: "שורה 8: שורת חיפוש הקבוצה משקפת את שורה 7 בדיוק, אותו setup, אותו number=50, כך שההשוואה הוגנת; רק הקטע שונה. הרווח הנוסף בתווית מיישר את שני הפלטים. צפו שזה יהיה מהיר פי כמה וכמה, עם פער גדול יותר ככל שהנתונים גדלים; היחס המדויק תלוי במחשב." },
      { en: "Line 10: The comment announces the second comparison, string building, so the reader knows why words appears next.", he: "שורה 10: ההערה מכריזה על ההשוואה השנייה, בניית מחרוזת, כדי שהקורא ידע למה words מופיע בהמשך." },
      { en: "Line 11: words = [\"word\"] * 1000 builds a list of the same string repeated 1000 times, the raw material for joining. List multiplication repeats references, which is safe here because strings are immutable.", he: "שורה 11: השורה words = [\"word\"] * 1000 בונה רשימה של אותה מחרוזת חוזרת 1000 פעמים, חומר הגלם לחיבור. כפל רשימה חוזר על הפניות, מה שבטוח כאן כי מחרוזות בלתי משתנות." },
      { en: "Line 12: print(\"join:\", ...) times lambda: \" \".join(words) 1000 times. The lambda shows timeit's other calling style, a callable instead of code strings; join measures the final size and allocates once, unlike += in a loop which can recopy the growing string repeatedly.", he: "שורה 12: השורה print(\"join:\", ...) מתזמנת lambda: \" \".join(words) 1000 פעמים. ה-lambda מראה את סגנון הקריאה השני של timeit, callable במקום מחרוזות קוד; join מודד את הגודל הסופי ומקצה פעם אחת, בניגוד ל-+= בלולאה שיכול להעתיק מחדש את המחרוזת הגדלה שוב ושוב." },
      { en: "Trace the cost arithmetic: one slow run tests 100 targets against a 10000 item list, on average scanning about half the list each time, roughly 500000 comparisons; 50 repetitions make about 25 million, hence hundredths of a second. One fast run pays 10000 insertions to build the set, then 100 near instant hash lookups; 50 repetitions are dominated by set building and still finish many times sooner. Your absolute numbers will differ; the ratio is the lesson, and it grows with data size because O(n) per lookup scales while O(1) does not.", he: "מעקב אחרי חשבון העלות: הרצה איטית אחת בודקת 100 יעדים מול רשימה של 10000 פריטים, בממוצע סורקת בערך חצי רשימה בכל פעם, בערך 500000 השוואות; 50 חזרות עושות בערך 25 מיליון, ולכן מאיות שנייה. הרצה מהירה אחת משלמת 10000 הכנסות לבניית הקבוצה, ואז 100 חיפושי גיבוב כמעט מיידיים; 50 חזרות נשלטות על ידי בניית הקבוצה ועדיין מסתיימות מוקדם פי כמה וכמה. המספרים המוחלטים שלכם יהיו שונים; היחס הוא השיעור, והוא גדל עם גודל נתונים כי O(n) לכל חיפוש מתרחב בעוד O(1) לא." },
    ],
    exercise: {
      en: "Profile a slow script of yours with python -m cProfile -s cumulative, find the top function, and make it at least twice as fast. Verify with timeit.",
      he: "עשו פרופיילינג לסקריפט איטי שלכם עם python -m cProfile -s cumulative, מצאו את הפונקציה העליונה, והפכו אותה למהירה לפחות פי שניים. אמתו עם timeit."
    }
  },
  {
    id: "py-packaging",
    title: { en: "Project structure and packaging", he: "מבנה פרויקט ואריזה" },
    level: "expert",
    description: {
      en: "A single script file is fine until a project grows: then imports break depending on which folder you run from, dependencies, the external libraries your code needs, are undocumented, and nobody, including future you, can install or run it reliably. Packaging is the discipline that fixes this. A package is a folder of modules, a module being one .py file, that Python can import by name. The professional layout separates three things: src/mypackage holds the importable code, tests holds the test files, and configuration sits at the top level. The src layout, code under a src folder rather than loose at the top, prevents a subtle trap: Python adds the current folder to its import search path, so tests run from the project root could accidentally import the local folder instead of the installed package, hiding packaging mistakes until users hit them. Two special files: __init__.py marks a folder as a package and can expose its public API, the names users are meant to import; __main__.py is what runs for python -m mypackage, giving the package a command line face. pyproject.toml is the one configuration file, in TOML format, a simple key value format with [section] headers, declaring build system, metadata such as name and version, dependencies with version floors like httpx>=0.27 meaning version 0.27 or newer, optional dev dependencies for contributors only, and console scripts, commands installed onto PATH, the list of folders the shell searches for commands. A build backend, here hatchling, is the tool that turns your source into an installable distribution; declaring it makes builds reproducible. A virtual environment, created by python -m venv .venv, is an isolated folder with its own Python and installed packages, so projects do not fight over versions. pip install -e \".[dev]\" installs your package in editable mode, linked to your source so edits apply without reinstalling, plus the dev extras. Use this structure for anything you will share, publish to PyPI, the public package index, or maintain beyond a week. Do not package a throwaway one file script; the structure would cost more than it saves.",
      he: "קובץ סקריפט בודד בסדר עד שפרויקט גדל: אז ייבואים נשברים תלוי מאיזו תיקייה מריצים, תלויות, הספריות החיצוניות שהקוד שלכם צריך, לא מתועדות, ואף אחד, כולל אתם בעתיד, לא יכול להתקין או להריץ אותו באמינות. אריזה היא המשמעת שמתקנת את זה. חבילה היא תיקיית מודולים, מודול הוא קובץ .py אחד, ש-Python יכול לייבא בשם. המבנה המקצועי מפריד שלושה דברים: src/mypackage מחזיק את הקוד הניתן לייבוא, tests מחזיק את קבצי הבדיקה, והגדרות יושבות ברמה העליונה. מבנה src, קוד תחת תיקיית src במקום רופף למעלה, מונע מלכודת עדינה: Python מוסיף את התיקייה הנוכחית לנתיב חיפוש הייבוא שלו, אז בדיקות שרצות משורש הפרויקט עלולות לייבא בטעות את התיקייה המקומית במקום החבילה המותקנת, ולהסתיר טעויות אריזה עד שמשתמשים נתקלים בהן. שני קבצים מיוחדים: __init__.py מסמן תיקייה כחבילה ויכול לחשוף את ה-API הציבורי שלה, השמות שמשתמשים אמורים לייבא; __main__.py הוא מה שרץ עבור python -m mypackage, ונותן לחבילה פנים של שורת פקודה. הקובץ pyproject.toml הוא קובץ ההגדרות האחד, בפורמט TOML, פורמט מפתח ערך פשוט עם כותרות [section], שמצהיר מערכת בנייה, מטא-נתונים כמו שם וגרסה, תלויות עם רצפות גרסה כמו httpx>=0.27 אומר גרסה 0.27 או חדשה יותר, תלויות dev אופציונליות לתורמים בלבד, וסקריפטי קונסול, פקודות המותקנות על PATH, רשימת התיקיות שהמעטפת מחפשת בהן פקודות. Backend בנייה, כאן hatchling, הוא הכלי שהופך את המקור שלכם להפצה ניתנת להתקנה; הצהרה עליו הופכת בנייות לניתנות לשחזור. סביבה וירטואלית, שנוצרת על ידי python -m venv .venv, היא תיקייה מבודדת עם Python וחבילות מותקנות משלה, כך שפרויקטים לא נלחמים על גרסאות. הפקודה pip install -e \".[dev]\" מתקינה את החבילה שלכם במצב editable, מקושרת למקור שלכם כך שעריכות חלות בלי התקנה מחדש, ועוד תוספות dev. השתמשו במבנה הזה לכל דבר שתשתפו, תפרסמו ל-PyPI, אינדקס החבילות הציבורי, או תתחזקו מעבר לשבוע. אל תארזו סקריפט חד פעמי של קובץ אחד; המבנה היה עולה יותר ממה שהוא חוסך."
    },
    code: `# Project layout
# myproject/
#   pyproject.toml
#   README.md
#   src/
#     mypackage/
#       __init__.py
#       core.py
#       __main__.py      # enables: python -m mypackage
#   tests/
#     test_core.py

# pyproject.toml
# [build-system]
# requires = ["hatchling"]
# build-backend = "hatchling.build"
#
# [project]
# name = "mypackage"
# version = "0.1.0"
# requires-python = ">=3.11"
# dependencies = ["httpx>=0.27"]
#
# [project.optional-dependencies]
# dev = ["pytest", "mypy", "ruff"]
#
# [project.scripts]
# mypackage = "mypackage.core:main"

# Daily commands
# python -m venv .venv
# pip install -e ".[dev]"
# pytest && mypy src && ruff check .`,
    steps: [
      { en: "Line 1: The comment # Project layout announces the first of three blocks: the folder tree. Every line in this lesson is a comment, because the subject is project structure, not runnable code.", he: "שורה 1: ההערה # Project layout מכריזה על הראשון משלושה בלוקים: עץ התיקיות. כל שורה בשיעור הזה היא הערה, כי הנושא הוא מבנה פרויקט, לא קוד ניתן להרצה." },
      { en: "Line 2: myproject/ is the project root folder, the one you would commit to git. Everything else nests inside it.", he: "שורה 2: התיקייה myproject/ היא תיקיית שורש הפרויקט, זו שהייתם עושים לה commit ל-git. הכול אחר מקונן בתוכה." },
      { en: "Line 3: pyproject.toml at the root is the single configuration file detailed in lines 13 to 28. Tools look for it here by convention.", he: "שורה 3: הקובץ pyproject.toml בשורש הוא קובץ ההגדרות היחיד המפורט בשורות 13 עד 28. כלים מחפשים אותו כאן לפי מוסכמה." },
      { en: "Line 4: README.md is the human facing front page: what the project is, how to install, how to run. It is also what PyPI displays as the project description.", he: "שורה 4: הקובץ README.md הוא עמוד החזית לאדם: מה הפרויקט, איך להתקין, איך להריץ. הוא גם מה ש-PyPI מציג כתיאור הפרויקט." },
      { en: "Line 5: src/ is the folder that creates the src layout. Code lives one level down, so the project root itself is not importable by accident.", he: "שורה 5: התיקייה src/ היא התיקייה שיוצרת את מבנה src. קוד חי רמה אחת למטה, כך ששורש הפרויקט עצמו לא ניתן לייבוא בטעות." },
      { en: "Line 6: mypackage/ inside src is the actual package folder; its name is what users write in import mypackage.", he: "שורה 6: התיקייה mypackage/ בתוך src היא תיקיית החבילה האמיתית; שמה הוא מה שמשתמשים כותבים ב-import mypackage." },
      { en: "Line 7: __init__.py marks mypackage as a package and runs on first import. Keep it small: expose the public API names, avoid heavy work at import time.", he: "שורה 7: הקובץ __init__.py מסמן את mypackage כחבילה ורץ בייבוא ראשון. שמרו אותו קטן: חשפו את שמות ה-API הציבורי, הימנעו מעבודה כבדה בזמן ייבוא." },
      { en: "Line 8: core.py is an ordinary module holding the real logic, here including the main function referenced on line 28.", he: "שורה 8: הקובץ core.py הוא מודול רגיל שמחזיק את הלוגיקה האמיתית, כאן כולל פונקציית main המוזכרת בשורה 28." },
      { en: "Line 9: __main__.py is the entry point for python -m mypackage, as its comment says. It usually just imports and calls core.main, keeping logic testable in core.", he: "שורה 9: הקובץ __main__.py הוא נקודת הכניסה ל-python -m mypackage, כפי שההערה שלו אומרת. הוא לרוב רק מייבא וקורא ל-core.main, ושומר לוגיקה ניתנת לבדיקה ב-core." },
      { en: "Line 10: tests/ sits outside src, beside the package rather than inside it, so tests are not shipped to end users and must import the installed package like a user would.", he: "שורה 10: התיקייה tests/ יושבת מחוץ ל-src, לצד החבילה ולא בתוכה, כך שבדיקות לא נשלחות למשתמשי קצה וחייבות לייבא את החבילה המותקנת כמו משתמש." },
      { en: "Line 11: test_core.py follows the test_*.py discovery naming from the pytest lesson and tests core.py.", he: "שורה 11: הקובץ test_core.py עוקב אחרי שיום הגילוי test_*.py משיעור pytest ובודק את core.py." },
      { en: "Line 13: The comment # pyproject.toml starts the second block: the contents of that file, shown as comments so the lesson stays one code block.", he: "שורה 13: ההערה # pyproject.toml מתחילה את הבלוק השני: תוכן הקובץ הזה, מוצג כהערות כדי שהשיעור יישאר בלוק קוד אחד." },
      { en: "Line 14: [build-system] opens the section telling pip how to build the package. Section headers in TOML are the bracketed lines.", he: "שורה 14: הכותרת [build-system] פותחת את הסעיף שאומר ל-pip איך לבנות את החבילה. כותרות סעיף ב-TOML הן השורות בסוגריים מרובעים." },
      { en: "Line 15: requires = [\"hatchling\"] lists what must be installed before building, here the hatchling backend itself. pip creates an isolated build environment with exactly this.", he: "שורה 15: השורה requires = [\"hatchling\"] רושמת מה חייב להיות מותקן לפני בנייה, כאן backend ה-hatchling עצמו. הכלי pip יוצר סביבת בנייה מבודדת עם בדיוק זה." },
      { en: "Line 16: build-backend = \"hatchling.build\" names the exact entry point pip calls to build. Declaring both lines makes builds reproducible on any machine instead of depending on pip guesses.", he: "שורה 16: השורה build-backend = \"hatchling.build\" נותנת שם לנקודת הכניסה המדויקת ש-pip קורא לה לבנייה. הצהרת שתי השורות הופכת בנייות לניתנות לשחזור בכל מחשב במקום תלות בניחושי pip." },
      { en: "Line 18: [project] opens the metadata section: identity and requirements of the package itself.", he: "שורה 18: הכותרת [project] פותחת את סעיף המטא-נתונים: זהות ודרישות החבילה עצמה." },
      { en: "Line 19: name = \"mypackage\" is the distribution name users pip install. It usually matches the import package folder on line 6, and must be unique on PyPI if published.", he: "שורה 19: השורה name = \"mypackage\" היא שם ההפצה שמשתמשים מתקינים עם pip. הוא לרוב תואם את תיקיית חבילת הייבוא בשורה 6, וחייב להיות ייחודי ב-PyPI אם מפרסמים." },
      { en: "Line 20: version = \"0.1.0\" is the release version. Every published upload needs a new, higher version; pip uses it to decide upgrades.", he: "שורה 20: השורה version = \"0.1.0\" היא גרסת השחרור. כל העלאה מפורסמת צריכה גרסה חדשה וגבוהה יותר; pip משתמש בה להחלטת שדרוגים." },
      { en: "Line 21: requires-python = \">=3.11\" declares the supported Python versions, so pip refuses installation on too old a Python with a clear message instead of mysterious syntax errors.", he: "שורה 21: השורה requires-python = \">=3.11\" מצהירה את גרסאות Python הנתמכות, כך ש-pip מסרב התקנה על Python ישן מדי עם הודעה ברורה במקום שגיאות תחביר מסתוריות." },
      { en: "Line 22: dependencies = [\"httpx>=0.27\"] lists runtime dependencies with a version floor: httpx at least 0.27. pip installs these automatically alongside your package; anything not listed here will be missing on a user's machine.", he: "שורה 22: השורה dependencies = [\"httpx>=0.27\"] רושמת תלויות זמן ריצה עם רצפת גרסה: httpx לפחות 0.27. הכלי pip מתקין אלה אוטומטית לצד החבילה שלכם; כל דבר שלא רשום כאן יהיה חסר במחשב משתמש." },
      { en: "Line 24: [project.optional-dependencies] opens the extras section: named optional dependency groups installed only when requested.", he: "שורה 24: הכותרת [project.optional-dependencies] פותחת את סעיף התוספות: קבוצות תלויות אופציונליות עם שם המותקנות רק כשמבקשים." },
      { en: "Line 25: dev = [\"pytest\", \"mypy\", \"ruff\"] defines the dev extra: test runner, type checker and linter, a tool that flags style and likely bug patterns. End users never install these; contributors get them in one command on line 32.", he: "שורה 25: השורה dev = [\"pytest\", \"mypy\", \"ruff\"] מגדירה את תוספת dev: מריץ בדיקות, בודק טיפוסים ו-linter, כלי שמסמן סגנון ותבניות באג סבירות. משתמשי קצה אף פעם לא מתקינים אלה; תורמים מקבלים אותם בפקודה אחת בשורה 32." },
      { en: "Line 27: [project.scripts] opens the console commands section: each entry becomes an executable command after installation.", he: "שורה 27: הכותרת [project.scripts] פותחת את סעיף פקודות הקונסול: כל רשומה הופכת לפקודה ניתנת להרצה אחרי התקנה." },
      { en: "Line 28: mypackage = \"mypackage.core:main\" maps the command mypackage to the function main inside mypackage/core.py: module path, colon, function name. After installation the command exists on PATH like any system tool.", he: "שורה 28: השורה mypackage = \"mypackage.core:main\" ממפה את הפקודה mypackage לפונקציה main בתוך mypackage/core.py: נתיב מודול, נקודתיים, שם פונקציה. אחרי התקנה הפקודה קיימת ב-PATH כמו כל כלי מערכת." },
      { en: "Line 30: The comment # Daily commands starts the third block: the workflow you actually type each day.", he: "שורה 30: ההערה # Daily commands מתחילה את הבלוק השלישי: זרימת העבודה שבאמת מקלידים כל יום." },
      { en: "Line 31: python -m venv .venv creates the isolated virtual environment in a .venv folder. You activate it once per terminal, then every pip install lands inside it, not system wide.", he: "שורה 31: הפקודה python -m venv .venv יוצרת את הסביבה הוירטואלית המבודדת בתיקיית .venv. מפעילים אותה פעם אחת לכל טרמינל, ואז כל pip install נוחת בתוכה, לא בכל המערכת." },
      { en: "Line 32: pip install -e \".[dev]\" installs the package from the current folder, dot, in editable mode, -e, plus the dev extra from line 25. Editable links the install to src, so editing core.py takes effect immediately with no reinstall.", he: "שורה 32: הפקודה pip install -e \".[dev]\" מתקינה את החבילה מהתיקייה הנוכחית, נקודה, במצב editable, הדגל -e, ועוד תוספת dev משורה 25. המצב editable מקשר את ההתקנה ל-src, כך שעריכת core.py חלה מיד בלי התקנה מחדש." },
      { en: "Line 33: pytest && mypy src && ruff check . is the quality gate: tests, then type checking, then linting, chained with && so each runs only if the previous passed. Running all three before committing catches behavior, type and style problems while they are cheap.", he: "שורה 33: הפקודה pytest && mypy src && ruff check . היא שער האיכות: בדיקות, ואז בדיקת טיפוסים, ואז lint, משורשרים עם && כך שכל אחד רץ רק אם הקודם עבר. הרצת שלושתם לפני commit תופסת בעיות התנהגות, טיפוסים וסגנון בזמן שהן זולות." },
      { en: "Trace a new contributor's first day: they clone myproject, run line 31 to create .venv, activate it, run line 32, which reads pyproject.toml, installs httpx plus pytest, mypy and ruff, and links src/mypackage into the environment. Now import mypackage works from any folder, the mypackage command exists, and line 33 verifies everything. Without the packaging, each of those steps would be manual guesswork about folders and versions.", he: "מעקב אחרי היום הראשון של תורם חדש: הם משכפלים את myproject, מריצים שורה 31 ליצירת .venv, מפעילים אותה, מריצים שורה 32, שקוראת את pyproject.toml, מתקינה httpx ועוד pytest, mypy ו-ruff, ומקשרת את src/mypackage לתוך הסביבה. עכשיו import mypackage עובד מכל תיקייה, פקודת mypackage קיימת, ושורה 33 מאמתת הכול. בלי האריזה, כל אחד מהצעדים האלה היה ניחוש ידני על תיקיות וגרסאות." },
    ],
    exercise: {
      en: "Turn one of your scripts into a package: src layout, pyproject.toml, a console entry point, and at least three tests. Install it editable and run it from another directory to prove the packaging works.",
      he: "הפכו אחד מהסקריפטים שלכם לחבילה: מבנה src, קובץ pyproject.toml, נקודת כניסה לקונסול, ולפחות שלוש בדיקות. התקינו במצב editable והריצו מתיקייה אחרת כדי להוכיח שהאריזה עובדת."
    }
  }
];

export const gettingStarted: GettingStarted[] = [
  {
    langId: "html",
    install: [
      { en: "Nothing to install: every browser already runs HTML.", he: "אין מה להתקין: כל דפדפן כבר מריץ HTML." },
      { en: "Install a code editor such as VS Code for highlighting and Emmet shortcuts.", he: "התקינו עורך קוד כמו VS Code להדגשת תחביר וקיצורי Emmet." },
      { en: "Optional: add the Live Server extension to auto-refresh the page on save.", he: "אופציונלי: הוסיפו את תוסף Live Server לרענון אוטומטי של הדף בשמירה." }
    ],
    firstProgram: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>I just built a web page.</p>
</body>
</html>`,
    runCommand: "Save as index.html and open it in your browser (double-click the file)",
    notes: [
      { en: "The file must end with .html so the browser treats it as a page.", he: "הקובץ חייב להסתיים ב-.html כדי שהדפדפן יתייחס אליו כדף." },
      { en: "Use lang=\"he\" dir=\"rtl\" on the html tag for Hebrew pages.", he: "השתמשו ב-lang=\"he\" וב-dir=\"rtl\" בתגית html לדפים בעברית." },
      { en: "Validate your markup with the W3C validator when something looks off.", he: "בדקו את הקוד עם המאמת של W3C כשמשהו נראה לא תקין." }
    ]
  },
  {
    langId: "css",
    install: [
      { en: "Nothing to install: CSS is built into every browser.", he: "אין מה להתקין: CSS מובנה בכל דפדפן." },
      { en: "Create a style.css file next to your index.html.", he: "צרו קובץ style.css ליד index.html שלכם." },
      { en: "Link it from the head of the HTML file.", he: "קשרו אותו מה-head של קובץ ה-HTML." }
    ],
    firstProgram: `/* style.css */
body {
  font-family: system-ui, sans-serif;
  background: #f5f5fa;
  color: #1a1a2e;
  margin: 2rem;
}
h1 { color: #e65923; }
p  { line-height: 1.6; }

/* in index.html, inside <head>: */
/* <link rel="stylesheet" href="style.css"> */`,
    runCommand: "Open index.html in the browser, then edit style.css and refresh (F5)",
    notes: [
      { en: "Open DevTools (F12) and inspect elements to see which rules apply and tweak them live.", he: "פתחו את כלי המפתחים (F12) ובדקו אלמנטים כדי לראות אילו כללים חלים ולשנות אותם חי." },
      { en: "Hard-refresh with Ctrl+Shift+R if the browser caches the old stylesheet.", he: "רעננו בכוח עם Ctrl+Shift+R אם הדפדפן שומר את גיליון הסגנונות הישן במטמון." },
      { en: "Prefer classes over ids for styling, they are reusable and easier to override.", he: "העדיפו מחלקות על מזהים לעיצוב, הן ניתנות לשימוש חוזר וקלות יותר לדריסה." }
    ]
  },
  {
    langId: "python",
    install: [
      { en: "Download Python 3.12 or newer from python.org.", he: "הורידו Python 3.12 או חדש יותר מ-python.org." },
      { en: "On Windows, tick \"Add python.exe to PATH\" during installation.", he: "ב-Windows, סמנו \"Add python.exe to PATH\" במהלך ההתקנה." },
      { en: "Verify with python --version (or python3 --version on macOS/Linux).", he: "אמתו עם python --version (או python3 --version ב-macOS ו-Linux)." },
      { en: "Create a virtual environment per project: python -m venv .venv", he: "צרו סביבה וירטואלית לכל פרויקט: python -m venv .venv" }
    ],
    firstProgram: `name = input("What is your name? ")
print(f"Hello, {name}!")
for i in range(1, 4):
    print(f"Counting: {i}")`,
    runCommand: "python hello.py",
    notes: [
      { en: "Indentation is part of the syntax, use 4 spaces consistently.", he: "הזחה היא חלק מהתחביר, השתמשו ב-4 רווחים בעקביות." },
      { en: "Install packages with pip install <name> inside the virtual environment.", he: "התקינו חבילות עם pip install <name> בתוך הסביבה הוירטואלית." },
      { en: "The interactive REPL (just run python) is great for quick experiments.", he: "ה-REPL האינטראקטיבי (פשוט הריצו python) מצוין לניסויים מהירים." }
    ]
  },
  {
    langId: "javascript",
    install: [
      { en: "For the browser: nothing to install, open DevTools console (F12) and type code.", he: "לדפדפן: אין מה להתקין, פתחו את קונסול כלי המפתחים (F12) והקלידו קוד." },
      { en: "For files and servers, install the Node.js LTS version from nodejs.org.", he: "לקבצים ולשרתים, התקינו את גרסת Node.js LTS מ-nodejs.org." },
      { en: "Verify with node --version and npm --version.", he: "אמתו עם node --version ו-npm --version." }
    ],
    firstProgram: `const name = "World";
console.log(\`Hello, \${name}!\`);
const squares = [1, 2, 3, 4].map(n => n * n);
console.log("Squares:", squares);`,
    runCommand: "node hello.js",
    notes: [
      { en: "Use const by default, let when the value changes, avoid var.", he: "השתמשו ב-const כברירת מחדל, let כשהערך משתנה, הימנעו מ-var." },
      { en: "Compare with === and !==, the double equals coerces types and surprises you.", he: "השוו עם === ו-!==, שוויון כפול ממיר טיפוסים ומפתיע." },
      { en: "npm install <package> adds libraries, they land in node_modules.", he: "הפקודה npm install <package> מוסיפה ספריות, הן נכנסות ל-node_modules." }
    ]
  },
  {
    langId: "java",
    install: [
      { en: "Install a JDK (21 LTS or newer) from adoptium.net (Eclipse Temurin).", he: "התקינו JDK (21 LTS או חדש יותר) מ-adoptium.net (Eclipse Temurin)." },
      { en: "Verify with java --version and javac --version.", he: "אמתו עם java --version ו-javac --version." },
      { en: "The public class name must match the file name exactly, including capitalization.", he: "שם המחלקה הציבורית חייב להתאים בדיוק לשם הקובץ, כולל אותיות גדולות וקטנות." }
    ],
    firstProgram: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        for (int i = 1; i <= 3; i++) {
            System.out.println("Counting: " + i);
        }
    }
}`,
    runCommand: "javac Hello.java && java Hello   (or simply: java Hello.java)",
    notes: [
      { en: "javac compiles to bytecode (.class), the JVM runs it on any operating system.", he: "javac מקמפל לבייטקוד (.class), וה-JVM מריץ אותו על כל מערכת הפעלה." },
      { en: "Since Java 11, java Hello.java compiles and runs in one step for single files.", he: "מאז Java 11, הפקודה java Hello.java מקמפלת ומריצה בצעד אחד לקבצים בודדים." },
      { en: "For real projects, use a build tool: Maven or Gradle.", he: "לפרויקטים אמיתיים, השתמשו בכלי בנייה: Maven או Gradle." }
    ]
  },
  {
    langId: "cpp",
    install: [
      { en: "Windows: install Visual Studio with the C++ workload, or MSYS2 with g++.", he: "Windows: התקינו Visual Studio עם עומס העבודה של C++, או MSYS2 עם g++." },
      { en: "macOS: run xcode-select --install to get clang++.", he: "macOS: הריצו xcode-select --install כדי לקבל את clang++." },
      { en: "Linux: sudo apt install g++ (Debian/Ubuntu) or your distro equivalent.", he: "Linux: sudo apt install g++ (Debian/Ubuntu) או המקבילה בהפצה שלכם." },
      { en: "Verify with g++ --version or clang++ --version.", he: "אמתו עם g++ --version או clang++ --version." }
    ],
    firstProgram: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "World";
    cout << "Hello, " << name << "!\\n";
    for (int i = 1; i <= 3; i++) {
        cout << "Counting: " << i << "\\n";
    }
    return 0;
}`,
    runCommand: "g++ -std=c++20 -Wall -Wextra -o hello hello.cpp && ./hello",
    notes: [
      { en: "Always compile with -Wall -Wextra, warnings catch real bugs early.", he: "תמיד קמפלו עם -Wall -Wextra, אזהרות תופסות באגים אמיתיים מוקדם." },
      { en: "Pick a standard explicitly, -std=c++20 unlocks ranges, concepts and format.", he: "בחרו תקן במפורש, -std=c++20 פותח ranges, concepts ו-format." },
      { en: "For projects beyond one file, learn CMake, it is the common build system.", he: "לפרויקטים מעבר לקובץ אחד, למדו CMake, זו מערכת הבנייה הנפוצה." }
    ]
  },
  {
    langId: "c",
    install: [
      { en: "Windows: install MSYS2 and its gcc package, or use WSL with Ubuntu.", he: "Windows: התקינו MSYS2 ואת חבילת gcc שלה, או השתמשו ב-WSL עם Ubuntu." },
      { en: "macOS: run xcode-select --install to get clang.", he: "macOS: הריצו xcode-select --install כדי לקבל את clang." },
      { en: "Linux: sudo apt install gcc (Debian/Ubuntu) or your distro equivalent.", he: "Linux: sudo apt install gcc (Debian/Ubuntu) או המקבילה בהפצה שלכם." },
      { en: "Verify with gcc --version.", he: "אמתו עם gcc --version." }
    ],
    firstProgram: `#include <stdio.h>

int main(void) {
    const char *name = "World";
    printf("Hello, %s!\\n", name);
    for (int i = 1; i <= 3; i++) {
        printf("Counting: %d\\n", i);
    }
    return 0;
}`,
    runCommand: "gcc -std=c17 -Wall -Wextra -o hello hello.c && ./hello",
    notes: [
      { en: "Compile with -Wall -Wextra and fix every warning, in C warnings are often bugs.", he: "קמפלו עם -Wall -Wextra ותקנו כל אזהרה, ב-C אזהרות הן לרוב באגים." },
      { en: "Add -g and use a debugger (gdb or lldb) instead of guessing with printf.", he: "הוסיפו -g והשתמשו בדיבאגר (gdb או lldb) במקום לנחש עם printf." },
      { en: "Run with -fsanitize=address,undefined during development to catch memory errors.", he: "הריצו עם -fsanitize=address,undefined בזמן פיתוח כדי לתפוס שגיאות זיכרון." }
    ]
  },
  {
    langId: "csharp",
    install: [
      { en: "Install the .NET SDK (8 LTS or newer) from dotnet.microsoft.com.", he: "התקינו את .NET SDK (8 LTS או חדש יותר) מ-dotnet.microsoft.com." },
      { en: "Verify with dotnet --version.", he: "אמתו עם dotnet --version." },
      { en: "Create a project: dotnet new console -n Hello, then cd Hello.", he: "צרו פרויקט: dotnet new console -n Hello, ואז cd Hello." }
    ],
    firstProgram: `using System;

class Program
{
    static void Main()
    {
        string name = "World";
        Console.WriteLine($"Hello, {name}!");
        for (int i = 1; i <= 3; i++)
        {
            Console.WriteLine($"Counting: {i}");
        }
    }
}`,
    runCommand: "dotnet run",
    notes: [
      { en: "Top-level statements let small programs skip the class and Main boilerplate.", he: "פקודות ברמה העליונה מאפשרות לתוכניות קטנות לדלג על תבנית המחלקה ו-Main." },
      { en: "Add libraries with dotnet add package <name> (NuGet).", he: "הוסיפו ספריות עם dotnet add package <name> (NuGet)." },
      { en: "C# runs on Windows, macOS and Linux through .NET, and also builds games in Unity.", he: "C# רץ על Windows, macOS ו-Linux דרך .NET, וגם בונה משחקים ב-Unity." }
    ]
  }
];
