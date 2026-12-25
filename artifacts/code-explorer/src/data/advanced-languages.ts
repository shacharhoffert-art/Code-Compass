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
  },
  // Java: references, collections, OOP, exceptions, threads, JVM, NIO, tests
  {
    langId: "java",
    title: { en: "References, heap, stack and GC in depth", he: "הפניות, heap, stack ו-GC לעומק" },
    description: {
      en: "Every method call pushes a stack frame holding local variables; primitives live there as plain values, while objects and arrays always live on the heap and locals hold references to them. Java is strictly pass-by-value, but the value passed for an object is the reference, so a method can mutate your list yet can never reseat your variable. The garbage collector reclaims heap objects that are no longer reachable from stack frames, static fields and other roots. Two traps follow from this model: == on Integer works only inside the autoboxing cache range -128 to 127, and interned string literals share one pooled object, so == can appear to work for strings until a runtime-built string breaks it. Always compare objects with equals.",
      he: "כל קריאת שיטה דוחפת מסגרת stack שמחזיקה משתנים מקומיים; פרימיטיבים חיים שם כערכים פשוטים, בעוד אובייקטים ומערכים תמיד חיים ב-heap והמשתנים המקומיים מחזיקים הפניות אליהם. Java היא תמיד pass-by-value, אבל הערך שעובר עבור אובייקט הוא ההפניה, כך ששיטה יכולה לשנות את הרשימה שלכם אבל לעולם לא להחליף את המשתנה שלכם. אוסף האשפה מפנה אובייקטי heap שכבר אינם נגישים ממסגרות stack, שדות static ושורשים אחרים. שתי מלכודות נובעות מהמודל הזה: == על Integer עובד רק בתוך טווח מטמון ה-autoboxing, מינוס 128 עד 127, ומחרוזות מילוליות חולקות אובייקט אחד במאגר, כך ש-== יכול להיראות עובד על מחרוזות עד שמחרוזת שנבנתה בזמן ריצה שוברת אותו. תמיד משווים אובייקטים עם equals."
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

        // Autoboxing cache: -128..127 are shared, outside it they are not
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));

        // String literals are interned in a pool; do not rely on ==
        String s1 = "hi", s2 = "hi";
        System.out.println(s1 == s2);

        // Arrays are heap objects too: aliasing shares the elements
        int[] arr = {1, 2, 3};
        int[] alias = arr;
        alias[0] = 99;
        System.out.println(arr[0]);
    }
}`,
    output: `[Dana, Noam, Maya]
true false true
true
99`
  },
  {
    langId: "java",
    title: { en: "Collections in depth: List, Set, Map and equals/hashCode", he: "Collections לעומק: List, Set, Map ו-equals/hashCode" },
    description: {
      en: "Choose by the question you ask of the data: List for ordered sequences with duplicates and index access, Set for uniqueness and membership tests, Map for key-to-value lookup, and Deque for queues and stacks. ArrayList beats LinkedList in almost every real workload because contiguous memory and cache locality outweigh cheap splicing. HashSet and HashMap depend on the equals/hashCode contract, equal objects must share a hash code and the fields used must not change while the object sits in the collection, while TreeSet and TreeMap sort by compareTo or a Comparator. LinkedHashSet and LinkedHashMap add predictable insertion order. Iterators are fail-fast, so modifying a collection during iteration throws ConcurrentModificationException, and List.of, Set.of and Map.of create unmodifiable collections that also reject null.",
      he: "בוחרים לפי השאלה ששואלים את הנתונים: List לרצפים מסודרים עם כפילויות וגישה באינדקס, Set לייחודיות ובדיקות שייכות, Map לחיפוש ממפתח לערך, ו-Deque לתורים ומחסניות. ArrayList מנצח את LinkedList כמעט בכל עומס אמיתי כי זיכרון רציף וקרבה למטמון חשובים יותר מהכנסה זולה באמצע. HashSet ו-HashMap תלויים בחוזה equals/hashCode, אובייקטים שווים חייבים לחלוק hash code והשדות שבשימוש אסור שישתנו בזמן שהאובייקט יושב באוסף, בעוד TreeSet ו-TreeMap ממיינים לפי compareTo או Comparator. LinkedHashSet ו-LinkedHashMap מוסיפים סדר הכנסה צפוי. איטרטורים הם fail-fast, כך ששינוי אוסף תוך כדי מעבר זורק ConcurrentModificationException, ו-List.of, Set.of ו-Map.of יוצרים אוספים שלא ניתן לשנות וגם דוחים null."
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
    title: { en: "OOP in depth: abstract, interface, records, sealed", he: "OOP לעומק: abstract, interface, records ו-sealed" },
    description: {
      en: "An interface is a contract a class can satisfy many of, with default and private methods for shared behavior but no instance state; an abstract class shares fields, constructors and partial implementation, at the cost of the single inheritance slot. Records are transparent immutable data carriers: the compiler generates the constructor, accessors, equals, hashCode and toString, and a compact constructor is the place for validation and defensive copies, remembering that immutability is shallow if a component is a mutable list. Sealed interfaces and classes declare exactly which subtypes may exist, which lets a pattern-matching switch prove exhaustiveness with no default branch. Prefer composition over deep inheritance trees, and mark classes final when extension was not designed for.",
      he: "Interface הוא חוזה שמחלקה יכולה לקיים רבים ממנו, עם שיטות default ו-private להתנהגות משותפת אבל בלי מצב מופע; מחלקה מופשטת חולקת שדות, בנאים ומימוש חלקי, במחיר משבצת הירושה היחידה. Records הם נשאי נתונים שקופים ולא משתנים: המהדר מייצר בנאי, גישות, equals, hashCode ו-toString, ובנאי קומפקטי הוא המקום לולידציה ולהעתקות הגנתיות, תוך זכירה שהאי-שינוי רדוד אם רכיב הוא רשימה משתנה. ממשקים ומחלקות sealed מצהירים בדיוק אילו תתי-טיפוסים רשאים להתקיים, מה שמאפשר ל-switch עם התאמת תבניות להוכיח מיצוי בלי ענף default. מעדיפים הרכבה על עצי ירושה עמוקים, ומסמנים מחלקות final כשלא תוכננו להרחבה."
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
      en: "Checked exceptions extend Exception and must be caught or declared, suiting recoverable conditions the caller can act on, like a missing file; unchecked RuntimeExceptions signal programming errors such as null dereferences and illegal arguments, and Error covers JVM failures you should not catch. Try-with-resources closes AutoCloseable resources in reverse order even when the body throws, attaching close failures as suppressed exceptions instead of masking the real one. Multi-catch handles several types together, and wrapping an exception with its cause preserves the diagnostic chain. The pitfalls are swallowing exceptions in empty catch blocks, catching broad Exception and hiding bugs, using exceptions for normal control flow, and returning from finally, which silently discards the pending exception.",
      he: "חריגות checked יורשות מ-Exception וחייבות להיתפס או להיות מוצהרות, ומתאימות למצבים שניתן להתאושש מהם והקורא יכול לפעול לפיהם, כמו קובץ חסר; RuntimeException לא נבדקות מסמנות שגיאות תכנות כמו גישה ל-null וארגומנטים לא חוקיים, ו-Error מכסה כשלי JVM שלא צריך לתפוס. Try-with-resources סוגר משאבי AutoCloseable בסדר הפוך גם כשהגוף זורק, ומצרף כשלי סגירה כחריגות מדוכאות במקום להסתיר את האמיתית. Multi-catch מטפל בכמה טיפוסים יחד, ועטיפת חריגה עם הסיבה שלה שומרת את שרשרת האבחון. המלכודות הן בליעת חריגות בבלוקי catch ריקים, תפיסת Exception רחבה שמסתירה באגים, שימוש בחריגות לזרימה רגילה, והחזרה מתוך finally שזורקת בשקט את החריגה הממתינה."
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
      en: "synchronized gives mutual exclusion and, just as important, visibility: writes made inside a monitor are guaranteed visible to the next thread entering it, a happens-before relationship. volatile gives visibility and ordering for a single variable but no atomicity, so it suits stop flags and published references, never counters. Prefer the java.util.concurrent toolbox over hand-rolled wait/notify: BlockingQueue for producer-consumer hand-off with backpressure, ExecutorService pools with Future for results and cancellation, and atomics for lock-free counters. Deadlock is prevented by acquiring locks in a consistent global order, interrupts should restore the interrupt flag when caught, and virtual threads, covered separately, are the answer when tasks mostly block on I/O rather than compute.",
      he: "synchronized נותן הדדיות וגם, לא פחות חשוב, נראות: כתיבות בתוך מוניטור מובטחות להיות נראות לחוט הבא שנכנס אליו, יחס happens-before. volatile נותן נראות וסדר למשתנה יחיד אבל לא אטומיות, אז הוא מתאים לדגלי עצירה ולהפניות מפורסמות, לעולם לא למונים. מעדיפים את ארגז הכלים java.util.concurrent על wait/notify ידני: BlockingQueue להעברת יצרן-צרכן עם לחץ נגדי, מאגרי ExecutorService עם Future לתוצאות וביטול, ו-atomics למונים בלי נעילה. מונעים קיפאון על ידי נעילת מנעולים בסדר גלובלי עקבי, הפרעות צריכות לשחזר את דגל ההפרעה כשתופסים אותן, וחוטים וירטואליים, שמכוסים בנפרד, הם התשובה כשהמשימות בעיקר מחכות לקלט/פלט ולא מחשבות."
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
      en: "javac compiles source to platform-neutral bytecode in .class files, and the JVM executes it as a stack machine, first interpreting, then JIT-compiling hot methods to native code in tiers, which is why Java programs warm up. Classes load lazily on first active use through a delegation hierarchy: the bootstrap loader for core JDK classes like String, the platform loader, and the application loader for your classpath, each asking its parent first so core classes cannot be spoofed. Loading, linking with bytecode verification, and initialization of static fields are separate phases, class metadata lives in metaspace, and the same class loaded by two different loaders counts as two different types, a classic source of puzzling ClassCastExceptions in plugin systems. Inspect any class file with javap -c.",
      he: "javac מקמפל מקור ל-bytecode ניטרלי לפלטפורמה בקובצי .class, וה-JVM מריץ אותו כמכונת מחסנית, קודם בפרשנות ואחר כך בקומפילציית JIT של שיטות חמות לקוד מקומי בשכבות, וזו הסיבה שתוכניות Java מתחממות. מחלקות נטענות בעצלות בשימוש פעיל ראשון דרך היררכיית האצלה: טוען ה-bootstrap למחלקות ליבה כמו String, טוען הפלטפורמה, וטוען האפליקציה ל-classpath שלכם, כל אחד שואל קודם את ההורה כדי שלא ניתן יהיה לזייף מחלקות ליבה. טעינה, קישור עם אימות bytecode, ואתחול שדות static הם שלבים נפרדים, מטא-נתוני מחלקות חיים ב-metaspace, ואותה מחלקה שנטענה על ידי שני טוענים שונים נחשבת לשני טיפוסים שונים, מקור קלאסי ל-ClassCastException מבלבל במערכות תוספים. בודקים כל קובץ מחלקה עם javap -c."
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
      en: "java.nio.file replaces the old File class: Path is an immutable location you compose with resolve and clean with normalize, and Files is the utility belt for reading, writing, copying, moving and walking directory trees. Always state the charset instead of inheriting the platform default, use StandardOpenOption.APPEND and CREATE explicitly, and prefer atomic moves when another process might read a half-written file. Streams returned by Files.lines and Files.walk hold open handles and must be closed with try-with-resources. Below Files sit channels and buffers for high-throughput and memory-mapped I/O, plus WatchService for directory change events, while asynchronous file channels serve event-driven servers.",
      he: "java.nio.file מחליף את מחלקת File הישנה: Path הוא מיקום לא משתנה שמרכיבים עם resolve ומנקים עם normalize, ו-Files הוא חגורת הכלים לקריאה, כתיבה, העתקה, העברה ומעבר על עצי תיקיות. תמיד מציינים קידוד במקום לרשת את ברירת המחדל של הפלטפורמה, משתמשים במפורש ב-StandardOpenOption.APPEND ו-CREATE, ומעדיפים העברה אטומית כשיש תהליך אחר שעלול לקרוא קובץ חצי כתוב. זרמים שחוזרים מ-Files.lines ו-Files.walk מחזיקים ידיות פתוחות וחייבים להיסגר עם try-with-resources. מתחת ל-Files יושבים ערוצים ובאפרים לקלט/פלט בתפוקה גבוהה וממופה זיכרון, וגם WatchService לאירועי שינוי בתיקייה, בעוד ערוצי קבצים אסינכרוניים משרתים שרתים מונחי אירועים."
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
      en: "JUnit 5 structures tests as arrange, act, assert, with @BeforeEach building fresh fixtures so tests stay independent and order-free. assertThrows verifies exception behavior, assertAll reports every failed assertion instead of stopping at the first, and parameterized tests run one method over many inputs from @ValueSource, @CsvSource or a method source. Use @TempDir for filesystem tests and mock only at architectural boundaries with Mockito, because mocking everything tests the mocks. Coverage percentage is a weak goal; a few tests over real behavior, edge cases and failure paths protect refactoring far better than a hundred tests over getters. Test names should state the scenario and expected outcome.",
      he: "JUnit 5 בונה בדיקות כסידור, פעולה, אימות, עם @BeforeEach שבונה מתקנים טריים כדי שהבדיקות יישארו עצמאיות וללא תלות בסדר. assertThrows מאמת התנהגות חריגות, assertAll מדווח על כל אימות שנכשל במקום לעצור בראשון, ובדיקות פרמטריות מריצות שיטה אחת על קלטים רבים מ-@ValueSource, @CsvSource או מקור שיטה. משתמשים ב-@TempDir לבדיקות מערכת קבצים וממקים רק בגבולות ארכיטקטוניים עם Mockito, כי מיקוי הכול בודק את המיקויים. אחוז כיסוי הוא מטרה חלשה; כמה בדיקות על התנהגות אמיתית, מקרי קצה ומסלולי כשל מגנות על שכתוב הרבה יותר ממאה בדיקות על getters. שמות בדיקות צריכים לציין את התרחיש והתוצאה הצפויה."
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
    title: { en: "Collections in depth: deque, Counter, heapq, bisect", he: "Collections לעומק: deque, Counter, heapq ו-bisect" },
    description: {
      en: "Beyond list, dict and set, the collections module holds the right tool for most shapes: deque for O(1) appends and pops at both ends, Counter for frequencies with most_common, defaultdict for grouping, and namedtuple or dataclass for lightweight records. heapq turns a list into a priority queue where heappush and heappop cost O(log n), bisect binary-searches sorted lists, and array or bytes store homogeneous data compactly. Sets and dict keys require hashable items, tuples are hashable only if their contents are, and frozenset is the immutable, hashable set. Choosing deque over list.pop(0) or Counter over a manual dict loop is the difference between O(n) surprises and clean linear code.",
      he: "מעבר ל-list, dict ו-set, מודול collections מחזיק את הכלי הנכון לרוב הצורות: deque להוספה והוצאה O(1) בשני הקצוות, Counter לתדירויות עם most_common, defaultdict לקיבוץ, ו-namedtuple או dataclass לרשומות קלות. heapq הופך רשימה לתור עדיפויות שבו heappush ו-heappop עולים O(log n), bisect מחפש בינארית ברשימות ממוינות, ו-array או bytes שומרים נתונים אחידים בצפיפות. קבוצות ומפתחות מילון דורשים פריטים שניתן לגבב, טאפלים ניתנים לגיבוב רק אם תוכנם כן, ו-frozenset היא הקבוצה הלא משתנה שניתן לגבב. בחירת deque במקום list.pop(0) או Counter במקום לולאת מילון ידנית היא ההבדל בין הפתעות O(n) לקוד ליניארי נקי."
    },
    code: `from collections import Counter, deque
import heapq

# deque: fast at both ends, list.pop(0) would shift everything
queue = deque(["first", "second"])
queue.append("third")
queue.appendleft("urgent")
print(queue.popleft(), list(queue))

# Counter: frequencies and ranking in one call
words = "the cat the dog the cat".split()
counts = Counter(words)
print(counts.most_common(2))

# heapq: a list maintained as a priority queue, smallest first
tasks = []
heapq.heappush(tasks, (2, "email"))
heapq.heappush(tasks, (1, "deploy"))
heapq.heappush(tasks, (3, "cleanup"))
print([heapq.heappop(tasks)[1] for _ in range(3)])

# Set algebra and hashability
a, b = {1, 2, 3}, {3, 4}
print(sorted(a & b), sorted(a | b), sorted(a - b))
print(frozenset([1, 2]) in {frozenset([2, 1])})`,
    output: `urgent ['first', 'second', 'third']
[('the', 3), ('cat', 2)]
['deploy', 'email', 'cleanup']
[3] [1, 2, 3, 4] [1, 2]
True`
  },
  {
    langId: "javascript",
    title: { en: "Collections in depth: Map, Set, WeakMap, typed arrays", he: "Collections לעומק: Map, Set, WeakMap ומערכים מטויפסים" },
    description: {
      en: "Map and Set are the hash collections with insertion-order iteration, any-type keys for Map and SameValueZero equality, meaning NaN equals NaN inside a Set even though NaN !== NaN. WeakMap and WeakSet hold object keys weakly so entries vanish with the key, which suits metadata and caches but makes them non-iterable by design. Typed arrays like Uint8Array and Float64Array store homogeneous binary data for canvas, audio and network protocols, with DataView for explicit endianness. The pitfalls are using plain objects as maps and inheriting prototype keys, expecting Set to dedupe objects by content rather than identity, and forgetting that array methods like sort mutate while toSorted, toReversed and with return copies.",
      he: "Map ו-Set הם אוספי הגיבוב עם מעבר בסדר הכנסה, מפתחות מכל טיפוס ל-Map ושוויון SameValueZero, כלומר NaN שווה ל-NaN בתוך Set אף על פי ש-NaN אינו שווה לעצמו בבדיקה רגילה. WeakMap ו-WeakSet מחזיקים מפתחות אובייקט בחולשה כך שהערכים נעלמים עם המפתח, מה שמתאים למטא-נתונים ומטמונים אבל הופך אותם ללא ניתנים למעבר במכוון. מערכים מטויפסים כמו Uint8Array ו-Float64Array שומרים נתונים בינאריים אחידים לקנבס, אודיו ופרוטוקולי רשת, עם DataView לסדר בתים מפורש. המלכודות הן שימוש באובייקטים רגילים כמפות וירושת מפתחות אבטיפוס, ציפייה ש-Set יסיר כפילויות אובייקטים לפי תוכן במקום זהות, ושכחה ששיטות מערך כמו sort משנות במקום בעוד toSorted, toReversed ו-with מחזירות עותקים."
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
console.log(roles.get(dana), [...roles.values()]);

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
    output: `3 [ 'js', 'web' ]
distinct objects: 2
admin [ 'admin', 'viewer' ]
visits: 3
[ 44, 0, 128 ]
[ 95, 80, 70 ] [ 70, 95, 80 ]`
  },
  {
    langId: "cpp",
    title: { en: "STL containers in depth: choosing and iterator invalidation", he: "מכולות STL לעומק: בחירה ופסילת איטרטורים" },
    description: {
      en: "vector is the default container: contiguous, cache-friendly, O(1) indexing. deque adds fast ends, list and forward_list pay pointer-chasing for stable iterators and O(1) splicing, and array is a fixed-size value type. map and set are red-black trees with sorted keys and O(log n) operations; unordered_map and unordered_set hash for average O(1) but need a good hash and offer no order. The sharp edge is iterator invalidation: vector growth invalidates everything, erase returns the iterator following the removed element since C++17 for associative containers too, and modifying a container while range-for iterating it is undefined behavior. reserve, emplace and extract/insert node handles are the performance tools worth knowing.",
      he: "vector היא מכולת ברירת המחדל: רציפה, ידידותית למטמון, אינדוקס O(1). deque מוסיפה קצוות מהירים, list ו-forward_list משלמות במרדף מצביעים תמורת איטרטורים יציבים וחיבור O(1), ו-array היא טיפוס ערך בגודל קבוע. map ו-set הם עצים אדומים-שחורים עם מפתחות ממוינים ופעולות O(log n); unordered_map ו-unordered_set מגבבים לממוצע O(1) אבל דורשים גיבוב טוב ולא מציעים סדר. הקצה החד הוא פסילת איטרטורים: גדילת vector פוסלת הכול, erase מחזיר את האיטרטור שאחרי האיבר שהוסר מאז C++17 גם במכולות אסוציאטיביות, ושינוי מכולה תוך כדי מעבר range-for עליה הוא התנהגות לא מוגדרת. reserve, emplace וידיות extract/insert הן כלי הביצועים ששווה להכיר."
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
      en: "List<T> covers ordered sequences, Dictionary<K,V> hashed lookup, HashSet<T> uniqueness and set algebra, Queue<T> and Stack<T> for FIFO and LIFO, LinkedList<T> for stable nodes, and PriorityQueue<TElement,TPriority> for scheduling. SortedDictionary and SortedSet keep keys ordered at O(log n), while ImmutableList and friends from System.Collections.Immutable give thread-safe snapshots with structural sharing. Equality is governed by Equals and GetHashCode or an IEqualityComparer, which is how case-insensitive dictionaries are built. The pitfalls are mutating a collection during foreach, which throws, using List.Contains in a loop where a HashSet belongs, and exposing a mutable List from a public API instead of IReadOnlyList.",
      he: "List<T> מכסה רצפים מסודרים, Dictionary<K,V> חיפוש מגובב, HashSet<T> ייחודיות ואלגברת קבוצות, Queue<T> ו-Stack<T> ל-FIFO ו-LIFO, LinkedList<T> לצמתים יציבים, ו-PriorityQueue<TElement,TPriority> לתזמון. SortedDictionary ו-SortedSet שומרים מפתחות ממוינים ב-O(log n), בעוד ImmutableList וחבריו מ-System.Collections.Immutable נותנים תמונות מצב בטוחות לחוטים עם שיתוף מבני. השוויון נשלט על ידי Equals ו-GetHashCode או IEqualityComparer, וכך בונים מילונים שאינם רגישים לרישיות. המלכודות הן שינוי אוסף תוך כדי foreach שזורק שגיאה, שימוש ב-List.Contains בתוך לולאה היכן ששייך HashSet, וחשיפת List משתנה מ-API ציבורי במקום IReadOnlyList."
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
    title: { en: "Concurrency in depth: GIL, asyncio, multiprocessing", he: "מקביליות לעומק: GIL, asyncio ו-multiprocessing" },
    description: {
      en: "Pick by bottleneck: threads overlap I/O waits but the GIL serializes Python bytecode, asyncio runs thousands of I/O tasks on one thread through cooperative await points, and multiprocessing sidesteps the GIL with separate processes and pickled messages for CPU-bound work. concurrent.futures gives both models one API through ThreadPoolExecutor and ProcessPoolExecutor. In asyncio, one blocking call stalls the whole loop, so CPU work goes to run_in_executor, and tasks should be gathered with return_exceptions awareness and cancellation handling. Shared mutable state between threads still needs locks, queues are the safe hand-off, and free-threaded Python builds are gradually removing the GIL, which will make thread safety matter more, not less.",
      he: "בוחרים לפי צוואר הבקבוק: חוטים חופפים המתנות קלט/פלט אבל ה-GIL מסדר ביצוע bytecode של Python, asyncio מריץ אלפי משימות קלט/פלט על חוט אחד דרך נקודות await שיתופיות, ו-multiprocessing עוקף את ה-GIL עם תהליכים נפרדים והודעות מקודדות לעבודה כבדה בחישוב. concurrent.futures נותן לשני המודלים API אחד דרך ThreadPoolExecutor ו-ProcessPoolExecutor. ב-asyncio קריאה חוסמת אחת עוצרת את כל הלולאה, אז עבודת חישוב הולכת ל-run_in_executor, ומשימות צריך לאסוף עם מודעות ל-return_exceptions וטיפול בביטול. מצב משותף משתנה בין חוטים עדיין דורש מנעולים, תורים הם ההעברה הבטוחה, ובנייות Python בלי GIL מסירות אותו בהדרגה, מה שיגרום לבטיחות חוטים להיות חשובה יותר, לא פחות."
    },
    code: `import asyncio
from concurrent.futures import ThreadPoolExecutor


async def fetch(name: str, delay: float) -> str:
    await asyncio.sleep(delay)       # cooperative wait, loop stays free
    return name + " done"


async def main() -> None:
    # Concurrent I/O: total time is the slowest task, order preserved
    results = await asyncio.gather(
        fetch("Dana", 0.03), fetch("Noam", 0.01), fetch("Maya", 0.02))
    print(results)


def square(n: int) -> int:
    return n * n


if __name__ == "__main__":
    asyncio.run(main())

    # Thread pool for blocking I/O style work, one simple API
    with ThreadPoolExecutor(max_workers=3) as pool:
        print(list(pool.map(square, [2, 3, 4])))

    print("CPU-bound work belongs in ProcessPoolExecutor")`,
    output: `['Dana done', 'Noam done', 'Maya done']
[4, 9, 16]
CPU-bound work belongs in ProcessPoolExecutor`
  },
  {
    langId: "csharp",
    title: { en: "Thread safety in depth: lock, Interlocked, concurrent collections", he: "בטיחות חוטים לעומק: lock, Interlocked ואוספים מקביליים" },
    description: {
      en: "lock provides mutual exclusion with memory visibility, Monitor.TryEnter adds timeouts, and ReaderWriterLockSlim suits read-heavy data. Interlocked performs single atomic operations and compare-exchange loops without blocking, Volatile.Read and Write publish references safely, and Thread.MemoryBarrier orders accesses explicitly. For shared collections, ConcurrentDictionary offers atomic GetOrAdd and AddOrUpdate, ConcurrentQueue and BlockingCollection handle producer-consumer, and System.Threading.Channels is the modern async hand-off with backpressure. The pitfalls are locking on public objects or strings, holding a lock across an await, which is illegal with lock and deadlock-prone with semaphores, and assuming Dictionary reads are safe while another thread writes.",
      he: "lock נותן הדדיות עם נראות זיכרון, Monitor.TryEnter מוסיף פסקי זמן, ו-ReaderWriterLockSlim מתאים לנתונים עם הרבה קריאות. Interlocked מבצע פעולות אטומיות בודדות ולולאות השווה-והחלף בלי חסימה, Volatile.Read ו-Write מפרסמים הפניות בבטחה, ו-Thread.MemoryBarrier מסדר גישות במפורש. לאוספים משותפים, ConcurrentDictionary מציע GetOrAdd ו-AddOrUpdate אטומיים, ConcurrentQueue ו-BlockingCollection מטפלים ביצרן-צרכן, ו-System.Threading.Channels הוא ההעברה האסינכרונית המודרנית עם לחץ נגדי. המלכודות הן נעילה על אובייקטים ציבוריים או מחרוזות, החזקת נעילה מעבר ל-await, שאסור עם lock ומועד לקיפאון עם סמפורים, והנחה שקריאות Dictionary בטוחות בזמן שחוט אחר כותב."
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
      en: "Engines trace reachability from roots, so cycles are collected fine and only reachable-but-forgotten references leak: detached DOM nodes kept by listeners, intervals never cleared, closures capturing whole scopes, and module-level caches that only grow. WeakMap attaches metadata to objects without pinning them, WeakRef observes an object that may vanish, and FinalizationRegistry runs cleanup callbacks after collection, though timing is never guaranteed and it must not carry program logic. Heap snapshots in browser devtools, compared before and after an action, are the practical leak-hunting method: look for growing retained size and follow retainer paths back to a root.",
      he: "המנועים עוקבים אחר נגישות משורשים, כך שמעגלים נאספים היטב ורק הפניות נגישות אבל נשכחות דולפות: צמתי DOM מנותקים שמוחזקים על ידי מאזינים, אינטרוולים שלא נוקו, סגירות שלוכדות סקופים שלמים, ומטמונים ברמת מודול שרק גדלים. WeakMap מצרף מטא-נתונים לאובייקטים בלי להצמיד אותם, WeakRef צופה באובייקט שעלול להיעלם, ו-FinalizationRegistry מריץ קריאות ניקוי אחרי האיסוף, אף שהתזמון לעולם לא מובטח ואסור שיישא לוגיקת תוכנית. תמונות heap בכלי הפיתוח של הדפדפן, בהשוואה לפני פעולה ואחריה, הן שיטת ציד הדליפות המעשית: מחפשים גודל מוחזק גדל ועוקבים אחר מסלולי המחזיקים חזרה לשורש."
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
    title: { en: "OOP in depth: ABC, MRO, slots and dunder methods", he: "OOP לעומק: ABC, MRO, slots ושיטות dunder" },
    description: {
      en: "Abstract base classes declare required methods and can register virtual subclasses, while multiple inheritance resolves through the MRO, a deterministic linearization visible as Class.__mro__, with cooperative super() calls following that order rather than the direct parent. __slots__ removes the per-instance dict, saving memory and preventing accidental attributes, at the cost of flexibility. Dunder methods make custom classes behave like built-ins: __eq__ with __hash__, __repr__ for debugging, __len__ and __getitem__ for containers, __enter__ and __exit__ for context managers. Defining __eq__ without __hash__ makes instances unhashable, and mutable class attributes are shared by all instances, the classic surprise.",
      he: "מחלקות בסיס מופשטות מצהירות על שיטות נדרשות ויכולות לרשום תתי-מחלקות וירטואליות, בעוד ירושה מרובה נפתרת דרך ה-MRO, ליניאריזציה קבועה שנראית כ-Class.__mro__, עם קריאות super() שיתופיות שעוקבות אחר הסדר הזה ולא אחר ההורה הישיר. __slots__ מסיר את מילון המופע, חוסך זיכרון ומונע מאפיינים מקריים, במחיר גמישות. שיטות dunder גורמות למחלקות מותאמות להתנהג כמו מובנות: __eq__ עם __hash__, __repr__ לדיבוג, __len__ ו-__getitem__ למכולות, __enter__ ו-__exit__ למנהלי הקשר. הגדרת __eq__ בלי __hash__ הופכת מופעים לבלתי ניתנים לגיבוב, ומאפייני מחלקה משתנים משותפים לכל המופעים, ההפתעה הקלאסית."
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


class A:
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


print(Square(3), Square(3).area(), Square(3) == Square(3))
print(len({Square(3), Square(3)}))
print(D().who())                   # MRO: D, B, C, A
print([cls.__name__ for cls in D.__mro__])`,
    output: `Square(3) 9.0 True
1
B>C>A
['D', 'B', 'C', 'A', 'object']`
  },
  {
    langId: "cpp",
    title: { en: "OOP in depth: slicing, diamond, rule of five", he: "OOP לעומק: slicing, יהלום וכלל החמישה" },
    description: {
      en: "Copying a derived object into a base value slices off the derived part and its behavior, which is why polymorphic collections store pointers. Multiple inheritance can create the diamond problem, two copies of a shared base, solved by virtual inheritance so one shared base subobject exists. The rule of five says a class that defines any of destructor, copy constructor, copy assignment, move constructor or move assignment probably needs all five, and the rule of zero says design so you need none. Private inheritance models implemented-in-terms-of rather than is-a, protected members are a maintenance liability, and overriding without the override keyword invites silent signature mismatches.",
      he: "העתקת אובייקט נגזר לערך בסיס חותכת את החלק הנגזר והתנהגותו, ולכן אוספים פולימורפיים שומרים מצביעים. ירושה מרובה יכולה ליצור את בעיית היהלום, שני עותקים של בסיס משותף, שנפתרת בירושה וירטואלית כך שקיים תת-אובייקט בסיס משותף אחד. כלל החמישה אומר שמחלקה שמגדירה אחד מהמפרק, בנאי העתקה, השמת העתקה, בנאי העברה או השמת העברה כנראה צריכה את כולם, וכלל האפס אומר לתכנן כך שלא תצטרכו אף אחד. ירושה פרטית ממדלת ממומש-במונחים-של ולא הוא-סוג-של, חברים מוגנים הם חבות תחזוקה, ודריסה בלי מילת override מזמינה אי התאמות חתימה שקטות."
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

// Diamond: virtual inheritance shares ONE Device base
struct Device {
    int id = 1;
    virtual ~Device() = default;
};
struct Printer : virtual Device {};
struct Scanner : virtual Device {};
struct Copier : Printer, Scanner {};

int main() {
    Dog dog;
    Animal sliced = dog;           // slicing: Dog part is cut off
    cout << "sliced: " << sliced.speak() << "\\n";

    unique_ptr<Animal> poly = make_unique<Dog>();
    cout << "polymorphic: " << poly->speak() << "\\n";

    Copier copier;
    copier.id = 42;                // unambiguous: one shared Device
    cout << "device id: " << copier.Printer::id
         << " " << copier.Scanner::id << "\\n";
}`,
    output: `sliced: ...
polymorphic: Woof
device id: 42 42`
  },
  {
    langId: "javascript",
    title: { en: "Prototypes and this in depth", he: "אבטיפוסים ו-this לעומק" },
    description: {
      en: "Every object has a prototype link, and property lookup walks the chain until null; class syntax builds exactly this structure, with methods on the prototype shared by all instances. this is decided by how a function is called, not where it was defined: method calls bind the receiver, plain calls bind undefined in strict mode, call/apply/bind set it explicitly, and arrow functions capture the surrounding this. Extracting a method into a variable loses the receiver, the classic bug behind broken event handlers. Object.create makes the delegation explicit, and hasOwnProperty or Object.hasOwn distinguishes own properties from inherited ones.",
      he: "לכל אובייקט יש קישור אבטיפוס, וחיפוש מאפיין הולך בשרשרת עד null; תחביר מחלקות בונה בדיוק את המבנה הזה, עם שיטות על האבטיפוס המשותפות לכל המופעים. this נקבע לפי איך קוראים לפונקציה, לא איפה הוגדרה: קריאות שיטה קושרות את המקבל, קריאות רגילות קושרות undefined במצב קפדני, call/apply/bind קובעים אותו במפורש, ופונקציות חץ לוכדות את ה-this הסובב. חילוץ שיטה למשתנה מאבד את המקבל, הבאג הקלאסי מאחורי מטפלי אירועים שבורים. Object.create הופך את ההאצלה למפורשת, ו-hasOwnProperty או Object.hasOwn מבחינים בין מאפיינים עצמיים למורשים."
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

// Methods live on the prototype, shared by all instances
console.log(Object.hasOwn(counter, "increment"));
console.log(Object.hasOwn(Object.getPrototypeOf(counter), "increment"));

// Explicit delegation with Object.create
const base = { greet() { return "hello " + this.name; } };
const dana = Object.create(base);
dana.name = "Dana";
console.log(dana.greet());`,
    output: `1
detached fails: TypeError
bound: 2
false
true
hello Dana`
  },
  // Parallels: exceptions, files, tests, C threads
  {
    langId: "python",
    title: { en: "Exceptions in depth: EAFP, chaining, custom hierarchies", he: "חריגות לעומק: EAFP, שרשור והיררכיות מותאמות" },
    description: {
      en: "Python style is EAFP, easier to ask forgiveness than permission: try the operation and handle the specific exception, instead of pre-checking conditions that race or duplicate logic. Catch narrow exception types, use else for code that runs only on success and finally for cleanup, and raise custom exceptions from a shared base class so callers can catch at the level they care about. raise ... from ... chains causes explicitly, and bare raise re-raises with the original traceback. The pitfalls are bare except swallowing KeyboardInterrupt and SystemExit, catching Exception around huge blocks and hiding bugs, and losing the original error by raising a new exception without chaining.",
      he: "הסגנון של Python הוא EAFP, קל יותר לבקש סליחה מאשר רשות: מנסים את הפעולה ומטפלים בחריגה הספציפית, במקום לבדוק מראש תנאים שמתחרים או משכפלים לוגיקה. תופסים טיפוסי חריגה צרים, משתמשים ב-else לקוד שרץ רק בהצלחה וב-finally לניקוי, וזורקים חריגות מותאמות ממחלקת בסיס משותפת כדי שהקוראים יתפסו ברמה שמעניינת אותם. raise ... from ... משרשר סיבות במפורש, ו-raise חשוף זורק מחדש עם ה-traceback המקורי. המלכודות הן except חשוף שבולע KeyboardInterrupt ו-SystemExit, תפיסת Exception סביב בלוקים ענקיים שמסתירה באגים, ואיבוד השגיאה המקורית בזריקת חריגה חדשה בלי שרשור."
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
      en: "All C# exceptions are unchecked, so the contract lives in documentation and naming: throw specific types, include the parameter name with ArgumentNullException.ThrowIfNull, and preserve the stack trace with bare throw instead of throw ex. Exception filters with when inspect without unwinding, which keeps debugging state intact. using declarations dispose deterministically, and await using handles IAsyncDisposable. In async code, exceptions surface where the task is awaited, Task.WhenAll aggregates them into AggregateException when observed through Wait or Result, and async void loses exceptions entirely outside event handlers. Catching Exception and continuing silently is how production bugs become undebuggable.",
      he: "כל החריגות ב-C# אינן נבדקות, אז החוזה חי בתיעוד ובשמות: זורקים טיפוסים ספציפיים, כוללים את שם הפרמטר עם ArgumentNullException.ThrowIfNull, ושומרים את מעקב המחסנית עם throw חשוף במקום throw ex. מסנני חריגות עם when בודקים בלי לפרוק מחסנית, מה ששומר את מצב הדיבוג שלם. הצהרות using משחררות באופן קבוע, ו-await using מטפל ב-IAsyncDisposable. בקוד אסינכרוני חריגות צפות היכן שמחכים למשימה, Task.WhenAll מקבץ אותן ל-AggregateException כשרואים דרך Wait או Result, ו-async void מאבד חריגות לגמרי מחוץ למטפלי אירועים. תפיסת Exception והמשך בשקט היא הדרך שבה באגי ייצור הופכים לבלתי ניתנים לדיבוג."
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
      en: "Throwing unwinds the stack, destroying local objects in reverse order, which is exactly why RAII cleanup is exception-safe. Catch by const reference to avoid slicing and copying, derive custom exceptions from std::exception, and mark functions noexcept when they truly cannot throw, because violating it calls std::terminate; move operations should be noexcept so containers can use them during reallocation. Destructors must never throw. For expected failures in hot paths, std::expected (C++23) and std::error_code return errors as values without unwinding cost, and many codebases disable exceptions entirely, making the choice an architectural one.",
      he: "זריקה פורקת את המחסנית, הורסת אובייקטים מקומיים בסדר הפוך, וזו בדיוק הסיבה שניקוי RAII בטוח מול חריגות. תופסים בהפניה קבועה כדי להימנע מחיתוך והעתקה, גוזרים חריגות מותאמות מ-std::exception, ומסמנים פונקציות noexcept כשהן באמת לא יכולות לזרוק, כי הפרת זה קוראת ל-std::terminate; פעולות העברה צריכות להיות noexcept כדי שמכולות יוכלו להשתמש בהן בהקצאה מחדש. מפרקים אסור שיזרקו לעולם. לכשלים צפויים במסלולים חמים, std::expected (C++23) ו-std::error_code מחזירים שגיאות כערכים בלי עלות פריקה, ובסיסי קוד רבים מכבים חריגות לגמרי, מה שהופך את הבחירה לארכיטקטונית."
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
      en: "Mutexes protect data, condition variables wait for state: pthread_cond_wait atomically releases the mutex and sleeps, reacquiring it before returning, and must always be called in a while loop rechecking the predicate because wakeups can be spurious or stolen by another thread. Signal wakes one waiter, broadcast wakes all, and the predicate itself, protected by the mutex, is the real source of truth, never the signal. This producer-consumer queue is the pattern behind thread pools and pipelines; compile with -pthread and check return codes, because pthread functions report errors by return value, not errno.",
      he: "מוטקסים מגנים על נתונים, משתני תנאי מחכים למצב: pthread_cond_wait משחרר אטומית את המוטקס וישן, ורוכש אותו מחדש לפני החזרה, וחייב תמיד להיקרא בתוך לולאת while שבודקת מחדש את הפרדיקט כי התעוררויות יכולות להיות מדומות או להיגנב על ידי חוט אחר. Signal מעיר ממתין אחד, broadcast מעיר את כולם, והפרדיקט עצמו, מוגן על ידי המוטקס, הוא מקור האמת האמיתי, לעולם לא האות. תור יצרן-צרכן זה הוא התבנית מאחורי מאגרי חוטים וצינורות; מקמפלים עם -pthread ובודקים קודי חזרה, כי פונקציות pthread מדווחות שגיאות בערך חזרה, לא ב-errno."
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
      en: "pathlib Path composes locations with the / operator and answers name, suffix, parent and existence questions without string surgery, while glob and rglob walk trees. Always pass encoding explicitly, utf-8 unless you know better, because the platform default differs and corrupts Hebrew text silently. Write atomically by writing a temporary file in the same directory and renaming over the target, so readers never see a half-written file and crashes leave the old version intact. shutil covers copying trees and disk usage, tempfile creates safe scratch space, and context managers guarantee closing even when parsing throws.",
      he: "Path של pathlib מרכיב מיקומים עם אופרטור / ועונה על שאלות שם, סיומת, הורה וקיום בלי ניתוחי מחרוזות, בעוד glob ו-rglob הולכים על עצים. תמיד מעבירים קידוד במפורש, utf-8 אלא אם יודעים אחרת, כי ברירת המחדל של הפלטפורמה שונה ומשחיתה טקסט עברי בשקט. כותבים אטומית על ידי כתיבת קובץ זמני באותה תיקייה ושינוי שם מעל היעד, כך שקוראים לעולם לא רואים קובץ חצי כתוב וקריסות משאירות את הגרסה הישנה שלמה. shutil מכסה העתקת עצים ושימוש בדיסק, tempfile יוצר מרחב זמני בטוח, ומנהלי הקשר מבטיחים סגירה גם כשניתוח זורק שגיאה."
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
      en: "std::filesystem path composes locations portably, directory_iterator walks folders, and error_code overloads report failures without exceptions for code that prefers values. Streams handle formatted text, but sync_with_stdio(false) and tie(nullptr) matter for fast console I/O, and binary mode plus explicit struct serialization matter for files, because writing raw structs bakes in padding and endianness. RAII closes files at scope exit, ofstream with std::ios::app appends, and checking stream state after operations catches full disks that silent writes would hide. For atomic replacement, write a temporary file and rename it over the target.",
      he: "path של std::filesystem מרכיב מיקומים בניידות, directory_iterator הולך על תיקיות, ועומסי error_code מדווחים כשלים בלי חריגות לקוד שמעדיף ערכים. זרמים מטפלים בטקסט מעוצב, אבל sync_with_stdio(false) ו-tie(nullptr) חשובים לקלט/פלט קונסולה מהיר, ומצב בינארי וסריאליזציה מפורשת של מבנים חשובים לקבצים, כי כתיבת מבנים גולמיים אופה ריפוד וסדר בתים. RAII סוגר קבצים ביציאה מהסקופ, ofstream עם std::ios::app מוסיף בסוף, ובדיקת מצב הזרם אחרי פעולות תופסת דיסקים מלאים שכתיבות שקטות היו מסתירות. להחלפה אטומית כותבים קובץ זמני ומשנים את שמו מעל היעד."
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
      en: "pytest discovers test functions by name, rewrites plain assert statements into rich failure reports, and injects fixtures by parameter name for setup and teardown with scopes from function to session. parametrize runs one test over many cases, tmp_path gives an isolated directory, monkeypatch replaces attributes and environment safely, and capsys captures output. Mock at boundaries with unittest.mock, and prefer testing behavior through public APIs over implementation details, because tests coupled to internals break on every refactor. Coverage tools show untested lines, but the goal is confidence in behavior and edge cases, not a percentage.",
      he: "pytest מגלה פונקציות בדיקה לפי שם, משכתב הצהרות assert פשוטות לדוחות כשל עשירים, ומזריק fixtures לפי שם פרמטר להכנה וניקוי עם סקופים מפונקציה עד session. parametrize מריץ בדיקה אחת על מקרים רבים, tmp_path נותן תיקייה מבודדת, monkeypatch מחליף מאפיינים וסביבה בבטחה, ו-capsys לוכד פלט. ממקים בגבולות עם unittest.mock, ומעדיפים בדיקת התנהגות דרך API ציבורי על פרטי מימוש, כי בדיקות צמודות לפנימיות נשברות בכל שכתוב. כלי כיסוי מראים שורות לא בדוקות, אבל המטרה היא ביטחון בהתנהגות ומקרי קצה, לא אחוז."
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
