import type { UniqueFeature } from "./learning";

export const advancedFeatures: UniqueFeature[] = [
  // HTML
  {
    langId: "html",
    title: { en: "ARIA accessibility in depth", he: "נגישות ARIA לעומק" },
    description: {
      en: "Use ARIA only when native HTML cannot express the widget, because a real button already brings focus, keyboard handling and the correct role for free. aria-expanded and aria-controls describe disclosure state, aria-labelledby names a region, and an aria-live status region announces changes without moving focus. The classic pitfall is adding role=button to a div and forgetting Enter, Space and focus, or hiding focusable content with aria-hidden.",
      he: "משתמשים ב-ARIA רק כש-HTML טבעי לא יכול לבטא את הרכיב, כי כפתור אמיתי כבר מביא פוקוס, טיפול במקלדת ותפקיד נכון בחינם. המאפיינים aria-expanded ו-aria-controls מתארים מצב פתיחה, aria-labelledby נותן שם לאזור, ואזור aria-live מכריז על שינויים בלי להזיז פוקוס. המלכודת הקלאסית היא להוסיף role=button ל-div ולשכוח Enter, רווח ופוקוס, או להסתיר תוכן שניתן להגיע אליו עם aria-hidden."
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
      en: "A custom element packages markup, behavior and styles into a reusable tag that works in any framework or none at all. Shadow DOM encapsulates the internals so page CSS does not leak in and component CSS does not leak out, while slots project light-DOM children into the layout and CSS variables still inherit across the boundary. Common pitfalls are calling attachShadow twice, expecting shadow DOM to be a security boundary, and forgetting that form controls inside need extra work to submit with the outer form.",
      he: "אלמנט מותאם אורז מבנה, התנהגות ועיצוב לתגית אחת לשימוש חוזר שעובדת בכל מסגרת או בלי מסגרת בכלל. Shadow DOM מכמס את הפנים כך ש-CSS של הדף לא דולף פנימה ו-CSS של הרכיב לא דולף החוצה, בעוד slots משליכים ילדים מה-DOM הרגיל לתוך הפריסה ומשתני CSS עדיין עוברים בירושה מעבר לגבול. מלכודות נפוצות הן קריאה כפולה ל-attachShadow, ציפייה ש-shadow DOM יהיה גבול אבטחה, ושכחה שפקדי טופס בפנים דורשים עבודה נוספת כדי להישלח עם הטופס החיצוני."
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
      en: "Give the browser hints so it downloads the right bytes early: srcset with sizes lets it pick an image that fits the screen, width and height reserve space and prevent layout shift, and loading=lazy defers below-the-fold images. Preload and fetchpriority=high are reserved for the one hero image that decides Largest Contentful Paint. The classic pitfall is lazy-loading that hero image, or preloading everything, which wastes bandwidth and makes the important resource slower.",
      he: "נותנים לדפדפן רמזים כדי שיוריד את הבייטים הנכונים מוקדם: srcset עם sizes מאפשר לו לבחור תמונה שמתאימה למסך, width ו-height שומרים מקום ומונעים קפיצות פריסה, ו-loading=lazy דוחה תמונות מתחת לקפל. שומרים preload ו-fetchpriority=high לתמונת ה-hero האחת שקובעת את זמן הציור הגדול ביותר. המלכודת הקלאסית היא טעינה עצלה דווקא של תמונת ה-hero, או preload להכול, שמבזבז רוחב פס ומאט את המשאב החשוב."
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
    title: { en: "Container queries and :has() in depth", he: "שאילתות קונטיינר ו-:has() לעומק" },
    description: {
      en: "Container queries style a component by the size of its own box, so the same card works in a narrow sidebar and a wide main column without viewport breakpoints. The :has() selector finally styles a parent by its children, for example a card that contains an image or a form that contains an invalid field. Watch out: container-type inline-size applies containment, so the box no longer sizes to its content on that axis, and :has() takes the specificity of its most specific argument.",
      he: "שאילתות קונטיינר מעצבות רכיב לפי גודל הקופסה שלו עצמו, כך שאותו כרטיס עובד בסרגל צד צר ובעמודה ראשית רחבה בלי נקודות שבירה של החלון. הסלקטור :has() סוף סוף מעצב אב לפי ילדיו, למשל כרטיס שמכיל תמונה או טופס שמכיל שדה לא תקין. שימו לב: container-type inline-size מפעיל containment, כך שהקופסה כבר לא מתאימה את גודלה לתוכן בציר הזה, ו-:has() מקבל את ה-specificity של הארגומנט הספציפי ביותר שלו."
    },
    code: `.card-wrap { container-type: inline-size; container-name: card; }

.card { display: grid; gap: 0.75rem; padding: 1rem; }

/* Only cards that actually contain an image get two columns */
.card:has(> img) { grid-template-columns: 1fr; }
@container card (min-width: 480px) {
  .card:has(> img) { grid-template-columns: 160px 1fr; }
  .card h3 { font-size: 1.4rem; }
}

/* Style the parent by the state of its children */
label:has(input:checked) { font-weight: 700; }
form:has(input:invalid) button[type="submit"] { opacity: 0.5; }
article:has(h2 + p) h2 { margin-bottom: 0.25rem; }`
  },
  {
    langId: "css",
    title: { en: "Advanced animations, transitions and reduced motion", he: "אנימציות ו-transitions מתקדמות ו-prefers-reduced-motion" },
    description: {
      en: "Animate transform and opacity, which the compositor can move on the GPU without recalculating layout, and name the exact properties in a transition instead of transitioning all. Keyframes with fill-mode both hold the first and last states so elements do not flash before or after the animation. Always honor prefers-reduced-motion by removing non-essential movement, because large motion can make some users physically ill, and avoid animating width, top or margin, which forces layout on every frame.",
      he: "מנפישים transform ו-opacity, שה-compositor יכול להזיז על ה-GPU בלי לחשב פריסה מחדש, ומציינים ב-transition את המאפיינים המדויקים במקום להנפיש הכול. Keyframes עם fill-mode both מחזיקים את המצב הראשון והאחרון כך שאלמנטים לא מהבהבים לפני האנימציה או אחריה. תמיד מכבדים prefers-reduced-motion ומסירים תנועה לא חיונית, כי תנועה גדולה יכולה לגרום לחלק מהמשתמשים להרגיש רע פיזית, ונמנעים מהנפשת width, top או margin שמכריחה חישוב פריסה בכל פריים."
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
      en: "Cascade layers let you declare the order in which whole groups of styles win, so utilities can beat components without specificity wars or !important. Unlayered styles beat layered ones, which surprises everyone the first time, and !important reverses layer order, so an important rule in an early layer wins over later layers. Use :where() for zero-specificity defaults that are easy to override, and remember :is() and :has() take the specificity of their most specific argument.",
      he: "שכבות cascade מאפשרות להצהיר על הסדר שבו קבוצות שלמות של סגנונות מנצחות, כך ש-utilities יכולים לגבור על רכיבים בלי מלחמות specificity ובלי !important. סגנונות בלי שכבה גוברים על סגנונות בשכבה, וזה מפתיע את כולם בפעם הראשונה, ו-!important הופך את סדר השכבות, כך שכלל important בשכבה מוקדמת מנצח שכבות מאוחרות. משתמשים ב-:where() לברירות מחדל עם specificity אפס שקל לדרוס, וזוכרים ש-:is() ו-:has() מקבלים את ה-specificity של הארגומנט הספציפי ביותר שלהם."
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
    title: { en: "Closures, scope and the event loop in depth", he: "סגירות, scope ו-event loop לעומק" },
    description: {
      en: "Each iteration of a let loop creates a fresh binding, so closures capture 0, 1, 2, while var shares one binding and every closure sees the final value. The event loop runs all synchronous code first, then drains the microtask queue (Promise callbacks and queueMicrotask), and only then takes the next macrotask such as a timer. The classic pitfall is expecting setTimeout with 0 to run immediately, or blocking the single thread with heavy synchronous work so clicks and rendering freeze.",
      he: "כל סיבוב של לולאת let יוצר קישור חדש, כך שסגירות לוכדות 0, 1, 2, בעוד var חולק קישור אחד וכל סגירה רואה את הערך הסופי. ה-event loop מריץ קודם את כל הקוד הסינכרוני, אחר כך מרוקן את תור ה-microtasks (קריאות Promise ו-queueMicrotask), ורק אז לוקח את ה-macrotask הבא כמו טיימר. המלכודת הקלאסית היא לצפות ש-setTimeout עם 0 ירוץ מיד, או לחסום את החוט היחיד בעבודה סינכרונית כבדה כך שלחיצות וציור קופאים."
    },
    code: `const withLet = [];
for (let i = 0; i < 3; i++) withLet.push(() => i);
console.log(withLet.map(f => f()));   // fresh binding per iteration

const withVar = [];
for (var j = 0; j < 3; j++) withVar.push(() => j);
console.log(withVar.map(f => f()));   // one shared binding

console.log("1 sync");
setTimeout(() => console.log("4 timer (macrotask)"), 0);
Promise.resolve().then(() => console.log("3 promise (microtask)"));
queueMicrotask(() => console.log("3b queueMicrotask"));
console.log("2 sync end");`,
    output: `[ 0, 1, 2 ]
[ 3, 3, 3 ]
1 sync
2 sync end
3 promise (microtask)
3b queueMicrotask
4 timer (macrotask)`
  },
  {
    langId: "javascript",
    title: { en: "Proxy and Reflect", he: "Proxy ו-Reflect" },
    description: {
      en: "A Proxy wraps an object and intercepts operations such as get, set and has, which powers validation, defaults, logging and the reactivity systems inside modern frameworks. Inside a trap, Reflect performs the original operation with the correct receiver, so getters and inheritance keep working. The pitfall is breaking invariants, for example reporting a non-configurable property as missing, which makes the engine throw, and proxies also break identity checks because proxy !== target.",
      he: "Proxy עוטף אובייקט ומיירט פעולות כמו get, set ו-has, וזה מפעיל ולידציה, ערכי ברירת מחדל, לוגים ומערכות הריאקטיביות בתוך מסגרות מודרניות. בתוך trap, Reflect מבצע את הפעולה המקורית עם ה-receiver הנכון, כך ש-getters וירושה ממשיכים לעבוד. המלכודת היא לשבור invariants, למשל לדווח שמאפיין שאינו ניתן להגדרה חסר, מה שגורם למנוע לזרוק שגיאה, ופרוקסים גם שוברים בדיקות זהות כי proxy אינו שווה ל-target."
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
      en: "A generator function pauses at each yield and resumes on next(), so it can describe infinite sequences and lazy pipelines that compute values only when consumed. Anything with a Symbol.iterator method works with for...of, spread and destructuring, and yield* delegates to another iterable. The pitfall is that a generator is single-use: once exhausted it stays empty, so spreading it twice gives an empty second result instead of restarting.",
      he: "פונקציית גנרטור עוצרת בכל yield וממשיכה ב-next(), כך שהיא יכולה לתאר רצפים אינסופיים וצינורות עצלים שמחשבים ערכים רק כשצורכים אותם. כל דבר עם שיטת Symbol.iterator עובד עם for...of, פיזור ופירוק, ו-yield* מאציל לאיטרבילי אחר. המלכודת היא שגנרטור הוא חד פעמי: אחרי שהתרוקן הוא נשאר ריק, כך שפיזור שני שלו נותן תוצאה ריקה במקום להתחיל מחדש."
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
      en: "Generics are invariant, so a List<Integer> is not a List<Number>, and wildcards restore flexibility exactly where it is safe. Remember PECS: Producer Extends, Consumer Super, meaning read from a List<? extends Number> and write into a List<? super Integer>. The pitfall is trying to add to an extends list, which the compiler rightly rejects because it cannot know the real element type, and type erasure means instanceof List<String> is not allowed at runtime.",
      he: "גנריקס הם invariant, כך ש-List<Integer> אינו List<Number>, ותווי כלל מחזירים גמישות בדיוק היכן שזה בטוח. זוכרים PECS: Producer Extends, Consumer Super, כלומר קוראים מ-List<? extends Number> וכותבים לתוך List<? super Integer>. המלכודת היא לנסות להוסיף לרשימת extends, שהמהדר בצדק דוחה כי אינו יכול לדעת את טיפוס האיבר האמיתי, ומחיקת הטיפוסים אומרת ש-instanceof List<String> אינו מותר בזמן ריצה."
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
      en: "Collectors compose: groupingBy with a downstream collector counts, averages or summarizes each group in one pass, partitioningBy splits by a boolean predicate, and teeing runs two collectors over the same stream and merges their results. Supply a TreeMap when you need deterministic key order, because the default grouping map makes no ordering promise. The pitfall is reusing a stream after a terminal operation, which throws IllegalStateException, and reaching for parallelStream on small data, where thread overhead costs more than it saves.",
      he: "Collectors מתחברים: groupingBy עם collector במורד הזרם סופר, ממצע או מסכם כל קבוצה במעבר אחד, partitioningBy מפצל לפי פרדיקט בוליאני, ו-teeing מריץ שני collectors על אותו stream וממזג את תוצאותיהם. מספקים TreeMap כשצריכים סדר מפתחות קבוע, כי מפת הקיבוץ הרגילה לא מבטיחה שום סדר. המלכודת היא שימוש חוזר ב-stream אחרי פעולת סיום, שזורק IllegalStateException, ופנייה ל-parallelStream על נתונים קטנים, שם עלות החוטים עולה על החיסכון."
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
      en: "Virtual threads (Java 21) are cheap enough to create one per task, so blocking code like JDBC calls or HTTP requests scales to huge numbers of concurrent operations without reactive rewrites. Use them for I/O-bound work through Executors.newVirtualThreadPerTaskExecutor, and keep CPU-bound work on a bounded platform-thread pool. The pitfall is pooling virtual threads or synchronizing around blocking calls, which pins the carrier thread and quietly destroys the benefit.",
      he: "חוטים וירטואליים (Java 21) זולים מספיק כדי ליצור אחד לכל משימה, כך שקוד חוסם כמו קריאות JDBC או בקשות HTTP מתרחב למספר עצום של פעולות במקביל בלי שכתוב ריאקטיבי. משתמשים בהם לעבודה שמחכה לקלט/פלט דרך Executors.newVirtualThreadPerTaskExecutor, ומשאירים עבודה כבדה בחישוב למאגר חוטי פלטפורמה מוגבל. המלכודת היא למחזר חוטים וירטואליים במאגר או לסנכרן סביב קריאות חוסמות, מה שמצמיד את חוט הנשיאה והורס בשקט את היתרון."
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
      en: "Moving transfers ownership of a resource such as a heap buffer instead of copying it, which makes returning large objects and inserting into containers cheap. std::move itself moves nothing, it only casts to an rvalue so a move constructor or move assignment can steal the guts, and std::forward preserves lvalue or rvalue-ness through a template. The pitfall is using a moved-from object as if it still held its data, or forgetting noexcept on move operations, which makes vector fall back to copying during reallocation.",
      he: "העברה מעבירה בעלות על משאב כמו באפר בערימה במקום להעתיק אותו, מה שהופך החזרת אובייקטים גדולים והכנסה למכולות לזולות. std::move עצמו לא מעביר כלום, הוא רק ממיר ל-rvalue כך שבנאי העברה או השמת העברה יכולים לגנוב את התוכן, ו-std::forward שומר על היות הערך lvalue או rvalue דרך תבנית. המלכודת היא להשתמש באובייקט שהועבר ממנו כאילו הנתונים עוד אצלו, או לשכוח noexcept בפעולות העברה, מה שגורם ל-vector לחזור להעתקה בזמן הקצאה מחדש."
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
      en: "Concepts name the requirements a template places on its type, so an invalid call fails with a readable message at the call site instead of pages of errors inside the template body. They also let overloads be selected by capability, such as integral versus floating point, without tag tricks. The pitfall is over-constraining with requirements the algorithm does not actually need, which rejects perfectly usable types, or assuming a concept checks behavior when it only checks that expressions compile.",
      he: "Concepts נותנים שם לדרישות שתבנית מציבה על הטיפוס שלה, כך שקריאה לא תקינה נכשלת עם הודעה קריאה במקום הקריאה במקום עמודי שגיאות בתוך גוף התבנית. הם גם מאפשרים לבחור עומס לפי יכולת, כמו שלם מול עשרוני, בלי טריקים של תגיות. המלכודת היא להגביל יותר מדי בדרישות שהאלגוריתם לא באמת צריך, מה שדוחה טיפוסים שמישים לגמרי, או להניח ש-concept בודק התנהגות כשהוא רק בודק שביטויים מתקמפלים."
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
      en: "unique_ptr expresses sole ownership with zero overhead, shared_ptr shares ownership through a reference count, and weak_ptr observes a shared object without keeping it alive. That last one breaks ownership cycles, such as parent and child pointing at each other, which would otherwise leak forever because neither count reaches zero. The pitfall is reaching for shared_ptr by default, or calling lock() on a weak_ptr without checking whether the object already died.",
      he: "unique_ptr מבטא בעלות יחידה בלי עלות, shared_ptr חולק בעלות דרך מונה הפניות, ו-weak_ptr צופה באובייקט משותף בלי להשאיר אותו בחיים. האחרון שובר מעגלי בעלות, כמו אב ובן שמצביעים זה על זה, שאחרת היו דולפים לנצח כי אף מונה לא מגיע לאפס. המלכודת היא לפנות ל-shared_ptr כברירת מחדל, או לקרוא lock() על weak_ptr בלי לבדוק אם האובייקט כבר מת."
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
      en: "An array name decays to a pointer to its first element in most expressions, so arr[i], *(arr + i) and i[arr] are the same access, and pointer arithmetic is scaled by the element size automatically. Subtracting two pointers into the same array gives the distance in elements, and a one-past-the-end pointer is legal to hold and compare but never to dereference. The classic pitfalls are sizeof on a decayed pointer parameter, which gives the pointer size instead of the array size, and stepping outside the array, which is undefined behavior even if it seems to work.",
      he: "שם של מערך מתנוון למצביע לאיבר הראשון שלו ברוב הביטויים, כך ש-arr[i] ו-*(arr + i) וגם i[arr] הם אותה גישה, ואריתמטיקת מצביעים מוכפלת בגודל האיבר אוטומטית. חיסור שני מצביעים לאותו מערך נותן את המרחק באיברים, ומצביע אחד אחרי הסוף חוקי להחזקה ולהשוואה אבל אסור לקרוא דרכו. המלכודות הקלאסיות הן sizeof על פרמטר מצביע שהתנוון, שנותן את גודל המצביע במקום גודל המערך, ויציאה מגבולות המערך, שהיא התנהגות לא מוגדרת גם אם נראה שזה עובד."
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
      en: "Treat every allocation as a contract: one clear owner, one matching free on every path including errors, and a NULL check after malloc. Grow buffers through a temporary pointer, because assigning realloc directly back loses the original block if it fails, and set pointers to NULL after free so reuse fails loudly instead of corrupting memory. Run valgrind --leak-check=full or build with -fsanitize=address during development, since both catch leaks, use-after-free and double-free that normal runs hide.",
      he: "מתייחסים לכל הקצאה כחוזה: בעלים אחד ברור, free תואם אחד בכל מסלול כולל שגיאות, ובדיקת NULL אחרי malloc. מגדילים באפרים דרך מצביע זמני, כי השמת realloc ישירות חזרה מאבדת את הבלוק המקורי אם הוא נכשל, ומאפסים מצביעים ל-NULL אחרי free כדי ששימוש חוזר ייכשל בקול במקום להשחית זיכרון. מריצים valgrind --leak-check=full או מקמפלים עם -fsanitize=address בזמן פיתוח, כי שניהם תופסים דליפות, שימוש אחרי שחרור ושחרור כפול שהרצות רגילות מסתירות."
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
      en: "A function pointer stores the address of code, which is how C gets callbacks, dispatch tables and generic algorithms such as qsort with a caller-supplied comparator. A typedef keeps the syntax readable, and passing a void* context pointer lets a callback carry state without global variables. The pitfall is a signature mismatch, for example a comparator returning a subtraction that overflows, or calling through a NULL function pointer, so validate callbacks at registration time.",
      he: "מצביע פונקציה שומר כתובת של קוד, וכך C מקבל callbacks, טבלאות ניתוב ואלגוריתמים גנריים כמו qsort עם פונקציית השוואה שהקורא מספק. typedef שומר על תחביר קריא, והעברת מצביע הקשר void* מאפשרת ל-callback לשאת מצב בלי משתנים גלובליים. המלכודת היא אי התאמה בחתימה, למשל פונקציית השוואה שמחזירה חיסור שגולש, או קריאה דרך מצביע פונקציה NULL, אז מאמתים callbacks בזמן הרישום."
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
      en: "Await captures the current synchronization context by default so UI code resumes on the UI thread, while library code should use ConfigureAwait(false) because it does not care which thread continues and capturing can cause deadlocks. Pass a CancellationToken through every async layer so callers can actually stop work, and prefer Task.WhenAll over awaiting in a loop when operations are independent. The classic pitfalls are blocking with .Result or .Wait, which can deadlock, and async void outside event handlers, whose exceptions crash the process instead of reaching a catch.",
      he: "Await לוכד כברירת מחדל את הקשר הסנכרון הנוכחי כך שקוד ממשק ממשיך על חוט הממשק, בעוד קוד ספרייה צריך להשתמש ב-ConfigureAwait(false) כי לא אכפת לו איזה חוט ממשיך והלכידה יכולה לגרום לקיפאון. מעבירים CancellationToken דרך כל שכבה אסינכרונית כדי שהקוראים באמת יוכלו לעצור עבודה, ומעדיפים Task.WhenAll על await בתוך לולאה כשהפעולות בלתי תלויות. המלכודות הקלאסיות הן חסימה עם .Result או .Wait, שיכולה לקפוא, ו-async void מחוץ למטפלי אירועים, שהחריגות שלו מפילות את התהליך במקום להגיע ל-catch."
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
    title: { en: "Advanced LINQ, deferred execution and expression trees", he: "LINQ מתקדם, ביצוע נדחה ועצי ביטוי" },
    description: {
      en: "Most LINQ operators are deferred: defining a query runs nothing, and each enumeration re-runs it against the current data, which is powerful but surprising when the source changes or the query hits a database twice. An Expression<Func<...>> keeps the lambda as a data structure, an expression tree, so providers like EF Core can translate it to SQL instead of pulling every row into memory. The pitfall is materializing too late, enumerating an expensive query in a loop, or passing a plain Func to a database query and silently switching to client-side evaluation.",
      he: "רוב אופרטורי LINQ נדחים: הגדרת שאילתה לא מריצה כלום, וכל מנייה מריצה אותה מחדש על הנתונים הנוכחיים, מה שחזק אבל מפתיע כשהמקור משתנה או כשהשאילתה פוגעת במסד הנתונים פעמיים. Expression<Func<...>> שומר את הלמדא כמבנה נתונים, עץ ביטוי, כך שספקים כמו EF Core יכולים לתרגם אותו ל-SQL במקום למשוך כל שורה לזיכרון. המלכודת היא מימוש מאוחר מדי, מניית שאילתה יקרה בתוך לולאה, או העברת Func רגיל לשאילתת מסד נתונים ומעבר שקט להערכה בצד הלקוח."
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

        // Expression tree: code as data, translatable to SQL by EF Core
        Expression<Func<Product, bool>> cheap = p => p.Price < 10;
        Console.WriteLine(cheap);

        // Deferred: nothing runs yet, Compile() makes it runnable in memory
        var query = products.Where(cheap.Compile()).Select(p => p.Name);

        products.Add(new Product("Mango", 7)); // added AFTER defining query
        Console.WriteLine(string.Join(", ", query)); // Mango is included

        var materialized = query.ToList();     // snapshot from here on
        products.Add(new Product("Kiwi", 4));
        Console.WriteLine(string.Join(", ", materialized)); // no Kiwi
    }
}`,
    output: `p => (p.Price < 10)
Apple, Mango
Apple, Mango`
  },
  {
    langId: "csharp",
    title: { en: "Records and advanced pattern matching", he: "Records ו-pattern matching מתקדם" },
    description: {
      en: "Switch expressions with property, relational, logical and list patterns turn nested if-else chains into a readable table that the compiler checks for exhaustiveness. Records pair naturally with patterns because deconstruction and property patterns match their shape, and a when guard adds conditions a pattern cannot express. The pitfall is ordering: patterns match top to bottom, so a general case placed before a specific one shadows it, and the compiler warns only when it can prove the later case is unreachable.",
      he: "ביטויי switch עם תבניות מאפיין, יחס, לוגיקה ורשימה הופכים שרשראות if-else מקוננות לטבלה קריאה שהמהדר בודק שהיא ממצה. Records מתחברים באופן טבעי לתבניות כי פירוק ותבניות מאפיין תואמים את צורתם, ומגן when מוסיף תנאים שתבנית לא יכולה לבטא. המלכודת היא הסדר: תבניות מתאימות מלמעלה למטה, כך שמקרה כללי לפני מקרה ספציפי מסתיר אותו, והמהדר מזהיר רק כשהוא יכול להוכיח שהמקרה המאוחר בלתי נגיש."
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
  }
];
