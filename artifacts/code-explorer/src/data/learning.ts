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
      en: "Decorators with arguments need one extra layer: a factory that returns the decorator. functools.wraps preserves the original name and docstring, which matters for debugging and help(). Class-based decorators and stacking order are the next step.",
      he: "דקורטורים עם ארגומנטים צריכים שכבה נוספת: פונקציה שמחזירה את הדקורטור. functools.wraps שומר על השם והתיעוד המקוריים, מה שחשוב לדיבוג ול-help(). דקורטורים מבוססי מחלקה וסדר הערמה הם הצעד הבא."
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
      { en: "Lines 3-4, 15-16 and 19-20: retry(times=3) is called first and returns decorator; decorator then receives the original flaky function and returns wrapper. That extra layer is the price of accepting arguments: @retry without parentheses would be a different, simpler decorator.", he: "שורות 3 עד 4, 15 עד 16 ו־19 עד 20: הקריאה retry(times=3) נקראת קודם ומחזירה את decorator; אז decorator מקבל את פונקציית flaky המקורית ומחזיר את wrapper. השכבה הנוספת הזו היא מחיר קבלת ארגומנטים: @retry בלי סוגריים היה דקורטור אחר ופשוט יותר." },
      { en: "Lines 6 and 10: wrapper accepts *args and **kwargs so it can stand in for any function signature, and forwards them unchanged to fn. Returning fn(...) result immediately on success is what makes the decorator transparent to callers.", he: "שורות 6 ו־10: הפונקציה wrapper מקבלת *args ו-**kwargs כדי שתוכל לעמוד במקום כל חתימת פונקציה, ומעבירה אותם ללא שינוי ל-fn. החזרת תוצאת fn(...) מיד בהצלחה היא מה שהופך את הדקורטור לשקוף לקוראים." },
      { en: "Lines 11-14: Each failure is caught, remembered in last, and reported with its attempt number. If all attempts fail, raise last re-raises the final exception, so the caller sees the real error instead of a generic one.", he: "שורות 11 עד 14: כל כישלון נתפס, נזכר ב-last, ומדווח עם מספר הניסיון שלו. אם כל הניסיונות נכשלים, raise last זורק מחדש את החריגה האחרונה, כך שהקורא רואה את השגיאה האמיתית במקום גנרית." },
      { en: "Lines 5 and 28: @wraps(fn) copies the name, docstring and other metadata from flaky onto wrapper. That is why flaky.__name__ prints flaky and not wrapper, which matters for help(), logging and debugging tools.", he: "שורות 5 ו־28: הדקורטור @wraps(fn) מעתיק את השם, התיעוד ומטא-נתונים אחרים מ-flaky ל-wrapper. לכן flaky.__name__ מדפיס flaky ולא wrapper, מה שחשוב ל-help(), ללוגים ולכלי דיבוג." },
      { en: "Lines 20-25 and 27: flaky uses a global counter to fail twice and succeed on the third call, simulating a busy server. The output shows two failure lines, then ok, proving the retry loop ran the function three times in total.", he: "שורות 20 עד 25 ו־27: הפונקציה flaky משתמשת במונה גלובלי כדי להיכשל פעמיים ולהצליח בקריאה השלישית, ומדמה שרת עסוק. הפלט מראה שתי שורות כישלון, ואז ok, ומוכיח שלולאת הניסיון החוזר הריצה את הפונקציה שלוש פעמים בסך הכול." },
    ],
    exercise: {
      en: "Write a @cache_result decorator that memoizes based on positional arguments, then test it on a slow recursive fib.",
      he: "כתבו דקורטור @cache_result ששומר תוצאות לפי ארגומנטים מיקומיים, ובדקו אותו על fib רקורסיבי איטי."
    }
  },
  {
    id: "py-context-managers",
    title: { en: "Context managers", he: "מנהלי הקשר" },
    level: "advanced",
    description: {
      en: "The with statement guarantees __exit__ runs even on exceptions. Write your own with a class (__enter__/__exit__) or with @contextmanager and a single yield. Returning True from __exit__ suppresses the exception, use that power carefully.",
      he: "פקודת with מבטיחה ש-__exit__ ירוץ גם בחריגות. כתבו מנהל משלכם עם מחלקה (__enter__ ו-__exit__) או עם @contextmanager ו-yield אחד. החזרת True מ-__exit__ מדכאת את החריגה, השתמשו בכוח הזה בזהירות."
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
      { en: "Lines 4-8: @contextmanager turns the generator function timer into a context manager: code before yield runs on entering the with block, and the yield is where the block body executes.", he: "שורות 4 עד 8: הדקורטור @contextmanager הופך את פונקציית הגנרטור timer למנהל הקשר: קוד לפני yield רץ בכניסה לבלוק ה-with, וה-yield הוא המקום שבו גוף הבלוק מתבצע." },
      { en: "Lines 6 and 10: time.perf_counter() is a high-resolution monotonic clock, the right tool for measuring durations; unlike time.time it never jumps backwards when the system clock is adjusted.", he: "שורות 6 ו־10: הפונקציה time.perf_counter() היא שעון מונוטוני ברזולוציה גבוהה, הכלי הנכון למדידת משכים; בניגוד ל-time.time הוא לעולם לא קופץ אחורה כששעון המערכת מתכוונן." },
      { en: "Lines 7-10: The try/finally around yield guarantees the elapsed time prints even if the block raises. That guarantee is the whole point of with: cleanup code that cannot be skipped by an exception or a return.", he: "שורות 7 עד 10: המבנה try/finally סביב yield מבטיח שהזמן שחלף יודפס גם אם הבלוק זורק. ההבטחה הזו היא כל העניין של with: קוד ניקוי שלא יכול להיות מדולג על ידי חריגה או return." },
      { en: "Lines 12-14: sum(range(1_000_000)) computes the total without building a list; the underscores in the number literal are only visual separators. The printed total confirms the block really ran.", he: "שורות 12 עד 14: הביטוי sum(range(1_000_000)) מחשב את הסכום בלי לבנות רשימה; הקווים התחתונים במספר הם רק מפרידים חזותיים. הסכום המודפס מאשר שהבלוק באמת רץ." },
      { en: "Lines 16-18: suppress(FileNotFoundError) is a ready-made context manager that swallows exactly that exception type. The missing file error disappears, but any other error inside would still propagate, and still running prints.", he: "שורות 16 עד 18: הקריאה suppress(FileNotFoundError) היא מנהל הקשר מוכן שבולע בדיוק את סוג החריגה הזה. שגיאת הקובץ החסר נעלמת, אבל כל שגיאה אחרת בפנים עדיין הייתה מתפשטת, ו-still running מודפס." },
    ],
    exercise: {
      en: "Write a context manager that temporarily changes the working directory and always restores it, even if the block raises.",
      he: "כתבו מנהל הקשר שמשנה זמנית את תיקיית העבודה ותמיד משחזר אותה, גם אם הבלוק זורק חריגה."
    }
  },
  {
    id: "py-dataclasses",
    title: { en: "Dataclasses", he: "Dataclasses" },
    level: "intermediate",
    description: {
      en: "Dataclasses generate __init__, __repr__ and __eq__ from field declarations. frozen=True makes instances immutable and hashable, field(default_factory=list) avoids the shared mutable default trap, and __post_init__ validates or derives values.",
      he: "Dataclasses מייצרים __init__, __repr__ ו-__eq__ מהצהרות שדות. frozen=True הופך מופעים לבלתי משתנים וניתנים לגיבוב, field(default_factory=list) נמנע ממלכודת ברירת המחדל המשותפת, ו-__post_init__ מאמת או מחשב ערכים."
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
      { en: "Lines 3-6: @dataclass(frozen=True) generates __init__, __repr__ and __eq__ from the x and y field declarations. frozen makes instances immutable: assigning p.x = 5 would raise FrozenInstanceError, and instances become hashable for use in sets and dict keys.", he: "שורות 3 עד 6: הדקורטור @dataclass(frozen=True) מייצר __init__, __repr__ ו-__eq__ מהצהרות השדות x ו-y. הערך frozen הופך מופעים לבלתי משתנים: השמה p.x = 5 הייתה זורקת FrozenInstanceError, ומופעים הופכים לניתנים לגיבוב לשימוש בקבוצות ובמפתחות מילון." },
      { en: "Lines 7-8: distance is a regular method you write yourself; the dataclass only generates the boilerplate around your fields. (x**2 + y**2) ** 0.5 is the Pythagorean length, giving 5.0 for the 3-4-5 triangle.", he: "שורות 7 עד 8: המתודה distance היא מתודה רגילה שכותבים בעצמכם; ה-dataclass מייצר רק את התבנית סביב השדות שלכם. הביטוי (x**2 + y**2) ** 0.5 הוא האורך הפיתגורי, ונותן 5.0 למשולש 3-4-5." },
      { en: "Lines 17-19: print(p) uses the generated __repr__, Point(x=3, y=4), instead of a useless memory address. p == Point(3, 4) is True because generated __eq__ compares field values, not object identity.", he: "שורות 17 עד 19: הקריאה print(p) משתמשת ב-__repr__ המיוצר, Point(x=3, y=4), במקום כתובת זיכרון חסרת תועלת. הביטוי p == Point(3, 4) הוא True כי __eq__ המיוצר משווה ערכי שדות, לא זהות אובייקט." },
      { en: "Lines 11-13: Team uses field(default_factory=list): each new Team calls list() to get its own empty list. A plain = [] default would be shared by all teams, the classic mutable default trap, and dataclasses refuse it outright.", he: "שורות 11 עד 13: המחלקה Team משתמשת ב-field(default_factory=list): כל Team חדש קורא ל-list() כדי לקבל רשימה ריקה משלו. ברירת מחדל רגילה = [] הייתה משותפת לכל הקבוצות, מלכודת ברירת המחדל המשתנה הקלאסית, ו-dataclasses מסרבים לה מיד." },
      { en: "Lines 21-23: Adding Dana to team a leaves team b empty, as the output shows. That independence is exactly what default_factory buys, and it is worth testing whenever you add a mutable field.", he: "שורות 21 עד 23: הוספת Dana לקבוצה a משאירה את קבוצה b ריקה, כפי שהפלט מראה. העצמאות הזו היא בדיוק מה ש-default_factory קונה, ושווה לבדוק אותה בכל פעם שמוסיפים שדה משתנה." },
    ],
    exercise: {
      en: "Model a Book dataclass (title, author, pages, tags) with a frozen option, and sort a list of books by pages using the order=True option or a key function.",
      he: "מדלו dataclass של ספר (כותרת, מחבר, עמודים, תגיות) עם אפשרות frozen, ומיינו רשימת ספרים לפי עמודים בעזרת order=True או פונקציית key."
    }
  },
  {
    id: "py-typing",
    title: { en: "Type hints and static checking", he: "רמזי טיפוס ובדיקה סטטית" },
    level: "advanced",
    description: {
      en: "Hints do not change runtime behavior, but tools like mypy or pyright catch whole classes of bugs before you run the code. Learn Optional, Union (X | Y), TypedDict for dict shapes, Protocol for structural typing, and generics with TypeVar.",
      he: "רמזים לא משנים התנהגות בזמן ריצה, אבל כלים כמו mypy או pyright תופסים מחלקות שלמות של באגים לפני ההרצה. למדו Optional, Union בצורת X | Y, TypedDict לצורת מילונים, Protocol לטיפוס מבני, וגנריקס עם TypeVar."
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
      { en: "Lines 3-5 and 22-23: User is a TypedDict: a dict with a known shape, name as str and age as int. A checker flags user[\"age\"] + \"x\" or a missing key, even though at runtime user is just an ordinary dict.", he: "שורות 3 עד 5 ו־22 עד 23: המחלקה User היא TypedDict: מילון עם צורה ידועה, name כ-str ו-age כ-int. בודק מסמן user[\"age\"] + \"x\" או מפתח חסר, למרות שבזמן ריצה user הוא פשוט מילון רגיל." },
      { en: "Lines 7-8, 15-16, 18-20 and 24: Drawable is a Protocol with one method, draw. render accepts any object with a matching draw, so Circle qualifies without inheriting from Drawable; the checker verifies the shape, the runtime does not care.", he: "שורות 7 עד 8, 15 עד 16, 18 עד 20 ו־24: המחלקה Drawable היא Protocol עם מתודה אחת, draw. הפונקציה render מקבלת כל אובייקט עם draw מתאים, אז Circle מתאים בלי לרשת מ-Drawable; הבודק מאמת את הצורה, זמן הריצה לא מתעניין." },
      { en: "Lines 10, 12-13 and 23: T = TypeVar(\"T\") makes first generic: first([10, 20]) returns int, first([\"a\"]) returns str, and the checker tracks that relationship. Without TypeVar you would annotate the return as object and lose all useful checking.", he: "שורות 10, 12 עד 13 ו־23: השורה T = TypeVar(\"T\") הופכת את first לגנרית: first([10, 20]) מחזיר int, first([\"a\"]) מחזיר str, והבודק עוקב אחרי הקשר הזה. בלי TypeVar הייתם מסמנים את ההחזרה כ-object ומאבדים כל בדיקה שימושית." },
      { en: "Lines 12-13 and 23: The return annotation T | None admits the empty case honestly: first([]) returns None. Callers are then forced by the checker to handle None before using the value, preventing a whole class of crashes.", he: "שורות 12 עד 13 ו־23: הערת ההחזרה T | None מודה במקרה הריק בכנות: first([]) מחזיר None. קוראים אז מוכרחים על ידי הבודק לטפל ב-None לפני השימוש בערך, ומונעים מחלקה שלמה של קריסות." },
      { en: "Lines 1-24: None of these annotations change runtime behavior or validate data. Their value appears when mypy or pyright runs in your editor and CI, catching mismatches before the code ever executes.", he: "שורות 1 עד 24: אף אחת מהערות הטיפוס האלה לא משנה התנהגות זמן ריצה או מאמתת נתונים. הערך שלהן מופיע כש-mypy או pyright רצים בעורך וב-CI שלכם, ותופסים אי-התאמות לפני שהקוד בכלל מתבצע." },
    ],
    exercise: {
      en: "Add full type hints to a small module of yours and run mypy on it. Fix every error without using Any.",
      he: "הוסיפו רמזי טיפוס מלאים למודול קטן שלכם והריצו עליו mypy. תקנו כל שגיאה בלי להשתמש ב-Any."
    }
  },
  {
    id: "py-collections",
    title: { en: "collections and data structures", he: "collections ומבני נתונים" },
    level: "intermediate",
    description: {
      en: "Choosing the right structure is half of performance: Counter for counting, defaultdict to skip key checks, deque for fast ends, heapq for priority queues, and set operations for membership. Know the cost: list membership is O(n), set and dict lookup is O(1).",
      he: "בחירת המבנה הנכון היא חצי מהביצועים: Counter לספירה, defaultdict לדילוג על בדיקות מפתח, deque לקצוות מהירים, heapq לתורי עדיפות, ופעולות קבוצה לחברות. דעו את העלות: חברות ברשימה היא O(n), חיפוש בקבוצה ובמילון הוא O(1)."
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
      { en: "Lines 4-5: Counter(words) counts occurrences in one pass and returns a dict-like object. most_common(2) sorts by count descending, giving the with 3 first; ties keep the order first seen, which is why quick appears second.", he: "שורות 4 עד 5: הקריאה Counter(words) סופרת מופעים במעבר אחד ומחזירה אובייקט דמוי מילון. המתודה most_common(2) ממיינת לפי ספירה יורדת, ונותנת the עם 3 ראשון; שוויונות שומרים על סדר ההופעה הראשונה, ולכן quick מופיע שני." },
      { en: "Lines 7-9: defaultdict(list) creates a missing value by calling list() automatically, so groups[len(w)].append(w) works without an if key not in groups check. The factory runs only on first access per key.", he: "שורות 7 עד 9: הקריאה defaultdict(list) יוצרת ערך חסר בקריאה אוטומטית ל-list(), כך ש-groups[len(w)].append(w) עובד בלי בדיקת if key not in groups. המפעל רץ רק בגישה הראשונה לכל מפתח." },
      { en: "Line 10: Converting with dict(groups) for printing drops the defaultdict behavior, which is good practice before handing data to other code, so later lookups do not silently create keys.", he: "שורה 10: ההמרה עם dict(groups) להדפסה משילה את התנהגות ה-defaultdict, וזו פרקטיקה טובה לפני מסירת נתונים לקוד אחר, כך שחיפושים מאוחרים לא יוצרים מפתחות בשקט." },
      { en: "Lines 12-15: deque supports appendleft and popleft in O(1), while list.pop(0) shifts every element and costs O(n). That is why deque is the right queue, and the output shows start leaving first while end stays last.", he: "שורות 12 עד 15: המחלקה deque תומכת ב-appendleft וב-popleft בזמן O(1), בעוד list.pop(0) מזיז כל אלמנט ועולה O(n). לכן deque הוא התור הנכון, והפלט מראה את start יוצא ראשון בעוד end נשאר אחרון." },
      { en: "Lines 17-19: heapq.heapify rearranges the list in place into a heap, where the smallest element is always at index 0. Repeated heappop then extracts values in sorted order, each in O(log n), which is how priority queues are built.", he: "שורות 17 עד 19: הפונקציה heapq.heapify מסדרת מחדש את הרשימה במקום לערימה, שבה האלמנט הקטן ביותר תמיד באינדקס 0. חזרה על heappop אז מחלצת ערכים בסדר ממוין, כל אחד ב-O(log n), וכך בונים תורי עדיפות." },
    ],
    exercise: {
      en: "Given a list of (student, subject) pairs, group subjects by student with defaultdict, then find the student with the most subjects.",
      he: "בהינתן רשימת זוגות (תלמיד, מקצוע), קבצו מקצועות לפי תלמיד עם defaultdict, ומצאו את התלמיד עם הכי הרבה מקצועות."
    }
  },
  {
    id: "py-itertools-functools",
    title: { en: "itertools and functools", he: "itertools ו-functools" },
    level: "advanced",
    description: {
      en: "itertools builds lazy pipelines: chain, groupby, accumulate, combinations, product. functools gives lru_cache for memoization, partial for fixing arguments, and reduce. Together they replace many hand-written loops with tested building blocks.",
      he: "itertools בונה צינורות עצלים: chain, groupby, accumulate, combinations, product. functools נותן lru_cache למזכור, partial לקיבוע ארגומנטים, ו-reduce. יחד הם מחליפים לולאות ידניות רבות באבני בניין בדוקות."
    },
    code: `from itertools import accumulate, combinations, groupby
from functools import lru_cache, partial

print(list(accumulate([1, 2, 3, 4])))          # running totals
print(list(combinations("ABC", 2)))

data = [("fruit", "apple"), ("fruit", "mango"), ("veg", "carrot")]
for key, group in groupby(data, key=lambda pair: pair[0]):
    print(key, [name for _, name in group])

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))

power_of_two = partial(pow, 2)
print(power_of_two(10))`,
    output: `[1, 3, 6, 10]
[('A', 'B'), ('A', 'C'), ('B', 'C')]
fruit ['apple', 'mango']
veg ['carrot']
12586269025
1024`,
    steps: [
      { en: "Line 4: accumulate([1, 2, 3, 4]) yields running totals: 1, 1+2, 1+2+3, 1+2+3+4. It is lazy like other itertools tools, so list() is needed to see all values at once.", he: "שורה 4: הקריאה accumulate([1, 2, 3, 4]) מניבה סכומים רצים: 1, 1+2, 1+2+3, 1+2+3+4. היא עצלה כמו כלי itertools אחרים, אז list() נחוץ כדי לראות את כל הערכים בבת אחת." },
      { en: "Line 5: combinations(\"ABC\", 2) yields every unordered pair exactly once, in input order: AB, AC, BC. Its sibling permutations would also yield BA, CA and CB, because there order matters.", he: "שורה 5: הקריאה combinations(\"ABC\", 2) מניבה כל זוג לא מסודר בדיוק פעם אחת, בסדר הקלט: AB, AC, BC. האחות שלה permutations הייתה מניבה גם BA, CA ו-CB, כי שם הסדר חשוב." },
      { en: "Lines 7-9: groupby groups consecutive items with equal keys, which is why the data must be sorted by the key first. Unsorted input would produce the same key in several separate groups, a classic silent bug.", he: "שורות 7 עד 9: הפונקציה groupby מקבצת פריטים רצופים עם מפתחות שווים, ולכן הנתונים חייבים להיות ממוינים לפי המפתח קודם. קלט לא ממוין היה מייצר את אותו מפתח בכמה קבוצות נפרדות, באג שקט קלאסי." },
      { en: "Lines 8-9: The group iterator must be consumed before moving to the next key, which the list comprehension inside the loop does. Storing group objects for later would find them empty, because they share the underlying iterator.", he: "שורות 8 עד 9: האיטרטור של הקבוצה חייב להיצרך לפני מעבר למפתח הבא, מה שה-comprehension בתוך הלולאה עושה. שמירת אובייקטי קבוצה לאחר כך הייתה מוצאת אותם ריקים, כי הם חולקים את האיטרטור שמתחת." },
      { en: "Lines 11-13 and 15: @lru_cache memoizes fib by argument, turning exponential recursion into 51 computations, so fib(50) returns instantly. maxsize=None means the cache never evicts; with a limit, least recently used entries drop out.", he: "שורות 11 עד 13 ו־15: הדקורטור @lru_cache שומר את fib בזיכרון לפי ארגומנט, והופך רקורסיה מעריכית ל-51 חישובים, כך ש-fib(50) חוזר מיד. הערך maxsize=None אומר שהמטמון לעולם לא מפנה; עם גבול, רשומות שנעשה בהן הכי פחות שימוש לאחרונה נופלות." },
      { en: "Lines 17-18: partial(pow, 2) fixes the first argument of pow, creating a new one-argument function power_of_two. power_of_two(10) is pow(2, 10), which prints 1024; partial shines when an API expects a callback with fewer arguments.", he: "שורות 17 עד 18: הקריאה partial(pow, 2) מקבעת את הארגומנט הראשון של pow, ויוצרת פונקציה חדשה עם ארגומנט אחד power_of_two. הביטוי power_of_two(10) הוא pow(2, 10), שמדפיס 1024; partial זורח כש-API מצפה ל-callback עם פחות ארגומנטים." },
    ],
    exercise: {
      en: "Use itertools.product to generate all 3-letter codes from 'AB' and groupby to group a sorted list of names by first letter.",
      he: "השתמשו ב-itertools.product כדי לייצר את כל הקודים בני 3 האותיות מ-'AB', וב-groupby כדי לקבץ רשימת שמות ממוינת לפי אות ראשונה."
    }
  },
  {
    id: "py-asyncio",
    title: { en: "async/await with asyncio", he: "async/await עם asyncio" },
    level: "advanced",
    description: {
      en: "asyncio runs many I/O-bound tasks on one thread by switching at await points. asyncio.gather runs coroutines concurrently, wait_for adds timeouts, and TaskGroup (3.11+) manages structured concurrency. Never call blocking code inside a coroutine, it freezes the whole loop.",
      he: "asyncio מריץ משימות רבות התלויות בקלט/פלט בחוט אחד, על ידי מעבר בנקודות await. asyncio.gather מריץ קורוטינות במקביל, wait_for מוסיף פסק זמן, ו-TaskGroup (מ-3.11) מנהל מקביליות מובנית. לעולם אל תקראו לקוד חוסם בתוך קורוטינה, זה מקפיא את כל הלולאה."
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
      { en: "Lines 4-6 and 11: async def fetch defines a coroutine function: calling fetch(\"a\", 0.3) creates a coroutine object but runs nothing until it is awaited or scheduled. That laziness surprises beginners coming from regular functions.", he: "שורות 4 עד 6 ו־11: ההגדרה async def fetch מגדירה פונקציית קורוטינה: קריאה ל-fetch(\"a\", 0.3) יוצרת אובייקט קורוטינה אבל לא מריצה כלום עד שממתינים לה או מתזמנים אותה. העצלות הזו מפתיעה מתחילים שבאים מפונקציות רגילות." },
      { en: "Line 5: await asyncio.sleep(delay) suspends this coroutine and returns control to the event loop, which runs other ready tasks. It simulates network IO: waiting without holding the thread.", he: "שורה 5: השורה await asyncio.sleep(delay) משהה את הקורוטינה הזו ומחזירה שליטה ללולאת האירועים, שמריצה משימות מוכנות אחרות. היא מדמה קלט ופלט רשת: המתנה בלי להחזיק את ה-thread." },
      { en: "Lines 10-15: asyncio.gather schedules all three fetches concurrently and returns their results in argument order, a, b, c, even though c finishes first. Completion order and result order are deliberately different things.", he: "שורות 10 עד 15: הפונקציה asyncio.gather מתזמנת את שלוש השליפות במקביל ומחזירה את התוצאות שלהן בסדר הארגומנטים, a, b, c, למרות ש-c מסיים ראשון. סדר סיום וסדר תוצאות הם בכוונה דברים שונים." },
      { en: "Lines 9, 11-13 and 16: Total elapsed time is about 0.30s, the longest single delay, not the 0.60s sum. The waits overlapped on one thread; no parallelism happened, just efficient switching at await points.", he: "שורות 9, 11 עד 13 ו־16: הזמן הכולל שחלף הוא בערך 0.30 שניות, ההשהיה הבודדת הארוכה ביותר, לא הסכום 0.60. ההמתנות חפפו על thread אחד; לא קרתה מקביליות, רק החלפה יעילה בנקודות await." },
      { en: "Line 18: asyncio.run(main()) creates the event loop, runs main until it completes, then closes the loop and cleans up. It is the standard entry point, called once from synchronous code.", he: "שורה 18: הקריאה asyncio.run(main()) יוצרת את לולאת האירועים, מריצה את main עד שהיא מסתיימת, ואז סוגרת את הלולאה ומנקה. זו נקודת הכניסה הסטנדרטית, שנקראת פעם אחת מקוד סינכרוני." },
      { en: "Lines 1-18: time.sleep inside a coroutine would block the whole loop, freezing every task, because the thread cannot switch while sleeping synchronously. Blocking calls belong in run_in_executor or a thread.", he: "שורות 1 עד 18: הקריאה time.sleep בתוך קורוטינה הייתה חוסמת את כל הלולאה, ומקפיאה כל משימה, כי ה-thread לא יכול להחליף בזמן שינה סינכרונית. קריאות חוסמות שייכות ל-run_in_executor או ל-thread." },
    ],
    exercise: {
      en: "Fetch three URLs concurrently with an async HTTP client (httpx or aiohttp) and a 5 second timeout per request, collecting successes and failures separately.",
      he: "שלפו שלוש כתובות במקביל עם לקוח HTTP אסינכרוני (httpx או aiohttp) ופסק זמן של 5 שניות לבקשה, ואספו הצלחות וכישלונות בנפרד."
    }
  },
  {
    id: "py-pytest",
    title: { en: "Testing with pytest", he: "בדיקות עם pytest" },
    level: "intermediate",
    description: {
      en: "Tests are executable documentation. pytest discovers test_ functions, plain assert gives rich failure output, parametrize runs one test over many cases, and fixtures set up shared state. Aim to test behavior and edge cases, not implementation details.",
      he: "בדיקות הן תיעוד שניתן להריץ. pytest מגלה פונקציות test_, assert רגיל נותן פלט כישלון עשיר, parametrize מריץ בדיקה אחת על מקרים רבים, ו-fixtures מכינים מצב משותף. שאפו לבדוק התנהגות ומקרי קצה, לא פרטי מימוש."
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
      { en: "Lines 2-6: count_words lowercases and splits the text, then counts with counts.get(word, 0) + 1, which returns 0 for a new word instead of raising KeyError. The function is pure: same input, same output, no side effects, which makes it trivial to test.", he: "שורות 2 עד 6: הפונקציה count_words מורידה לאותיות קטנות ומפצלת את הטקסט, ואז סופרת עם counts.get(word, 0) + 1, שמחזיר 0 למילה חדשה במקום לזרוק KeyError. הפונקציה טהורה: אותו קלט, אותו פלט, בלי תופעות לוואי, מה שהופך אותה לטריוויאלית לבדיקה." },
      { en: "Lines 8, 12, 15 and 22: pytest discovers functions whose names start with test_ in files named test_*.py. No registration or base class is needed; plain functions with plain assert are the whole framework surface here.", he: "שורות 8, 12, 15 ו־22: הכלי pytest מגלה פונקציות ששמן מתחיל ב-test_ בקבצים בשם test_*.py. לא צריך רישום או מחלקת בסיס; פונקציות רגילות עם assert רגיל הן כל ממשק הפריימוורק כאן." },
      { en: "Lines 12-16: test_counts_repeats checks the core behavior, and test_empty_text checks the edge case. Empty input is where off-by-one and crash bugs hide, so it earns its own test even though it looks trivial.", he: "שורות 12 עד 16: הבדיקה test_counts_repeats בודקת את ההתנהגות המרכזית, ו-test_empty_text בודקת את מקרה הקצה. קלט ריק הוא המקום שבו באגי off-by-one וקריסות מסתתרים, אז הוא מרוויח בדיקה משלו למרות שהוא נראה טריוויאלי." },
      { en: "Lines 18-23: @pytest.mark.parametrize runs test_cases once per tuple, injecting text and expected as arguments. Two tuples plus the two standalone tests make the four dots in the output: 4 passed.", he: "שורות 18 עד 23: הדקורטור @pytest.mark.parametrize מריץ את test_cases פעם אחת לכל טאפל, ומזריק text ו-expected כארגומנטים. שני טאפלים ועוד שתי הבדיקות העצמאיות עושים את ארבע הנקודות בפלט: 4 עברו." },
      { en: "Lines 19 and 22-23: The parametrize case \"Hello hello\" expecting {\"hello\": 2} verifies case-insensitivity, a behavior a reader might otherwise break while refactoring. Tests like this are executable documentation of intent.", he: "שורות 19 ו־22 עד 23: מקרה ה-parametrize של \"Hello hello\" עם ציפייה {\"hello\": 2} מאמת אי-רגישות לאותיות, התנהגות שקורא עלול אחרת לשבור בזמן שכתוב. בדיקות כאלה הן תיעוד ניתן להרצה של כוונה." },
      { en: "Lines 13, 16 and 23: When an assert fails, pytest rewrites it to show both sides of the comparison, so you see the actual dict next to the expected one. That rich output is why plain assert beats unittest-style assertEqual here.", he: "שורות 13, 16 ו־23: כש-assert נכשל, pytest משכתב אותו כדי להראות את שני צדי ההשוואה, כך שרואים את המילון בפועל ליד הצפוי. הפלט העשיר הזה הוא הסיבה ש-assert רגיל מנצח assertEqual בסגנון unittest כאן." },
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
      en: "Measure before optimizing: timeit for micro-benchmarks, cProfile to find hot spots, and tracemalloc for memory. The usual wins are algorithmic (set instead of list lookup), avoiding work in loops, and using built-ins written in C like sum, join and sorted with a key.",
      he: "מדדו לפני שממטבים: timeit למדידות קטנות, cProfile למציאת נקודות חמות, ו-tracemalloc לזיכרון. הניצחונות הרגילים הם אלגוריתמיים (קבוצה במקום חיפוש ברשימה), הימנעות מעבודה בלולאות, ושימוש בפונקציות מובנות הכתובות ב-C כמו sum, join ו-sorted עם key."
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
      { en: "Lines 3 and 7-8: setup builds a list of 10000 numbers and 100 targets once, outside the timed code. timeit runs setup separately so preparation time never pollutes the measurement.", he: "שורות 3 ו־7 עד 8: המחרוזת setup בונה רשימה של 10000 מספרים ו-100 יעדים פעם אחת, מחוץ לקוד הנמדד. הפונקציה timeit מריצה את setup בנפרד כך שזמן הכנה לעולם לא מזהם את המדידה." },
      { en: "Lines 3-4: t in data on a list scans element by element, O(n) per lookup, so 100 targets scan up to a million comparisons per run. The comprehension itself is fine; the data structure is the problem.", he: "שורות 3 עד 4: הביטוי t in data על רשימה סורק אלמנט אחר אלמנט, O(n) לכל חיפוש, אז 100 יעדים סורקים עד מיליון השוואות בכל הרצה. ה-comprehension עצמו בסדר; מבנה הנתונים הוא הבעיה." },
      { en: "Line 5: Converting to set(data) costs one O(n) pass, then each membership test is O(1) average via hashing. The measured gap, roughly ten times faster here, grows with data size.", he: "שורה 5: ההמרה ל-set(data) עולה מעבר O(n) אחד, ואז כל בדיקת חברות היא O(1) בממוצע דרך גיבוב. הפער הנמדד, בערך פי עשרה מהיר יותר כאן, גדל עם גודל הנתונים." },
      { en: "Line 7: timeit.timeit(slow, setup, number=50) runs the snippet 50 times and returns total seconds; round(..., 4) keeps the print readable. Repeating many times averages out timer noise and one-off hiccups.", he: "שורה 7: הקריאה timeit.timeit(slow, setup, number=50) מריצה את הקטע 50 פעמים ומחזירה סך שניות; round(..., 4) שומר על הדפסה קריאה. חזרה פעמים רבות ממצעת רעש טיימר ותקלות חד-פעמיות." },
      { en: "Lines 11-12: The lambda passed to timeit for join shows the other calling style: a callable instead of code strings. \" \".join(words) builds the string in one allocation, while += in a loop can copy the growing string repeatedly.", he: "שורות 11 עד 12: ה-lambda שמועברת ל-timeit עבור join מראה את סגנון הקריאה השני: callable במקום מחרוזות קוד. הביטוי \" \".join(words) בונה את המחרוזת בהקצאה אחת, בעוד += בלולאה עלול להעתיק את המחרוזת הגדלה שוב ושוב." },
      { en: "Lines 7-8 and 12: Exact seconds differ per machine, so compare ratios, not absolutes, and re-measure after every change. A change that does not move the number was not an optimization, whatever it felt like.", he: "שורות 7 עד 8 ו־12: שניות מדויקות שונות בכל מחשב, אז השוו יחסים, לא ערכים מוחלטים, ומדדו מחדש אחרי כל שינוי. שינוי שלא מזיז את המספר לא היה מיטוב, לא משנה איך הוא הרגיש." },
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
      en: "A professional layout separates source (src/), tests and configuration. pyproject.toml declares metadata, dependencies and tool settings in one place, a virtual environment isolates them, and pip install -e . makes your package importable while you develop. Pin tools like ruff and mypy in the same file.",
      he: "מבנה מקצועי מפריד בין קוד מקור (src/), בדיקות והגדרות. pyproject.toml מצהיר מטא-נתונים, תלויות והגדרות כלים במקום אחד, סביבה וירטואלית מבודדת אותן, ו-pip install -e . הופך את החבילה לניתנת לייבוא בזמן פיתוח. קבעו כלים כמו ruff ו-mypy באותו קובץ."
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
      { en: "Lines 1-11: The layout separates src/mypackage (importable code) from tests and configuration. The src layout prevents accidental imports of the local folder, so tests run against the installed package, catching packaging mistakes early.", he: "שורות 1 עד 11: המבנה מפריד את src/mypackage (קוד ניתן לייבוא) מבדיקות והגדרות. מבנה src מונע ייבוא מקרי של התיקייה המקומית, כך שבדיקות רצות מול החבילה המותקנת, ותופסות טעויות אריזה מוקדם." },
      { en: "Lines 7 and 9: __init__.py marks the folder as a package and can expose a public API. __main__.py is what runs for python -m mypackage, giving the package a command-line face without a separate script file.", he: "שורות 7 ו־9: הקובץ __init__.py מסמן את התיקייה כחבילה ויכול לחשוף API ציבורי. הקובץ __main__.py הוא מה שרץ עבור python -m mypackage, ונותן לחבילה פנים של שורת פקודה בלי קובץ סקריפט נפרד." },
      { en: "Lines 14-16: [build-system] tells pip which backend builds the package, here hatchling. Without it pip guesses, and guesses break; declaring it makes builds reproducible on any machine.", he: "שורות 14 עד 16: הסעיף [build-system] אומר ל-pip איזה backend בונה את החבילה, כאן hatchling. בלעדיו pip מנחש, וניחושים נשברים; הצהרה עליו הופכת בנייות לניתנות לשחזור בכל מחשב." },
      { en: "Lines 18-22: [project] holds name, version, requires-python and runtime dependencies with version floors like httpx>=0.27. This metadata is what PyPI displays and what pip resolves when someone installs your package.", he: "שורות 18 עד 22: הסעיף [project] מחזיק שם, גרסה, requires-python ותלויות זמן ריצה עם רצפות גרסה כמו httpx>=0.27. המטא-נתונים האלה הם מה ש-PyPI מציג ומה ש-pip פותר כשמישהו מתקין את החבילה שלכם." },
      { en: "Lines 24-25 and 32: Optional dev dependencies keep pytest, mypy and ruff out of end-user installs while one command, pip install -e \".[dev]\", sets up a contributor. The -e editable flag links the install to your source, so edits apply without reinstalling.", he: "שורות 24 עד 25 ו־32: תלויות dev אופציונליות שומרות את pytest, mypy ו-ruff מחוץ להתקנות משתמשי קצה, בעוד פקודה אחת, pip install -e \".[dev]\", מכינה תורם. הדגל -e editable מקשר את ההתקנה למקור שלכם, כך שעריכות חלות בלי התקנה מחדש." },
      { en: "Lines 27-28: [project.scripts] maps the command mypackage to the function mypackage.core:main. After installation that command exists on PATH like any system tool, which is how CLIs are shipped in Python.", he: "שורות 27 עד 28: הסעיף [project.scripts] ממפה את הפקודה mypackage לפונקציה mypackage.core:main. אחרי התקנה הפקודה הזו קיימת ב-PATH כמו כל כלי מערכת, וכך כלי CLI נשלחים ב-Python." },
      { en: "Lines 30-33: The daily loop at the bottom, venv, editable install, then pytest and mypy and ruff, is the quality gate. Running all three before committing catches behavior, type and style problems while they are cheap.", he: "שורות 30 עד 33: לולאת היומיום בתחתית, venv, התקנה editable, ואז pytest ו-mypy ו-ruff, היא שער האיכות. הרצת שלושתם לפני commit תופסת בעיות התנהגות, טיפוסים וסגנון בזמן שהן זולות." },
    ],
    exercise: {
      en: "Turn one of your scripts into a package: src layout, pyproject.toml, a console entry point, and at least three tests. Install it editable and run it from another directory.",
      he: "הפכו אחד מהסקריפטים שלכם לחבילה: מבנה src, קובץ pyproject.toml, נקודת כניסה לקונסול, ולפחות שלוש בדיקות. התקינו במצב editable והריצו מתיקייה אחרת."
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
