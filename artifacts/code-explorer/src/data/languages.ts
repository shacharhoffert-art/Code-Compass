import type { Localized } from "./learning";

export type { Localized };

export interface Operation {
  id: string;
  category: string;
  name: string;
  description: Localized;
  code: string;
  output?: string;
  htmlPreview?: string;
  steps?: Localized[];
}

export interface Language {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: Localized;
  tagline: Localized;
  operations: Operation[];
}

export const CATEGORIES = [
  "Output",
  "Variables",
  "Loops",
  "Functions",
  "Conditionals",
  "Arrays",
  "Strings",
  "Classes",
  "Advanced"
];

export const languagesData: Language[] = [
  {
    id: "html",
    name: "HTML",
    color: "hsl(15, 80%, 52%)",
    icon: "SiHtml5",
    description: { en: "HTML is the markup language that builds the structure of every web page: what is a heading, a paragraph, a link and an image. It does not compute or style; CSS styles and JavaScript adds behavior. Without HTML the browser has no structure to display, and every site, even one built with modern tools, ends up as HTML. Learn it first because it is the foundation of all web development.", he: "HTML היא שפת הסימון שבונה את מבנה כל דף ברשת: מה כותרת, מה פסקה, מה קישור ומה תמונה. היא לא מחשבת ולא מעצבת; CSS מעצב ו-JavaScript מוסיף התנהגות. בלי HTML לדפדפן אין מבנה להציג, וכל אתר, גם כזה שנבנה בכלי מודרני, מגיע בסוף ל-HTML. לומדים אותה ראשונה כי היא הבסיס לכל פיתוח רשת." },
    tagline: { en: "The Structure of the Web", he: "מבנה הרשת" },
    operations: [
      {
        id: "output-basic",
        category: "Document Structure",
        name: "Basic Page",
        description: { en: "An HTML page is a text file that tells the browser what is on the page and what each part is: a heading, a paragraph, a link. HTML is not a programming language that computes things; it is a markup language, meaning you wrap text in tags such as <h1> to say what it is. Without this structure the browser would receive one lump of text, with no idea what is a heading, what the body is, or what language it is in, and screen readers and search engines could not understand the page. Every valid page starts with a DOCTYPE declaration, then an html element containing head (information about the page that is not displayed, such as the tab title and character encoding) and body (everything visible). HTML is unique because it is the only language browsers understand as structure, and every website is built from it. Use this skeleton for every page; never omit the DOCTYPE or head, or the browser may fall back to an old compatibility mode and interpret the page differently.", he: "דף HTML הוא קובץ טקסט שמתאר לדפדפן מה יש בדף ומה התפקיד של כל חלק: כותרת, פסקה, קישור. HTML אינה שפת תכנות שמחשבת דברים, אלא שפת סימון (markup): עוטפים טקסט בתגיות (tags) כמו <h1> כדי לומר מה הוא. בלי המבנה הזה הדפדפן היה מקבל גוש טקסט אחד, בלי לדעת מה כותרת, מה גוף הדף ואיזו שפה זו, וקוראי מסך ומנועי חיפוש לא היו מבינים את הדף. כל דף תקין מתחיל בהצהרת DOCTYPE, אחריה תגית html שמכילה שני חלקים: head עם מידע על הדף שאינו מוצג (כותרת בלשונית, קידוד תווים), ו-body עם כל מה שרואים. הייחוד של HTML: זו השפה היחידה שהדפדפן מבין כמבנה, וכל אתר בעולם בנוי ממנה, גם אם נוצר בכלי אחר. משתמשים במבנה הזה בכל דף, תמיד; לא כותבים דף בלי DOCTYPE או בלי head, כי הדפדפן עלול לעבור למצב תאימות ישן ולפרש את הדף אחרת." },
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello, World!</h1>
  <p>Welcome to HTML.</p>
</body>
</html>`,
        steps: [
          { en: "Line 1: <!DOCTYPE html> is a declaration, not a tag: 'this file is HTML5'. Without it the browser may use an old compatibility mode.", he: "שורה 1: <!DOCTYPE html> אינו תגית אלא הצהרה: 'הקובץ הזה הוא HTML5', הגרסה המודרנית. בלעדיה הדפדפן עלול לפרש את הדף במצב תאימות ישן." },
          { en: "Line 2: <html lang=\"en\"> wraps everything; lang declares the language so screen readers pronounce it correctly.", he: "שורה 2: <html lang=\"en\"> היא התגית החיצונית שעוטפת הכול. התכונה lang אומרת שהשפה אנגלית, וזה עוזר לקוראי מסך לבחור הגייה נכונה." },
          { en: "Line 3: <head> opens the part that describes the page instead of being displayed.", he: "שורה 3: <head> פותח את החלק שאינו מוצג בדף עצמו, אלא מתאר אותו." },
          { en: "Line 4: <meta charset=\"UTF-8\"> sets the character encoding; without it Hebrew letters can turn into question marks.", he: "שורה 4: <meta charset=\"UTF-8\"> אומר שהטקסט מקודד ב-UTF-8, הקידוד שתומך בעברית ובכל שפה. בלעדיו אותיות עבריות עלולות להופיע כסימני שאלה." },
          { en: "Line 5: <title> is the text in the browser tab and search results, not inside the page.", he: "שורה 5: <title> הוא הטקסט שמופיע בלשונית הדפדפן ובתוצאות חיפוש, לא בתוך הדף." },
          { en: "Line 6: </head> closes the description part; tags must close in reverse order of opening.", he: "שורה 6: </head> סוגר את חלק התיאור. כל תגית שנפתחת חייבת להיסגר, בסדר הפוך לפתיחה." },
          { en: "Line 7: <body> opens everything the user sees.", he: "שורה 7: <body> פותח את כל מה שהמשתמש רואה." },
          { en: "Line 8: <h1> is the main heading; a normal page has exactly one, like an article title.", he: "שורה 8: <h1>Hello, World!</h1> היא הכותרת הראשית, הגדולה ביותר. בדף רגיל יש h1 אחד, כמו כותרת של מאמר." },
          { en: "Line 9: <p> is an ordinary paragraph under the heading.", he: "שורה 9: <p>Welcome to HTML.</p> היא פסקה רגילה מתחת לכותרת." },
          { en: "Lines 10-11: </body> and </html> close the body and the document, leaving a big heading above a paragraph.", he: "שורות 10-11: </body> ואז </html> סוגרים את הגוף ואת כל המסמך. התוצאה: כותרת גדולה ומתחתיה פסקה." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:sans-serif;padding:20px;background:#fff;color:#222}h1{color:#e34c26}</style></head><body><h1>Hello, World!</h1><p>Welcome to HTML.</p></body></html>`
      },
      {
        id: "var-headings",
        category: "Text & Headings",
        name: "Headings & Text",
        description: { en: "Headings and text elements tell the browser, screen readers and Google what matters most. A tag such as <h1> wraps text and defines its role. There are six heading levels, h1 the largest and most important down to h6, like chapters and sub-chapters in a book. Without headings all text looks the same, screen-reader users cannot jump between sections, and search engines cannot tell what the page is about. <p> is a paragraph, <strong> marks important text (shown bold), <em> marks spoken emphasis (shown italic), and <span> is a neutral wrapper for part of a sentence when only that part needs styling. In HTML you choose a tag by meaning, not size; size is changed later with CSS, the styling language. Use one h1 for the main title and descend in order; do not jump from h1 to h3 just for the size, and do not use a heading to bold a sentence inside a paragraph.", he: "כותרות וטקסט הם הדרך לומר לדפדפן, לקורא המסך ולגוגל מה חשוב ומה פחות. תגית (tag) היא סימון כמו <h1> שעוטף טקסט ומגדיר את תפקידו. יש שש רמות כותרת, h1 הגדולה והחשובה ביותר ועד h6 הקטנה ביותר, כמו פרקים ותתי-פרקים בספר. בלי כותרות, כל הטקסט נראה אותו דבר, מי שמנווט עם קורא מסך לא יכול לקפוץ בין חלקים, ומנוע חיפוש לא יודע על מה הדף. <p> היא פסקה, <strong> מסמן טקסט חשוב (מוצג מודגש), <em> מסמן הדגשה בקול (מוצג נטוי), ו-<span> הוא עטיפה ניטרלית לחלק ממשפט כשצריך לצבוע רק אותו. הייחוד ב-HTML: בוחרים תגית לפי המשמעות, לא לפי הגודל; את הגודל משנים אחר כך ב-CSS, שפת העיצוב. משתמשים ב-h1 פעם אחת לכותרת הראשית ויורדים בסדר; לא קופצים מ-h1 ל-h3 רק כי הגודל מתאים, ולא משתמשים בכותרת כדי להדגיש משפט באמצע פסקה." },
        code: `<h1>Heading 1 (largest)</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<p>A regular paragraph of text.</p>
<strong>Bold text</strong>
<em>Italic text</em>
<span>Inline span element</span>`,
        steps: [
          { en: "Line 1: <h1> is the main, largest heading.", he: "שורה 1: <h1>Heading 1 (largest)</h1> הכותרת הראשית והגדולה ביותר." },
          { en: "Line 2: <h2> is a sub-heading for a topic inside the page.", he: "שורה 2: <h2> כותרת משנה, קטנה מ-h1, לנושא בתוך הדף." },
          { en: "Line 3: <h3> is a third level inside an h2, forming a logical outline.", he: "שורה 3: <h3> רמה שלישית, תת-נושא בתוך h2. הסדר h1, h2, h3 יוצר תוכן עניינים הגיוני." },
          { en: "Line 4: <p> is a regular paragraph; the browser adds space around it automatically.", he: "שורה 4: <p> פסקת טקסט רגילה; הדפדפן מוסיף רווח מעליה ומתחתיה אוטומטית." },
          { en: "Line 5: <strong> marks importance and renders bold.", he: "שורה 5: <strong>Bold text</strong> מסמן חשיבות ומוצג מודגש." },
          { en: "Line 6: <em> marks emphasis and renders italic.", he: "שורה 6: <em>Italic text</em> מסמן הדגשה ומוצג בכתב נטוי." },
          { en: "Line 7: <span> changes nothing visually by itself; it only marks a piece of text for CSS styling.", he: "שורה 7: <span> אינו משנה כלום במראה לבדו; הוא רק מסמן קטע כדי שאפשר יהיה לעצב אותו ב-CSS." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px;color:#222}h1,h2,h3{margin:4px 0}</style></head><body><h1>Heading 1 (largest)</h1><h2>Heading 2</h2><h3>Heading 3</h3><p>A regular paragraph of text.</p><strong>Bold text</strong> &nbsp; <em>Italic text</em> &nbsp; <span>Inline span element</span></body></html>`
      },
      {
        id: "loop-lists",
        category: "Lists",
        name: "Lists",
        description: { en: "A list is a group of items of the same kind: ingredients, recipe steps, menu links. HTML has two main lists: <ul>, an unordered list shown with bullets when order does not matter, and <ol>, an ordered list shown with numbers when order does matter, like instructions. Each item sits in an <li> tag inside the list. Without lists you would type dashes by hand, the browser would not know the items form a group, a screen reader could not announce 'list of 3 items', and inserting an item would mean renumbering manually. In an <ol> the browser numbers items itself, so adding or removing one fixes the numbers. In HTML a list is meaningful structure, not just appearance; CSS can remove the bullets and it is still a list. Use <ul> for menus and ingredients and <ol> for steps; do not use a list just to get indentation.", he: "רשימה היא קבוצת פריטים מאותו סוג: מצרכים, שלבים במתכון, קישורים בתפריט. ב-HTML יש שתי רשימות עיקריות: <ul> לרשימה לא ממוספרת, כשהסדר לא חשוב והפריטים מסומנים בנקודות, ו-<ol> לרשימה ממוספרת, כשהסדר כן חשוב, כמו הוראות הכנה. כל פריט נמצא בתגית <li> בתוך הרשימה. בלי רשימות היינו כותבים כל פריט בשורה עם מקף ידני, ואז הדפדפן לא יודע שזה מקבץ, קורא מסך לא יכול להכריז 'רשימה של 3 פריטים', והוספת פריט באמצע הייתה דורשת מספור מחדש ביד. ב-ol הדפדפן ממספר לבד, אז מוסיפים או מוחקים פריט והמספרים מסתדרים. הייחוד ב-HTML: הרשימה היא מבנה משמעותי, לא רק מראה; ב-CSS אפשר להסיר את הנקודות ועדיין זו רשימה. משתמשים ב-ul לתפריטים ולמצרכים וב-ol לשלבים; לא משתמשים ברשימה רק כדי לקבל הזחה יפה." },
        code: `<!-- Unordered list -->
<ul>
  <li>Python</li>
  <li>JavaScript</li>
  <li>Java</li>
</ul>

<!-- Ordered list -->
<ol>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item</li>
</ol>`,
        steps: [
          { en: "Line 1: <!-- ... --> is a comment for the programmer; the browser ignores it.", he: "שורה 1: <!-- Unordered list --> היא הערה: טקסט למתכנת בלבד, הדפדפן מתעלם ממנו ולא מציג אותו." },
          { en: "Line 2: <ul> opens an unordered list.", he: "שורה 2: <ul> פותח רשימה לא ממוספרת (unordered list)." },
          { en: "Lines 3-5: three <li> items, each shown with a bullet.", he: "שורות 3-5: שלושה פריטי <li>: Python, JavaScript, Java. כל אחד יוצג עם נקודה לפניו." },
          { en: "Line 6: </ul> closes the first list.", he: "שורה 6: </ul> סוגר את הרשימה הראשונה." },
          { en: "Line 8: another comment introducing the numbered list.", he: "שורה 8: הערה נוספת שמסבירה שהרשימה הבאה ממוספרת." },
          { en: "Line 9: <ol> opens an ordered list.", he: "שורה 9: <ol> פותח רשימה ממוספרת (ordered list)." },
          { en: "Lines 10-12: three <li> items the browser numbers 1, 2, 3 by itself; inserting one renumbers automatically.", he: "שורות 10-12: שלושה פריטי <li> שהדפדפן ממספר בעצמו 1, 2, 3. אם נוסיף פריט באמצע, המספור יתעדכן לבד." },
          { en: "Line 13: </ol> closes the ordered list.", he: "שורה 13: </ol> סוגר את הרשימה הממוספרת." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px;color:#222}</style></head><body><ul><li>Python</li><li>JavaScript</li><li>Java</li></ul><ol><li>First item</li><li>Second item</li><li>Third item</li></ol></body></html>`
      },
      {
        id: "func-links",
        category: "Links & Media",
        name: "Links & Images",
        description: { en: "A link is what turns pages into a web: clicking it moves to another page. The <a> tag creates a link, its href attribute holds the destination address, and the text between the tags is what you see and click. An image enters the page with <img>: src is the image file address, and alt is alternative text describing the image for people who cannot see it or when it fails to load. Without links every page would be an island, and without alt an image is an empty hole for a screen reader. target=\"_blank\" opens the link in a new tab, and rel=\"noopener noreferrer\" is a security guard preventing the new page from controlling the original tab. In HTML, <img> has no closing tag and no content, because the image itself comes from an external file. Use links for navigation and images for illustration; avoid 'click here' as link text because the destination is unclear, and never omit alt.", he: "קישור הוא מה שהופך דפים לרשת: לחיצה עליו מעבירה לדף אחר. תגית <a> יוצרת קישור, והתכונה href (כתובת היעד) אומרת לאן ללכת, והטקסט בין התגיות הוא מה שרואים ולוחצים. תמונה נכנסת לדף עם תגית <img>: התכונה src היא כתובת קובץ התמונה, ו-alt הוא טקסט חלופי שמתאר את התמונה למי שלא רואה אותה או כשהתמונה לא נטענת. בלי קישורים כל דף היה אי בודד, ובלי alt תמונה היא חור ריק לקורא מסך. target=\"_blank\" פותח את הקישור בלשונית חדשה, ו-rel=\"noopener noreferrer\" הוא הגנת אבטחה שמונעת מהדף החדש לשלוט בלשונית המקורית. הייחוד ב-HTML: <img> היא תגית בלי סגירה ובלי תוכן, כי התמונה עצמה מגיעה מקובץ חיצוני. משתמשים בקישור למעבר בין דפים ובתמונה להמחשה; לא משתמשים ב'לחץ כאן' כטקסט קישור כי לא ברור לאן זה מוביל, ולא משמיטים alt." },
        code: `<!-- Link -->
<a href="https://example.com">Visit Example</a>

<!-- Link opens new tab -->
<a href="https://google.com" target="_blank" rel="noopener noreferrer">
  Open Google
</a>

<!-- Image -->
<img src="https://picsum.photos/200/100"
     alt="Random image"
     width="200">`,
        steps: [
          { en: "Line 1: a comment marking the link part.", he: "שורה 1: הערה שמסמנת שהחלק הבא הוא קישור." },
          { en: "Line 2: a link to the href address showing 'Visit Example', opening in the same tab.", he: "שורה 2: <a href=\"https://example.com\">Visit Example</a> קישור לכתובת שב-href, עם הטקסט Visit Example. לחיצה עוברת לאותו אתר באותה לשונית." },
          { en: "Lines 5-7: a second link with target=\"_blank\" for a new tab and rel for security; its text is on line 6.", he: "שורות 5-7: קישור שני עם target=\"_blank\" שנפתח בלשונית חדשה, ו-rel=\"noopener noreferrer\" שמגן על הלשונית המקורית. הטקסט Open Google נמצא בשורה 6." },
          { en: "Lines 10-12: <img> with src, alt text, and width 200 pixels; no closing tag because it holds no content.", he: "שורות 10-12: <img> עם src לכתובת התמונה, alt=\"Random image\" כטקסט חלופי, ו-width=\"200\" שקובע רוחב 200 פיקסלים. אין תגית סגירה כי אין תוכן בפנים." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}a{color:#e34c26;display:block;margin:4px 0}</style></head><body><a href="#">Visit Example</a><a href="#">Open Google (new tab)</a><br><img src="https://picsum.photos/200/100" alt="Random image" width="200"></body></html>`
      },
      {
        id: "cond-table",
        category: "Tables & Data",
        name: "Tables",
        description: { en: "A table shows data that has rows and columns, like a spreadsheet: each row is one record and each column is one kind of information. In HTML a table is built from tags: <table> wraps everything, <thead> is the header part, <tbody> is the data body, <tr> is a row, <th> is a header cell and <td> is a regular data cell. Without a table you would align data with spaces and dashes, columns would break on other screens, and a screen reader would not know which header belongs to which cell. When a header cell is marked <th>, a screen reader can announce 'Year: 1991' instead of a bare number. In HTML a table is a data structure, not a layout tool; using tables to arrange a whole page is now considered wrong. Use tables for price lists, schedules or comparisons; do not use them to place a menu beside content, that is what CSS is for.", he: "טבלה מציגה נתונים שיש להם שורות ועמודות, כמו גיליון אקסל: כל שורה היא רשומה אחת וכל עמודה היא סוג מידע. ב-HTML בונים טבלה מתגיות: <table> עוטפת הכול, <thead> הוא חלק הכותרות, <tbody> הוא גוף הנתונים, <tr> היא שורה, <th> היא תא כותרת ו-<td> הוא תא נתון רגיל. בלי טבלה היינו מסדרים נתונים ברווחים ובמקפים, והעמודות היו מתבלגנות בכל מסך אחר, וקורא מסך לא היה יודע איזו כותרת שייכת לאיזה תא. כשתא כותרת מסומן כ-th, קורא מסך יכול להכריז 'Year: 1991' במקום רק מספר בודד. הייחוד ב-HTML: הטבלה היא מבנה נתונים, לא כלי לעיצוב מיקום; פעם השתמשו בטבלאות כדי לסדר דף שלם וזה נחשב היום שגוי. משתמשים בטבלה למחירון, לוח זמנים או השוואה; לא משתמשים בה כדי למקם תפריט ליד תוכן, בשביל זה יש CSS." },
        code: `<table border="1">
  <thead>
    <tr>
      <th>Name</th>
      <th>Language</th>
      <th>Year</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Python</td>
      <td>Guido van Rossum</td>
      <td>1991</td>
    </tr>
    <tr>
      <td>JavaScript</td>
      <td>Brendan Eich</td>
      <td>1995</td>
    </tr>
  </tbody>
</table>`,
        steps: [
          { en: "Line 1: <table border=\"1\"> opens the table with a simple visible border.", he: "שורה 1: <table border=\"1\"> פותח טבלה; border=\"1\" מוסיף גבול פשוט כדי לראות את התאים." },
          { en: "Line 2: <thead> opens the header section.", he: "שורה 2: <thead> פותח את חלק הכותרות של הטבלה." },
          { en: "Line 3: <tr> opens the header row.", he: "שורה 3: <tr> פותח את שורת הכותרות." },
          { en: "Lines 4-6: three <th> header cells: Name, Language, Year. Note the second column says Language but holds creator names, a mismatch in the example itself.", he: "שורות 4-6: שלושה תאי כותרת <th>: Name, Language, Year. שימו לב שהעמודה השנייה נקראת Language אבל הנתונים מתחתיה הם שמות היוצרים, זו אי-התאמה בדוגמה עצמה." },
          { en: "Lines 7-8: </tr> and </thead> close the header row and section.", he: "שורות 7-8: </tr> סוגר את שורת הכותרות ו-</thead> סוגר את חלק הכותרות." },
          { en: "Line 9: <tbody> opens the data body.", he: "שורה 9: <tbody> פותח את גוף הנתונים." },
          { en: "Lines 10-14: first data row: Python, Guido van Rossum, 1991, each in its own <td>.", he: "שורות 10-14: שורת נתונים ראשונה: Python, Guido van Rossum, 1991, כל ערך בתא <td> משלו." },
          { en: "Lines 15-19: second data row: JavaScript, Brendan Eich, 1995.", he: "שורות 15-19: שורת נתונים שנייה: JavaScript, Brendan Eich, 1995." },
          { en: "Lines 20-21: </tbody> and </table> close the body and the table.", he: "שורות 20-21: </tbody> ו-</table> סוגרים את הגוף ואת הטבלה." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:8px;text-align:left}th{background:#e34c26;color:#fff}</style></head><body><table><thead><tr><th>Name</th><th>Creator</th><th>Year</th></tr></thead><tbody><tr><td>Python</td><td>Guido van Rossum</td><td>1991</td></tr><tr><td>JavaScript</td><td>Brendan Eich</td><td>1995</td></tr></tbody></table></body></html>`
      },
      {
        id: "arr-form",
        category: "Forms",
        name: "Forms",
        description: { en: "A form is how a page receives information from the user: a name, an email, a choice. The <form> tag wraps all fields, action says where to send the data on submit, and method=\"post\" sends it in the request body rather than in the page address. An input field is <input>, and its type decides the kind: text for free text, email for an address with built-in validity checking, checkbox for a tick box. <label> is the field's caption, connected to the field by for pointing at the field's id, so clicking the label focuses the field and a screen reader announces its name. <select> is a dropdown with <option> choices, and <button type=\"submit\"> sends the form. Without a form a page only displays information; nobody could sign up, log in or search. In HTML much behavior comes free from the browser: type=\"email\" rejects an address without @ with zero code. Use a form whenever you need user input; do not use placeholder instead of a label, because it disappears once typing starts.", he: "טופס (form) הוא הדרך שבה דף מקבל מידע מהמשתמש: שם, אימייל, בחירה. תגית <form> עוטפת את כל השדות, התכונה action אומרת לאיזו כתובת לשלוח את הנתונים כשלוחצים שליחה, ו-method=\"post\" אומרת לשלוח אותם בגוף הבקשה ולא בכתובת הדף. שדה קלט הוא <input>, והתכונה type קובעת איזה סוג: text לטקסט חופשי, email לאימייל עם בדיקת תקינות מובנית, checkbox לתיבת סימון. <label> היא התווית של השדה, ומחברים אותה לשדה עם for שמצביע על ה-id של השדה, כדי שלחיצה על התווית תשים את הסמן בשדה וקורא מסך יקרא את שם השדה. <select> היא רשימה נפתחת עם אפשרויות <option>, ו-<button type=\"submit\"> שולח את הטופס. בלי טופס הדף רק מציג מידע ואי אפשר להירשם, להתחבר או לחפש. הייחוד ב-HTML: הרבה התנהגות מגיעה חינם מהדפדפן, למשל type=\"email\" דוחה כתובת בלי @ בלי שורת קוד אחת. משתמשים בטופס כשצריך קלט מהמשתמש; לא משתמשים ב-placeholder במקום label, כי הוא נעלם כשמתחילים להקליד." },
        code: `<form action="/submit" method="post">
  <label for="name">Name:</label>
  <input type="text" id="name"
         placeholder="Your name">

  <label for="email">Email:</label>
  <input type="email" id="email"
         placeholder="your@email.com">

  <label>
    <input type="checkbox"> Subscribe
  </label>

  <select>
    <option>Python</option>
    <option>JavaScript</option>
  </select>

  <button type="submit">Submit</button>
</form>`,
        steps: [
          { en: "Line 1: <form action=\"/submit\" method=\"post\"> opens a form that posts data to /submit.", he: "שורה 1: <form action=\"/submit\" method=\"post\"> פותח טופס שישלח את הנתונים לכתובת /submit בשיטת post." },
          { en: "Line 2: a label connected to the field whose id is name.", he: "שורה 2: <label for=\"name\">Name:</label> תווית שמחוברת לשדה עם id=\"name\"." },
          { en: "Lines 3-4: a text field with id name and a placeholder hint that disappears while typing.", he: "שורות 3-4: שדה טקסט עם id=\"name\" ו-placeholder, טקסט רמז אפור שנעלם בהקלדה." },
          { en: "Line 6: the label for the email field.", he: "שורה 6: תווית לשדה האימייל, מחוברת ל-id=\"email\"." },
          { en: "Lines 7-8: an email field; the browser itself checks for @ and a valid shape before submitting.", he: "שורות 7-8: שדה type=\"email\"; הדפדפן יבדוק לבד שיש @ ומבנה תקין לפני שליחה." },
          { en: "Lines 10-12: a label wrapping a checkbox and the text Subscribe, which connects them without for and id.", he: "שורות 10-12: תווית שעוטפת checkbox והטקסט Subscribe; עטיפה כזו מחברת תווית לשדה בלי for ו-id." },
          { en: "Lines 14-17: a <select> dropdown with Python and JavaScript options.", he: "שורות 14-17: <select> רשימה נפתחת עם שתי אפשרויות, Python ו-JavaScript; המשתמש בוחר אחת." },
          { en: "Line 19: the submit button sends the whole form to the action address.", he: "שורה 19: <button type=\"submit\">Submit</button> כפתור ששולח את כל הטופס לכתובת שב-action." },
          { en: "Line 20: </form> closes the form.", he: "שורה 20: </form> סוגר את הטופס." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:8px 0 4px;font-weight:600}input,select{display:block;padding:6px 10px;border:1px solid #ccc;border-radius:4px;margin-bottom:8px;width:200px}button{background:#e34c26;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer}</style></head><body><form><label>Name:</label><input type="text" placeholder="Your name"><label>Email:</label><input type="email" placeholder="your@email.com"><label><input type="checkbox"> Subscribe</label><select><option>Python</option><option>JavaScript</option></select><button type="submit">Submit</button></form></body></html>`
      },
      {
        id: "class-semantic",
        category: "Semantic Structure & Accessibility",
        name: "Semantic Elements",
        description: { en: "Semantic tags are tags whose name says what a part of the page is for: <header> is the top of the page, <nav> is a navigation menu, <main> is the primary content, <article> is a self-contained piece, <aside> is side content and <footer> is the page bottom. Semantic means 'carrying meaning'. The old alternative was <div> for everything: a div is a neutral box with no meaning, so only the author knows what each box is, a screen reader cannot jump straight to the main content, and Google struggles to tell what matters. With semantic tags the structure is clear to every reader, including machines. In HTML5 these tags do not change appearance by themselves; they are pure meaning, and CSS decides the look. Use them for the overall structure of every page; do not wrap every sentence in an article, and never put two main elements on one page.", he: "תגיות סמנטיות הן תגיות ששמן אומר מה תפקיד החלק בדף: <header> הוא ראש הדף, <nav> הוא תפריט ניווט, <main> הוא התוכן העיקרי, <article> הוא מאמר עצמאי, <aside> הוא תוכן צדדי ו-<footer> הוא תחתית הדף. סמנטי פירושו 'בעל משמעות'. האלטרנטיבה הישנה הייתה להשתמש ב-<div> לכל דבר: div הוא קופסה ניטרלית בלי משמעות, ואז רק מי שכתב את הקוד יודע מה כל קופסה, קורא מסך לא יכול לקפוץ ישר לתוכן העיקרי, וגוגל מתקשה להבין מה חשוב בדף. עם תגיות סמנטיות המבנה ברור לכל מי שקורא את הקוד, גם למכונה. הייחוד ב-HTML5: התגיות האלה לא משנות מראה בעצמן, הן רק משמעות; את המראה קובע CSS. משתמשים בהן למבנה הכללי של כל דף; לא עוטפים כל משפט ב-article, ולא שמים שני main באותו דף." },
        code: `<header>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <article>
    <h2>Article Title</h2>
    <p>Article content here.</p>
  </article>

  <aside>
    <p>Related links...</p>
  </aside>
</main>

<footer>
  <p>&copy; 2025 My Website</p>
</footer>`,
        steps: [
          { en: "Line 1: <header> opens the page top with logo and menu.", he: "שורה 1: <header> פותח את ראש הדף, האזור עם הלוגו והתפריט." },
          { en: "Lines 2-5: <nav> holds two links, Home and About.", he: "שורות 2-5: <nav> תפריט ניווט עם שני קישורים, Home לדף הבית ו-About לדף אודות." },
          { en: "Line 6: </header> closes the page top.", he: "שורה 6: </header> סוגר את ראש הדף." },
          { en: "Line 8: <main> opens the primary content unique to this page.", he: "שורה 8: <main> פותח את התוכן העיקרי, החלק הייחודי לדף הזה." },
          { en: "Lines 9-12: an <article> with an h2 title and a paragraph, understandable on its own.", he: "שורות 9-12: <article> עם כותרת h2 ופסקה; מאמר שאפשר להבין גם לבד, מחוץ לדף." },
          { en: "Lines 14-16: <aside> is related side content such as extra links.", he: "שורות 14-16: <aside> תוכן צדדי קשור, כמו קישורים נוספים, לא חלק מהמאמר." },
          { en: "Line 17: </main> closes the main content.", he: "שורה 17: </main> סוגר את התוכן העיקרי." },
          { en: "Lines 19-21: <footer> with &copy;, a special code displaying the © symbol, and the year 2025.", he: "שורות 19-21: <footer> תחתית הדף עם &copy;, קוד מיוחד שמציג את סימן זכויות היוצרים ©, והשנה 2025." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:0;margin:0;font-size:14px}header{background:#e34c26;color:#fff;padding:10px 16px}nav a{color:#fff;margin-right:12px;text-decoration:none}main{display:flex;gap:12px;padding:12px}article{flex:1;background:#f9f9f9;padding:12px;border-radius:4px}aside{width:120px;background:#eee;padding:12px;border-radius:4px}footer{background:#333;color:#fff;padding:10px 16px;text-align:center;font-size:12px}</style></head><body><header><nav><a href="#">Home</a><a href="#">About</a></nav></header><main><article><h2 style="margin:0 0 8px">Article Title</h2><p>Article content here.</p></article><aside><p>Related links...</p></aside></main><footer><p>© 2025 My Website</p></footer></body></html>`
      },
      {
        id: "advanced-styled",
        category: "Styling Hooks",
        name: "HTML + Inline CSS Card",
        description: { en: "A styled card shows how HTML and CSS work together: HTML builds the structure, what the card contains, and CSS, the styling language, decides colors, spacing and shape. A CSS rule has a selector choosing which elements to style, for example .card selects every element with class=\"card\", plus declarations such as color: white. A class is a label stuck on an element so it can be styled, and the same label can go on many elements. Without CSS the page would be black text on white with no visual structure, and without classes every element would need styling one by one. Here the CSS sits in a <style> tag in the head of the same file, handy for a small example; on a real site CSS lives in a separate file shared by all pages. The same HTML can look completely different just by swapping the CSS. Use such a card for product or post lists; do not repeat inline style attributes when the same design repeats.", he: "כרטיס מעוצב מראה איך HTML ו-CSS עובדים יחד: HTML בונה את המבנה, מה יש בכרטיס, ו-CSS, שפת העיצוב, קובעת צבעים, מרווחים וצורה. כלל CSS מורכב מבורר (selector) שבוחר אילו אלמנטים לעצב, למשל .card בוחר כל אלמנט עם class=\"card\", ומהצהרות כמו color: white. class היא תווית שמדביקים על אלמנט כדי לעצב אותו, ואפשר להשתמש באותה תווית על הרבה אלמנטים. בלי CSS הדף היה טקסט שחור על לבן בלי מבנה חזותי, ובלי class היינו צריכים לעצב כל אלמנט בנפרד. כאן ה-CSS נמצא בתוך תגית <style> ב-head של אותו קובץ, מה שנוח לדוגמה קטנה; באתר אמיתי שמים CSS בקובץ נפרד כדי שכל הדפים יחלקו אותו. הייחוד: אותו HTML יכול להיראות אחרת לגמרי רק מהחלפת CSS. משתמשים בכרטיס כזה לרשימת מוצרים או פוסטים; לא כותבים עיצוב בתוך כל אלמנט בנפרד עם style כשהעיצוב חוזר על עצמו." },
        code: `<!DOCTYPE html>
<html>
<head>
  <style>
    .card {
      width: 280px;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      font-family: sans-serif;
    }
    .card-header {
      background: #e34c26;
      color: white;
      padding: 16px;
    }
    .card-body {
      padding: 16px;
      background: white;
    }
    .badge {
      display: inline-block;
      background: #fff3;
      border-radius: 999px;
      padding: 2px 10px;
      font-size: 12px;
    }
    button {
      background: #e34c26;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      width: 100%;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="card-header">
      <h3 style="margin:0">HTML Card</h3>
      <span class="badge">Web</span>
    </div>
    <div class="card-body">
      <p>Build any layout with HTML + CSS.</p>
      <button>Learn More</button>
    </div>
  </div>
</body>
</html>`,
        steps: [
          { en: "Lines 1-3: the usual HTML start: DOCTYPE, html and head.", he: "שורות 1-3: תחילת מסמך HTML רגילה: הצהרת DOCTYPE, תגית html ו-head." },
          { en: "Line 4: <style> opens a CSS block in the head; everything inside is styling rules.", he: "שורה 4: <style> פותח בלוק CSS בתוך ה-head; כל מה שבפנים הוא כללי עיצוב, לא תוכן." },
          { en: "Line 5: .card opens a rule for elements with class card; the dot means class.", he: "שורה 5: .card { פותח כלל שיחול על כל אלמנט עם class=\"card\". הנקודה לפני השם אומרת 'class'." },
          { en: "Line 6: width: 280px fixes the card width.", he: "שורה 6: width: 280px קובע רוחב קבוע של 280 פיקסלים לכרטיס." },
          { en: "Line 7: border-radius: 12px rounds the corners.", he: "שורה 7: border-radius: 12px מעגל את פינות הכרטיס." },
          { en: "Line 8: overflow: hidden clips content at the rounded corners.", he: "שורה 8: overflow: hidden חותך כל תוכן שגולש מחוץ לפינות המעוגלות, כדי שהראש הצבעוני לא יצא החוצה." },
          { en: "Line 9: box-shadow adds a soft shadow so the card looks lifted.", he: "שורה 9: box-shadow מוסיף צל רך מתחת לכרטיס, כך שהוא נראה מרחף מעל הדף." },
          { en: "Line 10: font-family: sans-serif picks a clean font.", he: "שורה 10: font-family: sans-serif בוחר גופן נקי בלי קישוטים בקצוות האותיות." },
          { en: "Lines 12-16: .card-header paints the header orange-red with white text and 16px inner padding.", he: "שורות 12-16: .card-header צובע את ראש הכרטיס באדום-כתום #e34c26, טקסט לבן וריפוד פנימי padding של 16 פיקסלים מכל צד." },
          { en: "Lines 17-20: .card-body gives the body padding and a white background.", he: "שורות 17-20: .card-body נותן לגוף הכרטיס ריפוד ורקע לבן." },
          { en: "Lines 21-27: .badge makes a pill label: inline-block allows padding in a line, a huge radius rounds it fully, and #fff3 is semi-transparent white.", he: "שורות 21-27: .badge מעצב תווית קטנה בצורת גלולה: display: inline-block מאפשר ריפוד וגודל בתוך שורה, border-radius: 999px מעגל לגמרי, ו-background: #fff3 הוא לבן שקוף למחצה." },
          { en: "Lines 28-36: button styles every button: red background, no border, rounded corners, a hand cursor, and full width.", he: "שורות 28-36: button מעצב כל כפתור: רקע אדום, בלי גבול, פינות מעוגלות, cursor: pointer מציג יד במעבר עכבר, ו-width: 100% מותח אותו לרוחב המלא של הכרטיס." },
          { en: "Lines 37-40: </style> and </head> close, and <body> opens the visible part.", he: "שורות 37-40: </style> ו-</head> סוגרים את העיצוב ואת ה-head, ו-<body> פותח את מה שרואים." },
          { en: "Line 41: the outer card box, a neutral div connected to the .card rule by its class.", he: "שורה 41: <div class=\"card\"> הקופסה החיצונית של הכרטיס; div היא קופסה ניטרלית וה-class מחבר אותה לכלל .card." },
          { en: "Lines 42-45: the card header with an h3 whose margin is zeroed, plus a badge saying Web.", he: "שורות 42-45: ראש הכרטיס עם כותרת h3 שה-margin שלה אופס כדי שלא יהיה רווח מיותר, ותווית badge עם הטקסט Web." },
          { en: "Lines 46-49: the card body with a paragraph and a Learn More button.", he: "שורות 46-49: גוף הכרטיס עם פסקת הסבר וכפתור Learn More." },
          { en: "Lines 50-51: </body> and </html> close the page, leaving a card with a colored header, badge, text and a full-width button.", he: "שורות 50-51: </body> ו-</html> סוגרים את הדף. התוצאה: כרטיס עם ראש צבעוני, תווית, טקסט וכפתור מלא רוחב." }
        ],
        htmlPreview: `<!DOCTYPE html><html><head><style>.card{width:260px;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.15);font-family:sans-serif}.card-header{background:#e34c26;color:white;padding:16px}.card-body{padding:16px;background:white}.badge{display:inline-block;background:rgba(255,255,255,0.3);border-radius:999px;padding:2px 10px;font-size:12px}button{background:#e34c26;color:white;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;width:100%;margin-top:8px}</style></head><body style="padding:20px;background:#f5f5f5"><div class="card"><div class="card-header"><h3 style="margin:0 0 6px">HTML Card</h3><span class="badge">Web</span></div><div class="card-body"><p style="margin:0 0 12px">Build any layout with HTML + CSS.</p><button>Learn More</button></div></div></body></html>`
      }
    ]
  },
  {
    id: "python",
    name: "Python",
    color: "hsl(207, 44%, 49%)",
    icon: "SiPython",
    description: { en: "Python is a general-purpose language that reads almost like English, making it excellent for beginners and for automation, scripts that perform repetitive tasks. An interpreter runs it line by line with no prior compilation. It is strong in data, AI, websites and tools, but slower than C++ for heavy work. Learn it when you need fast results and readable code.", he: "Python היא שפת תכנות כללית שנקראת כמעט כמו אנגלית, ולכן מצוינת להתחלה ולאוטומציה, סקריפטים שמבצעים משימות חוזרות. מפרש מריץ אותה שורה שורה בלי הידור מראש. היא חזקה בנתונים, בינה מלאכותית, אתרים וכלים, אבל איטית יחסית מ-C++ למשימות כבדות. לומדים אותה כשצריך תוצאה מהירה וקוד קריא." },
    tagline: { en: "Readable. Versatile. Powerful.", he: "קריאה. רב־תכליתית. חזקה." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: { en: "print displays information on screen in the console, the window where a program's text output appears. A program with no output is a black box: it runs, but you cannot see what it computed or where it went wrong. print takes values, prints them, and moves to a new line automatically. An f-string is a string starting with f that lets you embed values in curly braces, such as {name}. Without it you would join text and variables with plus signs and convert numbers to text by hand, which is clumsy and error-prone. In Python print is an ordinary function: pass several values, change the separator with sep and the line ending with end. Use it to inspect values and show results; in a large real program prefer proper logging over scattered prints.", he: "print היא הפקודה שמציגה מידע על המסך, בקונסול (החלון שבו רואים פלט טקסט של תוכנית). תוכנית בלי פלט היא קופסה שחורה: היא רצה, אבל אי אפשר לדעת מה היא חישבה או איפה טעתה. print מקבלת ערכים ומדפיסה אותם, ובסוף יורדת שורה אוטומטית. f-string היא מחרוזת (טקסט) שמתחילה ב-f ומאפשרת לשתול ערכים בתוך סוגריים מסולסלים, למשל {name}. בלי f-string היינו מחברים טקסט ומשתנים עם פלוסים וממירים מספרים לטקסט ידנית, וזה מסורבל וטועה בקלות. הייחוד ב-Python: print היא פונקציה רגילה, אפשר להעביר לה כמה ערכים, לשנות את המפריד ביניהם עם sep ואת סוף השורה עם end. משתמשים בה לבדיקת ערכים ולפלט למשתמש; בתוכנית גדולה אמיתית מעדיפים רישום מסודר (logging) על פני print מפוזר." },
        code: `# Basic print
print("Hello, World!")

# Print with formatting
name = "Alice"
age = 30
print(f"Name: {name}, Age: {age}")

# Print multiple values
print("a", "b", "c", sep="-")
print("Line1", end=" | ")
print("Line2")`,
        steps: [
          { en: "Line 1: a comment starting with #; Python ignores it.", he: "שורה 1: הערה שמתחילה ב-#; Python מתעלם ממנה, היא רק לבני אדם." },
          { en: "Line 2: prints the quoted text and a newline.", he: "שורה 2: print(\"Hello, World!\") מדפיס את הטקסט שבמרכאות ויורד שורה." },
          { en: "Lines 4-5: name gets Alice and age gets 30; a variable is a name pointing at a value.", he: "שורות 4-5: name מקבל את הטקסט Alice ו-age את המספר 30. משתנה הוא שם שמצביע על ערך." },
          { en: "Line 6: the f-string embeds the values, printing Name: Alice, Age: 30.", he: "שורה 6: f-string שותל את הערכים בתוך הטקסט, ומדפיס Name: Alice, Age: 30." },
          { en: "Line 9: sep=\"-\" joins the three values as a-b-c.", he: "שורה 9: print עם שלושה ערכים ו-sep=\"-\" מדפיס a-b-c במקום a b c עם רווחים." },
          { en: "Lines 10-11: end=\" | \" replaces the newline, so Line2 prints on the same line.", he: "שורות 10-11: end=\" | \" מבטל את ירידת השורה הרגילה, אז Line2 נדפס באותה שורה: Line1 | Line2." }
        ],
        output: `Hello, World!
Name: Alice, Age: 30
a-b-c
Line1 | Line2`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Declaration",
        description: { en: "A variable is a name given to a value so you can reuse it instead of rewriting it, like a label on a box. Without variables every calculation would repeat the raw numbers, and one change would need fixing in ten places. In Python you create a variable by assignment, x = 10, without declaring a type (the kind of value, such as integer or text). This is dynamic typing: the type belongs to the value, not the name, and the same name can later point at text. True and False are truth values, and None is a special value meaning 'nothing here'. Unlike Java, Python needs no int or String before the name. That is fast and convenient, but a mistake like adding text to a number only surfaces at runtime. Use a variable for any value reused or worth naming; do not store a clear one-off value.", he: "משתנה הוא שם שנותנים לערך כדי להשתמש בו שוב בלי לכתוב אותו מחדש, כמו מדבקה על קופסה. בלי משתנים כל חישוב היה צריך את המספרים עצמם בכל מקום, ושינוי אחד היה דורש תיקון בעשרה מקומות. ב-Python יוצרים משתנה פשוט בהשמה: x = 10, בלי להצהיר על טיפוס (סוג הערך, למשל מספר שלם או טקסט). זה נקרא טיפוס דינמי: הטיפוס שייך לערך, לא לשם, ואותו שם יכול להצביע אחר כך על טקסט. True ו-False הם ערכי אמת ושקר, ו-None הוא ערך מיוחד שפירושו 'אין כאן כלום'. הייחוד ב-Python לעומת שפות כמו Java: לא כותבים int או String לפני השם. זה מהיר ונוח, אבל טעות כמו חיבור טקסט למספר תתגלה רק בזמן הרצה. משתמשים במשתנה לכל ערך שמשתמשים בו שוב או שנותנים לו שם משמעותי; לא שומרים במשתנה ערך חד-פעמי ברור." },
        code: `# No type declaration needed
x = 10
name = "Python"
pi = 3.14159
is_active = True
nothing = None

# Multiple assignment
a, b, c = 1, 2, 3

# Type checking
print(type(x))       # <class 'int'>
print(type(name))    # <class 'str'>`,
        steps: [
          { en: "Line 1: comment: Python needs no type declaration.", he: "שורה 1: הערה: ב-Python לא מצהירים על טיפוס." },
          { en: "Line 2: x = 10 creates a variable pointing at the integer 10.", he: "שורה 2: x = 10 יוצר משתנה x שמצביע על המספר השלם 10." },
          { en: "Line 3: name holds the string Python.", he: "שורה 3: name = \"Python\" טקסט במרכאות נקרא מחרוזת." },
          { en: "Line 4: pi holds a decimal number.", he: "שורה 4: pi = 3.14159 מספר עם נקודה עשרונית." },
          { en: "Line 5: is_active holds the truth value True.", he: "שורה 5: is_active = True ערך אמת, שימושי לתנאים." },
          { en: "Line 6: None explicitly means no value.", he: "שורה 6: nothing = None אומר במפורש שאין ערך." },
          { en: "Line 9: multiple assignment gives a=1, b=2, c=3 in one line.", he: "שורה 9: a, b, c = 1, 2, 3 השמה מרובה: a מקבל 1, b מקבל 2, c מקבל 3, בשורה אחת." },
          { en: "Line 12: type(x) prints <class 'int'>, an integer.", he: "שורה 12: type(x) שואל מה הטיפוס של הערך ומדפיס <class 'int'>, כלומר מספר שלם." },
          { en: "Line 13: type(name) prints <class 'str'>, a string.", he: "שורה 13: type(name) מדפיס <class 'str'>, כלומר מחרוזת." }
        ],
        output: `<class 'int'>
<class 'str'>`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: { en: "A for loop repeats an action for every item in a collection without rewriting the action. Without a loop, printing a thousand names would take a thousand near-identical lines, and any change would need fixing in all of them. In Python you write for, a variable name, in, and the collection: each round the variable receives the next item. range(5) produces 0 to 4; note the end is excluded. A list is an ordered collection of values in square brackets. enumerate gives both position and value together instead of a manual counter. In Python the loop walks the items themselves, not positions, which reads clearly and is hard to get wrong. Use for when you know what you are iterating; when repetition depends on a changing condition, such as 'until the user types exit', while fits better.", he: "לולאת for חוזרת על פעולה עבור כל פריט בקבוצה, בלי לכתוב את הפעולה שוב ושוב. בלי לולאה, הדפסת אלף שמות הייתה אלף שורות כמעט זהות, וכל שינוי היה דורש תיקון בכולן. ב-Python כותבים for ואז שם משתנה, in, והקבוצה: בכל סיבוב המשתנה מקבל את הפריט הבא. range(5) מייצר את המספרים 0 עד 4, שימו לב שהסוף לא נכלל. רשימה (list) היא קבוצה מסודרת של ערכים בסוגריים מרובעים. enumerate נותן גם את המיקום וגם את הערך יחד, במקום לנהל מונה ידני. הייחוד ב-Python: הלולאה עוברת על פריטים עצמם, לא על מיקומים, וזה נקרא וקשה לטעות בו. משתמשים ב-for כשידוע על מה עוברים; כשהחזרה תלויה בתנאי שמשתנה, כמו 'עד שהמשתמש יקליד יציאה', מתאים while." },
        code: `# Range loop
for i in range(5):
    print(i, end=" ")
print()

# Iterate over a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)

# enumerate gives index + value
for i, fruit in enumerate(fruits):
    print(f"{i}: {fruit}")`,
        steps: [
          { en: "Line 2: the indented body runs five times with i = 0, 1, 2, 3, 4.", he: "שורה 2: for i in range(5) מריץ את הגוף המוזח חמש פעמים, כש-i הוא 0, 1, 2, 3, 4 לפי הסדר." },
          { en: "Line 3: end=\" \" keeps numbers on one line: 0 1 2 3 4.", he: "שורה 3: print(i, end=\" \") מדפיס כל מספר עם רווח אחריו במקום ירידת שורה, אז מתקבל 0 1 2 3 4 בשורה אחת." },
          { en: "Line 4: a bare print() just moves to a new line.", he: "שורה 4: print() בלי ערכים רק יורד שורה, כדי שהפלט הבא יתחיל נקי." },
          { en: "Line 7: fruits is a list of three strings.", he: "שורה 7: fruits היא רשימה של שלושה טקסטים." },
          { en: "Lines 8-9: fruit becomes apple, then banana, then cherry, each printed on its own line.", he: "שורות 8-9: הלולאה עוברת על הרשימה: fruit הוא apple, אחר כך banana, אחר כך cherry, וכל אחד נדפס בשורה משלו." },
          { en: "Lines 12-13: enumerate yields position and value, printing 0: apple, 1: banana, 2: cherry; positions start at 0.", he: "שורות 12-13: enumerate(fruits) נותן זוגות של מיקום וערך, אז נדפס 0: apple, 1: banana, 2: cherry. המיקום מתחיל ב-0, כמו בכל רשימה ב-Python." }
        ],
        output: `0 1 2 3 4 
apple
banana
cherry
0: apple
1: banana
2: cherry`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true. A condition is a question answered True or False. It fits when you do not know in advance how many rounds there will be, such as adding numbers until reaching a target. Without while you would have to guess the number of rounds or repeat code. The danger: if nothing in the body changes the condition, the loop never ends, an infinite loop. Something must move toward finishing every round; here i grows by 1 until it passes 5. In Python there are no curly braces; indentation decides what belongs to the loop. Use while when ending depends on a condition and for when walking a known collection; avoid a manual counter in while when for with range is simpler.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון. תנאי הוא שאלה שהתשובה עליה True או False. היא מתאימה כשלא יודעים מראש כמה סיבובים יהיו, למשל חיבור מספרים עד שמגיעים לסכום מסוים. בלי while היינו צריכים לנחש מספר סיבובים או לכתוב את הקוד שוב ושוב. הסכנה: אם שום דבר בגוף לא משנה את התנאי, הלולאה לא תסתיים לעולם, וזה נקרא לולאה אינסופית. לכן בכל סיבוב חייב משהו להתקדם לכיוון הסיום. כאן i גדל ב-1 בכל סיבוב עד שהוא עובר את 5. הייחוד ב-Python: אין סוגריים מסולסלים; ההזחה (רווחים בתחילת שורה) היא שקובעת מה שייך ללולאה. משתמשים ב-while כשהסיום תלוי בתנאי, וב-for כשעוברים על קבוצה ידועה; לא משתמשים ב-while עם מונה ידני כש-for עם range פשוט יותר." },
        code: `i = 1
total = 0
while i <= 5:
    total += i
    i += 1

print(f"Sum 1-5 = {total}")`,
        steps: [
          { en: "Line 1: i starts at 1.", he: "שורה 1: i = 1 נקודת ההתחלה של המונה." },
          { en: "Line 2: total starts at 0, nothing added yet.", he: "שורה 2: total = 0 הסכום המצטבר מתחיל מאפס, כי עוד לא חיברנו כלום." },
          { en: "Line 3: the condition is checked before each round.", he: "שורה 3: while i <= 5 בודק את התנאי לפני כל סיבוב: אם i קטן או שווה 5 נכנסים, אחרת מדלגים לסוף." },
          { en: "Line 4: total += i; trace: total becomes 1, 3, 6, 10, 15.", he: "שורה 4: total += i מוסיף את i לסכום. מעקב: total הופך 1, אחר כך 3, 6, 10, 15." },
          { en: "Line 5: i += 1 advances the counter; without it the loop is infinite.", he: "שורה 5: i += 1 מקדם את המונה. בלי השורה הזו i נשאר 1 והלולאה אינסופית." },
          { en: "Line 7: when i reaches 6 the condition fails and Sum 1-5 = 15 prints.", he: "שורה 7: אחרי שהתנאי נכשל כש-i הוא 6, מדפיסים Sum 1-5 = 15." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: { en: "A function is a named piece of code you can run again and again with different inputs. A parameter is the input it receives, and return hands a result back to the caller. Without functions the same calculation would be copied everywhere, and fixing a bug would mean hunting every copy. In Python you define with def, a name, parameters in parentheses and a colon, with an indented body. A default value such as exp=2 lets callers omit that argument. A lambda is a small unnamed one-line function, useful when it is short and one-off. Type hints such as name: str document what is expected, but Python does not enforce them at runtime. In Python a function is an ordinary value: store it in a variable or pass it to another function. Use a function when code repeats or deserves a clear name; do not wrap one trivial line for no reason.", he: "פונקציה היא קטע קוד עם שם, שאפשר להריץ שוב ושוב עם קלטים שונים. פרמטר הוא הקלט שהפונקציה מקבלת, ו-return מחזיר תוצאה למי שקרא לה. בלי פונקציות, אותו חישוב היה מועתק בכל מקום, ותיקון באג היה דורש לחפש את כל העותקים. ב-Python מגדירים עם def, שם, פרמטרים בסוגריים ונקודתיים, והגוף מוזח. ערך ברירת מחדל, כמו exp=2, מאפשר לקרוא בלי הארגומנט הזה. lambda היא פונקציה קטנה בלי שם, בשורה אחת, שימושית כשהפונקציה קצרה וחד-פעמית. רמזי טיפוס כמו name: str מתעדים מה מצופה, אבל Python לא אוכף אותם בזמן ריצה. הייחוד ב-Python: פונקציה היא ערך רגיל, אפשר לשמור אותה במשתנה ולהעביר אותה לפונקציה אחרת. משתמשים בפונקציה כשקטע חוזר או כשנותנים שם ברור לרעיון; לא עוטפים שורה אחת טריוויאלית בפונקציה בלי סיבה." },
        code: `# Basic function
def greet(name: str) -> str:
    return f"Hello, {name}!"

# Default parameters
def power(base: float, exp: int = 2) -> float:
    return base ** exp

# Lambda (anonymous function)
double = lambda x: x * 2

print(greet("Alice"))
print(power(3))
print(power(2, 10))
print(double(7))`,
        steps: [
          { en: "Lines 2-3: greet is defined but not yet run; return builds the greeting.", he: "שורות 2-3: def greet(name: str) -> str מגדיר פונקציה שמקבלת טקסט ומחזירה טקסט; return בונה ברכה עם f-string. ההגדרה לבדה לא מריצה כלום." },
          { en: "Lines 6-7: power has a default exp of 2 and returns base ** exp.", he: "שורות 6-7: power מקבלת base ו-exp עם ברירת מחדל 2, ומחזירה base בחזקת exp בעזרת **." },
          { en: "Line 10: a lambda stored in the variable double.", he: "שורה 10: double = lambda x: x * 2 שומר פונקציה קטנה במשתנה double." },
          { en: "Line 12: greet(\"Alice\") prints Hello, Alice!", he: "שורה 12: greet(\"Alice\") מריץ את הפונקציה עם name=Alice ומדפיס Hello, Alice!" },
          { en: "Line 13: power(3) uses the default, 3 squared is 9.", he: "שורה 13: power(3) משתמש בברירת המחדל exp=2, אז 3 בחזקת 2 הוא 9." },
          { en: "Line 14: power(2, 10) is 1024.", he: "שורה 14: power(2, 10) נותן exp במפורש, 2 בחזקת 10 הוא 1024." },
          { en: "Line 15: double(7) prints 14.", he: "שורה 15: double(7) קורא ל-lambda ומדפיס 14." }
        ],
        output: `Hello, Alice!
9
1024
14`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "If / Elif / Else",
        description: { en: "A conditional lets a program choose what to do based on the situation: if the score is high, grade A, otherwise something else. if checks a condition, elif (short for else if) checks another only if the previous failed, and else catches everything else. Without conditionals a program always does exactly the same thing regardless of input. Order matters: Python checks top to bottom and stops at the first match, so test from high to low; checking score >= 70 first would wrongly give a 95 a C. A one-line conditional expression such as \"Pass\" if score >= 70 else \"Fail\" is called a ternary and suits a simple choice between two values. In Python there are no parentheses around the condition, indentation defines the body, and elif is one word. Use an if-elif chain for several ranges; avoid nesting if inside if when a flat chain is clearer.", he: "תנאי מאפשר לתוכנית לבחור מה לעשות לפי מצב: אם הציון גבוה, ציון A, אחרת משהו אחר. if בודק תנאי, elif (קיצור של else if) בודק תנאי נוסף רק אם הקודם נכשל, ו-else תופס את כל השאר. בלי תנאים תוכנית תמיד עושה בדיוק אותו דבר, בלי קשר לקלט. הסדר חשוב: Python בודק מלמעלה למטה ועוצר בהתאמה הראשונה, אז בודקים מהגבוה לנמוך; אם היינו בודקים קודם score >= 70, ציון 95 היה מקבל C בטעות. ביטוי מותנה בשורה אחת, כמו \"Pass\" if score >= 70 else \"Fail\", נקרא ternary ומתאים לבחירה פשוטה בין שני ערכים. הייחוד ב-Python: אין סוגריים סביב התנאי והגוף נקבע בהזחה, ו-elif היא מילה אחת. משתמשים בשרשרת if-elif כשיש כמה טווחים; לא מקננים if בתוך if כששרשרת שטוחה ברורה יותר." },
        code: `score = 75

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Grade: {grade}")

# Ternary (one-liner)
msg = "Pass" if score >= 70 else "Fail"
print(msg)`,
        steps: [
          { en: "Line 1: score is 75.", he: "שורה 1: score = 75 הציון שנבדוק." },
          { en: "Line 3: 75 >= 90 is false, so the A branch is skipped.", he: "שורה 3: if score >= 90 נכשל, כי 75 קטן מ-90, אז מדלגים על grade = \"A\"." },
          { en: "Line 5: 75 >= 80 is also false.", he: "שורה 5: elif score >= 80 גם נכשל." },
          { en: "Line 7: 75 >= 70 is true, so grade becomes C and later checks are skipped.", he: "שורה 7: elif score >= 70 נכון, אז grade מקבל \"C\" והבדיקות הבאות לא רצות." },
          { en: "Lines 9-10: else does not run because a branch already matched.", he: "שורות 9-10: else לא רץ, כי כבר נמצאה התאמה." },
          { en: "Line 12: prints Grade: C.", he: "שורה 12: מדפיס Grade: C." },
          { en: "Lines 15-16: the ternary picks Pass and prints it.", he: "שורות 15-16: הביטוי המותנה בוחר Pass כי 75 >= 70, ומדפיס Pass." }
        ],
        output: `Grade: C
Pass`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Lists",
        description: { en: "A list is an ordered collection of values under one name, like a shopping list. An index is an item's position, starting at 0: the first item is at index 0. Without a list you would create a variable per item, fruit1, fruit2, and could not loop over them all or add an item without changing code. A Python list is mutable: append adds at the end, insert places at a position, remove deletes by value. A slice such as fruits[1:3] gives a sub-list from the first index up to but not including the last. A negative index counts from the end, so fruits[-1] is the last item. A list comprehension is a short way to build a new list from a range, such as squares of numbers. In Python a list can mix types and grows with no declared size. Use a list for a changing collection; for fixed values that must not change, a tuple is safer.", he: "רשימה (list) היא אוסף מסודר של ערכים תחת שם אחד, כמו רשימת קניות. אינדקס הוא המיקום של פריט, ומתחיל ב-0: הפריט הראשון באינדקס 0. בלי רשימה היינו יוצרים משתנה לכל פריט, fruit1, fruit2, ולא היינו יכולים לעבור על כולם בלולאה או להוסיף פריט בלי לשנות קוד. רשימה ב-Python ניתנת לשינוי: append מוסיף בסוף, insert מכניס במיקום, remove מוחק לפי ערך. חיתוך (slice) כמו fruits[1:3] נותן תת-רשימה מהאינדקס הראשון ועד לפני האחרון. אינדקס שלילי סופר מהסוף, אז fruits[-1] הוא האחרון. list comprehension היא דרך קצרה לבנות רשימה חדשה מרשימה או טווח, למשל ריבועים של מספרים. הייחוד ב-Python: רשימה יכולה להכיל טיפוסים מעורבים וגדלה בלי הצהרת גודל. משתמשים ברשימה כשיש קבוצה שמשתנה; כשערכים קבועים ולא אמורים להשתנות, tuple בטוח יותר." },
        code: `fruits = ["apple", "banana", "cherry"]

# Access
print(fruits[0])      # apple
print(fruits[-1])     # cherry (last)

# Modify
fruits.append("date")
fruits.insert(1, "avocado")
fruits.remove("apple")

# Slice
print(fruits[1:3])

# List comprehension
squares = [x**2 for x in range(6)]
print(squares)`,
        steps: [
          { en: "Line 1: fruits starts as [apple, banana, cherry].", he: "שורה 1: fruits מתחילה כ-[apple, banana, cherry]." },
          { en: "Line 4: fruits[0] is apple.", he: "שורה 4: fruits[0] הוא apple, כי האינדקס הראשון הוא 0." },
          { en: "Line 5: fruits[-1] is cherry, the last item.", he: "שורה 5: fruits[-1] הוא cherry, הפריט האחרון." },
          { en: "Line 8: append adds date at the end.", he: "שורה 8: append(\"date\") מוסיף בסוף: [apple, banana, cherry, date]." },
          { en: "Line 9: insert puts avocado at index 1, shifting the rest.", he: "שורה 9: insert(1, \"avocado\") מכניס באינדקס 1 ודוחף את השאר: [apple, avocado, banana, cherry, date]." },
          { en: "Line 10: remove deletes apple.", he: "שורה 10: remove(\"apple\") מוחק את apple: [avocado, banana, cherry, date]." },
          { en: "Line 13: the slice [1:3] prints [banana, cherry].", he: "שורה 13: fruits[1:3] חותך מאינדקס 1 עד לפני 3, אז מדפיס [banana, cherry]." },
          { en: "Lines 16-17: the comprehension builds squares, printing [0, 1, 4, 9, 16, 25].", he: "שורות 16-17: [x**2 for x in range(6)] בונה ריבועים של 0 עד 5 ומדפיס [0, 1, 4, 9, 16, 25]." }
        ],
        output: `apple
cherry
['banana', 'cherry']
[0, 1, 4, 9, 16, 25]`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "String Operations",
        description: { en: "A string is text, a sequence of characters in quotes. Almost every program handles text: names, messages, user input. In Python a string has methods, built-in operations called with a dot, such as s.upper() for capital letters. A method does not change the original string, because Python strings are immutable; it returns a new one. Without built-in methods you would write a loop for every small text operation. split breaks text into a list by a separator, len counts characters, and the in operator checks whether a piece exists inside the text. An f-string with {val:.2f} formats a number to two decimal digits. In Python a string is a sequence like a list: you can slice it and iterate its characters. Use methods to clean and format text; avoid joining strings with plus in a loop when join exists, as it is slow and clumsy.", he: "מחרוזת (string) היא טקסט, רצף של תווים במרכאות. כמעט כל תוכנית מטפלת בטקסט: שמות, הודעות, קלט מהמשתמש. ב-Python למחרוזת יש שיטות (methods), פעולות מובנות שקוראים עם נקודה, כמו s.upper() לאותיות גדולות. שיטה לא משנה את המחרוזת המקורית, כי מחרוזות ב-Python אינן ניתנות לשינוי; היא מחזירה מחרוזת חדשה. בלי שיטות מובנות היינו כותבים לולאה לכל פעולת טקסט קטנה. split מפצל טקסט לרשימה לפי מפריד, len סופר תווים, והאופרטור in בודק אם קטע נמצא בתוך הטקסט. f-string עם {val:.2f} מעצב מספר לשתי ספרות אחרי הנקודה. הייחוד ב-Python: מחרוזת היא רצף כמו רשימה, אפשר לחתוך אותה ולעבור על תוויה. משתמשים בשיטות לניקוי ולעיצוב טקסט; לא מחברים מחרוזות בלולאה עם פלוס כשאפשר join, כי זה איטי ומסורבל." },
        code: `s = "Hello, World!"

print(s.upper())
print(s.lower())
print(s.replace("World", "Python"))
print(s.split(", "))
print(len(s))
print("World" in s)

# String formatting
name, val = "pi", 3.14159
print(f"{name} = {val:.2f}")`,
        steps: [
          { en: "Line 1: s is Hello, World!, 13 characters including space and exclamation mark.", he: "שורה 1: s הוא הטקסט Hello, World! באורך 13 תווים כולל הרווח וסימן הקריאה." },
          { en: "Line 3: upper prints HELLO, WORLD! and s itself is unchanged.", he: "שורה 3: s.upper() מדפיס HELLO, WORLD! והמקור s נשאר כמו שהיה." },
          { en: "Line 4: lower prints hello, world!", he: "שורה 4: s.lower() מדפיס hello, world!" },
          { en: "Line 5: replace prints Hello, Python!", he: "שורה 5: s.replace(\"World\", \"Python\") מחליף את המילה ומדפיס Hello, Python!" },
          { en: "Line 6: split gives the list [Hello, World!].", he: "שורה 6: s.split(\", \") מפצל בפסיק ורווח ונותן רשימה [Hello, World!]." },
          { en: "Line 7: len(s) prints 13.", he: "שורה 7: len(s) מדפיס 13." },
          { en: "Line 8: the in check prints True.", he: "שורה 8: \"World\" in s בודק אם המילה בפנים ומדפיס True." },
          { en: "Lines 11-12: :.2f rounds to two digits, printing pi = 3.14.", he: "שורות 11-12: name הוא pi ו-val הוא 3.14159; העיצוב :.2f מעגל לשתי ספרות ומדפיס pi = 3.14." }
        ],
        output: `HELLO, WORLD!
hello, world!
Hello, Python!
['Hello', 'World!']
13
True
pi = 3.14`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes & OOP",
        description: { en: "A class is a template for creating objects: things in a program that bundle data and behavior together. An object is one instance made from the template, like a specific dog named Rex. Without classes you would keep name and sound in separate variables or a dictionary, with operations scattered around; with many animals that gets messy fast. __init__ is a special method that runs when the object is created and initializes its data, and self is the object itself, so each dog remembers its own name. Inheritance lets Dog receive everything Animal has and add its own, without copying code; super() calls the parent part. In Python there is no true private; it relies on convention, and __repr__ decides how the object looks when printed for debugging. Use a class when something has state and behavior that repeats; for simple one-off data a dictionary or variables are enough.", he: "מחלקה (class) היא תבנית ליצירת אובייקטים: חפצים בתוכנית שיש להם נתונים והתנהגות יחד. אובייקט הוא מופע אחד שנוצר מהתבנית, כמו כלב מסוים בשם Rex. בלי מחלקות היינו שומרים שם וקול במשתנים נפרדים או במילון, והפעולות עליהם היו מפוזרות; עם הרבה חיות זה מתבלגן מהר. __init__ היא שיטה מיוחדת שרצה ביצירת האובייקט ומאתחלת את הנתונים שלו, ו-self הוא האובייקט עצמו, כדי שכל כלב יזכור את שמו שלו. ירושה (inheritance) מאפשרת ל-Dog לקבל את כל מה שיש ל-Animal ולהוסיף משלו, בלי להעתיק קוד; super() קורא לחלק של מחלקת האב. הייחוד ב-Python: אין private אמיתי, סומכים על מוסכמה, ו-__repr__ קובע איך האובייקט נראה בהדפסה לצורך בדיקה. משתמשים במחלקה כשיש דבר עם מצב והתנהגות שחוזר; לנתון פשוט חד-פעמי מילון או משתנים מספיקים." },
        code: `class Animal:
    def __init__(self, name: str, sound: str):
        self.name = name
        self.sound = sound
    
    def speak(self) -> str:
        return f"{self.name} says {self.sound}!"
    
    def __repr__(self):
        return f"Animal({self.name!r})"

class Dog(Animal):
    def __init__(self, name: str):
        super().__init__(name, "Woof")
    
    def fetch(self):
        return f"{self.name} fetches the ball!"

d = Dog("Rex")
print(d.speak())
print(d.fetch())
print(repr(d))`,
        steps: [
          { en: "Line 1: class Animal defines the template; no animal exists yet.", he: "שורה 1: class Animal מגדיר את התבנית; עדיין אין שום חיה." },
          { en: "Lines 2-4: __init__ stores name and sound on the object via self.", he: "שורות 2-4: __init__ מקבל name ו-sound ושומר אותם על האובייקט ב-self.name וב-self.sound." },
          { en: "Lines 6-7: speak returns a sentence with the name and sound.", he: "שורות 6-7: speak מחזיר משפט עם שם החיה והקול שלה." },
          { en: "Lines 9-10: __repr__ returns Animal('Rex') for debugging output.", he: "שורות 9-10: __repr__ מחזיר Animal('Rex') כשמדפיסים את האובייקט לבדיקה; !r מוסיף מרכאות סביב השם." },
          { en: "Line 12: Dog inherits speak and __repr__ from Animal.", he: "שורה 12: class Dog(Animal) יורש מ-Animal את speak ואת __repr__." },
          { en: "Lines 13-14: Dog's constructor takes only a name and passes Woof up via super().", he: "שורות 13-14: הבנאי של Dog מקבל רק שם וקורא ל-super().__init__ עם הקול Woof קבוע." },
          { en: "Lines 16-17: fetch is a method only Dog has.", he: "שורות 16-17: fetch היא שיטה חדשה שיש רק ל-Dog." },
          { en: "Line 19: creating Dog(\"Rex\") runs both constructors.", he: "שורה 19: d = Dog(\"Rex\") יוצר אובייקט: רץ הבנאי של Dog, שמפעיל את של Animal עם Rex ו-Woof." },
          { en: "Line 20: the inherited speak prints Rex says Woof!", he: "שורה 20: d.speak() משתמש בשיטה המורשת ומדפיס Rex says Woof!" },
          { en: "Line 21: fetch prints Rex fetches the ball!", he: "שורה 21: d.fetch() מדפיס Rex fetches the ball!" },
          { en: "Line 22: repr(d) prints Animal('Rex') because the inherited __repr__ says Animal.", he: "שורה 22: repr(d) מדפיס Animal('Rex'), כי __repr__ של Animal לא יודע שזה כלב." }
        ],
        output: `Rex says Woof!
Rex fetches the ball!
Animal('Rex')`
      },
      {
        id: "advanced-fibonacci",
        category: "Advanced",
        name: "Fibonacci with Recursion & Memoization",
        description: { en: "Recursion is a function calling itself on a smaller problem, until a simple base case stops it. The Fibonacci sequence defines each number as the sum of the previous two, so recursion is natural for it. The problem: fib_slow recomputes the same values over and over, and the number of calls explodes; fib(40) in the slow version takes many minutes. Memoization, remembering previous results, fixes this: each value is computed once and then retrieved from memory. A decorator is an @ line above a function that wraps it with extra behavior without changing its body; @lru_cache adds this caching automatically. In Python one line turns an exponential algorithm into a linear one. Use recursion when a problem breaks into smaller similar problems, like walking folders; never use it without a base case, and not the slow version for large values.", he: "רקורסיה היא פונקציה שקוראת לעצמה על בעיה קטנה יותר, עד מקרה בסיס פשוט שעוצר אותה. סדרת פיבונאצ'י מוגדרת כך שכל מספר הוא סכום שני הקודמים, אז רקורסיה טבעית לה. הבעיה: fib_slow מחשב את אותם ערכים שוב ושוב, ומספר הקריאות מתפוצץ; fib(40) בגרסה האיטית ייקח דקות ארוכות. memoization, שמירת תוצאות קודמות, פותרת את זה: כל ערך מחושב פעם אחת ואחר כך נשלף מהזיכרון. דקורטור (decorator) הוא שורת @ מעל פונקציה שעוטפת אותה בהתנהגות נוספת בלי לשנות את גופה; @lru_cache מוסיף את השמירה הזו אוטומטית. הייחוד ב-Python: שורה אחת הופכת אלגוריתם אקספוננציאלי ללינארי. משתמשים ברקורסיה כשהבעיה מתפרקת לבעיות קטנות דומות, כמו מעבר על תיקיות; לא משתמשים בה בלי מקרה בסיס, ולא בגרסה האיטית לערכים גדולים." },
        code: `from functools import lru_cache

# Without cache — exponential time
def fib_slow(n):
    if n <= 1:
        return n
    return fib_slow(n-1) + fib_slow(n-2)

# With cache — linear time
@lru_cache(maxsize=None)
def fib(n):
    if n <= 1:
        return n
    return fib(n-1) + fib(n-2)

# Print first 10 Fibonacci numbers
for i in range(10):
    print(f"fib({i}) = {fib(i)}")

print(f"fib(40) = {fib(40)}")`,
        steps: [
          { en: "Line 1: imports lru_cache from the standard library.", he: "שורה 1: from functools import lru_cache מביא את כלי השמירה מהספרייה המובנית." },
          { en: "Lines 4-7: the slow version recomputes fib(3) twice and fib(2) three times for fib(5).", he: "שורות 4-7: fib_slow בלי שמירה: אם n קטן או שווה 1 מחזירים n, אחרת סכום שני הקודמים. fib(5) יחשב את fib(3) פעמיים ואת fib(2) שלוש פעמים." },
          { en: "Line 10: the decorator caches each result with no size limit.", he: "שורה 10: @lru_cache(maxsize=None) עוטף את fib כך שתוצאה לכל n נשמרת בלי הגבלת גודל." },
          { en: "Lines 11-14: same recursion, but repeat calls return instantly from cache.", he: "שורות 11-14: אותה רקורסיה בדיוק, אבל קריאה חוזרת עם אותו n חוזרת מיד מהזיכרון במקום לחשב." },
          { en: "Lines 17-18: prints fib(0) to fib(9): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34.", he: "שורות 17-18: הלולאה מדפיסה fib(0) עד fib(9): 0, 1, 1, 2, 3, 5, 8, 13, 21, 34. כל ערך כבר שמור מהחישוב הקודם." },
          { en: "Line 20: fib(40) returns 102334155 instantly from cached values.", he: "שורה 20: fib(40) חוזר מיד ומדפיס 102334155, כי כל הערכים עד 39 כבר בזיכרון. בגרסה האיטית זה היה לוקח דקות." }
        ],
        output: `fib(0) = 0
fib(1) = 1
fib(2) = 1
fib(3) = 2
fib(4) = 3
fib(5) = 5
fib(6) = 8
fib(7) = 13
fib(8) = 21
fib(9) = 34
fib(40) = 102334155`
      }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    color: "hsl(54, 87%, 45%)",
    icon: "SiJavascript",
    description: { en: "JavaScript is the only programming language that runs in every browser, adding behavior to pages: clicks, forms, content that changes without refresh. With Node.js it also runs on the server, so a whole site can be built in one language. It is asynchronous by nature, built for events and waiting on the network without freezing. Learn it for all interactive web development.", he: "JavaScript היא שפת התכנות היחידה שרצה בכל דפדפן, והיא שמוסיפה לדפים התנהגות: לחיצות, טפסים, תוכן שמשתנה בלי רענון. עם Node.js היא רצה גם בשרת, אז אפשר לבנות אתר שלם בשפה אחת. היא אסינכרונית מטבעה, בנויה לאירועים ולהמתנה לרשת בלי לקפוא. לומדים אותה לכל פיתוח רשת אינטראקטיבי." },
    tagline: { en: "Dynamic. Asynchronous. Everywhere.", he: "דינמית. אסינכרונית. בכל מקום." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Console Output",
        description: { en: "console.log prints information to the console, the inspection window of the browser or of Node.js, the runtime for JavaScript outside the browser. Without such output you cannot tell what the program computed or where it went wrong, because most page code displays nothing by itself. A template literal is text in backticks that lets you embed values with ${...} inside the text. Without it you would join text and variables with plus signs, which is clumsy. An object is a collection of name-value pairs in curly braces, and console.log displays it readably, which helps a lot when inspecting data. In JavaScript the same console.log works in browser and server, and accepts several values at once. Use it while developing; do not leave lots of it in code shipped to users, as it slows things and clutters the console.", he: "console.log מדפיס מידע לקונסול, חלון הבדיקה של הדפדפן או של Node.js, סביבת ההרצה של JavaScript מחוץ לדפדפן. בלי פלט כזה אי אפשר לדעת מה התוכנית חישבה או איפה טעתה, כי רוב הקוד בדף לא מציג כלום בעצמו. template literal הוא טקסט בגרשיים הפוכים (backticks) שמאפשר לשתול ערכים עם ${...} בתוך הטקסט. בלי זה היינו מחברים טקסט ומשתנים עם פלוסים, וזה מסורבל. אובייקט (object) הוא אוסף של זוגות שם וערך בסוגריים מסולסלים, ו-console.log יודע להציג אותו בצורה קריאה, מה שעוזר מאוד בבדיקת נתונים. הייחוד ב-JavaScript: אותו console.log עובד בדפדפן ובשרת, ואפשר להעביר לו כמה ערכים בבת אחת. משתמשים בו לבדיקה בזמן פיתוח; לא משאירים הרבה ממנו בקוד שמגיע למשתמשים, כי הוא מאט ומלכלך את הקונסול." },
        code: `// Basic log
console.log("Hello, World!");

// Template literal
const name = "Alice";
console.log(\`Hello, \${name}!\`);

// Multiple values
console.log("x =", 42, "active =", true);

// Objects
console.log({ name: "Bob", age: 25 });`,
        steps: [
          { en: "Line 2: prints the text and a newline.", he: "שורה 2: console.log(\"Hello, World!\") מדפיס את הטקסט ויורד שורה." },
          { en: "Lines 5-6: the template literal embeds name, printing Hello, Alice!", he: "שורות 5-6: name מקבל Alice, וה-template literal שותל אותו ומדפיס Hello, Alice!" },
          { en: "Line 9: several values print space-separated: x = 42 active = true.", he: "שורה 9: כמה ערכים בבת אחת נדפסים עם רווח ביניהם: x = 42 active = true." },
          { en: "Line 12: an object prints readably as { name: 'Bob', age: 25 }.", he: "שורה 12: אובייקט נדפס בצורה קריאה: { name: 'Bob', age: 25 }." }
        ],
        output: `Hello, World!
Hello, Alice!
x = 42 active = true
{ name: 'Bob', age: 25 }`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: { en: "A variable is a name pointing at a value so you can reuse it. In JavaScript you declare with const when the name will not be pointed at another value, and let when it will change. const does not freeze the value itself: an array declared with const can still grow, you just cannot replace it entirely. Without variables you would repeat the same values everywhere and a change would need many fixes. Dynamic typing means the type, the kind of value, belongs to the value not the name: one variable can hold a number, then text, then true. typeof asks the current type. var is the old declaration with confusing scope rules, so it is rarely used today. In JavaScript the recommended default is const, with let only when change is needed. Use const for anything unchanging; do not use var in new code.", he: "משתנה הוא שם שמצביע על ערך כדי להשתמש בו שוב. ב-JavaScript מצהירים על משתנה עם const כשהשם לא יוצמד לערך אחר, ועם let כשכן ישתנה. const לא אומר שהערך קפוא לגמרי: מערך שהוצהר ב-const עדיין יכול לגדול, רק אי אפשר להחליף את כולו. בלי משתנים היינו חוזרים על אותם ערכים בכל מקום, ושינוי היה דורש תיקון בהרבה מקומות. טיפוס דינמי פירושו שהטיפוס, סוג הערך, שייך לערך ולא לשם: אותו משתנה יכול להחזיק מספר, אחר כך טקסט, אחר כך true. typeof שואל מה הטיפוס כרגע. var היא הדרך הישנה להצהיר, עם כללי היקף מבלבלים, ולכן כמעט לא משתמשים בה היום. הייחוד ב-JavaScript: ברירת המחדל המומלצת היא const, ו-let רק כשצריך שינוי. משתמשים ב-const לכל מה שלא משתנה; לא משתמשים ב-var בקוד חדש." },
        code: `// const: immutable binding
const PI = 3.14159;
const name = "JavaScript";

// let: block-scoped, reassignable
let count = 0;
count = 10;

// Dynamic typing
let value = 42;
console.log(typeof value);  // number
value = "hello";
console.log(typeof value);  // string
value = true;
console.log(typeof value);  // boolean`,
        steps: [
          { en: "Lines 2-3: const names cannot be reassigned.", he: "שורות 2-3: const PI ו-const name מצהירים על שמות שלא יוחלפו; ניסיון להצמיד להם ערך אחר יזרוק שגיאה." },
          { en: "Lines 6-7: let count starts at 0 and changes to 10.", he: "שורות 6-7: let count מתחיל ב-0 ואז משתנה ל-10, וזה מותר כי הוצהר ב-let." },
          { en: "Lines 10-11: typeof 42 prints number.", he: "שורות 10-11: value הוא 42, אז typeof value מדפיס number." },
          { en: "Lines 12-13: after assigning text, typeof prints string.", he: "שורות 12-13: value מקבל טקסט, אז typeof מדפיס string. אותו שם, טיפוס אחר." },
          { en: "Lines 14-15: after assigning true, typeof prints boolean.", he: "שורות 14-15: value מקבל true, אז typeof מדפיס boolean, טיפוס אמת או שקר." }
        ],
        output: `number
string
boolean`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "Loops",
        description: { en: "A loop repeats an action over many items without rewriting it. JavaScript has several forms: classic for with a counter, for...of walking the values themselves, and map creating a new array by applying a function to each item. An array is an ordered list of values in square brackets. Without loops, processing a thousand items would take a thousand near-identical lines. Classic for has three parts: start, continuation condition, and a step each round. process.stdout.write prints without a newline, unlike console.log. In JavaScript, map and filter take a function and return a new array without changing the original, a very common style. Use for...of for values, classic for when you need the position or jumps, and map when the goal is a new array; do not use map just for a side effect like printing.", he: "לולאה חוזרת על פעולה עבור הרבה פריטים בלי לכתוב אותה שוב ושוב. ב-JavaScript יש כמה צורות: for קלאסית עם מונה, for...of שעוברת על הערכים עצמם, ו-map שיוצרת מערך חדש על ידי הפעלת פונקציה על כל פריט. מערך (array) הוא רשימה מסודרת של ערכים בסוגריים מרובעים. בלי לולאות, עיבוד אלף פריטים היה אלף שורות כמעט זהות. ב-for הקלאסית שלושה חלקים: התחלה, תנאי המשך, וקידום בכל סיבוב. process.stdout.write מדפיס בלי ירידת שורה, בשונה מ-console.log. הייחוד ב-JavaScript: map, filter ודומיהן מקבלות פונקציה ומחזירות מערך חדש בלי לשנות את המקור, וזה סגנון נפוץ מאוד. משתמשים ב-for...of כשצריך את הערכים, ב-for קלאסית כשצריך את המיקום או קפיצות, וב-map כשהמטרה היא מערך חדש; לא משתמשים ב-map רק בשביל תופעת לוואי כמו הדפסה." },
        code: `// Classic for loop
for (let i = 0; i < 4; i++) {
    process.stdout.write(i + " ");
}
console.log();

// for...of (iterates values)
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log(color);
}

// map (returns new array)
const doubled = [1,2,3,4].map(n => n * 2);
console.log(doubled);`,
        steps: [
          { en: "Line 2: i runs 0, 1, 2, 3.", he: "שורה 2: for (let i = 0; i < 4; i++) מתחיל ב-i=0, ממשיך כל עוד i קטן מ-4, ומקדם ב-1 בכל סיבוב: i הוא 0, 1, 2, 3." },
          { en: "Line 3: writes each number with a space, no newline.", he: "שורה 3: process.stdout.write מדפיס כל מספר עם רווח, בלי ירידת שורה." },
          { en: "Line 5: an empty log ends the line.", he: "שורה 5: console.log() ריק יורד שורה אחרי 0 1 2 3." },
          { en: "Lines 8-11: for...of yields red, green, blue, each on its own line.", he: "שורות 8-11: colors הוא מערך של שלושה צבעים, ו-for...of נותן כל ערך בתורו: red, green, blue, כל אחד בשורה." },
          { en: "Lines 14-15: map doubles each number into a new array [2, 4, 6, 8].", he: "שורות 14-15: map מכפיל כל מספר ב-2 ויוצר מערך חדש [2, 4, 6, 8]; המערך המקורי לא משתנה." }
        ],
        output: `0 1 2 3 
red
green
blue
[2, 4, 6, 8]`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true, where a condition is a question answered true or false. It fits when the number of rounds is not known in advance. The danger is an infinite loop: if nothing in the body changes the condition, the program hangs forever. Something must progress each round; here i grows by 1 until it passes 5. total += i is shorthand for total = total + i. Without while you would guess the number of rounds or repeat code. In JavaScript the body sits in curly braces and the condition in parentheses, as in Java and C. Use while when ending depends on a changing state, such as reading until end of file; for a known array, for...of is clearer and safer.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון, כשתנאי הוא שאלה עם תשובה true או false. היא מתאימה כשלא יודעים מראש כמה סיבובים יהיו. הסכנה היא לולאה אינסופית: אם שום דבר בגוף לא משנה את התנאי, התוכנית נתקעת לנצח. לכן בכל סיבוב חייב משהו להתקדם; כאן i גדל ב-1 עד שהוא עובר את 5. total += i הוא קיצור ל-total = total + i. בלי while היינו צריכים לנחש מספר סיבובים או לחזור על קוד. הייחוד ב-JavaScript: הגוף נמצא בסוגריים מסולסלים, והתנאי בסוגריים עגולים, כמו ב-Java וב-C. משתמשים ב-while כשהסיום תלוי במצב משתנה, למשל קריאה עד סוף קובץ; כשעוברים על מערך ידוע, for...of ברור יותר ובטוח יותר." },
        code: `let i = 1, total = 0;
while (i <= 5) {
    total += i;
    i++;
}
console.log("Sum 1-5 =", total);`,
        steps: [
          { en: "Line 1: i starts at 1, total at 0.", he: "שורה 1: i מתחיל ב-1 ו-total, הסכום המצטבר, מתחיל ב-0." },
          { en: "Line 2: the condition is checked before each round.", he: "שורה 2: while (i <= 5) בודק לפני כל סיבוב אם i עדיין לא עבר את 5." },
          { en: "Line 3: total becomes 1, 3, 6, 10, 15.", he: "שורה 3: total += i; מעקב: total הופך 1, 3, 6, 10, 15." },
          { en: "Line 4: i++ advances i; without it, infinite loop.", he: "שורה 4: i++ מקדם את i ב-1; בלי זה הלולאה אינסופית." },
          { en: "Line 6: at i=6 the loop ends and Sum 1-5 = 15 prints.", he: "שורה 6: כש-i מגיע ל-6 התנאי נכשל ומדפיסים Sum 1-5 = 15." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: { en: "A function is a named piece of code you can run again with different inputs; a parameter is the input and return hands back a result. Without functions the same calculation is copied everywhere and a fix means hunting every copy. JavaScript has three main forms: a function declaration, a short arrow function with =>, and default parameter values. Rest parameters, three dots before a name, collect all remaining arguments into one array. reduce folds an array into one value, here a sum, by repeatedly applying a function to an accumulator and an item. In JavaScript a function is an ordinary value: store it in a variable and pass it around like a number. Use arrow functions for short pieces, especially as input to map; avoid them when you need an object's this, where a regular function behaves differently.", he: "פונקציה היא קטע קוד עם שם שאפשר להריץ שוב עם קלטים שונים; פרמטר הוא הקלט ו-return מחזיר תוצאה. בלי פונקציות אותו חישוב מועתק בכל מקום ותיקון דורש לחפש את כל העותקים. ב-JavaScript יש שלוש צורות עיקריות: הצהרת פונקציה עם function, פונקציית חץ (arrow function) קצרה עם =>, וערכי ברירת מחדל לפרמטרים. rest parameters, שלוש נקודות לפני שם, אוספים את כל הארגומנטים הנותרים למערך אחד. reduce מקפל מערך לערך אחד, כאן סכום, על ידי הפעלת פונקציה שוב ושוב על מצטבר ופריט. הייחוד ב-JavaScript: פונקציה היא ערך רגיל, שומרים אותה במשתנה ומעבירים אותה כמו מספר. משתמשים בפונקציית חץ לקטעים קצרים, במיוחד כקלט לפונקציות כמו map; לא משתמשים בה כשצריך את this של האובייקט, שם function רגילה מתנהגת אחרת." },
        code: `// Function declaration
function greet(name) {
    return \`Hello, \${name}!\`;
}

// Arrow function
const square = x => x ** 2;

// Default parameters
const power = (base, exp = 2) => base ** exp;

// Rest parameters
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);

console.log(greet("Alice"));
console.log(square(7));
console.log(power(3));
console.log(sum(1, 2, 3, 4, 5));`,
        steps: [
          { en: "Lines 2-4: greet is defined, not yet run.", he: "שורות 2-4: function greet(name) מגדיר פונקציה שמחזירה ברכה עם template literal. ההגדרה לא מריצה כלום." },
          { en: "Line 7: an arrow function returning x squared.", he: "שורה 7: const square = x => x ** 2 פונקציית חץ: מקבלת x ומחזירה את ריבועו; ** הוא חזקה." },
          { en: "Line 10: power defaults exp to 2.", he: "שורה 10: power עם ברירת מחדל exp = 2, אז אפשר לקרוא עם ארגומנט אחד." },
          { en: "Line 13: rest collects the numbers and reduce adds them from 0.", he: "שורה 13: sum עם ...nums אוסף את כל המספרים למערך, ו-reduce מחבר אותם החל מ-0." },
          { en: "Line 15: prints Hello, Alice!", he: "שורה 15: greet(\"Alice\") מדפיס Hello, Alice!" },
          { en: "Line 16: prints 49.", he: "שורה 16: square(7) מדפיס 49." },
          { en: "Line 17: prints 9 using the default.", he: "שורה 17: power(3) משתמש בברירת המחדל ומדפיס 9." },
          { en: "Line 18: prints 15.", he: "שורה 18: sum(1, 2, 3, 4, 5) מדפיס 15." }
        ],
        output: `Hello, Alice!
49
9
15`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: { en: "A conditional lets a program choose an action based on the situation. if checks a condition, else if checks another only if the previous failed, and else catches the rest. Without conditionals the program always does the same thing regardless of input. Order matters: checks run top to bottom and stop at the first match, so test scores from high to low. The ternary operator, question mark and colon, picks between two values in one line. null means 'intentionally no value', and ??, nullish coalescing, gives a fallback only when the left side is null or undefined, unlike || which also replaces 0 and empty string. In JavaScript, == converts types and can surprise, so compare with === which checks value and type. Use an if chain for ranges, ternary for a simple choice, and ?? for defaults; do not nest ternaries, they are hard to read.", he: "תנאי מאפשר לתוכנית לבחור פעולה לפי מצב. if בודק תנאי, else if בודק נוסף רק אם הקודם נכשל, ו-else תופס את השאר. בלי תנאים התוכנית תמיד עושה אותו דבר בלי קשר לקלט. הסדר חשוב: בודקים מלמעלה למטה ועוצרים בהתאמה הראשונה, אז בודקים ציון מהגבוה לנמוך. אופרטור ternary, סימן שאלה ונקודתיים, בוחר בין שני ערכים בשורה אחת. null פירושו 'אין ערך במכוון', ו-??, nullish coalescing, נותן ערך חלופי רק כשהצד השמאלי הוא null או undefined, בשונה מ-|| שמחליף גם 0 ומחרוזת ריקה. הייחוד ב-JavaScript: == ממיר טיפוסים ועלול להפתיע, לכן משווים עם === שבודק גם ערך וגם טיפוס. משתמשים בשרשרת if לטווחים, ב-ternary לבחירה פשוטה, וב-?? לברירת מחדל; לא מקננים ternary בתוך ternary כי קשה לקרוא." },
        code: `const score = 75;
let grade;

if (score >= 90) grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else grade = "F";

console.log("Grade:", grade);

// Ternary
const pass = score >= 70 ? "Pass" : "Fail";
console.log(pass);

// Nullish coalescing
const user = null;
const displayName = user ?? "Guest";
console.log(displayName);`,
        steps: [
          { en: "Lines 1-2: score is 75 and grade awaits a value.", he: "שורות 1-2: score הוא 75 ו-grade מוצהר בלי ערך, יתמלא לפי התנאים." },
          { en: "Line 4: 75 >= 90 is false.", he: "שורה 4: score >= 90 נכשל, מדלגים." },
          { en: "Line 5: 75 >= 80 is false.", he: "שורה 5: score >= 80 נכשל, מדלגים." },
          { en: "Line 6: 75 >= 70 is true, grade becomes C.", he: "שורה 6: score >= 70 נכון, grade מקבל C והשאר לא נבדק." },
          { en: "Line 9: prints Grade: C.", he: "שורה 9: מדפיס Grade: C." },
          { en: "Lines 12-13: the ternary picks and prints Pass.", he: "שורות 12-13: ternary בוחר Pass כי 75 >= 70, ומדפיס Pass." },
          { en: "Lines 16-18: user is null, so ?? yields Guest.", he: "שורות 16-18: user הוא null, אז ?? נותן את החלופה Guest ומדפיס Guest." }
        ],
        output: `Grade: C
Pass
Guest`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays",
        description: { en: "An array is an ordered list of values under one name, and the index, the position, starts at 0. Without an array you would create a variable per value and could not loop over them all. The power of JavaScript arrays is methods that take a function: filter keeps only items passing a test, map turns each item into a new value, and reduce folds everything into one value. Chaining them builds a readable processing pipeline without manual loops and intermediate variables. Destructuring extracts values from an array into variables in one line, and ...rest collects the remainder. Spread, three dots, expands an array into a new one to copy without changing the original. In JavaScript these methods return a new array instead of changing the original. Use chaining to process data; do not use map when you do not need its result.", he: "מערך (array) הוא רשימה מסודרת של ערכים תחת שם אחד, והאינדקס, המיקום, מתחיל ב-0. בלי מערך היינו יוצרים משתנה לכל ערך ולא יכולים לעבור על כולם בלולאה. הכוח של מערכי JavaScript הוא שיטות שמקבלות פונקציה: filter משאיר רק פריטים שעוברים בדיקה, map הופך כל פריט לערך חדש, ו-reduce מקפל הכול לערך אחד. שרשור שלהן בונה צינור עיבוד קריא בלי לולאות ידניות ומשתני ביניים. destructuring, פירוק, שולף ערכים ממערך למשתנים בשורה אחת, ו-...rest אוסף את השאר. spread, שלוש נקודות, פורס מערך לתוך מערך חדש כדי להעתיק בלי לשנות את המקור. הייחוד ב-JavaScript: השיטות האלה לא משנות את המערך המקורי אלא מחזירות חדש. משתמשים בשרשור לעיבוד נתונים; לא משתמשים ב-map כשלא צריך את התוצאה." },
        code: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];

// filter + map + reduce chain
const result = nums
    .filter(n => n > 3)
    .map(n => n * 2)
    .reduce((sum, n) => sum + n, 0);

console.log(result);  // (4+5+9+6)*2 = 48

// Destructuring
const [first, second, ...rest] = nums;
console.log(first, second, rest);

// Spread
const copy = [...nums, 100];
console.log(copy.length);`,
        steps: [
          { en: "Line 1: nums holds eight numbers.", he: "שורה 1: nums הוא מערך של שמונה מספרים: 3, 1, 4, 1, 5, 9, 2, 6." },
          { en: "Line 4: filter keeps 4, 5, 9, 6.", he: "שורה 4: filter(n => n > 3) משאיר רק 4, 5, 9, 6." },
          { en: "Line 5: map doubles them to 8, 10, 18, 12.", he: "שורה 5: map(n => n * 2) מכפיל: 8, 10, 18, 12." },
          { en: "Line 6: reduce sums to 48.", he: "שורה 6: reduce מחבר החל מ-0: 8+10+18+12 = 48." },
          { en: "Line 8: prints 48.", he: "שורה 8: מדפיס 48." },
          { en: "Lines 11-12: destructuring gives first=3, second=1, rest=[4, 1, 5, 9, 2, 6].", he: "שורות 11-12: פירוק: first הוא 3, second הוא 1, ו-rest הוא שאר המערך [4, 1, 5, 9, 2, 6]." },
          { en: "Lines 15-16: spread copies and appends 100, length 9, original unchanged.", he: "שורות 15-16: spread מעתיק את nums ומוסיף 100, אז האורך 9 והמקור לא השתנה." }
        ],
        output: `48
3 1 [4, 1, 5, 9, 2, 6]
9`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: { en: "A string is text, a sequence of characters in quotes or backticks. Almost every program handles text: names, messages, page content. A JavaScript string has built-in methods: toUpperCase for capitals, includes to check whether a piece is inside, replace to substitute, split to break into an array, and slice to cut a part. Methods do not change the original, because strings are immutable; they return a new string. Without methods you would write a loop for every text operation. A template literal in backticks allows multi-line text and embedding values with ${...}, and trim removes spaces and newlines from the ends. In JavaScript, slice and split use indexes starting at 0, with the end excluded. Use methods to clean and build text; avoid joining many strings with plus when a template literal is clearer.", he: "מחרוזת (string) היא טקסט, רצף תווים במרכאות או בגרשיים הפוכים. כמעט כל תוכנית מטפלת בטקסט: שמות, הודעות, תוכן דף. למחרוזת ב-JavaScript יש שיטות מובנות: toUpperCase לאותיות גדולות, includes לבדיקה אם קטע בפנים, replace להחלפה, split לפיצול למערך, ו-slice לחיתוך חלק. שיטות לא משנות את המקור, כי מחרוזות אינן ניתנות לשינוי, אלא מחזירות מחרוזת חדשה. בלי שיטות היינו כותבים לולאה לכל פעולת טקסט. template literal בגרשיים הפוכים מאפשר טקסט בכמה שורות ושתילת ערכים עם ${...}, ו-trim מסיר רווחים וירידות שורה מהקצוות. הייחוד ב-JavaScript: slice ו-split עובדות עם אינדקסים שמתחילים ב-0, והסוף לא נכלל. משתמשים בשיטות לניקוי ולבניית טקסט; לא מחברים הרבה מחרוזות עם פלוס כש-template literal ברור יותר." },
        code: `const s = "Hello, World!";

console.log(s.toUpperCase());
console.log(s.includes("World"));
console.log(s.replace("World", "JS"));
console.log(s.split(", "));
console.log(s.slice(0, 5));

// Template literal multiline
const html = \`
  <h1>Title</h1>
  <p>Paragraph</p>
\`.trim();

console.log(html.split("\\n").length, "lines");`,
        steps: [
          { en: "Line 1: s is Hello, World!", he: "שורה 1: s הוא Hello, World!" },
          { en: "Line 3: prints HELLO, WORLD!", he: "שורה 3: toUpperCase מדפיס HELLO, WORLD! והמקור לא משתנה." },
          { en: "Line 4: includes prints true.", he: "שורה 4: includes(\"World\") מדפיס true, כי המילה בפנים." },
          { en: "Line 5: replace prints Hello, JS!", he: "שורה 5: replace מחליף World ב-JS ומדפיס Hello, JS!" },
          { en: "Line 6: split gives [Hello, World!].", he: "שורה 6: split(\", \") מפצל ונותן [Hello, World!]." },
          { en: "Line 7: slice(0, 5) prints Hello.", he: "שורה 7: slice(0, 5) חותך חמשת התווים הראשונים ומדפיס Hello." },
          { en: "Lines 10-13: a multi-line template literal builds small HTML, trim cleans the ends.", he: "שורות 10-13: template literal בכמה שורות בונה HTML קטן, ו-trim מנקה את ירידות השורה מהקצוות." },
          { en: "Line 15: splitting by newline counts 2 lines.", he: "שורה 15: split לפי ירידת שורה סופר 2 שורות ומדפיס 2 lines." }
        ],
        output: `HELLO, WORLD!
true
Hello, JS!
[ 'Hello', 'World!' ]
Hello
2 lines`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: { en: "A class is a template for creating objects, things bundling data and behavior; an object is one instance, like a dog named Rex. The constructor runs when the object is created and initializes it, and this is the object itself. A private field with # before its name, such as #sound, is reachable only inside the class, so it cannot be changed from outside by accident. Inheritance with extends lets Dog receive everything Animal has and add its own, and super calls the parent constructor. A static method belongs to the class itself, not an object, like a factory creating objects. Without classes, data and operations would scatter across separate objects and functions. In JavaScript, classes are convenient syntax over the older prototype mechanism, and # fields are true privacy enforced by the language. Use a class when something with state and behavior repeats; for simple data a plain object is enough.", he: "מחלקה (class) היא תבנית ליצירת אובייקטים, חפצים עם נתונים והתנהגות יחד; אובייקט הוא מופע אחד מהתבנית, כמו כלב בשם Rex. constructor היא שיטה שרצה ביצירת האובייקט ומאתחלת אותו, ו-this הוא האובייקט עצמו. שדה פרטי עם # לפני השם, כמו #sound, נגיש רק מתוך המחלקה, כך שאי אפשר לשנות אותו מבחוץ בטעות. ירושה עם extends מאפשרת ל-Dog לקבל את כל מה שיש ל-Animal ולהוסיף משלו, ו-super קורא לבנאי האב. שיטה static שייכת למחלקה עצמה ולא לאובייקט, כמו מפעל שיוצר אובייקטים. בלי מחלקות נתונים ופעולות היו מפוזרים באובייקטים ובפונקציות נפרדות. הייחוד ב-JavaScript: מחלקות הן תחביר נוח מעל מנגנון האבות (prototypes) הישן, ושדות # הם פרטיות אמיתית שהשפה אוכפת. משתמשים במחלקה כשיש דבר עם מצב והתנהגות שחוזר; לנתון פשוט אובייקט רגיל מספיק." },
        code: `class Animal {
    #sound;  // private field
    
    constructor(name, sound) {
        this.name = name;
        this.#sound = sound;
    }
    
    speak() {
        return \`\${this.name} says \${this.#sound}!\`;
    }
    
    static create(name, sound) {
        return new Animal(name, sound);
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name, "Woof");
    }
    fetch() {
        return \`\${this.name} fetches!\`;
    }
}

const d = new Dog("Rex");
console.log(d.speak());
console.log(d.fetch());
const cat = Animal.create("Whiskers", "Meow");
console.log(cat.speak());`,
        steps: [
          { en: "Line 1: defines the Animal template.", he: "שורה 1: class Animal מגדיר את התבנית." },
          { en: "Line 2: declares the private field #sound.", he: "שורה 2: #sound מצהיר על שדה פרטי שרק המחלקה רואה." },
          { en: "Lines 4-7: the constructor stores name publicly and sound privately.", he: "שורות 4-7: constructor שומר name כשדה ציבורי ו-sound בשדה הפרטי." },
          { en: "Lines 9-11: speak returns a sentence using both fields.", he: "שורות 9-11: speak מחזיר משפט עם השם והקול הפרטי." },
          { en: "Lines 13-15: static create makes an Animal without an existing object.", he: "שורות 13-15: static create יוצר Animal בלי צורך באובייקט קיים." },
          { en: "Line 18: Dog inherits speak from Animal.", he: "שורה 18: class Dog extends Animal יורש את speak." },
          { en: "Lines 19-21: Dog's constructor calls super with Woof.", he: "שורות 19-21: הבנאי של Dog קורא ל-super עם שם ו-Woof קבוע." },
          { en: "Lines 22-24: fetch exists only on Dog.", he: "שורות 22-24: fetch שיטה חדשה של Dog בלבד." },
          { en: "Lines 27-29: creating Rex prints Rex says Woof! and Rex fetches!", he: "שורות 27-29: יוצרים Dog בשם Rex ומדפיסים Rex says Woof! ואז Rex fetches!" },
          { en: "Lines 30-31: Animal.create makes Whiskers, printing Whiskers says Meow!", he: "שורות 30-31: Animal.create יוצר חתול Whiskers ומדפיס Whiskers says Meow!" }
        ],
        output: `Rex says Woof!
Rex fetches!
Whiskers says Meow!`
      },
      {
        id: "advanced-async",
        category: "Advanced",
        name: "Promises & Async/Await",
        description: { en: "Asynchronous means an operation that takes time, such as a network request, without stopping the whole program while waiting. JavaScript runs on one thread, so waiting in a loop would freeze the page. A Promise is an object representing a future result: success via resolve or failure via reject. async/await is syntax that lets asynchronous code look like ordinary code: await pauses only the current function until the Promise settles, while the rest of the program continues. try/catch catches errors, including rejections, like ordinary errors. setTimeout here simulates a 100-millisecond network delay. This model, the event loop, is the heart of JavaScript in browser and server. Use async/await for every network or file call; do not forget await, or you get a Promise instead of the value.", he: "אסינכרוני (async) פירושו פעולה שלוקחת זמן, כמו בקשת רשת, בלי לעצור את כל התוכנית בזמן ההמתנה. JavaScript רץ על חוט אחד, אז אם היינו מחכים בתוך לולאה, הדף היה קופא. Promise הוא אובייקט שמייצג תוצאה עתידית: או הצלחה עם resolve או כישלון עם reject. async/await הוא תחביר שמאפשר לכתוב קוד אסינכרוני שנראה כמו קוד רגיל: await עוצר רק את הפונקציה הנוכחית עד שה-Promise מסתיים, ושאר התוכנית ממשיכה. try/catch תופס שגיאות, כולל reject, כמו שגיאה רגילה. setTimeout כאן מדמה עיכוב רשת של 100 מילישניות. הייחוד ב-JavaScript: המודל הזה, לולאת אירועים (event loop), הוא לב השפה בדפדפן ובשרת. משתמשים ב-async/await לכל קריאת רשת או קובץ; לא שוכחים await, אחרת מקבלים Promise במקום את הערך." },
        code: `// Simulate an async data fetch
function fetchUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0) {
                resolve({ id, name: "Alice", role: "admin" });
            } else {
                reject(new Error("Invalid ID"));
            }
        }, 100);
    });
}

// async/await (clean syntax)
async function loadProfile(id) {
    try {
        const user = await fetchUser(id);
        console.log("Loaded:", user.name, "|", user.role);
        return user;
    } catch (err) {
        console.error("Error:", err.message);
    }
}

loadProfile(1);
loadProfile(-1);`,
        steps: [
          { en: "Lines 2-3: fetchUser returns a Promise with resolve and reject.", he: "שורות 2-3: fetchUser מחזיר Promise חדש; הפונקציה בפנים מקבלת resolve להצלחה ו-reject לכישלון." },
          { en: "Lines 4-10: setTimeout runs the check after 100ms without blocking.", he: "שורות 4-10: setTimeout מריץ את הבדיקה אחרי 100 מילישניות; בינתיים התוכנית לא חסומה." },
          { en: "Line 6: a positive id resolves with a user object.", he: "שורה 6: אם id חיובי, resolve מחזיר אובייקט משתמש עם id, name ו-role." },
          { en: "Line 8: otherwise it rejects with an Invalid ID error.", he: "שורה 8: אחרת reject זורק שגיאת Invalid ID." },
          { en: "Line 15: async enables await inside.", he: "שורה 15: async function loadProfile מאפשר להשתמש ב-await בפנים." },
          { en: "Lines 16-18: await waits; on success it prints Loaded: Alice | admin.", he: "שורות 16-18: await fetchUser(id) מחכה לתוצאה; בהצלחה user הוא האובייקט ומדפיסים Loaded: Alice | admin." },
          { en: "Lines 20-22: catch handles the rejection, printing Error: Invalid ID.", he: "שורות 20-22: catch תופס את ה-reject ומדפיס Error: Invalid ID במקום שהתוכנית תקרוס." },
          { en: "Lines 25-26: both calls run without waiting for each other.", he: "שורות 25-26: שתי הקריאות רצות בלי לחכות זו לזו; שתיהן מסתיימות אחרי כ-100 מילישניות." }
        ],
        output: `Loaded: Alice | admin
Error: Invalid ID`
      }
    ]
  },
  {
    id: "java",
    name: "Java",
    color: "hsl(23, 86%, 53%)",
    icon: "SiJava",
    description: { en: "Java is a statically typed, object-oriented language where a compiler checks code before running and a virtual machine, the JVM, runs it on any operating system. It is common in large servers, banks and classic Android, where stability and safety matter more than writing speed. It is verbose compared to Python, but catches mistakes early. Learn it for large systems and server roles.", he: "Java היא שפה עם טיפוסים סטטיים ומונחית עצמים, שבה מהדר בודק את הקוד לפני הרצה ומכונה וירטואלית, JVM, מריצה אותו בכל מערכת הפעלה. היא נפוצה בשרתים גדולים, בנקים ואנדרואיד הוותיק, שם יציבות ובטיחות חשובות ממהירות כתיבה. ארוכה יחסית ל-Python, אבל תופסת טעויות מוקדם. לומדים אותה למערכות גדולות ולתפקידי שרת." },
    tagline: { en: "Strongly Typed. Object-Oriented. Portable.", he: "טיפוסים חזקים. מונחית עצמים. ניידת." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: { en: "System.out.println prints text to the console, the program's output window, and moves to a new line. Without output you cannot tell what the program computed. In Java everything belongs to a class: System is a built-in class, out is its standard output stream, and println is a method, a class operation, that prints. printf prints by a template: %s for text, %d for an integer, %n for a newline, with values following in order. print without ln does not break the line, so prints accumulate on one line. Without printf you would join text and values with plus, which works but reads worse when formatting numbers. Java output is explicit and relatively long, System.out.println instead of a short print, because the language prefers clarity over brevity. Use println for ordinary output and printf for precise formatting; do not leave debug prints in final code.", he: "System.out.println מדפיס טקסט לקונסול, חלון הפלט של התוכנית, ויורד שורה. בלי פלט אי אפשר לדעת מה התוכנית חישבה. ב-Java כל דבר שייך למחלקה, ו-System היא מחלקה מובנית, out הוא זרם הפלט הסטנדרטי שלה, ו-println היא שיטה, פעולה של מחלקה, שמדפיסה. printf מדפיס לפי תבנית: %s מקום לטקסט, %d למספר שלם, %n לירידת שורה, והערכים באים אחרי התבנית לפי הסדר. print בלי ln לא יורד שורה, אז הדפסות מצטברות באותה שורה. בלי printf היינו מחברים טקסט וערכים עם פלוס, וזה עובד אבל פחות קריא כשיש עיצוב מספרים. הייחוד ב-Java: הפלט מפורש וארוך יחסית, System.out.println במקום print קצר, כי השפה מעדיפה בהירות על קיצור. משתמשים ב-println לפלט רגיל וב-printf כשצריך עיצוב מדויק; לא משאירים הדפסות בדיקה בקוד סופי." },
        code: `// Basic print
System.out.println("Hello, World!");

// Printf with format specifiers
String name = "Alice";
int age = 30;
System.out.printf("Name: %s, Age: %d%n", name, age);

// Print without newline
System.out.print("A");
System.out.print("B");
System.out.println("C");`,
        steps: [
          { en: "Line 2: prints the text and a newline.", he: "שורה 2: System.out.println(\"Hello, World!\") מדפיס את הטקסט ויורד שורה." },
          { en: "Lines 5-6: name is a String and age an int; Java requires types.", he: "שורות 5-6: name הוא Alice מטיפוס String, טקסט, ו-age הוא 30 מטיפוס int, מספר שלם. ב-Java חייבים לציין טיפוס." },
          { en: "Line 7: printf fills %s and %d, printing Name: Alice, Age: 30.", he: "שורה 7: printf ממלא את %s ב-Alice, את %d ב-30, ו-%n יורד שורה: Name: Alice, Age: 30." },
          { en: "Lines 10-12: A, B, then C with newline gives ABC on one line.", he: "שורות 10-12: שלוש הדפסות: A ו-B בלי ירידת שורה ו-C עם, אז מתקבל ABC בשורה אחת." }
        ],
        output: `Hello, World!
Name: Alice, Age: 30
ABC`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: { en: "A variable is a name pointing at a value for reuse. In Java you must declare the type, the kind of value, before the name: int for integers, double for decimals, boolean for true or false, String for text. This is static typing: the compiler, the program translating code before it runs, checks every use against the type, so putting text in a number is caught before the program ever runs. Without such checking, mistakes would surface mid-run in front of a user. var lets the compiler infer the type from the first value, but the type is still fixed afterwards. final makes a variable a constant that cannot change. Java trades brevity for safety and clarity. Use var when the type is obvious from the right side; avoid it when it hides the type.", he: "משתנה הוא שם שמצביע על ערך כדי להשתמש בו שוב. ב-Java חייבים להצהיר על הטיפוס, סוג הערך, לפני השם: int למספר שלם, double למספר עשרוני, boolean לאמת או שקר, String לטקסט. זה נקרא טיפוס סטטי: המהדר, התוכנית שמתרגמת את הקוד לפני הרצה, בודק שכל שימוש מתאים לטיפוס, וטעות כמו לשים טקסט במספר נתפסת לפני שהתוכנית רצה בכלל. בלי בדיקה כזו טעויות היו מתגלות רק באמצע ריצה מול משתמש. var מאפשר למהדר לנחש את הטיפוס מהערך הראשון, אבל הטיפוס עדיין קבוע אחר כך. final הופך משתנה לקבוע שאי אפשר לשנות. הייחוד ב-Java: הבטיחות והבהירות באות על חשבון אריכות. משתמשים ב-var כשסוג הערך ברור מהצד הימני; לא משתמשים בו כשזה מסתיר מה הטיפוס." },
        code: `// Explicit types required
int x = 10;
double pi = 3.14159;
boolean isActive = true;
String name = "Java";

// var (type inference, Java 10+)
var count = 42;
var greeting = "Hello";

// Constants
final int MAX = 100;

System.out.println(x + " " + pi);
System.out.println(isActive);
System.out.println(count + " " + greeting);`,
        steps: [
          { en: "Lines 2-5: four typed variables; String is capitalized because it is a class.", he: "שורות 2-5: ארבעה משתנים עם טיפוס מפורש: int x, double pi, boolean isActive, String name. שימו לב ש-String באות גדולה כי היא מחלקה, והשאר טיפוסים פשוטים." },
          { en: "Lines 8-9: var infers int and String; the types are then fixed.", he: "שורות 8-9: var count מנחש int מ-42 ו-var greeting מנחש String מהטקסט; אחר כך אי אפשר לשנות טיפוס." },
          { en: "Line 12: a final constant; changing it is a compile error.", he: "שורה 12: final int MAX = 100 קבוע; ניסיון לשנות אותו הוא שגיאת מהדר." },
          { en: "Line 14: plus joins values into text, printing 10 3.14159.", he: "שורה 14: חיבור טקסט וערכים עם פלוס מדפיס 10 3.14159." },
          { en: "Line 15: prints true.", he: "שורה 15: מדפיס true." },
          { en: "Line 16: prints 42 Hello.", he: "שורה 16: מדפיס 42 Hello." }
        ],
        output: `10 3.14159
true
42 Hello`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: { en: "A for loop repeats an action without rewriting it. The classic form counts with a variable: start, continuation condition, and a step each round, all in one line. An array is an ordered list of fixed size, and the index, the position, starts at 0. The enhanced for-each loop walks the values themselves with no counter, which is safer because you cannot run past the bounds. Without loops, processing a hundred items would take a hundred near-identical lines. System.out.print without ln prints without a newline. In Java the variable i is declared inside the loop and exists only there, preventing name leakage. Use for-each when you only need values and classic for when you need the position or skipping; do not modify an array while walking it with for-each.", he: "לולאת for חוזרת על פעולה בלי לכתוב אותה שוב ושוב. הצורה הקלאסית מונה עם משתנה: התחלה, תנאי המשך וקידום בכל סיבוב, הכול בשורה אחת. מערך (array) הוא רשימה מסודרת בגודל קבוע, והאינדקס, המיקום, מתחיל ב-0. לולאת for-each המשופרת עוברת על הערכים עצמם בלי מונה, וזה בטוח יותר כי אי אפשר לחרוג מהגבולות. בלי לולאות עיבוד מאה פריטים היה מאה שורות כמעט זהות. System.out.print בלי ln מדפיס בלי ירידת שורה. הייחוד ב-Java: המשתנה i מוצהר בתוך הלולאה וקיים רק בתוכה, מה שמונע זליגת שמות החוצה. משתמשים ב-for-each כשצריך רק ערכים, וב-for קלאסית כשצריך את המיקום או לדלג; לא משנים מערך תוך כדי מעבר עליו ב-for-each." },
        code: `// Classic for
for (int i = 0; i < 4; i++) {
    System.out.print(i + " ");
}
System.out.println();

// Enhanced for-each
String[] colors = {"red", "green", "blue"};
for (String color : colors) {
    System.out.println(color);
}`,
        steps: [
          { en: "Line 2: i runs 0, 1, 2, 3 and stops at 4.", he: "שורה 2: for (int i = 0; i < 4; i++) i הוא 0, 1, 2, 3 לפי הסדר; כשהוא מגיע ל-4 התנאי נכשל." },
          { en: "Line 3: prints each number with a space on one line.", he: "שורה 3: print מדפיס כל מספר עם רווח באותה שורה." },
          { en: "Line 5: an empty println ends the line.", he: "שורה 5: println ריק יורד שורה אחרי 0 1 2 3." },
          { en: "Line 8: an array of three strings.", he: "שורה 8: String[] colors מערך של שלושה טקסטים." },
          { en: "Lines 9-11: color becomes red, green, blue, each printed on its own line.", he: "שורות 9-11: for-each: color הוא red, אחר כך green, אחר כך blue, כל אחד נדפס בשורה." }
        ],
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true, where a condition is a question answered true or false. It fits when the number of rounds is unknown in advance. The danger is an infinite loop if nothing in the body changes the condition, so something must progress each round; here i grows by 1 until it passes 5. total += i is shorthand for adding and storing. Without while you would guess the rounds or repeat code. In Java the condition must be a real boolean, not a number; C allows while(1), Java does not, which prevents mistakes. Use while when ending depends on state, such as reading until input ends; when counting to a known number, for is clearer.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון, כשתנאי הוא שאלה עם תשובה true או false. היא מתאימה כשמספר הסיבובים לא ידוע מראש. הסכנה היא לולאה אינסופית אם שום דבר בגוף לא משנה את התנאי, ולכן משהו חייב להתקדם בכל סיבוב; כאן i גדל ב-1 עד שהוא עובר את 5. total += i הוא קיצור לחיבור ושמירה. בלי while היינו מנחשים מספר סיבובים או חוזרים על קוד. הייחוד ב-Java: התנאי חייב להיות boolean ממש, לא מספר; ב-C אפשר while(1), ב-Java לא, וזה מונע טעויות. משתמשים ב-while כשהסיום תלוי במצב, כמו קריאה עד סוף קלט; כשמונים עד מספר ידוע, for ברורה יותר." },
        code: `int i = 1, total = 0;
while (i <= 5) {
    total += i;
    i++;
}
System.out.println("Sum 1-5 = " + total);`,
        steps: [
          { en: "Line 1: i starts at 1, total at 0.", he: "שורה 1: i מתחיל ב-1 ו-total ב-0, שניהם int." },
          { en: "Line 2: the condition is checked before each round.", he: "שורה 2: while (i <= 5) נבדק לפני כל סיבוב." },
          { en: "Line 3: total becomes 1, 3, 6, 10, 15.", he: "שורה 3: total += i; מעקב: 1, 3, 6, 10, 15." },
          { en: "Line 4: i++ advances; without it, infinite loop.", he: "שורה 4: i++ מקדם; בלעדיו לולאה אינסופית." },
          { en: "Line 6: at i=6 the loop ends, printing Sum 1-5 = 15.", he: "שורה 6: כש-i הוא 6 הלולאה מסתיימת ומדפיסים Sum 1-5 = 15." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Methods",
        description: { en: "A method is a named piece of code inside a class that you can run again with different inputs. Java has no free functions like Python; every method belongs to a class. public means anyone may call it, static means it belongs to the class rather than a specific object, and the word before the name is the return type, the kind of value it returns. Without methods the same calculation is copied everywhere. Overloading allows two methods with the same name but different parameters, and the compiler chooses by the arguments. Math.pow is a built-in power method returning double. In Java the full signature, name plus parameter types, is the method's identity, and a type mistake is caught before running. Use overloading when the same idea works on different types; do not overload by return type alone, the compiler cannot tell them apart.", he: "שיטה (method) היא קטע קוד עם שם בתוך מחלקה, שאפשר להריץ שוב עם קלטים שונים. ב-Java אין פונקציות חופשיות כמו ב-Python; כל שיטה שייכת למחלקה. public אומר שכולם יכולים לקרוא לה, static אומר שהיא שייכת למחלקה ולא לאובייקט מסוים, והמילה לפני השם היא טיפוס ההחזרה, סוג הערך שהיא מחזירה. בלי שיטות אותו חישוב מועתק בכל מקום. העמסה (overloading) מאפשרת שתי שיטות באותו שם עם פרמטרים שונים, והמהדר בוחר לפי הארגומנטים. Math.pow היא שיטת חזקה מובנית שמחזירה double. הייחוד ב-Java: החתימה המלאה, שם וטיפוסי פרמטרים, היא הזהות של השיטה, וטעות טיפוס נתפסת לפני הרצה. משתמשים בהעמסה כשאותו רעיון עובד על טיפוסים שונים; לא מעמיסים רק בהבדל טיפוס החזרה, כי המהדר לא יבחין." },
        code: `public static String greet(String name) {
    return "Hello, " + name + "!";
}

public static int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

// Overloading — same name, different params
public static double power(double base, int exp) {
    return Math.pow(base, exp);
}`,
        steps: [
          { en: "Lines 1-3: greet is defined, not run.", he: "שורות 1-3: greet מקבלת String ומחזירה String עם ברכה. ההגדרה לא מריצה כלום ולא מדפיסה." },
          { en: "Line 5: power of two ints returns an int.", he: "שורה 5: power עם שני int מחזירה int." },
          { en: "Lines 6-10: result is multiplied by base exp times; power(2, 10) returns 1024.", he: "שורות 6-10: result מתחיל ב-1 ומוכפל ב-base בכל סיבוב, exp פעמים; למשל power(2, 10) מכפיל 2 בעצמו עשר פעמים ומחזיר 1024." },
          { en: "Lines 14-16: the double version overloads the name; the compiler picks by argument types.", he: "שורות 14-16: power שנייה עם double ראשון היא העמסה; היא משתמשת ב-Math.pow המובנית. הקריאה power(2.0, 10) תבחר בזו, ו-power(2, 10) בראשונה." },
          { en: "Lines 1-16: The output notes the methods are defined but not called, as there is no main here.", he: "שורות 1-16: הפלט אומר שהשיטות הוגדרו אך לא נקראו, כי אין כאן main שמריץ אותן." }
        ],
        output: `(methods defined, not called at class level)`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: { en: "A conditional lets a program choose an action based on the situation. if checks a condition, else if another only if the previous failed, and else catches the rest; checks run top to bottom and stop at the first match, so scores are tested high to low. Without conditionals the program always does the same thing. switch picks a branch by one value, and in Java's newer expression form it returns a value directly with the -> arrow, with no break needed and no accidental fall-through to the next branch as in the old switch. default is the branch for anything unlisted. In Java the compiler checks all branches return the same type, and switch on String compares text content. Use if for ranges and switch for choosing among fixed values; avoid switch when conditions are complex.", he: "תנאי מאפשר לבחור פעולה לפי מצב. if בודק תנאי, else if נוסף רק אם הקודם נכשל, ו-else תופס את השאר; בודקים מלמעלה למטה ועוצרים בהתאמה הראשונה, אז ציון נבדק מהגבוה לנמוך. בלי תנאים התוכנית תמיד עושה אותו דבר. switch בוחר ענף לפי ערך אחד, ובצורת הביטוי החדשה של Java הוא מחזיר ערך ישירות עם חץ ->, בלי צורך ב-break ובלי נפילה מקרית לענף הבא כמו ב-switch הישן. default הוא הענף לכל מה שלא נרשם. הייחוד ב-Java: המהדר בודק שכל הענפים מחזירים אותו טיפוס, ו-switch על String עובד לפי תוכן הטקסט. משתמשים ב-if לטווחים וב-switch לבחירה בין ערכים קבועים; לא משתמשים ב-switch כשהתנאים מורכבים." },
        code: `int score = 75;
String grade;

if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else                  grade = "F";

System.out.println("Grade: " + grade);

// Switch expression (Java 14+)
String day = "MON";
String type = switch (day) {
    case "SAT", "SUN" -> "Weekend";
    default -> "Weekday";
};
System.out.println(type);`,
        steps: [
          { en: "Lines 1-2: score is 75, grade awaits a value.", he: "שורות 1-2: score הוא 75 ו-grade מוצהר בלי ערך." },
          { en: "Lines 4-5: both checks fail.", he: "שורות 4-5: 75 >= 90 ו-75 >= 80 נכשלים." },
          { en: "Line 6: 75 >= 70 is true, grade becomes C.", he: "שורה 6: 75 >= 70 נכון, grade מקבל C." },
          { en: "Line 9: prints Grade: C.", he: "שורה 9: מדפיס Grade: C." },
          { en: "Lines 12-16: MON matches neither SAT nor SUN, so default gives Weekday.", he: "שורות 12-16: switch על day שהוא MON: לא SAT ולא SUN, אז default נותן Weekday." },
          { en: "Line 17: prints Weekday.", he: "שורה 17: מדפיס Weekday." }
        ],
        output: `Grade: C
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & ArrayList",
        description: { en: "A Java array is a list of fixed size set at creation that cannot grow. ArrayList is a dynamic list that grows and shrinks as needed, and is what you use in most cases. Generics, the type in angle brackets such as ArrayList<String>, tell the compiler which values are allowed inside, so a type mistake is caught before running. Without ArrayList you would allocate an oversized array up front or copy to a new array on every addition. Arrays.sort sorts an array in place, and Arrays.toString turns an array into readable text, because printing an array directly gives a meaningless code. In Java arrays and ArrayList are different things, and ArrayList has methods like add, remove and size instead of length. Use an array for fixed size and performance, ArrayList when size changes; do not put primitive types like int in an ArrayList, use Integer there.", he: "מערך ב-Java הוא רשימה בגודל קבוע שנקבע ביצירה ואי אפשר להגדיל. ArrayList הוא רשימה דינמית שגדלה וקטנה לפי הצורך, וזה מה שמשתמשים בו ברוב המקרים. גנריות (generics), הטיפוס בסוגריים משולשים כמו ArrayList<String>, אומרות למהדר אילו ערכים מותרים בפנים, כך שטעות טיפוס נתפסת לפני הרצה. בלי ArrayList היינו מקצים מערך גדול מדי מראש או מעתיקים למערך חדש בכל הוספה. Arrays.sort ממיין מערך במקום, ו-Arrays.toString הופך מערך לטקסט קריא להדפסה, כי הדפסה ישירה של מערך נותנת קוד חסר משמעות. הייחוד ב-Java: מערך ו-ArrayList הם שני דברים שונים, ול-ArrayList יש שיטות כמו add, remove ו-size במקום length. משתמשים במערך לגודל קבוע וביצועים, וב-ArrayList כשהגודל משתנה; לא שמים טיפוסים פשוטים כמו int בתוך ArrayList, שם צריך Integer." },
        code: `import java.util.ArrayList;
import java.util.Arrays;

// Fixed array
int[] nums = {3, 1, 4, 1, 5};
Arrays.sort(nums);
System.out.println(Arrays.toString(nums));

// ArrayList — dynamic size
ArrayList<String> list = new ArrayList<>();
list.add("apple");
list.add("banana");
list.add("cherry");
list.remove("apple");
System.out.println(list);
System.out.println("Size: " + list.size());`,
        steps: [
          { en: "Lines 1-2: imports bring in ArrayList and Arrays.", he: "שורות 1-2: import מביא את ArrayList ואת Arrays מהספרייה המובנית; בלי זה המהדר לא מכיר את השמות." },
          { en: "Line 5: a fixed array of five ints.", he: "שורה 5: int[] nums מערך קבוע של חמישה מספרים." },
          { en: "Lines 6-7: sort in place and print [1, 1, 3, 4, 5].", he: "שורות 6-7: Arrays.sort ממיין במקום ל-[1, 1, 3, 4, 5] ו-toString מדפיס אותו קריא." },
          { en: "Line 10: an empty dynamic list of strings.", he: "שורה 10: ArrayList<String> list רשימה דינמית ריקה של טקסטים." },
          { en: "Lines 11-13: add appends apple, banana, cherry.", he: "שורות 11-13: add מוסיף apple, banana, cherry לפי הסדר." },
          { en: "Line 14: remove deletes apple by value.", he: "שורה 14: remove(\"apple\") מוחק לפי ערך, נשארים banana ו-cherry." },
          { en: "Lines 15-16: prints [banana, cherry] and Size: 2.", he: "שורות 15-16: מדפיסים [banana, cherry] ואת הגודל Size: 2." }
        ],
        output: `[1, 1, 3, 4, 5]
[banana, cherry]
Size: 2`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: { en: "String in Java is a class representing text, with built-in methods: toUpperCase for capitals, contains to test presence, replace to substitute, length to count characters, substring to cut a part, and charAt for the character at a position. Java strings are immutable: every method returns a new string and the original stays. That is safe when sharing text between program parts, but joining strings with plus in a loop creates many temporary objects. Without methods you would write loops for every text operation. Indexes start at 0, and substring(0, 5) takes from the first character up to before index 5. In Java you compare string content with equals, not ==, because == checks whether it is the same object in memory. Use methods to process text; for building long text in a loop use StringBuilder.", he: "String ב-Java הוא מחלקה שמייצגת טקסט, עם שיטות מובנות: toUpperCase לאותיות גדולות, contains לבדיקת הימצאות, replace להחלפה, length לספירת תווים, substring לחיתוך חלק ו-charAt לתו במיקום. מחרוזות ב-Java אינן ניתנות לשינוי: כל שיטה מחזירה מחרוזת חדשה והמקור נשאר. זה בטוח כשחולקים טקסט בין חלקי תוכנית, אבל חיבור מחרוזות בלולאה עם פלוס יוצר הרבה אובייקטים זמניים. בלי שיטות היינו כותבים לולאות לכל פעולת טקסט. אינדקסים מתחילים ב-0, ו-substring(0, 5) לוקח מהתו הראשון עד לפני החמישי באינדקס 5. הייחוד ב-Java: משווים תוכן מחרוזות עם equals ולא עם ==, כי == בודק אם זה אותו אובייקט בזיכרון. משתמשים בשיטות לעיבוד טקסט; לבניית טקסט ארוך בלולאה משתמשים ב-StringBuilder." },
        code: `String s = "Hello, World!";

System.out.println(s.toUpperCase());
System.out.println(s.contains("World"));
System.out.println(s.replace("World", "Java"));
System.out.println(s.length());
System.out.println(s.substring(0, 5));
System.out.println(s.charAt(7));`,
        steps: [
          { en: "Line 1: s is Hello, World!", he: "שורה 1: s הוא Hello, World!" },
          { en: "Line 3: prints HELLO, WORLD!", he: "שורה 3: toUpperCase מדפיס HELLO, WORLD!" },
          { en: "Line 4: contains prints true.", he: "שורה 4: contains(\"World\") מדפיס true." },
          { en: "Line 5: replace prints Hello, Java!", he: "שורה 5: replace מחליף World ב-Java ומדפיס Hello, Java!" },
          { en: "Line 6: length() prints 13; note the parentheses, it is a method.", he: "שורה 6: length() מדפיס 13; שימו לב לסוגריים, זו שיטה ולא שדה כמו במערך." },
          { en: "Line 7: substring(0, 5) prints Hello.", he: "שורה 7: substring(0, 5) מדפיס Hello." },
          { en: "Line 8: charAt(7) is the W of World.", he: "שורה 8: charAt(7) הוא התו באינדקס 7, האות W של World, ונדפס W." }
        ],
        output: `HELLO, WORLD!
true
Hello, Java!
13
Hello
W`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: { en: "A class is a template for objects with data and behavior; an object is one instance of it. private hides a field from the outside world, called encapsulation: outsiders cannot change name directly and break the class rules. A constructor is a special method with the class name that runs when an object is created, and this distinguishes the object's field from a parameter of the same name. Inheritance with extends gives Dog everything Animal has, and super calls the parent constructor. @Override marks a method replacing a parent method, such as toString deciding how the object looks as text, and the compiler verifies the name really exists in the parent. Without classes, data and operations would be scattered. In Java every class ultimately inherits from Object, so all have toString. Use a class for something with state and behavior; do not expose fields as public without reason.", he: "מחלקה (class) היא תבנית לאובייקטים עם נתונים והתנהגות; אובייקט הוא מופע אחד ממנה. private מסתיר שדה מהעולם החיצון, וזה נקרא כימוס (encapsulation): מבחוץ אי אפשר לשנות את name ישירות ולשבור את הכללים של המחלקה. בנאי (constructor) הוא שיטה מיוחדת באותו שם כמו המחלקה שרצה ביצירת אובייקט, ו-this מבדיל בין שדה האובייקט לפרמטר באותו שם. ירושה עם extends נותנת ל-Dog את כל מה שיש ל-Animal, ו-super קורא לבנאי האב. @Override מסמן שיטה שמחליפה שיטה מהאב, כמו toString שקובעת איך האובייקט נראה כטקסט, והמהדר בודק שהשם באמת קיים באב. בלי מחלקות נתונים ופעולות היו מפוזרים. הייחוד ב-Java: כל מחלקה יורשת בסופו של דבר מ-Object, ולכן לכולן יש toString. משתמשים במחלקה לדבר עם מצב והתנהגות; לא חושפים שדות כ-public בלי סיבה." },
        code: `public class Animal {
    private String name;
    private String sound;
    
    public Animal(String name, String sound) {
        this.name = name;
        this.sound = sound;
    }
    
    public String speak() {
        return name + " says " + sound + "!";
    }
    
    @Override
    public String toString() {
        return "Animal(" + name + ")";
    }
}

class Dog extends Animal {
    public Dog(String name) {
        super(name, "Woof");
    }
    
    public String fetch() {
        return "Dog fetches!";
    }
}`,
        steps: [
          { en: "Line 1: defines the Animal class.", he: "שורה 1: public class Animal מגדיר את המחלקה." },
          { en: "Lines 2-3: private fields, reachable only inside the class.", he: "שורות 2-3: name ו-sound הם private, נגישים רק מתוך המחלקה." },
          { en: "Lines 5-8: the constructor stores both fields using this.", he: "שורות 5-8: הבנאי מקבל name ו-sound ושומר אותם בשדות בעזרת this." },
          { en: "Lines 10-12: speak returns a sentence with name and sound.", he: "שורות 10-12: speak מחזיר משפט עם השם והקול." },
          { en: "Lines 14-17: toString returns Animal(Rex) when printed.", he: "שורות 14-17: @Override toString מחזיר Animal(Rex) כשמדפיסים את האובייקט." },
          { en: "Line 20: Dog inherits speak and toString.", he: "שורה 20: Dog extends Animal יורש את speak ואת toString." },
          { en: "Lines 21-23: Dog's constructor passes Woof to super.", he: "שורות 21-23: בנאי Dog מקבל שם וקורא ל-super עם Woof קבוע." },
          { en: "Lines 25-27: fetch returns Dog fetches! without the name, because name is private in Animal.", he: "שורות 25-27: fetch שיטה של Dog בלבד, מחזירה Dog fetches! בלי שם הכלב, כי name הוא private של Animal ואי אפשר לגשת אליו מכאן." },
          { en: "Lines 1-28: There is no main, so nothing runs; these are only class definitions.", he: "שורות 1-28: אין כאן main, אז שום דבר לא רץ; זו רק הגדרת מחלקות." }
        ],
        output: `(class definitions — instantiate to call methods)`
      },
      {
        id: "advanced-generics",
        category: "Advanced",
        name: "Generics & Collections",
        description: { en: "Generics let you write code that works on any type without giving up type checking: T is a placeholder for a type decided at the call, such as Integer or String. Without generics you would write a separate version per type or use Object and risk runtime errors. Comparable is an interface, a contract saying the type can compare itself to others, and T extends Comparable<T> guarantees a maximum can be found. A Stream is a processing pipeline: filter selects, mapToInt converts to numbers, sum adds, collect gathers back into a list. A lambda such as n -> n > 3 is a small unnamed function. Without streams you would write loops and intermediate variables for every processing step. In Java the pipeline is readable and declares what you want, not how to iterate. Use streams to process collections; avoid them when you must modify the original collection while processing.", he: "גנריות (generics) מאפשרות לכתוב קוד שעובד על כל טיפוס בלי לוותר על בדיקת טיפוסים: T הוא שם זמני לטיפוס שייקבע בקריאה, כמו Integer או String. בלי גנריות היינו כותבים גרסה נפרדת לכל טיפוס או משתמשים ב-Object ומסתכנים בשגיאות בזמן ריצה. Comparable הוא ממשק, חוזה שאומר שהטיפוס יודע להשוות את עצמו לאחרים, ו-T extends Comparable<T> מבטיח שאפשר למצוא מקסימום. Stream הוא צינור עיבוד: filter מסנן, mapToInt ממיר למספרים, sum מחבר, collect אוסף חזרה לרשימה. למדה (lambda) כמו n -> n > 3 היא פונקציה קטנה בלי שם. בלי Stream היינו כותבים לולאות ומשתני ביניים לכל עיבוד. הייחוד ב-Java: הצינור קריא ומצהיר מה רוצים, לא איך לעבור. משתמשים ב-Stream לעיבוד אוספים; לא משתמשים בו כשצריך לשנות את האוסף המקורי תוך כדי." },
        code: `import java.util.*;
import java.util.stream.*;

public class Main {
    public static <T extends Comparable<T>> T findMax(List<T> list) {
        return Collections.max(list);
    }
    
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(3, 1, 4, 1, 5, 9, 2, 6);
        
        // Stream pipeline
        int sum = numbers.stream()
            .filter(n -> n > 3)
            .mapToInt(Integer::intValue)
            .sum();
        System.out.println("Sum of n>3: " + sum);
        
        // Collect to list
        List<Integer> evens = numbers.stream()
            .filter(n -> n % 2 == 0)
            .collect(Collectors.toList());
        System.out.println("Evens: " + evens);
        
        // Generic method
        System.out.println("Max: " + findMax(numbers));
    }
}`,
        steps: [
          { en: "Lines 1-2: imports for List, Collections and streams.", he: "שורות 1-2: import מביא את java.util, שם List ו-Collections, ואת java.util.stream." },
          { en: "Line 5: generic findMax returns the maximum via Collections.max.", he: "שורה 5: findMax גנרית: T הוא כל טיפוס שיודע להשוות את עצמו, והיא מחזירה את המקסימום בעזרת Collections.max." },
          { en: "Line 10: a fixed list of eight numbers.", he: "שורה 10: numbers רשימה קבועה של שמונה מספרים." },
          { en: "Lines 13-16: filter keeps 4, 5, 9, 6 and sum gives 24.", he: "שורות 13-16: צינור: stream, סינון n > 3 שמשאיר 4, 5, 9, 6, המרה למספרים וחיבור: 24." },
          { en: "Line 17: prints Sum of n>3: 24.", he: "שורה 17: מדפיס Sum of n>3: 24." },
          { en: "Lines 20-23: even filter and collect give [4, 2, 6].", he: "שורות 20-23: סינון זוגיים עם n % 2 == 0, שארית חלוקה ב-2, ואיסוף לרשימה [4, 2, 6] לפי סדר הופעה." },
          { en: "Line 26: findMax returns 9, printing Max: 9.", he: "שורה 26: findMax(numbers) מחזיר 9 ומדפיס Max: 9." }
        ],
        output: `Sum of n>3: 24
Evens: [4, 2, 6]
Max: 9`
      }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    color: "hsl(215, 60%, 53%)",
    icon: "SiCplusplus",
    description: { en: "C++ gives full control over memory and performance, with modern abstractions such as classes, templates and a rich library. It is used for games, engines, browsers and systems where every millisecond matters. The price is complexity: wrong memory management causes crashes, so modern C++ uses smart pointers. Learn it when maximum speed and hardware control are needed.", he: "C++ היא שפה שנותנת שליטה מלאה בזיכרון ובביצועים, עם הפשטות מודרניות כמו מחלקות, תבניות וספרייה עשירה. היא משמשת למשחקים, מנועים, דפדפנים ומערכות שבהן כל מילישנייה חשובה. המחיר הוא מורכבות: ניהול זיכרון שגוי גורם לקריסות, ולכן C++ מודרנית משתמשת במצביעים חכמים. לומדים אותה כשצריך מהירות מקסימלית ושליטה בחומרה." },
    tagline: { en: "Fast. Explicit. In Control.", he: "מהירה. מפורשת. בשליטה." },
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Output",
        description: { en: "cout is C++'s output stream, and the << operator pushes values into it like into a pipe leading to the screen. #include <iostream> brings the input/output definitions from the standard library; without it the compiler does not know cout. A compiler translates C++ code into an executable before running. main is every program's starting point, and return 0 tells the operating system everything finished successfully. endl breaks the line and also flushes the output buffer, which is slower than a plain \\n newline. printf from C is still available, with a template such as %.2f for two decimal digits. In C++, << prints any type without a template, including types you define yourself. Use cout for ordinary output; in a large loop prefer \\n over endl for speed.", he: "cout הוא זרם הפלט של C++, והאופרטור << דוחף ערכים לתוכו כמו לתוך צינור שמוביל למסך. #include <iostream> מביא את הגדרות הקלט והפלט מהספרייה הסטנדרטית, בלי זה המהדר לא מכיר את cout. מהדר הוא התוכנית שמתרגמת קוד C++ לקובץ הרצה לפני שמריצים. main היא נקודת ההתחלה של כל תוכנית, ו-return 0 אומר למערכת ההפעלה שהכול הסתיים בהצלחה. endl יורד שורה וגם מרוקן את מאגר הפלט, מה שאיטי יותר מירידת שורה רגילה עם \\n. printf מהשפה C עדיין זמין, עם תבנית כמו %.2f לשתי ספרות אחרי הנקודה. הייחוד ב-C++: << יודע להדפיס כל טיפוס בלי תבנית, וגם טיפוסים שמגדירים לבד. משתמשים ב-cout לפלט רגיל; בלולאה גדולה מעדיפים \\n על endl בגלל המהירות." },
        code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    
    string name = "Alice";
    int age = 30;
    cout << "Name: " << name << ", Age: " << age << endl;
    
    // Printf style
    printf("Pi = %.2f\\n", 3.14159);
    return 0;
}`,
        steps: [
          { en: "Lines 1-2: includes for output and strings.", he: "שורות 1-2: #include מביא iostream לפלט ו-string לטקסט." },
          { en: "Line 3: using namespace std allows plain cout instead of std::cout.", he: "שורה 3: using namespace std מאפשר לכתוב cout במקום std::cout; נוח בדוגמאות, פחות מומלץ בקבצי כותרת." },
          { en: "Line 5: main is the entry point.", he: "שורה 5: int main() נקודת ההתחלה של התוכנית." },
          { en: "Line 6: prints Hello, World! and a newline.", he: "שורה 6: cout << \"Hello, World!\" << endl מדפיס ויורד שורה." },
          { en: "Lines 8-10: chained << prints Name: Alice, Age: 30.", he: "שורות 8-10: name ו-age מוגדרים, ואז שרשרת << מדפיסה Name: Alice, Age: 30; כל ערך נדחף בתורו." },
          { en: "Line 13: printf prints Pi = 3.14.", he: "שורה 13: printf עם %.2f מדפיס Pi = 3.14, מעוגל לשתי ספרות." },
          { en: "Line 14: return 0 ends successfully.", he: "שורה 14: return 0 מסיים את התוכנית בהצלחה." }
        ],
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: { en: "A variable is a name pointing at a value, and in C++ you must declare the type, the kind of value: int for integers, double for decimals, bool for true or false, string for text. This is static typing: the compiler checks fit before running. auto lets the compiler infer the type from the first value, but the type is fixed afterwards. const makes a variable unchangeable, enforced by the compiler. boolalpha makes cout print true and false as words instead of 1 and 0. Without types the compiler would not know how much memory to allocate per variable, and in C++ memory control is the central point. In C++ a variable is a real place in memory of known size, not just a name. Use auto when the type is obvious or long; avoid it when it hides a type important for understanding.", he: "משתנה הוא שם שמצביע על ערך, וב-C++ חייבים להצהיר על הטיפוס, סוג הערך: int למספר שלם, double לעשרוני, bool לאמת או שקר, string לטקסט. זה טיפוס סטטי: המהדר בודק התאמה לפני הרצה. auto מאפשר למהדר לנחש את הטיפוס מהערך הראשון, אבל הטיפוס קבוע אחר כך. const הופך משתנה לקבוע שאי אפשר לשנות, והמהדר אוכף את זה. boolalpha גורם ל-cout להדפיס true ו-false במילים במקום 1 ו-0. בלי טיפוסים המהדר לא היה יודע כמה זיכרון להקצות לכל משתנה, וב-C++ השליטה בזיכרון היא העניין המרכזי. הייחוד ב-C++: משתנה הוא מקום ממשי בזיכרון בגודל ידוע, לא רק שם. משתמשים ב-auto כשהטיפוס ברור או ארוך; לא משתמשים בו כשזה מסתיר טיפוס חשוב להבנת הקוד." },
        code: `#include <iostream>
using namespace std;

int main() {
    int x = 10;
    double pi = 3.14159;
    bool isActive = true;
    string name = "C++";
    
    // auto (type inference, C++11)
    auto count = 42;
    auto greeting = string("Hello");
    
    // const
    const int MAX = 100;
    
    cout << x << " " << pi << endl;
    cout << boolalpha << isActive << endl;
    cout << count << " " << greeting << endl;
    return 0;
}`,
        steps: [
          { en: "Lines 1-3: include, namespace and main; note <string> is not included explicitly here.", he: "שורות 1-3: include ל-iostream, using namespace std, ופתיחת main. שימו לב ש-string לא הובא כאן במפורש; iostream מביא אותו בעקיפין ברוב המהדרים, אבל נכון יותר לכלול <string> במפורש." },
          { en: "Lines 5-8: four explicitly typed variables.", he: "שורות 5-8: ארבעה משתנים עם טיפוס מפורש." },
          { en: "Lines 11-12: auto infers int and string; the string(...) wrapper matters.", he: "שורות 11-12: auto count מנחש int ו-auto greeting מנחש string כי עטפנו ב-string(...); בלי העטיפה זה היה מצביע לטקסט קבוע." },
          { en: "Line 15: a const that cannot change.", he: "שורה 15: const int MAX קבוע שאי אפשר לשנות." },
          { en: "Line 17: prints 10 3.14159.", he: "שורה 17: מדפיס 10 3.14159." },
          { en: "Line 18: boolalpha prints true as a word.", he: "שורה 18: boolalpha גורם להדפסת true במילה." },
          { en: "Lines 19-20: prints 42 Hello and returns 0.", he: "שורות 19-20: מדפיס 42 Hello ומסיים ב-return 0." }
        ],
        output: `10 3.14159
true
42 Hello`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "Loops",
        description: { en: "A loop repeats an action without rewriting it. Classic for counts with start, condition and step in one line. A vector is a dynamic list from the standard library that grows as needed, unlike a fixed-size array. A range-for loop walks every item in a vector with no counter. const string& means a constant reference: the string is not copied each round, only looked at, and not changed. A reference is another name for the same value in memory. Without loops, processing many items would take many near-identical lines, and without a reference you would copy strings for nothing. In C++ you have full control, choosing copy versus reference for performance. Use range-for with const& for read-only access and classic for when you need the position; do not copy heavy objects in a loop without reason.", he: "לולאה חוזרת על פעולה בלי לכתוב אותה שוב ושוב. for קלאסית מונה עם התחלה, תנאי וקידום בשורה אחת. vector הוא רשימה דינמית מהספרייה הסטנדרטית שגדלה לפי הצורך, בניגוד למערך בגודל קבוע. לולאת range-for עוברת על כל פריט ב-vector בלי מונה. const string& פירושו הפניה קבועה: לא מעתיקים את המחרוזת בכל סיבוב, רק מסתכלים עליה, ולא משנים אותה. הפניה (reference) היא שם נוסף לאותו ערך בזיכרון. בלי לולאות עיבוד הרבה פריטים היה הרבה שורות כמעט זהות, ובלי הפניה היינו מעתיקים מחרוזות סתם. הייחוד ב-C++: שליטה מלאה, בוחרים בין העתקה להפניה לפי ביצועים. משתמשים ב-range-for עם const& לקריאה בלבד, וב-for קלאסית כשצריך מיקום; לא מעתיקים אובייקטים כבדים בלולאה בלי סיבה." },
        code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Classic for
    for (int i = 0; i < 4; i++) {
        cout << i << " ";
    }
    cout << endl;
    
    // Range-based for (C++11)
    vector<string> colors = {"red", "green", "blue"};
    for (const string& c : colors) {
        cout << c << endl;
    }
    return 0;
}`,
        steps: [
          { en: "Lines 1-5: includes and main.", he: "שורות 1-5: כוללים iostream ו-vector ופותחים main." },
          { en: "Line 7: i runs 0, 1, 2, 3.", he: "שורה 7: for עם i מ-0 כל עוד i קטן מ-4, קידום ב-1: i הוא 0, 1, 2, 3." },
          { en: "Lines 8-10: prints the numbers, then a newline.", he: "שורות 8-10: מדפיסים כל מספר עם רווח, ואז endl יורד שורה אחרי 0 1 2 3." },
          { en: "Line 13: a vector of three colors.", he: "שורה 13: vector<string> colors עם שלושה צבעים." },
          { en: "Lines 14-16: c references red, green, blue in turn, no string copies.", he: "שורות 14-16: range-for: c הוא הפניה לכל צבע בתורו, red, green, blue, כל אחד בשורה, בלי העתקת מחרוזות." },
          { en: "Line 17: returns 0.", he: "שורה 17: return 0 מסיים בהצלחה." }
        ],
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: { en: "A while loop repeats its body as long as a condition is true. It fits when the number of rounds is unknown in advance. The danger is an infinite loop if nothing changes the condition; here i grows each round until it passes 5. total += i adds and stores. Note this snippet is not a complete program: there is no include and no main, so it is part of a larger program, and cout and endl assume they were brought in earlier. Without while you would guess the rounds or repeat code. In C++ the condition can be any expression interpreted as true or false, and a non-zero number counts as true, which can surprise. Use while when ending depends on state; when counting to a known number, for is clearer.", he: "לולאת while חוזרת על גוף כל עוד תנאי נכון. היא מתאימה כשמספר הסיבובים לא ידוע מראש. הסכנה היא לולאה אינסופית אם שום דבר לא משנה את התנאי; כאן i גדל בכל סיבוב עד שהוא עובר את 5. total += i מחבר ושומר. שימו לב שהקטע הזה אינו תוכנית שלמה: אין include ואין main, אז הוא חלק מתוך תוכנית גדולה יותר, ו-cout ו-endl מניחים שהובאו קודם. בלי while היינו מנחשים מספר סיבובים או חוזרים על קוד. הייחוד ב-C++: התנאי יכול להיות כל ביטוי שמתפרש כאמת או שקר, ומספר שאינו אפס נחשב אמת, מה שעלול להפתיע. משתמשים ב-while כשהסיום תלוי במצב; כשמונים למספר ידוע, for ברורה יותר." },
        code: `int i = 1, total = 0;
while (i <= 5) {
    total += i;
    i++;
}
cout << "Sum 1-5 = " << total << endl;`,
        steps: [
          { en: "Line 1: i starts at 1, total at 0.", he: "שורה 1: i מתחיל ב-1 ו-total ב-0." },
          { en: "Line 2: checked before each round.", he: "שורה 2: while (i <= 5) נבדק לפני כל סיבוב." },
          { en: "Line 3: total becomes 1, 3, 6, 10, 15.", he: "שורה 3: total += i; מעקב: 1, 3, 6, 10, 15." },
          { en: "Line 4: i++ advances; without it, infinite loop.", he: "שורה 4: i++ מקדם; בלעדיו לולאה אינסופית." },
          { en: "Line 6: at i=6, prints Sum 1-5 = 15.", he: "שורה 6: כש-i הוא 6 מדפיסים Sum 1-5 = 15." }
        ],
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: { en: "A function is a named piece of code you can run again with different inputs; the type before the name is the kind of value returned, and parameters are the inputs. Without functions the same calculation is copied everywhere. Overloading allows two functions with the same name but different parameters, and the compiler chooses by the arguments. A template is a generic function: typename T is a placeholder for a type, and the compiler generates a concrete version for each type used, without losing type checking or runtime speed. The ternary operator, question mark and colon, picks between two values. In C++ templates resolve at compile time, so maxOf works on int, double and string as fast as a dedicated function. Use a template when the algorithm is identical for every type; avoid it when behavior differs fundamentally between types.", he: "פונקציה היא קטע קוד עם שם שאפשר להריץ שוב עם קלטים שונים; הטיפוס לפני השם הוא סוג הערך המוחזר, והפרמטרים הם הקלטים. בלי פונקציות אותו חישוב מועתק בכל מקום. העמסה (overloading) מאפשרת שתי פונקציות באותו שם עם פרמטרים שונים, והמהדר בוחר לפי הארגומנטים. תבנית (template) היא פונקציה גנרית: typename T הוא שם זמני לטיפוס, והמהדר מייצר גרסה ממשית לכל טיפוס שמשתמשים בו, בלי לאבד בדיקת טיפוסים ובלי עלות בזמן ריצה. אופרטור ternary, סימן שאלה ונקודתיים, בוחר בין שני ערכים. הייחוד ב-C++: תבניות נפתרות בזמן הידור, אז maxOf עובד על int, double ו-string באותה מהירות כמו פונקציה ייעודית. משתמשים בתבנית כשהאלגוריתם זהה לכל טיפוס; לא משתמשים בה כשההתנהגות שונה מהותית בין טיפוסים." },
        code: `#include <iostream>
#include <string>
using namespace std;

string greet(string name) {
    return "Hello, " + name + "!";
}

// Overloading
int power(int base, int exp) {
    int r = 1;
    for (int i = 0; i < exp; i++) r *= base;
    return r;
}
double power(double base, int exp) {
    double r = 1;
    for (int i = 0; i < exp; i++) r *= base;
    return r;
}

// Template
template<typename T>
T maxOf(T a, T b) {
    return a > b ? a : b;
}

int main() {
    cout << greet("Alice") << endl;
    cout << power(2, 10) << endl;
    cout << maxOf(3, 7) << endl;
}`,
        steps: [
          { en: "Lines 1-7: includes and greet returning a greeting.", he: "שורות 1-7: כוללים iostream ו-string, ו-greet מקבלת string ומחזירה ברכה." },
          { en: "Lines 10-14: int power multiplies result by base exp times.", he: "שורות 10-14: power ל-int: result מוכפל ב-base בכל סיבוב, exp פעמים." },
          { en: "Lines 15-19: the double overload; the compiler distinguishes by argument type.", he: "שורות 15-19: power ל-double היא העמסה באותו שם; המהדר מבחין לפי טיפוס הארגומנט הראשון." },
          { en: "Lines 22-25: the template maxOf returns the larger of two comparable values.", he: "שורות 22-25: template<typename T> maxOf מחזיר את הגדול מבין שני ערכים מכל טיפוס שאפשר להשוות." },
          { en: "Lines 27-31: main prints Hello, Alice!, 1024 and 7.", he: "שורות 27-31: main מדפיס Hello, Alice!, אחר כך power(2, 10) שהוא 1024, ואחר כך maxOf(3, 7) שהוא 7; המהדר יצר גרסת int של maxOf." }
        ],
        output: `Hello, Alice!
1024
7`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: { en: "A conditional lets a program choose an action based on the situation: if checks, else if another only if the previous failed, else catches the rest, checking top to bottom until the first match. Without conditionals the program always does the same thing. switch picks a branch by one integer value: case is a possible value, break exits the switch, and without break execution falls through to the next branch, sometimes intended, as case 0 and case 6 share code here, sometimes a bug. default catches any other value. Note this snippet is not a complete program; there is no include or main. In C++ switch works only on integer and character values, not on string, unlike Java. Use if for ranges and switch for fixed values; do not forget break unintentionally.", he: "תנאי מאפשר לבחור פעולה לפי מצב: if בודק, else if נוסף רק אם הקודם נכשל, else תופס את השאר, ובודקים מלמעלה למטה עד ההתאמה הראשונה. בלי תנאים התוכנית תמיד עושה אותו דבר. switch בוחר ענף לפי ערך שלם אחד: case הוא ערך אפשרי, break יוצא מה-switch, ובלי break הביצוע נופל לענף הבא, מה שלפעמים רוצים, כמו case 0 ו-case 6 שחולקים את אותו קוד, ולפעמים זו טעות. default תופס כל ערך אחר. שימו לב שהקטע אינו תוכנית שלמה, אין include ו-main. הייחוד ב-C++: switch עובד רק על ערכים שלמים ותווים, לא על string, בניגוד ל-Java. משתמשים ב-if לטווחים וב-switch לערכים קבועים; לא שוכחים break בלי כוונה." },
        code: `int score = 75;
string grade;

if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else                  grade = "F";

cout << "Grade: " << grade << endl;

// Switch
int day = 1;
switch (day) {
    case 0: case 6:
        cout << "Weekend" << endl; break;
    default:
        cout << "Weekday" << endl;
}`,
        steps: [
          { en: "Lines 1-2: score is 75, grade is an empty string.", he: "שורות 1-2: score הוא 75 ו-grade מוצהר כ-string ריק." },
          { en: "Lines 4-5: both checks fail.", he: "שורות 4-5: 75 >= 90 ו-75 >= 80 נכשלים." },
          { en: "Line 6: grade becomes C.", he: "שורה 6: 75 >= 70 נכון, grade מקבל C." },
          { en: "Line 9: prints Grade: C.", he: "שורה 9: מדפיס Grade: C." },
          { en: "Lines 12-18: day=1 hits default and prints Weekday; 0 or 6 would print Weekend.", he: "שורות 12-18: switch על day שהוא 1: לא 0 ולא 6, אז default מדפיס Weekday. אילו day היה 0 או 6, היה נדפס Weekend וה-break היה עוצר שם." }
        ],
        output: `Grade: C
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & Vectors",
        description: { en: "A static array in C++ is a fixed-size list in contiguous memory, and a vector is a dynamic list that grows as needed and knows its size. sort from <algorithm> sorts a range between two pointers or iterators, markers of a position inside a collection; arr + 5 points past the last element, because the end in C++ is always excluded. Without vector you would manage size and memory by hand and risk overrunning. push_back appends at the end, and erase with begin deletes the first element and shifts the rest, a relatively expensive operation. In C++ a vector keeps elements contiguous in memory, so index access is as fast as an array, but the size is flexible. Use vector almost always; a static array only when size is fixed and known ahead. Do not erase from the front in a loop, it is slow.", he: "מערך סטטי ב-C++ הוא רשימה בגודל קבוע בזיכרון רציף, ו-vector הוא רשימה דינמית שגדלה לפי הצורך ויודעת את גודלה. sort מהספרייה <algorithm> ממיין טווח בין שני מצביעים או איטרטורים, סמנים למיקום בתוך אוסף; arr + 5 מצביע אחרי האיבר האחרון, כי הסוף ב-C++ תמיד לא נכלל. בלי vector היינו מנהלים גודל וזיכרון ידנית ומסתכנים בחריגה. push_back מוסיף בסוף, ו-erase עם begin מוחק את האיבר הראשון ומזיז את השאר, פעולה יקרה יחסית. הייחוד ב-C++: vector שומר איברים ברצף בזיכרון, אז גישה לפי אינדקס מהירה כמו במערך, אבל הגודל גמיש. משתמשים ב-vector כמעט תמיד; במערך סטטי רק כשגודל קבוע וידוע מראש. לא מוחקים מההתחלה בלולאה, זה איטי." },
        code: `#include <vector>
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    // Static array
    int arr[] = {3, 1, 4, 1, 5};
    sort(arr, arr + 5);
    for (int n : arr) cout << n << " ";
    cout << endl;
    
    // Vector — dynamic
    vector<string> v = {"apple","banana","cherry"};
    v.push_back("date");
    v.erase(v.begin()); // remove first
    
    for (const auto& s : v) cout << s << " ";
    cout << endl;
    return 0;
}`,
        steps: [
          { en: "Lines 1-6: includes and main.", he: "שורות 1-6: כוללים vector, algorithm ו-iostream ופותחים main." },
          { en: "Line 8: a fixed array of five ints.", he: "שורה 8: int arr[] מערך קבוע של חמישה מספרים; המהדר סופר את הגודל מהערכים." },
          { en: "Line 9: sorts all five elements.", he: "שורה 9: sort(arr, arr + 5) ממיין את כל חמשת האיברים ל-1 1 3 4 5." },
          { en: "Lines 10-11: prints 1 1 3 4 5 and a newline.", he: "שורות 10-11: range-for מדפיס 1 1 3 4 5 ואז יורד שורה." },
          { en: "Line 14: a vector of three strings.", he: "שורה 14: vector<string> v עם apple, banana, cherry." },
          { en: "Line 15: appends date.", he: "שורה 15: push_back(\"date\") מוסיף בסוף." },
          { en: "Line 16: erases apple, shifting the rest left.", he: "שורה 16: erase(v.begin()) מוחק את apple ומזיז את השאר שמאלה." },
          { en: "Lines 18-20: prints banana cherry date and finishes.", he: "שורות 18-20: מדפיסים banana cherry date, יורדים שורה ומסיימים." }
        ],
        output: `1 1 3 4 5 
banana cherry date`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: { en: "string in C++ is a standard library class managing text and its memory itself, unlike C where text is a manual character array. length counts characters, substr cuts a part from a position with a given length, and find searches for a piece and returns its position, or the special value npos when not found. size_t is a non-negative integer type for sizes and positions. replace substitutes a segment starting at a position with given length by other text, changing the string itself, unlike Java where strings are immutable. Without string you would allocate character arrays, track length, and risk memory overruns. In C++ string is mutable and grows automatically. Use it for all text; avoid manual char arrays except when working with a C library.", he: "string ב-C++ הוא מחלקה מהספרייה הסטנדרטית שמנהלת טקסט ואת הזיכרון שלו לבד, בניגוד ל-C שם טקסט הוא מערך תווים ידני. length סופר תווים, substr חותך חלק החל ממיקום ובאורך נתון, ו-find מחפש קטע ומחזיר את מיקומו, או את הערך המיוחד npos כשלא נמצא. size_t הוא טיפוס שלם לא שלילי לגדלים ולמיקומים. replace מחליף קטע החל ממיקום ובאורך נתון בטקסט אחר, ומשנה את המחרוזת עצמה, בניגוד ל-Java שם מחרוזות לא משתנות. בלי string היינו מקצים מערכי תווים, עוקבים אחרי אורך ומסתכנים בחריגת זיכרון. הייחוד ב-C++: string ניתן לשינוי וגדל אוטומטית. משתמשים בו לכל טקסט; לא משתמשים במערך char ידני אלא כשעובדים מול ספריית C." },
        code: `#include <string>
#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    string s = "Hello, World!";
    
    cout << s.length() << endl;
    cout << s.substr(0, 5) << endl;
    cout << (s.find("World") != string::npos) << endl;
    
    // Replace
    size_t pos = s.find("World");
    s.replace(pos, 5, "C++");
    cout << s << endl;
    return 0;
}`,
        steps: [
          { en: "Lines 1-6: includes and main; algorithm is not really needed here.", he: "שורות 1-6: כוללים string, algorithm ו-iostream ופותחים main; algorithm לא נחוץ כאן באמת." },
          { en: "Line 7: s is Hello, World!", he: "שורה 7: s הוא Hello, World!" },
          { en: "Line 9: prints 13.", he: "שורה 9: s.length() מדפיס 13." },
          { en: "Line 10: prints Hello.", he: "שורה 10: s.substr(0, 5) חותך חמישה תווים מההתחלה ומדפיס Hello." },
          { en: "Line 11: find succeeds, so it prints 1 for true.", he: "שורה 11: find(\"World\") שונה מ-npos, אז הביטוי נכון ונדפס 1, כי bool נדפס כמספר בלי boolalpha." },
          { en: "Lines 14-16: pos is 7; replace prints Hello, C++!", he: "שורות 14-16: pos הוא מיקום World, שהוא 7; replace מחליף חמישה תווים שם ב-C++ ומדפיס Hello, C++!" },
          { en: "Line 17: returns 0.", he: "שורה 17: return 0 מסיים." }
        ],
        output: `13
Hello
1
Hello, C++!`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: { en: "A class in C++ is a template for objects with data and behavior. protected means a field is reachable by the class and its heirs but not from outside, and public is reachable by everyone. A constructor with an initializer list, the colon followed by name(name), initializes fields before the constructor body, the efficient and correct way. virtual means a method can be replaced in inheritance, and = 0 makes it pure virtual: Animal has no implementation, a plain Animal cannot be created, and every heir must implement speak. That is an abstract class. A virtual destructor, virtual ~Animal, ensures correct cleanup when deleting through a parent pointer. Without virtual, a call through an Animal pointer would run the parent version even on a dog. In C++ polymorphism, the same call behaving by the real type, happens only through a pointer or reference with virtual. Use it for a family of types with shared behavior; never forget a virtual destructor in a parent class.", he: "מחלקה ב-C++ היא תבנית לאובייקטים עם נתונים והתנהגות. protected אומר ששדה נגיש למחלקה ולירושותיה אבל לא מבחוץ, ו-public נגיש לכולם. בנאי עם רשימת אתחול, הנקודתיים ואחריהן name(name), מאתחל שדות לפני גוף הבנאי, וזו הדרך היעילה והנכונה. virtual אומר ששיטה יכולה להיות מוחלפת בירושה, ו-= 0 הופך אותה לווירטואלית טהורה: ל-Animal אין מימוש, אי אפשר ליצור Animal סתם, וכל יורש חייב לממש speak. זה נקרא מחלקה מופשטת. הורס וירטואלי, virtual ~Animal, מבטיח ניקוי נכון כשמוחקים דרך מצביע לאב. בלי virtual, קריאה דרך מצביע Animal הייתה מפעילה את גרסת האב גם על כלב. הייחוד ב-C++: פולימורפיזם, אותה קריאה מתנהגת לפי הטיפוס האמיתי, קורה רק דרך מצביע או הפניה ועם virtual. משתמשים בזה כשיש משפחת טיפוסים עם התנהגות משותפת; לא שוכחים הורס וירטואלי במחלקת אב." },
        code: `#include <iostream>
#include <string>
using namespace std;

class Animal {
protected:
    string name;
public:
    Animal(string name) : name(name) {}
    
    virtual string speak() = 0;  // pure virtual
    
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    Dog(string name) : Animal(name) {}
    
    string speak() override {
        return name + " says Woof!";
    }
};

int main() {
    Animal* a = new Dog("Rex");
    cout << a->speak() << endl;
    delete a;
}`,
        steps: [
          { en: "Lines 1-5: includes and the Animal class.", he: "שורות 1-5: כוללים iostream ו-string ומגדירים class Animal." },
          { en: "Lines 6-7: name is protected for heirs only.", he: "שורות 6-7: name הוא protected, היורשים רואים אותו אבל הקוד מבחוץ לא." },
          { en: "Line 9: the constructor initializes name in the initializer list.", he: "שורה 9: הבנאי מאתחל את name ברשימת אתחול; הגוף ריק כי אין עוד עבודה." },
          { en: "Line 11: a pure virtual method with no implementation.", he: "שורה 11: virtual string speak() = 0 שיטה וירטואלית טהורה בלי מימוש." },
          { en: "Line 13: a default virtual destructor.", he: "שורה 13: הורס וירטואלי ברירת מחדל לניקוי נכון." },
          { en: "Line 16: Dog publicly inherits Animal.", he: "שורה 16: Dog יורש מ-Animal בירושה ציבורית." },
          { en: "Line 18: Dog's constructor forwards the name.", he: "שורה 18: בנאי Dog מעביר את השם לבנאי Animal." },
          { en: "Lines 20-22: speak with override implements the pure virtual method.", he: "שורות 20-22: speak עם override מממש את השיטה הטהורה ומחזיר Rex says Woof! עבור Rex; override גורם למהדר לבדוק שהחתימה נכונה." },
          { en: "Line 26: creates a Dog on the heap, pointed to as Animal.", he: "שורה 26: Animal* a = new Dog(\"Rex\") יוצר כלב בזיכרון דינמי ומצביע אליו כ-Animal." },
          { en: "Line 27: virtual dispatch prints Rex says Woof!", he: "שורה 27: a->speak() מפעיל את גרסת Dog בזכות virtual ומדפיס Rex says Woof! החץ גישה דרך מצביע." },
          { en: "Line 28: delete frees the memory; without it, a leak.", he: "שורה 28: delete a משחרר את הזיכרון; בלי זה יש דליפת זיכרון." }
        ],
        output: `Rex says Woof!`
      },
      {
        id: "advanced-pointers",
        category: "Advanced",
        name: "Pointers & Smart Pointers",
        description: { en: "A pointer is a variable holding a memory address, where a value lives, not the value itself. & gives a variable's address and * reads or writes the value at that address. Without pointers you cannot build structures that grow at runtime, like a linked list where each node points to the next, or share one object between places. The danger: a pointer to freed or never-allocated memory causes crashes or silent corruption. A smart pointer, shared_ptr, wraps a raw pointer and counts how many owners an object has; when the count reaches zero the memory frees itself. make_shared creates an object and smart pointer safely. nullptr means 'points nowhere'. In modern C++ you almost never write new and delete by hand; smart pointers and vector manage memory. Use shared_ptr for shared ownership and unique_ptr for a single owner; do not use a raw pointer for ownership.", he: "מצביע (pointer) הוא משתנה ששומר כתובת בזיכרון, המקום שבו ערך נמצא, ולא את הערך עצמו. & נותן את הכתובת של משתנה ו-* קורא או כותב את הערך שבכתובת. בלי מצביעים אי אפשר לבנות מבנים שגדלים בזמן ריצה, כמו רשימה מקושרת שבה כל חוליה מצביעה לבאה, או לחלוק אותו אובייקט בין מקומות. הסכנה: מצביע לזיכרון ששוחרר או שמעולם לא הוקצה גורם לקריסה או לשחיתות שקטה. מצביע חכם, shared_ptr, עוטף מצביע גולמי וסופר כמה בעלים יש לאובייקט; כשהספירה מגיעה לאפס הזיכרון משתחרר לבד. make_shared יוצר אובייקט ומצביע חכם בבטחה. nullptr הוא ערך 'לא מצביע לשום מקום'. הייחוד ב-C++ המודרנית: כמעט לא כותבים new ו-delete ידנית, נותנים למצביעים חכמים ול-vector לנהל זיכרון. משתמשים ב-shared_ptr כשבעלות משותפת, וב-unique_ptr כשבעלים אחד; לא משתמשים במצביע גולמי לבעלות." },
        code: `#include <iostream>
#include <memory>
using namespace std;

struct Node {
    int value;
    shared_ptr<Node> next;
    Node(int v) : value(v), next(nullptr) {}
};

int main() {
    // Raw pointer
    int x = 42;
    int* ptr = &x;
    cout << "Value: " << *ptr << endl;
    cout << "Address: " << ptr << endl;
    
    // Smart pointer (no manual delete)
    auto n1 = make_shared<Node>(1);
    auto n2 = make_shared<Node>(2);
    auto n3 = make_shared<Node>(3);
    n1->next = n2;
    n2->next = n3;
    
    // Traverse the linked list
    auto cur = n1;
    while (cur) {
        cout << cur->value << " ";
        cur = cur->next;
    }
    cout << endl;
    // Memory freed automatically!
    return 0;
}`,
        steps: [
          { en: "Lines 1-3: includes, including memory for shared_ptr.", he: "שורות 1-3: כוללים iostream ו-memory, שם shared_ptr." },
          { en: "Lines 5-9: Node holds a value and a shared_ptr to the next node.", he: "שורות 5-9: struct Node עם value ו-next שהוא shared_ptr לחוליה הבאה; הבנאי מאתחל value ו-next ל-nullptr." },
          { en: "Lines 13-14: ptr holds the address of x.", he: "שורות 13-14: x הוא 42 ו-ptr שומר את כתובתו בעזרת &." },
          { en: "Line 15: *ptr reads the value, printing Value: 42.", he: "שורה 15: *ptr קורא את הערך שבכתובת ומדפיס Value: 42." },
          { en: "Line 16: prints the address itself, which changes each run.", he: "שורה 16: מדפיס את הכתובת עצמה, מספר הקסדצימלי שמשתנה בכל הרצה." },
          { en: "Lines 19-21: three nodes created with make_shared.", he: "שורות 19-21: שלוש חוליות נוצרות עם make_shared, ערכים 1, 2, 3." },
          { en: "Lines 22-23: linking n1 to n2 to n3 forms the list.", he: "שורות 22-23: מחברים: n1 מצביע ל-n2 ו-n2 ל-n3, נוצרה רשימה מקושרת." },
          { en: "Lines 26-30: traversal prints 1 2 3 until nullptr stops it.", he: "שורות 26-30: cur עובר חוליה חוליה: מדפיס ערך ועובר ל-next, עד nullptr שעוצר את הלולאה. נדפס 1 2 3." },
          { en: "Line 33: on exit the smart pointers free all nodes automatically.", he: "שורה 33: return 0; ביציאה מ-main המצביעים החכמים משחררים את כל החוליות לבד, בלי delete." }
        ],
        output: `Value: 42
Address: 0x7ffd...
1 2 3`
      }
    ]
  }
];
