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
      en: "Tags like header, nav, main, article and footer describe the meaning of each part of the page, not just its look. Screen readers, search engines and other developers understand the structure at a glance.",
      he: "תגיות כמו header, nav, main, article ו-footer מתארות את המשמעות של כל חלק בדף, לא רק את המראה שלו. קוראי מסך, מנועי חיפוש ומפתחים אחרים מבינים את המבנה במבט אחד."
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
      en: "Attributes like required, type=email, min, max and pattern make the browser validate input for free, with localized error messages, before any JavaScript runs.",
      he: "מאפיינים כמו required, type=email, min, max ו-pattern גורמים לדפדפן לבדוק את הקלט בחינם, עם הודעות שגיאה בשפת המשתמש, עוד לפני ששורת JavaScript אחת רצה."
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
      en: "HTML has interactive widgets built in. details/summary gives an accordion with zero JavaScript, and dialog gives a native modal with focus handling and an Esc-to-close behavior.",
      he: "ב-HTML יש רכיבים אינטראקטיביים מובנים. details ו-summary נותנים אקורדיון בלי שורת JavaScript אחת, ו-dialog נותן חלון מודאלי טבעי עם ניהול פוקוס וסגירה ב-Esc."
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
      en: "Flexbox lays items out in one direction (a row or a column) and distributes leftover space. Grid works in two dimensions at once, with named areas that read like a map of the page.",
      he: "Flexbox מסדר פריטים בכיוון אחד (שורה או עמודה) ומחלק את המקום שנשאר. Grid עובד בשני ממדים בבת אחת, עם אזורים בעלי שמות שנקראים כמו מפה של הדף."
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
      en: "CSS variables are live values: change one variable on a parent and every element using it updates, including inside calc(). That makes themes and dark mode almost trivial.",
      he: "משתני CSS הם ערכים חיים: משנים משתנה אחד באלמנט אב, וכל אלמנט שמשתמש בו מתעדכן, גם בתוך calc(). זה הופך ערכות נושא ומצב כהה למשימה כמעט טריוויאלית."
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
      en: "Media queries react to the viewport; container queries react to the size of the component's own box, so a card adapts wherever it is placed. Keyframe animations run on the compositor and stay smooth.",
      he: "שאילתות מדיה מגיבות לגודל החלון; שאילתות קונטיינר מגיבות לגודל הקופסה של הרכיב עצמו, כך שכרטיס מסתגל בכל מקום ששמים אותו. אנימציות keyframes רצות בצורה חלקה."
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
      en: "A comprehension builds a collection in one readable expression: what to keep, where it comes from, and an optional filter. The same shape works for lists, dicts, sets and lazy generators.",
      he: "Comprehension בונה אוסף בביטוי אחד קריא: מה לשמור, מאיפה זה בא, וסינון אופציונלי. אותה צורה עובדת לרשימות, למילונים, לקבוצות ולגנרטורים עצלים."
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
      en: "A decorator is a function that wraps another function to add behavior: timing, caching, retries, permissions. The @ syntax keeps the original function clean and readable.",
      he: "דקורטור הוא פונקציה שעוטפת פונקציה אחרת כדי להוסיף התנהגות: מדידת זמן, מטמון, ניסיונות חוזרים, הרשאות. תחביר ה-@ שומר על הפונקציה המקורית נקייה וקריאה."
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
      en: "A function with yield is a generator function: calling it runs nothing and returns a generator, an iterator that remembers its place. Each next runs the body until a yield, hands that value out, and pauses on that line with local variables kept; the next call resumes after the yield. That is why countdown(5) can hand out 5, 4, 3, 2, 1 one at a time without ever building the list, and why huge or endless sequences cost almost no memory. list(...) and for simply call next repeatedly until StopIteration says finished. The with part below guarantees cleanup code runs, even when an exception is raised.",
      he: "פונקציה עם yield היא פונקציית גנרטור: קריאה לה לא מריצה כלום ומחזירה גנרטור, איטרטור שזוכר את מקומו. כל next מריץ את הגוף עד yield, מוסר את הערך הזה החוצה, ועוצר על אותה שורה כשהמשתנים המקומיים שמורים; הקריאה הבאה ממשיכה אחרי ה-yield. לכן countdown(5) יכול למסור 5, 4, 3, 2, 1 אחד בכל פעם בלי לבנות את הרשימה אף פעם, ולכן רצפים ענקיים או אינסופיים כמעט לא עולים בזיכרון. הביטויים list(...) ו-for פשוט קוראים ל-next שוב ושוב עד ש-StopIteration אומרת שנגמר. חלק ה-with למטה מבטיח שקוד הניקוי ירוץ, גם כשנזרקת חריגה."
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
      en: "Destructuring pulls values out of arrays and objects in one line, with renaming and defaults. Spread copies and merges collections immutably, which is the backbone of modern JS state updates.",
      he: "פירוק שולף ערכים ממערכים ומאובייקטים בשורה אחת, עם שינוי שם וערכי ברירת מחדל. פיזור מעתיק וממזג אוספים בלי לשנות את המקור, וזה הבסיס לעדכוני state ב-JS מודרני."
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
      en: "A function remembers the variables from where it was created, even after that scope finished. Closures give JavaScript private state, factories and currying without classes.",
      he: "פונקציה זוכרת את המשתנים מהמקום שבו נוצרה, גם אחרי שהסקופ הזה הסתיים. סגירות נותנות ל-JavaScript מצב פרטי, פונקציות יוצרות ו-currying בלי מחלקות."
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
      en: "JavaScript is single-threaded but non-blocking: async operations return a Promise, and await lets asynchronous code read top to bottom like synchronous code, with try/catch for errors.",
      he: "JavaScript עובד בחוט אחד אבל בלי לחסום: פעולות אסינכרוניות מחזירות Promise, ו-await מאפשר לקוד אסינכרוני להיקרא מלמעלה למטה כמו קוד רגיל, עם try/catch לשגיאות."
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
      en: "The Stream API processes collections as a pipeline: filter, map, sort, collect. It is lazy, it can run in parallel with one word, and collectors build maps, groups and statistics for you.",
      he: "ממשק ה-Stream מעבד אוספים כצינור: סינון, מיפוי, מיון, איסוף. הוא עצל, יכול לרוץ במקביל במילה אחת, וה-collectors בונים בשבילך מפות, קבוצות וסטטיסטיקות."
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
      en: "Generics make containers type-safe: a List<String> can only hold strings, and the compiler catches mistakes before the program runs. Wildcards like ? extends Number express flexible bounds.",
      he: "גנריקס הופכים מכולות לבטוחות מבחינת טיפוסים: List<String> יכול להחזיק רק מחרוזות, והמהדר תופס טעויות לפני שהתוכנית רצה. תווי כלל כמו ? extends Number מבטאים גבולות גמישים."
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
      en: "Annotations attach metadata to code. The compiler enforces @Override, test frameworks discover @Test methods, and frameworks like Spring wire whole applications from annotations.",
      he: "אנוטציות מצמידות מטא-נתונים לקוד. המהדר אוכף את @Override, מסגרות בדיקה מגלות שיטות @Test, ומסגרות כמו Spring מחברות יישומים שלמים מאנוטציות."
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
      en: "Templates generate code at compile time for any type that fits, with zero runtime cost. The whole STL is built on them, and concepts (C++20) let you state the requirements clearly.",
      he: "תבניות מייצרות קוד בזמן קומפילציה לכל טיפוס שמתאים, בלי עלות בזמן ריצה. כל ה-STL בנוי עליהן, ו-concepts (ב-C++20) מאפשרים לנסח את הדרישות בבירור."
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
      en: "RAII ties a resource to an object's lifetime: the destructor releases it automatically when the object leaves scope, even during exceptions. unique_ptr and shared_ptr make ownership explicit and leak-free.",
      he: "RAII קושר משאב לחיי האובייקט: ההורס משחרר אותו אוטומטית כשהאובייקט יוצא מהסקופ, גם בזמן חריגות. unique_ptr ו-shared_ptr הופכים את הבעלות למפורשת וללא דליפות."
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
      en: "The STL ships battle-tested algorithms (sort, find_if, accumulate, transform) that work on any container through iterators. C++20 ranges let you pipe them together with the | operator.",
      he: "ה-STL מגיע עם אלגוריתמים בדוקים (sort, find_if, accumulate, transform) שעובדים על כל מכולה דרך איטרטורים. ranges של C++20 מאפשרים לשרשר אותם עם האופרטור |."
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
      en: "A pointer holds a memory address. With & you take an address, with * you read or write through it. Pointers are how C does pass-by-reference, arrays, strings and data structures.",
      he: "מצביע מחזיק כתובת בזיכרון. עם & לוקחים כתובת, ועם * קוראים או כותבים דרכה. מצביעים הם הדרך של C להעביר לפי הפניה, ולבנות מערכים, מחרוזות ומבני נתונים."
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
      en: "A struct groups related fields into one type. C has no classes or methods, so structs plus functions that take a struct pointer are the building block of every C program, from files to operating systems.",
      he: "struct מקבץ שדות קשורים לטיפוס אחד. ב-C אין מחלקות או שיטות, אז structs יחד עם פונקציות שמקבלות מצביע ל-struct הם אבן הבניין של כל תוכנית C, מקבצים ועד מערכות הפעלה."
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
      en: "malloc asks the heap for memory, free gives it back. There is no garbage collector: you decide exactly when memory lives and dies, which is why C powers kernels and embedded systems, and why leaks and double-frees are classic C bugs.",
      he: "malloc מבקש זיכרון מהערימה, ו-free מחזיר אותו. אין אוסף זבל: אתה מחליט בדיוק מתי זיכרון חי ומת, ולכן C מפעיל ליבות ומערכות משובצות, ולכן דליפות ושחרור כפול הם באגים קלאסיים ב-C."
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
      en: "LINQ brings query syntax into the language: filter, group, join and aggregate any collection (or database) with the same readable operators, checked by the compiler.",
      he: "LINQ מביא תחביר שאילתות לתוך השפה: מסננים, מקבצים, מחברים ומסכמים כל אוסף (או מסד נתונים) עם אותם אופרטורים קריאים, בבדיקת המהדר."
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
      en: "C# pioneered async/await. An async method returns a Task, await frees the thread while waiting for I/O, and Task.WhenAll runs many operations concurrently with clean error handling.",
      he: "C# הייתה חלוצת async/await. שיטה אסינכרונית מחזירה Task, המילה await משחררת את החוט בזמן המתנה לקלט/פלט, ו-Task.WhenAll מריץ פעולות רבות במקביל עם טיפול נקי בשגיאות."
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
      en: "Properties look like fields but run get/set logic, so validation and change notification stay encapsulated. Records are immutable data types with value equality, ToString and copy-with-changes (with) generated for you.",
      he: "מאפיינים נראים כמו שדות אבל מריצים לוגיקת get ו-set, כך שולידציה והתראות שינוי נשארות מכומסות. Records הם טיפוסי נתונים שלא משתנים, עם שוויון לפי ערך, ToString והעתקה עם שינוי (with) שנוצרים בשבילך."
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
      en: "The same small program in six languages: add tasks, mark them done, delete them, and list what is left. Watch how each language stores the data and expresses filtering.",
      he: "אותה תוכנית קטנה בשש שפות: מוסיפים משימות, מסמנים שהושלמו, מוחקים, ומציגים מה נשאר. שימו לב איך כל שפה שומרת את הנתונים ומבטאת סינון."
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
        note: {
          en: "Python way: a dataclass gives __init__ and __repr__ for free, and pending tasks are one list comprehension. No types are enforced at runtime, the hints just document intent.",
          he: "הדרך של Python: dataclass נותן __init__ ו-__repr__ בחינם, ומשימות פתוחות הן list comprehension אחד. הטיפוסים לא נאכפים בזמן ריצה, הם רק מתעדים כוונה."
        }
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
        note: {
          en: "JavaScript way: plain objects for tasks, private #fields for state, and array methods (find, filter, map) with arrow functions instead of loops. Removal creates a new array rather than mutating in place.",
          he: "הדרך של JavaScript: אובייקטים פשוטים למשימות, שדות פרטיים עם #, ושיטות מערך (find, filter, map) עם פונקציות חץ במקום לולאות. מחיקה יוצרת מערך חדש במקום לשנות במקום."
        }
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
        note: {
          en: "Java way: everything is a class, types are declared everywhere, and the list is an ArrayList behind the List interface. Filtering uses a Stream pipeline with a lambda.",
          he: "הדרך של Java: הכול מחלקה, טיפוסים מוצהרים בכל מקום, והרשימה היא ArrayList מאחורי ממשק List. הסינון משתמש בצינור Stream עם למדא."
        }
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
        note: {
          en: "C++ way: a struct with a default member value, a vector that owns the tasks by value (no new/delete), const-correct methods, and an STL algorithm (copy_if) with a lambda for filtering.",
          he: "הדרך של C++: struct עם ערך ברירת מחדל לשדה, vector שמחזיק את המשימות לפי ערך (בלי new ו-delete), שיטות עם const, ואלגוריתם STL בשם copy_if עם למדא לסינון."
        }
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
        note: {
          en: "C way: no classes and no dynamic list, so a fixed array inside a struct, functions that take a pointer to the manager, manual bounds checks and manual shifting on delete. You see every byte.",
          he: "הדרך של C: אין מחלקות ואין רשימה דינמית, אז מערך קבוע בתוך struct, פונקציות שמקבלות מצביע למנהל, בדיקות גבולות ידניות והזזה ידנית במחיקה. רואים כל בייט."
        }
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
        note: {
          en: "C# way: properties instead of public fields, var for obvious types, expression-bodied members, and LINQ (Where, Select) for filtering and projecting, very close to Python comprehensions but type-checked.",
          he: "הדרך של C#: מאפיינים במקום שדות ציבוריים, var לטיפוסים ברורים, שיטות קצרות בצורת ביטוי, ו-LINQ (Where, Select) לסינון ולהקרנה, קרוב מאוד ל-comprehensions של Python אבל עם בדיקת טיפוסים."
        }
      }
    ]
  },
  {
    id: "guess-the-number",
    title: { en: "Guess the number game", he: "משחק ניחוש מספר" },
    description: {
      en: "The computer picks a secret number between 1 and 100 and answers higher or lower until you guess it. Compare random numbers, input reading and loop styles across languages.",
      he: "המחשב בוחר מספר סודי בין 1 ל-100 ועונה גבוה יותר או נמוך יותר עד שמנחשים. השוו מספרים אקראיים, קריאת קלט וסגנונות לולאה בין השפות."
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
        note: {
          en: "Python way: input() returns a string, int() converts it, and the loop is while True with a return on success. Random integers come from the standard library in one call.",
          he: "הדרך של Python: input() מחזיר מחרוזת, int() ממיר אותה, והלולאה היא while True עם return בהצלחה. מספרים אקראיים מגיעים מהספרייה הסטנדרטית בקריאה אחת."
        }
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
        note: {
          en: "JavaScript way: there is no blocking input in Node, so reading is asynchronous. Each answer arrives in a callback and the function calls itself to ask again. Math.random returns a float in [0, 1) that you scale yourself.",
          he: "הדרך של JavaScript: ב-Node אין קלט חוסם, אז הקריאה אסינכרונית. כל תשובה מגיעה ב-callback והפונקציה קוראת לעצמה כדי לשאול שוב. Math.random מחזיר מספר עשרוני בין 0 ל-1 שמכפילים לבד."
        }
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
        note: {
          en: "Java way: Scanner parses typed input (nextInt), Random gives bounded integers, and try-with-resources closes the scanner automatically, Java's version of Python's with.",
          he: "הדרך של Java: Scanner קורא קלט לפי טיפוס (nextInt), Random נותן מספרים שלמים בטווח, ו-try-with-resources סוגר את ה-scanner אוטומטית, הגרסה של Java ל-with של Python."
        }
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
        note: {
          en: "C++ way: streams for input and output (cin/cout with >> and <<), and a proper random engine with a distribution object instead of the old rand() modulo trick.",
          he: "הדרך של C++: זרמים לקלט ולפלט (cin ו-cout עם >> ו-<<), ומנוע אקראי אמיתי עם אובייקט התפלגות במקום טריק המודולו הישן של rand()."
        }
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
        note: {
          en: "C way: printf/scanf with format specifiers, scanf needs the address (&guess), and you must seed rand() yourself or you get the same sequence every run.",
          he: "הדרך של C: printf ו-scanf עם מצייני פורמט, scanf צריך את הכתובת (&guess), וחייבים לזרוע את rand() בעצמכם אחרת מקבלים את אותו רצף בכל הרצה."
        }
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
        note: {
          en: "C# way: Console.ReadLine plus int.TryParse, which validates input without exceptions and gives the parsed value through an out parameter. Random.Shared is a ready-made thread-safe generator.",
          he: "הדרך של C#: Console.ReadLine יחד עם int.TryParse, שמאמת קלט בלי חריגות ומחזיר את הערך דרך פרמטר out. Random.Shared הוא מחולל מוכן ובטוח לחוטים."
        }
      }
    ]
  },
  {
    id: "word-counter",
    title: { en: "Text file word counter", he: "ספירת מילים בקובץ טקסט" },
    description: {
      en: "Read a text file, count how often each word appears, and print the ten most common. This one program touches files, strings, dictionaries/maps and sorting in every language.",
      he: "קוראים קובץ טקסט, סופרים כמה פעמים כל מילה מופיעה, ומדפיסים את עשר הנפוצות ביותר. תוכנית אחת שנוגעת בקבצים, במחרוזות, במילונים ובמיון בכל שפה."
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
        note: {
          en: "Python way: pathlib reads the file in one line, a regex extracts words, and Counter counts and ranks them with most_common. Three standard-library tools replace pages of manual code.",
          he: "הדרך של Python: pathlib קורא את הקובץ בשורה אחת, ביטוי רגולרי שולף מילים, ו-Counter סופר ומדרג אותן עם most_common. שלושה כלים מהספרייה הסטנדרטית מחליפים עמודים של קוד ידני."
        }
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
        note: {
          en: "JavaScript way: a Map for counts with the ?? operator for the first occurrence, then spread the entries into an array to sort them, since Maps keep insertion order but do not sort.",
          he: "הדרך של JavaScript: Map לספירות עם האופרטור ?? להופעה הראשונה, ואז פיזור הרשומות למערך כדי למיין, כי Map שומר סדר הכנסה אבל לא ממיין."
        }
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
        note: {
          en: "Java way: Files.readString for the whole file, then one Stream pipeline: split, filter empties, group and count with collectors, sort entries by value and limit to ten.",
          he: "הדרך של Java: Files.readString לכל הקובץ, ואז צינור Stream אחד: פיצול, סינון ריקים, קיבוץ וספירה עם collectors, מיון לפי ערך והגבלה לעשר."
        }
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
        note: {
          en: "C++ way: stream extraction reads tokens, an unordered_map counts in average O(1), and because maps do not sort by value you copy to a vector of pairs and sort with a lambda. counts[word]++ creates the entry on first use.",
          he: "הדרך של C++: חילוץ מזרם קורא טוקנים, unordered_map סופר בממוצע ב-O(1), ומכיוון שמפה לא ממיינת לפי ערך מעתיקים ל-vector של זוגות וממיינים עם למדא. הביטוי counts[word]++ יוצר את הרשומה בשימוש הראשון."
        }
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
        note: {
          en: "C way: there is no dictionary in the standard library, so you build one: a fixed array of structs, linear search with strcmp, character-by-character tokenizing with fgetc, and qsort with a comparator function pointer.",
          he: "הדרך של C: אין מילון בספרייה הסטנדרטית, אז בונים אחד: מערך קבוע של structs, חיפוש ליניארי עם strcmp, פירוק למילים תו אחר תו עם fgetc, ו-qsort עם מצביע לפונקציית השוואה."
        }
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
        note: {
          en: "C# way: File.ReadAllText, regex matches turned into a LINQ pipeline (GroupBy, OrderByDescending, Take) with an anonymous type for the result rows. The whole algorithm reads like a sentence.",
          he: "הדרך של C#: File.ReadAllText, התאמות regex שהופכות לצינור LINQ (GroupBy, OrderByDescending, Take) עם טיפוס אנונימי לשורות התוצאה. כל האלגוריתם נקרא כמו משפט."
        }
      }
    ]
  }
];

export const syntaxDiffs: SyntaxDiff[] = [
  {
    topic: { en: "Printing output", he: "הדפסת פלט" },
    rows: [
      { langId: "python", syntax: `print("Hello", name)`, note: { en: "Built-in function, spaces added between arguments, newline automatic.", he: "פונקציה מובנית, רווחים נוספים בין הארגומנטים, שורה חדשה אוטומטית." } },
      { langId: "javascript", syntax: `console.log("Hello", name);`, note: { en: "Logs to the browser or Node console, accepts any values including objects.", he: "מדפיס לקונסול של הדפדפן או Node, מקבל כל ערך כולל אובייקטים." } },
      { langId: "java", syntax: `System.out.println("Hello " + name);`, note: { en: "println adds a newline, print does not, printf formats.", he: "println מוסיף שורה חדשה, print לא, printf מעצב." } },
      { langId: "cpp", syntax: `cout << "Hello " << name << '\\n';`, note: { en: "Stream insertion operator <<, needs #include <iostream>.", he: "אופרטור הזרמה <<, דורש #include <iostream>." } },
      { langId: "c", syntax: `printf("Hello %s\\n", name);`, note: { en: "Format string with %s, %d, %f placeholders, newline is manual.", he: "מחרוזת פורמט עם %s, %d, %f, שורה חדשה ידנית." } },
      { langId: "csharp", syntax: `Console.WriteLine($"Hello {name}");`, note: { en: "WriteLine adds a newline, Write does not. String interpolation built in.", he: "WriteLine מוסיף שורה חדשה, Write לא. אינטרפולציית מחרוזות מובנית." } }
    ]
  },
  {
    topic: { en: "Variables and types", he: "משתנים וטיפוסים" },
    rows: [
      { langId: "python", syntax: `age = 28\nname = "Dana"\npi = 3.14`, note: { en: "Dynamic typing, no declaration keyword. Type hints are optional: age: int = 28.", he: "טיפוסים דינמיים, בלי מילת הצהרה. רמזי טיפוס אופציונליים: age: int = 28." } },
      { langId: "javascript", syntax: `let age = 28;\nconst name = "Dana";`, note: { en: "Dynamic typing. const prevents rebinding, let allows it, avoid old var.", he: "טיפוסים דינמיים. const מונע שיוך מחדש, let מאפשר, הימנעו מ-var הישן." } },
      { langId: "java", syntax: `int age = 28;\nString name = "Dana";\nfinal double PI = 3.14;`, note: { en: "Static typing, type comes first. var infers the type, final means constant.", he: "טיפוסים סטטיים, הטיפוס בא קודם. var מסיק את הטיפוס, final הוא קבוע." } },
      { langId: "cpp", syntax: `int age = 28;\nstring name = "Dana";\nconst double PI = 3.14;`, note: { en: "Static typing, auto infers. const and constexpr for constants.", he: "טיפוסים סטטיים, auto מסיק. const ו-constexpr לקבועים." } },
      { langId: "c", syntax: `int age = 28;\nchar name[] = "Dana";\nconst double PI = 3.14;`, note: { en: "Static typing, strings are char arrays, no built-in string type.", he: "טיפוסים סטטיים, מחרוזות הן מערכי char, אין טיפוס מחרוזת מובנה." } },
      { langId: "csharp", syntax: `int age = 28;\nstring name = "Dana";\nvar pi = 3.14;`, note: { en: "Static typing, var infers at compile time. const and readonly for constants.", he: "טיפוסים סטטיים, var מסיק בזמן קומפילציה. const ו-readonly לקבועים." } },
      { langId: "css", syntax: `:root { --brand: #e65923; }\ncolor: var(--brand);`, note: { en: "Custom properties hold any value and are inherited down the tree.", he: "משתני CSS מחזיקים כל ערך ועוברים בירושה במורד העץ." } }
    ]
  },
  {
    topic: { en: "For loop", he: "לולאת for" },
    rows: [
      { langId: "python", syntax: `for i in range(5):\n    print(i)\nfor fruit in fruits:\n    print(fruit)`, note: { en: "Iterates over any iterable. range gives numbers, enumerate gives index plus value.", he: "עובר על כל דבר שניתן לעבור עליו. range נותן מספרים, enumerate נותן אינדקס וערך." } },
      { langId: "javascript", syntax: `for (let i = 0; i < 5; i++) { }\nfor (const fruit of fruits) { }`, note: { en: "Classic C-style loop, or for...of for values. for...in iterates keys, careful.", he: "לולאה קלאסית בסגנון C, או for...of לערכים. for...in עובר על מפתחות, בזהירות." } },
      { langId: "java", syntax: `for (int i = 0; i < 5; i++) { }\nfor (String fruit : fruits) { }`, note: { en: "Enhanced for-each uses a colon. No index unless you count yourself.", he: "לולאת for-each משתמשת בנקודתיים. אין אינדקס אלא אם סופרים לבד." } },
      { langId: "cpp", syntax: `for (int i = 0; i < 5; i++) { }\nfor (const auto& fruit : fruits) { }`, note: { en: "Range-based for with colon. Use const auto& to avoid copying each element.", he: "לולאת range עם נקודתיים. השתמשו ב-const auto& כדי לא להעתיק כל איבר." } },
      { langId: "c", syntax: `for (int i = 0; i < 5; i++) { }\nfor (int i = 0; i < count; i++) { }`, note: { en: "Only the classic loop. Arrays do not know their own length, you pass it around.", he: "רק הלולאה הקלאסית. מערכים לא יודעים את האורך של עצמם, מעבירים אותו בנפרד." } },
      { langId: "csharp", syntax: `for (int i = 0; i < 5; i++) { }\nforeach (var fruit in fruits) { }`, note: { en: "foreach is its own keyword and works on anything IEnumerable.", he: "foreach היא מילת מפתח בפני עצמה ועובדת על כל IEnumerable." } }
    ]
  },
  {
    topic: { en: "Functions", he: "פונקציות" },
    rows: [
      { langId: "python", syntax: `def greet(name: str, punct: str = "!") -> str:\n    return f"Hello {name}{punct}"`, note: { en: "def keyword, default values, keyword arguments at the call site, *args and **kwargs.", he: "מילת המפתח def, ערכי ברירת מחדל, ארגומנטים בשם בקריאה, *args ו-**kwargs." } },
      { langId: "javascript", syntax: `function greet(name) { return "Hello " + name; }\nconst greet2 = (name) => \`Hello \${name}\`;`, note: { en: "Declarations, expressions and arrow functions. Functions are values, pass them around freely.", he: "הצהרות, ביטויים ופונקציות חץ. פונקציות הן ערכים, אפשר להעביר אותן חופשי." } },
      { langId: "java", syntax: `static String greet(String name) {\n    return "Hello " + name;\n}`, note: { en: "Methods live inside classes, return type and parameter types are mandatory. Overloading allowed.", he: "שיטות חיות בתוך מחלקות, טיפוס החזרה וטיפוסי פרמטרים חובה. העמסה מותרת." } },
      { langId: "cpp", syntax: `string greet(const string& name) {\n    return "Hello " + name;\n}`, note: { en: "Free functions allowed. const string& passes by reference without copying. Overloading and templates.", he: "פונקציות חופשיות מותרות. const string& מעביר בהפניה בלי העתקה. העמסה ותבניות." } },
      { langId: "c", syntax: `const char *greet(void) {\n    return "Hello";\n}`, note: { en: "Return type first, void for no parameters. No overloading, no default values.", he: "טיפוס החזרה קודם, void כשאין פרמטרים. אין העמסה ואין ערכי ברירת מחדל." } },
      { langId: "csharp", syntax: `static string Greet(string name, string punct = "!")\n    => $"Hello {name}{punct}";`, note: { en: "PascalCase by convention, optional parameters, expression-bodied members, local functions.", he: "PascalCase לפי המוסכמה, פרמטרים אופציונליים, שיטות בצורת ביטוי, פונקציות מקומיות." } }
    ]
  },
  {
    topic: { en: "Conditionals", he: "תנאים" },
    rows: [
      { langId: "python", syntax: `if score >= 90:\n    grade = "A"\nelif score >= 70:\n    grade = "C"\nelse:\n    grade = "F"`, note: { en: "elif, colon, indentation defines the block. Ternary: \"pass\" if ok else \"fail\".", he: "elif, נקודתיים, הזחה מגדירה את הבלוק. תנאי מקוצר: \"pass\" if ok else \"fail\"." } },
      { langId: "javascript", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "Parentheses around the condition, braces for blocks. === for strict equality.", he: "סוגריים סביב התנאי, סוגריים מסולסלים לבלוקים. === לשוויון קפדני." } },
      { langId: "java", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "Condition must be boolean, no truthy values. Switch expressions return values.", he: "התנאי חייב להיות בוליאני, אין ערכי אמת מרומזים. ביטויי switch מחזירים ערכים." } },
      { langId: "cpp", syntax: `if (score >= 90) grade = "A";\nelse if (score >= 70) grade = "C";\nelse grade = "F";`, note: { en: "Any nonzero number counts as true. if with initializer: if (auto x = f(); x > 0).", he: "כל מספר שאינו אפס נחשב אמת. תנאי עם אתחול: if (auto x = f(); x > 0)." } },
      { langId: "c", syntax: `if (score >= 90) grade = 'A';\nelse if (score >= 70) grade = 'C';\nelse grade = 'F';`, note: { en: "No boolean type originally, stdbool.h adds bool. Single quotes for chars.", he: "במקור אין טיפוס בוליאני, stdbool.h מוסיף bool. גרשיים בודדים לתווים." } },
      { langId: "csharp", syntax: `string grade = score switch\n{\n    >= 90 => "A",\n    >= 70 => "C",\n    _ => "F"\n};`, note: { en: "Pattern matching switch expressions with relational patterns and _ as catch-all.", he: "ביטויי switch עם התאמת תבניות, תבניות יחס, ו-_ כתופס הכול." } }
    ]
  },
  {
    topic: { en: "Strings and interpolation", he: "מחרוזות ואינטרפולציה" },
    rows: [
      { langId: "python", syntax: `msg = f"{name} is {age} years old"\nmsg = f"{price:.2f} NIS"`, note: { en: "f-strings embed expressions and format specs. Strings are immutable, slicing is built in: s[1:4].", he: "f-strings מטמיעים ביטויים ומפרטי פורמט. מחרוזות לא משתנות, חיתוך מובנה: s[1:4]." } },
      { langId: "javascript", syntax: "const msg = `${name} is ${age} years old`;", note: { en: "Template literals with backticks, can span multiple lines. + also concatenates.", he: "Template literals עם גרשיים הפוכים, יכולים להתפרס על כמה שורות. גם + מחבר." } },
      { langId: "java", syntax: `String msg = name + " is " + age;\nString msg2 = "%s is %d".formatted(name, age);`, note: { en: "Concatenation with +, formatted() or String.format for placeholders. Text blocks with triple quotes.", he: "חיבור עם +, formatted() או String.format למצייני מקום. בלוקי טקסט עם גרשיים משולשים." } },
      { langId: "cpp", syntax: `string msg = name + " is " + to_string(age);\nstring msg2 = format("{} is {}", name, age);`, note: { en: "std::string concatenates with +, numbers need to_string. std::format since C++20.", he: "std::string מחבר עם +, מספרים דורשים to_string. std::format מאז C++20." } },
      { langId: "c", syntax: `char msg[64];\nsnprintf(msg, sizeof(msg), "%s is %d", name, age);`, note: { en: "No string type: char arrays ending with a null byte. snprintf writes safely into a buffer you size.", he: "אין טיפוס מחרוזת: מערכי char שמסתיימים בבית אפס. snprintf כותב בבטחה למאגר שאתם מגדירים." } },
      { langId: "csharp", syntax: `string msg = $"{name} is {age} years old";\nstring msg2 = $"{price:F2} NIS";`, note: { en: "Dollar-sign interpolation with format specifiers after a colon. Verbatim strings with @.", he: "אינטרפולציה עם סימן דולר ומפרטי פורמט אחרי נקודתיים. מחרוזות מילוליות עם @." } }
    ]
  },
  {
    topic: { en: "Arrays and lists", he: "מערכים ורשימות" },
    rows: [
      { langId: "python", syntax: `nums = [3, 1, 4]\nnums.append(5)\nprint(nums[-1], len(nums), nums[1:3])`, note: { en: "Lists grow dynamically, mix types, negative indexing and slicing built in.", he: "רשימות גדלות דינמית, מערבבות טיפוסים, אינדקס שלילי וחיתוך מובנים." } },
      { langId: "javascript", syntax: `const nums = [3, 1, 4];\nnums.push(5);\nconsole.log(nums.at(-1), nums.length);`, note: { en: "Dynamic arrays, push/pop, map/filter/reduce. at(-1) reads from the end.", he: "מערכים דינמיים, push ו-pop, map ו-filter ו-reduce. at(-1) קורא מהסוף." } },
      { langId: "java", syntax: `int[] fixed = {3, 1, 4};\nList<Integer> nums = new ArrayList<>(List.of(3, 1, 4));\nnums.add(5);`, note: { en: "Arrays have fixed size, ArrayList grows. Generics keep the element type safe.", he: "למערכים גודל קבוע, ArrayList גדל. גנריקס שומרים על טיפוס האיברים." } },
      { langId: "cpp", syntax: `vector<int> nums = {3, 1, 4};\nnums.push_back(5);\ncout << nums.back() << nums.size();`, note: { en: "vector is the dynamic array, array<T, N> is fixed. Elements stored by value, contiguous.", he: "vector הוא המערך הדינמי, array<T, N> קבוע. איברים נשמרים לפי ערך, ברצף בזיכרון." } },
      { langId: "c", syntax: `int nums[] = {3, 1, 4};\nint count = sizeof(nums) / sizeof(nums[0]);`, note: { en: "Fixed size, no bounds checking, length not stored. Dynamic arrays need malloc and realloc.", he: "גודל קבוע, אין בדיקת גבולות, האורך לא נשמר. מערכים דינמיים דורשים malloc ו-realloc." } },
      { langId: "csharp", syntax: `int[] fixedArr = { 3, 1, 4 };\nvar nums = new List<int> { 3, 1, 4 };\nnums.Add(5);`, note: { en: "Arrays fixed, List<T> dynamic with LINQ on top. Index from the end with ^1.", he: "מערכים קבועים, List<T> דינמי עם LINQ מעליו. אינדקס מהסוף עם ^1." } }
    ]
  },
  {
    topic: { en: "Comments", he: "הערות" },
    rows: [
      { langId: "python", syntax: `# single line\n\"\"\"docstring for a function\"\"\"`, note: { en: "Hash for comments. Triple-quoted docstrings document modules and functions.", he: "סולמית להערות. docstring בגרשיים משולשים מתעד מודולים ופונקציות." } },
      { langId: "javascript", syntax: `// single line\n/* multi\n   line */`, note: { en: "C-style comments. JSDoc /** */ adds types and docs for editors.", he: "הערות בסגנון C. JSDoc עם /** */ מוסיף טיפוסים ותיעוד לעורכים." } },
      { langId: "java", syntax: `// single line\n/* multi line */\n/** Javadoc */`, note: { en: "Javadoc comments generate HTML documentation with @param and @return.", he: "הערות Javadoc מייצרות תיעוד HTML עם @param ו-@return." } },
      { langId: "cpp", syntax: `// single line\n/* multi line */`, note: { en: "Same as Java and C#. Doxygen reads /// comments for docs.", he: "כמו Java ו-C#. הכלי Doxygen קורא הערות /// לתיעוד." } },
      { langId: "c", syntax: `/* classic C comment */\n// allowed since C99`, note: { en: "Block comments are the original style, line comments arrived in C99.", he: "הערות בלוק הן הסגנון המקורי, הערות שורה הגיעו ב-C99." } },
      { langId: "csharp", syntax: `// single line\n/// <summary>XML doc comment</summary>`, note: { en: "Triple-slash XML comments feed IntelliSense and generated docs.", he: "הערות XML עם שלושה קווים נטויים מזינות את IntelliSense ותיעוד שנוצר." } },
      { langId: "html", syntax: `<!-- a comment -->`, note: { en: "HTML comments are sent to the browser, anyone can read them in view-source.", he: "הערות HTML נשלחות לדפדפן, כל אחד יכול לקרוא אותן בצפייה במקור." } },
      { langId: "css", syntax: `/* a comment */`, note: { en: "Only block comments in CSS, no line comments.", he: "ב-CSS יש רק הערות בלוק, אין הערות שורה." } }
    ]
  },
  {
    topic: { en: "Semicolons and braces", he: "נקודה פסיק וסוגריים" },
    rows: [
      { langId: "python", syntax: `if ready:\n    start()\n    print("go")`, note: { en: "No semicolons, no braces. Indentation is syntax, mixing tabs and spaces is an error.", he: "אין נקודה פסיק ואין סוגריים מסולסלים. הזחה היא תחביר, ערבוב טאבים ורווחים הוא שגיאה." } },
      { langId: "javascript", syntax: `if (ready) {\n  start();\n}`, note: { en: "Semicolons are technically optional (automatic insertion) but most style guides require them.", he: "נקודה פסיק טכנית אופציונלית (הכנסה אוטומטית) אבל רוב מדריכי הסגנון דורשים אותה." } },
      { langId: "java", syntax: `if (ready) {\n    start();\n}`, note: { en: "Semicolons mandatory after statements, braces define every block.", he: "נקודה פסיק חובה אחרי פקודות, סוגריים מסולסלים מגדירים כל בלוק." } },
      { langId: "cpp", syntax: `if (ready) {\n    start();\n}`, note: { en: "Same family as Java and C. Class definitions also end with a semicolon.", he: "אותה משפחה כמו Java ו-C. גם הגדרת מחלקה מסתיימת בנקודה פסיק." } },
      { langId: "c", syntax: `if (ready) {\n    start();\n}`, note: { en: "Semicolons mandatory. Struct definitions end with a semicolon too.", he: "נקודה פסיק חובה. גם הגדרת struct מסתיימת בנקודה פסיק." } },
      { langId: "csharp", syntax: `if (ready)\n{\n    Start();\n}`, note: { en: "Semicolons mandatory. Convention puts opening braces on their own line (Allman style).", he: "נקודה פסיק חובה. המוסכמה שמה סוגר פותח בשורה משלו (סגנון Allman)." } },
      { langId: "html", syntax: `<p>Hello</p>\n<img src="cat.jpg" alt="Cat">`, note: { en: "No semicolons or braces. Tags open and close, void elements like img need no closing tag.", he: "אין נקודה פסיק ואין סוגריים מסולסלים. תגיות נפתחות ונסגרות, אלמנטים ריקים כמו img לא צריכים תג סוגר." } },
      { langId: "css", syntax: `.card {\n  color: red;\n  padding: 1rem;\n}`, note: { en: "Braces wrap a rule, semicolons separate declarations. The last semicolon is optional but recommended.", he: "סוגריים מסולסלים עוטפים כלל, נקודה פסיק מפרידה בין הצהרות. האחרונה אופציונלית אבל מומלצת." } }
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
