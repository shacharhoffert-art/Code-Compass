import type { UniqueFeature } from "./learning";

export const advancedFeatures: UniqueFeature[] = [
  // HTML
  {
    langId: "html",
    title: { en: "ARIA accessibility in depth", he: "נגישות ARIA לעומק" },
    description: {
      en: "What it is. ARIA (Accessible Rich Internet Applications) is a set of extra HTML attributes that describe roles, names and states to assistive technology such as screen readers, which read the page aloud or in braille. Why it exists. Browsers build an accessibility tree, a simplified model of the page with each element's role (what it is), name (what it is called) and state (open, checked, current). Native elements fill this tree correctly for free: a button element is focusable, reacts to Enter and Space, and announces itself as a button. But HTML has no native element for every widget, for example a disclosure panel that expands, a tab strip, or a status message that appears without a page reload, and without ARIA a screen reader user hears only plain text with no hint that anything changed. How it works. aria-label gives an element an accessible name when its visible text is not enough, aria-current marks the item representing the current page, aria-expanded reports whether a controlled panel is open, aria-controls points by id to that panel, aria-labelledby names a region using another element's text, aria-hidden removes purely decorative content from the accessibility tree, and a live region (role=status with aria-live=polite) makes the screen reader announce text changes politely, after finishing what it is currently saying, without moving keyboard focus. The JavaScript must keep these attributes in sync with the visual state, because ARIA changes only what is announced, never behavior or appearance. Language-specific point. In HTML the first rule of ARIA is: do not use ARIA if a native element already does the job, because adding role=button to a div gives the announcement but none of the keyboard behavior, focus handling or disabled state, and you must rebuild all of it by hand. Use / avoid. Use ARIA for custom widgets, dynamic state and announcements; avoid it as decoration, never put aria-hidden on anything focusable, and never let aria-expanded disagree with what sighted users see. Walkthrough: Line 1 names the navigation landmark Main, so a screen reader user can jump straight to it; Line 3 marks Courses as the current page; Line 6 declares a real button that starts collapsed (aria-expanded=false) and controls the element with id panel; Line 9 starts that panel hidden and names it from the heading on Line 10; Lines 14-16 give an icon-only button the spoken name Close dialog while hiding the decorative svg drawing; Line 18 creates the empty live region; Lines 21-23 find the button and panel and listen for clicks; Line 24 reads the current hidden state into open, meaning the panel is about to open when hidden was true; Line 25 flips visibility; Line 26 writes the matching aria-expanded value as the string true or false; Lines 27-28 put Details opened or Details closed into the live region, which is announced without stealing focus.",
      he: "מה זה. ARIA (קיצור של Accessible Rich Internet Applications) הוא סט של מאפייני HTML נוספים שמתארים תפקידים, שמות ומצבים לטכנולוגיה מסייעת כמו קורא מסך, שקורא את הדף בקול או בברייל. למה זה קיים. הדפדפן בונה עץ נגישות, מודל מפושט של הדף שבו לכל אלמנט יש תפקיד (מה הוא), שם (איך קוראים לו) ומצב (פתוח, מסומן, נוכחי). אלמנטים טבעיים ממלאים את העץ הזה נכון בחינם: אלמנט button ניתן למיקוד במקלדת, מגיב ל-Enter ולרווח, ומכריז על עצמו ככפתור. אבל ל-HTML אין אלמנט טבעי לכל רכיב, למשל פאנל שנפתח ונסגר, שורת לשוניות, או הודעת סטטוס שמופיעה בלי טעינת דף מחדש, ובלי ARIA משתמש קורא מסך שומע רק טקסט רגיל בלי שום רמז שמשהו השתנה. איך זה עובד. aria-label נותן לאלמנט שם נגיש כשהטקסט הנראה לא מספיק, aria-current מסמן את הפריט שמייצג את הדף הנוכחי, aria-expanded מדווח אם פאנל נשלט פתוח, aria-controls מצביע לפי id לאותו פאנל, aria-labelledby נותן לאזור שם מתוך טקסט של אלמנט אחר, aria-hidden מסיר תוכן דקורטיבי בלבד מעץ הנגישות, ואזור חי (role=status עם aria-live=polite) גורם לקורא המסך להכריז על שינויי טקסט בנימוס, אחרי שיסיים את מה שהוא אומר כרגע, בלי להזיז את מיקוד המקלדת. ה-JavaScript חייב לשמור את המאפיינים האלה מסונכרנים עם המצב החזותי, כי ARIA משנה רק את מה שמוכרז, לעולם לא התנהגות או מראה. הייחוד בשפה. ב-HTML הכלל הראשון של ARIA הוא: לא משתמשים ב-ARIA אם אלמנט טבעי כבר עושה את העבודה, כי הוספת role=button ל-div נותנת את ההכרזה אבל שום התנהגות מקלדת, ניהול מיקוד או מצב מושבת, ואת כל אלה צריך לבנות ידנית. מתי כן ומתי לא. כן לרכיבים מותאמים, למצב דינמי ולהכרזות; לא כקישוט, לעולם לא שמים aria-hidden על משהו שניתן להגיע אליו במקלדת, ולעולם לא נותנים ל-aria-expanded לסתור את מה שמשתמשים רואים. מעקב בקוד: שורה 1 נותנת לאזור הניווט את השם Main, כדי שמשתמש קורא מסך יוכל לקפוץ ישר אליו; שורה 3 מסמנת את Courses כדף הנוכחי; שורה 6 מצהירה על כפתור אמיתי שמתחיל סגור (aria-expanded=false) ושולט באלמנט עם id בשם panel; שורה 9 מתחילה את הפאנל מוסתר ונותנת לו שם מהכותרת בשורה 10; שורות 14-16 נותנות לכפתור שמכיל רק אייקון את השם המדובר Close dialog ומסתירות את ציור ה-svg הדקורטיבי; שורה 18 יוצרת את האזור החי הריק; שורות 21-23 מוצאות את הכפתור והפאנל ומאזינות ללחיצות; שורה 24 קוראת את מצב ההסתרה הנוכחי לתוך open, כלומר הפאנל עומד להיפתח כש-hidden היה true; שורה 25 הופכת את הנראות; שורה 26 כותבת את ערך aria-expanded התואם כמחרוזת true או false; שורות 27-28 שמות Details opened או Details closed באזור החי, וזה מוכרז בלי לגנוב מיקוד."
    },
    code: `<nav aria-label="Main">
  <a href="/">Home</a>
  <a href="/courses" aria-current="page">Courses</a>
</nav>

<button id="toggle" aria-expanded="false" aria-controls="panel">
  Show details
</button>
<section id="panel" aria-labelledby="panel-title" hidden>
  <h2 id="panel-title">Course details</h2>
  <p>Starts on Sunday, 12 lessons.</p>
</section>

<button aria-label="Close dialog">
  <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14"/></svg>
</button>

<p role="status" aria-live="polite" id="status"></p>

<script>
  const btn = document.getElementById("toggle");
  const panel = document.getElementById("panel");
  btn.addEventListener("click", () => {
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    document.getElementById("status").textContent =
      open ? "Details opened" : "Details closed";
  });
</script>`
  },
  {
    langId: "html",
    title: { en: "Web Components and shadow DOM", he: "Web Components ו-shadow DOM" },
    description: {
      en: "What it is. Web Components is the browser's built-in component system, made of three pieces: custom elements (new HTML tags you define, like user-card), shadow DOM (a private inner tree attached to an element), and slots (holes in that inner tree where the page's own children appear). Why it exists. Without it, a reusable widget in plain HTML is copy-pasted markup plus global CSS classes that can clash with the page, and every framework invents its own component model that does not work inside another framework. A custom element packages markup, behavior and styles into one tag that works in any page, with or without a framework. How it works. You write a class extending HTMLElement, the base class of all elements, and register it under a tag name that must contain a hyphen, so it can never collide with future built-in tags. connectedCallback runs each time the element enters the page. attachShadow creates the shadow tree; styles inside it apply only there, page styles do not leak in, and the only deliberate openings are inherited properties such as CSS variables, the :host selector that styles the outer element from inside, and slots that project light-DOM children (the normal children written in the page) into chosen places. Language-specific point. This is native HTML and JavaScript, no build step or library, but shadow DOM is encapsulation, not security: with mode open, page JavaScript can still reach in through element.shadowRoot, and form controls inside a shadow tree do not automatically submit with an outer form. Use / avoid. Use it for design-system widgets shared across pages or frameworks; avoid it for ordinary page content, where plain HTML is simpler, easier to style globally and better for search engines. Walkthrough: Lines 1-3 use the tag with a name attribute Dana and a child span assigned to the slot named role, with text Admin; Line 6 defines the class; Line 7 connectedCallback runs when the element is inserted; Line 8 returns early if a shadow root already exists, because attachShadow may be called only once and the callback can run again if the element is moved; Line 9 creates the open shadow tree; Lines 10-19 build its HTML as one string: Line 12 styles :host, the user-card element itself, as a block; Line 13 styles the inner card box; Line 14 colors the heading with the page's --brand variable if set, otherwise the orange fallback, showing that CSS variables cross the boundary; Line 17 leaves an empty heading; Line 18 declares the role slot with fallback text Member, shown only if the page provides no role child, but here Admin is projected in; Line 20 fills the heading from the name attribute, defaulting to Guest, using textContent so the value can never inject markup; Line 23 registers the class under the tag name user-card, after which the browser upgrades the element on Lines 1-3 and runs the callback.",
      he: "מה זה. Web Components היא מערכת הרכיבים המובנית של הדפדפן, והיא מורכבת משלושה חלקים: אלמנטים מותאמים (תגיות HTML חדשות שאתם מגדירים, כמו user-card), shadow DOM (עץ פנימי פרטי שמחובר לאלמנט), ו-slots (חורים בעץ הפנימי שבהם מופיעים הילדים שהדף עצמו כתב). למה זה קיים. בלי זה, רכיב לשימוש חוזר ב-HTML רגיל הוא מבנה מועתק-מודבק ועוד מחלקות CSS גלובליות שיכולות להתנגש עם הדף, וכל מסגרת ממציאה מודל רכיבים משלה שלא עובד בתוך מסגרת אחרת. אלמנט מותאם אורז מבנה, התנהגות ועיצוב לתגית אחת שעובדת בכל דף, עם מסגרת או בלעדיה. איך זה עובד. כותבים מחלקה שיורשת מ-HTMLElement, מחלקת הבסיס של כל האלמנטים, ורושמים אותה בשם תגית שחייב להכיל מקף, כדי שלעולם לא יתנגש בתגיות מובנות עתידיות. connectedCallback רצה בכל פעם שהאלמנט נכנס לדף. attachShadow יוצר את עץ הצל; סגנונות בתוכו חלים רק שם, סגנונות הדף לא דולפים פנימה, והפתחים המכוונים היחידים הם מאפיינים שעוברים בירושה כמו משתני CSS, הסלקטור :host שמעצב את האלמנט החיצוני מבפנים, ו-slots שמשליכים ילדי DOM רגיל (הילדים הרגילים שכתובים בדף) למקומות נבחרים. הייחוד בשפה. זה HTML ו-JavaScript טבעיים, בלי שלב בנייה ובלי ספרייה, אבל shadow DOM הוא כימוס, לא אבטחה: במצב open, JavaScript של הדף עדיין יכול להגיע פנימה דרך element.shadowRoot, ופקדי טופס בתוך עץ צל לא נשלחים אוטומטית עם טופס חיצוני. מתי כן ומתי לא. כן לרכיבי מערכת עיצוב שמשותפים בין דפים או מסגרות; לא לתוכן דף רגיל, שם HTML פשוט קל יותר, קל יותר לעיצוב גלובלי וטוב יותר למנועי חיפוש. מעקב בקוד: שורות 1-3 משתמשות בתגית עם מאפיין name בשם Dana וילד span שמשויך ל-slot בשם role, עם הטקסט Admin; שורה 6 מגדירה את המחלקה; שורה 7, connectedCallback, רצה כשהאלמנט מוכנס לדף; שורה 8 חוזרת מוקדם אם כבר יש שורש צל, כי attachShadow מותר לקרוא רק פעם אחת והקריאה החוזרת יכולה לקרות אם האלמנט מוזז; שורה 9 יוצרת את עץ הצל הפתוח; שורות 10-19 בונות את ה-HTML שלו כמחרוזת אחת: שורה 12 מעצבת את :host, אלמנט ה-user-card עצמו, כבלוק; שורה 13 מעצבת את קופסת הכרטיס הפנימית; שורה 14 צובעת את הכותרת במשתנה --brand של הדף אם הוגדר, אחרת בכתום החלופי, וזה מראה שמשתני CSS חוצים את הגבול; שורה 17 משאירה כותרת ריקה; שורה 18 מצהירה על slot ה-role עם טקסט חלופי Member, שמוצג רק אם הדף לא סיפק ילד role, אבל כאן Admin מושלך פנימה; שורה 20 ממלאת את הכותרת ממאפיין name, עם Guest כברירת מחדל, בעזרת textContent כך שהערך לעולם לא יכול להזריק מבנה; שורה 23 רושמת את המחלקה בשם התגית user-card, ולאחר מכן הדפדפן משדרג את האלמנט בשורות 1-3 ומריץ את הקריאה החוזרת."
    },
    code: `<user-card name="Dana">
  <span slot="role">Admin</span>
</user-card>

<script>
class UserCard extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return; // attachShadow may run only once
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML =
      "<style>" +
      "  :host { display: block; font-family: sans-serif; }" +
      "  .card { border: 1px solid #ccc; border-radius: 12px; padding: 1rem; }" +
      "  h3 { margin: 0; color: var(--brand, #e65923); }" +
      "</style>" +
      "<div class='card'>" +
      "  <h3></h3>" +
      "  <slot name='role'>Member</slot>" + // fallback if no role given
      "</div>";
    root.querySelector("h3").textContent = this.getAttribute("name") ?? "Guest";
  }
}
customElements.define("user-card", UserCard);
</script>`
  },
  {
    langId: "html",
    title: { en: "Loading performance: lazy, responsive images, preload", he: "ביצועי טעינה: lazy, תמונות רספונסיביות ו-preload" },
    description: {
      en: "What it is. This topic is about telling the browser, in plain HTML, which image files matter most and which can wait, so the page becomes usable sooner and downloads fewer bytes. Four ideas combine: responsive images (offering several sizes of one picture and letting the browser pick), lazy loading (deferring off-screen images until the user scrolls near them), preload (fetching one critical file early, before the browser would discover it), and reserving space with width and height so text does not jump when images arrive. Why it exists. A phone on a slow connection should not download a 1200-pixel desktop hero image, images below the fold (the part of the page visible before scrolling) should not compete with the headline, and layout shift, where content jumps as images load, makes users tap the wrong thing. The hero image usually decides Largest Contentful Paint, the moment the biggest visible element renders, a key speed metric. How it works. srcset lists candidate files with their true widths (600w means 600 pixels wide), sizes tells the browser how wide the image will be displayed at each viewport width, and the browser combines that with screen density to choose a file. loading=lazy defers, fetchpriority=high promotes, decoding=async lets image decoding happen off the main thread, and a picture element offers different formats (AVIF, then WebP, then JPEG) so each browser takes the smallest format it understands. Language-specific point. All of this is declarative HTML: no JavaScript, and the browser can act before any script runs, which is exactly why it beats loading images from code. Use / avoid. Preload only the one hero image and never lazy-load it, because lazy plus preload cancel each other and delay the most important paint; preload everything and you have prioritized nothing. Walkthrough: Lines 3-5 preload the hero image in the head, repeating the same srcset and sizes as imagesrcset and imagesizes so the preloaded file matches the one the img will later choose, otherwise the browser downloads twice; Line 6 preconnects to the CDN, opening the network connection early so the first real request skips DNS and TLS setup; Line 9-13 is the hero img itself: src is the fallback, srcset and sizes let a narrow phone take hero-600 while a wide screen takes hero-1200, width and height reserve a 1200 by 675 box before the file arrives, fetchpriority=high puts it first in the download queue, and alt describes it for screen readers; Lines 15-20 show a below-the-fold team photo: the browser tries AVIF on Line 16, then WebP on Line 17, then the JPEG img on Line 18, which also carries the reserved size, lazy loading and async decoding.",
      he: "מה זה. הנושא הזה הוא איך אומרים לדפדפן, ב-HTML רגיל, אילו קבצי תמונה חשובים ביותר ואילו יכולים לחכות, כדי שהדף יהפוך לשמיש מהר יותר ויוריד פחות בייטים. ארבעה רעיונות מתחברים: תמונות רספונסיביות (מציעים כמה גדלים של אותה תמונה ונותנים לדפדפן לבחור), טעינה עצלה (דוחים תמונות מחוץ למסך עד שהמשתמש גולל קרוב אליהן), preload (מביאים קובץ קריטי אחד מוקדם, לפני שהדפדפן היה מגלה אותו), ושמירת מקום בעזרת width ו-height כדי שטקסט לא יקפוץ כשהתמונות מגיעות. למה זה קיים. טלפון בחיבור איטי לא צריך להוריד תמונת hero למחשב ברוחב 1200 פיקסלים, תמונות מתחת לקפל (החלק של הדף שנראה לפני גלילה) לא צריכות להתחרות בכותרת, וקפיצת פריסה, שבה תוכן קופץ כשתמונות נטענות, גורמת למשתמשים ללחוץ על הדבר הלא נכון. תמונת ה-hero בדרך כלל קובעת את Largest Contentful Paint, הרגע שבו האלמנט הנראה הגדול ביותר מצויר, מדד מהירות מרכזי. איך זה עובד. srcset מונה קבצים מועמדים עם הרוחבים האמיתיים שלהם (600w פירושו רוחב 600 פיקסלים), sizes אומר לדפדפן כמה רחבה התמונה תוצג בכל רוחב חלון, והדפדפן משלב את זה עם צפיפות המסך כדי לבחור קובץ. loading=lazy דוחה, fetchpriority=high מקדם, decoding=async מאפשר לפענוח התמונה לקרות מחוץ לחוט הראשי, ואלמנט picture מציע פורמטים שונים (AVIF, אחר כך WebP, אחר כך JPEG) כך שכל דפדפן לוקח את הפורמט הקטן ביותר שהוא מבין. הייחוד בשפה. הכול HTML הצהרתי: בלי JavaScript, והדפדפן יכול לפעול לפני שסקריפט כלשהו רץ, וזו בדיוק הסיבה שזה מנצח טעינת תמונות מקוד. מתי כן ומתי לא. עושים preload רק לתמונת ה-hero האחת ולעולם לא טוענים אותה בעצלות, כי עצלות ו-preload מבטלים זה את זה ומעכבים את הציור החשוב ביותר; preload להכול פירושו שלא תעדפתם כלום. מעקב בקוד: שורות 3-5 עושות preload לתמונת ה-hero בתוך ה-head, וחוזרות על אותם srcset ו-sizes בתור imagesrcset ו-imagesizes כדי שהקובץ שנטען מראש יתאים לזה שה-img יבחר אחר כך, אחרת הדפדפן מוריד פעמיים; שורה 6 עושה preconnect ל-CDN, פותחת את חיבור הרשת מוקדם כך שהבקשה האמיתית הראשונה מדלגת על הכנת DNS ו-TLS; שורות 9-13 הן ה-img של ה-hero עצמו: src הוא החלופה, srcset ו-sizes מאפשרים לטלפון צר לקחת hero-600 ולמסך רחב לקחת hero-1200, width ו-height שומרים קופסה של 1200 על 675 לפני שהקובץ מגיע, fetchpriority=high שם אותו ראשון בתור ההורדות, ו-alt מתאר אותו לקוראי מסך; שורות 15-20 מראות תמונת צוות מתחת לקפל: הדפדפן מנסה AVIF בשורה 16, אחר כך WebP בשורה 17, אחר כך את ה-img בפורמט JPEG בשורה 18, שגם נושא את הגודל השמור, הטעינה העצלה והפענוח האסינכרוני."
    },
    code: `<head>
  <!-- Only the LCP hero image gets preload + high priority -->
  <link rel="preload" as="image" href="hero-1200.webp"
        imagesrcset="hero-600.webp 600w, hero-1200.webp 1200w"
        imagesizes="(max-width: 700px) 100vw, 1200px">
  <link rel="preconnect" href="https://cdn.example.com">
</head>
<body>
  <img src="hero-1200.webp"
       srcset="hero-600.webp 600w, hero-1200.webp 1200w"
       sizes="(max-width: 700px) 100vw, 1200px"
       width="1200" height="675" fetchpriority="high"
       alt="Students coding together">

  <picture>
    <source type="image/avif" srcset="team.avif">
    <source type="image/webp" srcset="team.webp">
    <img src="team.jpg" width="800" height="533"
         loading="lazy" decoding="async" alt="Our team">
  </picture>
</body>`
  },
  // CSS
  {
    langId: "css",
    title: { en: "Container queries in depth", he: "שאילתות קונטיינר לעומק" },
    description: {
      en: "What it is. A container query is a CSS rule that applies based on the size of an element's own containing box, instead of the size of the browser window. Why it exists. The classic tool, a media query, reacts to the viewport (the visible window area), so a card component cannot know whether it was placed in a narrow sidebar or a wide main column on the same large screen; designers end up writing page-specific overrides for every placement. Without container queries, a truly reusable component that adapts wherever it lands is almost impossible in pure CSS. How it works. First you mark an ancestor as a container with container-type: inline-size, meaning its width (the inline axis, horizontal in Hebrew and English) is what queries measure, and optionally give it a container-name so nested containers can be told apart. Then @container card (min-width: 480px) applies its inner rules only when that named container is at least 480 pixels wide, and the rules style descendants of the container, never the container itself. Language-specific point. CSS gains component-level responsiveness: the same card markup renders stacked in a 300-pixel sidebar and side-by-side in a 700-pixel column, with zero JavaScript measuring anything. One cost to know: container-type: inline-size applies containment, a promise that the box's width does not depend on its contents, so the container can no longer shrink-wrap its content on that axis. Use / avoid. Use container queries for reusable components like cards, widgets and panels; keep media queries for page-level layout such as collapsing the whole navigation on a phone, and avoid making the element you want to style its own container, which cannot work. Walkthrough: Line 1 turns every .card-wrap into a named container called card, measuring its inline size; Line 3 is the base card layout, a one-column grid with gaps and padding, used when space is narrow; Line 5 opens the container query: when the nearest ancestor container named card is at least 480 pixels wide, the rules inside apply; Line 6 switches the card to two columns, a fixed 160-pixel column (for an image) and a flexible 1fr column for text; Line 7 enlarges the heading inside wide cards only; Line 8 closes the query, so below 480 pixels only the base rules from Line 3 apply. Resize the sidebar, not the window, and the card still adapts: that is the whole point.",
      he: "מה זה. שאילתת קונטיינר היא כלל CSS שחל לפי גודל הקופסה שמכילה את האלמנט עצמו, במקום לפי גודל חלון הדפדפן. למה זה קיים. הכלי הקלאסי, שאילתת מדיה, מגיב ל-viewport (אזור החלון הנראה), כך שרכיב כרטיס לא יכול לדעת אם שמו אותו בסרגל צד צר או בעמודה ראשית רחבה על אותו מסך גדול; מעצבים מסיימים בכתיבת דריסות ספציפיות לכל מיקום. בלי שאילתות קונטיינר, רכיב שבאמת ניתן לשימוש חוזר ומסתגל בכל מקום ששמים אותו כמעט בלתי אפשרי ב-CSS טהור. איך זה עובד. קודם מסמנים אב כקונטיינר בעזרת container-type: inline-size, כלומר הרוחב שלו (ציר ה-inline, אופקי בעברית ובאנגלית) הוא מה שהשאילתות מודדות, ואופציונלית נותנים לו container-name כדי להבדיל בין קונטיינרים מקוננים. אחר כך @container card (min-width: 480px) מפעיל את הכללים הפנימיים רק כשאותו קונטיינר בעל שם רחב לפחות 480 פיקסלים, והכללים מעצבים צאצאים של הקונטיינר, לעולם לא את הקונטיינר עצמו. הייחוד בשפה. CSS מקבל רספונסיביות ברמת הרכיב: אותו מבנה כרטיס מצויר מוערם בסרגל צד של 300 פיקסלים וזה לצד זה בעמודה של 700 פיקסלים, עם אפס JavaScript שמודד משהו. עלות אחת לדעת: container-type: inline-size מפעיל containment, הבטחה שרוחב הקופסה לא תלוי בתוכן שלה, כך שהקונטיינר כבר לא יכול להתכווץ סביב תוכנו בציר הזה. מתי כן ומתי לא. כן לרכיבים לשימוש חוזר כמו כרטיסים, ווידג'טים ופאנלים; שומרים שאילתות מדיה לפריסת דף כמו קיפול הניווט כולו בטלפון, ונמנעים מלהפוך את האלמנט שרוצים לעצב לקונטיינר של עצמו, מה שלא יכול לעבוד. מעקב בקוד: שורה 1 הופכת כל .card-wrap לקונטיינר בעל שם card, שמודד את גודל ה-inline שלו; שורה 3 היא פריסת הכרטיס הבסיסית, גריד של עמודה אחת עם רווחים וריפוד, בשימוש כשצפוף; שורה 5 פותחת את שאילתת הקונטיינר: כשהקונטיינר האב הקרוב ביותר בשם card רחב לפחות 480 פיקסלים, הכללים בפנים חלים; שורה 6 מעבירה את הכרטיס לשתי עמודות, עמודה קבועה של 160 פיקסלים (לתמונה) ועמודה גמישה 1fr לטקסט; שורה 7 מגדילה את הכותרת רק בתוך כרטיסים רחבים; שורה 8 סוגרת את השאילתה, כך שמתחת ל-480 פיקסלים חלים רק כללי הבסיס משורה 3. משנים את רוחב סרגל הצד, לא את החלון, והכרטיס עדיין מסתגל: זו כל הנקודה."
    },
    code: `.card-wrap { container-type: inline-size; container-name: card; }

.card { display: grid; gap: 0.75rem; padding: 1rem; }

@container card (min-width: 480px) {
  .card { grid-template-columns: 160px 1fr; }
  .card h3 { font-size: 1.4rem; }
}`
  },
  {
    langId: "css",
    title: { en: ":has(): styling a parent by its children", he: ":has(): עיצוב אב לפי ילדיו" },
    description: {
      en: "What it is. :has() is a CSS selector that matches an element based on what is inside it or next to it. It is often called the parent selector, because for decades CSS could only style downward, from parent to child, never upward. Why it exists. Without :has(), styling a card differently when it contains an image, highlighting a label whose checkbox is ticked, or dimming a submit button while a form field is invalid all required JavaScript toggling classes, even though the information is already in the document. How it works. You write the element to style, then :has(...) with a relative selector inside: :has(> img) means has a direct child img, :has(input:checked) means has any descendant input that is currently checked, and :has(h2 + p) means has an h2 immediately followed by a paragraph. The match updates live as the document changes, for example the moment a checkbox is ticked or a field becomes invalid, with no script. Language-specific point. This is pure declarative CSS reacting to document state, but note the specificity rule: specificity is the weight CSS gives a selector when two rules conflict, and :has() contributes the specificity of its most specific argument, so form:has(input:invalid) is heavier than it looks and can surprise you when overriding it. Use / avoid. Use :has() for state-driven parent styling and structural variants; avoid enormous page-wide selectors like body:has(...) with complex arguments on huge documents, where every change forces the browser to recheck a lot, and do not use it to hide content that assistive technology still needs. Walkthrough: Line 1 sets the base card as a grid; Line 3 matches only cards that actually contain a direct img child and gives those, and only those, a two-column layout with a 160-pixel image column, while text-only cards stay one column; Line 5 matches a label that contains a checked input and bolds the whole label, so the chosen option stands out; Line 6 matches a form containing any invalid input and dims its submit button to half opacity as a visual hint, though real validation must still happen on submit; Line 7 matches an article that contains an h2 immediately followed by a paragraph, then styles that h2 with a smaller bottom margin, tightening the heading-to-text spacing only where that structure exists.",
      he: "מה זה. :has() הוא סלקטור CSS שמתאים אלמנט לפי מה שיש בתוכו או לידו. קוראים לו לעיתים סלקטור האב, כי במשך עשורים CSS יכול היה לעצב רק כלפי מטה, מאב לילד, לעולם לא כלפי מעלה. למה זה קיים. בלי :has(), עיצוב כרטיס אחרת כשהוא מכיל תמונה, הדגשת תווית שתיבת הסימון שלה מסומנת, או עמעום כפתור שליחה בזמן ששדה בטופס לא תקין, כולם דרשו JavaScript שמחליף מחלקות, אף על פי שהמידע כבר נמצא במסמך. איך זה עובד. כותבים את האלמנט שרוצים לעצב, ואחריו :has(...) עם סלקטור יחסי בפנים: :has(> img) פירושו יש לו ילד ישיר img, :has(input:checked) פירושו יש לו צאצא input שמסומן כרגע, ו-:has(h2 + p) פירושו יש לו h2 שמיד אחריו פסקה. ההתאמה מתעדכנת חי כשהמסמך משתנה, למשל ברגע שתיבה מסומנת או שדה הופך ללא תקין, בלי סקריפט. הייחוד בשפה. זה CSS הצהרתי טהור שמגיב למצב המסמך, אבל שימו לב לכלל ה-specificity: specificity הוא המשקל ש-CSS נותן לסלקטור כששני כללים מתנגשים, ו-:has() תורם את ה-specificity של הארגומנט הספציפי ביותר שלו, כך ש-form:has(input:invalid) כבד יותר ממה שהוא נראה ויכול להפתיע כשדורסים אותו. מתי כן ומתי לא. כן לעיצוב אב לפי מצב ולווריאציות מבניות; נמנעים מסלקטורים ענקיים על כל הדף כמו body:has(...) עם ארגומנטים מורכבים במסמכים ענקיים, שם כל שינוי מכריח את הדפדפן לבדוק מחדש הרבה, ולא משתמשים בו כדי להסתיר תוכן שטכנולוגיה מסייעת עדיין צריכה. מעקב בקוד: שורה 1 קובעת את הכרטיס הבסיסי כגריד; שורה 3 מתאימה רק כרטיסים שבאמת מכילים ילד img ישיר ונותנת להם, ורק להם, פריסת שתי עמודות עם עמודת תמונה של 160 פיקסלים, בעוד כרטיסי טקסט בלבד נשארים עמודה אחת; שורה 5 מתאימה תווית שמכילה input מסומן ומעבה את כל התווית, כך שהאפשרות הנבחרת בולטת; שורה 6 מתאימה טופס שמכיל input לא תקין כלשהו ומעמעמת את כפתור השליחה שלו לחצי אטימות כרמז חזותי, אף על פי שולידציה אמיתית עדיין חייבת לקרות בשליחה; שורה 7 מתאימה מאמר שמכיל h2 שמיד אחריו פסקה, ואז מעצבת את אותו h2 עם שוליים תחתונים קטנים יותר, ומצמידה את המרווח בין כותרת לטקסט רק היכן שהמבנה הזה קיים."
    },
    code: `.card { display: grid; gap: 0.75rem; padding: 1rem; }

.card:has(> img) { grid-template-columns: 160px 1fr; }

label:has(input:checked) { font-weight: 700; }
form:has(input:invalid) button[type="submit"] { opacity: 0.5; }
article:has(h2 + p) h2 { margin-bottom: 0.25rem; }`
  },
  {
    langId: "css",
    title: { en: "Advanced animations, transitions and reduced motion", he: "אנימציות ו-transitions מתקדמות ו-prefers-reduced-motion" },
    description: {
      en: "What it is. A transition animates a property smoothly when its value changes, for example on hover; a keyframe animation runs a named sequence of states on its own schedule; and prefers-reduced-motion is a media query that detects when the user asked their operating system for less movement. Why it exists. Motion explains change and makes interfaces feel alive, but animating the wrong properties makes pages stutter, and large movement can cause real dizziness or nausea for people with vestibular disorders, so respecting their setting is an accessibility requirement, not a nicety. How it works. The browser renders in stages: layout computes sizes and positions, paint draws pixels, and the compositor assembles layers on the GPU (the graphics processor). transform (move, scale, rotate) and opacity can be handled by the compositor alone, so they stay smooth; animating width, top or margin forces layout and paint again on every frame. A transition lists exact properties and duration; keyframes define from and to states; fill-mode both applies the first keyframe during any delay and keeps the last after finishing, preventing flashes; staggered delays make a row of cards arrive one after another. Language-specific point. In CSS all of this is declarative and runs even while JavaScript is busy, but CSS cannot know the user's motion preference unless you write the reduced-motion block yourself. Use / avoid. Animate transform and opacity, name properties explicitly instead of transition: all, keep durations short, and always ship the reduced-motion override; avoid infinite decorative movement and never make essential information available only through animation. Walkthrough: Lines 1-3 declare that transform and box-shadow changes on a card animate over 0.25 seconds with an ease curve; Lines 4-7 are the hover and keyboard-focus state, lifting the card 4 pixels and deepening its shadow, and because of Lines 1-3 the change glides instead of snapping; Lines 9-12 define keyframes fade-up, from invisible and 16 pixels lower to fully visible in place; Line 13 plays it on every card for 0.45 seconds with fill-mode both; Lines 14-15 delay the second and third cards by 0.08 and 0.16 seconds for a stagger, and both keeps them at the invisible first frame during the delay; Lines 17-24 are the reduced-motion block: if the user prefers reduced motion, every animation and transition is cut to 0.01 milliseconds and runs once, and smooth scrolling is turned off, so content simply appears.",
      he: "מה זה. transition מנפיש מאפיין בצורה חלקה כשהערך שלו משתנה, למשל במעבר עכבר; אנימציית keyframes מריצה רצף מצבים בעל שם לפי לוח זמנים משלה; ו-prefers-reduced-motion היא שאילתת מדיה שמזהה כשהמשתמש ביקש ממערכת ההפעלה שלו פחות תנועה. למה זה קיים. תנועה מסבירה שינוי וגורמת לממשקים להרגיש חיים, אבל הנפשת המאפיינים הלא נכונים גורמת לדפים לגמגם, ותנועה גדולה יכולה לגרום לסחרחורת או בחילה אמיתיות לאנשים עם הפרעות שיווי משקל, כך שכיבוד ההגדרה שלהם הוא דרישת נגישות, לא נחמדות. איך זה עובד. הדפדפן מצייר בשלבים: layout מחשב גדלים ומיקומים, paint מצייר פיקסלים, וה-compositor מרכיב שכבות על ה-GPU (המעבד הגרפי). transform (הזזה, שינוי גודל, סיבוב) ו-opacity יכולים להיות מטופלים על ידי ה-compositor לבדו, כך שהם נשארים חלקים; הנפשת width, top או margin מכריחה layout ו-paint מחדש בכל פריים. transition מונה מאפיינים מדויקים ומשך; keyframes מגדירים מצבי התחלה וסוף; fill-mode both מפעיל את הפריים הראשון בזמן כל עיכוב ושומר את האחרון אחרי הסיום, ומונע הבהובים; עיכובים מדורגים גורמים לשורת כרטיסים להגיע אחד אחרי השני. הייחוד בשפה. ב-CSS כל זה הצהרתי ורץ גם בזמן ש-JavaScript עסוק, אבל CSS לא יכול לדעת את העדפת התנועה של המשתמש אלא אם כתבתם בעצמכם את בלוק התנועה המופחתת. מתי כן ומתי לא. מנפישים transform ו-opacity, מציינים מאפיינים במפורש במקום transition: all, שומרים משכים קצרים, ותמיד מספקים את דריסת התנועה המופחתת; נמנעים מתנועה דקורטיבית אינסופית ולעולם לא הופכים מידע חיוני לזמין רק דרך אנימציה. מעקב בקוד: שורות 1-3 מצהירות ששינויי transform ו-box-shadow בכרטיס מונפשים במשך 0.25 שניות עם עקומת ease; שורות 4-7 הן מצב מעבר העכבר ומיקוד המקלדת, שמרים את הכרטיס 4 פיקסלים ומעמיק את צילו, ובגלל שורות 1-3 השינוי גולש במקום לקפוץ; שורות 9-12 מגדירות keyframes בשם fade-up, מבלתי נראה ו-16 פיקסלים נמוך יותר לנראה לגמרי במקום; שורה 13 מנגנת אותו על כל כרטיס במשך 0.45 שניות עם fill-mode both; שורות 14-15 מעכבות את הכרטיס השני והשלישי ב-0.08 וב-0.16 שניות לדירוג, ו-both שומר אותם בפריים הראשון הבלתי נראה בזמן העיכוב; שורות 17-24 הן בלוק התנועה המופחתת: אם המשתמש מעדיף תנועה מופחתת, כל אנימציה ו-transition נחתכים ל-0.01 אלפיות שנייה ורצים פעם אחת, וגלילה חלקה מכובה, כך שתוכן פשוט מופיע."
    },
    code: `.card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.card:hover, .card:focus-visible {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgb(0 0 0 / 0.15);
}

@keyframes fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: none; }
}
.card { animation: fade-up 0.45s ease-out both; }
.card:nth-child(2) { animation-delay: 0.08s; }
.card:nth-child(3) { animation-delay: 0.16s; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`
  },
  {
    langId: "css",
    title: { en: "Cascade layers and advanced specificity", he: "שכבות cascade ו-specificity מתקדם" },
    description: {
      en: "What it is. The cascade is the set of rules CSS uses to decide which declaration wins when several target the same element and property. Cascade layers, written @layer, let you group styles into named layers and declare the order in which whole groups beat each other. Specificity is the weight of a single selector, roughly: ids outweigh classes, classes outweigh element names. Why it exists. In a large stylesheet, a utility class that must override a component often loses because the component selector is more specific, so developers add longer selectors or !important, and the stylesheet becomes an arms race nobody can predict. Layers replace that fight with one declared order. How it works. You list layer names once in winning order; later layers beat earlier ones regardless of selector specificity inside them. Two surprises define the feature: styles outside any layer beat all layered styles, and !important reverses layer order, so an important declaration in an early layer beats important ones in later layers. Related tools: :where(...) matches like its argument but adds zero specificity, perfect for easy-to-override defaults, while :is(...) and :has(...) take the specificity of their most specific argument. Language-specific point. This is CSS solving a CSS problem: order of groups first, then specificity within a group, then source order, so architecture, not selector length, decides. Use / avoid. Use layers to separate reset, base, components and utilities, and put third-party CSS into an early layer so your styles win; avoid sprinkling unlayered styles through a layered codebase, because they silently beat everything, and avoid !important inside layers unless you truly want the reversal. Walkthrough: Line 2 declares the order reset, then base, then components, then utilities, so utilities win over components; Lines 4-8 are the components layer: Line 5 styles .btn navy, and Line 7 adds rounded corners through :where(.btn) with zero specificity; Lines 10-12 are the utilities layer, where .bg-brand sets an orange background and beats the navy from Line 5 purely because utilities is a later layer, even though both selectors are single classes; Lines 14-16 define the reset layer last in the file but first in the declared order, so its margin removal is the weakest and loses to any component margin; Line 19 is unlayered, so its letter-spacing beats every layered rule for .btn; Line 22 styles h1 inside #hero or .banner, and because :is() takes the id's specificity, this rule is as heavy as an id selector even when it matches through .banner.",
      he: "מה זה. ה-cascade הוא סט הכללים ש-CSS משתמש בהם כדי להחליט איזו הצהרה מנצחת כשכמה הצהרות מכוונות לאותו אלמנט ולאותו מאפיין. שכבות cascade, שנכתבות @layer, מאפשרות לקבץ סגנונות לשכבות בעלות שם ולהצהיר על הסדר שבו קבוצות שלמות גוברות זו על זו. Specificity הוא המשקל של סלקטור יחיד, בערך: מזהים גוברים על מחלקות, מחלקות גוברות על שמות אלמנטים. למה זה קיים. בגיליון סגנונות גדול, מחלקת utility שחייבת לדרוס רכיב לעיתים קרובות מפסידה כי סלקטור הרכיב ספציפי יותר, אז מפתחים מוסיפים סלקטורים ארוכים יותר או !important, וגיליון הסגנונות הופך למרוץ חימוש שאף אחד לא יכול לחזות. שכבות מחליפות את הקרב הזה בסדר מוצהר אחד. איך זה עובד. מונים שמות שכבות פעם אחת בסדר מנצח; שכבות מאוחרות גוברות על מוקדמות בלי קשר ל-specificity של הסלקטורים בתוכן. שתי הפתעות מגדירות את התכונה: סגנונות מחוץ לכל שכבה גוברים על כל הסגנונות בשכבות, ו-!important הופך את סדר השכבות, כך שהצהרת important בשכבה מוקדמת גוברת על important בשכבות מאוחרות. כלים קשורים: :where(...) מתאים כמו הארגומנט שלו אבל מוסיף specificity אפס, מושלם לברירות מחדל שקל לדרוס, בעוד :is(...) ו-:has(...) מקבלים את ה-specificity של הארגומנט הספציפי ביותר שלהם. הייחוד בשפה. זה CSS שפותר בעיית CSS: קודם סדר קבוצות, אחר כך specificity בתוך קבוצה, אחר כך סדר מקור, כך שהארכיטקטורה, לא אורך הסלקטור, מחליטה. מתי כן ומתי לא. כן כדי להפריד reset, base, components ו-utilities, ושמים CSS של צד שלישי בשכבה מוקדמת כדי שהסגנונות שלכם ינצחו; נמנעים מפיזור סגנונות בלי שכבה בתוך בסיס קוד עם שכבות, כי הם גוברים בשקט על הכול, ונמנעים מ-!important בתוך שכבות אלא אם באמת רוצים את ההיפוך. מעקב בקוד: שורה 2 מצהירה על הסדר reset, אחר כך base, אחר כך components, אחר כך utilities, כך ש-utilities מנצחים את components; שורות 4-8 הן שכבת components: שורה 5 מעצבת את .btn בצבע כחול כהה, ושורה 7 מוסיפה פינות מעוגלות דרך :where(.btn) עם specificity אפס; שורות 10-12 הן שכבת utilities, שם .bg-brand קובע רקע כתום וגובר על הכחול הכהה משורה 5 רק כי utilities היא שכבה מאוחרת יותר, אף על פי ששני הסלקטורים הם מחלקות יחידות; שורות 14-16 מגדירות את שכבת reset אחרונה בקובץ אבל ראשונה בסדר המוצהר, כך שהסרת השוליים שלה היא החלשה ביותר ומפסידה לכל שוליים של רכיב; שורה 19 בלי שכבה, כך שמרווח האותיות שלה גובר על כל כלל בשכבה עבור .btn; שורה 22 מעצבת h1 בתוך #hero או .banner, ומכיוון ש-:is() מקבל את ה-specificity של המזהה, הכלל הזה כבד כמו סלקטור מזהה גם כשהוא מתאים דרך .banner."
    },
    code: `/* Declare the winning order once, up front */
@layer reset, base, components, utilities;

@layer components {
  .btn { background: navy; color: white; padding: 0.5rem 1rem; }
  /* :where() adds zero specificity, easy to override later */
  :where(.btn) { border-radius: 8px; }
}

@layer utilities {
  .bg-brand { background: #e65923; } /* beats .btn: later layer */
}

@layer reset {
  * { margin: 0; box-sizing: border-box; }
}

/* Unlayered CSS beats ALL layered CSS, even utilities */
.btn { letter-spacing: 0.02em; }

/* :is() takes the specificity of its most specific argument (#hero) */
:is(#hero, .banner) h1 { font-size: 2.5rem; }`
  },
  // JavaScript
  {
    langId: "javascript",
    title: { en: "Closures and scope in depth", he: "סגירות ו-scope לעומק" },
    description: {
      en: "What it is. Scope is the region of code where a name is visible. A closure is a function that remembers the variables from the scope where it was created, even after that scope finished running, because the function keeps a reference to those variables, called its captured environment. A binding is the connection between a name and its storage slot. Why it exists. Closures let you build private state, callbacks that remember context, and factory functions that produce customized functions, without classes or global variables. Without them, every callback would need its data passed in manually or stored somewhere global. How it works. When a function is created inside another scope, it captures bindings, not copies of values, so if the variable later changes, the closure sees the new value. That single fact explains the classic loop trap: var is function-scoped, so a var loop has one shared binding for the whole loop, and every closure created inside reads that same binding after the loop ends. let is block-scoped, and a let loop creates a fresh binding for each iteration, so each closure captures its own value. Language-specific point. JavaScript functions are values you can store in arrays and call later, and closures are how they carry their birthplace with them; this is also why event handlers and timers remember the right data. Use / avoid. Use let and const in loops, use closures for encapsulation and callbacks; avoid var in modern code, and remember a closure keeps captured data alive in memory as long as the function itself is reachable, which matters for large objects. Walkthrough: Line 1 creates an empty array withLet; Line 2 runs a let loop for i equals 0, 1, 2, pushing a small arrow function each time, and each function captures its own fresh i binding; Line 3 calls all three functions with map and prints 0, 1, 2, proving each remembered a different value; Line 5 creates withVar; Line 6 runs the same loop with var j, but all three functions capture the one shared j binding; the loop ends with j equal to 3, so Line 7 prints 3, 3, 3. Same code shape, different result, purely because of how the binding is scoped.",
      he: "מה זה. Scope הוא אזור הקוד שבו שם נראה. סגירה (closure) היא פונקציה שזוכרת את המשתנים מה-scope שבו נוצרה, גם אחרי שאותו scope סיים לרוץ, כי הפונקציה שומרת הפניה לאותם משתנים, שנקראת הסביבה הלכודה שלה. קישור (binding) הוא החיבור בין שם לתא האחסון שלו. למה זה קיים. סגירות מאפשרות לבנות מצב פרטי, קריאות חוזרות שזוכרות הקשר, ופונקציות מפעל שמייצרות פונקציות מותאמות, בלי מחלקות ובלי משתנים גלובליים. בלעדיהן, כל קריאה חוזרת הייתה צריכה את הנתונים שלה מועברים ידנית או שמורים איפשהו גלובלית. איך זה עובד. כשפונקציה נוצרת בתוך scope אחר, היא לוכדת קישורים, לא עותקים של ערכים, כך שאם המשתנה משתנה אחר כך, הסגירה רואה את הערך החדש. העובדה היחידה הזו מסבירה את מלכודת הלולאה הקלאסית: var הוא בעל scope של פונקציה, כך שללולאת var יש קישור משותף אחד לכל הלולאה, וכל סגירה שנוצרת בפנים קוראת את אותו קישור אחרי שהלולאה נגמרת. let הוא בעל scope של בלוק, ולולאת let יוצרת קישור חדש לכל סיבוב, כך שכל סגירה לוכדת את הערך שלה. הייחוד בשפה. פונקציות ב-JavaScript הן ערכים שאפשר לשמור במערכים ולקרוא להם אחר כך, וסגירות הן הדרך שבה הן נושאות את מקום הולדתן איתן; זו גם הסיבה שמטפלי אירועים וטיימרים זוכרים את הנתונים הנכונים. מתי כן ומתי לא. משתמשים ב-let וב-const בלולאות, ובסגירות לכימוס ולקריאות חוזרות; נמנעים מ-var בקוד מודרני, וזוכרים שסגירה משאירה נתונים לכודים חיים בזיכרון כל עוד הפונקציה עצמה נגישה, מה שחשוב לאובייקטים גדולים. מעקב בקוד: שורה 1 יוצרת מערך ריק withLet; שורה 2 מריצה לולאת let עבור i שווה 0, 1, 2, ודוחפת פונקציית חץ קטנה בכל פעם, וכל פונקציה לוכדת קישור i חדש משלה; שורה 3 קוראת לכל שלוש הפונקציות בעזרת map ומדפיסה 0, 1, 2, ומוכיחה שכל אחת זכרה ערך אחר; שורה 5 יוצרת את withVar; שורה 6 מריצה את אותה לולאה עם var j, אבל כל שלוש הפונקציות לוכדות את קישור j המשותף האחד; הלולאה נגמרת עם j שווה 3, כך ששורה 7 מדפיסה 3, 3, 3. אותה צורת קוד, תוצאה אחרת, רק בגלל איך הקישור מוגדר ב-scope."
    },
    code: `const withLet = [];
for (let i = 0; i < 3; i++) withLet.push(() => i);
console.log(withLet.map(f => f()));   // fresh binding per iteration

const withVar = [];
for (var j = 0; j < 3; j++) withVar.push(() => j);
console.log(withVar.map(f => f()));   // one shared binding`,
    output: `[ 0, 1, 2 ]
[ 3, 3, 3 ]`
  },
  {
    langId: "javascript",
    title: { en: "The event loop in depth: microtasks before timers", he: "ה-event loop לעומק: microtasks לפני טיימרים" },
    description: {
      en: "What it is. JavaScript runs on a single thread, one piece of code at a time, and the event loop is the scheduler that decides what runs next when the current code finishes. Two queues matter here: the microtask queue, for Promise callbacks and queueMicrotask, and the macrotask queue (also called the task queue), for timers, clicks and network events. A Promise is an object representing a future result; .then registers a callback to run when that result is ready. Why it exists. The page must stay responsive while waiting for timers, network and user input, without threads racing over shared data. The loop gives that: run code, wait for events, run their handlers, repeat. How it works. Synchronous code runs first, to completion, and nothing can interrupt it. When the call stack empties, the loop drains the entire microtask queue, including microtasks added while draining, and only then takes one macrotask, then drains microtasks again, and so on. So a timer with delay 0 does not mean now; it means as soon as possible after the current code and all pending microtasks. Language-specific point. This ordering is guaranteed by the language and the browser, which is why Promise callbacks always beat timers, and why one long synchronous loop freezes clicks, scrolling and rendering: the loop cannot move on until your code returns. Use / avoid. Use microtasks for small follow-up work that must happen before the next paint or event; avoid endless microtask chains, which starve timers and rendering forever, and split heavy computation into chunks or a Web Worker. Walkthrough: Line 1 prints 1 sync immediately; Line 2 schedules a timer callback after 0 milliseconds, which puts it in the macrotask queue, not on the stack; Line 3 creates an already-resolved Promise and registers a .then callback, which goes to the microtask queue; Line 4 queues another microtask directly with queueMicrotask, behind the Promise one; Line 5 prints 2 sync end, still before any queued callback, because synchronous code always finishes first. The stack is now empty, so microtasks drain in order: 3 promise, then 3b queueMicrotask. Only then does the loop take the timer macrotask and print 4 timer. The printed order 1, 2, 3, 3b, 4 is the whole lesson.",
      he: "מה זה. JavaScript רץ על חוט אחד, חתיכת קוד אחת בכל פעם, וה-event loop הוא המתזמן שמחליט מה רץ אחר כך כשהקוד הנוכחי נגמר. שני תורים חשובים כאן: תור ה-microtasks, לקריאות חוזרות של Promise ול-queueMicrotask, ותור ה-macrotasks (שנקרא גם תור המשימות), לטיימרים, לחיצות ואירועי רשת. Promise הוא אובייקט שמייצג תוצאה עתידית; .then רושם קריאה חוזרת שתרוץ כשהתוצאה מוכנה. למה זה קיים. הדף חייב להישאר מגיב בזמן המתנה לטיימרים, לרשת ולקלט משתמש, בלי חוטים שמתחרים על נתונים משותפים. הלולאה נותנת את זה: מריצים קוד, מחכים לאירועים, מריצים את המטפלים שלהם, חוזרים. איך זה עובד. קוד סינכרוני רץ קודם, עד הסוף, ושום דבר לא יכול להפריע לו. כשמחסנית הקריאות מתרוקנת, הלולאה מרוקנת את כל תור ה-microtasks, כולל microtasks שנוספו בזמן הריקון, ורק אז לוקחת macrotask אחד, אחר כך מרוקנת microtasks שוב, וכן הלאה. אז טיימר עם עיכוב 0 לא אומר עכשיו; הוא אומר בהקדם האפשרי אחרי הקוד הנוכחי וכל ה-microtasks הממתינים. הייחוד בשפה. הסדר הזה מובטח על ידי השפה והדפדפן, וזו הסיבה שקריאות Promise תמיד גוברות על טיימרים, ולמה לולאה סינכרונית ארוכה אחת מקפיאה לחיצות, גלילה וציור: הלולאה לא יכולה להתקדם עד שהקוד שלכם חוזר. מתי כן ומתי לא. משתמשים ב-microtasks לעבודת המשך קטנה שחייבת לקרות לפני הציור או האירוע הבא; נמנעים משרשראות microtask אינסופיות, שמרעיבות טיימרים וציור לנצח, ומפצלים חישוב כבד לנתחים או ל-Web Worker. מעקב בקוד: שורה 1 מדפיסה 1 sync מיד; שורה 2 מתזמנת קריאת טיימר אחרי 0 אלפיות שנייה, מה ששם אותה בתור ה-macrotasks, לא על המחסנית; שורה 3 יוצרת Promise שכבר נפתר ורושמת קריאת .then, שהולכת לתור ה-microtasks; שורה 4 מכניסה microtask נוסף ישירות בעזרת queueMicrotask, מאחורי זה של ה-Promise; שורה 5 מדפיסה 2 sync end, עדיין לפני כל קריאה בתור, כי קוד סינכרוני תמיד נגמר קודם. המחסנית עכשיו ריקה, אז ה-microtasks מתרוקנים בסדר: 3 promise, אחר כך 3b queueMicrotask. רק אז הלולאה לוקחת את ה-macrotask של הטיימר ומדפיסה 4 timer. סדר ההדפסה 1, 2, 3, 3b, 4 הוא כל השיעור."
    },
    code: `console.log("1 sync");
setTimeout(() => console.log("4 timer (macrotask)"), 0);
Promise.resolve().then(() => console.log("3 promise (microtask)"));
queueMicrotask(() => console.log("3b queueMicrotask"));
console.log("2 sync end");`,
    output: `1 sync
2 sync end
3 promise (microtask)
3b queueMicrotask
4 timer (macrotask)`
  },
  {
    langId: "javascript",
    title: { en: "Proxy and Reflect", he: "Proxy ו-Reflect" },
    description: {
      en: "What it is. A Proxy is a wrapper object that intercepts operations performed on another object, the target: reading a property, writing one, checking existence with in, deleting, calling as a function, and more. Each interception point is a trap, a function you supply in a handler object. Reflect is the companion API whose methods perform the original operation, for example Reflect.get and Reflect.set, so a trap can add behavior and then delegate correctly. Why it exists. Plain objects cannot validate writes, supply defaults for missing keys, log access, or notify a UI when data changes. Frameworks use proxies for reactivity, automatically tracking which properties a view read and re-rendering when they change, and libraries use them for validation, mocking and access control. Without Proxy, all of that needed getters and setters defined per property in advance, which cannot cover properties that do not exist yet. How it works. Operations on the proxy run your trap instead of going straight to the target. Inside the trap you decide: return something custom, throw, or forward with Reflect, passing the receiver, which is the object the operation started on, so getters and inheritance see the right this. The engine enforces invariants, rules a trap may not lie about, for example it cannot report a non-configurable own property as missing; violating one throws a TypeError. Language-specific point. JavaScript objects are dynamic and property access is already a runtime lookup, so Proxy hooks that lookup itself; note the proxy is a different object from the target, so identity checks with === fail between them, and some built-ins with internal slots, like Date methods, break when called through a proxy. Use / avoid. Use Proxy for reactivity, validation layers, defaults and instrumentation; avoid wrapping everything by default, because traps add overhead and can confuse debugging and identity. Walkthrough: Line 1 creates a proxy around the target object with name Keyboard and price 50, with a handler containing two traps; Lines 2-5 define the get trap: Line 3 returns the string unknown for any property not in the target, and Line 4 otherwise forwards the read with Reflect.get, preserving the receiver; Lines 6-11 define the set trap: Line 7 checks whether the property being written is price and the new value is not a positive number, Line 8 throws a RangeError in that case, and Line 10 forwards valid writes with Reflect.set and returns its boolean success result, which strict mode requires; Line 14 reads product.price through the get trap and prints 50; Line 15 reads the missing color and prints unknown instead of undefined; Lines 16-20 try to set price to -5, the set trap throws, the catch prints rejected with the message, and the target was never modified; Line 21 confirms price is still 50; Line 22 uses Reflect.has, the function form of the in operator, and prints true.",
      he: "מה זה. Proxy הוא אובייקט עוטף שמיירט פעולות שמבוצעות על אובייקט אחר, ה-target: קריאת מאפיין, כתיבת מאפיין, בדיקת קיום בעזרת in, מחיקה, קריאה כפונקציה ועוד. כל נקודת יירוט היא trap, פונקציה שאתם מספקים באובייקט handler. Reflect הוא ה-API המלווה שהשיטות שלו מבצעות את הפעולה המקורית, למשל Reflect.get ו-Reflect.set, כך ש-trap יכול להוסיף התנהגות ואז להאציל נכון. למה זה קיים. אובייקטים רגילים לא יכולים לאמת כתיבות, לספק ברירות מחדל למפתחות חסרים, לרשום גישות, או להודיע לממשק כשנתונים משתנים. מסגרות משתמשות בפרוקסים לריאקטיביות, עוקבות אוטומטית אחרי אילו מאפיינים תצוגה קראה ומציירות מחדש כשהם משתנים, וספריות משתמשות בהם לולידציה, לחיקוי ולבקרת גישה. בלי Proxy, כל זה דרש getters ו-setters מוגדרים מראש לכל מאפיין, מה שלא יכול לכסות מאפיינים שעדיין לא קיימים. איך זה עובד. פעולות על הפרוקסי מריצות את ה-trap שלכם במקום ללכת ישר ל-target. בתוך ה-trap אתם מחליטים: להחזיר משהו מותאם, לזרוק שגיאה, או להעביר הלאה בעזרת Reflect, תוך העברת ה-receiver, שהוא האובייקט שעליו הפעולה התחילה, כדי ש-getters וירושה יראו את ה-this הנכון. המנוע אוכף invariants, כללים ש-trap אסור לו לשקר לגביהם, למשל הוא לא יכול לדווח שמאפיין עצמי שאינו ניתן להגדרה חסר; הפרת כלל כזה זורקת TypeError. הייחוד בשפה. אובייקטים ב-JavaScript דינמיים וגישה למאפיין היא כבר חיפוש בזמן ריצה, כך ש-Proxy מתחבר לחיפוש עצמו; שימו לב שהפרוקסי הוא אובייקט אחר מה-target, כך שבדיקות זהות עם === נכשלות ביניהם, וחלק מהמובנים עם משבצות פנימיות, כמו שיטות Date, נשברים כשקוראים להם דרך פרוקסי. מתי כן ומתי לא. כן לריאקטיביות, לשכבות ולידציה, לברירות מחדל ולמדידה; נמנעים מלעטוף הכול כברירת מחדל, כי traps מוסיפים עלות ויכולים לבלבל דיבוג וזהות. מעקב בקוד: שורה 1 יוצרת פרוקסי סביב אובייקט ה-target עם name בשם Keyboard ו-price שווה 50, עם handler שמכיל שני traps; שורות 2-5 מגדירות את trap ה-get: שורה 3 מחזירה את המחרוזת unknown לכל מאפיין שלא נמצא ב-target, ושורה 4 אחרת מעבירה את הקריאה הלאה בעזרת Reflect.get, תוך שמירת ה-receiver; שורות 6-11 מגדירות את trap ה-set: שורה 7 בודקת אם המאפיין שנכתב הוא price והערך החדש אינו מספר חיובי, שורה 8 זורקת RangeError במקרה כזה, ושורה 10 מעבירה כתיבות תקינות בעזרת Reflect.set ומחזירה את תוצאת ההצלחה הבוליאנית שלה, שמצב קפדני דורש; שורה 14 קוראת את product.price דרך trap ה-get ומדפיסה 50; שורה 15 קוראת את color החסר ומדפיסה unknown במקום undefined; שורות 16-20 מנסות לקבוע price ל-5-, trap ה-set זורק, ה-catch מדפיס rejected עם ההודעה, וה-target מעולם לא שונה; שורה 21 מאשרת ש-price עדיין 50; שורה 22 משתמשת ב-Reflect.has, צורת הפונקציה של אופרטור in, ומדפיסה true."
    },
    code: `const product = new Proxy({ name: "Keyboard", price: 50 }, {
  get(target, prop, receiver) {
    if (!(prop in target)) return "unknown";
    return Reflect.get(target, prop, receiver);
  },
  set(target, prop, value, receiver) {
    if (prop === "price" && (typeof value !== "number" || value <= 0)) {
      throw new RangeError("price must be positive");
    }
    return Reflect.set(target, prop, value, receiver);
  },
});

console.log("price:", product.price);
console.log("color:", product.color);
try {
  product.price = -5;
} catch (err) {
  console.log("rejected:", err.message);
}
console.log("price still:", product.price);
console.log("has price:", Reflect.has(product, "price"));`,
    output: `price: 50
color: unknown
rejected: price must be positive
price still: 50
has price: true`
  },
  {
    langId: "javascript",
    title: { en: "Generators and the iterator protocol", he: "גנרטורים ופרוטוקול האיטרטורים" },
    description: {
      en: "What it is. The iterator protocol is the contract that lets for...of, spread and destructuring consume a sequence one value at a time: an iterable object has a Symbol.iterator method returning an iterator, and an iterator has a next() method returning an object with value and done. A generator is a function declared with function* that can pause at yield, hand out a value, and resume later exactly where it stopped, with its local variables intact. Why it exists. Some sequences are huge, expensive or infinite, and building them as arrays first wastes memory or never finishes. Generators compute values lazily, only when the consumer asks, so you can describe all the ids, all the lines of a file, or a pipeline of transformations without materializing anything. How it works. Calling a generator function does not run its body; it returns a generator object, which is both iterable and iterator. Each next() runs the body until the next yield, returns that yielded value with done false, and suspends. A return, or reaching the end, produces done true. yield* delegates to another iterable, re-yielding its values. Because state lives inside the suspended function, loops and counters just work. Language-specific point. In JavaScript generators are the easiest way to implement the iterator protocol, since the engine builds the state machine for you, and the same yield idea powers async generators for streams of asynchronous values. The sharp edge: a generator is single-use, once exhausted it stays exhausted, so spreading it twice yields an empty second array, unlike an array you can re-read forever. Use / avoid. Use generators for lazy sequences, pipelines and custom iterables; avoid them when you need random access, length, or repeated passes, where an array is the right tool. Walkthrough: Lines 1-3 define range as a generator yielding start, then step-sized increments, while below end; Lines 5-8 define ids, an infinite generator yielding 1, 2, 3 forever, safe only because it is lazy; Lines 10-16 define take, which pulls values from any iterable and re-yields at most count of them, returning early once the limit is hit; Line 18 spreads range(0, 10, 3) into an array, pulling 0, 3, 6, 9 until the loop condition fails; Line 19 spreads take(ids(), 3), which pulls exactly three ids, 1, 2, 3, and then stops asking, so the infinite generator is simply abandoned; Line 21 creates an iterator from range(5, 7) without running anything yet; Line 22 calls next() three times: first value 5 done false, then value 6 done false, then value undefined done true, showing the protocol object by object.",
      he: "מה זה. פרוטוקול האיטרטורים הוא החוזה שמאפשר ל-for...of, לפיזור ולפירוק לצרוך רצף ערך אחד בכל פעם: לאובייקט איטרבילי יש שיטת Symbol.iterator שמחזירה איטרטור, ולאיטרטור יש שיטת next() שמחזירה אובייקט עם value ו-done. גנרטור הוא פונקציה שמוצהרת עם function* שיכולה לעצור ב-yield, למסור ערך, ולהמשיך אחר כך בדיוק מהמקום שעצרה, עם המשתנים המקומיים שלה שלמים. למה זה קיים. חלק מהרצפים ענקיים, יקרים או אינסופיים, ובנייתם כמערכים קודם מבזבזת זיכרון או לעולם לא נגמרת. גנרטורים מחשבים ערכים בעצלות, רק כשהצרכן מבקש, כך שאפשר לתאר את כל המזהים, את כל שורות הקובץ, או צינור של טרנספורמציות בלי לממש שום דבר. איך זה עובד. קריאה לפונקציית גנרטור לא מריצה את הגוף שלה; היא מחזירה אובייקט גנרטור, שהוא גם איטרבילי וגם איטרטור. כל next() מריץ את הגוף עד ה-yield הבא, מחזיר את הערך שנמסר עם done שווה false, ומושעה. return, או הגעה לסוף, מייצרים done שווה true. yield* מאציל לאיטרבילי אחר, ומוסר מחדש את ערכיו. מכיוון שהמצב חי בתוך הפונקציה המושעית, לולאות ומונים פשוט עובדים. הייחוד בשפה. ב-JavaScript גנרטורים הם הדרך הקלה ביותר לממש את פרוטוקול האיטרטורים, כי המנוע בונה את מכונת המצבים בשבילכם, ואותו רעיון yield מפעיל גנרטורים אסינכרוניים לזרמי ערכים אסינכרוניים. הקצה החד: גנרטור הוא חד פעמי, אחרי שהתרוקן הוא נשאר מרוקן, כך שפיזור שני שלו נותן מערך שני ריק, בניגוד למערך שאפשר לקרוא שוב לנצח. מתי כן ומתי לא. כן לרצפים עצלים, לצינורות ולאיטרבילים מותאמים; לא כשצריכים גישה אקראית, אורך, או מעברים חוזרים, שם מערך הוא הכלי הנכון. מעקב בקוד: שורות 1-3 מגדירות את range כגנרטור שמוסר את start, אחר כך קפיצות בגודל step, כל עוד מתחת ל-end; שורות 5-8 מגדירות את ids, גנרטור אינסופי שמוסר 1, 2, 3 לנצח, בטוח רק כי הוא עצל; שורות 10-16 מגדירות את take, שמושך ערכים מכל איטרבילי ומוסר מחדש לכל היותר count מהם, וחוזר מוקדם ברגע שהגבול מושג; שורה 18 מפזרת את range(0, 10, 3) לתוך מערך, מושכת 0, 3, 6, 9 עד שתנאי הלולאה נכשל; שורה 19 מפזרת את take(ids(), 3), שמושך בדיוק שלושה מזהים, 1, 2, 3, ואז מפסיק לבקש, כך שהגנרטור האינסופי פשוט ננטש; שורה 21 יוצרת איטרטור מ-range(5, 7) בלי להריץ עדיין שום דבר; שורה 22 קוראת ל-next() שלוש פעמים: קודם value שווה 5 ו-done שווה false, אחר כך value שווה 6 ו-done שווה false, אחר כך value שווה undefined ו-done שווה true, ומראה את הפרוטוקול אובייקט אחרי אובייקט."
    },
    code: `function* range(start, end, step = 1) {
  for (let n = start; n < end; n += step) yield n;
}

function* ids() {
  let id = 1;
  while (true) yield id++;        // infinite, but lazy
}

function* take(iterable, count) {
  let taken = 0;
  for (const value of iterable) {
    if (taken++ >= count) return;
    yield value;
  }
}

console.log([...range(0, 10, 3)]);
console.log([...take(ids(), 3)]);

const it = range(5, 7);
console.log(it.next(), it.next(), it.next());`,
    output: `[ 0, 3, 6, 9 ]
[ 1, 2, 3 ]
{ value: 5, done: false } { value: 6, done: false } { value: undefined, done: true }`
  },
  // Java
  {
    langId: "java",
    title: { en: "Generics and wildcards in depth (PECS)", he: "גנריקס ותווי כלל לעומק (PECS)" },
    description: {
      en: "What it is. Generics let a class or method work with a type parameter, like List<T>, checked by the compiler. A wildcard, written ?, means some unknown type, and bounded wildcards restrict it: ? extends Number means some subtype of Number, ? super Integer means some supertype of Integer. PECS is the memory rule: Producer Extends, Consumer Super. Why it exists. Java generics are invariant: even though Integer is a subtype of Number, List<Integer> is not a subtype of List<Number>, because if it were, you could add a Double through the Number view and corrupt the Integer list. Without wildcards, a method accepting List<Number> would reject List<Integer>, forcing useless copying or raw types that disable checking. How it works. A producer is a source you read from: List<? extends Number> might really be a list of Integer or of Double, but either way every element is a Number, so reading is safe, while adding is forbidden because the compiler does not know which subtype to accept. A consumer is a destination you write to: List<? super Integer> might be a list of Number or Object, and an Integer fits into all of them, so writing is safe, while reading only guarantees Object. Type erasure means the type parameter exists at compile time and is removed at runtime, so instanceof List<String> is illegal and lists carry no element type at runtime. Language-specific point. Java chose erasure for compatibility with pre-generics code, which is why wildcards and PECS carry the whole safety story at compile time. Use / avoid. Use extends for read-only inputs, super for write-only outputs, and exact types when you both read and write; avoid wildcards in return types, which push awkward types onto callers. Walkthrough: Lines 5-7 define copy with PECS in one signature: source is List<? extends T>, a producer of T, and dest is List<? super T>, a consumer of T, so the loop can read T items and add them safely; Lines 9-13 define max with T extends Comparable<? super T>, meaning T can be compared with itself or a supertype, and the loop keeps the largest item; Line 16 creates a List<Integer> with 1, 2, 3; Line 17 creates an empty List<Object>; Line 18 copies integers into the object list, legal only because of the super wildcard; Line 19 prints 1, 2, 3; Line 21 views the same list as List<? extends Number>; Line 22 reads the first element as a Number and prints 1.0; Line 23 is commented out because adding 4 to an extends list is a compile error, the real subtype is unknown; Line 25 prints noam, the maximum string by alphabetical comparison.",
      he: "מה זה. גנריקס מאפשרים למחלקה או לשיטה לעבוד עם פרמטר טיפוס, כמו List<T>, שנבדק על ידי המהדר. תו כלל, שנכתב ?, פירושו טיפוס לא ידוע כלשהו, ותווי כלל מוגבלים מצמצמים אותו: ? extends Number פירושו תת-טיפוס כלשהו של Number, ו-? super Integer פירושו טיפוס-על כלשהו של Integer. PECS הוא כלל הזיכרון: Producer Extends, Consumer Super. למה זה קיים. גנריקס ב-Java הם invariant: אף על פי ש-Integer הוא תת-טיפוס של Number, List<Integer> אינו תת-טיפוס של List<Number>, כי אם היה, אפשר היה להוסיף Double דרך תצוגת Number ולהשחית את רשימת ה-Integer. בלי תווי כלל, שיטה שמקבלת List<Number> הייתה דוחה List<Integer>, ומכריחה העתקה חסרת תועלת או טיפוסים גולמיים שמכבים בדיקה. איך זה עובד. יצרן (producer) הוא מקור שקוראים ממנו: List<? extends Number> יכולה באמת להיות רשימת Integer או Double, אבל בכל מקרה כל איבר הוא Number, כך שקריאה בטוחה, בעוד הוספה אסורה כי המהדר לא יודע איזה תת-טיפוס לקבל. צרכן (consumer) הוא יעד שכותבים אליו: List<? super Integer> יכולה להיות רשימת Number או Object, ו-Integer מתאים לכולן, כך שכתיבה בטוחה, בעוד קריאה מבטיחה רק Object. מחיקת טיפוסים פירושה שפרמטר הטיפוס קיים בזמן קומפילציה ומוסר בזמן ריצה, כך ש-instanceof List<String> לא חוקי ורשימות לא נושאות טיפוס איבר בזמן ריצה. הייחוד בשפה. Java בחרה במחיקה לתאימות עם קוד שלפני גנריקס, וזו הסיבה שתווי כלל ו-PECS נושאים את כל סיפור הבטיחות בזמן קומפילציה. מתי כן ומתי לא. משתמשים ב-extends לקלטים לקריאה בלבד, ב-super לפלטים לכתיבה בלבד, ובטיפוסים מדויקים כשגם קוראים וגם כותבים; נמנעים מתווי כלל בטיפוסי החזרה, שדוחפים טיפוסים מסורבלים לקוראים. מעקב בקוד: שורות 5-7 מגדירות את copy עם PECS בחתימה אחת: source הוא List<? extends T>, יצרן של T, ו-dest הוא List<? super T>, צרכן של T, כך שהלולאה יכולה לקרוא פריטי T ולהוסיף אותם בבטחה; שורות 9-13 מגדירות את max עם T extends Comparable<? super T>, כלומר T יכול להיות מושווה לעצמו או לטיפוס-על, והלולאה שומרת את הפריט הגדול ביותר; שורה 16 יוצרת List<Integer> עם 1, 2, 3; שורה 17 יוצרת List<Object> ריקה; שורה 18 מעתיקה מספרים שלמים לרשימת האובייקטים, חוקי רק בגלל תו הכלל super; שורה 19 מדפיסה 1, 2, 3; שורה 21 צופה באותה רשימה כ-List<? extends Number>; שורה 22 קוראת את האיבר הראשון כ-Number ומדפיסה 1.0; שורה 23 בהערה כי הוספת 4 לרשימת extends היא שגיאת קומפילציה, תת-הטיפוס האמיתי לא ידוע; שורה 25 מדפיסה noam, המחרוזת המקסימלית בהשוואה אלפביתית."
    },
    code: `import java.util.*;

public class Main {
    // PECS: producer extends (read), consumer super (write)
    static <T> void copy(List<? extends T> source, List<? super T> dest) {
        for (T item : source) dest.add(item);
    }

    static <T extends Comparable<? super T>> T max(List<T> list) {
        T best = list.get(0);
        for (T item : list) if (item.compareTo(best) > 0) best = item;
        return best;
    }

    public static void main(String[] args) {
        List<Integer> ints = List.of(1, 2, 3);
        List<Object> objects = new ArrayList<>();
        copy(ints, objects);               // Integer into Object list
        System.out.println(objects);

        List<? extends Number> nums = ints;
        System.out.println(nums.get(0).doubleValue());
        // nums.add(4);                    // compile error: unknown subtype

        System.out.println(max(List.of("dana", "noam", "maya")));
    }
}`,
    output: `[1, 2, 3]
1.0
noam`
  },
  {
    langId: "java",
    title: { en: "Advanced streams and collectors", he: "Streams ו-collectors מתקדמים" },
    description: {
      en: "What it is. A stream is a pipeline over a sequence of elements: a source, intermediate operations like filter and map that are lazy, and one terminal operation that runs everything. A collector is the terminal recipe for building a result, such as a list, a count, or a grouped map, and collectors compose: one collector can feed another. Why it exists. Grouping data with loops means hand-writing maps of lists, null checks and accumulation logic every time, and the intent drowns in bookkeeping. Collectors state the result shape directly and let the library do the bookkeeping, including in parallel streams. How it works. groupingBy takes a classifier function that extracts a key from each element, and a downstream collector that reduces each group, for example averagingDouble over prices. You can also supply the map type: TreeMap keeps keys sorted, while the default HashMap promises no order. partitioningBy is grouping by a boolean predicate, always producing both true and false keys. teeing runs two collectors over the same single pass and merges their results with a function, avoiding two traversals. A stream is single-use: after a terminal operation it is consumed, and reusing it throws IllegalStateException. Language-specific point. Java streams are pull-based and lazy, nothing runs until the terminal operation, and method references like Product::category are just compact lambdas. Parallel streams exist but thread overhead usually loses on small data, and they demand stateless, non-interfering operations. Use / avoid. Use collectors for grouping, summarizing and partitioning reports; avoid streams for simple loops with early exits or checked exceptions, where a for loop stays clearer. Walkthrough: Line 5 declares a record Product with name, category and price components and generated accessors; Lines 8-12 build a list of four products, two Fruit and two Bakery; Lines 15-17 collect into a map: groupingBy classifies by category, TreeMap::new supplies a sorted map, and the downstream averagingDouble computes each category's average price, Fruit (3+7)/2=5.0 and Bakery (8+25)/2=16.5; Lines 18-19 print each entry, Bakery before Fruit because TreeMap sorts keys; Lines 22-23 partition by price at least 10, so only Cake lands under true; Lines 24-25 stream that true list again, map to names, and print expensive: [Cake]; Lines 28-31 use teeing: counting yields 4, summingDouble yields 43.0, and the merger builds the string 4 items, total 43.0, printed on Line 32. Three separate streams were created from the list, one per collect, because each stream is consumed once.",
      he: "מה זה. stream הוא צינור על רצף של איברים: מקור, פעולות ביניים כמו filter ו-map שהן עצלות, ופעולת סיום אחת שמריצה הכול. collector הוא מתכון הסיום לבניית תוצאה, כמו רשימה, ספירה, או מפה מקובצת, ו-collectors מתחברים: collector אחד יכול להזין אחר. למה זה קיים. קיבוץ נתונים בלולאות פירושו כתיבה ידנית של מפות של רשימות, בדיקות null ולוגיקת צבירה בכל פעם, והכוונה טובעת בהנהלת חשבונות. Collectors מצהירים על צורת התוצאה ישירות ונותנים לספרייה לעשות את הנהלת החשבונות, כולל ב-streams מקביליים. איך זה עובד. groupingBy מקבל פונקציית סיווג שמחלצת מפתח מכל איבר, ו-collector במורד הזרם שמצמצם כל קבוצה, למשל averagingDouble על מחירים. אפשר גם לספק את טיפוס המפה: TreeMap שומר מפתחות ממוינים, בעוד HashMap הרגיל לא מבטיח שום סדר. partitioningBy הוא קיבוץ לפי פרדיקט בוליאני, ותמיד מייצר גם מפתח true וגם false. teeing מריץ שני collectors על אותו מעבר יחיד וממזג את תוצאותיהם בפונקציה, וחוסך שני מעברים. stream הוא חד פעמי: אחרי פעולת סיום הוא נצרך, ושימוש חוזר בו זורק IllegalStateException. הייחוד בשפה. streams ב-Java הם מבוססי משיכה ועצלים, שום דבר לא רץ עד פעולת הסיום, והפניות שיטה כמו Product::category הן רק למדות קומפקטיות. streams מקביליים קיימים אבל עלות החוטים בדרך כלל מפסידה על נתונים קטנים, והם דורשים פעולות בלי מצב ובלי הפרעה. מתי כן ומתי לא. כן לדוחות קיבוץ, סיכום ופיצול; נמנעים מ-streams ללולאות פשוטות עם יציאות מוקדמות או חריגות checked, שם לולאת for נשארת ברורה יותר. מעקב בקוד: שורה 5 מצהירה על record בשם Product עם רכיבי name, category ו-price וגישות מיוצרות; שורות 8-12 בונות רשימה של ארבעה מוצרים, שני Fruit ושני Bakery; שורות 15-17 אוספות לתוך מפה: groupingBy מסווג לפי קטגוריה, TreeMap::new מספק מפה ממוינת, ו-averagingDouble במורד הזרם מחשב את מחיר הממוצע של כל קטגוריה, Fruit שווה (3+7)/2=5.0 ו-Bakery שווה (8+25)/2=16.5; שורות 18-19 מדפיסות כל ערך, Bakery לפני Fruit כי TreeMap ממיין מפתחות; שורות 22-23 מפצלות לפי מחיר לפחות 10, כך שרק Cake נוחת תחת true; שורות 24-25 מזרימות את רשימת ה-true שוב, ממפות לשמות, ומדפיסות expensive: [Cake]; שורות 28-31 משתמשות ב-teeing: counting נותן 4, summingDouble נותן 43.0, והממזג בונה את המחרוזת 4 items, total 43.0, שמודפסת בשורה 32. שלושה streams נפרדים נוצרו מהרשימה, אחד לכל collect, כי כל stream נצרך פעם אחת."
    },
    code: `import java.util.*;
import java.util.stream.*;

public class Main {
    record Product(String name, String category, double price) {}

    public static void main(String[] args) {
        List<Product> products = List.of(
            new Product("Apple", "Fruit", 3),
            new Product("Mango", "Fruit", 7),
            new Product("Bread", "Bakery", 8),
            new Product("Cake", "Bakery", 25));

        // Group, with a downstream collector per group, sorted keys
        Map<String, Double> avgByCategory = products.stream().collect(
            Collectors.groupingBy(Product::category, TreeMap::new,
                Collectors.averagingDouble(Product::price)));
        avgByCategory.forEach((cat, avg) ->
            System.out.printf("%s avg %.1f%n", cat, avg));

        // Split into two lists by a predicate
        Map<Boolean, List<Product>> split = products.stream().collect(
            Collectors.partitioningBy(p -> p.price() >= 10));
        System.out.println("expensive: " +
            split.get(true).stream().map(Product::name).toList());

        // Two collectors over one stream, merged
        String summary = products.stream().collect(Collectors.teeing(
            Collectors.counting(),
            Collectors.summingDouble(Product::price),
            (count, total) -> count + " items, total " + total));
        System.out.println(summary);
    }
}`,
    output: `Bakery avg 16.5
Fruit avg 5.0
expensive: [Cake]
4 items, total 43.0`
  },
  {
    langId: "java",
    title: { en: "Virtual threads and modern concurrency", he: "חוטים וירטואליים ומקביליות מודרנית" },
    description: {
      en: "What it is. A thread is an independent path of execution. A platform thread is backed one-to-one by an operating system thread, which is relatively heavy, roughly a megabyte of stack, so applications pool a limited number. A virtual thread, added in Java 21, is managed by the JVM itself: many virtual threads share a small pool of platform threads, called carriers, and when a virtual thread blocks on I/O, the JVM parks it and frees the carrier to run another. Why it exists. Server code mostly waits: database queries, HTTP calls, file reads. With platform threads, each waiting request holds an expensive thread, capping concurrency at thousands. The old workaround was reactive, non-blocking code with callbacks, which is hard to read and debug. Virtual threads let ordinary blocking code scale to huge numbers of concurrent tasks. How it works. You submit tasks to an executor that creates a fresh virtual thread per task, no pooling, because they are cheap enough to throw away. Blocking calls in the JDK, like sleep, socket reads and JDBC, unmount the virtual thread from its carrier instead of wasting it. Future is a handle to a result that may not exist yet; get() waits for it. Language-specific point. Java kept the simple thread-per-request programming model and changed the cost underneath, unlike languages that pushed async syntax everywhere. The trap is pinning: synchronizing around a blocking call, or some native calls, can pin the virtual thread to its carrier and quietly destroy the benefit, so prefer ReentrantLock over synchronized in hot blocking paths. CPU-bound work gains nothing, because cores, not waiting, are the limit; keep that on a bounded platform pool. Use / avoid. Use virtual threads for I/O-bound servers and batch jobs with many blocking calls; avoid pooling them, avoid thread-local caches that assume few threads, and do not expect speedups for pure computation. Walkthrough: Lines 5-8 define fetch, which sleeps 50 milliseconds to imitate blocking I/O, then returns the name plus whether the current thread is virtual; Line 11 lists three task names; Line 12 opens an executor that creates one virtual thread per task, inside try-with-resources so it closes and waits at the end; Lines 14-16 submit one fetch per name, each starting immediately on its own virtual thread, collecting Future handles; Lines 17-19 call get() on each future in submission order, blocking the main thread until that result is ready, and print task-0, task-1, task-2, each with virtual=true, even though they ran concurrently and may have finished in any order; Line 20 closes the executor, waiting for any remaining tasks; Line 21 prints all finished. Total time is about 50 milliseconds, not 150, because the sleeps overlapped.",
      he: "מה זה. חוט הוא נתיב ביצוע עצמאי. חוט פלטפורמה מגובה אחד לאחד בחוט של מערכת ההפעלה, שהוא כבד יחסית, בערך מגהבייט של מחסנית, אז אפליקציות ממחזרות מספר מוגבל במאגר. חוט וירטואלי, שנוסף ב-Java 21, מנוהל על ידי ה-JVM עצמו: חוטים וירטואליים רבים חולקים מאגר קטן של חוטי פלטפורמה, שנקראים נשאים (carriers), וכשחוט וירטואלי נחסם על קלט/פלט, ה-JVM מחנה אותו ומשחרר את הנשא להריץ אחר. למה זה קיים. קוד שרת בעיקר מחכה: שאילתות מסד נתונים, קריאות HTTP, קריאות קבצים. עם חוטי פלטפורמה, כל בקשה ממתינה מחזיקה חוט יקר, ומגבילה מקביליות לאלפים. המעקף הישן היה קוד ריאקטיבי לא חוסם עם קריאות חוזרות, שקשה לקרוא ולדבג. חוטים וירטואליים מאפשרים לקוד חוסם רגיל להתרחב למספר עצום של משימות במקביל. איך זה עובד. מגישים משימות ל-executor שיוצר חוט וירטואלי טרי לכל משימה, בלי מאגר, כי הם זולים מספיק לזרוק. קריאות חוסמות ב-JDK, כמו sleep, קריאות socket ו-JDBC, מפרקות את החוט הווירטואלי מהנשא שלו במקום לבזבז אותו. Future הוא ידית לתוצאה שאולי עדיין לא קיימת; get() מחכה לה. הייחוד בשפה. Java שמרה על מודל התכנות הפשוט של חוט לכל בקשה ושינתה את העלות מתחת, בניגוד לשפות שדחפו תחביר async לכל מקום. המלכודת היא הצמדה (pinning): סנכרון סביב קריאה חוסמת, או חלק מהקריאות הטבעיות, יכול להצמיד את החוט הווירטואלי לנשא שלו ולהרוס בשקט את היתרון, אז מעדיפים ReentrantLock על synchronized במסלולי חסימה חמים. עבודה כבדה בחישוב לא מרוויחה כלום, כי ליבות, לא המתנה, הן הגבול; משאירים אותה במאגר פלטפורמה מוגבל. מתי כן ומתי לא. כן לשרתים שמחכים לקלט/פלט ולעבודות אצווה עם קריאות חוסמות רבות; נמנעים מלמחזר אותם במאגר, ממטמוני thread-local שמניחים מעט חוטים, ולא מצפים להאצה לחישוב טהור. מעקב בקוד: שורות 5-8 מגדירות את fetch, שישן 50 אלפיות שנייה כדי לחקות קלט/פלט חוסם, ואז מחזיר את השם ועוד האם החוט הנוכחי וירטואלי; שורה 11 מונה שלושה שמות משימות; שורה 12 פותחת executor שיוצר חוט וירטואלי אחד לכל משימה, בתוך try-with-resources כך שהוא נסגר ומחכה בסוף; שורות 14-16 מגישות fetch אחד לכל שם, כל אחד מתחיל מיד על החוט הווירטואלי שלו, ואוספות ידיות Future; שורות 17-19 קוראות get() על כל future בסדר ההגשה, חוסמות את החוט הראשי עד שאותה תוצאה מוכנה, ומדפיסות task-0, task-1, task-2, כל אחד עם virtual=true, אף על פי שהם רצו במקביל ויכלו לסיים בכל סדר; שורה 20 סוגרת את ה-executor, מחכה לכל משימה שנותרה; שורה 21 מדפיסה all finished. הזמן הכולל בערך 50 אלפיות שנייה, לא 150, כי השינות חפפו."
    },
    code: `import java.util.*;
import java.util.concurrent.*;

public class Main {
    static String fetch(String name) throws InterruptedException {
        Thread.sleep(50); // blocking I/O: cheap on a virtual thread
        return name + " done, virtual=" + Thread.currentThread().isVirtual();
    }

    public static void main(String[] args) throws Exception {
        List<String> names = List.of("task-0", "task-1", "task-2");
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            List<Future<String>> futures = new ArrayList<>();
            for (String name : names) {
                futures.add(executor.submit(() -> fetch(name)));
            }
            for (Future<String> future : futures) {
                System.out.println(future.get()); // results in submit order
            }
        } // close() waits for all tasks to finish
        System.out.println("all finished");
    }
}`,
    output: `task-0 done, virtual=true
task-1 done, virtual=true
task-2 done, virtual=true
all finished`
  },
  // C++
  {
    langId: "cpp",
    title: { en: "Move semantics and rvalue references", he: "סמנטיקת העברה ו-rvalue references" },
    description: {
      en: "What it is. An lvalue is an expression with a lasting identity, like a named variable you can take the address of; an rvalue is a temporary value, like a function result or a literal, that is about to disappear. An rvalue reference, written T&&, binds to temporaries. Move semantics means transferring ownership of a resource, such as a heap buffer, from a source object to a destination instead of copying the data, leaving the source in a valid but empty state. Why it exists. Copying a large vector or string duplicates every byte, and C++ programs return and pass such objects constantly. Before move semantics, the language needed tricks to avoid copies; with it, returning a big object or inserting it into a container is cheap because only a pointer changes hands. How it works. A move constructor and move assignment operator steal the guts: they take over the source's pointer and null it out. std::move itself moves nothing; it is a cast that says treat this lvalue as an rvalue, I am done with it, which selects the move operations. Perfect forwarding solves the wrapper problem: a template taking T&&, a forwarding reference, can receive lvalues or rvalues, and std::forward<T> passes the argument onward preserving that category, so the right overload is chosen. Language-specific point. C++ gives you manual control over copy versus move because it has value semantics and deterministic destruction, unlike garbage-collected languages where objects are references and this question mostly disappears. Mark move operations noexcept, promising not to throw, because vector will only move elements during reallocation if moving cannot fail; otherwise it falls back to copying to stay safe. Use / avoid. Use move when the source is finished, especially into containers and returns; avoid using a moved-from object except to destroy or reassign it, and do not std::move a const object, which silently copies instead. Walkthrough: Lines 7-15 define Buffer holding a vector<int>: Line 9 constructs it with n copies of 7, Line 10 deletes the copy constructor so copying is a compile error, Lines 11-13 define the move constructor that steals other.data and clears the source, and Line 14 defaults move assignment, all noexcept; Lines 17-18 overload take for lvalue and rvalue strings; Lines 20-21 define relay, a template that forwards its argument with std::forward<T>, preserving lvalue or rvalue-ness; Line 24 creates Buffer a with 3 elements; Line 25 move-constructs b from a, stealing the buffer; Line 26 prints b size=3 and a size=0; Lines 28-30 push b into a vector by moving, and print stored size=3; Line 32 creates string s; Line 33 relays s, an lvalue, so the lvalue overload prints; Line 34 relays a temporary string, an rvalue, so the rvalue overload prints. Without forward, both calls would print lvalue, because a named parameter is always an lvalue inside the function.",
      he: "מה זה. lvalue הוא ביטוי עם זהות מתמשכת, כמו משתנה בעל שם שאפשר לקחת את כתובתו; rvalue הוא ערך זמני, כמו תוצאת פונקציה או ליטרל, שעומד להיעלם. הפניית rvalue, שנכתבת T&&, נקשרת לזמניים. סמנטיקת העברה פירושה העברת בעלות על משאב, כמו באפר בערימה, מאובייקט מקור ליעד במקום העתקת הנתונים, תוך השארת המקור במצב תקין אבל ריק. למה זה קיים. העתקת vector או מחרוזת גדולים משכפלת כל בייט, ותוכניות C++ מחזירות ומעבירות אובייקטים כאלה כל הזמן. לפני סמנטיקת העברה, השפה נזקקה לטריקים כדי להימנע מהעתקות; איתה, החזרת אובייקט גדול או הכנסתו למכולה זולות כי רק מצביע מחליף ידיים. איך זה עובד. בנאי העברה ואופרטור השמת העברה גונבים את התוכן: הם לוקחים את מצביע המקור ומאפסים אותו. std::move עצמו לא מעביר כלום; הוא המרה שאומרת התייחס ל-lvalue הזה כ-rvalue, סיימתי איתו, וזה בוחר את פעולות ההעברה. העברה מושלמת (perfect forwarding) פותרת את בעיית העוטף: תבנית שמקבלת T&&, הפניית העברה, יכולה לקבל lvalues או rvalues, ו-std::forward<T> מעביר את הארגומנט הלאה תוך שמירת הקטגוריה הזו, כך שהעומס הנכון נבחר. הייחוד בשפה. C++ נותנת שליטה ידנית על העתקה מול העברה כי יש לה סמנטיקת ערך והרס קבוע, בניגוד לשפות עם איסוף אשפה שם אובייקטים הם הפניות והשאלה הזו בעיקר נעלמת. מסמנים פעולות העברה ב-noexcept, הבטחה לא לזרוק, כי vector יעביר איברים בזמן הקצאה מחדש רק אם ההעברה לא יכולה להיכשל; אחרת הוא חוזר להעתקה כדי להישאר בטוח. מתי כן ומתי לא. משתמשים בהעברה כשהמקור סיים, במיוחד לתוך מכולות ובהחזרות; נמנעים משימוש באובייקט שהועבר ממנו חוץ מהריסתו או השמה מחדש, ולא עושים std::move לאובייקט const, שמעתיק בשקט במקום. מעקב בקוד: שורות 7-15 מגדירות את Buffer שמחזיק vector<int>: שורה 9 בונה אותו עם n עותקים של 7, שורה 10 מוחקת את בנאי ההעתקה כך שהעתקה היא שגיאת קומפילציה, שורות 11-13 מגדירות את בנאי ההעברה שגונב את other.data ומנקה את המקור, ושורה 14 משתמשת בברירת המחדל להשמת העברה, הכול noexcept; שורות 17-18 מעמיסות את take למחרוזות lvalue ו-rvalue; שורות 20-21 מגדירות את relay, תבנית שמעבירה את הארגומנט שלה בעזרת std::forward<T>, תוך שמירת היותו lvalue או rvalue; שורה 24 יוצרת Buffer בשם a עם 3 איברים; שורה 25 בונה בהעברה את b מתוך a, גונבת את הבאפר; שורה 26 מדפיסה b size=3 ו-a size=0; שורות 28-30 דוחפות את b לתוך vector בהעברה, ומדפיסות stored size=3; שורה 32 יוצרת מחרוזת s; שורה 33 מעבירה את s, שהוא lvalue, אז עומס ה-lvalue מדפיס; שורה 34 מעבירה מחרוזת זמנית, rvalue, אז עומס ה-rvalue מדפיס. בלי forward, שתי הקריאות היו מדפיסות lvalue, כי פרמטר בעל שם הוא תמיד lvalue בתוך הפונקציה."
    },
    code: `#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Buffer {
    vector<int> data;
    explicit Buffer(size_t n) : data(n, 7) {}
    Buffer(const Buffer&) = delete;                    // no copying
    Buffer(Buffer&& other) noexcept : data(move(other.data)) {
        other.data.clear();                            // leave source empty
    }
    Buffer& operator=(Buffer&&) noexcept = default;
};

void take(const string&) { cout << "lvalue\\n"; }
void take(string&&)      { cout << "rvalue\\n"; }

template <typename T>
void relay(T&& arg) { take(forward<T>(arg)); }         // perfect forwarding

int main() {
    Buffer a(3);
    Buffer b = move(a);                // steal, do not copy
    cout << "b size=" << b.data.size() << " a size=" << a.data.size() << "\\n";

    vector<Buffer> store;
    store.push_back(move(b));
    cout << "stored size=" << store[0].data.size() << "\\n";

    string s = "hi";
    relay(s);                          // forwards as lvalue
    relay(string("bye"));              // forwards as rvalue
}`,
    output: `b size=3 a size=0
stored size=3
lvalue
rvalue`
  },
  {
    langId: "cpp",
    title: { en: "Templates with concepts (C++20)", he: "תבניות עם concepts (C++20)" },
    description: {
      en: "What it is. A template is code parameterized by types: write an algorithm once, and the compiler generates a version for each type used. A concept, new in C++20, is a named, compile-time predicate over a type, stating what that type must support, for example being integral (a whole-number type) or floating point. Why it exists. Classic templates accept any type and fail deep inside the template body when an operation is missing, producing pages of error messages pointing at library internals instead of your call. Concepts move the check to the boundary: an invalid call fails immediately, at the call site, with a message naming the unsatisfied requirement. How it works. You define a concept with the concept keyword as a boolean expression over types, often combining standard concepts from the concepts header like integral and floating_point. Then you constrain a template parameter, writing template <Numeric T> instead of template <typename T>, and the compiler verifies every call. Concepts also participate in overload resolution: when two overloads differ only by constraints, the more constrained one wins for types satisfying both, replacing old tag-dispatch and enable_if tricks. Language-specific point. C++ templates are compile-time code generation with duck typing, if it compiles it works, and concepts add the explicit contracts that languages like Java generics or Rust traits always had, without runtime cost. A concept checks that expressions compile, not that they mean the right thing: a type can satisfy Numeric syntactically and still behave nonsense. Use / avoid. Use concepts to document and enforce real requirements of algorithms and to select overloads by capability; avoid over-constraining with requirements the algorithm does not use, which rejects perfectly good types. Walkthrough: Lines 1-5 include concepts, formatting, output, numeric algorithms and vector; Lines 8-9 define the concept Numeric as integral<T> or floating_point<T>, so int, long, float and double qualify, string does not; Lines 11-15 define average constrained to Numeric T: Line 13 sums with accumulate starting from 0.0 so the result is double, Line 14 returns 0.0 for an empty vector instead of dividing by zero; Lines 18-19 define twice only for integral types; Line 22 fixes output to one decimal place; Line 23 averages 2, 4, 9 and prints 5.0; Line 24 averages 1.5 and 2.5 and prints 2.0; Line 25 prints twice(21) as 42; Line 26 is commented out because average over strings violates Numeric, and the compiler would reject the call right there, saying string does not satisfy the concept, instead of exploding inside accumulate.",
      he: "מה זה. תבנית היא קוד שמקבל טיפוסים כפרמטרים: כותבים אלגוריתם פעם אחת, והמהדר מייצר גרסה לכל טיפוס שבשימוש. concept, חדש ב-C++20, הוא פרדיקט בעל שם בזמן קומפילציה על טיפוס, שמצהיר מה הטיפוס חייב לתמוך, למשל להיות integral (טיפוס מספר שלם) או floating point. למה זה קיים. תבניות קלאסיות מקבלות כל טיפוס ונכשלות עמוק בתוך גוף התבנית כשפעולה חסרה, ומייצרות עמודי הודעות שגיאה שמצביעות לפנימיות הספרייה במקום לקריאה שלכם. Concepts מעבירים את הבדיקה לגבול: קריאה לא תקינה נכשלת מיד, במקום הקריאה, עם הודעה ששמה את הדרישה שלא סופקה. איך זה עובד. מגדירים concept עם מילת המפתח concept כביטוי בוליאני על טיפוסים, לעיתים קרובות משלבים concepts סטנדרטיים מכותרת concepts כמו integral ו-floating_point. אחר כך מגבילים פרמטר תבנית, כותבים template <Numeric T> במקום template <typename T>, והמהדר מאמת כל קריאה. Concepts גם משתתפים בבחירת עומס: כששני עומסים נבדלים רק באילוצים, המוגבל יותר מנצח לטיפוסים שמספקים את שניהם, ומחליף טריקים ישנים של תגיות ו-enable_if. הייחוד בשפה. תבניות C++ הן יצירת קוד בזמן קומפילציה עם duck typing, אם זה מתקמפל זה עובד, ו-concepts מוסיפים את החוזים המפורשים שלשפות כמו גנריקס של Java או traits של Rust תמיד היו, בלי עלות זמן ריצה. concept בודק שביטויים מתקמפלים, לא שהם אומרים את הדבר הנכון: טיפוס יכול לספק Numeric תחבירית ועדיין להתנהג בשטויות. מתי כן ומתי לא. כן כדי לתעד ולאכוף דרישות אמיתיות של אלגוריתמים ולבחור עומסים לפי יכולת; נמנעים מהגבלת יתר בדרישות שהאלגוריתם לא משתמש בהן, שדוחה טיפוסים טובים לגמרי. מעקב בקוד: שורות 1-5 כוללות concepts, עיצוב, פלט, אלגוריתמים מספריים ו-vector; שורות 8-9 מגדירות את ה-concept בשם Numeric כ-integral<T> או floating_point<T>, כך ש-int, long, float ו-double מתאימים, string לא; שורות 11-15 מגדירות את average מוגבל ל-Numeric T: שורה 13 מסכמת בעזרת accumulate החל מ-0.0 כדי שהתוצאה תהיה double, שורה 14 מחזירה 0.0 ל-vector ריק במקום לחלק באפס; שורות 18-19 מגדירות את twice רק לטיפוסים שלמים; שורה 22 מקבעת פלט לספרה עשרונית אחת; שורה 23 ממצעת 2, 4, 9 ומדפיסה 5.0; שורה 24 ממצעת 1.5 ו-2.5 ומדפיסה 2.0; שורה 25 מדפיסה את twice(21) כ-42; שורה 26 בהערה כי average על מחרוזות מפר את Numeric, והמהדר היה דוחה את הקריאה בדיוק שם, אומר ש-string לא מספק את ה-concept, במקום להתפוצץ בתוך accumulate."
    },
    code: `#include <concepts>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

template <typename T>
concept Numeric = integral<T> || floating_point<T>;

template <Numeric T>
double average(const vector<T>& values) {
    double sum = accumulate(values.begin(), values.end(), 0.0);
    return values.empty() ? 0.0 : sum / values.size();
}

// Constrained overload: only for integral types
template <integral T>
T twice(T value) { return value * 2; }

int main() {
    cout << fixed << setprecision(1);
    cout << average(vector<int>{2, 4, 9}) << "\\n";
    cout << average(vector<double>{1.5, 2.5}) << "\\n";
    cout << twice(21) << "\\n";
    // average(vector<string>{"a"}); // error: string is not Numeric
}`,
    output: `5.0
2.0
42`
  },
  {
    langId: "cpp",
    title: { en: "Smart pointers and RAII in depth: weak_ptr cycles", he: "מצביעים חכמים ו-RAII לעומק: מעגלי weak_ptr" },
    description: {
      en: "What it is. RAII, Resource Acquisition Is Initialization, is the C++ rule that a resource's lifetime is tied to an object's lifetime: acquire in the constructor, release in the destructor, which runs automatically at scope exit, even during exceptions. Smart pointers apply RAII to heap memory: unique_ptr owns an object exclusively, shared_ptr shares ownership through a reference count (how many owners exist; at zero the object is destroyed), and weak_ptr observes a shared object without owning it. Why it exists. Raw new and delete leak memory and double-free on every forgotten path, especially exceptions. But shared ownership has its own trap: if two objects own each other through shared_ptr, forming a cycle, neither count ever reaches zero and both leak forever, with no garbage collector to save you. How it works. Model ownership as a direction: the parent owns the child with shared_ptr or unique_ptr, and the child points back with weak_ptr, which does not raise the count. To use a weak_ptr you call lock(), which returns a shared_ptr if the object is still alive, or an empty one if it already died, so you must check before dereferencing. make_shared creates the object and its control block together, efficiently and exception-safely. Language-specific point. C++ has deterministic destruction, no garbage collector, so ownership must be expressed in types; the smart pointer you choose documents who owns what, and unique_ptr costs exactly as much as a raw pointer. Use / avoid. Default to unique_ptr, use shared_ptr only when ownership is genuinely shared, use weak_ptr for back-pointers, caches and observers; avoid shared_ptr cycles, avoid creating two shared_ptrs from the same raw pointer, and never call lock() without checking the result. Walkthrough: Lines 6-12 define Node with a name, a shared_ptr next that owns the following node, a weak_ptr prev that only observes, a constructor moving the name in, and a destructor printing destroy plus the name; Line 15 opens an inner scope; Lines 16-17 create nodes a and b with make_shared, each reference count 1; Line 18 sets a->next to b, raising b's count to 2; Line 19 sets b->prev to a through weak_ptr, leaving a's count at 1, and this is the line that prevents the leak; Lines 21-23 lock the weak_ptr, get a valid shared_ptr to a, and print b prev is a, while that temporary parent keeps a alive during the check; Line 24 closes the scope: b's local shared_ptr dies, count drops to 1 because a->next still owns it, then a's local dies, a's count reaches 0, destroy a prints, which destroys a->next, dropping b to 0, so destroy b prints; Line 25 prints done. Had prev been shared_ptr, neither destructor would ever run.",
      he: "מה זה. RAII, קיצור של Resource Acquisition Is Initialization, הוא כלל ה-C++ שחיי משאב קשורים לחיי אובייקט: רוכשים בבנאי, משחררים במפרק, שרץ אוטומטית ביציאה מהסקופ, גם בזמן חריגות. מצביעים חכמים מפעילים RAII על זיכרון ערימה: unique_ptr מחזיק בעלות בלעדית על אובייקט, shared_ptr חולק בעלות דרך מונה הפניות (כמה בעלים קיימים; באפס האובייקט נהרס), ו-weak_ptr צופה באובייקט משותף בלי להיות בעליו. למה זה קיים. new ו-delete גולמיים מדליפים זיכרון ומשחררים פעמיים בכל מסלול נשכח, במיוחד חריגות. אבל לבעלות משותפת יש מלכודת משלה: אם שני אובייקטים מחזיקים בעלות זה על זה דרך shared_ptr, ויוצרים מעגל, אף מונה לעולם לא מגיע לאפס ושניהם דולפים לנצח, בלי אוסף אשפה שיציל אתכם. איך זה עובד. ממדלים בעלות ככיוון: האב מחזיק בעלות על הבן בעזרת shared_ptr או unique_ptr, והבן מצביע חזרה בעזרת weak_ptr, שלא מעלה את המונה. כדי להשתמש ב-weak_ptr קוראים lock(), שמחזיר shared_ptr אם האובייקט עדיין חי, או ריק אם כבר מת, אז חייבים לבדוק לפני קריאה דרכו. make_shared יוצר את האובייקט ובלוק הבקרה שלו יחד, ביעילות ובבטיחות מול חריגות. הייחוד בשפה. ל-C++ יש הרס קבוע, בלי אוסף אשפה, אז בעלות חייבת להתבטא בטיפוסים; המצביע החכם שבוחרים מתעד מי בעלים של מה, ו-unique_ptr עולה בדיוק כמו מצביע גולמי. מתי כן ומתי לא. ברירת מחדל unique_ptr, shared_ptr רק כשבעלות באמת משותפת, weak_ptr למצביעי חזרה, מטמונים וצופים; נמנעים ממעגלי shared_ptr, מיצירת שני shared_ptr מאותו מצביע גולמי, ולעולם לא קוראים lock() בלי לבדוק את התוצאה. מעקב בקוד: שורות 6-12 מגדירות את Node עם שם, shared_ptr בשם next שמחזיק בעלות על הצומת הבא, weak_ptr בשם prev שרק צופה, בנאי שמעביר את השם פנימה, ומפרק שמדפיס destroy ועוד השם; שורה 15 פותחת סקופ פנימי; שורות 16-17 יוצרות צמתים a ו-b בעזרת make_shared, מונה הפניות של כל אחד 1; שורה 18 קובעת את a->next ל-b, מעלה את מונה b ל-2; שורה 19 קובעת את b->prev ל-a דרך weak_ptr, משאירה את מונה a על 1, וזו השורה שמונעת את הדליפה; שורות 21-23 נועלות את ה-weak_ptr, מקבלות shared_ptr תקין ל-a, ומדפיסות b prev is a, בעוד אותו parent זמני משאיר את a חי בזמן הבדיקה; שורה 24 סוגרת את הסקופ: ה-shared_ptr המקומי של b מת, המונה יורד ל-1 כי a->next עדיין בעליו, אחר כך המקומי של a מת, מונה a מגיע ל-0, destroy a מודפס, מה שהורס את a->next, מוריד את b ל-0, אז destroy b מודפס; שורה 25 מדפיסה done. אם prev היה shared_ptr, אף מפרק לעולם לא היה רץ."
    },
    code: `#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Node {
    string name;
    shared_ptr<Node> next;   // owns the next node
    weak_ptr<Node> prev;     // observes only: breaks the cycle
    explicit Node(string n) : name(move(n)) {}
    ~Node() { cout << "destroy " << name << "\\n"; }
};

int main() {
    {
        auto a = make_shared<Node>("a");
        auto b = make_shared<Node>("b");
        a->next = b;
        b->prev = a;         // if this were shared_ptr, both would leak

        if (auto parent = b->prev.lock()) {  // promote safely, may be null
            cout << "b prev is " << parent->name << "\\n";
        }
    } // counts reach zero here, destructors run
    cout << "done\\n";
}`,
    output: `b prev is a
destroy a
destroy b
done`
  },
  // C
  {
    langId: "c",
    title: { en: "Pointers, arrays and pointer arithmetic in depth", he: "מצביעים, מערכים ואריתמטיקת מצביעים לעומק" },
    description: {
      en: "What it is. A pointer is a variable holding a memory address; dereferencing it, written *p, accesses the value at that address. An array is a contiguous block of elements of one type. Pointer arithmetic means adding an integer to a pointer moves it by that many elements, not bytes, because the compiler scales by the element size. Why it exists. C gives direct memory access for systems programming, drivers, embedded work and performance-critical code, and arrays plus pointers are how C represents strings, buffers and data structures. Without understanding decay and arithmetic, C code is unreadable and buffer overflows, the classic security bug, follow. How it works. In most expressions an array name decays, converts automatically, to a pointer to its first element, so arr, &arr[0] and a pointer p assigned from arr all point at the same place. Indexing is defined through arithmetic: arr[i] means *(arr + i), which is why 2[arr] also works, since addition commutes. Subtracting two pointers into the same array yields the distance in elements as a ptrdiff_t. A one-past-the-end pointer, arr + 5 for five elements, is legal to hold and compare, making loop end conditions clean, but dereferencing it is undefined behavior, meaning the standard promises nothing and anything may happen. sizeof is the exception to decay: sizeof arr is the whole array in bytes, while sizeof p is just the pointer, 8 bytes on a 64-bit machine, which is why functions receiving arrays must also receive the length. Language-specific point. C has no bounds checking and no array length stored anywhere; the programmer carries that responsibility, unlike Java or Python where arrays know their size. A pointer to an array, int (*row)[3], is different from an array of pointers, and is how two-dimensional arrays are passed around. Use / avoid. Use pointer arithmetic for iteration and buffer work with explicit bounds; avoid stepping outside the array, comparing pointers from different arrays, and trusting sizeof on a function parameter. Walkthrough: Line 5 creates arr with 10, 20, 30, 40, 50; Line 6 decays arr into pointer p aimed at the first element; Line 8 prints arr[2], *(p+2) and 2[arr], all 30, three spellings of the same access; Line 10 computes end as arr+5, one past the last element, for comparison only; Line 11 walks cur from arr while cur is below end, printing 10 20 30 40 50, incrementing cur by one element, 4 bytes, each step; Line 14 subtracts &arr[1] from &arr[4] giving distance 3 elements, printed on Line 15; Line 16 prints sizeof arr as 20, five ints of 4 bytes, and sizeof p as 8, the pointer itself; Lines 18-20 create a 2 by 3 matrix, point row at its first row as a pointer to an array of 3 ints, and print row[1][2] as 6, the second row, third column.",
      he: "מה זה. מצביע הוא משתנה שמחזיק כתובת זיכרון; קריאה דרכו, שנכתבת *p, ניגשת לערך באותה כתובת. מערך הוא בלוק רציף של איברים מטיפוס אחד. אריתמטיקת מצביעים פירושה שהוספת מספר שלם למצביע מזיזה אותו באותו מספר איברים, לא בייטים, כי המהדר מכפיל בגודל האיבר. למה זה קיים. C נותנת גישה ישירה לזיכרון לתכנות מערכות, דרייברים, עבודה משובצת וקוד קריטי לביצועים, ומערכים ומצביעים הם הדרך שבה C מייצגת מחרוזות, באפרים ומבני נתונים. בלי להבין התנוונות ואריתמטיקה, קוד C לא קריא וגלישות באפר, באג האבטחה הקלאסי, מגיעות אחריו. איך זה עובד. ברוב הביטויים שם של מערך מתנוון, מומר אוטומטית, למצביע לאיבר הראשון שלו, כך ש-arr, ו-&arr[0], ומצביע p שהושם מ-arr כולם מצביעים לאותו מקום. אינדוקס מוגדר דרך אריתמטיקה: arr[i] פירושו *(arr + i), וזו הסיבה שגם 2[arr] עובד, כי חיבור חילופי. חיסור שני מצביעים לאותו מערך נותן את המרחק באיברים כ-ptrdiff_t. מצביע אחד אחרי הסוף, arr + 5 לחמישה איברים, חוקי להחזקה ולהשוואה, מה שהופך תנאי סיום לולאה לנקיים, אבל קריאה דרכו היא התנהגות לא מוגדרת, כלומר התקן לא מבטיח כלום וכל דבר יכול לקרות. sizeof הוא היוצא מן הכלל להתנוונות: sizeof arr הוא כל המערך בבייטים, בעוד sizeof p הוא רק המצביע, 8 בייטים במכונת 64 ביט, וזו הסיבה שפונקציות שמקבלות מערכים חייבות לקבל גם את האורך. הייחוד בשפה. ל-C אין בדיקת גבולות ואין אורך מערך שמור בשום מקום; המתכנת נושא באחריות הזו, בניגוד ל-Java או Python שם מערכים יודעים את גודלם. מצביע למערך, int (*row)[3], שונה ממערך של מצביעים, והוא הדרך שבה מערכים דו-ממדיים מועברים. מתי כן ומתי לא. משתמשים באריתמטיקת מצביעים למעבר ולעבודת באפרים עם גבולות מפורשים; נמנעים מיציאה מהמערך, מהשוואת מצביעים ממערכים שונים, ומבטח ב-sizeof על פרמטר פונקציה. מעקב בקוד: שורה 5 יוצרת את arr עם 10, 20, 30, 40, 50; שורה 6 מנוונת את arr למצביע p שמכוון לאיבר הראשון; שורה 8 מדפיסה arr[2], ו-*(p+2), ו-2[arr], כולם 30, שלושה איותים של אותה גישה; שורה 10 מחשבת את end כ-arr+5, אחד אחרי האיבר האחרון, להשוואה בלבד; שורה 11 הולכת עם cur מ-arr כל עוד cur מתחת ל-end, מדפיסה 10 20 30 40 50, ומקדמת את cur באיבר אחד, 4 בייטים, בכל צעד; שורה 14 מחסרת את &arr[1] מ-&arr[4] ונותנת מרחק 3 איברים, מודפס בשורה 15; שורה 16 מדפיסה sizeof arr כ-20, חמישה int של 4 בייטים, ו-sizeof p כ-8, המצביע עצמו; שורות 18-20 יוצרות מטריצה 2 על 3, מכוונות את row לשורה הראשונה שלה כמצביע למערך של 3 int, ומדפיסות row[1][2] כ-6, השורה השנייה, העמודה השלישית."
    },
    code: `#include <stdio.h>
#include <stddef.h>

int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int *p = arr;                       // decays to &arr[0]

    printf("%d %d %d\\n", arr[2], *(p + 2), 2[arr]); // all the same

    int *end = arr + 5;                 // one past the end: compare only
    for (int *cur = arr; cur < end; cur++) printf("%d ", *cur);
    printf("\\n");

    ptrdiff_t distance = &arr[4] - &arr[1];
    printf("distance=%td elements\\n", distance);
    printf("sizeof arr=%zu, sizeof p=%zu\\n", sizeof arr, sizeof p);

    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*row)[3] = matrix;             // pointer to a whole row
    printf("row[1][2]=%d\\n", row[1][2]);
    return 0;
}`,
    output: `30 30 30
10 20 30 40 50
distance=3 elements
sizeof arr=20, sizeof p=8
row[1][2]=6`
  },
  {
    langId: "c",
    title: { en: "Memory management and valgrind thinking", he: "ניהול זיכרון וחשיבת valgrind" },
    description: {
      en: "What it is. Manual memory management means your program requests heap memory with malloc or realloc, uses it, and returns it with free, exactly once. A leak is allocated memory never freed; use-after-free is reading memory already returned; double-free is freeing twice; a dangling pointer still holds an old address after free. Valgrind is a tool that runs your program under supervision and reports these errors, and AddressSanitizer, enabled with -fsanitize=address, is a compiler-inserted checker with similar power. Why it exists. C has no garbage collector, because systems code needs predictable timing and tiny footprints, so ownership is the programmer's contract: every allocation has one clear owner and one matching free on every path, including error paths. Without discipline, long-running programs grow until they crash, and memory bugs become security holes. How it works. malloc returns NULL on failure, which must be checked. realloc grows or shrinks a block and may move it, returning a new address; assigning its result directly back to the same pointer loses the original block if it fails, leaking it, so you grow through a temporary pointer. Doubling capacity each time makes appends amortized O(1), meaning occasional expensive copies average out to constant cost per push. After free, set the pointer to NULL so accidental reuse crashes loudly instead of corrupting silently, and free(NULL) is safe. Language-specific point. This is C's defining trade: total control, zero safety net, so tools like valgrind --leak-check=full are part of the workflow, not an afterthought, because normal runs hide these bugs for months. Use / avoid. Use a destroy function per structure, check every allocation, run valgrind or sanitizers in development and tests; avoid freeing memory you do not own, returning pointers to local variables, and mixing malloc with C++ new. Walkthrough: Lines 4-8 define IntVec, a growable int array with data pointer, length and capacity; Lines 10-20 define vec_push: Line 11 checks whether the array is full, Line 12 doubles capacity or starts at 4, Line 13 reallocs into a temporary pointer tmp, Line 14 returns failure if tmp is NULL while the original block stays valid, Lines 15-16 commit the new pointer and capacity, Line 18 stores the value and increments length; Lines 22-26 define vec_destroy, freeing data, nulling the pointer, and zeroing length and capacity; Line 29 starts with an empty vector; Lines 30-32 push squares 1, 4, 9, 16, 25, growing capacity 4 then 8 on the fifth push, and destroying cleanly if any push fails; Lines 33-34 print the values and len=5 cap=8; Line 35 destroys the vector, so valgrind would report no leaks, no invalid accesses, nothing.",
      he: "מה זה. ניהול זיכרון ידני פירושו שהתוכנית שלכם מבקשת זיכרון ערימה בעזרת malloc או realloc, משתמשת בו, ומחזירה אותו בעזרת free, בדיוק פעם אחת. דליפה היא זיכרון שהוקצה ולעולם לא שוחרר; שימוש אחרי שחרור הוא קריאת זיכרון שכבר הוחזר; שחרור כפול הוא שחרור פעמיים; מצביע תלוי עדיין מחזיק כתובת ישנה אחרי free. Valgrind הוא כלי שמריץ את התוכנית שלכם תחת פיקוח ומדווח על השגיאות האלה, ו-AddressSanitizer, שמופעל עם -fsanitize=address, הוא בודק שהמהדר מכניס עם כוח דומה. למה זה קיים. ל-C אין אוסף אשפה, כי קוד מערכות צריך תזמון צפוי וטביעת רגל זעירה, אז בעלות היא החוזה של המתכנת: לכל הקצאה יש בעלים אחד ברור ו-free תואם אחד בכל מסלול, כולל מסלולי שגיאה. בלי משמעת, תוכניות ארוכות ריצה גדלות עד שהן קורסות, ובאגי זיכרון הופכים לחורי אבטחה. איך זה עובד. malloc מחזיר NULL בכשל, וחייבים לבדוק את זה. realloc מגדיל או מקטין בלוק ויכול להזיז אותו, מחזיר כתובת חדשה; השמת התוצאה שלו ישירות חזרה לאותו מצביע מאבדת את הבלוק המקורי אם הוא נכשל, ומדליפה אותו, אז מגדילים דרך מצביע זמני. הכפלת הקיבולת בכל פעם הופכת הוספות ל-O(1) בממוצע משוקלל, כלומר העתקות יקרות מדי פעם מתאזנות לעלות קבועה לכל דחיפה. אחרי free, מאפסים את המצביע ל-NULL כדי ששימוש חוזר מקרי יקרוס בקול במקום להשחית בשקט, ו-free(NULL) בטוח. הייחוד בשפה. זו העסקה המגדירה של C: שליטה מלאה, אפס רשת ביטחון, אז כלים כמו valgrind --leak-check=full הם חלק מזרימת העבודה, לא מחשבה מאוחרת, כי הרצות רגילות מסתירות את הבאגים האלה חודשים. מתי כן ומתי לא. משתמשים בפונקציית הרס לכל מבנה, בודקים כל הקצאה, מריצים valgrind או sanitizers בפיתוח ובבדיקות; נמנעים משחרור זיכרון שאינו שלכם, מהחזרת מצביעים למשתנים מקומיים, ומערבוב malloc עם new של C++. מעקב בקוד: שורות 4-8 מגדירות את IntVec, מערך int גדל עם מצביע נתונים, אורך וקיבולת; שורות 10-20 מגדירות את vec_push: שורה 11 בודקת אם המערך מלא, שורה 12 מכפילה קיבולת או מתחילה ב-4, שורה 13 עושה realloc לתוך מצביע זמני tmp, שורה 14 מחזירה כשל אם tmp הוא NULL בעוד הבלוק המקורי נשאר תקין, שורות 15-16 מקבעות את המצביע והקיבולת החדשים, שורה 18 שומרת את הערך ומקדמת אורך; שורות 22-26 מגדירות את vec_destroy, משחררת נתונים, מאפסת את המצביע, ומאפסת אורך וקיבולת; שורה 29 מתחילה עם וקטור ריק; שורות 30-32 דוחפות ריבועים 1, 4, 9, 16, 25, מגדילות קיבולת ל-4 ואז ל-8 בדחיפה החמישית, והורסות בצורה נקייה אם דחיפה כלשהי נכשלת; שורות 33-34 מדפיסות את הערכים ו-len=5 cap=8; שורה 35 הורסת את הווקטור, כך ש-valgrind היה מדווח על אפס דליפות, אפס גישות לא תקינות, כלום."
    },
    code: `#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int *data;
    size_t len;
    size_t cap;
} IntVec;

int vec_push(IntVec *v, int value) {
    if (v->len == v->cap) {
        size_t new_cap = v->cap ? v->cap * 2 : 4;
        int *tmp = realloc(v->data, new_cap * sizeof(int));
        if (tmp == NULL) return 0;      // original block still valid
        v->data = tmp;
        v->cap = new_cap;
    }
    v->data[v->len++] = value;
    return 1;
}

void vec_destroy(IntVec *v) {
    free(v->data);
    v->data = NULL;                     // dangling pointer made harmless
    v->len = v->cap = 0;
}

int main(void) {
    IntVec v = {NULL, 0, 0};
    for (int i = 1; i <= 5; i++) {
        if (!vec_push(&v, i * i)) { vec_destroy(&v); return 1; }
    }
    for (size_t i = 0; i < v.len; i++) printf("%d ", v.data[i]);
    printf("\\nlen=%zu cap=%zu\\n", v.len, v.cap);
    vec_destroy(&v);                    // valgrind: no leaks possible
    return 0;
}`,
    output: `1 4 9 16 25
len=5 cap=8`
  },
  {
    langId: "c",
    title: { en: "Function pointers and callbacks", he: "מצביעי פונקציות ו-callbacks" },
    description: {
      en: "What it is. A function pointer is a variable holding the address of a function, so code can be passed as data and called later. A callback is a function you hand to other code, which calls it back at the right moment, for each element, on each comparison, or when an event happens. A typedef gives a readable name to a function-pointer type, whose raw syntax is notoriously hard to read. Why it exists. C has no lambdas, closures or interfaces, so function pointers are how it gets generic algorithms and customization: the standard library qsort can sort any array because you supply the comparison function, and an event loop can notify your code because you registered a handler. Without them, every variation would need its own copy of the algorithm. How it works. The pointer's type includes the full signature, return type and parameter types, and calling through it looks like a normal call. Since a callback cannot capture local variables the way a closure does, the convention is a void* context pointer, an untyped address the caller passes through, which the callback casts back to the real type; that is how state travels without global variables. qsort's comparator receives pointers to elements as const void*, returns negative if the first belongs before the second, zero if equal, positive if after. Language-specific point. This is C's one mechanism for behavior-as-data, and dispatch tables, arrays of function pointers indexed by command, are its classic state-machine and interpreter pattern. The dangers match the power: a signature mismatch is undefined behavior, calling a NULL pointer crashes, and a comparator returning a - b can overflow for extreme values and flip the sign, so compare with (y > x) - (y < x) instead. Use / avoid. Use callbacks for sorting, iteration, event handling and plugin points, validating them at registration; avoid casting function pointers between signatures and avoid global state when a context pointer works. Walkthrough: Lines 4-5 typedef Op, a pointer to a function taking two ints and returning int, and Visitor, taking a value and a void* context; Lines 7-8 define add and mul with matching signatures; Lines 10-13 define cmp_desc for qsort: it casts the void pointers back to int pointers, dereferences them, and returns (y > x) - (y < x), which sorts descending without subtraction overflow; Lines 15-17 define for_each, which loops over an array and calls the visitor callback on each element, passing the context through untouched; Lines 19-21 define print_with_prefix, which casts the context back to a string and prints it before each value; Line 24 creates nums 3, 9, 1, 5; Line 25 computes the count with sizeof; Line 26 qsorts descending using cmp_desc, giving 9, 5, 3, 1; Line 27 runs for_each with the prefix n= as context, printing n=9 n=5 n=3 n=1; Lines 30-31 build a dispatch table of add and mul and call through it, printing add=7 mul=12.",
      he: "מה זה. מצביע פונקציה הוא משתנה שמחזיק את כתובת של פונקציה, כך שקוד יכול לעבור כנתונים ולהיקרא אחר כך. callback היא פונקציה שאתם מוסרים לקוד אחר, שקורא לה חזרה ברגע הנכון, לכל איבר, בכל השוואה, או כשאירוע קורה. typedef נותן שם קריא לטיפוס מצביע פונקציה, שהתחביר הגולמי שלו ידוע כקשה לקריאה. למה זה קיים. ל-C אין למדות, סגירות או ממשקים, אז מצביעי פונקציות הם הדרך שבה היא מקבלת אלגוריתמים גנריים והתאמה אישית: qsort של הספרייה הסטנדרטית יכול למיין כל מערך כי אתם מספקים את פונקציית ההשוואה, ולולאת אירועים יכולה להודיע לקוד שלכם כי רשמתם מטפל. בלעדיהם, כל וריאציה הייתה צריכה עותק משלה של האלגוריתם. איך זה עובד. טיפוס המצביע כולל את החתימה המלאה, טיפוס החזרה וטיפוסי פרמטרים, וקריאה דרכו נראית כמו קריאה רגילה. מכיוון ש-callback לא יכול ללכוד משתנים מקומיים כמו סגירה, המוסכמה היא מצביע הקשר void*, כתובת בלי טיפוס שהקורא מעביר דרך, וה-callback ממיר חזרה לטיפוס האמיתי; כך מצב נוסע בלי משתנים גלובליים. פונקציית ההשוואה של qsort מקבלת מצביעים לאיברים כ-const void*, מחזירה שלילי אם הראשון שייך לפני השני, אפס אם שווים, חיובי אם אחרי. הייחוד בשפה. זה המנגנון היחיד של C להתנהגות כנתונים, וטבלאות ניתוב, מערכים של מצביעי פונקציות ממופתחים לפי פקודה, הן תבנית מכונת המצבים והמפרש הקלאסית שלה. הסכנות תואמות את הכוח: אי התאמת חתימה היא התנהגות לא מוגדרת, קריאה דרך מצביע NULL קורסת, ופונקציית השוואה שמחזירה a - b יכולה לגלוש לערכים קיצוניים ולהפוך את הסימן, אז משווים בעזרת (y > x) - (y < x) במקום. מתי כן ומתי לא. כן למיון, למעבר, לטיפול באירועים ולנקודות תוספים, עם אימות בזמן הרישום; נמנעים מהמרת מצביעי פונקציות בין חתימות וממצב גלובלי כשמצביע הקשר עובד. מעקב בקוד: שורות 4-5 מגדירות typedef בשם Op, מצביע לפונקציה שמקבלת שני int ומחזירה int, ו-Visitor, שמקבל ערך והקשר void*; שורות 7-8 מגדירות את add ו-mul עם חתימות תואמות; שורות 10-13 מגדירות את cmp_desc עבור qsort: היא ממירה את מצביעי ה-void חזרה למצביעי int, קוראת דרכם, ומחזירה (y > x) - (y < x), שממיין בסדר יורד בלי גלישת חיסור; שורות 15-17 מגדירות את for_each, שעובר על מערך וקורא ל-callback המבקר על כל איבר, מעביר את ההקשר דרך בלי לגעת בו; שורות 19-21 מגדירות את print_with_prefix, שממירה את ההקשר חזרה למחרוזת ומדפיסה אותו לפני כל ערך; שורה 24 יוצרת את nums עם 3, 9, 1, 5; שורה 25 מחשבת את הספירה בעזרת sizeof; שורה 26 ממיינת בסדר יורד בעזרת cmp_desc, ונותנת 9, 5, 3, 1; שורה 27 מריצה את for_each עם הקידומת n= כהקשר, מדפיסה n=9 n=5 n=3 n=1; שורות 30-31 בונות טבלת ניתוב של add ו-mul וקוראות דרכה, מדפיסות add=7 mul=12."
    },
    code: `#include <stdio.h>
#include <stdlib.h>

typedef int (*Op)(int, int);            // readable function-pointer type
typedef void (*Visitor)(int value, void *context);

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int cmp_desc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (y > x) - (y < x);           // no subtraction, no overflow
}

void for_each(const int *arr, size_t n, Visitor visit, void *context) {
    for (size_t i = 0; i < n; i++) visit(arr[i], context);
}

void print_with_prefix(int value, void *context) {
    printf("%s%d ", (const char *)context, value);
}

int main(void) {
    int nums[] = {3, 9, 1, 5};
    size_t n = sizeof nums / sizeof nums[0];
    qsort(nums, n, sizeof(int), cmp_desc);
    for_each(nums, n, print_with_prefix, "n=");
    printf("\\n");

    Op ops[] = {add, mul};              // dispatch table
    printf("add=%d mul=%d\\n", ops[0](3, 4), ops[1](3, 4));
    return 0;
}`,
    output: `n=9 n=5 n=3 n=1
add=7 mul=12`
  },
  // C#
  {
    langId: "csharp",
    title: { en: "async/await in depth and ConfigureAwait", he: "async/await לעומק ו-ConfigureAwait" },
    description: {
      en: "What it is. async/await is C# syntax for asynchronous operations, work that completes later, like network or disk I/O, without blocking a thread while waiting. An async method returns a Task, a handle to work in progress; await suspends the method until that task completes, then resumes, while the thread returns to the pool to do other work. A synchronization context is the environment that decides where resumed code runs, for example the UI thread in a desktop app. ConfigureAwait(false) says: resume on any thread, I do not need the original context. A CancellationToken is a cooperative stop signal passed down the call chain. Why it exists. Blocking threads on I/O wastes the thread pool and freezes user interfaces; callback style avoids blocking but shreds readability. async/await keeps straight-line code, with try/catch and loops, while freeing the thread during waits. How it works. The compiler rewrites an async method into a state machine that can pause at each await and resume with locals intact. By default await captures the current context and posts the continuation back to it, which UI code wants, because UI elements may only be touched from the UI thread, but library code usually does not care, and capturing can deadlock when a caller blocks with .Result or .Wait on a task whose continuation needs that same blocked thread. Task.WhenAll starts several tasks and awaits them together, so independent operations overlap instead of queueing. Cancellation is cooperative: the token is checked by operations like Task.Delay, which then throw OperationCanceledException. Language-specific point. C# async is built into the language and runtime, and the ConfigureAwait distinction exists precisely because C# serves both UI apps with a context and server libraries without one. async void is only for event handlers; its exceptions cannot be caught by a caller and crash the process. Use / avoid. Use async all the way down, pass tokens through every layer, WhenAll for independent work, ConfigureAwait(false) in libraries; avoid blocking on tasks, avoid async void, and do not fake async by wrapping CPU work in Task.Run on a server. Walkthrough: Lines 8-12 define LoadAsync, an async method taking a name and a token: Line 10 awaits a 20-millisecond delay with ConfigureAwait(false), library style, and Line 11 returns the name plus loaded; Line 16 creates a CancellationTokenSource, the object that can signal cancellation; Lines 19-21 start LoadAsync for Dana and Noam and await both with Task.WhenAll, so the two delays overlap and total time is about 20 milliseconds, not 40, with results kept in argument order; Line 22 prints Dana loaded, Noam loaded; Line 24 cancels the source; Lines 25-32 call LoadAsync again with the already-cancelled token, Task.Delay throws OperationCanceledException immediately, the catch prints cancelled as expected. Note Main itself is async Task, so the whole program awaits instead of blocking.",
      he: "מה זה. async/await הוא תחביר C# לפעולות אסינכרוניות, עבודה שמסתיימת אחר כך, כמו קלט/פלט של רשת או דיסק, בלי לחסום חוט בזמן ההמתנה. שיטה אסינכרונית מחזירה Task, ידית לעבודה בתהליך; await משעה את השיטה עד שאותה משימה מסתיימת, ואז ממשיך, בעוד החוט חוזר למאגר לעשות עבודה אחרת. הקשר סנכרון הוא הסביבה שמחליטה היכן קוד שממשיך רץ, למשל חוט הממשק באפליקציית שולחן עבודה. ConfigureAwait(false) אומר: המשך על כל חוט, אני לא צריך את ההקשר המקורי. CancellationToken הוא אות עצירה שיתופי שמועבר במורד שרשרת הקריאות. למה זה קיים. חסימת חוטים על קלט/פלט מבזבזת את מאגר החוטים ומקפיאה ממשקי משתמש; סגנון קריאות חוזרות נמנע מחסימה אבל קורע קריאות. async/await שומר קוד בקו ישר, עם try/catch ולולאות, תוך שחרור החוט בזמן המתנות. איך זה עובד. המהדר משכתב שיטה אסינכרונית למכונת מצבים שיכולה לעצור בכל await ולהמשיך עם משתנים מקומיים שלמים. כברירת מחדל await לוכד את ההקשר הנוכחי ומפרסם את ההמשך חזרה אליו, מה שקוד ממשק רוצה, כי באלמנטי ממשק מותר לגעת רק מחוט הממשק, אבל לקוד ספרייה בדרך כלל לא אכפת, והלכידה יכולה לקפוא כשקורא חוסם עם .Result או .Wait על משימה שההמשך שלה צריך את אותו חוט חסום. Task.WhenAll מתחיל כמה משימות ומחכה להן יחד, כך שפעולות בלתי תלויות חופפות במקום לעמוד בתור. ביטול הוא שיתופי: הטוקן נבדק על ידי פעולות כמו Task.Delay, שזורקות אז OperationCanceledException. הייחוד בשפה. async ב-C# מובנה בשפה ובזמן הריצה, וההבחנה של ConfigureAwait קיימת בדיוק כי C# משרתת גם אפליקציות ממשק עם הקשר וגם ספריות שרת בלעדיו. async void הוא רק למטפלי אירועים; החריגות שלו לא יכולות להיתפס על ידי קורא ומפילות את התהליך. מתי כן ומתי לא. async עד הסוף למטה, מעבירים טוקנים דרך כל שכבה, WhenAll לעבודה בלתי תלויה, ConfigureAwait(false) בספריות; נמנעים מחסימה על משימות, מ-async void, ולא מזייפים async על ידי עטיפת עבודת מעבד ב-Task.Run בשרת. מעקב בקוד: שורות 8-12 מגדירות את LoadAsync, שיטה אסינכרונית שמקבלת שם וטוקן: שורה 10 מחכה לעיכוב של 20 אלפיות שנייה עם ConfigureAwait(false), סגנון ספרייה, ושורה 11 מחזירה את השם ועוד loaded; שורה 16 יוצרת CancellationTokenSource, האובייקט שיכול לאותת ביטול; שורות 19-21 מתחילות את LoadAsync עבור Dana ו-Noam ומחכות לשניהם בעזרת Task.WhenAll, כך ששני העיכובים חופפים והזמן הכולל בערך 20 אלפיות שנייה, לא 40, עם תוצאות שמורות בסדר הארגומנטים; שורה 22 מדפיסה Dana loaded, Noam loaded; שורה 24 מבטלת את המקור; שורות 25-32 קוראות ל-LoadAsync שוב עם הטוקן שכבר בוטל, Task.Delay זורק OperationCanceledException מיד, ה-catch מדפיס cancelled as expected. שימו לב ש-Main עצמו הוא async Task, כך שכל התוכנית מחכה במקום לחסום."
    },
    code: `using System;
using System.Threading;
using System.Threading.Tasks;

class Program
{
    // Library-style code: do not capture the caller's context
    static async Task<string> LoadAsync(string name, CancellationToken ct)
    {
        await Task.Delay(20, ct).ConfigureAwait(false);
        return name + " loaded";
    }

    static async Task Main()
    {
        using var cts = new CancellationTokenSource();

        // Independent operations run concurrently, not one by one
        string[] results = await Task.WhenAll(
            LoadAsync("Dana", cts.Token),
            LoadAsync("Noam", cts.Token));
        Console.WriteLine(string.Join(", ", results));

        cts.Cancel();
        try
        {
            await LoadAsync("Late", cts.Token);
        }
        catch (OperationCanceledException)
        {
            Console.WriteLine("cancelled as expected");
        }
    }
}`,
    output: `Dana loaded, Noam loaded
cancelled as expected`
  },
  {
    langId: "csharp",
    title: { en: "Advanced LINQ: deferred execution", he: "LINQ מתקדם: ביצוע נדחה" },
    description: {
      en: "What it is. LINQ, Language Integrated Query, is C#'s set of query operators over collections, like Where for filtering and Select for projecting each element into a new shape. Deferred execution means defining a query runs nothing: the query is a recipe, and it executes only when enumerated, for example by foreach, ToList, Count or string.Join, and it re-executes from scratch on every enumeration, reading the source as it is at that moment. Materializing means forcing execution and storing the results, usually with ToList or ToArray. Why it exists. Laziness lets you compose queries in stages, pass them around, and pay only for what you consume; a query over a million rows with Take(5) stops after five matches instead of processing everything. The price is surprise: the data can change between defining and enumerating, and an expensive query enumerated in a loop runs again and again. How it works. Where and Select return iterator objects that pull elements from the source one at a time when enumerated; nothing is copied at definition time. ToList enumerates once and snapshots the results into a list, freezing them. Operators like Count, Sum, First and ToList are immediate; Where, Select, OrderBy and Take are deferred, though OrderBy must buffer everything once enumeration starts. Language-specific point. In C# the same LINQ syntax works over in-memory collections and, through expression trees covered next, over databases, so deferred execution also means a database query is not sent until you enumerate, and enumerating twice sends it twice. Use / avoid. Materialize when you will enumerate more than once, when the source may change, or when the query is expensive; keep deferred when composing or streaming; avoid modifying a collection while a deferred query over it is being enumerated, which throws. Walkthrough: Lines 12-16 create a list with Apple priced 3 and Cake priced 25; Line 18 defines query as products filtered to price below 10, projected to names, and at this moment nothing has run, no filtering, no list of names exists; Line 20 adds Mango priced 7 to the source list after the query was defined; Line 21 enumerates the query through string.Join, execution finally happens against the current list, so Mango is included and Apple, Mango prints; Line 23 materializes the query with ToList into a snapshot list; Line 24 adds Kiwi priced 4 to the source; Line 25 prints the snapshot, still Apple, Mango, because materialized results no longer track the source. If Line 25 printed the query instead, Kiwi would appear, and the filter would run a third time.",
      he: "מה זה. LINQ, קיצור של Language Integrated Query, הוא סט אופרטורי השאילתה של C# על אוספים, כמו Where לסינון ו-Select להשלכת כל איבר לצורה חדשה. ביצוע נדחה פירושו שהגדרת שאילתה לא מריצה כלום: השאילתה היא מתכון, והיא מתבצעת רק כשמונים אותה, למשל בעזרת foreach, ToList, Count או string.Join, והיא מתבצעת מחדש מההתחלה בכל מנייה, קוראת את המקור כפי שהוא באותו רגע. מימוש (materializing) פירושו הכרחת ביצוע ושמירת התוצאות, בדרך כלל בעזרת ToList או ToArray. למה זה קיים. עצלות מאפשרת להרכיב שאילתות בשלבים, להעביר אותן הלאה, ולשלם רק על מה שצורכים; שאילתה על מיליון שורות עם Take(5) עוצרת אחרי חמש התאמות במקום לעבד הכול. המחיר הוא הפתעה: הנתונים יכולים להשתנות בין ההגדרה למנייה, ושאילתה יקרה שנמנית בתוך לולאה רצה שוב ושוב. איך זה עובד. Where ו-Select מחזירים אובייקטי איטרטור שמושכים איברים מהמקור אחד בכל פעם כשמונים אותם; שום דבר לא מועתק בזמן ההגדרה. ToList מונה פעם אחת ומקפיא את התוצאות לתוך רשימה. אופרטורים כמו Count, Sum, First ו-ToList הם מיידיים; Where, Select, OrderBy ו-Take נדחים, אף על פי ש-OrderBy חייב לאגור הכול ברגע שהמנייה מתחילה. הייחוד בשפה. ב-C# אותו תחביר LINQ עובד על אוספים בזיכרון וגם, דרך עצי ביטוי שמכוסים בנושא הבא, על מסדי נתונים, כך שביצוע נדחה אומר גם ששאילתת מסד נתונים לא נשלחת עד שמונים אותה, ומנייה פעמיים שולחת אותה פעמיים. מתי כן ומתי לא. מממשים כשמונים יותר מפעם אחת, כשהמקור עלול להשתנות, או כשהשאילתה יקרה; שומרים נדחה כשמרכיבים או מזרימים; נמנעים משינוי אוסף בזמן ששאילתה נדחה עליו נמנית, מה שזורק שגיאה. מעקב בקוד: שורות 12-16 יוצרות רשימה עם Apple במחיר 3 ו-Cake במחיר 25; שורה 18 מגדירה את query כמוצרים מסוננים למחיר מתחת ל-10, מושלכים לשמות, וברגע זה שום דבר לא רץ, אין סינון, אין רשימת שמות; שורה 20 מוסיפה את Mango במחיר 7 לרשימת המקור אחרי שהשאילתה הוגדרה; שורה 21 מונה את השאילתה דרך string.Join, הביצוע סוף סוף קורה על הרשימה הנוכחית, כך ש-Mango נכלל ו-Apple, Mango מודפס; שורה 23 מממשת את השאילתה בעזרת ToList לתוך רשימת תמונת מצב; שורה 24 מוסיפה את Kiwi במחיר 4 למקור; שורה 25 מדפיסה את תמונת המצב, עדיין Apple, Mango, כי תוצאות ממומשות כבר לא עוקבות אחר המקור. אם שורה 25 הייתה מדפיסה את השאילתה במקום, Kiwi היה מופיע, והסינון היה רץ פעם שלישית."
    },
    code: `using System;
using System.Collections.Generic;
using System.Linq;

record Product(string Name, int Price);

class Program
{
    static void Main()
    {
        // The source list, before the query is defined
        var products = new List<Product>
        {
            new("Apple", 3),
            new("Cake", 25),
        };

        var query = products.Where(p => p.Price < 10).Select(p => p.Name);

        products.Add(new Product("Mango", 7)); // added AFTER defining query
        Console.WriteLine(string.Join(", ", query)); // Mango is included

        var materialized = query.ToList();     // snapshot from here on
        products.Add(new Product("Kiwi", 4));
        Console.WriteLine(string.Join(", ", materialized)); // no Kiwi
    }
}`,
    output: `Apple, Mango
Apple, Mango`
  },
  {
    langId: "csharp",
    title: { en: "Expression trees: code as data", he: "עצי ביטוי: קוד כנתונים" },
    description: {
      en: "What it is. A lambda like p => p.Price < 10 can be captured in two ways. As a Func<Product, bool> it is compiled executable code, a delegate you can invoke but cannot inspect. As an Expression<Func<Product, bool>> it is an expression tree: a data structure describing the code, with nodes for the parameter p, the property access p.Price, the constant 10 and the less-than comparison. Why it exists. A database provider such as EF Core cannot run your C# delegate inside SQL Server; it needs to translate the predicate into SQL, WHERE Price < 10, so filtering happens in the database and only matching rows travel back. Without expression trees, LINQ to databases would pull every row into memory and filter locally, which is slow and sometimes catastrophic. How it works. When a method expects an Expression, the compiler builds the tree instead of emitting code; that is why the same lambda syntax produces data in one place and a delegate in another, decided purely by the target type. A provider walks the tree node by node and translates what it understands, throwing for constructs it cannot translate. Calling Compile() on the tree turns it back into an executable delegate for in-memory use, at some runtime cost. Language-specific point. This dual life of lambdas is a distinctive C# feature: IEnumerable queries take Func delegates and run locally, IQueryable queries take Expression trees and translate, and accidentally passing a plain Func to a database query silently switches to client-side evaluation. Use / avoid. Use expression trees when writing providers, dynamic query builders, or rules engines that must inspect logic; in everyday code just write lambdas and let the target type decide; avoid Compile() in hot loops, cache the compiled delegate instead. Walkthrough: Lines 12-16 create the product list, Apple 3 and Cake 25; Line 18 declares cheap as Expression<Func<Product, bool>>, so the lambda p => p.Price < 10 is stored as a tree, not compiled; Line 19 prints the tree, and its ToString reconstructs p => (p.Price < 10), proof that the structure is inspectable data; Line 21 calls cheap.Compile() to turn the tree into a runnable Func, then uses it in Where over the in-memory list and projects names; Line 22 prints Apple, because Cake at 25 fails the predicate. In a real EF Core query, Line 21 would instead hand the tree to the provider, which would generate SQL and never load Cake into memory at all.",
      he: "מה זה. למדא כמו p => p.Price < 10 יכולה להילכד בשתי דרכים. כ-Func<Product, bool> היא קוד ביצועי מקומפל, delegate שאפשר להפעיל אבל לא לבדוק. כ-Expression<Func<Product, bool>> היא עץ ביטוי: מבנה נתונים שמתאר את הקוד, עם צמתים לפרמטר p, לגישת המאפיין p.Price, לקבוע 10 ולהשוואת הקטן-מ. למה זה קיים. ספק מסד נתונים כמו EF Core לא יכול להריץ את ה-delegate של C# בתוך SQL Server; הוא צריך לתרגם את הפרדיקט ל-SQL, כלומר WHERE Price < 10, כדי שהסינון יקרה במסד הנתונים ורק שורות מתאימות יחזרו. בלי עצי ביטוי, LINQ למסדי נתונים היה מושך כל שורה לזיכרון ומסנן מקומית, מה שאיטי ולעיתים קטסטרופלי. איך זה עובד. כששיטה מצפה ל-Expression, המהדר בונה את העץ במקום לפלוט קוד; זו הסיבה שאותו תחביר למדא מייצר נתונים במקום אחד ו-delegate במקום אחר, בהחלטה של טיפוס היעד בלבד. ספק הולך על העץ צומת אחרי צומת ומתרגם את מה שהוא מבין, וזורק על מבנים שהוא לא יכול לתרגם. קריאת Compile() על העץ הופכת אותו חזרה ל-delegate ביצועי לשימוש בזיכרון, בעלות זמן ריצה מסוימת. הייחוד בשפה. החיים הכפולים האלה של למדות הם תכונה ייחודית של C#: שאילתות IEnumerable מקבלות delegate מסוג Func ורצות מקומית, שאילתות IQueryable מקבלות עצי Expression ומתרגמות, והעברת Func רגיל בטעות לשאילתת מסד נתונים עוברת בשקט להערכה בצד הלקוח. מתי כן ומתי לא. כן כשכותבים ספקים, בוני שאילתות דינמיים, או מנועי חוקים שחייבים לבדוק לוגיקה; בקוד יומיומי פשוט כותבים למדות ונותנים לטיפוס היעד להחליט; נמנעים מ-Compile() בלולאות חמות, שומרים את ה-delegate המקומפל במטמון במקום. מעקב בקוד: שורות 12-16 יוצרות את רשימת המוצרים, Apple במחיר 3 ו-Cake במחיר 25; שורה 18 מצהירה על cheap כ-Expression<Func<Product, bool>>, כך שהלמדא p => p.Price < 10 נשמרת כעץ, לא מקומפלת; שורה 19 מדפיסה את העץ, וה-ToString שלו משחזר p => (p.Price < 10), הוכחה שהמבנה הוא נתונים שניתן לבדוק; שורה 21 קוראת cheap.Compile() כדי להפוך את העץ ל-Func רץ, ואז משתמשת בו ב-Where על הרשימה בזיכרון ומשליכה שמות; שורה 22 מדפיסה Apple, כי Cake במחיר 25 נכשל בפרדיקט. בשאילתת EF Core אמיתית, שורה 21 הייתה מוסרת במקום את העץ לספק, שהיה מייצר SQL ולעולם לא טוען את Cake לזיכרון בכלל."
    },
    code: `using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;

record Product(string Name, int Price);

class Program
{
    static void Main()
    {
        var products = new List<Product>
        {
            new("Apple", 3),
            new("Cake", 25),
        };

        Expression<Func<Product, bool>> cheap = p => p.Price < 10;
        Console.WriteLine(cheap);

        var names = products.Where(cheap.Compile()).Select(p => p.Name);
        Console.WriteLine(string.Join(", ", names));
    }
}`,
    output: `p => (p.Price < 10)
Apple`
  },
  {
    langId: "csharp",
    title: { en: "Records: immutable data with value equality", he: "Records: נתונים לא משתנים עם שוויון ערך" },
    description: {
      en: "What it is. A record is a C# type designed for data: you declare its properties in a parameter list, and the compiler generates a constructor, init-only properties (settable at creation, then read-only), value-based equality, a hash code, a readable ToString, and a copy mechanism through the with expression. Value equality means two records are equal when all their property values are equal, unlike classes where equality normally means the same object in memory. Why it exists. Data-carrying types, DTOs, events, coordinates, money, used to need pages of boilerplate for properties, Equals, GetHashCode and ToString, and forgetting one piece caused subtle bugs, like two identical-looking objects failing a dictionary lookup. Records make the correct behavior the default in one line. How it works. The positional parameters become public properties; equality compares them all, and GetHashCode matches, so records work correctly in HashSet and as dictionary keys. A with expression creates a copy with some properties changed, leaving the original untouched, which fits immutable design: instead of mutating, you produce a new version. Records can inherit from other records, and equality also checks the exact type. Immutability is shallow: if a property is a mutable List, the list contents can still change. Language-specific point. C# records are reference types by default, record struct exists for value types, and they pair with pattern matching, covered next, because their shape is transparent. Use / avoid. Use records for immutable data, messages and return values with several fields; avoid them for entities with identity and a lifecycle, like a bank account object that changes over time, where a class with methods fits better. Walkthrough: Line 3 declares record Student with Name and Score in one line, generating everything described above; Lines 9-10 create two separate Student objects, a and b, both Dana with score 90; Line 11 prints a, and the generated ToString shows Student { Name = Dana, Score = 90 }; Line 12 prints a == b as True, value equality, even though they are different objects, where a plain class would print False; Line 13 uses with to copy a with Score changed to 95 into c, and prints c; Line 14 prints a.Score, still 90, proving the original was not mutated.",
      he: "מה זה. Record הוא טיפוס C# שמתוכנן לנתונים: מצהירים על המאפיינים שלו ברשימת פרמטרים, והמהדר מייצר בנאי, מאפייני init בלבד (ניתנים לקביעה ביצירה, אחר כך לקריאה בלבד), שוויון מבוסס ערך, hash code, ToString קריא, ומנגנון העתקה דרך ביטוי with. שוויון ערך פירושו ששני records שווים כשכל ערכי המאפיינים שלהם שווים, בניגוד למחלקות שם שוויון בדרך כלל פירושו אותו אובייקט בזיכרון. למה זה קיים. טיפוסים נושאי נתונים, DTO, אירועים, קואורדינטות, כסף, נזקקו פעם לעמודי קוד חוזר למאפיינים, Equals, GetHashCode ו-ToString, ושכחת חתיכה אחת גרמה לבאגים עדינים, כמו שני אובייקטים שנראים זהים שנכשלים בחיפוש במילון. Records הופכים את ההתנהגות הנכונה לברירת מחדל בשורה אחת. איך זה עובד. הפרמטרים המיקומיים הופכים למאפיינים ציבוריים; השוויון משווה את כולם, ו-GetHashCode תואם, כך ש-records עובדים נכון ב-HashSet וכמפתחות מילון. ביטוי with יוצר עותק עם חלק מהמאפיינים שונו, ומשאיר את המקור לא נגוע, מה שמתאים לעיצוב לא משתנה: במקום לשנות, מייצרים גרסה חדשה. Records יכולים לרשת מ-records אחרים, והשוויון בודק גם את הטיפוס המדויק. האי-שינוי רדוד: אם מאפיין הוא List משתנה, תוכן הרשימה עדיין יכול להשתנות. הייחוד בשפה. records ב-C# הם טיפוסי הפניה כברירת מחדל, record struct קיים לטיפוסי ערך, והם מתחברים ל-pattern matching, שמכוסה בנושא הבא, כי הצורה שלהם שקופה. מתי כן ומתי לא. כן לנתונים לא משתנים, להודעות ולערכי החזרה עם כמה שדות; לא לישויות עם זהות ומחזור חיים, כמו אובייקט חשבון בנק שמשתנה עם הזמן, שם מחלקה עם שיטות מתאימה יותר. מעקב בקוד: שורה 3 מצהירה על record בשם Student עם Name ו-Score בשורה אחת, ומייצרת את כל מה שתואר למעלה; שורות 9-10 יוצרות שני אובייקטי Student נפרדים, a ו-b, שניהם Dana עם ציון 90; שורה 11 מדפיסה את a, וה-ToString המיוצר מראה Student { Name = Dana, Score = 90 }; שורה 12 מדפיסה a == b כ-True, שוויון ערך, אף על פי שהם אובייקטים שונים, שם מחלקה רגילה הייתה מדפיסה False; שורה 13 משתמשת ב-with כדי להעתיק את a עם Score ששונה ל-95 לתוך c, ומדפיסה את c; שורה 14 מדפיסה את a.Score, עדיין 90, ומוכיחה שהמקור לא שונה."
    },
    code: `using System;

record Student(string Name, int Score);

class Program
{
    static void Main()
    {
        var a = new Student("Dana", 90);
        var b = new Student("Dana", 90);
        Console.WriteLine(a);
        Console.WriteLine(a == b);
        var c = a with { Score = 95 }; Console.WriteLine(c);
        Console.WriteLine(a.Score);
    }
}`,
    output: `Student { Name = Dana, Score = 90 }
True
Student { Name = Dana, Score = 95 }
90`
  },
  {
    langId: "csharp",
    title: { en: "Advanced pattern matching in depth", he: "Pattern matching מתקדם לעומק" },
    description: {
      en: "What it is. Pattern matching tests a value's shape and extracts its parts in one expression. A switch expression returns a value by trying arms, each arm being a pattern, an optional when guard (an extra boolean condition), and a result. The patterns here: type pattern (Circle c), property pattern (Circle { Radius: > 0 }, checking a property against a relational pattern), var pattern (capturing a value into a new variable), list pattern ([>= 90, ..], matching array shape, where .. is the slice pattern matching any number of remaining elements), discard pattern (_ matching anything), and the null pattern. Why it exists. Without patterns, classifying shapes or inputs means nested if-else chains with casts, temporary variables and repeated property access, where forgetting a case is easy and the compiler cannot help. Patterns turn that into a readable table the compiler checks. How it works. Arms are tried top to bottom; the first matching pattern whose guard also passes wins, so order matters: a general arm placed before a specific one shadows it, and the compiler warns when it can prove an arm unreachable. When the possible types are known, for example a closed record hierarchy, the compiler can demand exhaustiveness, meaning every case covered, with a discard arm as the explicit fallback. Language-specific point. C# patterns compose: property, relational, logical (and, or, not) and list patterns nest inside each other, and records expose their shape for matching, which together replace much visitor-pattern and casting code. Use / avoid. Use switch expressions for classification and state machines, specific arms before general ones; avoid giant switches doing work that belongs in polymorphic methods, and avoid guards with side effects, since they may run during matching attempts. Walkthrough: Lines 4-6 declare an abstract record Shape with Circle and Rectangle records deriving from it; Lines 10-18 define Describe as a switch expression: Line 12 matches a Circle whose Radius is above 0 and captures it as c; Lines 13-14 match a Rectangle, capture Width as w and Height as h, and the when guard requires w equals h, so squares get their own label; Line 15 matches any remaining Rectangle; Line 16 matches null; Line 17 discards anything else as unknown; Lines 20-27 define Grade over int arrays: Line 22 matches the empty list, Line 23 matches a first element at least 90 followed by anything, Line 24 matches exactly three elements with the third at least 90, where _ discards the first two, Line 25 captures the first element and guards it below 50; Lines 31-34 build shapes Circle(2), Rectangle(3,3), Rectangle(2,5) and null, printing circle r=2, square 3x3, rectangle 2x5, nothing; Line 35 grades 95, 70, 60 as strong start because the first element matches Line 23; Line 36 grades 40, 80, 85 as rough start, because Line 23 fails, Line 24 fails since 85 is below 90, and Line 25 matches with first below 50.",
      he: "מה זה. Pattern matching בודק את צורתו של ערך ומחלץ את חלקיו בביטוי אחד. ביטוי switch מחזיר ערך על ידי ניסיון זרועות, כל זרוע היא תבנית, מגן when אופציונלי (תנאי בוליאני נוסף), ותוצאה. התבניות כאן: תבנית טיפוס (Circle c), תבנית מאפיין (Circle { Radius: > 0 }, שבודקת מאפיין מול תבנית יחס), תבנית var (לוכדת ערך לתוך משתנה חדש), תבנית רשימה ([>= 90, ..], שמתאימה צורת מערך, שם .. היא תבנית הפרוסה שמתאימה כל מספר של איברים נותרים), תבנית השלכה (_ שמתאימה הכול), ותבנית null. למה זה קיים. בלי תבניות, סיווג צורות או קלטים פירושו שרשראות if-else מקוננות עם המרות, משתנים זמניים וגישה חוזרת למאפיינים, שם קל לשכוח מקרה והמהדר לא יכול לעזור. תבניות הופכות את זה לטבלה קריאה שהמהדר בודק. איך זה עובד. זרועות מנוסות מלמעלה למטה; התבנית המתאימה הראשונה שגם המגן שלה עובר מנצחת, אז הסדר חשוב: זרוע כללית לפני ספציפית מסתירה אותה, והמהדר מזהיר כשהוא יכול להוכיח שזרוע בלתי נגישה. כשהטיפוסים האפשריים ידועים, למשל היררכיית records סגורה, המהדר יכול לדרוש מיצוי, כלומר כל מקרה מכוסה, עם זרוע השלכה כחלופה המפורשת. הייחוד בשפה. תבניות C# מתחברות: תבניות מאפיין, יחס, לוגיקה (and, or, not) ורשימה מקוננות זו בתוך זו, ו-records חושפים את צורתם להתאמה, ויחד הם מחליפים הרבה קוד תבנית מבקר והמרות. מתי כן ומתי לא. כן לסיווג ולמכונות מצבים, זרועות ספציפיות לפני כלליות; נמנעים מ-switch ענקיים שעושים עבודה ששייכת לשיטות פולימורפיות, וממגנים עם תופעות לוואי, כי הם עלולים לרוץ בזמן ניסיונות התאמה. מעקב בקוד: שורות 4-6 מצהירות על record מופשט Shape עם records בשם Circle ו-Rectangle שיורשים ממנו; שורות 10-18 מגדירות את Describe כביטוי switch: שורה 12 מתאימה Circle שה-Radius שלו מעל 0 ולוכדת אותו כ-c; שורות 13-14 מתאימות Rectangle, לוכדות Width כ-w ו-Height כ-h, ומגן ה-when דורש w שווה h, כך שריבועים מקבלים תווית משלהם; שורה 15 מתאימה כל Rectangle נותר; שורה 16 מתאימה null; שורה 17 משליכה כל דבר אחר כלא ידוע; שורות 20-27 מגדירות את Grade על מערכי int: שורה 22 מתאימה את הרשימה הריקה, שורה 23 מתאימה איבר ראשון לפחות 90 ואחריו כל דבר, שורה 24 מתאימה בדיוק שלושה איברים עם השלישי לפחות 90, שם _ משליך את שני הראשונים, שורה 25 לוכדת את האיבר הראשון ומגינה עליו מתחת ל-50; שורות 31-34 בונות צורות Circle(2), Rectangle(3,3), Rectangle(2,5) ו-null, מדפיסות circle r=2, square 3x3, rectangle 2x5, nothing; שורה 35 מדרגת 95, 70, 60 כ-strong start כי האיבר הראשון מתאים לשורה 23; שורה 36 מדרגת 40, 80, 85 כ-rough start, כי שורה 23 נכשלת, שורה 24 נכשלת מכיוון ש-85 מתחת ל-90, ושורה 25 מתאימה עם ראשון מתחת ל-50."
    },
    code: `using System;
using System.Collections.Generic;

abstract record Shape;
record Circle(double Radius) : Shape;
record Rectangle(double Width, double Height) : Shape;

class Program
{
    static string Describe(Shape? shape) => shape switch
    {
        Circle { Radius: > 0 } c => $"circle r={c.Radius}",
        Rectangle { Width: var w, Height: var h } when w == h
            => $"square {w}x{h}",
        Rectangle r => $"rectangle {r.Width}x{r.Height}",
        null => "nothing",
        _ => "unknown shape",
    };

    static string Grade(int[] scores) => scores switch
    {
        [] => "empty",
        [>= 90, ..] => "strong start",       // list pattern with slice
        [_, _, >= 90] => "strong finish",
        [var first, ..] when first < 50 => "rough start",
        _ => "mixed",
    };

    static void Main()
    {
        var shapes = new List<Shape?> {
            new Circle(2), new Rectangle(3, 3), new Rectangle(2, 5), null
        };
        foreach (var shape in shapes) Console.WriteLine(Describe(shape));
        Console.WriteLine(Grade(new[] { 95, 70, 60 }));
        Console.WriteLine(Grade(new[] { 40, 80, 85 }));
    }
}`,
    output: `circle r=2
square 3x3
rectangle 2x5
nothing
strong start
rough start`
  },
  // Java: references, collections, OOP, exceptions, threads, JVM, NIO, tests
  {
    langId: "java",
    title: { en: "References, heap, stack and GC in depth", he: "הפניות, heap, stack ו-GC לעומק" },
    description: {
      en: "What it is. The stack is memory for method calls: each call pushes a frame holding its local variables, and the frame disappears when the method returns. The heap is the large shared area where all objects and arrays live. A reference is a value that points to a heap object; a local variable of object type holds a reference, not the object itself. Primitive types like int and boolean hold their value directly. The garbage collector, GC, automatically frees heap objects that are no longer reachable from roots, meaning stack frames, static fields and a few other starting points. Why it exists. This model explains the most common Java surprises: why two variables can see each other's changes, why a method can modify your list but cannot replace it, and why you never free memory manually yet can still leak by keeping references alive in a growing static collection. How it works. Java is strictly pass-by-value: arguments are copied into parameters. For primitives the copy is the value; for objects the copy is the reference, so caller and method point at the same heap object. Mutating through the reference is visible to both; reseating the parameter to a new object changes only the method's local copy. Aliasing, two references to one object, is the same phenomenon between variables. When no root can reach an object, the GC may reclaim it at some unspecified time; there is no destructor and no deterministic cleanup, which is why files and connections need explicit closing. Language-specific point. Unlike C++, Java objects never live on the stack and never copy by assignment; unlike Python, primitives are not objects, which is why wrapper classes like Integer exist. Use / avoid. Rely on this model when reasoning about sharing and mutation, copy collections defensively when a caller must not see your changes, and avoid finalizers; use try-with-resources for anything that must close promptly. Walkthrough: Lines 5-7 define addName, which receives a copy of a list reference and adds Maya to that shared heap list; Lines 10-13 define replace, which reseats its parameter to a brand-new list and adds Ghost there, affecting only its local copy; Line 16 creates the names list on the heap with Dana and Noam, the local variable holding the reference; Line 17 calls addName, and the caller's list grows to include Maya; Line 18 calls replace, which changes nothing the caller can see; Line 19 prints Dana, Noam, Maya, with no Ghost; Lines 22-25 create an int array, alias it with a second reference, set alias[0] to 99, and print arr[0] as 99, because both references point at the same heap array.",
      he: "מה זה. ה-stack הוא זיכרון לקריאות שיטות: כל קריאה דוחפת מסגרת שמחזיקה את המשתנים המקומיים שלה, והמסגרת נעלמת כשהשיטה חוזרת. ה-heap הוא האזור המשותף הגדול שבו כל האובייקטים והמערכים חיים. הפניה היא ערך שמצביע לאובייקט ב-heap; משתנה מקומי מטיפוס אובייקט מחזיק הפניה, לא את האובייקט עצמו. טיפוסים פרימיטיביים כמו int ו-boolean מחזיקים את הערך שלהם ישירות. אוסף האשפה, GC, מפנה אוטומטית אובייקטי heap שכבר אינם נגישים משורשים, כלומר מסגרות stack, שדות static ועוד כמה נקודות התחלה. למה זה קיים. המודל הזה מסביר את הפתעות Java הנפוצות ביותר: למה שני משתנים יכולים לראות שינויים זה של זה, למה שיטה יכולה לשנות את הרשימה שלכם אבל לא להחליף אותה, ולמה לעולם לא משחררים זיכרון ידנית ובכל זאת אפשר לדלוף על ידי השארת הפניות חיות באוסף static גדל. איך זה עובד. Java היא תמיד pass-by-value: ארגומנטים מועתקים לתוך פרמטרים. לפרימיטיבים העותק הוא הערך; לאובייקטים העותק הוא ההפניה, כך שהקורא והשיטה מצביעים לאותו אובייקט heap. שינוי דרך ההפניה נראה לשניהם; החלפת הפרמטר לאובייקט חדש משנה רק את העותק המקומי של השיטה. כינוי (aliasing), שתי הפניות לאובייקט אחד, הוא אותה תופעה בין משתנים. כששום שורש לא יכול להגיע לאובייקט, ה-GC רשאי לפנות אותו בזמן לא מוגדר; אין מפרק ואין ניקוי קבוע, וזו הסיבה שקבצים וחיבורים צריכים סגירה מפורשת. הייחוד בשפה. בניגוד ל-C++, אובייקטי Java לעולם לא חיים על ה-stack ולעולם לא מועתקים בהשמה; בניגוד ל-Python, פרימיטיבים אינם אובייקטים, וזו הסיבה שמחלקות עוטפות כמו Integer קיימות. מתי כן ומתי לא. מסתמכים על המודל הזה כשחושבים על שיתוף ושינוי, מעתיקים אוספים בהגנה כשקורא אסור לו לראות את השינויים שלכם, ונמנעים מ-finalizers; משתמשים ב-try-with-resources לכל דבר שחייב להיסגר מיד. מעקב בקוד: שורות 5-7 מגדירות את addName, שמקבל עותק של הפניית רשימה ומוסיף Maya לאותה רשימת heap משותפת; שורות 10-13 מגדירות את replace, שמחליף את הפרמטר שלו לרשימה חדשה לגמרי ומוסיף שם Ghost, משפיע רק על העותק המקומי שלו; שורה 16 יוצרת את רשימת names ב-heap עם Dana ו-Noam, המשתנה המקומי מחזיק את ההפניה; שורה 17 קוראת ל-addName, ורשימת הקורא גדלה לכלול את Maya; שורה 18 קוראת ל-replace, שלא משנה שום דבר שהקורא יכול לראות; שורה 19 מדפיסה Dana, Noam, Maya, בלי Ghost; שורות 22-25 יוצרות מערך int, מכנות אותו בהפניה שנייה, קובעות alias[0] ל-99, ומדפיסות arr[0] כ-99, כי שתי ההפניות מצביעות לאותו מערך heap."
    },
    code: `import java.util.*;

public class Main {
    // Receives a copy of the reference: can mutate the shared list
    static void addName(List<String> list) {
        list.add("Maya");
    }

    // Reseating the parameter only changes the local copy
    static void replace(List<String> list) {
        list = new ArrayList<>();
        list.add("Ghost");
    }

    public static void main(String[] args) {
        List<String> names = new ArrayList<>(List.of("Dana", "Noam"));
        addName(names);
        replace(names);
        System.out.println(names);

        // Arrays are heap objects too: aliasing shares the elements
        int[] arr = {1, 2, 3};
        int[] alias = arr;
        alias[0] = 99;
        System.out.println(arr[0]);
    }
}`,
    output: `[Dana, Noam, Maya]
99`
  },
  {
    langId: "java",
    title: { en: "Equality traps: Integer cache and the string pool", he: "מלכודות שוויון: מטמון Integer ומאגר המחרוזות" },
    description: {
      en: "What it is. In Java, == compares values: for primitives the numbers themselves, for objects the references, meaning whether both point at the very same heap object, called identity. The equals method compares content, meaning whether two objects represent the same value. Autoboxing is the automatic conversion between a primitive like int and its wrapper class Integer. The string pool is a cache of string literals maintained by the JVM; interned strings with the same content share one pooled object. Why it exists. These caches are optimizations: small Integers and literal strings are created constantly, so reusing shared instances saves memory and time. The trap is that == then appears to work for objects, in tests with small numbers and literal strings, and breaks in production with larger values or runtime-built strings. How it works. Autoboxing an int between -128 and 127 returns a cached shared Integer, so two variables holding 127 are the same object and == is true; 128 is outside the guaranteed cache, each boxing creates a distinct object, and == is false even though equals is true. The exact upper bound can be raised by JVM flags, so never depend on it. String literals are interned into the pool at compile time, so two literals hi are one object; a string built at runtime with new String or concatenation may be a different object with equal content. Language-specific point. Java kept == as identity for objects, unlike Python where == is content and is is identity, so the safe habit in Java is absolute: compare objects with equals, use Objects.equals when null is possible, and reserve == for primitives, enums and deliberate identity checks. Use / avoid. Use equals always for Integer, String and all value-like objects; avoid == on wrappers even when it seems to work, and avoid intern() as a fix, which trades a bug for memory pressure. Walkthrough: Line 5 boxes 127 into a and b, both receiving the same cached Integer; Line 6 boxes 128 into c and d, two distinct objects; Line 7 prints a == b as true, c == d as false, and c.equals(d) as true, in one line: true false true; Line 9 creates s1 and s2 from the same literal hi, both references to the pooled object; Line 10 forces a fresh heap string s3 with new String; Line 11 prints s1 == s2 as true, s1 == s3 as false, and s1.equals(s3) as true. Same content everywhere; only identity differs, and only equals tells the truth you actually mean.",
      he: "מה זה. ב-Java, == משווה ערכים: לפרימיטיבים את המספרים עצמם, לאובייקטים את ההפניות, כלומר האם שניהם מצביעים לאותו אובייקט heap בדיוק, מה שנקרא זהות. שיטת equals משווה תוכן, כלומר האם שני אובייקטים מייצגים את אותו ערך. Autoboxing הוא ההמרה האוטומטית בין פרימיטיב כמו int למחלקת העוטף שלו Integer. מאגר המחרוזות הוא מטמון של מחרוזות מילוליות שה-JVM מתחזק; מחרוזות מוכללות עם אותו תוכן חולקות אובייקט מאגר אחד. למה זה קיים. המטמונים האלה הם אופטימיזציות: Integer קטנים ומחרוזות מילוליות נוצרים כל הזמן, אז שימוש חוזר במופעים משותפים חוסך זיכרון וזמן. המלכודת היא ש-== אז נראה עובד לאובייקטים, בבדיקות עם מספרים קטנים ומחרוזות מילוליות, ונשבר בייצור עם ערכים גדולים יותר או מחרוזות שנבנו בזמן ריצה. איך זה עובד. Autoboxing של int בין מינוס 128 ל-127 מחזיר Integer משותף מהמטמון, כך ששני משתנים שמחזיקים 127 הם אותו אובייקט ו-== הוא true; 128 מחוץ למטמון המובטח, כל boxing יוצר אובייקט נפרד, ו-== הוא false אף על פי ש-equals הוא true. הגבול העליון המדויק יכול להיות מועלה בדגלי JVM, אז לעולם לא תלויים בו. מחרוזות מילוליות מוכללות למאגר בזמן קומפילציה, כך ששני ליטרלים hi הם אובייקט אחד; מחרוזת שנבנתה בזמן ריצה בעזרת new String או שרשור יכולה להיות אובייקט אחר עם תוכן שווה. הייחוד בשפה. Java שמרה את == כזהות לאובייקטים, בניגוד ל-Python שם == הוא תוכן ו-is הוא זהות, אז ההרגל הבטוח ב-Java מוחלט: משווים אובייקטים עם equals, משתמשים ב-Objects.equals כש-null אפשרי, ושומרים == לפרימיטיבים, ל-enums ולבדיקות זהות מכוונות. מתי כן ומתי לא. equals תמיד ל-Integer, ל-String ולכל אובייקט דמוי ערך; נמנעים מ-== על עוטפים גם כשנראה שזה עובד, ונמנעים מ-intern() כתיקון, שמחליף באג בלחץ זיכרון. מעקב בקוד: שורה 5 עוטפת 127 לתוך a ו-b, שניהם מקבלים את אותו Integer מהמטמון; שורה 6 עוטפת 128 לתוך c ו-d, שני אובייקטים נפרדים; שורה 7 מדפיסה a == b כ-true, c == d כ-false, ו-c.equals(d) כ-true, בשורה אחת: true false true; שורה 9 יוצרת את s1 ו-s2 מאותו ליטרל hi, שתי הפניות לאובייקט המאגר; שורה 10 מכריחה מחרוזת heap טרייה s3 בעזרת new String; שורה 11 מדפיסה s1 == s2 כ-true, s1 == s3 כ-false, ו-s1.equals(s3) כ-true. אותו תוכן בכל מקום; רק הזהות שונה, ורק equals אומר את האמת שבאמת התכוונתם אליה."
    },
    code: `public class Main {
    public static void main(String[] args) {
        // Autoboxing cache: -128..127 are shared, outside it they are not
        // == compares identity for objects, equals compares content
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));

        String s1 = "hi", s2 = "hi";
        String s3 = new String("hi");
        System.out.println((s1 == s2) + " " + (s1 == s3) + " " + s1.equals(s3));
    }
}`,
    output: `true false true
true false true`
  },
  {
    langId: "java",
    title: { en: "Collections in depth: List, Set, Map and equals/hashCode", he: "Collections לעומק: List, Set, Map ו-equals/hashCode" },
    description: {
      en: "What it is. The Java Collections Framework is the standard library of data structures behind interfaces: List for ordered sequences with duplicates and index access, Set for uniqueness and membership, Map for key-to-value lookup, Deque for queues and stacks. The equals/hashCode contract is the rule that equal objects must have equal hash codes, where a hash code is an int used to choose a bucket in hash-based collections. Why it exists. Choosing by the question you ask of the data, order, uniqueness, lookup or queueing, decides performance and correctness; using a List for membership tests inside a loop is quadratic, and using a Set for ordered history loses information. Hash collections are fast only because the contract lets them jump straight to one bucket. How it works. ArrayList stores elements in a growing array, fast indexing and iteration, and beats LinkedList in almost every real workload because contiguous memory is cache-friendly. HashSet and HashMap compute the key's hashCode, go to that bucket, then use equals to confirm; if equals says two objects are equal but hashCodes differ, they land in different buckets and duplicates slip through, and if a key's fields change after insertion, it becomes unfindable. TreeSet and TreeMap keep sorted order by compareTo or a Comparator at O(log n) per operation. LinkedHashSet and LinkedHashMap additionally remember insertion order. Iterators are fail-fast: modifying a collection during iteration, except through the iterator itself, throws ConcurrentModificationException. List.of, Set.of and Map.of create unmodifiable collections that also reject null. Language-specific point. Java separates interface from implementation, so code declares List and chooses ArrayList at construction, and records generate correct equals and hashCode from all components, making them ideal set elements and map keys. Use / avoid. Use ArrayList by default, HashSet for membership, LinkedHashMap when order matters, immutable factories for constants; avoid mutating keys, avoid LinkedList without a measured reason, and never rely on HashMap iteration order. Walkthrough: Line 5 declares record Student, whose generated equals and hashCode use both name and score; Line 8 builds an ArrayList with Dana, Noam, Dana, duplicates allowed; Line 9 builds a LinkedHashSet from it, removing the duplicate while keeping first-seen order; Lines 10-11 print the list with both Danas and the set with one; Lines 13-16 add Student Dana 90 twice to a HashSet and print size 1, because the second is equal and hashes the same; Lines 18-21 offer first and second into an ArrayDeque used as a queue and poll, printing first, FIFO order; Lines 24-27 group into a HashMap with computeIfAbsent, which creates the bucket list on first touch and returns it for adding Maya, printing the map; Lines 29-34 create an unmodifiable List.of and try to add, catching UnsupportedOperationException and printing immutable.",
      he: "מה זה. מסגרת האוספים של Java היא הספרייה הסטנדרטית של מבני נתונים מאחורי ממשקים: List לרצפים מסודרים עם כפילויות וגישה באינדקס, Set לייחודיות ושייכות, Map לחיפוש ממפתח לערך, Deque לתורים ומחסניות. חוזה equals/hashCode הוא הכלל שאובייקטים שווים חייבים להיות בעלי hash code שווה, כאשר hash code הוא int שמשמש לבחירת דלי באוספים מבוססי גיבוב. למה זה קיים. בחירה לפי השאלה ששואלים את הנתונים, סדר, ייחודיות, חיפוש או תור, קובעת ביצועים ונכונות; שימוש ב-List לבדיקות שייכות בתוך לולאה הוא ריבועי, ושימוש ב-Set להיסטוריה מסודרת מאבד מידע. אוספי גיבוב מהירים רק כי החוזה מאפשר להם לקפוץ ישר לדלי אחד. איך זה עובד. ArrayList שומר איברים במערך גדל, אינדוקס ומעבר מהירים, ומנצח את LinkedList כמעט בכל עומס אמיתי כי זיכרון רציף ידידותי למטמון. HashSet ו-HashMap מחשבים את ה-hashCode של המפתח, הולכים לאותו דלי, ואז משתמשים ב-equals כדי לאשר; אם equals אומר ששני אובייקטים שווים אבל ה-hashCode שונים, הם נוחתים בדליים שונים וכפילויות חומקות, ואם שדות מפתח משתנים אחרי הכנסה, הוא הופך לבלתי ניתן למציאה. TreeSet ו-TreeMap שומרים סדר ממוין לפי compareTo או Comparator בעלות O(log n) לפעולה. LinkedHashSet ו-LinkedHashMap זוכרים בנוסף סדר הכנסה. איטרטורים הם fail-fast: שינוי אוסף תוך כדי מעבר, חוץ מדרך האיטרטור עצמו, זורק ConcurrentModificationException. List.of, Set.of ו-Map.of יוצרים אוספים שלא ניתן לשנות וגם דוחים null. הייחוד בשפה. Java מפרידה ממשק ממימוש, כך שקוד מצהיר List ובוחר ArrayList בבנייה, ו-records מייצרים equals ו-hashCode נכונים מכל הרכיבים, מה שהופך אותם לאיברי קבוצה ומפתחות מפה אידיאליים. מתי כן ומתי לא. ArrayList כברירת מחדל, HashSet לשייכות, LinkedHashMap כשהסדר חשוב, מפעלים לא משתנים לקבועים; נמנעים משינוי מפתחות, מ-LinkedList בלי סיבה מדודה, ולעולם לא סומכים על סדר המעבר של HashMap. מעקב בקוד: שורה 5 מצהירה על record בשם Student, שה-equals וה-hashCode המיוצרים שלו משתמשים גם בשם וגם בציון; שורה 8 בונה ArrayList עם Dana, Noam, Dana, כפילויות מותרות; שורה 9 בונה LinkedHashSet ממנו, מסירה את הכפילות תוך שמירת סדר הופעה ראשונה; שורות 10-11 מדפיסות את הרשימה עם שתי ה-Dana ואת הקבוצה עם אחת; שורות 13-16 מוסיפות Student בשם Dana עם 90 פעמיים ל-HashSet ומדפיסות גודל 1, כי השני שווה ומגובב אותו דבר; שורות 18-21 מציעות first ו-second לתוך ArrayDeque שמשמש כתור ומוציאות, מדפיסות first, סדר FIFO; שורות 24-27 מקבצות לתוך HashMap בעזרת computeIfAbsent, שיוצר את רשימת הדלי במגע ראשון ומחזיר אותה להוספת Maya, ומדפיסות את המפה; שורות 29-34 יוצרות List.of שלא ניתן לשנות ומנסות להוסיף, תופסות UnsupportedOperationException ומדפיסות immutable."
    },
    code: `import java.util.*;

public class Main {
    // Records generate equals/hashCode from all components: Set-ready
    record Student(String name, int score) {}

    public static void main(String[] args) {
        List<String> list = new ArrayList<>(List.of("Dana", "Noam", "Dana"));
        Set<String> set = new LinkedHashSet<>(list); // dedupe, keep order
        System.out.println(list);
        System.out.println(set);

        Set<Student> students = new HashSet<>();
        students.add(new Student("Dana", 90));
        students.add(new Student("Dana", 90)); // equal: rejected as duplicate
        System.out.println(students.size());

        Deque<String> queue = new ArrayDeque<>();
        queue.offer("first");
        queue.offer("second");
        System.out.println(queue.poll());      // FIFO

        // Grouping idiom: create the bucket on first touch
        Map<String, List<Student>> byGrade = new HashMap<>();
        byGrade.computeIfAbsent("A", k -> new ArrayList<>())
               .add(new Student("Maya", 95));
        System.out.println(byGrade);

        List<String> fixed = List.of("a", "b"); // unmodifiable, no nulls
        try {
            fixed.add("c");
        } catch (UnsupportedOperationException e) {
            System.out.println("immutable");
        }
    }
}`,
    output: `[Dana, Noam, Dana]
[Dana, Noam]
1
first
{A=[Student[name=Maya, score=95]]}
immutable`
  },
  {
    langId: "java",
    title: { en: "OOP in depth: abstract classes and interfaces", he: "OOP לעומק: מחלקות מופשטות וממשקים" },
    description: {
      en: "What it is. Object-oriented programming organizes code around objects with state and behavior. An interface is a contract: a list of methods a class promises to provide, possibly with default methods that supply shared behavior, but no instance fields. An abstract class is a partial class that cannot be instantiated directly; it can hold fields, constructors and implemented methods, and leaves abstract methods for subclasses to complete. Polymorphism means code written against the interface or abstract type works with any implementation, and the actual method that runs is chosen by the object's real class at runtime. Why it exists. Without abstraction, every shape, payment method or storage backend needs its own calling code, and adding a new kind means editing every switch. With a contract, new implementations plug in without touching callers. How it works. A class may implement many interfaces but extend only one class, because Java has single inheritance of implementation; that one slot is precious. Interfaces therefore describe capabilities, drawable, comparable, closeable, while an abstract class describes a family sharing state and partial behavior. A default interface method gives all implementers behavior they may override. Composition, holding another object and delegating to it, is usually preferable to deep inheritance trees, which couple subclasses to parent internals. Marking a class final forbids extension when it was not designed for it. Language-specific point. Java's split is deliberate: multiple inheritance of type through interfaces, single inheritance of state through classes, avoiding the diamond problem that C++ must solve with virtual inheritance. Use / avoid. Use interfaces for capabilities and testability, abstract classes when subclasses truly share fields and constructor logic; avoid abstract classes with one subclass and no shared state, and avoid inheritance just to reuse a utility method. Walkthrough: Lines 1-6 declare interface Drawable with an abstract draw method every implementer must write, and a default label method returning drawable, which implementers inherit for free; Lines 8-16 declare abstract class Shape implementing Drawable: it stores a private final name, its protected constructor lets subclasses set that name, name() exposes it, and abstract area() forces each subclass to compute its own area; Lines 18-25 define Circle extending Shape: the constructor passes circle up to the Shape constructor with super and stores the radius, area returns pi times radius squared, and draw prints drawing plus the inherited name; Line 29 creates a Circle but stores it in a Shape variable, programming to the abstraction; Line 30 calls draw, and polymorphism runs Circle's version, printing drawing circle; Line 31 prints area 12.57 for radius 2; Line 32 calls label, inherited from the interface default, printing drawable. Nobody can write new Shape, because abstract classes cannot be instantiated.",
      he: "מה זה. תכנות מונחה עצמים מארגן קוד סביב אובייקטים עם מצב והתנהגות. Interface הוא חוזה: רשימת שיטות שמחלקה מבטיחה לספק, אולי עם שיטות default שמספקות התנהגות משותפת, אבל בלי שדות מופע. מחלקה מופשטת היא מחלקה חלקית שלא ניתן ליצור ממנה מופע ישירות; היא יכולה להחזיק שדות, בנאים ושיטות ממומשות, ומשאירה שיטות מופשטות לתתי-מחלקות להשלים. פולימורפיזם פירושו שקוד שנכתב מול הממשק או הטיפוס המופשט עובד עם כל מימוש, והשיטה האמיתית שרצה נבחרת לפי המחלקה האמיתית של האובייקט בזמן ריצה. למה זה קיים. בלי הפשטה, כל צורה, אמצעי תשלום או אחסון צריכים קוד קריאה משלהם, והוספת סוג חדש פירושה עריכת כל switch. עם חוזה, מימושים חדשים מתחברים בלי לגעת בקוראים. איך זה עובד. מחלקה יכולה לממש ממשקים רבים אבל לרשת רק ממחלקה אחת, כי ל-Java יש ירושת מימוש יחידה; המשבצת האחת הזו יקרה. לכן ממשקים מתארים יכולות, ניתן לציור, ניתן להשוואה, ניתן לסגירה, בעוד מחלקה מופשטת מתארת משפחה שחולקת מצב והתנהגות חלקית. שיטת default בממשק נותנת לכל המממשים התנהגות שהם רשאים לדרוס. הרכבה, החזקת אובייקט אחר והאצלה אליו, בדרך כלל עדיפה על עצי ירושה עמוקים, שמצמידים תתי-מחלקות לפנימיות ההורה. סימון מחלקה כ-final אוסר הרחבה כשלא תוכננה לכך. הייחוד בשפה. החלוקה של Java מכוונת: ירושת טיפוס מרובה דרך ממשקים, ירושת מצב יחידה דרך מחלקות, תוך הימנעות מבעיית היהלום ש-C++ חייבת לפתור בירושה וירטואלית. מתי כן ומתי לא. ממשקים ליכולות וליכולת בדיקה, מחלקות מופשטות כשתי-מחלקות באמת חולקות שדות ולוגיקת בנאי; נמנעים ממחלקות מופשטות עם תת-מחלקה אחת ובלי מצב משותף, ומירושה רק כדי לעשות שימוש חוזר בשיטת עזר. מעקב בקוד: שורות 1-6 מצהירות על interface בשם Drawable עם שיטת draw מופשטת שכל מממש חייב לכתוב, ושיטת label מסוג default שמחזירה drawable, שהמממשים יורשים בחינם; שורות 8-16 מצהירות על מחלקה מופשטת Shape שמממשת את Drawable: היא שומרת name פרטי ו-final, הבנאי המוגן שלה מאפשר לתתי-מחלקות לקבוע את השם, name() חושף אותו, ו-area() מופשטת מכריחה כל תת-מחלקה לחשב את השטח שלה; שורות 18-25 מגדירות את Circle שיורש מ-Shape: הבנאי מעביר circle למעלה לבנאי Shape בעזרת super ושומר את הרדיוס, area מחזיר פאי כפול רדיוס בריבוע, ו-draw מדפיס drawing ועוד השם המורש; שורה 29 יוצרת Circle אבל שומרת אותו במשתנה Shape, תכנות מול ההפשטה; שורה 30 קוראת ל-draw, ופולימורפיזם מריץ את גרסת Circle, מדפיס drawing circle; שורה 31 מדפיסה area 12.57 לרדיוס 2; שורה 32 קוראת ל-label, מורש מברירת המחדל של הממשק, מדפיסה drawable. אף אחד לא יכול לכתוב new Shape, כי ממחלקות מופשטות לא ניתן ליצור מופע."
    },
    code: `interface Drawable {
    void draw();

    default String label() {
        return "drawable";
    }
}
abstract class Shape implements Drawable {
    private final String name;

    protected Shape(String name) {
        this.name = name;
    }
    public String name() { return name; }
    public abstract double area();
}
class Circle extends Shape {
    private final double radius;

    Circle(double radius) { super("circle"); this.radius = radius; }

    public double area() { return Math.PI * radius * radius; }

    public void draw() { System.out.println("drawing " + name()); }
}
public class Main {
    public static void main(String[] args) {
        Shape shape = new Circle(2);
        shape.draw();
        System.out.printf("area %.2f%n", shape.area());
        System.out.println(shape.label());
    }
}`,
    output: `drawing circle
area 12.57
drawable`
  },
  {
    langId: "java",
    title: { en: "Records and sealed types in depth", he: "Records וטיפוסי sealed לעומק" },
    description: {
      en: "What it is. A record is a transparent, immutable data carrier: declare its components, and the compiler generates the constructor, accessor methods named like the components, equals, hashCode and toString. A compact constructor is a short constructor form where you validate or normalize components before the fields are assigned. A sealed interface or class declares, with permits, the complete list of allowed subtypes; no other class may implement or extend it. Why it exists. Data classes used to be pages of boilerplate, and open hierarchies forced every switch to include a default branch for impossible cases, hiding missing cases when a new subtype appeared. Records remove the boilerplate, and sealed types close the world so the compiler can prove a switch covers every possibility, turning forgotten cases into compile errors. How it works. Record components become private final fields with public accessors; immutability is shallow, so a mutable list component can still change inside. The compact constructor runs before assignment, and reassigning a parameter there changes what gets stored, which is where defensive copies belong. A sealed type's permitted subtypes must themselves be final, sealed or non-sealed, and pattern-matching switch over a sealed type needs no default when all permitted subtypes are handled. Language-specific point. Java records and sealed types arrived together to enable data-oriented programming: model data as records, model alternatives as sealed hierarchies, and process them with exhaustive pattern switches, similar to algebraic data types in functional languages. Use / avoid. Use records for DTOs, events and value objects, sealed hierarchies for closed sets of variants like shapes, results or AST nodes; avoid records for entities with identity and mutation, and avoid sealing hierarchies meant for third-party extension. Walkthrough: Lines 2-4 declare sealed interface Shape permitting only Circle and Rectangle, with an abstract area method; Lines 6-11 declare record Circle with a radius component: Lines 7-9 are the compact constructor rejecting negative radius before the field is set, and Line 10 implements area as pi times radius squared; Lines 13-15 declare record Rectangle with width and height and its area; Line 19 stores a Circle of radius 2 in a Shape variable; Lines 22-25 switch over the shape with pattern matching: case Circle c binds the value as a Circle and reads c.radius(), case Rectangle r does the same, and no default is needed because sealed permits proves these are all the possibilities; Line 26 prints circle r=2; Line 27 prints area 12.57; Line 28 prints a 3 by 4 rectangle's area, 12.0; Line 29 prints true, because record equals compares components, so two Circle(1) values are equal.",
      he: "מה זה. Record הוא נשא נתונים שקוף ולא משתנה: מצהירים על הרכיבים שלו, והמהדר מייצר את הבנאי, שיטות גישה בשמות הרכיבים, equals, hashCode ו-toString. בנאי קומפקטי הוא צורת בנאי קצרה שבה מאמתים או מנרמלים רכיבים לפני שהשדות מושמים. ממשק או מחלקה sealed מצהירים, בעזרת permits, על הרשימה המלאה של תתי-הטיפוסים המותרים; שום מחלקה אחרת לא רשאית לממש או לרשת אותו. למה זה קיים. מחלקות נתונים היו פעם עמודי קוד חוזר, והיררכיות פתוחות הכריחו כל switch לכלול ענף default למקרים בלתי אפשריים, והסתירו מקרים חסרים כשתי-טיפוס חדש הופיע. Records מסירים את הקוד החוזר, וטיפוסים sealed סוגרים את העולם כדי שהמהדר יוכל להוכיח ש-switch מכסה כל אפשרות, והופך מקרים נשכחים לשגיאות קומפילציה. איך זה עובד. רכיבי record הופכים לשדות private final עם גישות ציבוריות; האי-שינוי רדוד, כך שרכיב רשימה משתנה עדיין יכול להשתנות בפנים. הבנאי הקומפקטי רץ לפני ההשמה, והשמה מחדש של פרמטר שם משנה את מה שנשמר, ושם שייכות העתקות הגנתיות. תתי-הטיפוסים המותרים של טיפוס sealed חייבים בעצמם להיות final, sealed או non-sealed, ו-switch עם התאמת תבניות על טיפוס sealed לא צריך default כשכל תתי-הטיפוסים המותרים מטופלים. הייחוד בשפה. records וטיפוסי sealed ב-Java הגיעו יחד כדי לאפשר תכנות מונחה נתונים: ממדלים נתונים כ-records, חלופות כהיררכיות sealed, ומעבדים אותם ב-switch תבניות ממצה, בדומה לטיפוסי נתונים אלגבריים בשפות פונקציונליות. מתי כן ומתי לא. records ל-DTO, לאירועים ולאובייקטי ערך, היררכיות sealed לקבוצות סגורות של וריאנטים כמו צורות, תוצאות או צמתי AST; נמנעים מ-records לישויות עם זהות ושינוי, ומאטימת היררכיות שמיועדות להרחבת צד שלישי. מעקב בקוד: שורות 2-4 מצהירות על interface sealed בשם Shape שמתיר רק Circle ו-Rectangle, עם שיטת area מופשטת; שורות 6-11 מצהירות על record בשם Circle עם רכיב radius: שורות 7-9 הן הבנאי הקומפקטי שדוחה רדיוס שלילי לפני שהשדה מושם, ושורה 10 מממשת את area כפאי כפול רדיוס בריבוע; שורות 13-15 מצהירות על record בשם Rectangle עם רוחב וגובה והשטח שלו; שורה 19 שומרת Circle ברדיוס 2 במשתנה Shape; שורות 22-25 עוברות switch על הצורה עם התאמת תבניות: case Circle c קושר את הערך כ-Circle וקורא c.radius(), case Rectangle r עושה אותו דבר, ואין צורך ב-default כי permits של sealed מוכיח שאלה כל האפשרויות; שורה 26 מדפיסה circle r=2; שורה 27 מדפיסה area 12.57; שורה 28 מדפיסה שטח מלבן 3 על 4, כלומר 12.0; שורה 29 מדפיסה true, כי equals של record משווה רכיבים, כך ששני ערכי Circle(1) שווים."
    },
    code: `// Sealed: only Circle and Rectangle may implement Shape
sealed interface Shape permits Circle, Rectangle {
    double area();
}

record Circle(double radius) implements Shape {
    Circle { // compact constructor: validation before fields are set
        if (radius < 0) throw new IllegalArgumentException("radius");
    }
    @Override public double area() { return Math.PI * radius * radius; }
}

record Rectangle(double w, double h) implements Shape {
    @Override public double area() { return w * h; }
}

public class Main {
    public static void main(String[] args) {
        Shape shape = new Circle(2);

        // Exhaustive pattern switch: no default needed, compiler proves it
        String label = switch (shape) {
            case Circle c -> "circle r=" + c.radius();
            case Rectangle r -> "rect " + r.w() + "x" + r.h();
        };
        System.out.println(label);
        System.out.printf("area %.2f%n", shape.area());
        System.out.println(new Rectangle(3, 4).area());
        System.out.println(new Circle(1).equals(new Circle(1)));
    }
}`,
    output: `circle r=2
area 12.57
12.0
true`
  },
  {
    langId: "java",
    title: { en: "Exceptions in depth: checked, unchecked, try-with-resources", he: "חריגות לעומק: checked, unchecked ו-try-with-resources" },
    description: {
      en: "What it is. An exception is an object representing an abnormal condition, thrown up the call stack until a catch handles it. Checked exceptions extend Exception and must be caught or declared with throws; unchecked exceptions extend RuntimeException and need no declaration; Error covers serious JVM failures like OutOfMemoryError that applications should not catch. Try-with-resources is a try statement that declares resources implementing AutoCloseable, the interface with a close method, and closes them automatically. Multi-catch handles several exception types in one catch block. A cause is the original exception attached when wrapping one exception in another. Why it exists. Error codes are easy to ignore and tangle normal logic; exceptions separate the happy path from failure handling and carry diagnostics. Checked exceptions force callers to confront recoverable conditions, like a missing file, while unchecked ones signal programming errors, like null dereference or illegal argument, that should be fixed, not caught. Resources like files and connections must close even when code throws, and hand-written finally blocks get this wrong constantly. How it works. When an exception is thrown, the stack unwinds frame by frame, running finally blocks and closing try-with-resources resources in reverse order of opening, before the matching catch runs. If closing also throws, that failure is attached as a suppressed exception instead of masking the original. Wrapping with a cause preserves the diagnostic chain for logs. Returning from finally silently discards a pending exception, and swallowing exceptions in empty catch blocks destroys the evidence. Language-specific point. Checked exceptions are Java's distinctive, debated choice: they document failure in signatures, but overuse pushes developers to catch and ignore, so modern APIs mix checked for recoverable I/O with unchecked for bugs. Use / avoid. Throw specific types with useful messages, catch narrowly, close with try-with-resources, preserve causes; avoid catching broad Exception around huge blocks, using exceptions for normal control flow, and empty catch blocks. Walkthrough: Lines 4-6 define InsufficientFundsException extending Exception, making it checked, so callers must handle or declare it; Lines 8-12 define Resource implementing AutoCloseable, printing open on construction and close on close; Lines 15-20 define withdraw declaring throws, throwing when amount exceeds balance; Lines 24-29 open file and connection resources and call withdraw(100, 150): the exception flies, resources close in reverse order, close connection then close file, and only then the catch prints caught: need 150 have 100; Lines 32-36 parse abc as an integer and catch NumberFormatException or NullPointerException in one multi-catch, printing bad input: NumberFormatException; Lines 39-45 throw an IllegalStateException wrapping a RuntimeException root cause, catch it, and print bug, cause: root cause, showing the preserved chain.",
      he: "מה זה. חריגה היא אובייקט שמייצג מצב חריג, נזרק במעלה מחסנית הקריאות עד ש-catch מטפל בו. חריגות checked יורשות מ-Exception וחייבות להיתפס או להיות מוצהרות בעזרת throws; חריגות unchecked יורשות מ-RuntimeException ולא צריכות הצהרה; Error מכסה כשלי JVM חמורים כמו OutOfMemoryError שאפליקציות לא צריכות לתפוס. Try-with-resources הוא הצהרת try שמצהירה על משאבים שמממשים AutoCloseable, הממשק עם שיטת close, וסוגרת אותם אוטומטית. Multi-catch מטפל בכמה טיפוסי חריגה בבלוק catch אחד. סיבה (cause) היא החריגה המקורית שמצורפת כשעוטפים חריגה אחת באחרת. למה זה קיים. קודי שגיאה קל להתעלם מהם והם מסבכים לוגיקה רגילה; חריגות מפרידות את המסלול המאושר מטיפול בכשל ונושאות אבחון. חריגות checked מכריחות קוראים להתעמת עם מצבים שניתן להתאושש מהם, כמו קובץ חסר, בעוד unchecked מסמנות שגיאות תכנות, כמו גישה ל-null או ארגומנט לא חוקי, שצריך לתקן, לא לתפוס. משאבים כמו קבצים וחיבורים חייבים להיסגר גם כשהקוד זורק, ובלוקי finally ידניים טועים בזה כל הזמן. איך זה עובד. כשחריגה נזרקת, המחסנית נפרקת מסגרת אחרי מסגרת, מריצה בלוקי finally וסוגרת משאבי try-with-resources בסדר הפוך לפתיחה, לפני שה-catch המתאים רץ. אם גם הסגירה זורקת, הכשל הזה מצורף כחריגה מדוכאת במקום להסתיר את המקורית. עטיפה עם סיבה שומרת את שרשרת האבחון ללוגים. החזרה מתוך finally זורקת בשקט חריגה ממתינה, ובליעת חריגות בבלוקי catch ריקים הורסת את הראיות. הייחוד בשפה. חריגות checked הן הבחירה הייחודית והשנויה במחלוקת של Java: הן מתעדות כשל בחתימות, אבל שימוש יתר דוחף מפתחים לתפוס ולהתעלם, אז API מודרניים מערבבים checked לקלט/פלט שניתן להתאושש ממנו עם unchecked לבאגים. מתי כן ומתי לא. זורקים טיפוסים ספציפיים עם הודעות שימושיות, תופסים בצרות, סוגרים עם try-with-resources, שומרים סיבות; נמנעים מתפיסת Exception רחבה סביב בלוקים ענקיים, משימוש בחריגות לזרימה רגילה, ומבלוקי catch ריקים. מעקב בקוד: שורות 4-6 מגדירות את InsufficientFundsException שיורש מ-Exception, מה שהופך אותו ל-checked, כך שקוראים חייבים לטפל או להצהיר; שורות 8-12 מגדירות את Resource שמממש AutoCloseable, מדפיס open בבנייה ו-close בסגירה; שורות 15-20 מגדירות את withdraw שמצהיר throws, זורק כשהסכום עולה על היתרה; שורות 24-29 פותחות משאבי file ו-connection וקוראות withdraw(100, 150): החריגה עפה, המשאבים נסגרים בסדר הפוך, close connection ואז close file, ורק אז ה-catch מדפיס caught: need 150 have 100; שורות 32-36 מנתחות abc כמספר שלם ותופסות NumberFormatException או NullPointerException ב-multi-catch אחד, מדפיסות bad input: NumberFormatException; שורות 39-45 זורקות IllegalStateException שעוטף RuntimeException כסיבת שורש, תופסות אותו, ומדפיסות bug, cause: root cause, ומראות את השרשרת השמורה."
    },
    code: `import java.io.*;

// Checked exception: callers must handle or declare it
class InsufficientFundsException extends Exception {
    InsufficientFundsException(String message) { super(message); }
}

class Resource implements AutoCloseable {
    private final String name;
    Resource(String name) { this.name = name; System.out.println("open " + name); }
    @Override public void close() { System.out.println("close " + name); }
}

public class Main {
    static void withdraw(int balance, int amount)
            throws InsufficientFundsException {
        if (amount > balance)
            throw new InsufficientFundsException(
                "need " + amount + " have " + balance);
    }

    public static void main(String[] args) {
        // Resources close in reverse order, before the catch runs
        try (Resource file = new Resource("file");
             Resource conn = new Resource("connection")) {
            withdraw(100, 150);
        } catch (InsufficientFundsException e) {
            System.out.println("caught: " + e.getMessage());
        }

        // Multi-catch: one handler for several exception types
        try {
            Integer.parseInt("abc");
        } catch (NumberFormatException | NullPointerException e) {
            System.out.println("bad input: " + e.getClass().getSimpleName());
        }

        // Unchecked, wrapped with its root cause preserved
        try {
            throw new IllegalStateException("bug",
                    new RuntimeException("root cause"));
        } catch (IllegalStateException e) {
            System.out.println(e.getMessage() + ", cause: "
                    + e.getCause().getMessage());
        }
    }
}`,
    output: `open file
open connection
close connection
close file
caught: need 150 have 100
bad input: NumberFormatException
bug, cause: root cause`
  },
  {
    langId: "java",
    title: { en: "Threads and concurrency: synchronized, volatile, executors", he: "חוטים ומקביליות: synchronized, volatile ו-executors" },
    description: {
      en: "What it is. A thread is an independent execution path sharing the same memory. Concurrency bugs come from two problems: race conditions, where interleaved operations corrupt shared data, and visibility, where one thread's writes are not seen by another because of caching and reordering. synchronized locks a monitor, an object's built-in lock, giving mutual exclusion, only one thread inside at a time, plus visibility guarantees. volatile marks a variable whose reads and writes go straight to shared memory with ordering, but operations like increment stay non-atomic. An ExecutorService is a managed thread pool you submit tasks to; a Future is the handle to a task's eventual result. A BlockingQueue is a thread-safe queue where put blocks when full and take blocks when empty, giving backpressure, meaning a fast producer is slowed to the consumer's pace. Why it exists. Hand-rolled threads with wait and notify are error-prone, and unsynchronized shared counters lose updates silently. The java.util.concurrent toolbox provides tested building blocks so you compose instead of reinventing. How it works. Entering a synchronized block acquires the monitor and guarantees writes from the previous holder are visible, a happens-before relationship; exiting releases it. volatile suits stop flags and safely published references, never counters, because count++ is read, add, write, three steps another thread can interrupt. BlockingQueue coordinates producer and consumer without explicit locks. ExecutorService reuses pooled threads, queues excess tasks, and its close method shuts down and waits. Interrupts are cooperative stop requests; catching InterruptedException clears the flag, so restore it by re-interrupting the current thread. Deadlock, threads waiting on each other's locks forever, is prevented by acquiring locks in one consistent global order. Language-specific point. Java's memory model formally defines these visibility guarantees, and virtual threads, covered earlier, handle massive blocking concurrency, while this toolbox handles shared-state coordination. Use / avoid. Prefer queues, executors and atomics over raw synchronized and wait/notify; use volatile only for single-variable flags; avoid holding locks while calling unknown code, and never swallow interrupts. Walkthrough: Line 5 declares a volatile running flag, visible across threads immediately, though this simple program only flips it at the end; Line 9 creates an ArrayBlockingQueue with capacity 2; Lines 10-18 define a producer thread putting task-1, task-2 and the sentinel done, restoring the interrupt flag if interrupted; Line 19 starts it; Lines 20-24 loop taking items, blocking while the queue is empty, printing processed task-1 and processed task-2, and breaking on done; Line 25 joins the producer, waiting for it to finish; Lines 28-35 open a fixed pool of 2 threads, submit a task summing 1 to 100, and print sum: 5050 from future.get(), which blocks until the result exists; closing the pool waits for completion; Lines 37-38 set running to false and print it. Because the queue capacity is 2, the producer blocks on the third put until the consumer takes something: backpressure in action.",
      he: "מה זה. חוט הוא נתיב ביצוע עצמאי שחולק את אותו זיכרון. באגי מקביליות באים משתי בעיות: תנאי מרוץ, שם פעולות משולבות משחיתות נתונים משותפים, ונראות, שם כתיבות של חוט אחד לא נראות לאחר בגלל מטמון וסידור מחדש. synchronized נועל מוניטור, המנעול המובנה של אובייקט, ונותן הדדיות, רק חוט אחד בפנים בכל פעם, ועוד הבטחות נראות. volatile מסמן משתנה שהקריאות והכתיבות שלו הולכות ישר לזיכרון משותף עם סדר, אבל פעולות כמו קידום נשארות לא אטומיות. ExecutorService הוא מאגר חוטים מנוהל שמגישים אליו משימות; Future הוא הידית לתוצאה הסופית של משימה. BlockingQueue הוא תור בטוח לחוטים שם put חוסם כשהוא מלא ו-take חוסם כשהוא ריק, ונותן לחץ נגדי (backpressure), כלומר יצרן מהיר מואט לקצב הצרכן. למה זה קיים. חוטים ידניים עם wait ו-notify מועדים לשגיאות, ומונים משותפים בלי סנכרון מאבדים עדכונים בשקט. ארגז הכלים java.util.concurrent מספק אבני בניין בדוקות כדי שתרַכיבו במקום להמציא מחדש. איך זה עובד. כניסה לבלוק synchronized רוכשת את המוניטור ומבטיחה שכתיבות מהמחזיק הקודם נראות, יחס happens-before; יציאה משחררת אותו. volatile מתאים לדגלי עצירה ולהפניות מפורסמות בבטחה, לעולם לא למונים, כי count++ הוא קריאה, חיבור, כתיבה, שלושה צעדים שחוט אחר יכול להפריע באמצעם. BlockingQueue מתאם יצרן וצרכן בלי מנעולים מפורשים. ExecutorService עושה שימוש חוזר בחוטי מאגר, מכניס משימות עודפות לתור, ושיטת close שלו מכבה ומחכה. הפרעות הן בקשות עצירה שיתופיות; תפיסת InterruptedException מנקה את הדגל, אז משחזרים אותו על ידי הפרעה מחדש של החוט הנוכחי. קיפאון (deadlock), חוטים שמחכים למנעולים זה של זה לנצח, נמנע על ידי רכישת מנעולים בסדר גלובלי עקבי אחד. הייחוד בשפה. מודל הזיכרון של Java מגדיר רשמית את הבטחות הנראות האלה, וחוטים וירטואליים, שמכוסים קודם, מטפלים במקביליות חוסמת עצומה, בעוד ארגז הכלים הזה מטפל בתיאום מצב משותף. מתי כן ומתי לא. מעדיפים תורים, executors ו-atomics על synchronized גולמי ו-wait/notify; volatile רק לדגלי משתנה יחיד; נמנעים מהחזקת מנעולים בזמן קריאה לקוד לא ידוע, ולעולם לא בולעים הפרעות. מעקב בקוד: שורה 5 מצהירה על דגל running מסוג volatile, נראה בין חוטים מיד, אף על פי שהתוכנית הפשוטה הזו רק הופכת אותו בסוף; שורה 9 יוצרת ArrayBlockingQueue בקיבולת 2; שורות 10-18 מגדירות חוט יצרן ששם task-1, task-2 ואת הזקיף done, משחזר את דגל ההפרעה אם הופרע; שורה 19 מתחילה אותו; שורות 20-24 עוברות בלולאה לוקחות פריטים, חוסמות בזמן שהתור ריק, מדפיסות processed task-1 ו-processed task-2, ושוברות על done; שורה 25 מחברת את היצרן, מחכה שיסיים; שורות 28-35 פותחות מאגר קבוע של 2 חוטים, מגישות משימה שמסכמת 1 עד 100, ומדפיסות sum: 5050 מ-future.get(), שחוסם עד שהתוצאה קיימת; סגירת המאגר מחכה לסיום; שורות 37-38 קובעות running ל-false ומדפיסות אותו. מכיוון שקיבולת התור היא 2, היצרן נחסם ב-put השלישי עד שהצרכן לוקח משהו: לחץ נגדי בפעולה."
    },
    code: `import java.util.concurrent.*;

public class Main {
    // volatile: writes are visible to other threads immediately
    private static volatile boolean running = true;

    public static void main(String[] args) throws Exception {
        // Producer-consumer with backpressure: put blocks when full
        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);
        Thread producer = new Thread(() -> {
            try {
                queue.put("task-1");
                queue.put("task-2");
                queue.put("done");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt(); // restore the flag
            }
        });
        producer.start();
        while (true) {
            String item = queue.take(); // blocks while empty
            if (item.equals("done")) break;
            System.out.println("processed " + item);
        }
        producer.join();

        // ExecutorService: pool plus Future for the result
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            Future<Integer> result = pool.submit(() -> {
                int sum = 0;
                for (int i = 1; i <= 100; i++) sum += i;
                return sum;
            });
            System.out.println("sum: " + result.get());
        } // close() shuts the pool down and waits

        running = false;
        System.out.println("running flag: " + running);
    }
}`,
    output: `processed task-1
processed task-2
sum: 5050
running flag: false`
  },
  {
    langId: "java",
    title: { en: "JVM, bytecode and class loading", he: "JVM, bytecode וטעינת מחלקות" },
    description: {
      en: "What it is. The JVM, Java Virtual Machine, is the runtime that executes Java programs. javac, the compiler, translates source code into bytecode, instructions for a stack machine, stored in .class files. A stack machine performs operations by pushing values onto an operand stack and popping them, instead of using named registers. Class loading is the process of finding a class's bytecode, verifying it, and preparing it for use, done lazily on first active use. The JIT, just-in-time compiler, translates hot bytecode to native machine code while the program runs. Reflection is inspecting and using classes, methods and fields at runtime through objects like Class and Method. Why it exists. Bytecode is platform-neutral, so the same .class file runs on any operating system with a JVM, write once run anywhere. Lazy loading keeps startup fast, verification keeps malformed or malicious bytecode from breaking memory safety, and tiered JIT compilation gives both quick startup, by interpreting first, and high peak speed, by optimizing hot methods with runtime profiling data a static compiler never sees. That is why Java programs warm up. How it works. Class loaders form a delegation hierarchy: the bootstrap loader loads core JDK classes like String, the platform loader loads other JDK modules, and the application loader loads your classpath; each loader asks its parent first, so application code cannot spoof java.lang.String. Loading, linking with bytecode verification, and initialization of static fields are separate phases. Class metadata lives in metaspace, outside the heap. The same class loaded by two different loaders counts as two different types, a classic source of puzzling ClassCastException in plugin systems. Language-specific point. Other JVM languages, Kotlin, Scala, Groovy, compile to the same bytecode and interoperate, and tools like javap -c disassemble any class file so you can see the actual instructions. Use / avoid. Use this model to reason about startup, warmup, classpath conflicts and reflection costs; avoid reflection in hot paths where direct calls are faster and type-safe, and avoid custom class loaders unless building plugin systems. Walkthrough: Line 6 uses Class.forName to load, link and initialize the Main class on demand, returning its Class object; Line 7 prints Main; Lines 8-9 print superclass: Object, since every class ultimately extends Object; Lines 12-13 print app class loader: true, because our class was loaded by the application loader, a real object; Lines 14-15 print bootstrap loader for String: true, because the bootstrap loader is represented as null in Java code; Line 17 looks up the main method reflectively by name and parameter type; Line 18 prints found: main; Lines 20-22 are comments explaining that javap -c Main would show bytecode instructions like getstatic, ldc, invokevirtual and return, and that the JIT compiles hot methods from that bytecode to native code during execution.",
      he: "מה זה. ה-JVM, Java Virtual Machine, הוא זמן הריצה שמריץ תוכניות Java. javac, המהדר, מתרגם קוד מקור ל-bytecode, הוראות למכונת מחסנית, ששמורות בקובצי .class. מכונת מחסנית מבצעת פעולות על ידי דחיפת ערכים למחסנית אופרנדים והוצאתם, במקום להשתמש ברגיסטרים בעלי שם. טעינת מחלקות היא תהליך מציאת ה-bytecode של מחלקה, אימותו, והכנתו לשימוש, שנעשה בעצלות בשימוש פעיל ראשון. ה-JIT, מהדר בזמן אמת, מתרגם bytecode חם לקוד מכונה מקומי בזמן שהתוכנית רצה. Reflection הוא בדיקה ושימוש במחלקות, שיטות ושדות בזמן ריצה דרך אובייקטים כמו Class ו-Method. למה זה קיים. Bytecode ניטרלי לפלטפורמה, כך שאותו קובץ .class רץ על כל מערכת הפעלה עם JVM, כותבים פעם אחת מריצים בכל מקום. טעינה עצלה שומרת התחלה מהירה, אימות מונע bytecode פגום או זדוני מלשבור בטיחות זיכרון, וקומפילציית JIT מדורגת נותנת גם התחלה מהירה, על ידי פרשנות קודם, וגם מהירות שיא גבוהה, על ידי אופטימיזציית שיטות חמות עם נתוני פרופיל זמן ריצה שמהדר סטטי לעולם לא רואה. זו הסיבה שתוכניות Java מתחממות. איך זה עובד. טועני מחלקות יוצרים היררכיית האצלה: טוען ה-bootstrap טוען מחלקות ליבה של JDK כמו String, טוען הפלטפורמה טוען מודולי JDK אחרים, וטוען האפליקציה טוען את ה-classpath שלכם; כל טוען שואל קודם את ההורה שלו, כך שקוד אפליקציה לא יכול לזייף את java.lang.String. טעינה, קישור עם אימות bytecode, ואתחול שדות static הם שלבים נפרדים. מטא-נתוני מחלקות חיים ב-metaspace, מחוץ ל-heap. אותה מחלקה שנטענה על ידי שני טוענים שונים נחשבת לשני טיפוסים שונים, מקור קלאסי ל-ClassCastException מבלבל במערכות תוספים. הייחוד בשפה. שפות JVM אחרות, Kotlin, Scala, Groovy, מתקמפלות לאותו bytecode ומשתפות פעולה, וכלים כמו javap -c מפרקים כל קובץ מחלקה כדי שתוכלו לראות את ההוראות האמיתיות. מתי כן ומתי לא. משתמשים במודל הזה כדי לחשוב על התחלה, חימום, התנגשויות classpath ועלויות reflection; נמנעים מ-reflection במסלולים חמים שם קריאות ישירות מהירות ובטוחות טיפוס יותר, ומטועני מחלקות מותאמים אלא אם בונים מערכות תוספים. מעקב בקוד: שורה 6 משתמשת ב-Class.forName כדי לטעון, לקשר ולאתחל את מחלקת Main לפי דרישה, מחזירה את אובייקט ה-Class שלה; שורה 7 מדפיסה Main; שורות 8-9 מדפיסות superclass: Object, מכיוון שכל מחלקה בסופו של דבר יורשת מ-Object; שורות 12-13 מדפיסות app class loader: true, כי המחלקה שלנו נטענה על ידי טוען האפליקציה, אובייקט אמיתי; שורות 14-15 מדפיסות bootstrap loader for String: true, כי טוען ה-bootstrap מיוצג כ-null בקוד Java; שורה 17 מחפשת את שיטת main ב-reflection לפי שם וטיפוס פרמטר; שורה 18 מדפיסה found: main; שורות 20-22 הן הערות שמסבירות ש-javap -c Main היה מראה הוראות bytecode כמו getstatic, ldc, invokevirtual ו-return, ושה-JIT מקמפל שיטות חמות מאותו bytecode לקוד מקומי בזמן הביצוע."
    },
    code: `import java.lang.reflect.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Loads, links and initializes the class on demand
        Class<?> clazz = Class.forName("Main");
        System.out.println(clazz.getName());
        System.out.println("superclass: "
                + clazz.getSuperclass().getSimpleName());

        // Application loader for our class, bootstrap (null) for String
        System.out.println("app class loader: "
                + (clazz.getClassLoader() != null));
        System.out.println("bootstrap loader for String: "
                + (String.class.getClassLoader() == null));

        Method main = clazz.getMethod("main", String[].class);
        System.out.println("found: " + main.getName());

        // javap -c Main shows the bytecode: getstatic, ldc,
        // invokevirtual, return. The JIT compiles hot methods
        // from that bytecode to native code while you run.
    }
}`,
    output: `Main
superclass: Object
app class loader: true
bootstrap loader for String: true
found: main`
  },
  {
    langId: "java",
    title: { en: "Files and NIO: Path, Files, channels", he: "קבצים ו-NIO: Path, Files וערוצים" },
    description: {
      en: "What it is. NIO, in java.nio.file, is Java's modern file API. Path is an immutable object representing a location in the filesystem, which you compose with resolve and clean with normalize, without string concatenation. Files is a utility class of static methods to read, write, copy, move, delete and list. A channel is a lower-level connection to a file or socket for high-throughput transfer, and a buffer is the memory block data moves through. A charset is the encoding mapping bytes to characters, like UTF-8. Why it exists. The old java.io.File class mixed path representation with operations, returned boolean failures with no reason, and handled errors poorly. Path plus Files separates location from operations, throws informative IOExceptions, and works consistently across operating systems, including correct separators. How it works. resolve joins a child name onto a directory path; normalize collapses dot and dot-dot segments purely textually, without touching the disk, so sub/../notes.txt becomes notes.txt. writeString creates or truncates by default; StandardOpenOption.APPEND and CREATE make intent explicit. Always state the charset, because the platform default differs and silently corrupts Hebrew text. Streams returned by Files.list, Files.lines and Files.walk hold open operating-system handles and must be closed with try-with-resources. For atomic replacement, write a temporary file and move it over the target with ATOMIC_MOVE, so readers never see a half-written file. Below Files, channels with buffers, memory-mapped files, WatchService for directory change events, and asynchronous channels serve high-performance and event-driven code. Language-specific point. Java's checked IOException forces you to confront file failures, and the API is deliberately explicit about options that other languages hide in mode strings. Use / avoid. Use Path and Files for everyday file work, explicit charsets, atomic moves for shared files; avoid string-glued paths, platform-default encodings, and leaking directory streams. Walkthrough: Line 7 creates a fresh temporary directory; Line 8 resolves notes.txt inside it, composing paths without slashes in strings; Line 10 writes Dana and Noam, each with a newline; Line 11 appends Maya using StandardOpenOption.APPEND instead of truncating; Line 12 reads all lines and prints Dana, Noam, Maya as a list; Lines 14-15 resolve copy.txt and copy the file; Lines 18-23 list the directory inside try-with-resources so the handle closes, map each path to its file name, sort, and print copy.txt, notes.txt; Lines 26-27 resolve sub/../notes.txt, normalize away the detour, and print notes.txt; Lines 29-31 delete copy, notes and the directory itself, in that order because a directory must be empty to delete; Line 32 prints cleaned up.",
      he: "מה זה. NIO, ב-java.nio.file, הוא API הקבצים המודרני של Java. Path הוא אובייקט לא משתנה שמייצג מיקום במערכת הקבצים, שמרכיבים בעזרת resolve ומנקים בעזרת normalize, בלי שרשור מחרוזות. Files הוא מחלקת עזר של שיטות סטטיות לקריאה, כתיבה, העתקה, העברה, מחיקה ורישום. ערוץ הוא חיבור ברמה נמוכה יותר לקובץ או socket להעברה בתפוקה גבוהה, ובאפר הוא בלוק הזיכרון שנתונים עוברים דרכו. קידוד (charset) הוא המיפוי מבייטים לתווים, כמו UTF-8. למה זה קיים. מחלקת java.io.File הישנה ערבבה ייצוג נתיב עם פעולות, החזירה כשלי boolean בלי סיבה, וטיפלה בשגיאות בצורה גרועה. Path ועוד Files מפרידים מיקום מפעולות, זורקים IOException אינפורמטיביים, ועובדים בעקביות בין מערכות הפעלה, כולל מפרידים נכונים. איך זה עובד. resolve מחבר שם ילד לנתיב תיקייה; normalize מקפל מקטעי נקודה ונקודה-נקודה טקסטואלית בלבד, בלי לגעת בדיסק, כך ש-sub/../notes.txt הופך ל-notes.txt. writeString יוצר או חותך כברירת מחדל; StandardOpenOption.APPEND ו-CREATE הופכים כוונה למפורשת. תמיד מציינים קידוד, כי ברירת המחדל של הפלטפורמה שונה ומשחיתה טקסט עברי בשקט. זרמים שחוזרים מ-Files.list, Files.lines ו-Files.walk מחזיקים ידיות מערכת הפעלה פתוחות וחייבים להיסגר עם try-with-resources. להחלפה אטומית, כותבים קובץ זמני ומעבירים אותו מעל היעד עם ATOMIC_MOVE, כך שקוראים לעולם לא רואים קובץ חצי כתוב. מתחת ל-Files, ערוצים עם באפרים, קבצים ממופי זיכרון, WatchService לאירועי שינוי בתיקייה, וערוצים אסינכרוניים משרתים קוד ביצועים גבוהים ומונחה אירועים. הייחוד בשפה. IOException מסוג checked ב-Java מכריח להתעמת עם כשלי קבצים, וה-API מפורש במכוון לגבי אפשרויות ששפות אחרות מסתירות במחרוזות מצב. מתי כן ומתי לא. Path ו-Files לעבודת קבצים יומיומית, קידודים מפורשים, העברות אטומיות לקבצים משותפים; נמנעים מנתיבים מודבקי מחרוזות, מקידודי ברירת מחדל של פלטפורמה, ומהדלפת זרמי תיקייה. מעקב בקוד: שורה 7 יוצרת תיקייה זמנית טרייה; שורה 8 פותרת notes.txt בתוכה, מרכיבה נתיבים בלי לוכסנים במחרוזות; שורה 10 כותבת Dana ו-Noam, כל אחד עם שורה חדשה; שורה 11 מוסיפה Maya בעזרת StandardOpenOption.APPEND במקום לחתוך; שורה 12 קוראת את כל השורות ומדפיסה Dana, Noam, Maya כרשימה; שורות 14-15 פותרות copy.txt ומעתיקות את הקובץ; שורות 18-23 רושמות את התיקייה בתוך try-with-resources כדי שהידית תיסגר, ממפות כל נתיב לשם הקובץ שלו, ממיינות, ומדפיסות copy.txt, notes.txt; שורות 26-27 פותרות sub/../notes.txt, מנרמלות את העיקוף, ומדפיסות notes.txt; שורות 29-31 מוחקות את copy, את notes ואת התיקייה עצמה, בסדר הזה כי תיקייה חייבת להיות ריקה כדי להימחק; שורה 32 מדפיסה cleaned up."
    },
    code: `import java.io.IOException;
import java.nio.file.*;
import java.util.stream.*;

public class Main {
    public static void main(String[] args) throws IOException {
        Path dir = Files.createTempDirectory("compass");
        Path notes = dir.resolve("notes.txt"); // compose paths, no string glue

        Files.writeString(notes, "Dana\\nNoam\\n");
        Files.writeString(notes, "Maya\\n", StandardOpenOption.APPEND);
        System.out.println(Files.readAllLines(notes));

        Path copy = dir.resolve("copy.txt");
        Files.copy(notes, copy);

        // Directory streams hold handles: close them
        try (Stream<Path> files = Files.list(dir)) {
            System.out.println(files
                    .map(p -> p.getFileName().toString())
                    .sorted()
                    .toList());
        }

        // normalize collapses . and .. segments without touching the disk
        System.out.println(dir.resolve("sub/../notes.txt")
                .normalize().getFileName());

        Files.delete(copy);
        Files.delete(notes);
        Files.delete(dir);
        System.out.println("cleaned up");
    }
}`,
    output: `[Dana, Noam, Maya]
[copy.txt, notes.txt]
notes.txt
cleaned up`
  },
  {
    langId: "java",
    title: { en: "Testing with JUnit 5", he: "בדיקות עם JUnit 5" },
    description: {
      en: "What it is. JUnit 5 is Java's standard testing framework. A test is a method marked @Test that arranges a scenario, acts, and asserts expected outcomes; an assertion is a check that fails the test if false. A fixture is the prepared state a test needs, built fresh in a @BeforeEach setup method. A parameterized test runs one method over many input rows. A mock is a fake stand-in for a dependency, created with a library like Mockito, whose behavior you script and verify. Why it exists. Manual checking does not scale and regresses silently; automated tests catch breakage immediately and make refactoring safe. Tests that share mutable state or depend on execution order become flaky, passing and failing randomly, which destroys trust in the suite. How it works. JUnit discovers test classes, creates a new test-class instance per test method, runs @BeforeEach, then the test, so each test starts from identical fresh state and order does not matter. assertEquals compares expected and actual, assertThrows verifies that code throws a specific exception type, and assertAll runs several assertions and reports every failure instead of stopping at the first. @CsvSource feeds rows of arguments into a parameterized test, converting strings to the parameter types. @TempDir injects an isolated temporary directory for filesystem tests. Language-specific point. Java tests live beside production code, run through Maven or Gradle in CI, and annotations drive discovery without registration lists. Coverage percentage is a weak goal: a few tests over real behavior, edge cases and failure paths protect refactoring better than a hundred tests over getters. Mock only at architectural boundaries, because mocking everything tests the mocks. Use / avoid. Name tests by scenario and expected outcome, keep them independent and fast; avoid testing implementation details, sleeping in tests, and asserting on incidental formatting. Walkthrough: Lines 1-6 import assertions and the JUnit annotations; Line 8 declares the test class for a BankAccount that exists in production code, not shown; Lines 11-14 run before every test, creating a fresh account with balance 100, so tests cannot pollute each other; Lines 16-20 withdraw 30 and assert the balance is 70; Lines 22-27 assert that withdrawing 150 throws InsufficientFundsException and that the balance stayed 100, checking both the failure and the unchanged state; Lines 29-34 are one parameterized test fed three CSV rows, withdraw 10 expecting 90, 50 expecting 50, 100 expecting 0, each row a separate run with its own fresh fixture; Lines 36-41 use assertAll to check balance and open state together, reporting both if both fail; Line 43 notes the run command, mvn test or gradle test, and the output counts 6 tests: three plain tests plus three parameterized rows.",
      he: "מה זה. JUnit 5 היא מסגרת הבדיקות הסטנדרטית של Java. בדיקה היא שיטה מסומנת @Test שמסדרת תרחיש, פועלת, ומאמתת תוצאות צפויות; אימות (assertion) הוא בדיקה שמכשילה את הבדיקה אם הוא false. מתקן (fixture) הוא המצב המוכן שבדיקה צריכה, שנבנה טרי בשיטת הכנה @BeforeEach. בדיקה פרמטרית מריצה שיטה אחת על שורות קלט רבות. מיקוי (mock) הוא תחליף מזויף לתלות, שנוצר בספרייה כמו Mockito, שהתנהגותו מתוסרטת ומאומתת. למה זה קיים. בדיקה ידנית לא מתרחבת ונסוגה בשקט; בדיקות אוטומטיות תופסות שבירה מיד והופכות שכתוב לבטוח. בדיקות שחולקות מצב משתנה או תלויות בסדר ביצוע הופכות למרצדות, עוברות ונכשלות אקראית, מה שהורס אמון בחבילה. איך זה עובד. JUnit מגלה מחלקות בדיקה, יוצר מופע מחלקת בדיקה חדש לכל שיטת בדיקה, מריץ @BeforeEach, אחר כך את הבדיקה, כך שכל בדיקה מתחילה ממצב טרי זהה והסדר לא חשוב. assertEquals משווה צפוי לממשי, assertThrows מאמת שקוד זורק טיפוס חריגה ספציפי, ו-assertAll מריץ כמה אימותים ומדווח על כל כשל במקום לעצור בראשון. @CsvSource מזין שורות ארגומנטים לתוך בדיקה פרמטרית, ממיר מחרוזות לטיפוסי הפרמטרים. @TempDir מזריק תיקייה זמנית מבודדת לבדיקות מערכת קבצים. הייחוד בשפה. בדיקות Java חיות לצד קוד הייצור, רצות דרך Maven או Gradle ב-CI, והערות מניעות גילוי בלי רשימות רישום. אחוז כיסוי הוא מטרה חלשה: כמה בדיקות על התנהגות אמיתית, מקרי קצה ומסלולי כשל מגנות על שכתוב טוב יותר ממאה בדיקות על getters. ממקים רק בגבולות ארכיטקטוניים, כי מיקוי הכול בודק את המיקויים. מתי כן ומתי לא. שמות בדיקות לפי תרחיש ותוצאה צפויה, שומרים אותן עצמאיות ומהירות; נמנעים מבדיקת פרטי מימוש, משינה בבדיקות, ומאימות על עיצוב מקרי. מעקב בקוד: שורות 1-6 מייבאות אימותים והערות JUnit; שורה 8 מצהירה על מחלקת הבדיקה עבור BankAccount שקיים בקוד הייצור, לא מוצג; שורות 11-14 רצות לפני כל בדיקה, יוצרות חשבון טרי עם יתרה 100, כך שבדיקות לא יכולות לזהם זו את זו; שורות 16-20 מושכות 30 ומאמתות שהיתרה 70; שורות 22-27 מאמתות שמשיכת 150 זורקת InsufficientFundsException ושהיתרה נשארה 100, בודקות גם את הכשל וגם את המצב הלא משתנה; שורות 29-34 הן בדיקה פרמטרית אחת שמוזנת שלוש שורות CSV, משיכה 10 צפוי 90, 50 צפוי 50, 100 צפוי 0, כל שורה ריצה נפרדת עם מתקן טרי משלה; שורות 36-41 משתמשות ב-assertAll כדי לבדוק יתרה ומצב פתוח יחד, מדווחות על שניהם אם שניהם נכשלים; שורה 43 מציינת את פקודת ההרצה, mvn test או gradle test, והפלט סופר 6 בדיקות: שלוש בדיקות רגילות ועוד שלוש שורות פרמטריות."
    },
    code: `import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class BankAccountTest {
    private BankAccount account;

    @BeforeEach
    void setUp() {
        account = new BankAccount(100); // fresh fixture per test
    }

    @Test
    void withdrawReducesBalance() {
        account.withdraw(30);                    // act
        assertEquals(70, account.balance());     // assert
    }

    @Test
    void withdrawTooMuchThrowsAndKeepsBalance() {
        assertThrows(InsufficientFundsException.class,
                () -> account.withdraw(150));
        assertEquals(100, account.balance());
    }

    @ParameterizedTest
    @CsvSource({"10, 90", "50, 50", "100, 0"})
    void withdrawAmounts(int amount, int expected) {
        account.withdraw(amount);
        assertEquals(expected, account.balance());
    }

    @Test
    void accountStartsConsistent() {
        assertAll(
                () -> assertEquals(100, account.balance()),
                () -> assertTrue(account.isOpen()));
    }
}
// Run with: mvn test   (or gradle test)`,
    output: `BankAccountTest: 6 tests passed
(withdrawAmounts runs 3 times, once per CSV row)`
  },
  // Parallels: collections in depth
  {
    langId: "python",
    title: { en: "Collections in depth: deque and Counter", he: "Collections לעומק: deque ו-Counter" },
    description: {
      en: "What it is. Beyond list, dict and set, Python's collections module provides specialized containers. A deque, double-ended queue, is a sequence optimized for adding and removing at both ends. A Counter is a dict subclass for counting hashable items, where hashable means the item can be a dict key, like strings, numbers and tuples of hashables. Its most_common method returns items ranked by count. Related tools: defaultdict creates a default value for missing keys, ideal for grouping, and namedtuple or dataclass gives lightweight records. Why it exists. Using a list as a queue is a classic performance bug: list.pop(0) removes the first element and shifts every remaining element one position, O(n) per removal, so processing a large queue becomes quadratic. Counting frequencies with a manual dict loop works but buries intent in bookkeeping and invites KeyError handling mistakes. How it works. A deque is built from linked blocks, so append, appendleft, pop and popleft are all O(1), constant time, while indexing into the middle is slower than a list. A Counter counts in one pass, returns 0 for missing keys instead of raising, supports arithmetic like adding and subtracting counters, and most_common uses a heap internally when you ask for only the top few. Language-specific point. Python's standard library philosophy is batteries included: the right container usually already exists, and choosing deque over list.pop(0) or Counter over a manual loop is the difference between clean linear code and hidden quadratic surprises. Use / avoid. Use deque for queues, sliding windows and breadth-first search frontiers; use Counter for frequencies, histograms and top-N questions; avoid deque when you need frequent middle indexing or slicing, where list wins. Walkthrough: Line 1 imports Counter and deque from collections; Line 4 creates a deque with first and second; Line 5 appends third at the right end; Line 6 appendleft puts urgent at the left end, so the deque is urgent, first, second, third; Line 7 popleft removes and returns urgent in O(1), and prints it with the remaining list first, second, third, FIFO queue order preserved; Line 10 splits the sentence into words the, cat, the, dog, the, cat; Line 11 counts them in one Counter call: the appears 3 times, cat 2, dog 1; Line 12 prints most_common(2), the top two pairs the with 3 and cat with 2, ranked by count.",
      he: "מה זה. מעבר ל-list, dict ו-set, מודול collections של Python מספק מכולות מתמחות. deque, תור דו-קצוותי, הוא רצף שמותאם להוספה והסרה בשני הקצוות. Counter הוא תת-מחלקה של dict לספירת פריטים שניתן לגבב, כאשר ניתן לגבב פירושו שהפריט יכול להיות מפתח מילון, כמו מחרוזות, מספרים וטאפלים של ניתנים לגיבוב. שיטת most_common שלו מחזירה פריטים מדורגים לפי ספירה. כלים קשורים: defaultdict יוצר ערך ברירת מחדל למפתחות חסרים, אידיאלי לקיבוץ, ו-namedtuple או dataclass נותנים רשומות קלות. למה זה קיים. שימוש ברשימה כתור הוא באג ביצועים קלאסי: list.pop(0) מסיר את האיבר הראשון ומזיז כל איבר נותר מיקום אחד, O(n) לכל הסרה, כך שעיבוד תור גדול הופך לריבועי. ספירת תדירויות בלולאת מילון ידנית עובדת אבל קוברת כוונה בהנהלת חשבונות ומזמינה טעויות טיפול ב-KeyError. איך זה עובד. deque בנוי מבלוקים מקושרים, כך ש-append, appendleft, pop ו-popleft כולם O(1), זמן קבוע, בעוד אינדוקס לאמצע איטי יותר מרשימה. Counter סופר במעבר אחד, מחזיר 0 למפתחות חסרים במקום לזרוק, תומך באריתמטיקה כמו חיבור וחיסור counters, ו-most_common משתמש בערימה פנימית כשמבקשים רק את העליונים המעטים. הייחוד בשפה. פילוסופיית הספרייה הסטנדרטית של Python היא סוללות כלולות: המכולה הנכונה בדרך כלל כבר קיימת, ובחירת deque במקום list.pop(0) או Counter במקום לולאה ידנית היא ההבדל בין קוד ליניארי נקי להפתעות ריבועיות נסתרות. מתי כן ומתי לא. deque לתורים, לחלונות מחליקים ולחזיתות חיפוש לרוחב; Counter לתדירויות, להיסטוגרמות ולשאלות top-N; נמנעים מ-deque כשצריכים אינדוקס אמצע תכוף או פריסה, שם list מנצח. מעקב בקוד: שורה 1 מייבאת Counter ו-deque מ-collections; שורה 4 יוצרת deque עם first ו-second; שורה 5 מוסיפה third בקצה הימני; שורה 6 עם appendleft שמה urgent בקצה השמאלי, כך שה-deque הוא urgent, first, second, third; שורה 7 עם popleft מסירה ומחזירה urgent ב-O(1), ומדפיסה אותו עם הרשימה הנותרת first, second, third, סדר תור FIFO נשמר; שורה 10 מפצלת את המשפט למילים the, cat, the, dog, the, cat; שורה 11 סופרת אותן בקריאת Counter אחת: the מופיע 3 פעמים, cat פעמיים, dog פעם אחת; שורה 12 מדפיסה most_common(2), שני הזוגות העליונים the עם 3 ו-cat עם 2, מדורגים לפי ספירה."
    },
    code: `from collections import Counter, deque

# deque: fast at both ends, list.pop(0) would shift everything
queue = deque(["first", "second"])
queue.append("third")
queue.appendleft("urgent")
print(queue.popleft(), list(queue))

# Counter: frequencies and ranking in one call
words = "the cat the dog the cat".split()
counts = Counter(words)
print(counts.most_common(2))`,
    output: `urgent ['first', 'second', 'third']
[('the', 3), ('cat', 2)]`
  },
  {
    langId: "python",
    title: { en: "Collections in depth: heapq, bisect and set algebra", he: "Collections לעומק: heapq, bisect ואלגברת קבוצות" },
    description: {
      en: "What it is. A heap is a tree-shaped structure, stored in a plain list, where the smallest element is always at the front; heapq is the module that maintains that property. A priority queue is the abstract idea: always extract the most urgent item next. bisect binary-searches a sorted list, finding where a value belongs in O(log n) comparisons. Set algebra means combining sets with intersection (common elements), union (all elements) and difference (elements in one but not the other). A frozenset is an immutable, hashable set. Why it exists. Repeatedly sorting a list to get the smallest task is wasteful, and scanning a sorted list linearly to find an insertion point wastes the sortedness. Heaps give O(log n) push and pop of the minimum, which powers schedulers, Dijkstra's shortest-path algorithm and top-N selection. Sets answer membership and overlap questions in near-constant time per element instead of nested loops. How it works. heapq keeps the invariant that every parent is at most its children, arranged inside the list by index arithmetic; heappush appends and bubbles up, heappop removes the minimum, moves the last element to the front and bubbles down. Tuples compare element by element, so pushing (priority, name) sorts by priority first. bisect_left returns the leftmost insertion point keeping order, bisect_right the rightmost, and insort inserts there, though the insertion itself still shifts elements. Sets and dict keys require hashable items; a tuple is hashable only if its contents are, and frozenset exists so a set itself can be a dict key or set member. Language-specific point. Python exposes these as functions over plain lists rather than classes, heapq and bisect operate on your list in place, which is simple and fast but means you must not break the invariant by editing the list directly. Use / avoid. Use heapq for priority queues and streaming top-N, bisect for searching sorted data you maintain, sets for deduplication and overlap; avoid heapq when you need arbitrary deletion or full sorted order repeatedly, where sortedcontainers-style structures or plain sorting fit better. Walkthrough: Line 1 imports bisect and heapq; Line 4 starts an empty list as the heap; Lines 5-7 push email with priority 2, deploy with priority 1 and cleanup with priority 3, each push restoring the heap invariant; Line 8 pops three times, collecting names, printing deploy, email, cleanup, smallest priority first regardless of push order; Line 11 defines sets a as 1, 2, 3 and b as 3, 4; Line 12 prints sorted intersection 3, union 1, 2, 3, 4, and difference 1, 2; Line 13 checks whether frozenset of 1, 2 is inside a set containing frozenset of 2, 1, printing True, because frozensets are hashable and equality ignores order; Line 16 defines sorted scores 50, 70, 90; Line 17 prints bisect_left for 70 as 1, the index where 70 sits, and bisect_right as 2, the index just after it, the two bounds of the equal range.",
      he: "מה זה. ערימה היא מבנה בצורת עץ, ששמור ברשימה רגילה, שם האיבר הקטן ביותר תמיד בחזית; heapq הוא המודול שמתחזק את התכונה הזו. תור עדיפויות הוא הרעיון המופשט: תמיד מחלצים את הפריט הדחוף ביותר הבא. bisect מחפש בינארית ברשימה ממוינת, מוצא היכן ערך שייך ב-O(log n) השוואות. אלגברת קבוצות פירושה שילוב קבוצות בחיתוך (איברים משותפים), איחוד (כל האיברים) והפרש (איברים באחת אבל לא באחרת). frozenset היא קבוצה לא משתנה שניתן לגבב. למה זה קיים. מיון חוזר של רשימה כדי לקבל את המשימה הקטנה ביותר בזבזני, וסריקה ליניארית של רשימה ממוינת כדי למצוא נקודת הכנסה מבזבזת את המיוניות. ערימות נותנות דחיפה והוצאת מינימום ב-O(log n), מה שמפעיל מתזמנים, אלגוריתם המסלול הקצר של דייקסטרה ובחירת top-N. קבוצות עונות על שאלות שייכות וחפיפה בזמן כמעט קבוע לאיבר במקום לולאות מקוננות. איך זה עובד. heapq שומר את האינווריאנט שכל אב לכל היותר ילדיו, מסודר בתוך הרשימה באריתמטיקת אינדקסים; heappush מוסיף ומבעבע למעלה, heappop מסיר את המינימום, מעביר את האיבר האחרון לחזית ומבעבע למטה. טאפלים מושווים איבר אחרי איבר, כך שדחיפת (priority, name) ממיינת לפי עדיפות קודם. bisect_left מחזיר את נקודת ההכנסה השמאלית ביותר ששומרת סדר, bisect_right את הימנית ביותר, ו-insort מכניס שם, אף על פי שההכנסה עצמה עדיין מזיזה איברים. קבוצות ומפתחות מילון דורשים פריטים שניתן לגבב; טאפל ניתן לגיבוב רק אם תוכנו כן, ו-frozenset קיים כדי שקבוצה עצמה תוכל להיות מפתח מילון או איבר קבוצה. הייחוד בשפה. Python חושפת את אלה כפונקציות על רשימות רגילות במקום מחלקות, heapq ו-bisect פועלים על הרשימה שלכם במקום, מה שפשוט ומהיר אבל אומר שאסור לשבור את האינווריאנט על ידי עריכת הרשימה ישירות. מתי כן ומתי לא. heapq לתורי עדיפויות ול-top-N זורם, bisect לחיפוש בנתונים ממוינים שאתם מתחזקים, קבוצות להסרת כפילויות ולחפיפה; נמנעים מ-heapq כשצריכים מחיקה שרירותית או סדר ממוין מלא שוב ושוב, שם מבנים בסגנון sortedcontainers או מיון רגיל מתאימים יותר. מעקב בקוד: שורה 1 מייבאת bisect ו-heapq; שורה 4 מתחילה רשימה ריקה כערימה; שורות 5-7 דוחפות email בעדיפות 2, deploy בעדיפות 1 ו-cleanup בעדיפות 3, כל דחיפה משחזרת את אינווריאנט הערימה; שורה 8 מוציאה שלוש פעמים, אוספת שמות, מדפיסה deploy, email, cleanup, עדיפות קטנה ביותר קודם בלי קשר לסדר הדחיפה; שורה 11 מגדירה קבוצות a כ-1, 2, 3 ו-b כ-3, 4; שורה 12 מדפיסה חיתוך ממוין 3, איחוד 1, 2, 3, 4, והפרש 1, 2; שורה 13 בודקת האם frozenset של 1, 2 נמצא בתוך קבוצה שמכילה frozenset של 2, 1, מדפיסה True, כי frozenset ניתן לגיבוב ושוויון מתעלם מסדר; שורה 16 מגדירה ציונים ממוינים 50, 70, 90; שורה 17 מדפיסה bisect_left עבור 70 כ-1, האינדקס שבו 70 יושב, ו-bisect_right כ-2, האינדקס מיד אחריו, שני גבולות טווח השוויון."
    },
    code: `import bisect, heapq

# heapq: a list maintained as a priority queue, smallest first
tasks = []
heapq.heappush(tasks, (2, "email"))
heapq.heappush(tasks, (1, "deploy"))
heapq.heappush(tasks, (3, "cleanup"))
print([heapq.heappop(tasks)[1] for _ in range(3)])

# Set algebra and hashability
a, b = {1, 2, 3}, {3, 4}
print(sorted(a & b), sorted(a | b), sorted(a - b))
print(frozenset([1, 2]) in {frozenset([2, 1])})

# bisect: binary search in a sorted list
scores = [50, 70, 90]
print(bisect.bisect_left(scores, 70), bisect.bisect_right(scores, 70))`,
    output: `['deploy', 'email', 'cleanup']
[3] [1, 2, 3, 4] [1, 2]
True
1 2`
  },
  {
    langId: "javascript",
    title: { en: "Collections in depth: Map and Set", he: "Collections לעומק: Map ו-Set" },
    description: {
      en: "What it is. Map is JavaScript's hash map: key-to-value pairs where keys can be any value, including objects, functions and NaN. Set is a collection of unique values. SameValueZero is the equality rule they use: like === except NaN equals NaN and +0 equals -0. Insertion order means iteration visits entries in the order they were first added. Why it exists. Plain objects used as maps have string-only keys, inherit prototype properties like toString that pollute lookups, and have no reliable size or clean iteration. Arrays used for uniqueness need linear includes checks. Map and Set fix all of that with proper hashing, any-type keys, size, and guaranteed iteration order. How it works. Both store entries in a hash table keyed by the value itself; for objects the key is identity, the specific object reference, not its contents, so two objects with identical fields are different keys. Set deduplicates by SameValueZero, which is why duplicate NaN collapses even though NaN !== NaN with the operator. Re-adding an existing key updates its value without changing its iteration position. Spread, [...set], converts to an array for methods sets lack, like map and filter, though newer JavaScript adds set methods such as union and intersection. Language-specific point. JavaScript arrived at real collections late, ES6 in 2015, which is why object-as-map habits persist; Map and Set are the correct defaults now, and objects remain for records with known string fields. Use / avoid. Use Map for dynamic keys, object keys and frequent additions or deletions; use Set for membership and deduplication; avoid expecting Set to dedupe objects by content, convert to a string key yourself if that is the intent, and avoid mutating a collection while iterating it without care. Walkthrough: Line 2 creates a Set from js, web, js, NaN, NaN; Line 3 prints size 3 and the first two values js and web, because the duplicate js and duplicate NaN each collapsed under SameValueZero; Line 6 creates a Set of two separate objects both shaped {x: 1}; Line 7 prints distinct objects: 2, proving identity, not content, decides; Line 10 creates an empty Map; Line 11 creates the dana object to use as a key; Line 12 sets dana to admin and the string guest to viewer, chaining set calls; Line 13 gets the value by the exact dana object, printing admin, and spreads the values in insertion order, admin then viewer.",
      he: "מה זה. Map הוא מפת הגיבוב של JavaScript: זוגות מפתח-ערך שם מפתחות יכולים להיות כל ערך, כולל אובייקטים, פונקציות ו-NaN. Set הוא אוסף של ערכים ייחודיים. SameValueZero הוא כלל השוויון שהם משתמשים בו: כמו === חוץ מזה ש-NaN שווה ל-NaN ו-+0 שווה ל--0. סדר הכנסה פירושו שמעבר מבקר ערכים בסדר שבו נוספו לראשונה. למה זה קיים. לאובייקטים רגילים שמשמשים כמפות יש מפתחות מחרוזת בלבד, הם יורשים מאפייני אבטיפוס כמו toString שמזהמים חיפושים, ואין להם גודל אמין או מעבר נקי. מערכים שמשמשים לייחודיות צריכים בדיקות includes ליניאריות. Map ו-Set מתקנים את כל זה בגיבוב נכון, מפתחות מכל טיפוס, גודל, וסדר מעבר מובטח. איך זה עובד. שניהם שומרים ערכים בטבלת גיבוב ממופתחת לפי הערך עצמו; לאובייקטים המפתח הוא זהות, הפניית האובייקט הספציפית, לא תוכנו, כך ששני אובייקטים עם שדות זהים הם מפתחות שונים. Set מסיר כפילויות לפי SameValueZero, וזו הסיבה ש-NaN כפול מתמוטט אף על פי ש-NaN אינו שווה לעצמו באופרטור. הוספה מחדש של מפתח קיים מעדכנת את ערכו בלי לשנות את מיקום המעבר שלו. פיזור, [...set], ממיר למערך לשיטות שחסרות לקבוצות, כמו map ו-filter, אף על פי ש-JavaScript חדש יותר מוסיף שיטות קבוצה כמו union ו-intersection. הייחוד בשפה. JavaScript הגיעה לאוספים אמיתיים מאוחר, ES6 ב-2015, וזו הסיבה שהרגלי אובייקט-כמפה מתמידים; Map ו-Set הם ברירות המחדל הנכונות עכשיו, ואובייקטים נשארים לרשומות עם שדות מחרוזת ידועים. מתי כן ומתי לא. Map למפתחות דינמיים, למפתחות אובייקט ולתוספות או מחיקות תכופות; Set לשייכות ולהסרת כפילויות; נמנעים מלצפות ש-Set יסיר כפילויות אובייקטים לפי תוכן, ממירים למפתח מחרוזת בעצמכם אם זו הכוונה, ונמנעים משינוי אוסף תוך כדי מעבר עליו בלי זהירות. מעקב בקוד: שורה 2 יוצרת Set מ-js, web, js, NaN, NaN; שורה 3 מדפיסה גודל 3 ואת שני הערכים הראשונים js ו-web, כי js הכפול ו-NaN הכפול כל אחד התמוטט תחת SameValueZero; שורה 6 יוצרת Set של שני אובייקטים נפרדים שניהם בצורת {x: 1}; שורה 7 מדפיסה distinct objects: 2, ומוכיחה שזהות, לא תוכן, מחליטה; שורה 10 יוצרת Map ריק; שורה 11 יוצרת את אובייקט dana לשימוש כמפתח; שורה 12 קובעת dana ל-admin ואת המחרוזת guest ל-viewer, בשרשור קריאות set; שורה 13 מקבלת את הערך לפי אובייקט dana המדויק, מדפיסה admin, ומפזרת את הערכים בסדר הכנסה, admin ואז viewer."
    },
    code: `// Set: uniqueness with SameValueZero, NaN dedupes correctly
const tags = new Set(["js", "web", "js", NaN, NaN]);
console.log(tags.size, [...tags].slice(0, 2));

// Objects dedupe by identity, not by content
const points = new Set([{ x: 1 }, { x: 1 }]);
console.log("distinct objects:", points.size);

// Map preserves insertion order and accepts object keys
const roles = new Map();
const dana = { name: "Dana" };
roles.set(dana, "admin").set("guest", "viewer");
console.log(roles.get(dana), [...roles.values()]);`,
    output: `3 [ 'js', 'web' ]
distinct objects: 2
admin [ 'admin', 'viewer' ]`
  },
  {
    langId: "javascript",
    title: { en: "Collections in depth: WeakMap, typed arrays and non-mutating methods", he: "Collections לעומק: WeakMap, מערכים מטויפסים ושיטות לא משנות" },
    description: {
      en: "What it is. WeakMap is a map whose keys must be objects and are held weakly, meaning the entry does not keep the key alive; when the key object becomes unreachable elsewhere, the entry vanishes and can be garbage collected. Typed arrays, like Uint8Array, are fixed-length arrays of raw binary numbers of one type, backed by an ArrayBuffer of bytes. Non-mutating array methods, toSorted, toReversed, toSpliced and with, return modified copies and leave the original untouched, unlike sort, reverse and splice which mutate in place. Why it exists. Attaching metadata to objects you do not own, DOM elements, library objects, with a normal Map leaks memory, because the map pins every key forever. WeakMap solves that and also gives true privacy for per-instance data. Binary data from canvas, audio, files and network protocols needs compact, predictable layout, not arrays of boxed numbers. Mutating methods cause bugs when the same array is shared, a core pain in UI state management. How it works. WeakMap is deliberately non-iterable and has no size, because entries can disappear at garbage-collection time, so exposing them would be nondeterministic. Uint8Array elements are unsigned bytes, 0 to 255; assigning 300 wraps modulo 256 to 44, and other typed arrays exist for signed, 16-bit, 32-bit and float data, with DataView for explicit byte order when parsing protocols. toSorted copies then sorts the copy. Language-specific point. JavaScript's garbage collector and single numeric type make these tools necessary: weak references cooperate with collection, and typed arrays are the bridge to binary APIs like fetch arrayBuffer, WebGL and Web Audio. Use / avoid. Use WeakMap for metadata, caches keyed by object, and private state; use typed arrays for binary data; prefer non-mutating methods for shared state; avoid WeakMap when you need iteration, size, or primitive keys. Walkthrough: Line 2 creates the dana object that will be a weak key; Line 5 creates a WeakMap; Line 6 stores visit count 3 against dana without pinning dana in memory; Line 7 reads it back and prints visits: 3, and if dana later becomes unreachable, this entry disappears on its own; Line 10 creates a Uint8Array of bytes 255, 0, 128; Line 11 assigns 300 into the first byte, which wraps modulo 256; Line 12 prints 44, 0, 128; Line 15 defines scores 70, 95, 80; Line 16 prints toSorted descending, 95, 80, 70, alongside the original scores still 70, 95, 80, proving the original was not mutated, where sort would have reordered it in place.",
      he: "מה זה. WeakMap הוא מפה שהמפתחות שלה חייבים להיות אובייקטים ומוחזקים בחולשה, כלומר הערך לא משאיר את המפתח בחיים; כשאובייקט המפתח הופך לבלתי נגיש במקום אחר, הערך נעלם ויכול להיאסף כאשפה. מערכים מטויפסים, כמו Uint8Array, הם מערכים באורך קבוע של מספרים בינאריים גולמיים מטיפוס אחד, מגובים ב-ArrayBuffer של בייטים. שיטות מערך לא משנות, toSorted, toReversed, toSpliced ו-with, מחזירות עותקים שונו ומשאירות את המקור לא נגוע, בניגוד ל-sort, reverse ו-splice שמשנות במקום. למה זה קיים. הצמדת מטא-נתונים לאובייקטים שאינם שלכם, אלמנטי DOM, אובייקטי ספרייה, בעזרת Map רגיל מדליפה זיכרון, כי המפה מצמידה כל מפתח לנצח. WeakMap פותר את זה וגם נותן פרטיות אמיתית לנתונים לכל מופע. נתונים בינאריים מקנבס, אודיו, קבצים ופרוטוקולי רשת צריכים פריסה צפופה וצפויה, לא מערכים של מספרים ארוזים. שיטות משנות גורמות לבאגים כשאותו מערך משותף, כאב מרכזי בניהול מצב ממשק. איך זה עובד. WeakMap במכוון לא ניתן למעבר ואין לו גודל, כי ערכים יכולים להיעלם בזמן איסוף אשפה, אז חשיפתם הייתה לא קבועה. איברי Uint8Array הם בייטים ללא סימן, 0 עד 255; השמת 300 מתגלגלת מודולו 256 ל-44, ומערכים מטויפסים אחרים קיימים לנתונים עם סימן, 16 ביט, 32 ביט ועשרוני, עם DataView לסדר בייטים מפורש כשמנתחים פרוטוקולים. toSorted מעתיק ואז ממיין את העותק. הייחוד בשפה. אוסף האשפה של JavaScript וטיפוס המספר היחיד שלה הופכים את הכלים האלה לנחוצים: הפניות חלשות משתפות פעולה עם האיסוף, ומערכים מטויפסים הם הגשר ל-API בינאריים כמו fetch arrayBuffer, WebGL ו-Web Audio. מתי כן ומתי לא. WeakMap למטא-נתונים, למטמונים ממופתחי אובייקט, ולמצב פרטי; מערכים מטויפסים לנתונים בינאריים; מעדיפים שיטות לא משנות למצב משותף; נמנעים מ-WeakMap כשצריכים מעבר, גודל, או מפתחות פרימיטיביים. מעקב בקוד: שורה 2 יוצרת את אובייקט dana שיהיה מפתח חלש; שורה 5 יוצרת WeakMap; שורה 6 שומרת ספירת ביקורים 3 מול dana בלי להצמיד את dana בזיכרון; שורה 7 קוראת אותו חזרה ומדפיסה visits: 3, ואם dana יהפוך אחר כך לבלתי נגיש, הערך הזה ייעלם מעצמו; שורה 10 יוצרת Uint8Array של בייטים 255, 0, 128; שורה 11 משימה 300 לתוך הבייט הראשון, שמתגלגל מודולו 256; שורה 12 מדפיסה 44, 0, 128; שורה 15 מגדירה ציונים 70, 95, 80; שורה 16 מדפיסה toSorted בסדר יורד, 95, 80, 70, לצד הציונים המקוריים עדיין 70, 95, 80, ומוכיחה שהמקור לא שונה, שם sort היה מסדר אותו מחדש במקום."
    },
    code: `// The object used as a weak key
const dana = { name: "Dana" };

// WeakMap metadata disappears with the key object
const visits = new WeakMap();
visits.set(dana, 3);
console.log("visits:", visits.get(dana));

// Typed arrays: compact binary data
const bytes = new Uint8Array([255, 0, 128]);
bytes[0] = 300; // wraps modulo 256
console.log([...bytes]);

// Non-mutating array methods return copies
const scores = [70, 95, 80];
console.log(scores.toSorted((a, b) => b - a), scores);`,
    output: `visits: 3
[ 44, 0, 128 ]
[ 95, 80, 70 ] [ 70, 95, 80 ]`
  },
  {
    langId: "cpp",
    title: { en: "STL containers in depth: choosing and iterator invalidation", he: "מכולות STL לעומק: בחירה ופסילת איטרטורים" },
    description: {
      en: "What it is. The STL, Standard Template Library, is C++'s container and algorithm library. A container stores elements: vector is a contiguous dynamic array, deque a double-ended queue of blocks, list a doubly linked list, array a fixed-size value, map and set sorted tree containers, unordered_map and unordered_set hash containers. An iterator is an object that points into a container and can step through it. Iterator invalidation means an iterator, pointer or reference that used to point at an element no longer does, because the container moved or erased storage; using it is undefined behavior. Why it exists. Container choice decides performance by orders of magnitude: contiguous vector data fits CPU cache and iterates fast, while linked structures chase pointers through memory. Invalidation is C++'s sharp edge, because containers do not track your iterators, so growth silently invalidates them and bugs appear far from the cause. How it works. vector doubles its capacity when full, reallocating and moving every element, invalidating all iterators; reserve preallocates capacity so growth within it moves nothing. deque adds fast ends with chunked storage. map and set are red-black trees, sorted keys, O(log n) operations, stable iterators. unordered containers hash keys for average O(1), need a good hash function, and promise no order. erase returns the iterator following the removed element, which is the safe way to erase while iterating; modifying a container during range-for over it is undefined. emplace constructs elements in place, avoiding temporaries. Language-specific point. C++ containers are value types with deterministic lifetimes and no garbage collection, so iterator validity is part of each container's contract, documented per operation. The default answer is vector unless a measured need says otherwise. Use / avoid. Use vector by default, deque for both-ends queues, map when sorted order matters, unordered_map for pure lookup; avoid list without proof, avoid holding iterators across mutating operations, and reserve when final size is known. Walkthrough: Line 11 creates vector v with 1, 2, 3; Line 12 reserves capacity 100, so no reallocation will occur while growing to that size; Line 13 takes an iterator to the first element; Line 14 pushes 4, which fits the reserved capacity and moves nothing; Line 15 prints iterator still valid: 1, dereferencing safely; Lines 17-20 build a deque, push_front first and push_back third around second, printing first and third from the ends; Line 22 creates a set from 5, 1, 5, 3, deduplicating and sorting; Lines 23-24 print 1, 3, 5; Line 26 creates a map of ages inserted Noam then Dana; Lines 27-28 print Dana=30 Noam=25, sorted by key regardless of insertion; Lines 30-32 count words in an unordered_map and print the: 2, order of keys not promised; Lines 35-39 erase even numbers from nums using the iterator returned by erase, the only safe pattern, printing 1, 3.",
      he: "מה זה. ה-STL, Standard Template Library, היא ספריית המכולות והאלגוריתמים של C++. מכולה שומרת איברים: vector הוא מערך דינמי רציף, deque תור דו-קצוותי של בלוקים, list רשימה מקושרת כפולה, array ערך בגודל קבוע, map ו-set מכולות עץ ממוינות, unordered_map ו-unordered_set מכולות גיבוב. איטרטור הוא אובייקט שמצביע לתוך מכולה ויכול לצעוד דרכה. פסילת איטרטורים פירושה שאיטרטור, מצביע או הפניה שהצביעו פעם לאיבר כבר לא עושים זאת, כי המכולה הזיזה או מחקה אחסון; שימוש בו הוא התנהגות לא מוגדרת. למה זה קיים. בחירת מכולה קובעת ביצועים בסדרי גודל: נתוני vector רציפים מתאימים למטמון מעבד ועוברים מהר, בעוד מבנים מקושרים רודפים אחרי מצביעים בזיכרון. פסילה היא הקצה החד של C++, כי מכולות לא עוקבות אחר האיטרטורים שלכם, אז גדילה פוסלת אותם בשקט ובאגים מופיעים רחוק מהסיבה. איך זה עובד. vector מכפיל את קיבולתו כשהוא מלא, מקצה מחדש ומזיז כל איבר, פוסל את כל האיטרטורים; reserve מקצה קיבולת מראש כך שגדילה בתוכה לא מזיזה כלום. deque מוסיף קצוות מהירים עם אחסון בנתחים. map ו-set הם עצים אדומים-שחורים, מפתחות ממוינים, פעולות O(log n), איטרטורים יציבים. מכולות unordered מגבבות מפתחות לממוצע O(1), צריכות פונקציית גיבוב טובה, ולא מבטיחות סדר. erase מחזיר את האיטרטור שאחרי האיבר שהוסר, שהיא הדרך הבטוחה למחוק תוך כדי מעבר; שינוי מכולה בזמן range-for עליה לא מוגדר. emplace בונה איברים במקום, נמנע מזמניים. הייחוד בשפה. מכולות C++ הן טיפוסי ערך עם חיים קבועים ובלי איסוף אשפה, אז תקפות איטרטורים היא חלק מהחוזה של כל מכולה, מתועדת לכל פעולה. התשובה הרגילה היא vector אלא אם צורך מדוד אומר אחרת. מתי כן ומתי לא. vector כברירת מחדל, deque לתורי שני קצוות, map כשסדר ממוין חשוב, unordered_map לחיפוש טהור; נמנעים מ-list בלי הוכחה, מהחזקת איטרטורים מעבר לפעולות משנות, ומזמינים reserve כשגודל סופי ידוע. מעקב בקוד: שורה 11 יוצרת vector בשם v עם 1, 2, 3; שורה 12 מזמינה קיבולת 100, כך שלא תתרחש הקצאה מחדש בזמן גדילה לגודל הזה; שורה 13 לוקחת איטרטור לאיבר הראשון; שורה 14 דוחפת 4, שמתאים לקיבולת המוזמנת ולא מזיז כלום; שורה 15 מדפיסה iterator still valid: 1, קוראת דרכו בבטחה; שורות 17-20 בונות deque, דוחפות לחזית first ולגב third סביב second, מדפיסות first ו-third מהקצוות; שורה 22 יוצרת set מ-5, 1, 5, 3, מסירה כפילויות וממיינת; שורות 23-24 מדפיסות 1, 3, 5; שורה 26 יוצרת map של גילים שהוכנסו Noam ואז Dana; שורות 27-28 מדפיסות Dana=30 Noam=25, ממוין לפי מפתח בלי קשר להכנסה; שורות 30-32 סופרות מילים ב-unordered_map ומדפיסות the: 2, סדר מפתחות לא מובטח; שורות 35-39 מוחקות מספרים זוגיים מ-nums בעזרת האיטרטור ש-erase מחזיר, התבנית הבטוחה היחידה, מדפיסות 1, 3."
    },
    code: `#include <deque>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3};
    v.reserve(100);                    // no reallocation, iterators stay valid
    auto it = v.begin();
    v.push_back(4);
    cout << "iterator still valid: " << *it << "\\n";

    deque<string> queue = {"second"};
    queue.push_front("first");         // O(1) at both ends
    queue.push_back("third");
    cout << queue.front() << " " << queue.back() << "\\n";

    set<int> sorted = {5, 1, 5, 3};    // ordered and unique
    for (int n : sorted) cout << n << " ";
    cout << "\\n";

    map<string, int> ages = {{"Noam", 25}, {"Dana", 30}}; // sorted by key
    for (const auto& [name, age] : ages) cout << name << "=" << age << " ";
    cout << "\\n";

    unordered_map<string, int> counts; // hashed, no order promised
    for (const char* w : {"the", "cat", "the"}) counts[w]++;
    cout << "the: " << counts["the"] << "\\n";

    // Erase while iterating: use the returned iterator
    vector<int> nums = {1, 2, 3, 4};
    for (auto i = nums.begin(); i != nums.end(); ) {
        if (*i % 2 == 0) i = nums.erase(i);
        else ++i;
    }
    for (int n : nums) cout << n << " ";
    cout << "\\n";
}`,
    output: `iterator still valid: 1
first third
1 3 5 
Dana=30 Noam=25 
the: 2
1 3 `
  },
  {
    langId: "csharp",
    title: { en: "Collections in depth: List, Dictionary, HashSet, queues", he: "Collections לעומק: List, Dictionary, HashSet ותורים" },
    description: {
      en: "What it is. C# collections are generic containers in System.Collections.Generic: List<T> an ordered, growable sequence; Dictionary<K,V> a hash map from keys to values; HashSet<T> a set of unique values with set algebra; Queue<T> first-in-first-out; Stack<T> last-in-first-out; PriorityQueue<TElement,TPriority> always dequeues the smallest priority; SortedDictionary and SortedSet keep keys sorted. A comparer, IEqualityComparer, defines how keys are hashed and compared for equality. Why it exists. Choosing by access pattern decides performance: List.Contains inside a loop is quadratic where HashSet membership is near-constant, and a Dictionary turns repeated searching into direct lookup. Equality rules matter too: a case-insensitive dictionary is one comparer away instead of normalizing every key by hand. How it works. Dictionary and HashSet hash keys into buckets, then confirm with Equals; GetHashCode and Equals must agree, equal objects equal hash codes, and records and strings provide this correctly. IntersectWith, UnionWith and ExceptWith perform set algebra in place. PriorityQueue is a binary heap, enqueue and dequeue O(log n). Sorted collections are trees with O(log n) operations and ordered enumeration. Immutable collections from System.Collections.Immutable give thread-safe snapshots with structural sharing, sharing unchanged parts between versions. Modifying a collection during foreach throws InvalidOperationException, because enumerators detect version changes. Language-specific point. C# generics are reified, real at runtime unlike Java erasure, so List<int> stores raw ints without boxing, and LINQ works uniformly over all these collections through IEnumerable<T>. Use / avoid. Expose IReadOnlyList or IReadOnlyDictionary from public APIs instead of mutable List, use HashSet for membership, Dictionary for lookup, Queue and PriorityQueue for scheduling; avoid exposing mutable internals and avoid List where a set or dictionary is the real question. Walkthrough: Lines 9-12 create HashSets a with 1, 2, 3 and b with 3, 4, intersect a with b in place, and print 3, the only common element; Lines 15-19 create a Dictionary with StringComparer.OrdinalIgnoreCase, store Dana with age 30, and look up DANA in capitals, printing dana: 30, because the comparer makes keys case-insensitive; Lines 22-25 enqueue first and second into a Queue and dequeue, printing first, FIFO; Lines 27-30 enqueue email with priority 2 and deploy with priority 1 into a PriorityQueue and dequeue, printing deploy, smallest priority first; Lines 33-40 create a SortedDictionary inserted Noam then Dana and enumerate it, printing Dana=30 Noam=25 in sorted key order.",
      he: "מה זה. אוספי C# הם מכולות גנריות ב-System.Collections.Generic: List<T> רצף מסודר גדל; Dictionary<K,V> מפת גיבוב ממפתחות לערכים; HashSet<T> קבוצת ערכים ייחודיים עם אלגברת קבוצות; Queue<T> ראשון נכנס ראשון יוצא; Stack<T> אחרון נכנס ראשון יוצא; PriorityQueue<TElement,TPriority> תמיד מוציא את העדיפות הקטנה ביותר; SortedDictionary ו-SortedSet שומרים מפתחות ממוינים. משווה (comparer), IEqualityComparer, מגדיר איך מפתחות מגובבים ומושווים לשוויון. למה זה קיים. בחירה לפי דפוס גישה קובעת ביצועים: List.Contains בתוך לולאה ריבועי שם שייכות HashSet כמעט קבועה, ו-Dictionary הופך חיפוש חוזר לחיפוש ישיר. גם כללי שוויון חשובים: מילון לא רגיש לרישיות הוא משווה אחד רחוק במקום לנרמל כל מפתח ידנית. איך זה עובד. Dictionary ו-HashSet מגבבים מפתחות לדליים, ואז מאשרים בעזרת Equals; GetHashCode ו-Equals חייבים להסכים, אובייקטים שווים hash code שווה, ו-records ומחרוזות מספקים את זה נכון. IntersectWith, UnionWith ו-ExceptWith מבצעים אלגברת קבוצות במקום. PriorityQueue הוא ערימה בינארית, הכנסה והוצאה O(log n). אוספים ממוינים הם עצים עם פעולות O(log n) ומנייה מסודרת. אוספים לא משתנים מ-System.Collections.Immutable נותנים תמונות מצב בטוחות לחוטים עם שיתוף מבני, חולקים חלקים לא משתנים בין גרסאות. שינוי אוסף תוך כדי foreach זורק InvalidOperationException, כי מונים מזהים שינויי גרסה. הייחוד בשפה. גנריקס ב-C# ממומשים, אמיתיים בזמן ריצה בניגוד למחיקת Java, כך ש-List<int> שומר int גולמיים בלי boxing, ו-LINQ עובד אחיד על כל האוספים האלה דרך IEnumerable<T>. מתי כן ומתי לא. חושפים IReadOnlyList או IReadOnlyDictionary מ-API ציבוריים במקום List משתנה, HashSet לשייכות, Dictionary לחיפוש, Queue ו-PriorityQueue לתזמון; נמנעים מחשיפת פנימיות משתנות ומ-List שם קבוצה או מילון הם השאלה האמיתית. מעקב בקוד: שורות 9-12 יוצרות HashSet בשם a עם 1, 2, 3 ו-b עם 3, 4, חותכות את a עם b במקום, ומדפיסות 3, האיבר המשותף היחיד; שורות 15-19 יוצרות Dictionary עם StringComparer.OrdinalIgnoreCase, שומרות Dana עם גיל 30, ומחפשות DANA באותיות גדולות, מדפיסות dana: 30, כי המשווה הופך מפתחות ללא רגישים לרישיות; שורות 22-25 מכניסות first ו-second לתוך Queue ומוציאות, מדפיסות first, FIFO; שורות 27-30 מכניסות email בעדיפות 2 ו-deploy בעדיפות 1 לתוך PriorityQueue ומוציאות, מדפיסות deploy, עדיפות קטנה ביותר קודם; שורות 33-40 יוצרות SortedDictionary שהוכנס Noam ואז Dana ומונות אותו, מדפיסות Dana=30 Noam=25 בסדר מפתח ממוין."
    },
    code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // HashSet: uniqueness and set algebra
        var a = new HashSet<int> { 1, 2, 3 };
        var b = new HashSet<int> { 3, 4 };
        a.IntersectWith(b);
        Console.WriteLine(string.Join(", ", a));

        // Case-insensitive dictionary via a comparer
        var ages = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase)
        {
            ["Dana"] = 30,
        };
        Console.WriteLine("dana: " + ages["DANA"]);

        // Queue and priority queue
        var queue = new Queue<string>();
        queue.Enqueue("first");
        queue.Enqueue("second");
        Console.WriteLine(queue.Dequeue());

        var tasks = new PriorityQueue<string, int>();
        tasks.Enqueue("email", 2);
        tasks.Enqueue("deploy", 1);
        Console.WriteLine(tasks.Dequeue());

        // Sorted keys, O(log n) operations
        var sorted = new SortedDictionary<string, int>
        {
            ["Noam"] = 25,
            ["Dana"] = 30,
        };
        foreach (var pair in sorted)
            Console.Write(pair.Key + "=" + pair.Value + " ");
        Console.WriteLine();
    }
}`,
    output: `3
dana: 30
first
deploy
Dana=30 Noam=25`
  },
  // Parallels: concurrency, memory, OOP
  {
    langId: "python",
    title: { en: "Concurrency in depth: the GIL, threads and processes", he: "מקביליות לעומק: ה-GIL, חוטים ותהליכים" },
    description: {
      en: "What it is. Concurrency means several tasks make progress in overlapping time; parallelism means they literally run at the same instant on different CPU cores. A thread is an execution path inside a process, sharing memory. A process is a separate program instance with its own memory. The GIL, Global Interpreter Lock, is a lock inside CPython, the standard Python interpreter, ensuring only one thread executes Python bytecode at a time. I/O-bound work mostly waits, for network, disk or sleep; CPU-bound work mostly computes. concurrent.futures provides ThreadPoolExecutor and ProcessPoolExecutor, pools that run functions and return Future handles to results. Why it exists. Python threads disappoint for computation because the GIL serializes bytecode, so four threads crunching numbers use roughly one core. But the GIL is released during I/O waits and in many C extensions like NumPy, so threads still overlap waiting beautifully. Processes sidestep the GIL entirely, each with its own interpreter, at the cost of separate memory and pickling, serializing arguments and results to send between processes. How it works. Choose by bottleneck: threads for I/O-bound concurrency, processes for CPU-bound parallelism, asyncio, next topic, for massive I/O on one thread. pool.map applies a function to inputs across the pool and yields results in input order. Functions sent to a process pool must be picklable, usually top-level functions, and the if __name__ == main guard prevents worker processes from re-running your startup code on import. Shared mutable state between threads still needs locks, and queues are the safe hand-off. Free-threaded Python builds are gradually removing the GIL, which will make thread safety matter more, not less. Language-specific point. The GIL is a CPython implementation detail, not a Python language rule, and it makes single-threaded code faster and C extension writing simpler, at the cost of thread parallelism. Use / avoid. Use ThreadPoolExecutor for blocking I/O calls, ProcessPoolExecutor for heavy computation over picklable data; avoid processes for tiny tasks where pickling overhead dominates, and avoid assuming threads speed up pure Python math. Walkthrough: Line 1 imports both executors; Lines 4-5 define square at top level, so it can be pickled and sent to worker processes; Line 8 guards the runnable code so imported workers do not re-execute it; Lines 10-11 run square over 2, 3, 4 in a thread pool of 3 and print 4, 9, 16 in input order; Lines 13-14 run the same function in a process pool, each worker a separate Python process with its own GIL, printing the same 4, 9, 16; Line 16 prints the rule of thumb. For this tiny computation both pools are overhead; the point is the identical API, so switching models is a one-word change when the bottleneck demands it.",
      he: "מה זה. מקביליות פירושה כמה משימות מתקדמות בזמן חופף; מקביליות מלאה (parallelism) פירושה שהן ממש רצות באותו רגע על ליבות מעבד שונות. חוט הוא נתיב ביצוע בתוך תהליך, חולק זיכרון. תהליך הוא מופע תוכנית נפרד עם זיכרון משלו. ה-GIL, Global Interpreter Lock, הוא מנעול בתוך CPython, מפרש Python הסטנדרטי, שמבטיח שרק חוט אחד מריץ bytecode של Python בכל פעם. עבודה שמחכה לקלט/פלט בעיקר מחכה, לרשת, לדיסק או לשינה; עבודה כבדה בחישוב בעיקר מחשבת. concurrent.futures מספק ThreadPoolExecutor ו-ProcessPoolExecutor, מאגרים שמריצים פונקציות ומחזירים ידיות Future לתוצאות. למה זה קיים. חוטי Python מאכזבים לחישוב כי ה-GIL מסדר ביצוע bytecode, כך שארבעה חוטים שמחשבים מספרים משתמשים בערך בליבה אחת. אבל ה-GIL משתחרר בזמן המתנות קלט/פלט ובתוספי C רבים כמו NumPy, כך שחוטים עדיין חופפים המתנה בצורה יפה. תהליכים עוקפים את ה-GIL לגמרי, כל אחד עם מפרש משלו, במחיר זיכרון נפרד ו-pickling, סריאליזציית ארגומנטים ותוצאות לשליחה בין תהליכים. איך זה עובד. בוחרים לפי צוואר הבקבוק: חוטים למקביליות שמחכה לקלט/פלט, תהליכים למקביליות מלאה כבדה בחישוב, asyncio, הנושא הבא, לקלט/פלט עצום על חוט אחד. pool.map מפעיל פונקציה על קלטים ברחבי המאגר ומוסר תוצאות בסדר הקלט. פונקציות שנשלחות למאגר תהליכים חייבות להיות ניתנות ל-pickle, בדרך כלל פונקציות ברמה עליונה, ומגן if __name__ == main מונע מתהליכי עובדים להריץ מחדש את קוד ההתחלה שלכם בייבוא. מצב משותף משתנה בין חוטים עדיין צריך מנעולים, ותורים הם ההעברה הבטוחה. בנייות Python בלי GIL מסירות אותו בהדרגה, מה שיגרום לבטיחות חוטים להיות חשובה יותר, לא פחות. הייחוד בשפה. ה-GIL הוא פרט מימוש של CPython, לא כלל שפת Python, והוא הופך קוד חד-חוטי למהיר יותר וכתיבת תוספי C לפשוטה יותר, במחיר מקביליות חוטים. מתי כן ומתי לא. ThreadPoolExecutor לקריאות קלט/פלט חוסמות, ProcessPoolExecutor לחישוב כבד על נתונים ניתנים ל-pickle; נמנעים מתהליכים למשימות זעירות שם עלות ה-pickling שולטת, ומהנחה שחוטים מאיצים מתמטיקת Python טהורה. מעקב בקוד: שורה 1 מייבאת את שני ה-executors; שורות 4-5 מגדירות את square ברמה עליונה, כדי שיוכל לעבור pickle ולהישלח לתהליכי עובדים; שורה 8 מגינה על הקוד הרץ כדי שעובדים מיובאים לא יריצו אותו מחדש; שורות 10-11 מריצות את square על 2, 3, 4 במאגר חוטים של 3 ומדפיסות 4, 9, 16 בסדר הקלט; שורות 13-14 מריצות את אותה פונקציה במאגר תהליכים, כל עובד תהליך Python נפרד עם GIL משלו, מדפיסות את אותם 4, 9, 16; שורה 16 מדפיסה את כלל האצבע. לחישוב הזעיר הזה שני המאגרים הם עלות; הנקודה היא ה-API הזהה, כך שהחלפת מודלים היא שינוי מילה אחת כשצוואר הבקבוק דורש זאת."
    },
    code: `from concurrent.futures import ProcessPoolExecutor, ThreadPoolExecutor


def square(n: int) -> int:
    return n * n


if __name__ == "__main__":

    with ThreadPoolExecutor(max_workers=3) as pool:
        print(list(pool.map(square, [2, 3, 4])))

    with ProcessPoolExecutor(max_workers=3) as pool:
        print(list(pool.map(square, [2, 3, 4])))

    print("threads for I/O, processes for CPU")`,
    output: `[4, 9, 16]
[4, 9, 16]
threads for I/O, processes for CPU`
  },
  {
    langId: "python",
    title: { en: "asyncio in depth: cooperative concurrency", he: "asyncio לעומק: מקביליות שיתופית" },
    description: {
      en: "What it is. asyncio is Python's library for cooperative concurrency on a single thread. A coroutine is a function declared async def that can pause at await points; calling it creates a coroutine object that does nothing until scheduled. The event loop is the scheduler that runs tasks, pausing each at its await and resuming when the awaited I/O is ready. A Task wraps a coroutine so the loop runs it concurrently with others. Cooperative means tasks yield control voluntarily at await, never being preempted mid-statement. Why it exists. A server handling ten thousand mostly-idle connections cannot afford a thread per connection comfortably, and threads plus locks invite race conditions. asyncio runs thousands of I/O tasks on one thread with tiny memory per task, and because switching happens only at await, shared state needs far fewer locks. How it works. await on an async operation, like asyncio.sleep or a network read, suspends the current task and returns control to the loop, which runs other ready tasks. asyncio.gather schedules several coroutines concurrently and returns their results in argument order, total time roughly the slowest, not the sum. One blocking call, time.sleep, a synchronous requests call, heavy CPU work, stalls the entire loop and every task on it, so such work goes to run_in_executor or asyncio.to_thread. Cancellation is cooperative too: cancelling a task throws CancelledError into it at its next await, and gather's return_exceptions option decides whether one failure cancels siblings or is collected as a result. Language-specific point. Python's async/await syntax mirrors other languages, but asyncio is a library with its own ecosystem: only async-aware libraries, like aiohttp or asyncpg, cooperate; mixing in blocking libraries silently serializes everything. Use / avoid. Use asyncio for many concurrent I/O operations, servers, crawlers, chat; avoid it for CPU-bound work, and avoid sprinkling async through code that does no I/O, where it only adds coloring, the rule that async functions can only be awaited by async callers. Walkthrough: Line 1 imports asyncio; Lines 4-6 define fetch as a coroutine that awaits asyncio.sleep for the given delay, cooperatively freeing the loop, then returns the name plus done; Lines 9-13 define main, which gathers fetch for Dana with 0.03 seconds, Noam with 0.01 and Maya with 0.02, all three sleeping concurrently, and prints results in argument order Dana, Noam, Maya, even though Noam finished first, after roughly 0.03 seconds total instead of 0.06; Lines 16-17 run main with asyncio.run, which creates the event loop, runs the coroutine to completion, and closes the loop. Nothing here used threads; the overlap came purely from await points.",
      he: "מה זה. asyncio היא ספריית Python למקביליות שיתופית על חוט אחד. קורוטינה היא פונקציה שמוצהרת async def שיכולה לעצור בנקודות await; קריאה לה יוצרת אובייקט קורוטינה שלא עושה כלום עד שמתזמנים אותו. לולאת האירועים היא המתזמן שמריץ משימות, עוצר כל אחת ב-await שלה וממשיך כשהקלט/פלט הממתין מוכן. Task עוטף קורוטינה כדי שהלולאה תריץ אותה במקביל לאחרות. שיתופי פירושו שמשימות מוותרות על שליטה מרצון ב-await, לעולם לא נקטעות באמצע הצהרה. למה זה קיים. שרת שמטפל בעשרת אלפים חיבורים בעיקר סרקים לא יכול להרשות לעצמו בנוחות חוט לכל חיבור, וחוטים ומנעולים מזמינים תנאי מרוץ. asyncio מריץ אלפי משימות קלט/פלט על חוט אחד עם זיכרון זעיר לכל משימה, ומכיוון שהחלפה קורה רק ב-await, מצב משותף צריך הרבה פחות מנעולים. איך זה עובד. await על פעולה אסינכרונית, כמו asyncio.sleep או קריאת רשת, משעה את המשימה הנוכחית ומחזיר שליטה ללולאה, שמריצה משימות מוכנות אחרות. asyncio.gather מתזמן כמה קורוטינות במקביל ומחזיר את תוצאותיהן בסדר הארגומנטים, זמן כולל בערך האיטית ביותר, לא הסכום. קריאה חוסמת אחת, time.sleep, קריאת requests סינכרונית, עבודת מעבד כבדה, עוצרת את כל הלולאה וכל משימה עליה, אז עבודה כזו הולכת ל-run_in_executor או asyncio.to_thread. ביטול גם שיתופי: ביטול משימה זורק לתוכה CancelledError ב-await הבא שלה, ואפשרות return_exceptions של gather מחליטה האם כשל אחד מבטל אחים או נאסף כתוצאה. הייחוד בשפה. תחביר async/await של Python משקף שפות אחרות, אבל asyncio היא ספרייה עם מערכת אקולוגית משלה: רק ספריות מודעות-async, כמו aiohttp או asyncpg, משתפות פעולה; ערבוב ספריות חוסמות מסדר הכול בשקט. מתי כן ומתי לא. asyncio לפעולות קלט/פלט מקבילות רבות, שרתים, זחלנים, צ'אט; נמנעים ממנו לעבודה כבדה בחישוב, ומפיזור async בקוד שלא עושה קלט/פלט, שם הוא רק מוסיף צביעה, הכלל שפונקציות async יכולות להמתין רק על ידי קוראים async. מעקב בקוד: שורה 1 מייבאת asyncio; שורות 4-6 מגדירות את fetch כקורוטינה שמחכה ל-asyncio.sleep למשך העיכוב הנתון, משחררת את הלולאה בשיתוף, ואז מחזירה את השם ועוד done; שורות 9-13 מגדירות את main, שאוסף את fetch עבור Dana עם 0.03 שניות, Noam עם 0.01 ו-Maya עם 0.02, שלושתם ישנים במקביל, ומדפיס תוצאות בסדר הארגומנטים Dana, Noam, Maya, אף על פי ש-Noam סיים ראשון, אחרי בערך 0.03 שניות סך הכול במקום 0.06; שורות 16-17 מריצות את main בעזרת asyncio.run, שיוצר את לולאת האירועים, מריץ את הקורוטינה עד סיום, וסוגר את הלולאה. שום דבר כאן לא השתמש בחוטים; החפיפה באה טהור מנקודות await."
    },
    code: `import asyncio


async def fetch(name: str, delay: float) -> str:
    await asyncio.sleep(delay)       # cooperative wait, loop stays free
    return name + " done"


async def main() -> None:
    results = await asyncio.gather(
        fetch("Dana", 0.03), fetch("Noam", 0.01), fetch("Maya", 0.02))
    print(results)


# asyncio.run creates the loop, runs main, closes the loop
if __name__ == "__main__":
    asyncio.run(main())`,
    output: `['Dana done', 'Noam done', 'Maya done']`
  },
  {
    langId: "csharp",
    title: { en: "Thread safety in depth: lock, Interlocked, concurrent collections", he: "בטיחות חוטים לעומק: lock, Interlocked ואוספים מקביליים" },
    description: {
      en: "What it is. Thread safety means code behaves correctly when several threads use it at once. A race condition is a bug where the result depends on thread timing, like two threads incrementing a counter and losing an update. lock gives mutual exclusion, one thread in the critical section at a time, with memory visibility. Interlocked performs single atomic operations, indivisible read-modify-write, without blocking. A concurrent collection, like ConcurrentDictionary, is a collection safe for simultaneous readers and writers, with atomic combined operations. Volatile reads and writes publish a reference safely across threads. Why it exists. Ordinary collections corrupt or throw under concurrent writes, and counter++ is three steps, read, add, write, that interleave and lose counts. Servers process requests in parallel, so shared caches, counters and queues must be correct under contention, not just in single-threaded tests. How it works. lock on a private object serializes a block; Monitor.TryEnter adds timeouts, ReaderWriterLockSlim suits read-heavy data. Interlocked.Increment atomically adds one using hardware instructions, and CompareExchange builds lock-free loops: read a value, compute a new one, swap only if unchanged, retry otherwise. ConcurrentDictionary.GetOrAdd atomically stores one value per key, though the factory may run several times under contention, only one result is kept; AddOrUpdate atomically inserts or updates based on the old value. ConcurrentQueue and BlockingCollection handle producer-consumer, and System.Threading.Channels is the modern async hand-off with backpressure, a bounded channel slowing producers. Language-specific point. C# combines locks, atomics and concurrent collections with async/await, where holding a lock across an await is illegal with lock and deadlock-prone with semaphores, so Channels bridge threads and async code. Use / avoid. Prefer concurrent collections and Interlocked for simple shared state, lock for multi-step invariants on a private object; avoid locking on public objects, strings or this, avoid assuming Dictionary reads are safe while another thread writes, and avoid over-synchronizing hot paths. Walkthrough: Line 8 declares a shared static counter; Lines 13-21 create four tasks, each running on the thread pool and incrementing the counter 25,000 times with Interlocked.Increment, so no update is lost despite contention; Line 22 awaits all four; Line 23 prints counter: 100000, exactly 4 times 25,000, where plain counter++ would print less, nondeterministically; Line 27 creates a ConcurrentDictionary cache; Line 28 GetOrAdd stores Dana mapped to her name length 4, computing it only because the key was absent, and prints cached: 4; Line 31 AddOrUpdate atomically updates Dana from 4 to 5 using the old value, printing updated: 5; Lines 34-36 enqueue task-1 into a ConcurrentQueue and TryDequeue it back, printing task-1, the Try pattern returning false instead of throwing when empty.",
      he: "מה זה. בטיחות חוטים פירושה שקוד מתנהג נכון כשכמה חוטים משתמשים בו בבת אחת. תנאי מרוץ הוא באג שם התוצאה תלויה בתזמון חוטים, כמו שני חוטים שמקדמים מונה ומאבדים עדכון. lock נותן הדדיות, חוט אחד באזור הקריטי בכל פעם, עם נראות זיכרון. Interlocked מבצע פעולות אטומיות בודדות, קריאה-שינוי-כתיבה בלתי ניתנים לחלוקה, בלי חסימה. אוסף מקבילי, כמו ConcurrentDictionary, הוא אוסף בטוח לקוראים וכותבים בו-זמניים, עם פעולות משולבות אטומיות. קריאות וכתיבות Volatile מפרסמות הפניה בבטחה בין חוטים. למה זה קיים. אוספים רגילים משחיתים או זורקים תחת כתיבות מקביליות, ו-counter++ הוא שלושה צעדים, קריאה, חיבור, כתיבה, שמשתלבים ומאבדים ספירות. שרתים מעבדים בקשות במקביל, אז מטמונים, מונים ותורים משותפים חייבים להיות נכונים תחת תחרות, לא רק בבדיקות חד-חוטיות. איך זה עובד. lock על אובייקט פרטי מסדר בלוק; Monitor.TryEnter מוסיף פסקי זמן, ReaderWriterLockSlim מתאים לנתונים עם הרבה קריאות. Interlocked.Increment מוסיף אחד אטומית בעזרת הוראות חומרה, ו-CompareExchange בונה לולאות בלי נעילה: קוראים ערך, מחשבים חדש, מחליפים רק אם לא השתנה, מנסים שוב אחרת. ConcurrentDictionary.GetOrAdd שומר אטומית ערך אחד לכל מפתח, אף על פי שהמפעל יכול לרוץ כמה פעמים תחת תחרות, רק תוצאה אחת נשמרת; AddOrUpdate מכניס או מעדכן אטומית לפי הערך הישן. ConcurrentQueue ו-BlockingCollection מטפלים ביצרן-צרכן, ו-System.Threading.Channels הוא ההעברה האסינכרונית המודרנית עם לחץ נגדי, ערוץ מוגבל שמאט יצרנים. הייחוד בשפה. C# משלבת מנעולים, atomics ואוספים מקביליים עם async/await, שם החזקת נעילה מעבר ל-await אסורה עם lock ומועדת לקיפאון עם סמפורים, אז Channels מגשרים בין חוטים לקוד אסינכרוני. מתי כן ומתי לא. מעדיפים אוספים מקביליים ו-Interlocked למצב משותף פשוט, lock לאינווריאנטים רב-צעדים על אובייקט פרטי; נמנעים מנעילה על אובייקטים ציבוריים, מחרוזות או this, מהנחה שקריאות Dictionary בטוחות בזמן שחוט אחר כותב, ומסנכרון יתר של מסלולים חמים. מעקב בקוד: שורה 8 מצהירה על מונה static משותף; שורות 13-21 יוצרות ארבע משימות, כל אחת רצה על מאגר החוטים ומקדמת את המונה 25,000 פעמים בעזרת Interlocked.Increment, כך ששום עדכון לא אובד למרות התחרות; שורה 22 מחכה לכל הארבע; שורה 23 מדפיסה counter: 100000, בדיוק 4 כפול 25,000, שם counter++ רגיל היה מדפיס פחות, באופן לא קבוע; שורה 27 יוצרת מטמון ConcurrentDictionary; שורה 28 עם GetOrAdd שומרת את Dana ממופה לאורך שמה 4, מחשבת אותו רק כי המפתח היה חסר, ומדפיסה cached: 4; שורה 31 עם AddOrUpdate מעדכנת אטומית את Dana מ-4 ל-5 בעזרת הערך הישן, מדפיסה updated: 5; שורות 34-36 מכניסות task-1 לתוך ConcurrentQueue ומוציאות אותו חזרה בעזרת TryDequeue, מדפיסות task-1, תבנית ה-Try מחזירה false במקום לזרוק כשריק."
    },
    code: `using System;
using System.Collections.Concurrent;
using System.Threading;
using System.Threading.Tasks;

class Program
{
    private static int _counter;

    static async Task Main()
    {
        // Atomic counting without a lock
        var tasks = new Task[4];
        for (int t = 0; t < 4; t++)
        {
            tasks[t] = Task.Run(() =>
            {
                for (int i = 0; i < 25_000; i++)
                    Interlocked.Increment(ref _counter);
            });
        }
        await Task.WhenAll(tasks);
        Console.WriteLine("counter: " + _counter);

        // Atomic get-or-add: the factory may run more than once,
        // but only one value is ever stored
        var cache = new ConcurrentDictionary<string, int>();
        int value = cache.GetOrAdd("Dana", name => name.Length);
        Console.WriteLine("cached: " + value);

        int updated = cache.AddOrUpdate("Dana", 1, (key, old) => old + 1);
        Console.WriteLine("updated: " + updated);

        var queue = new ConcurrentQueue<string>();
        queue.Enqueue("task-1");
        Console.WriteLine(queue.TryDequeue(out string item) ? item : "empty");
    }
}`,
    output: `counter: 100000
cached: 4
updated: 5
task-1`
  },
  {
    langId: "javascript",
    title: { en: "Memory in depth: GC, WeakRef and leak hunting", he: "זיכרון לעומק: GC, WeakRef וציד דליפות" },
    description: {
      en: "What it is. The garbage collector, GC, reclaims memory of objects no longer reachable from roots, starting points like global variables, the call stack and active closures. Reachable means some chain of references leads from a root to the object. A memory leak in a garbage-collected language is reachable-but-forgotten data: references you no longer need but still hold, so the collector correctly keeps it. WeakMap attaches metadata to object keys without pinning them. WeakRef is a reference that does not keep its target alive; deref() returns the object or undefined if collected. FinalizationRegistry runs a callback after an object is collected. Retained size is how much memory would be freed if an object were removed; retainers are the references keeping it alive. Why it exists. Long-lived pages and servers grow until they slow down or crash, usually from forgotten listeners, timers, caches and detached DOM nodes, elements removed from the page but still referenced by JavaScript. Cycles are not leaks: the collector traces reachability, so two objects referencing only each other are collected fine. How it works. The engine periodically marks everything reachable from roots and sweeps the rest. WeakMap entries vanish with their keys, making per-object metadata leak-proof. WeakRef caches yield under memory pressure, but timing is never guaranteed, so program logic must not depend on collection, and FinalizationRegistry is for cleanup of external resources, not correctness. Leak hunting is empirical: take a heap snapshot in browser devtools, perform an action, take another, compare retained size growth, and follow retainer paths back to the root that should have let go. Language-specific point. JavaScript closures capture whole scopes, timers keep their callbacks and captured data alive until cleared, and module-level collections live as long as the page, which together produce the classic leak shapes. Use / avoid. Use WeakMap for metadata, clear intervals and listeners, bound your caches, remove DOM references with the nodes; avoid WeakRef for anything correctness depends on, and avoid global arrays that only grow. Walkthrough: Lines 2-5 create a WeakMap, store clicks 2 against an element object, and read it back printing clicks: 2; if element later becomes unreachable, the entry disappears automatically, unlike a Map which would pin it forever; Lines 8-14 build a cache Map from string keys to WeakRefs of report objects, store a report with 500 rows, and deref it to print rows: 500, while allowing the collector to reclaim the report under pressure, after which deref would return undefined and the optional chaining ?. yields undefined safely; Lines 18-21 define startPolling, whose interval callback captures bigData, the classic leak shape, and return a cleanup function; Line 22 starts polling over a small array; Line 23 immediately calls the cleanup, clearing the interval and releasing the closure and its captured array; Line 24 prints polling stopped, data collectable. Forgetting Line 23 would keep bigData alive for the life of the page.",
      he: "מה זה. אוסף האשפה, GC, מפנה זיכרון של אובייקטים שכבר אינם נגישים משורשים, נקודות התחלה כמו משתנים גלובליים, מחסנית הקריאות וסגירות פעילות. נגיש פירושו ששרשרת הפניות כלשהי מובילה משורש לאובייקט. דליפת זיכרון בשפה עם איסוף אשפה היא נתונים נגישים אבל נשכחים: הפניות שכבר לא צריכים אבל עדיין מחזיקים, אז האוסף בצדק שומר אותם. WeakMap מצרף מטא-נתונים למפתחות אובייקט בלי להצמיד אותם. WeakRef הוא הפניה שלא משאירה את היעד שלה בחיים; deref() מחזיר את האובייקט או undefined אם נאסף. FinalizationRegistry מריץ קריאה חוזרת אחרי שאובייקט נאסף. גודל מוחזק הוא כמה זיכרון היה משתחרר אם אובייקט היה מוסר; מחזיקים הם ההפניות שמשאירות אותו בחיים. למה זה קיים. דפים ושרתים ארוכי חיים גדלים עד שהם מאטים או קורסים, בדרך כלל ממאזינים נשכחים, טיימרים, מטמונים וצמתי DOM מנותקים, אלמנטים שהוסרו מהדף אבל עדיין מופנים על ידי JavaScript. מעגלים אינם דליפות: האוסף עוקב אחר נגישות, כך ששני אובייקטים שמפנים רק זה לזה נאספים היטב. איך זה עובד. המנוע מסמן תקופתית כל מה שנגיש משורשים ומטאטא את השאר. ערכי WeakMap נעלמים עם המפתחות שלהם, מה שהופך מטא-נתונים לכל אובייקט לחסיני דליפה. מטמוני WeakRef נכנעים תחת לחץ זיכרון, אבל התזמון לעולם לא מובטח, אז לוגיקת תוכנית אסור לה להיות תלויה באיסוף, ו-FinalizationRegistry הוא לניקוי משאבים חיצוניים, לא לנכונות. ציד דליפות הוא אמפירי: לוקחים תמונת heap בכלי הפיתוח של הדפדפן, מבצעים פעולה, לוקחים עוד אחת, משווים גדילת גודל מוחזק, ועוקבים אחר מסלולי מחזיקים חזרה לשורש שהיה צריך לשחרר. הייחוד בשפה. סגירות JavaScript לוכדות סקופים שלמים, טיימרים משאירים את הקריאות החוזרות והנתונים הלכודים שלהם בחיים עד לניקוי, ואוספים ברמת מודול חיים כל עוד הדף חי, ויחד הם מייצרים את צורות הדליפה הקלאסיות. מתי כן ומתי לא. WeakMap למטא-נתונים, מנקים אינטרוולים ומאזינים, מגבילים מטמונים, מסירים הפניות DOM עם הצמתים; נמנעים מ-WeakRef לכל דבר שנכונות תלויה בו, וממערכים גלובליים שרק גדלים. מעקב בקוד: שורות 2-5 יוצרות WeakMap, שומרות clicks שווה 2 מול אובייקט אלמנט, וקוראות אותו חזרה מדפיסות clicks: 2; אם האלמנט יהפוך אחר כך לבלתי נגיש, הערך נעלם אוטומטית, בניגוד ל-Map שהיה מצמיד אותו לנצח; שורות 8-14 בונות מטמון Map ממפתחות מחרוזת ל-WeakRef של אובייקטי דוח, שומרות דוח עם 500 שורות, וקוראות אותו דרך deref כדי להדפיס rows: 500, תוך מתן אפשרות לאוסף לפנות את הדוח תחת לחץ, ולאחר מכן deref היה מחזיר undefined והשרשור האופציונלי ?. נותן undefined בבטחה; שורות 18-21 מגדירות את startPolling, שקריאת האינטרוול שלו לוכדת את bigData, צורת הדליפה הקלאסית, ומחזירות פונקציית ניקוי; שורה 22 מתחילה polling על מערך קטן; שורה 23 קוראת מיד לניקוי, מנקה את האינטרוול ומשחררת את הסגירה והמערך הלכוד שלה; שורה 24 מדפיסה polling stopped, data collectable. שכחת שורה 23 הייתה משאירה את bigData חי לכל חיי הדף."
    },
    code: `// WeakMap: per-object metadata that cannot leak the object
const metadata = new WeakMap();
let element = { id: "header" };
metadata.set(element, { clicks: 2 });
console.log("clicks:", metadata.get(element).clicks);

// WeakRef: a cache that yields to the garbage collector
const cache = new Map();
function cacheReport(key, report) {
  cache.set(key, new WeakRef(report));
}
let report = { rows: 500 };
cacheReport("daily", report);
console.log("rows:", cache.get("daily").deref()?.rows);

// The classic leak shape: a timer closure pinning big data.
// clearInterval is the fix; forgetting it keeps data alive forever.
function startPolling(bigData) {
  const timer = setInterval(() => console.log(bigData.length), 60_000);
  return () => clearInterval(timer); // caller must invoke the cleanup
}
const stop = startPolling([1, 2, 3]);
stop(); // releases the closure and its captured array
console.log("polling stopped, data collectable");`,
    output: `clicks: 2
rows: 500
polling stopped, data collectable`
  },
  {
    langId: "python",
    title: { en: "OOP in depth: ABC, slots and dunder methods", he: "OOP לעומק: ABC, slots ושיטות dunder" },
    description: {
      en: "What it is. An abstract base class, ABC, is a class that declares abstract methods subclasses must implement, and cannot itself be instantiated until they do. Dunder methods are special methods with double underscores, like __init__, __repr__ and __eq__, that Python calls implicitly for built-in operations: construction, printing, equality, hashing, length, iteration, context managers. __slots__ is a class attribute listing allowed instance attributes, replacing the per-instance __dict__, the dictionary normally holding attributes. Why it exists. ABCs document and enforce an interface, so a Shape without area fails at instantiation with a clear error instead of later at call time, and isinstance checks can include registered virtual subclasses. Dunder methods let custom classes behave like built-ins, so len, ==, print and with work naturally. Slots save memory and prevent typo attributes when creating millions of small instances. How it works. The abc module marks abstract methods; instantiation checks that all are overridden. Defining __eq__ without __hash__ makes instances unhashable, because Python assumes mutable equality breaks hash invariants, so value objects define both consistently: equal objects, equal hashes. __repr__ should ideally look like the constructor call, for debugging. With __slots__, attributes live in fixed slots instead of a dict, attribute access is slightly faster, and assigning an unlisted attribute raises AttributeError; the costs are no dynamic attributes, no weak references by default, and care with multiple inheritance. Mutable class attributes are shared by all instances, the classic surprise: a list defined on the class is one list for everyone. Language-specific point. Python's data model is protocol-based, duck typing with dunder hooks, so behavior comes from implementing the right special methods rather than inheriting from a framework class. Use / avoid. Use ABCs for genuine interfaces with shared code, dunders for value and container types, slots for many small instances; avoid slots when you need dynamic attributes or pickling flexibility without extra work. Walkthrough: Line 1 imports ABC and abstractmethod; Lines 4-6 define Shape as an ABC with abstract area, so Shape() alone would raise TypeError; Lines 9-10 define Square with __slots__ containing only side; Lines 12-13 store side in __init__; Lines 15-16 implement area as side squared as float; Lines 18-19 define __repr__ returning Square(side); Lines 21-22 define __eq__ comparing type and side; Lines 24-25 define __hash__ from side, keeping Square usable in sets; Line 28 prints Square(3) via __repr__, area 9.0, and equality of two Square(3) as True; Line 29 puts two equal Square(3) instances in a set and prints length 1, proving hash and equality agree, so the duplicate collapsed.",
      he: "מה זה. מחלקת בסיס מופשטת, ABC, היא מחלקה שמצהירה על שיטות מופשטות שתתי-מחלקות חייבות לממש, ולא ניתן ליצור ממנה מופע עד שהן עושות זאת. שיטות dunder הן שיטות מיוחדות עם קווים תחתונים כפולים, כמו __init__, __repr__ ו-__eq__, ש-Python קוראת להן במשתמע לפעולות מובנות: בנייה, הדפסה, שוויון, גיבוב, אורך, מעבר, מנהלי הקשר. __slots__ הוא מאפיין מחלקה שמונה מאפייני מופע מותרים, מחליף את __dict__ לכל מופע, המילון שבדרך כלל מחזיק מאפיינים. למה זה קיים. ABC מתעדים ואוכפים ממשק, כך ש-Shape בלי area נכשל ביצירת מופע עם שגיאה ברורה במקום אחר כך בזמן קריאה, ובדיקות isinstance יכולות לכלול תתי-מחלקות וירטואליות רשומות. שיטות dunder מאפשרות למחלקות מותאמות להתנהג כמו מובנות, כך ש-len, ==, print ו-with עובדים באופן טבעי. Slots חוסכים זיכרון ומונעים מאפייני שגיאת הקלדה כשייוצרים מיליוני מופעים קטנים. איך זה עובד. מודול abc מסמן שיטות מופשטות; יצירת מופע בודקת שכולן נדרסו. הגדרת __eq__ בלי __hash__ הופכת מופעים לבלתי ניתנים לגיבוב, כי Python מניחה ששוויון משתנה שובר אינווריאנטי גיבוב, אז אובייקטי ערך מגדירים את שניהם בעקביות: אובייקטים שווים, גיבובים שווים. __repr__ אידיאלית צריך להיראות כמו קריאת הבנאי, לדיבוג. עם __slots__, מאפיינים חיים במשבצות קבועות במקום מילון, גישה למאפיין מעט מהירה יותר, והשמת מאפיין לא רשום זורקת AttributeError; העלויות הן אין מאפיינים דינמיים, אין הפניות חלשות כברירת מחדל, וזהירות עם ירושה מרובה. מאפייני מחלקה משתנים משותפים לכל המופעים, ההפתעה הקלאסית: רשימה שמוגדרת על המחלקה היא רשימה אחת לכולם. הייחוד בשפה. מודל הנתונים של Python מבוסס פרוטוקולים, duck typing עם ווים של dunder, כך שהתנהגות באה ממימוש השיטות המיוחדות הנכונות במקום מירושה ממחלקת מסגרת. מתי כן ומתי לא. ABC לממשקים אמיתיים עם קוד משותף, dunder לטיפוסי ערך ומכולה, slots למופעים קטנים רבים; נמנעים מ-slots כשצריכים מאפיינים דינמיים או גמישות pickle בלי עבודה נוספת. מעקב בקוד: שורה 1 מייבאת ABC ו-abstractmethod; שורות 4-6 מגדירות את Shape כ-ABC עם area מופשטת, כך ש-Shape() לבדו היה זורק TypeError; שורות 9-10 מגדירות את Square עם __slots__ שמכיל רק side; שורות 12-13 שומרות את side ב-__init__; שורות 15-16 מממשות את area כ-side בריבוע כ-float; שורות 18-19 מגדירות __repr__ שמחזיר Square(side); שורות 21-22 מגדירות __eq__ שמשווה טיפוס ו-side; שורות 24-25 מגדירות __hash__ מ-side, שומרות את Square שמיש בקבוצות; שורה 28 מדפיסה Square(3) דרך __repr__, שטח 9.0, ושוויון שני Square(3) כ-True; שורה 29 שמה שני מופעי Square(3) שווים בקבוצה ומדפיסה אורך 1, ומוכיחה שגיבוב ושוויון מסכימים, אז הכפילות התמוטטה."
    },
    code: `from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self) -> float: ...


class Square(Shape):
    __slots__ = ("side",)          # no per-instance dict

    def __init__(self, side: float):
        self.side = side

    def area(self) -> float:
        return float(self.side ** 2)

    def __repr__(self) -> str:
        return "Square(" + str(self.side) + ")"

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Square) and self.side == other.side

    def __hash__(self) -> int:     # keep hashable alongside __eq__
        return hash(self.side)


print(Square(3), Square(3).area(), Square(3) == Square(3))
print(len({Square(3), Square(3)}))`,
    output: `Square(3) 9.0 True
1`
  },
  {
    langId: "python",
    title: { en: "Multiple inheritance and the MRO", he: "ירושה מרובה וה-MRO" },
    description: {
      en: "What it is. Multiple inheritance means a class inherits from several parent classes. The MRO, method resolution order, is the deterministic sequence of classes Python searches when looking up a method or attribute, visible as Class.__mro__. Cooperative super() means each class calls super().method() to pass control to the next class in the MRO, not necessarily its direct parent. The diamond shape appears when two parents share a common ancestor. Why it exists. Mixins, small classes adding one capability like logging or JSON serialization, are a powerful composition style, but naive multiple inheritance creates ambiguity: which parent's method wins, and does the shared ancestor run twice? The MRO answers both with one consistent linearization. How it works. Python computes the MRO with the C3 linearization algorithm, respecting that a class comes before its parents, parents keep their listed order, and each class appears once. Attribute lookup walks the MRO in order and takes the first definition found. super() inside a method continues the search after the current class in the instance's MRO, which is why cooperative classes must all call super and accept **kwargs they do not consume, so the chain reaches the end. If no consistent order exists, class creation raises TypeError. Language-specific point. Unlike Java and C#, which restrict implementation inheritance to one class plus interfaces, Python allows full multiple inheritance and manages the complexity through the MRO; the same mechanism makes mixin order meaningful, leftmost mixins winning. Use / avoid. Use multiple inheritance for mixins and framework extension points, design classes cooperatively with super() and **kwargs; avoid deep diamond hierarchies with stateful parents, where composition is clearer, and avoid relying on MRO subtleties readers cannot see. Walkthrough: Lines 1-3 define class A whose who returns A; Lines 6-8 define B inheriting A, whose who returns B> plus super().who(); Lines 11-13 define C similarly returning C> plus super().who(); Lines 16-17 define D inheriting from B and C, in that order, with no methods of its own; Line 20 calls D().who(): lookup finds B first, B calls super, which in D's MRO means C next, not A, C calls super, meaning A, so the result is B>C>A, each class running exactly once despite the diamond; Line 21 prints the MRO itself, D, B, C, A, object, the full search order ending at object, the root of all classes. If B had called A.who directly instead of super, C would have been skipped and the cooperative chain broken.",
      he: "מה זה. ירושה מרובה פירושה שמחלקה יורשת מכמה מחלקות הורה. ה-MRO, סדר פתרון השיטות, הוא הרצף הקבוע של מחלקות ש-Python מחפשת בו כשמחפשים שיטה או מאפיין, נראה כ-Class.__mro__. super() שיתופי פירושו שכל מחלקה קוראת super().method() כדי להעביר שליטה למחלקה הבאה ב-MRO, לא בהכרח ההורה הישיר שלה. צורת היהלום מופיעה כששני הורים חולקים אב קדמון משותף. למה זה קיים. Mixins, מחלקות קטנות שמוסיפות יכולת אחת כמו רישום לוגים או סריאליזציית JSON, הם סגנון הרכבה חזק, אבל ירושה מרובה נאיבית יוצרת עמימות: שיטת איזה הורה מנצחת, והאם האב המשותף רץ פעמיים? ה-MRO עונה על שניהם בליניאריזציה עקבית אחת. איך זה עובד. Python מחשבת את ה-MRO באלגוריתם ליניאריזציית C3, מכבדת שמחלקה באה לפני הוריה, הורים שומרים את סדרם הרשום, וכל מחלקה מופיעה פעם אחת. חיפוש מאפיין הולך ב-MRO בסדר ולוקח את ההגדרה הראשונה שנמצאה. super() בתוך שיטה ממשיך את החיפוש אחרי המחלקה הנוכחית ב-MRO של המופע, וזו הסיבה שמחלקות שיתופיות חייבות כולן לקרוא super ולקבל **kwargs שהן לא צורכות, כדי שהשרשרת תגיע לסוף. אם לא קיים סדר עקבי, יצירת מחלקה זורקת TypeError. הייחוד בשפה. בניגוד ל-Java ו-C#, שמגבילות ירושת מימוש למחלקה אחת ועוד ממשקים, Python מאפשרת ירושה מרובה מלאה ומנהלת את המורכבות דרך ה-MRO; אותו מנגנון הופך סדר mixins למשמעותי, mixins שמאליים ביותר מנצחים. מתי כן ומתי לא. ירושה מרובה ל-mixins ולנקודות הרחבת מסגרת, מעצבים מחלקות בשיתוף עם super() ו-**kwargs; נמנעים מהיררכיות יהלום עמוקות עם הורים בעלי מצב, שם הרכבה ברורה יותר, ומהסתמכות על עדינויות MRO שקוראים לא יכולים לראות. מעקב בקוד: שורות 1-3 מגדירות מחלקה A שה-who שלה מחזיר A; שורות 6-8 מגדירות את B שיורש מ-A, שה-who שלו מחזיר B> ועוד super().who(); שורות 11-13 מגדירות את C באופן דומה מחזיר C> ועוד super().who(); שורות 16-17 מגדירות את D שיורש מ-B ו-C, בסדר הזה, בלי שיטות משלו; שורה 20 קוראת D().who(): החיפוש מוצא את B קודם, B קורא super, שפירושו ב-MRO של D הוא C הבא, לא A, C קורא super, פירושו A, אז התוצאה B>C>A, כל מחלקה רצה בדיוק פעם אחת למרות היהלום; שורה 21 מדפיסה את ה-MRO עצמו, D, B, C, A, object, סדר החיפוש המלא שמסתיים ב-object, שורש כל המחלקות. אם B היה קורא A.who ישירות במקום super, C היה מדולג והשרשרת השיתופית נשברת."
    },
    code: `class A:
    def who(self) -> str:
        return "A"


class B(A):
    def who(self) -> str:
        return "B>" + super().who()


class C(A):
    def who(self) -> str:
        return "C>" + super().who()


class D(B, C):
    pass


print(D().who())                   # MRO: D, B, C, A
print([cls.__name__ for cls in D.__mro__])`,
    output: `B>C>A
['D', 'B', 'C', 'A', 'object']`
  },
  {
    langId: "cpp",
    title: { en: "OOP in depth: slicing and polymorphism", he: "OOP לעומק: חיתוך ופולימורפיזם" },
    description: {
      en: "What it is. Polymorphism means code using a base type behaves according to the object's actual derived type, through virtual functions: functions declared virtual in the base and overridden in derived classes, dispatched at runtime through a hidden vtable pointer. Slicing is copying a derived object into a base-class value, which copies only the base part and cuts off derived members and behavior. A base class needs a virtual destructor so deleting through a base pointer destroys the derived part too. Why it exists. C++ has value semantics: variables hold objects directly, assignment copies. That is efficient and predictable, but it means a container of base values cannot hold derived objects intact, and passing by value silently slices. Without understanding this, polymorphic designs compile and quietly do the wrong thing, calling base methods where derived behavior was expected. How it works. Virtual dispatch requires indirection: a pointer or reference to the base, pointing at a derived object, so the object itself stays whole and the vtable selects the override. unique_ptr<Animal> owning a Dog is the standard owning form. The override keyword makes the compiler verify you truly override a base virtual with matching signature, catching silent mismatches like a missing const. Private inheritance models implemented-in-terms-of rather than is-a, and protected members are a maintenance liability because every subclass couples to them. Language-specific point. Unlike Java or Python, where object variables are references and polymorphism is automatic, C++ makes you choose value versus indirection explicitly, and slicing is the price of that control. Use / avoid. Store polymorphic objects by unique_ptr, shared_ptr or reference, declare destructors virtual in polymorphic bases, always write override; avoid copying derived objects into base values, avoid returning base values from factory functions, return unique_ptr instead. Walkthrough: Lines 6-9 define Animal with a virtual destructor and virtual speak returning three dots; Lines 10-12 define Dog deriving from Animal, overriding speak to return Woof, with override checked by the compiler; Line 15 creates a Dog value dog; Line 16 copies it into an Animal value sliced, slicing off the Dog part, so sliced is genuinely an Animal; Line 17 prints sliced: ... because the base speak runs; Line 19 creates a unique_ptr<Animal> owning a Dog through make_unique, indirection preserving the whole object; Line 20 prints polymorphic: Woof, because virtual dispatch through the pointer selects Dog's override. Same source object, two storage choices, opposite behavior: that contrast is the lesson.",
      he: "מה זה. פולימורפיזם פירושו שקוד שמשתמש בטיפוס בסיס מתנהג לפי הטיפוס הנגזר האמיתי של האובייקט, דרך פונקציות וירטואליות: פונקציות שמוצהרות virtual בבסיס ונדרסות במחלקות נגזרות, מנותבות בזמן ריצה דרך מצביע vtable נסתר. חיתוך (slicing) הוא העתקת אובייקט נגזר לתוך ערך מחלקת בסיס, שמעתיקה רק את חלק הבסיס וחותכת חברים והתנהגות נגזרים. מחלקת בסיס צריכה מפרק וירטואלי כדי שמחיקה דרך מצביע בסיס תהרוס גם את החלק הנגזר. למה זה קיים. ל-C++ יש סמנטיקת ערך: משתנים מחזיקים אובייקטים ישירות, השמה מעתיקה. זה יעיל וצפוי, אבל אומר שמכולת ערכי בסיס לא יכולה להחזיק אובייקטים נגזרים שלמים, והעברה בערך חותכת בשקט. בלי להבין את זה, עיצובים פולימורפיים מתקמפלים ועושים בשקט את הדבר הלא נכון, קוראים לשיטות בסיס שם שהתנהגות נגזרת צופתה. איך זה עובד. ניתוב וירטואלי דורש עקיפות: מצביע או הפניה לבסיס, שמצביעים לאובייקט נגזר, כך שהאובייקט עצמו נשאר שלם וה-vtable בוחר את הדריסה. unique_ptr<Animal> שמחזיק בעלות על Dog הוא צורת הבעלות הסטנדרטית. מילת override גורמת למהדר לאמת שבאמת דורסים virtual של בסיס עם חתימה תואמת, תופסת אי התאמות שקטות כמו const חסר. ירושה פרטית ממדלת ממומש-במונחים-של ולא הוא-סוג-של, וחברים מוגנים הם חבות תחזוקה כי כל תת-מחלקה מצומדת אליהם. הייחוד בשפה. בניגוד ל-Java או Python, שם משתני אובייקט הם הפניות ופולימורפיזם אוטומטי, C++ גורמת לכם לבחור ערך מול עקיפות במפורש, וחיתוך הוא מחיר השליטה הזו. מתי כן ומתי לא. שומרים אובייקטים פולימורפיים בעזרת unique_ptr, shared_ptr או הפניה, מצהירים מפרקים virtual בבסיסים פולימורפיים, תמיד כותבים override; נמנעים מהעתקת אובייקטים נגזרים לערכי בסיס, מהחזרת ערכי בסיס מפונקציות מפעל, מחזירים unique_ptr במקום. מעקב בקוד: שורות 6-9 מגדירות את Animal עם מפרק וירטואלי ו-speak וירטואלי שמחזיר שלוש נקודות; שורות 10-12 מגדירות את Dog שיורש מ-Animal, דורס את speak להחזיר Woof, עם override שנבדק על ידי המהדר; שורה 15 יוצרת ערך Dog בשם dog; שורה 16 מעתיקה אותו לתוך ערך Animal בשם sliced, חותכת את חלק ה-Dog, כך ש-sliced הוא באמת Animal; שורה 17 מדפיסה sliced: ... כי speak של הבסיס רץ; שורה 19 יוצרת unique_ptr<Animal> שמחזיק בעלות על Dog דרך make_unique, עקיפות ששומרת את כל האובייקט; שורה 20 מדפיסה polymorphic: Woof, כי ניתוב וירטואלי דרך המצביע בוחר את דריסת Dog. אותו אובייקט מקור, שתי בחירות אחסון, התנהגות הפוכה: הניגוד הזה הוא השיעור."
    },
    code: `#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Animal {
    virtual ~Animal() = default;
    virtual string speak() const { return "..."; }
};
struct Dog : Animal {
    string speak() const override { return "Woof"; }
};

int main() {
    Dog dog;
    Animal sliced = dog;           // slicing: Dog part is cut off
    cout << "sliced: " << sliced.speak() << "\\n";

    unique_ptr<Animal> poly = make_unique<Dog>();
    cout << "polymorphic: " << poly->speak() << "\\n";
}`,
    output: `sliced: ...
polymorphic: Woof`
  },
  {
    langId: "cpp",
    title: { en: "Diamond inheritance and the rule of five", he: "ירושת יהלום וכלל החמישה" },
    description: {
      en: "What it is. The diamond problem arises when a class inherits from two classes that both inherit from a common base, forming a diamond shape: without special handling the most-derived object contains two copies of the base subobject, and accessing a base member is ambiguous. Virtual inheritance makes the intermediate classes share one single base subobject. The rule of five concerns special member functions: destructor, copy constructor, copy assignment, move constructor and move assignment. If a class defines or deletes any one of them, it probably needs to consider all five. The rule of zero says design classes that need none of them, by holding resources in RAII members like unique_ptr and string that already do the right thing. Why it exists. Duplicated base state breaks identity: a copier that is both printer and scanner should have one device id, not two that can disagree. And hand-managing a resource, a file handle, a heap buffer, without defining copy and move correctly leads to double-free and leaks, because the compiler-generated defaults copy the raw pointer. How it works. Declaring inheritance virtual in the intermediate classes tells the compiler the base is shared; the most-derived class then constructs that shared base once. For the rule of five, a resource-owning class typically deletes copying, defines moving to transfer ownership, and lets the destructor release; or better, follows the rule of zero and lets members handle everything, so the compiler-generated operations are correct. Language-specific point. C++ is unusual in allowing multiple implementation inheritance and manual resource ownership, so it needs both virtual inheritance and the rule of five; languages with single inheritance and garbage collection avoid both problems by construction. Use / avoid. Use virtual inheritance only for genuine shared-base diamonds, prefer composition and interfaces otherwise; follow rule of zero by default, rule of five when directly owning a resource; avoid defining a destructor for cleanup while leaving default copying enabled. Walkthrough: Lines 6-10 define Device with an id defaulting to 1 and a virtual destructor; Lines 11-12 define Printer and Scanner each inheriting virtually from Device, the keyword virtual being the whole fix; Line 13 defines Copier inheriting from both, forming the diamond; Line 16 creates a Copier, which contains exactly one shared Device subobject; Line 17 sets copier.id to 42 with no ambiguity error; Lines 18-19 print the id through both the Printer path and the Scanner path, both 42, proving one shared base; Lines 22-28 define Owner, a rule-of-five example holding a unique_ptr<int>: copying is deleted on Lines 25-26, moving is defaulted on Lines 27-28, and the destructor is defaulted, so ownership transfers cleanly and the resource frees itself; Line 31 creates Owner a holding 7; Line 32 move-constructs b from a; Line 33 prints 7 and true, b owns the value and a's pointer is now null, moved-from and safe to destroy.",
      he: "מה זה. בעיית היהלום מתעוררת כשמחלקה יורשת משתי מחלקות ששתיהן יורשות מבסיס משותף, ויוצרות צורת יהלום: בלי טיפול מיוחד האובייקט הנגזר ביותר מכיל שני עותקים של תת-אובייקט הבסיס, וגישה לחבר בסיס עמומה. ירושה וירטואלית גורמת למחלקות הביניים לחלוק תת-אובייקט בסיס יחיד אחד. כלל החמישה נוגע לפונקציות חבר מיוחדות: מפרק, בנאי העתקה, השמת העתקה, בנאי העברה והשמת העברה. אם מחלקה מגדירה או מוחקת אחת מהן, היא כנראה צריכה לשקול את כל החמש. כלל האפס אומר לעצב מחלקות שלא צריכות אף אחת מהן, על ידי החזקת משאבים בחברי RAII כמו unique_ptr ו-string שכבר עושים את הדבר הנכון. למה זה קיים. מצב בסיס כפול שובר זהות: מכונת צילום שהיא גם מדפסת וגם סורק צריכה מזהה מכשיר אחד, לא שניים שיכולים לא להסכים. וניהול ידני של משאב, ידית קובץ, באפר ערימה, בלי להגדיר העתקה והעברה נכון מוביל לשחרור כפול ודליפות, כי ברירות המחדל שהמהדר מייצר מעתיקות את המצביע הגולמי. איך זה עובד. הצהרת ירושה כ-virtual במחלקות הביניים אומרת למהדר שהבסיס משותף; המחלקה הנגזרת ביותר אז בונה את הבסיס המשותף הזה פעם אחת. לכלל החמישה, מחלקה מחזיקת משאב בדרך כלל מוחקת העתקה, מגדירה העברה להעברת בעלות, ונותנת למפרק לשחרר; או טוב יותר, עוקבת אחר כלל האפס ונותנת לחברים לטפל בהכול, כך שהפעולות שהמהדר מייצר נכונות. הייחוד בשפה. C++ חריגה בכך שהיא מאפשרת ירושת מימוש מרובה ובעלות משאב ידנית, אז היא צריכה גם ירושה וירטואלית וגם את כלל החמישה; שפות עם ירושה יחידה ואיסוף אשפה נמנעות משתי הבעיות בבנייה. מתי כן ומתי לא. ירושה וירטואלית רק ליהלומי בסיס משותף אמיתיים, מעדיפים הרכבה וממשקים אחרת; עוקבים אחר כלל האפס כברירת מחדל, כלל החמישה כשמחזיקים בעלות ישירה על משאב; נמנעים מהגדרת מפרק לניקוי תוך השארת העתקת ברירת מחדל מופעלת. מעקב בקוד: שורות 6-10 מגדירות את Device עם id שברירת המחדל שלו 1 ומפרק וירטואלי; שורות 11-12 מגדירות את Printer ו-Scanner כל אחד יורש וירטואלית מ-Device, מילת virtual היא כל התיקון; שורה 13 מגדירה את Copier שיורש משניהם, יוצר את היהלום; שורה 16 יוצרת Copier, שמכיל בדיוק תת-אובייקט Device משותף אחד; שורה 17 קובעת copier.id ל-42 בלי שגיאת עמימות; שורות 18-19 מדפיסות את המזהה דרך מסלול Printer ודרך מסלול Scanner, שניהם 42, ומוכיחות בסיס משותף אחד; שורות 22-28 מגדירות את Owner, דוגמת כלל החמישה שמחזיקה unique_ptr<int>: העתקה נמחקת בשורות 25-26, העברה בברירת מחדל בשורות 27-28, והמפרק בברירת מחדל, כך שבעלות עוברת בצורה נקייה והמשאב משחרר את עצמו; שורה 31 יוצרת Owner בשם a שמחזיק 7; שורה 32 בונה בהעברה את b מתוך a; שורה 33 מדפיסה 7 ו-true, b בעלים של הערך והמצביע של a עכשיו null, הועבר ממנו ובטוח להריסה."
    },
    code: `#include <iostream>
#include <memory>
#include <utility>
using namespace std;

// Diamond: virtual inheritance shares ONE Device base
struct Device {
    int id = 1;
    virtual ~Device() = default;
};
struct Printer : virtual Device {};
struct Scanner : virtual Device {};
struct Copier : Printer, Scanner {};

int main() {
    Copier copier;
    copier.id = 42;                // unambiguous: one shared Device
    cout << copier.Printer::id << " "
         << copier.Scanner::id << "\\n";

    // Rule of five: delete copying, default moving
    struct Owner {
        unique_ptr<int> p;
        explicit Owner(int v) : p(make_unique<int>(v)) {}
        Owner(const Owner&) = delete; Owner& operator=(const Owner&) = delete;
        Owner(Owner&&) = default;
        Owner& operator=(Owner&&) = default;
        ~Owner() = default;
    };

    Owner a(7);
    Owner b = move(a);
    cout << *b.p << " " << boolalpha << (a.p == nullptr) << "\\n";
}`,
    output: `42 42
7 true`
  },
  {
    langId: "javascript",
    title: { en: "Prototypes in depth: the delegation chain", he: "אבטיפוסים לעומק: שרשרת ההאצלה" },
    description: {
      en: "What it is. Every JavaScript object has an internal prototype link to another object, or null at the end. Property lookup walks this chain: if the object lacks a property, its prototype is checked, then the prototype's prototype, until found or null ends the search with undefined. Delegation means an object relies on its prototype for behavior it does not define itself. Class syntax is built on exactly this: methods declared in a class live on the prototype object shared by all instances, while fields assigned in the constructor are own properties of each instance. Why it exists. Sharing methods through the prototype means a thousand instances share one copy of each method instead of duplicating functions per object, saving memory, and updating the prototype updates behavior for all of them. It also enables flexible object composition without classes. How it works. new Counter() creates an object linked to Counter.prototype, runs the constructor with that object as this, and returns it. Object.create(proto) creates an object with proto as its prototype directly, no constructor involved. Object.hasOwn checks only own properties, distinguishing them from inherited ones, and Object.getPrototypeOf reveals the link. Assigning a property always creates or updates an own property, shadowing any inherited one, never modifying the prototype. Language-specific point. JavaScript inheritance is delegation between objects, not copying between classes as in Java or C++; class is largely syntax over prototypes, which is why methods are shared and why adding a method to a prototype later affects existing instances. Use / avoid. Use classes for clarity, knowing the prototype mechanics underneath; use Object.create for explicit delegation and dictionary objects with null prototype; avoid mutating built-in prototypes like Array.prototype, which breaks libraries and future language additions. Walkthrough: Lines 3-6 declare class Counter whose constructor sets own property count to 0 and whose increment method lives on Counter.prototype; Line 8 creates a counter instance linked to that prototype; Line 9 calls counter.increment(), lookup finds increment on the prototype, runs it with counter as receiver, prints 1; Line 12 asks Object.hasOwn(counter, increment) and prints false, the method is not own; Line 13 asks the same of the prototype object and prints true, locating where the method actually lives; Lines 16-19 build delegation manually: base is an object with a greet method, dana is created with Object.create(base) so base is dana's prototype, dana gets own property name, and dana.greet() finds greet on base while this.name reads dana's own name, printing hello Dana. The receiver details are the next topic.",
      he: "מה זה. לכל אובייקט JavaScript יש קישור אבטיפוס פנימי לאובייקט אחר, או null בסוף. חיפוש מאפיין הולך בשרשרת הזו: אם לאובייקט חסר מאפיין, האבטיפוס שלו נבדק, אחר כך אבטיפוס האבטיפוס, עד שנמצא או null מסיים את החיפוש עם undefined. האצלה פירושה שאובייקט מסתמך על האבטיפוס שלו להתנהגות שהוא לא מגדיר בעצמו. תחביר מחלקות בנוי בדיוק על זה: שיטות שמוצהרות במחלקה חיות על אובייקט האבטיפוס המשותף לכל המופעים, בעוד שדות שמושמים בבנאי הם מאפיינים עצמיים של כל מופע. למה זה קיים. שיתוף שיטות דרך האבטיפוס פירושו שאלף מופעים חולקים עותק אחד של כל שיטה במקום לשכפל פונקציות לכל אובייקט, חוסך זיכרון, ועדכון האבטיפוס מעדכן התנהגות לכולם. זה גם מאפשר הרכבת אובייקטים גמישה בלי מחלקות. איך זה עובד. new Counter() יוצר אובייקט מקושר ל-Counter.prototype, מריץ את הבנאי עם אותו אובייקט כ-this, ומחזיר אותו. Object.create(proto) יוצר אובייקט עם proto כאבטיפוס שלו ישירות, בלי בנאי מעורב. Object.hasOwn בודק רק מאפיינים עצמיים, מבחין אותם ממורשים, ו-Object.getPrototypeOf חושף את הקישור. השמת מאפיין תמיד יוצרת או מעדכנת מאפיין עצמי, מסתירה כל מאפיין מורש, לעולם לא משנה את האבטיפוס. הייחוד בשפה. ירושה ב-JavaScript היא האצלה בין אובייקטים, לא העתקה בין מחלקות כמו ב-Java או C++; מחלקה היא בעיקר תחביר מעל אבטיפוסים, וזו הסיבה ששיטות משותפות ולמה הוספת שיטה לאבטיפוס אחר כך משפיעה על מופעים קיימים. מתי כן ומתי לא. מחלקות לבהירות, תוך ידיעת מכניקת האבטיפוס מתחת; Object.create להאצלה מפורשת ולאובייקטי מילון עם אבטיפוס null; נמנעים משינוי אבטיפוסים מובנים כמו Array.prototype, ששובר ספריות ותוספות שפה עתידיות. מעקב בקוד: שורות 3-6 מצהירות על מחלקה Counter שהבנאי שלה קובע מאפיין עצמי count ל-0 ושיטת increment שלה חיה על Counter.prototype; שורה 8 יוצרת מופע counter מקושר לאותו אבטיפוס; שורה 9 קוראת counter.increment(), החיפוש מוצא את increment על האבטיפוס, מריץ אותו עם counter כמקבל, מדפיסה 1; שורה 12 שואלת Object.hasOwn(counter, increment) ומדפיסה false, השיטה אינה עצמית; שורה 13 שואלת אותו דבר על אובייקט האבטיפוס ומדפיסה true, מאתרת היכן השיטה באמת חיה; שורות 16-19 בונות האצלה ידנית: base הוא אובייקט עם שיטת greet, dana נוצר בעזרת Object.create(base) כך ש-base הוא האבטיפוס של dana, dana מקבל מאפיין עצמי name, ו-dana.greet() מוצא את greet על base בעוד this.name קורא את השם העצמי של dana, מדפיס hello Dana. פרטי המקבל הם הנושא הבא."
    },
    code: `"use strict";

class Counter {
  constructor() { this.count = 0; }
  increment() { return ++this.count; }
}

const counter = new Counter();
console.log(counter.increment());

// Methods live on the prototype, shared by all instances
console.log(Object.hasOwn(counter, "increment"));
console.log(Object.hasOwn(Object.getPrototypeOf(counter), "increment"));

// Explicit delegation with Object.create
const base = { greet() { return "hello " + this.name; } };
const dana = Object.create(base);
dana.name = "Dana";
console.log(dana.greet());`,
    output: `1
false
true
hello Dana`
  },
  {
    langId: "javascript",
    title: { en: "this in depth: the receiver is chosen at call time", he: "this לעומק: המקבל נבחר בזמן הקריאה" },
    description: {
      en: "What it is. this is a special binding inside a function referring to its receiver, the object the function was called on. The crucial rule: for ordinary functions, this is decided by how the function is called, not where it was defined. Arrow functions are the exception: they have no own this and capture the surrounding one lexically, from where they were written. Strict mode, enabled by use strict and automatically in modules and classes, makes a plain function call's this undefined instead of the global object. Why it exists. One shared method on a prototype must work for every instance, so the receiver has to be supplied at call time. That flexibility is powerful and is also JavaScript's most famous bug source: extracting a method into a variable, or passing it as a callback, loses the receiver. How it works. The call forms decide: obj.method() binds this to obj; plain func() binds undefined in strict mode; func.call(x, args) and func.apply(x, argsArray) invoke immediately with explicit this; func.bind(x) returns a new function permanently bound to x; new Func() binds this to the fresh object; event handlers bind this to the element, unless arrow functions capture the outer this instead, which is usually what component code wants. Language-specific point. Unlike Java or C#, where this is fixed to the enclosing instance, JavaScript treats methods as plain functions stored in properties, so the receiver is just part of the call syntax, obj.method versus method alone. Use / avoid. Use arrow functions for callbacks that need the surrounding this, bind or arrow-wrap methods passed as callbacks, and enable strict mode; avoid relying on implicit global this, and avoid mixing arrow methods in object literals expecting the object as this. Walkthrough: Line 1 enables strict mode; Lines 3-6 declare Counter with count starting 0 and increment using this.count; Line 8 creates counter; Line 9 calls counter.increment() as a method, this is counter, prints 1; Line 12 extracts the method into detached, just a function value with no receiver attached; Lines 13-17 call detached() plainly, this is undefined in strict mode, touching this.count throws TypeError, caught and printed as detached fails: TypeError; Line 18 calls detached.call(counter), explicitly supplying the receiver, incrementing to 2 and printing bound: 2; Line 20 creates bound with bind(counter), permanently attaching the receiver; Line 21 calls bound() plainly and it still works, printing bind: 3. The function never changed; only the call form did.",
      he: "מה זה. this הוא קישור מיוחד בתוך פונקציה שמפנה למקבל שלה, האובייקט שהפונקציה נקראה עליו. הכלל המכריע: לפונקציות רגילות, this נקבע לפי איך קוראים לפונקציה, לא איפה הוגדרה. פונקציות חץ הן היוצא מן הכלל: אין להן this משלהן והן לוכדות את ה-this הסובב לקסיקלית, מהמקום שבו נכתבו. מצב קפדני, שמופעל על ידי use strict ואוטומטית במודולים ובמחלקות, הופך את ה-this של קריאת פונקציה רגילה ל-undefined במקום לאובייקט הגלובלי. למה זה קיים. שיטה משותפת אחת על אבטיפוס חייבת לעבוד לכל מופע, אז המקבל חייב להיות מסופק בזמן קריאה. הגמישות הזו חזקה והיא גם מקור הבאג המפורסם ביותר של JavaScript: חילוץ שיטה למשתנה, או העברתה כקריאה חוזרת, מאבד את המקבל. איך זה עובד. צורות הקריאה מחליטות: obj.method() קושר this ל-obj; func() רגיל קושר undefined במצב קפדני; func.call(x, args) ו-func.apply(x, argsArray) מפעילים מיד עם this מפורש; func.bind(x) מחזיר פונקציה חדשה קשורה לצמיתות ל-x; new Func() קושר this לאובייקט הטרי; מטפלי אירועים קושרים this לאלמנט, אלא אם פונקציות חץ לוכדות את ה-this החיצוני במקום, שזה בדרך כלל מה שקוד רכיב רוצה. הייחוד בשפה. בניגוד ל-Java או C#, שם this קבוע למופע המקיף, JavaScript מתייחסת לשיטות כפונקציות רגילות ששמורות במאפיינים, אז המקבל הוא רק חלק מתחביר הקריאה, obj.method מול method לבדו. מתי כן ומתי לא. פונקציות חץ לקריאות חוזרות שצריכות את ה-this הסובב, קושרים או עוטפים בחץ שיטות שמועברות כקריאות חוזרות, ומפעילים מצב קפדני; נמנעים מהסתמכות על this גלובלי משתמע, ומערבוב שיטות חץ בליטרלי אובייקט בציפייה שהאובייקט יהיה this. מעקב בקוד: שורה 1 מפעילה מצב קפדני; שורות 3-6 מצהירות על Counter עם count שמתחיל 0 ו-increment שמשתמש ב-this.count; שורה 8 יוצרת counter; שורה 9 קוראת counter.increment() כשיטה, this הוא counter, מדפיסה 1; שורה 12 מחלצת את השיטה לתוך detached, רק ערך פונקציה בלי מקבל מצורף; שורות 13-17 קוראות detached() בצורה רגילה, this הוא undefined במצב קפדני, נגיעה ב-this.count זורקת TypeError, נתפסת ומודפסת כ-detached fails: TypeError; שורה 18 קוראת detached.call(counter), מספקת במפורש את המקבל, מקדמת ל-2 ומדפיסה bound: 2; שורה 20 יוצרת bound בעזרת bind(counter), מצמידה לצמיתות את המקבל; שורה 21 קוראת bound() בצורה רגילה וזה עדיין עובד, מדפיסה bind: 3. הפונקציה לעולם לא השתנתה; רק צורת הקריאה השתנתה."
    },
    code: `"use strict";

class Counter {
  constructor() { this.count = 0; }
  increment() { return ++this.count; }
}

const counter = new Counter();
console.log(counter.increment());

// Extracting the method loses the receiver
const detached = counter.increment;
try {
  detached();
} catch (err) {
  console.log("detached fails:", err.constructor.name);
}
console.log("bound:", detached.call(counter));

const bound = counter.increment.bind(counter);
console.log("bind:", bound());`,
    output: `1
detached fails: TypeError
bound: 2
bind: 3`
  },
  // Parallels: exceptions, files, tests, C threads
  {
    langId: "python",
    title: { en: "Exceptions in depth: EAFP, chaining, custom hierarchies", he: "חריגות לעומק: EAFP, שרשור והיררכיות מותאמות" },
    description: {
      en: "What it is. EAFP, easier to ask forgiveness than permission, is the Python style of trying an operation and handling the specific exception, instead of checking conditions beforehand, which is called LBYL, look before you leap. A custom exception hierarchy is a family of exception classes under one application base class. Exception chaining attaches the original error as the cause when raising a new exception, written raise New from old. A traceback is the recorded chain of calls showing where an error originated. Why it exists. Pre-checks duplicate logic and race with reality: checking a file exists, then opening it, can still fail if it vanishes between check and open, so you need the try anyway. EAFP puts the success path first and handles failure in one place. Custom hierarchies let callers catch at the level they care about, one specific error or all application errors, without catching unrelated bugs. Chaining preserves the root cause for debugging instead of replacing it. How it works. try runs the risky code, except handles matching types, else runs only on success, finally always runs for cleanup. Catch narrow types; bare except also swallows KeyboardInterrupt and SystemExit, which are BaseException, not Exception, precisely so normal handlers do not eat them. Bare raise inside an except re-raises the current exception with its traceback intact. raise ... from ... sets __cause__ explicitly; without it, Python still records __context__, the exception being handled. Language-specific point. Python uses exceptions for normal control flow in places, StopIteration ends iteration, KeyError signals missing keys, so EAFP is idiomatic in a way it is not in Java or C++. Use / avoid. Use EAFP with specific exceptions, custom hierarchies for library and application errors, chaining when translating errors between layers; avoid catching Exception around huge blocks, avoid returning error codes mixed with exceptions, and never silence an exception without logging. Walkthrough: Lines 1-6 define AppError as the base and InsufficientFunds deriving from it, so catching AppError catches both; Lines 9-12 define withdraw raising InsufficientFunds when amount exceeds balance; Lines 15-22 call withdraw(100, 150): the except prints caught: need 150, the else is skipped because an exception occurred, and finally prints cleanup always runs, in that order; Lines 25-29 demonstrate EAFP: instead of checking membership first, the code tries ages[Tom] and catches KeyError, printing Tom is unknown; Lines 32-38 nest tries: int(abc) raises ValueError, the inner except raises AppError bad input from that error, chaining it, and the outer except prints bad input with cause ValueError, read from __cause__. The original failure is preserved, not hidden.",
      he: "מה זה. EAFP, קל יותר לבקש סליחה מאשר רשות, הוא סגנון Python של ניסיון פעולה וטיפול בחריגה הספציפית, במקום בדיקת תנאים מראש, שנקרא LBYL, הסתכל לפני שאתה קופץ. היררכיית חריגות מותאמת היא משפחת מחלקות חריגה תחת מחלקת בסיס אפליקציה אחת. שרשור חריגות מצרף את השגיאה המקורית כסיבה כשזורקים חריגה חדשה, נכתב raise New from old. traceback הוא שרשרת הקריאות המתועדת שמראה היכן שגיאה מקורה. למה זה קיים. בדיקות מוקדמות משכפלות לוגיקה ומתחרות עם המציאות: בדיקה שקובץ קיים, ואז פתיחתו, עדיין יכולה להיכשל אם הוא נעלם בין הבדיקה לפתיחה, אז בכל מקרה צריך את ה-try. EAFP שם את מסלול ההצלחה קודם ומטפל בכשל במקום אחד. היררכיות מותאמות מאפשרות לקוראים לתפוס ברמה שמעניינת אותם, שגיאה ספציפית אחת או כל שגיאות האפליקציה, בלי לתפוס באגים לא קשורים. שרשור שומר את סיבת השורש לדיבוג במקום להחליף אותה. איך זה עובד. try מריץ את הקוד המסוכן, except מטפל בטיפוסים מתאימים, else רץ רק בהצלחה, finally תמיד רץ לניקוי. תופסים טיפוסים צרים; except חשוף גם בולע KeyboardInterrupt ו-SystemExit, שהם BaseException, לא Exception, בדיוק כדי שמטפלים רגילים לא יאכלו אותם. raise חשוף בתוך except זורק מחדש את החריגה הנוכחית עם ה-traceback שלה שלם. raise ... from ... קובע __cause__ במפורש; בלעדיו, Python עדיין מתעד __context__, החריגה שמטופלת. הייחוד בשפה. Python משתמשת בחריגות לזרימה רגילה במקומות, StopIteration מסיים מעבר, KeyError מסמן מפתחות חסרים, אז EAFP אידיומטי בדרך שהוא לא ב-Java או C++. מתי כן ומתי לא. EAFP עם חריגות ספציפיות, היררכיות מותאמות לשגיאות ספרייה ואפליקציה, שרשור כשמתרגמים שגיאות בין שכבות; נמנעים מתפיסת Exception סביב בלוקים ענקיים, מהחזרת קודי שגיאה מעורבבים עם חריגות, ולעולם לא משתיקים חריגה בלי רישום. מעקב בקוד: שורות 1-6 מגדירות את AppError כבסיס ו-InsufficientFunds שיורש ממנו, כך שתפיסת AppError תופסת את שניהם; שורות 9-12 מגדירות את withdraw שזורק InsufficientFunds כשהסכום עולה על היתרה; שורות 15-22 קוראות withdraw(100, 150): ה-except מדפיס caught: need 150, ה-else מדולג כי חריגה התרחשה, ו-finally מדפיס cleanup always runs, בסדר הזה; שורות 25-29 מדגימות EAFP: במקום לבדוק שייכות קודם, הקוד מנסה ages[Tom] ותופס KeyError, מדפיס Tom is unknown; שורות 32-38 מקננות tries: int(abc) זורק ValueError, ה-except הפנימי זורק AppError בשם bad input מאותה שגיאה, משרשר אותה, וה-except החיצוני מדפיס bad input עם סיבה ValueError, נקרא מ-__cause__. הכשל המקורי נשמר, לא מוסתר."
    },
    code: `class AppError(Exception):
    """Base for application errors: catch this to catch them all."""


class InsufficientFunds(AppError):
    pass


def withdraw(balance: int, amount: int) -> int:
    if amount > balance:
        raise InsufficientFunds("need " + str(amount))
    return balance - amount


try:
    withdraw(100, 150)
except InsufficientFunds as err:
    print("caught:", err)
else:
    print("not printed on failure")
finally:
    print("cleanup always runs")

# EAFP: try the lookup instead of pre-checking membership
ages = {"Dana": 30}
try:
    print(ages["Tom"])
except KeyError:
    print("Tom is unknown")

# Explicit chaining keeps the root cause attached
try:
    try:
        int("abc")
    except ValueError as err:
        raise AppError("bad input") from err
except AppError as err:
    print(err, "| cause:", type(err.__cause__).__name__)`,
    output: `caught: need 150
cleanup always runs
Tom is unknown
bad input | cause: ValueError`
  },
  {
    langId: "csharp",
    title: { en: "Exceptions in depth: filters, using, async pitfalls", he: "חריגות לעומק: מסננים, using ומלכודות async" },
    description: {
      en: "What it is. All C# exceptions are unchecked: the compiler does not force catching or declaring them, so contracts live in documentation and naming. An exception filter, catch (...) when (condition), decides whether a catch block handles an exception based on a condition evaluated before the stack unwinds. Unwinding means running finally blocks and destroying locals as the exception propagates. using declares a disposable resource, one implementing IDisposable with a Dispose method, released deterministically at scope exit; await using does the same for IAsyncDisposable. A stack trace records where an exception was thrown. Why it exists. Filters let you handle only matching cases, for example only HTTP 404 errors, while leaving others to propagate with their original debugging state intact, because a filter that returns false means the catch never engages and the stack is untouched. Deterministic disposal matters for files, connections and locks, which cannot wait for the garbage collector. Async code adds pitfalls: exceptions surface where the task is awaited, not where it faulted, and async void loses them entirely. How it works. Throw specific types; ArgumentNullException.ThrowIfNull includes the parameter name automatically. Rethrow with bare throw to preserve the stack trace; throw ex resets it to the rethrow point, destroying diagnostics. Task.WhenAll collects multiple failures into an AggregateException when observed through Wait or Result, while await rethrows the first. Catching Exception and continuing silently turns production bugs into undebuggable behavior. Language-specific point. C# chose unchecked exceptions plus filters and using, a combination Java lacks: Java has checked exceptions and try-with-resources, C# has filters and deterministic disposal integrated with async. Use / avoid. Use filters for selective handling, using for every disposable, specific exception types with context; avoid async void outside event handlers, avoid catch-all swallowing, and avoid throwing exceptions for expected control flow like validation results. Walkthrough: Lines 7-12 define Withdraw throwing InvalidOperationException with amounts in the message; Lines 16-24 call Withdraw(100, 150) and catch with a when filter checking the message contains need: the filter matches, so the catch prints filtered catch: need 150 have 100, and had it not matched, the exception would propagate unwound by this block; Lines 27-30 open a StringReader in a using block, read Dana, and Dispose runs automatically at the closing brace even if reading threw; Lines 33-40 run Withdraw inside Task.Run and await it, so the exception surfaces at the await point and is caught, printing async caught: need 80 have 50; Lines 42-51 set name to null and call ArgumentNullException.ThrowIfNull, which throws with ParamName set to name, caught and printed as null guard: name, showing the compiler-supplied parameter name.",
      he: "מה זה. כל החריגות ב-C# אינן נבדקות: המהדר לא מכריח לתפוס או להצהיר עליהן, אז חוזים חיים בתיעוד ובשמות. מסנן חריגות, catch (...) when (condition), מחליט האם בלוק catch מטפל בחריגה לפי תנאי שמוערך לפני שהמחסנית נפרקת. פריקה פירושה הרצת בלוקי finally והריסת משתנים מקומיים בזמן שהחריגה מתפשטת. using מצהיר על משאב ניתן לשחרור, אחד שמממש IDisposable עם שיטת Dispose, שמשוחרר באופן קבוע ביציאה מהסקופ; await using עושה אותו דבר ל-IAsyncDisposable. מעקב מחסנית מתעד היכן חריגה נזרקה. למה זה קיים. מסננים מאפשרים לטפל רק במקרים מתאימים, למשל רק שגיאות HTTP 404, תוך השארת אחרים להתפשט עם מצב הדיבוג המקורי שלהם שלם, כי מסנן שמחזיר false פירושו שה-catch לעולם לא נכנס לפעולה והמחסנית לא נגועה. שחרור קבוע חשוב לקבצים, חיבורים ומנעולים, שלא יכולים לחכות לאוסף האשפה. קוד אסינכרוני מוסיף מלכודות: חריגות צפות היכן שמחכים למשימה, לא היכן שהיא נכשלה, ו-async void מאבד אותן לגמרי. איך זה עובד. זורקים טיפוסים ספציפיים; ArgumentNullException.ThrowIfNull כולל את שם הפרמטר אוטומטית. זורקים מחדש עם throw חשוף כדי לשמור את מעקב המחסנית; throw ex מאפס אותו לנקודת הזריקה מחדש, הורס אבחון. Task.WhenAll אוסף כשלים מרובים לתוך AggregateException כשרואים דרך Wait או Result, בעוד await זורק מחדש את הראשון. תפיסת Exception והמשך בשקט הופכת באגי ייצור להתנהגות בלתי ניתנת לדיבוג. הייחוד בשפה. C# בחרה חריגות לא נבדקות ועוד מסננים ו-using, שילוב של-Java אין: ל-Java יש חריגות checked ו-try-with-resources, ל-C# יש מסננים ושחרור קבוע משולב עם async. מתי כן ומתי לא. מסננים לטיפול סלקטיבי, using לכל ניתן לשחרור, טיפוסי חריגה ספציפיים עם הקשר; נמנעים מ-async void מחוץ למטפלי אירועים, מבליעת הכול, ומזריקת חריגות לזרימה צפויה כמו תוצאות ולידציה. מעקב בקוד: שורות 7-12 מגדירות את Withdraw שזורק InvalidOperationException עם סכומים בהודעה; שורות 16-24 קוראות Withdraw(100, 150) ותופסות עם מסנן when שבודק שההודעה מכילה need: המסנן מתאים, אז ה-catch מדפיס filtered catch: need 150 have 100, ואם לא היה מתאים, החריגה הייתה מתפשטת בלי שהבלוק הזה יפרוק אותה; שורות 27-30 פותחות StringReader בבלוק using, קוראות Dana, ו-Dispose רץ אוטומטית בסוגר הסוגר גם אם הקריאה זרקה; שורות 33-40 מריצות את Withdraw בתוך Task.Run ומחכות לו, כך שהחריגה צפה בנקודת ה-await ונתפסת, מדפיסה async caught: need 80 have 50; שורות 42-51 קובעות name ל-null וקוראות ArgumentNullException.ThrowIfNull, שזורק עם ParamName קבוע ל-name, נתפס ומודפס כ-null guard: name, ומראה את שם הפרמטר שהמהדר סיפק."
    },
    code: `using System;
using System.IO;
using System.Threading.Tasks;

class Program
{
    static void Withdraw(int balance, int amount)
    {
        if (amount > balance)
            throw new InvalidOperationException(
                "need " + amount + " have " + balance);
    }

    static async Task Main()
    {
        try
        {
            Withdraw(100, 150);
        }
        catch (InvalidOperationException ex) when (ex.Message.Contains("need"))
        {
            // Filter matched without unwinding the stack first
            Console.WriteLine("filtered catch: " + ex.Message);
        }

        // using declaration: disposed at scope exit, even on throw
        using (var reader = new StringReader("Dana"))
        {
            Console.WriteLine(reader.ReadLine());
        }

        // Async exceptions surface at the await point
        try
        {
            await Task.Run(() => Withdraw(50, 80));
        }
        catch (InvalidOperationException ex)
        {
            Console.WriteLine("async caught: " + ex.Message);
        }

        string? name = null;
        try
        {
            ArgumentNullException.ThrowIfNull(name);
        }
        catch (ArgumentNullException ex)
        {
            Console.WriteLine("null guard: " + ex.ParamName);
        }
    }
}`,
    output: `filtered catch: need 150 have 100
Dana
async caught: need 80 have 50
null guard: name`
  },
  {
    langId: "cpp",
    title: { en: "Exceptions in depth: unwinding, noexcept, error codes", he: "חריגות לעומק: פריקת מחסנית, noexcept וקודי שגיאה" },
    description: {
      en: "What it is. Throwing an exception unwinds the stack: as control leaves each scope searching for a handler, local objects are destroyed in reverse order of construction. RAII, tying resource release to destructors, makes that cleanup automatic and exception-safe. noexcept is a promise that a function will not throw; violating it calls std::terminate and ends the program. std::expected, C++23, is a return type holding either a value or an error; std::error_code is a lightweight error value used by filesystem and system APIs. Why it exists. Error codes are easy to ignore and tangle callers; exceptions separate failure handling and cannot be silently dropped. But unwinding has cost and interacts with manual resources, so C++ makes you design for it: destructors must never throw, because throwing during unwinding also terminates. For expected failures in hot paths, returning errors as values avoids unwinding cost and makes failure visible in the signature. Many codebases, games, embedded, disable exceptions entirely, making this an architectural choice. How it works. Catch by const reference to avoid slicing, cutting a derived exception down to its base, and copying. Derive custom exceptions from std::exception, usually std::runtime_error, so generic handlers can catch std::exception and read what(). Mark move operations noexcept so containers can move elements during reallocation instead of copying. A function that truly cannot throw, simple arithmetic, swap, destructors, should say noexcept, enabling optimizations and honest contracts. Language-specific point. C++ exceptions are zero-cost when nothing throws, the tables exist but normal execution pays nothing, and pay when thrown; that trade, plus deterministic destruction, is uniquely C++. Use / avoid. Use exceptions for genuinely exceptional failures with RAII cleanup, expected or error_code for routine failures and hot paths, noexcept where true; avoid throwing from destructors, catching by value, and using exceptions for normal loop control. Walkthrough: Lines 6-10 define Guard, an RAII class printing acquire on construction and release in its destructor; Lines 12-14 define InsufficientFunds deriving from runtime_error, inheriting its message constructor; Lines 16-21 define withdraw: it creates a Guard audit log, throws InsufficientFunds when amount exceeds balance, and the Guard destructor runs during unwinding before any catch; Line 23 defines safe_add as noexcept, promising not to throw; Lines 26-30 call withdraw(100, 150) in a try, catch by const reference, and print caught: need 150; Line 31 prints sum: 5. The output order proves unwinding: acquire audit-log, release audit-log, then caught, cleanup happened during stack unwinding, not in the handler.",
      he: "מה זה. זריקת חריגה פורקת את המחסנית: בזמן שהשליטה עוזבת כל סקופ בחיפוש אחר מטפל, אובייקטים מקומיים נהרסים בסדר הפוך לבנייה. RAII, קשירת שחרור משאב למפרקים, הופך את הניקוי הזה לאוטומטי ובטוח מול חריגות. noexcept הוא הבטחה שפונקציה לא תזרוק; הפרתו קוראת ל-std::terminate ומסיימת את התוכנית. std::expected, ב-C++23, הוא טיפוס החזרה שמחזיק ערך או שגיאה; std::error_code הוא ערך שגיאה קל שמשמש API של מערכת קבצים ומערכת. למה זה קיים. קודי שגיאה קל להתעלם מהם והם מסבכים קוראים; חריגות מפרידות טיפול בכשל ולא יכולות ליפול בשקט. אבל לפריקה יש עלות והיא מתקשרת עם משאבים ידניים, אז C++ גורמת לכם לתכנן בשבילה: מפרקים אסור שיזרקו לעולם, כי זריקה בזמן פריקה גם מסיימת. לכשלים צפויים במסלולים חמים, החזרת שגיאות כערכים נמנעת מעלות פריקה והופכת כשל לנראה בחתימה. בסיסי קוד רבים, משחקים, משובץ, מכבים חריגות לגמרי, מה שהופך את זה לבחירה ארכיטקטונית. איך זה עובד. תופסים בהפניה קבועה כדי להימנע מחיתוך, חיתוך חריגה נגזרת לבסיס שלה, ומהעתקה. גוזרים חריגות מותאמות מ-std::exception, בדרך כלל std::runtime_error, כדי שמטפלים גנריים יוכלו לתפוס std::exception ולקרוא what(). מסמנים פעולות העברה ב-noexcept כדי שמכולות יוכלו להעביר איברים בזמן הקצאה מחדש במקום להעתיק. פונקציה שבאמת לא יכולה לזרוק, אריתמטיקה פשוטה, swap, מפרקים, צריכה לומר noexcept, מאפשרת אופטימיזציות וחוזים כנים. הייחוד בשפה. חריגות C++ הן אפס עלות כששום דבר לא זורק, הטבלאות קיימות אבל ביצוע רגיל לא משלם כלום, ומשלמות כשנזרקות; העסקה הזו, ועוד הרס קבוע, ייחודית ל-C++. מתי כן ומתי לא. חריגות לכשלים באמת חריגים עם ניקוי RAII, expected או error_code לכשלים שגרתיים ולמסלולים חמים, noexcept היכן שנכון; נמנעים מזריקה ממפרקים, מתפיסה בערך, ומשימוש בחריגות לבקרת לולאה רגילה. מעקב בקוד: שורות 6-10 מגדירות את Guard, מחלקת RAII שמדפיסה acquire בבנייה ו-release במפרק שלה; שורות 12-14 מגדירות את InsufficientFunds שיורש מ-runtime_error, יורש את בנאי ההודעה שלו; שורות 16-21 מגדירות את withdraw: הוא יוצר Guard של יומן ביקורת, זורק InsufficientFunds כשהסכום עולה על היתרה, ומפרק ה-Guard רץ בזמן פריקה לפני כל catch; שורה 23 מגדירה את safe_add כ-noexcept, מבטיחה לא לזרוק; שורות 26-30 קוראות withdraw(100, 150) בתוך try, תופסות בהפניה קבועה, ומדפיסות caught: need 150; שורה 31 מדפיסה sum: 5. סדר הפלט מוכיח פריקה: acquire audit-log, release audit-log, אחר כך caught, הניקוי קרה בזמן פריקת מחסנית, לא במטפל."
    },
    code: `#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

struct Guard {
    string name;
    explicit Guard(string n) : name(move(n)) { cout << "acquire " << name << "\\n"; }
    ~Guard() { cout << "release " << name << "\\n"; } // runs during unwinding
};

struct InsufficientFunds : runtime_error {
    using runtime_error::runtime_error;
};

void withdraw(int balance, int amount) {
    Guard audit("audit-log");
    if (amount > balance)
        throw InsufficientFunds("need " + to_string(amount));
    cout << "withdrew\\n";
}

int safe_add(int a, int b) noexcept { return a + b; } // promises not to throw

int main() {
    try {
        withdraw(100, 150);
    } catch (const InsufficientFunds& e) {  // catch by const reference
        cout << "caught: " << e.what() << "\\n";
    }
    cout << "sum: " << safe_add(2, 3) << "\\n";
}`,
    output: `acquire audit-log
release audit-log
caught: need 150
sum: 5`
  },
  {
    langId: "c",
    title: { en: "POSIX threads in depth: condition variables", he: "חוטי POSIX לעומק: משתני תנאי" },
    description: {
      en: "What it is. POSIX threads, pthreads, is the C threading API on Unix-like systems. A mutex, mutual exclusion lock, protects shared data so only one thread touches it at a time. A condition variable lets threads wait efficiently for a state change, a predicate, a boolean condition over shared data, like queue not empty, instead of busy-spinning. Producer-consumer is the pattern where producer threads add work to a bounded buffer and consumer threads remove it. A circular buffer reuses a fixed array with head and tail indices wrapping around. Why it exists. A mutex alone cannot express wait until there is work: spinning wastes CPU, sleeping and polling adds latency and still races. Condition variables give correct, efficient waiting, and this queue is the foundation of thread pools, pipelines and logging systems. How it works. pthread_cond_wait atomically releases the mutex and sleeps, so no wakeup can be missed between checking the predicate and sleeping, and reacquires the mutex before returning. It must always be called in a while loop rechecking the predicate, because wakeups can be spurious, happening without a signal, or stolen, another thread consumed the item first. pthread_cond_signal wakes one waiter; broadcast wakes all, needed when different waiters wait for different predicates. The predicate, protected by the mutex, is the real source of truth, never the signal itself; signals are hints to recheck. Compile with -pthread, and check return codes, because pthread functions report errors by return value, not errno. Language-specific point. This is raw C systems programming: no RAII, no exceptions, manual lock discipline, which is why forgetting to unlock on an error path deadlocks the program. Higher-level languages wrap exactly this pattern in BlockingQueue or channels. Use / avoid. Use condition variables with a predicate loop and one mutex per shared state; avoid signaling without holding the mutex when correctness depends on ordering, avoid busy-waiting, and destroy mutexes and condition variables when done in long-lived code. Walkthrough: Lines 6-10 define the shared circular buffer of capacity 2, head, tail and count, one mutex, and two condition variables, not_empty and not_full; Lines 12-25 define the producer: for items 1 to 3 it locks, waits on not_full while count equals capacity, stores the item at tail, advances tail modulo capacity, increments count, signals not_empty, and unlocks; Lines 28-29 create the producer thread; Lines 32-43 are the consumer main loop: lock, wait on not_empty while count is 0, take the item at head, advance head, decrement count, signal not_full, unlock, print consumed item, and repeat until 3 received; Line 44 joins the producer thread, waiting for it to finish; Line 45 prints done. With capacity 2, the producer blocks trying to add the third item until the consumer removes one, backpressure through condition variables, and output is consumed 1, 2, 3, done, in order.",
      he: "מה זה. חוטי POSIX, pthreads, הוא API החוטים של C במערכות דמויות Unix. מוטקס, מנעול הדדיות, מגן על נתונים משותפים כך שרק חוט אחד נוגע בהם בכל פעם. משתנה תנאי מאפשר לחוטים לחכות ביעילות לשינוי מצב, פרדיקט, תנאי בוליאני על נתונים משותפים, כמו תור לא ריק, במקום סיבוב עסוק. יצרן-צרכן היא התבנית שם חוטי יצרן מוסיפים עבודה לבאפר מוגבל וחוטי צרכן מסירים אותה. באפר מעגלי עושה שימוש חוזר במערך קבוע עם אינדקסי ראש וזנב שמתגלגלים. למה זה קיים. מוטקס לבדו לא יכול לבטא חכה עד שיש עבודה: סיבוב מבזבז מעבד, שינה וסקר מוסיפים זמן תגובה ועדיין מתחרים. משתני תנאי נותנים המתנה נכונה ויעילה, והתור הזה הוא היסוד של מאגרי חוטים, צינורות ומערכות רישום. איך זה עובד. pthread_cond_wait משחרר אטומית את המוטקס וישן, כך ששום התעוררות לא יכולה להתפספס בין בדיקת הפרדיקט לשינה, ורוכש מחדש את המוטקס לפני החזרה. הוא חייב תמיד להיקרא בתוך לולאת while שבודקת מחדש את הפרדיקט, כי התעוררויות יכולות להיות מדומות, קורות בלי אות, או להיגנב, חוט אחר צרך את הפריט קודם. pthread_cond_signal מעיר ממתין אחד; broadcast מעיר את כולם, נחוץ כשממתינים שונים מחכים לפרדיקטים שונים. הפרדיקט, מוגן על ידי המוטקס, הוא מקור האמת האמיתי, לעולם לא האות עצמו; אותות הם רמזים לבדוק מחדש. מקמפלים עם -pthread, ובודקים קודי חזרה, כי פונקציות pthread מדווחות שגיאות בערך חזרה, לא ב-errno. הייחוד בשפה. זה תכנות מערכות C גולמי: בלי RAII, בלי חריגות, משמעת נעילה ידנית, וזו הסיבה ששכחת שחרור נעילה במסלול שגיאה מקפיאה את התוכנית. שפות ברמה גבוהה יותר עוטפות בדיוק את התבנית הזו ב-BlockingQueue או בערוצים. מתי כן ומתי לא. משתני תנאי עם לולאת פרדיקט ומוטקס אחד לכל מצב משותף; נמנעים מאיתות בלי החזקת המוטקס כשנכונות תלויה בסדר, מהמתנה עסוקה, והורסים מוטקסים ומשתני תנאי כשמסיימים בקוד ארוך חיים. מעקב בקוד: שורות 6-10 מגדירות את הבאפר המעגלי המשותף בקיבולת 2, ראש, זנב וספירה, מוטקס אחד, ושני משתני תנאי, not_empty ו-not_full; שורות 12-25 מגדירות את היצרן: לפריטים 1 עד 3 הוא נועל, מחכה על not_full כל עוד הספירה שווה לקיבולת, שומר את הפריט בזנב, מקדם זנב מודולו קיבולת, מקדם ספירה, מאותת not_empty, ומשחרר נעילה; שורות 28-29 יוצרות את חוט היצרן; שורות 32-43 הן לולאת הצרכן הראשית: נועלת, מחכה על not_empty כל עוד הספירה 0, לוקחת את הפריט בראש, מקדמת ראש, מורידה ספירה, מאותתת not_full, משחררת נעילה, מדפיסה פריט שנצרך, וחוזרת עד ש-3 התקבלו; שורה 44 מחברת את חוט היצרן, מחכה שיסיים; שורה 45 מדפיסה done. עם קיבולת 2, היצרן נחסם בניסיון להוסיף את הפריט השלישי עד שהצרכן מסיר אחד, לחץ נגדי דרך משתני תנאי, והפלט consumed 1, 2, 3, done, בסדר."
    },
    code: `#include <pthread.h>
#include <stdio.h>

#define CAPACITY 2

static int buffer[CAPACITY];
static int head = 0, tail = 0, count = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t not_empty = PTHREAD_COND_INITIALIZER;
static pthread_cond_t not_full = PTHREAD_COND_INITIALIZER;

static void *producer(void *arg) {
    (void)arg;
    for (int item = 1; item <= 3; item++) {
        pthread_mutex_lock(&lock);
        while (count == CAPACITY)
            pthread_cond_wait(&not_full, &lock); // recheck predicate
        buffer[tail] = item;
        tail = (tail + 1) % CAPACITY;
        count++;
        pthread_cond_signal(&not_empty);
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

int main(void) {
    pthread_t thread;
    pthread_create(&thread, NULL, producer, NULL);

    int received = 0;
    while (received < 3) {
        pthread_mutex_lock(&lock);
        while (count == 0)
            pthread_cond_wait(&not_empty, &lock);
        int item = buffer[head];
        head = (head + 1) % CAPACITY;
        count--;
        pthread_cond_signal(&not_full);
        pthread_mutex_unlock(&lock);
        printf("consumed %d\\n", item);
        received++;
    }
    pthread_join(thread, NULL);
    printf("done\\n");
    return 0;
}`,
    output: `consumed 1
consumed 2
consumed 3
done`
  },
  {
    langId: "python",
    title: { en: "Files in depth: pathlib, encodings, atomic writes", he: "קבצים לעומק: pathlib, קידודים וכתיבה אטומית" },
    description: {
      en: "What it is. pathlib Path is Python's object-oriented path type: compose locations with the / operator, ask name, suffix, parent and exists, walk trees with glob and rglob. An encoding maps bytes in a file to text characters; UTF-8 is the universal default you should state explicitly. An atomic write replaces a file all at once: write a temporary file in the same directory, then rename it over the target, so readers see either the complete old version or the complete new one, never a half-written mix. A context manager, the with statement, guarantees cleanup like closing files and deleting temporary directories even when errors occur. Why it exists. String-glued paths break across operating systems and invite separator bugs. Platform-default encodings differ, Windows historically cp1252, Linux UTF-8, silently corrupting Hebrew text when files move between machines. Writing directly over an important file risks corruption if the program crashes mid-write, and concurrent readers can observe partial content. How it works. Path operations are mostly pure text manipulation until you call methods that touch disk, like read_text, write_text, exists or glob. Opening with mode a appends. tempfile creates safe, uniquely named scratch files and directories, avoiding race-prone predictable names. os.replace performs the rename atomically when source and target share a filesystem, which is why the temporary file must live in the same directory. shutil covers copying trees and disk usage. Language-specific point. Python's pathlib, tempfile and context managers together make safe file handling the short path, not the long one; the explicit encoding argument is the habit that prevents the classic Hebrew mojibake, garbled text from wrong decoding. Use / avoid. Use Path composition, explicit utf-8, atomic replace for configuration and data files, TemporaryDirectory in tests; avoid open without encoding, avoid writing directly over files others read, and avoid manual close calls that exceptions can skip. Walkthrough: Line 5 opens a TemporaryDirectory as a context manager, deleted automatically at the end; Line 6 wraps its path in Path; Line 7 composes notes.txt inside it with the / operator; Line 8 writes Dana and Noam with explicit utf-8; Lines 10-11 open in append mode and add Maya; Line 12 reads the text back and prints the split lines Dana, Noam, Maya; Line 13 prints name notes.txt, suffix .txt and exists True; Line 16 creates a temporary file in the same folder with mkstemp, returning a file descriptor and name; Lines 17-18 write final version through os.fdopen; Line 19 os.replace atomically renames it over notes, readers see old or new, never half; Line 20 prints final version; Line 22 writes data.csv; Line 23 globs all files with extensions and prints sorted data.csv, notes.txt. Exiting the with block deletes the whole directory.",
      he: "מה זה. Path של pathlib הוא טיפוס הנתיב מונחה העצמים של Python: מרכיבים מיקומים בעזרת אופרטור /, שואלים name, suffix, parent ו-exists, הולכים על עצים בעזרת glob ו-rglob. קידוד ממפה בייטים בקובץ לתווי טקסט; UTF-8 הוא ברירת המחדל האוניברסלית שצריך לציין במפורש. כתיבה אטומית מחליפה קובץ בבת אחת: כותבים קובץ זמני באותה תיקייה, ואז משנים את שמו מעל היעד, כך שקוראים רואים או את הגרסה הישנה המלאה או את החדשה המלאה, לעולם לא תערובת חצי כתובה. מנהל הקשר, הצהרת with, מבטיח ניקוי כמו סגירת קבצים ומחיקת תיקיות זמניות גם כששגיאות מתרחשות. למה זה קיים. נתיבים מודבקי מחרוזות נשברים בין מערכות הפעלה ומזמינים באגי מפרידים. קידודי ברירת מחדל של פלטפורמה שונים, Windows היסטורית cp1252, Linux UTF-8, משחיתים בשקט טקסט עברי כשקבצים עוברים בין מכונות. כתיבה ישירות מעל קובץ חשוב מסכנת השחתה אם התוכנית קורסת באמצע כתיבה, וקוראים מקביליים יכולים לראות תוכן חלקי. איך זה עובד. פעולות Path הן בעיקר מניפולציית טקסט טהורה עד שקוראים לשיטות שנוגעות בדיסק, כמו read_text, write_text, exists או glob. פתיחה במצב a מוסיפה בסוף. tempfile יוצר קבצים ותיקיות זמניים בטוחים בעלי שם ייחודי, נמנע משמות צפויים מועדים למרוץ. os.replace מבצע את שינוי השם אטומית כשמקור ויעד חולקים מערכת קבצים, וזו הסיבה שהקובץ הזמני חייב לחיות באותה תיקייה. shutil מכסה העתקת עצים ושימוש בדיסק. הייחוד בשפה. pathlib, tempfile ומנהלי הקשר של Python יחד הופכים טיפול בטוח בקבצים למסלול הקצר, לא הארוך; ארגומנט הקידוד המפורש הוא ההרגל שמונע את ה-mojibake העברי הקלאסי, טקסט משובש מפענוח שגוי. מתי כן ומתי לא. הרכבת Path, utf-8 מפורש, החלפה אטומית לקובצי תצורה ונתונים, TemporaryDirectory בבדיקות; נמנעים מ-open בלי קידוד, מכתיבה ישירות מעל קבצים שאחרים קוראים, ומקריאות close ידניות שחריגות יכולות לדלג עליהן. מעקב בקוד: שורה 5 פותחת TemporaryDirectory כמנהל הקשר, נמחקת אוטומטית בסוף; שורה 6 עוטפת את הנתיב שלה ב-Path; שורה 7 מרכיבה notes.txt בתוכה בעזרת אופרטור /; שורה 8 כותבת Dana ו-Noam עם utf-8 מפורש; שורות 10-11 פותחות במצב הוספה ומוסיפות Maya; שורה 12 קוראת את הטקסט חזרה ומדפיסה את השורות המפוצלות Dana, Noam, Maya; שורה 13 מדפיסה שם notes.txt, סיומת .txt ו-exists True; שורה 16 יוצרת קובץ זמני באותה תיקייה בעזרת mkstemp, מחזירה מתאר קובץ ושם; שורות 17-18 כותבות final version דרך os.fdopen; שורה 19 עם os.replace משנה שם אטומית מעל notes, קוראים רואים ישן או חדש, לעולם לא חצי; שורה 20 מדפיסה final version; שורה 22 כותבת data.csv; שורה 23 עושה glob לכל הקבצים עם סיומות ומדפיסה ממוין data.csv, notes.txt. יציאה מבלוק ה-with מוחקת את כל התיקייה."
    },
    code: `import os
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp)
    notes = folder / "notes.txt"          # path composition, no glue
    notes.write_text("Dana\\nNoam\\n", encoding="utf-8")

    with notes.open("a", encoding="utf-8") as f:
        f.write("Maya\\n")
    print(notes.read_text(encoding="utf-8").splitlines())
    print(notes.name, notes.suffix, notes.exists())

    # Atomic write: temp file in same folder, then rename over target
    fd, temp_name = tempfile.mkstemp(dir=folder)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write("final version\\n")
    os.replace(temp_name, notes)          # readers see old or new, never half
    print(notes.read_text(encoding="utf-8").strip())

    (folder / "data.csv").write_text("a,b\\n", encoding="utf-8")
    print(sorted(p.name for p in folder.glob("*.*")))`,
    output: `['Dana', 'Noam', 'Maya']
notes.txt .txt True
final version
['data.csv', 'notes.txt']`
  },
  {
    langId: "cpp",
    title: { en: "Filesystem and streams in depth", he: "מערכת קבצים וזרמים לעומק" },
    description: {
      en: "What it is. std::filesystem is C++17's portable filesystem library: path composes locations, directory_iterator walks folders, and functions like create_directories, file_size and remove_all operate on them. Streams, ifstream and ofstream, are C++'s formatted text input and output for files, sharing the operator<< and getline style of console I/O. An error_code overload reports failure as a value instead of throwing an exception. Binary mode means bytes are written exactly, without newline translation. Serialization is converting objects to a byte format deliberately, field by field. Why it exists. Before filesystem, C++ programmers used operating-system APIs or string-glued paths with platform separators. Streams plus RAII close files deterministically at scope exit, even on exceptions, unlike manual fclose discipline in C. Checking stream state catches full disks and permission failures that silent writes would hide. How it works. The / operator joins path components portably. ofstream truncates by default; ios::app appends. A stream converts to bool indicating success, so while (getline(...)) loops until end or failure. filename and extension extract path parts; file_size queries the disk. directory_iterator yields entries lazily. For atomic replacement, write a temporary file and rename it over the target. Writing raw structs to a file bakes in padding, the invisible gaps compilers insert for alignment, and endianness, byte order, making files non-portable; serialize fields explicitly instead. sync_with_stdio(false) and tie(nullptr) speed console I/O by decoupling from C streams. Language-specific point. C++ combines value-semantic paths, RAII streams and a choice of exceptions or error_code per call, matching its zero-overhead, explicit-control philosophy. Use / avoid. Use filesystem paths over string glue, RAII scopes for streams, check stream state after writes, error_code overloads in noexcept code; avoid raw struct dumps, avoid assuming text mode is harmless on Windows, and avoid iterating a directory you are modifying. Walkthrough: Line 11 composes a demo directory inside the system temp path; Line 12 remove_all clears any previous run; Line 13 create_directories makes it; Line 14 composes notes.txt inside; Lines 16-19 open an ofstream in an inner scope, write Dana and Noam, and RAII closes the file at the closing brace, flushing content; Lines 20-23 reopen with ios::app and append Maya; Lines 25-28 open an ifstream and getline loop printing Dana Noam Maya; Line 29 closes explicitly before measuring; Lines 31-32 print filename notes.txt in quotes, extension .txt, and size=15, three lines of name plus newline: 5 plus 5 plus 5; Lines 34-39 collect directory entry names, sort them, and print notes.txt; Line 41 remove_all deletes the directory and contents; Line 42 prints cleaned up.",
      he: "מה זה. std::filesystem היא ספריית מערכת הקבצים הניידת של C++17: path מרכיב מיקומים, directory_iterator הולך על תיקיות, ופונקציות כמו create_directories, file_size ו-remove_all פועלות עליהם. זרמים, ifstream ו-ofstream, הם קלט ופלט הטקסט המעוצב של C++ לקבצים, חולקים את סגנון operator<< ו-getline של קלט/פלט קונסולה. עומס error_code מדווח כשל כערך במקום לזרוק חריגה. מצב בינארי פירושו שבייטים נכתבים בדיוק, בלי תרגום שורה חדשה. סריאליזציה היא המרת אובייקטים לפורמט בייטים במכוון, שדה אחרי שדה. למה זה קיים. לפני filesystem, מתכנתי C++ השתמשו ב-API של מערכת ההפעלה או בנתיבים מודבקי מחרוזות עם מפרידי פלטפורמה. זרמים ועוד RAII סוגרים קבצים באופן קבוע ביציאה מהסקופ, גם בחריגות, בניגוד למשמעת fclose ידנית ב-C. בדיקת מצב זרם תופסת דיסקים מלאים וכשלי הרשאות שכתיבות שקטות היו מסתירות. איך זה עובד. אופרטור / מחבר רכיבי נתיב בניידות. ofstream חותך כברירת מחדל; ios::app מוסיף בסוף. זרם מומר ל-bool שמציין הצלחה, כך ש-while (getline(...)) עובר בלולאה עד סוף או כשל. filename ו-extension מחלצים חלקי נתיב; file_size שואל את הדיסק. directory_iterator מוסר ערכים בעצלות. להחלפה אטומית, כותבים קובץ זמני ומשנים את שמו מעל היעד. כתיבת מבנים גולמיים לקובץ אופה ריפוד, הפערים הבלתי נראים שמהדרים מכניסים ליישור, וסדר בייטים, מה שהופך קבצים ללא ניידים; מסריאליזים שדות במפורש במקום. sync_with_stdio(false) ו-tie(nullptr) מאיצים קלט/פלט קונסולה על ידי ניתוק מזרמי C. הייחוד בשפה. C++ משלבת נתיבי סמנטיקת ערך, זרמי RAII ובחירה של חריגות או error_code לכל קריאה, תואם את פילוסופיית אפס העלות והשליטה המפורשת שלה. מתי כן ומתי לא. נתיבי filesystem במקום דבק מחרוזות, סקופי RAII לזרמים, בודקים מצב זרם אחרי כתיבות, עומסי error_code בקוד noexcept; נמנעים מהשלכת מבנים גולמיים, מהנחה שמצב טקסט לא מזיק ב-Windows, וממעבר על תיקייה שמשנים. מעקב בקוד: שורה 11 מרכיבה תיקיית הדגמה בתוך נתיב הזמני של המערכת; שורה 12 עם remove_all מנקה כל ריצה קודמת; שורה 13 עם create_directories יוצרת אותה; שורה 14 מרכיבה notes.txt בתוכה; שורות 16-19 פותחות ofstream בסקופ פנימי, כותבות Dana ו-Noam, ו-RAII סוגר את הקובץ בסוגר הסוגר, מרוקן תוכן; שורות 20-23 פותחות מחדש עם ios::app ומוסיפות Maya; שורות 25-28 פותחות ifstream ולולאת getline מדפיסה Dana Noam Maya; שורה 29 סוגרת במפורש לפני מדידה; שורות 31-32 מדפיסות שם קובץ notes.txt במירכאות, סיומת .txt, ו-size=15, שלוש שורות שם ועוד שורה חדשה: 5 ועוד 5 ועוד 5; שורות 34-39 אוספות שמות ערכי תיקייה, ממיינות אותם, ומדפיסות notes.txt; שורה 41 עם remove_all מוחקת את התיקייה והתוכן; שורה 42 מדפיסה cleaned up."
    },
    code: `#include <filesystem>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;
namespace fs = std::filesystem;

int main() {
    fs::path dir = fs::temp_directory_path() / "code-compass-demo";
    fs::remove_all(dir);                   // start from a clean slate
    fs::create_directories(dir);
    fs::path notes = dir / "notes.txt";    // portable path composition

    {
        ofstream out(notes);
        out << "Dana\\nNoam\\n";
    } // RAII closes the file here
    {
        ofstream out(notes, ios::app);     // append mode
        out << "Maya\\n";
    }

    ifstream in(notes);
    string line;
    while (getline(in, line)) cout << line << " ";
    cout << "\\n";
    in.close();

    cout << notes.filename() << " " << notes.extension()
         << " size=" << fs::file_size(notes) << "\\n";

    vector<string> names;
    for (const auto& entry : fs::directory_iterator(dir))
        names.push_back(entry.path().filename().string());
    sort(names.begin(), names.end());
    for (const string& name : names) cout << name << " ";
    cout << "\\n";

    fs::remove_all(dir);
    cout << "cleaned up\\n";
}`,
    output: `Dana Noam Maya 
"notes.txt" ".txt" size=15
notes.txt 
cleaned up`
  },
  {
    langId: "python",
    title: { en: "Testing with pytest: fixtures and parametrize", he: "בדיקות עם pytest: fixtures ו-parametrize" },
    description: {
      en: "What it is. pytest is Python's popular testing framework: it discovers test functions by name, test_ prefix, and runs them with rich failure reports. A fixture is a reusable setup function marked @pytest.fixture, injected into tests by parameter name, with teardown after yield and scopes from function to session controlling how often it is built. parametrize runs one test over many cases. tmp_path is a built-in fixture giving an isolated temporary directory as a pathlib Path. monkeypatch safely replaces attributes and environment variables, undoing afterwards; capsys captures printed output. Why it exists. unittest-style classes bury simple tests in boilerplate, and plain assert gives useless failure messages. pytest rewrites assert statements so failures show the actual values compared, fixtures replace setUp inheritance with composition, and parametrization replaces copy-pasted test variants. How it works. When a test declares a parameter named account, pytest finds the fixture with that name, runs it, and passes the result; fixtures can depend on other fixtures the same way. Function-scoped fixtures rebuild per test, guaranteeing independence and order-freedom; session scope shares expensive setup. pytest.raises asserts an exception type and optionally matches its message. Mocking at boundaries with unittest.mock replaces external services; testing through public behavior keeps tests alive through refactoring, unlike tests coupled to internals. Coverage tools show untested lines, but the goal is confidence in behavior and edge cases, not a percentage. Language-specific point. Python's dynamic nature lets pytest inject fixtures by name and rewrite assertions at import time, conveniences statically typed frameworks achieve with annotations and code generation. Use / avoid. Name tests by scenario, keep them independent and fast, parametrize case tables, use tmp_path for files; avoid sleeping, network access and shared mutable state in tests, and avoid mocking the very code under test. Walkthrough: Line 1 imports pytest; Lines 4-11 define the BankAccount under test, withdraw raising ValueError when amount exceeds balance; Lines 14-16 define the account fixture returning a fresh BankAccount(100) for each test that asks for it; Lines 19-21 withdraw 30 and assert balance 70 with a plain assert that pytest reports richly on failure; Lines 24-27 use pytest.raises to assert withdrawing 150 raises ValueError matching insufficient, and that balance stayed 100; Lines 30-33 parametrize three amount and expected pairs, 10 to 90, 50 to 50, 100 to 0, each a separate test run with its own fresh fixture; Lines 36-39 use tmp_path to write and read back a file in isolation; Line 40 notes the run command pytest -q, and the output counts 6 passed: two plain tests, three parametrized rows, one file test.",
      he: "מה זה. pytest היא מסגרת הבדיקות הפופולרית של Python: היא מגלה פונקציות בדיקה לפי שם, קידומת test_, ומריצה אותן עם דוחות כשל עשירים. fixture היא פונקציית הכנה לשימוש חוזר מסומנת @pytest.fixture, מוזרקת לבדיקות לפי שם פרמטר, עם ניקוי אחרי yield וסקופים מפונקציה עד session ששולטים כמה פעמים היא נבנית. parametrize מריץ בדיקה אחת על מקרים רבים. tmp_path הוא fixture מובנה שנותן תיקייה זמנית מבודדת כ-Path של pathlib. monkeypatch מחליף בבטחה מאפיינים ומשתני סביבה, מבטל אחר כך; capsys לוכד פלט מודפס. למה זה קיים. מחלקות בסגנון unittest קוברות בדיקות פשוטות בקוד חוזר, ו-assert רגיל נותן הודעות כשל חסרות תועלת. pytest משכתב הצהרות assert כך שכשלים מראים את הערכים הממשיים שהושוו, fixtures מחליפים ירושת setUp בהרכבה, ופרמטריזציה מחליפה וריאנטי בדיקה מועתקים-מודבקים. איך זה עובד. כשבדיקה מצהירה על פרמטר בשם account, pytest מוצא את ה-fixture באותו שם, מריץ אותו, ומעביר את התוצאה; fixtures יכולים להיות תלויים ב-fixtures אחרים באותה דרך. fixtures בסקופ פונקציה נבנים מחדש לכל בדיקה, מבטיחים עצמאות וחופש סדר; סקופ session חולק הכנה יקרה. pytest.raises מאמת טיפוס חריגה ואופציונלית מתאים את הודעתה. מיקוי בגבולות עם unittest.mock מחליף שירותים חיצוניים; בדיקה דרך התנהגות ציבורית משאירה בדיקות בחיים דרך שכתוב, בניגוד לבדיקות צמודות לפנימיות. כלי כיסוי מראים שורות לא בדוקות, אבל המטרה היא ביטחון בהתנהגות ומקרי קצה, לא אחוז. הייחוד בשפה. הטבע הדינמי של Python מאפשר ל-pytest להזריק fixtures לפי שם ולשכתב אימותים בזמן ייבוא, נוחות שמסגרות מטויפסות סטטית משיגות בהערות ויצירת קוד. מתי כן ומתי לא. שמות בדיקות לפי תרחיש, שומרים אותן עצמאיות ומהירות, מפרמטרים טבלאות מקרים, tmp_path לקבצים; נמנעים משינה, מגישת רשת וממצב משותף משתנה בבדיקות, וממיקוי הקוד עצמו שנבדק. מעקב בקוד: שורה 1 מייבאת pytest; שורות 4-11 מגדירות את BankAccount שנבדק, withdraw זורק ValueError כשהסכום עולה על היתרה; שורות 14-16 מגדירות את fixture ה-account שמחזיר BankAccount(100) טרי לכל בדיקה שמבקשת אותו; שורות 19-21 מושכות 30 ומאמתות יתרה 70 עם assert רגיל ש-pytest מדווח בעשירות בכשל; שורות 24-27 משתמשות ב-pytest.raises כדי לאמת שמשיכת 150 זורקת ValueError שמתאים ל-insufficient, ושהיתרה נשארה 100; שורות 30-33 מפרמטרות שלושה זוגות סכום וצפוי, 10 ל-90, 50 ל-50, 100 ל-0, כל אחד ריצת בדיקה נפרדת עם fixture טרי משלו; שורות 36-39 משתמשות ב-tmp_path כדי לכתוב ולקרוא חזרה קובץ בבידוד; שורה 40 מציינת את פקודת ההרצה pytest -q, והפלט סופר 6 passed: שתי בדיקות רגילות, שלוש שורות פרמטריות, בדיקת קובץ אחת."
    },
    code: `import pytest


class BankAccount:
    def __init__(self, balance: int):
        self.balance = balance

    def withdraw(self, amount: int) -> None:
        if amount > self.balance:
            raise ValueError("insufficient funds")
        self.balance -= amount


@pytest.fixture
def account() -> BankAccount:
    return BankAccount(100)          # fresh fixture per test


def test_withdraw_reduces_balance(account):
    account.withdraw(30)
    assert account.balance == 70     # plain assert, rich report on failure


def test_withdraw_too_much_raises(account):
    with pytest.raises(ValueError, match="insufficient"):
        account.withdraw(150)
    assert account.balance == 100


@pytest.mark.parametrize("amount,expected", [(10, 90), (50, 50), (100, 0)])
def test_withdraw_amounts(account, amount, expected):
    account.withdraw(amount)
    assert account.balance == expected


def test_writes_file(tmp_path):
    target = tmp_path / "note.txt"   # isolated temp directory
    target.write_text("Dana", encoding="utf-8")
    assert target.read_text(encoding="utf-8") == "Dana"
# Run with: pytest -q`,
    output: `6 passed
(parametrize runs 3 times, once per case)`
  },
];
