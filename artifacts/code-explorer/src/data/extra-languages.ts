import type { Language, Operation } from "./languages";

export const extraLanguages: Language[] = [
  {
    id: "c",
    name: "C",
    color: "hsl(220, 25%, 42%)",
    icon: "SiC",
    description: "A low-level, procedural language that gives direct access to memory and hardware. The foundation of operating systems and embedded software.",
    tagline: "Close to the Metal.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: "Output text and formatted values with printf",
        code: `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");

    char *name = "Alice";
    int age = 30;
    printf("Name: %s, Age: %d\\n", name, age);

    // Format specifiers control how values print
    printf("Pi = %.2f\\n", 3.14159);
    printf("A");
    printf("B\\n");
    return 0;
}`,
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14
AB`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: "Static typing with explicit sizes and no built-in string type",
        code: `#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int x = 10;
    double pi = 3.14159;
    char grade = 'A';
    bool isActive = true;
    char name[] = "C";       // string = array of chars

    const int MAX = 100;     // cannot be reassigned

    printf("%d %.5f %c\\n", x, pi, grade);
    printf("%s %d\\n", name, isActive);
    printf("sizeof(int) = %zu bytes\\n", sizeof(int));
    return 0;
}`,
        output: `10 3.14159 A
C 1
sizeof(int) = 4 bytes`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: "Counted loops and iterating over arrays by index",
        code: `#include <stdio.h>

int main(void) {
    for (int i = 0; i < 4; i++) {
        printf("%d ", i);
    }
    printf("\\n");

    const char *colors[] = {"red", "green", "blue"};
    int count = sizeof(colors) / sizeof(colors[0]);

    for (int i = 0; i < count; i++) {
        printf("%s\\n", colors[i]);
    }
    return 0;
}`,
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: "Execute block while condition is true",
        code: `#include <stdio.h>

int main(void) {
    int i = 1, total = 0;
    while (i <= 5) {
        total += i;
        i++;
    }
    printf("Sum 1-5 = %d\\n", total);
    return 0;
}`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: "Functions with declared return and parameter types",
        code: `#include <stdio.h>

// Prototype: declares the function before use
int power(int base, int exp);

void greet(const char *name) {
    printf("Hello, %s!\\n", name);
}

int power(int base, int exp) {
    int result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    greet("Alice");
    printf("%d\\n", power(2, 10));
    return 0;
}`,
        output: `Hello, Alice!
1024`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: "if/else chains, the ternary operator, and switch",
        code: `#include <stdio.h>

int main(void) {
    int score = 75;
    const char *grade;

    if (score >= 90)      grade = "A";
    else if (score >= 80) grade = "B";
    else if (score >= 70) grade = "C";
    else                  grade = "F";

    printf("Grade: %s\\n", grade);
    printf("%s\\n", score >= 70 ? "Pass" : "Fail");

    int day = 1;
    switch (day) {
        case 0:
        case 6:
            printf("Weekend\\n");
            break;
        default:
            printf("Weekday\\n");
    }
    return 0;
}`,
        output: `Grade: C
Pass
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays",
        description: "Fixed-size arrays with manual length tracking",
        code: `#include <stdio.h>

int main(void) {
    int nums[] = {3, 1, 4, 1, 5};
    int length = sizeof(nums) / sizeof(nums[0]);

    nums[0] = 30;   // modify by index

    int sum = 0;
    for (int i = 0; i < length; i++) {
        printf("%d ", nums[i]);
        sum += nums[i];
    }
    printf("\\nLength: %d, Sum: %d\\n", length, sum);
    return 0;
}`,
        output: `30 1 4 1 5 
Length: 5, Sum: 41`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: "Strings are char arrays, handled with string.h functions",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[32] = "Hello, ";
    strcat(s, "World!");          // append
    printf("%s\\n", s);
    printf("Length: %zu\\n", strlen(s));

    char copy[32];
    strcpy(copy, s);              // copy into another buffer
    printf("Equal: %d\\n", strcmp(s, copy) == 0);
    printf("First char: %c\\n", s[0]);
    return 0;
}`,
        output: `Hello, World!
Length: 13
Equal: 1
First char: H`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Structs",
        description: "C has no classes; structs group data and functions act on them",
        code: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    char sound[16];
} Animal;

void speak(const Animal *a) {
    printf("%s says %s!\\n", a->name, a->sound);
}

int main(void) {
    Animal dog;
    strcpy(dog.name, "Rex");
    strcpy(dog.sound, "Woof");

    Animal cat = {"Whiskers", "Meow"};

    speak(&dog);   // pass by pointer with &
    speak(&cat);
    return 0;
}`,
        output: `Rex says Woof!
Whiskers says Meow!`
      },
      {
        id: "advanced-memory",
        category: "Advanced",
        name: "Pointers & Dynamic Memory",
        description: "Allocate memory at runtime with malloc and release it with free",
        code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int x = 42;
    int *ptr = &x;               // ptr holds the address of x
    printf("Value: %d\\n", *ptr);
    *ptr = 100;                  // change x through the pointer
    printf("x is now: %d\\n", x);

    // Dynamic array, sized at runtime
    int n = 4;
    int *arr = malloc(n * sizeof(int));
    if (arr == NULL) return 1;   // allocation failed

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * (i + 1);
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\\n");

    free(arr);                   // every malloc needs a free
    arr = NULL;
    return 0;
}`,
        output: `Value: 42
x is now: 100
1 4 9 16`,
        steps: [
          "Line 6: int *ptr = &x stores the memory address of x in ptr",
          "Lines 7-8: *ptr dereferences the pointer, reading or writing the value at that address",
          "Line 13: malloc(n * sizeof(int)) reserves heap memory for n integers at runtime",
          "Line 14: Always check malloc for NULL, which means the allocation failed",
          "Line 20: free(arr) returns the memory; forgetting it leaks memory for the life of the program"
        ]
      },
      {
        id: "input-basic",
        category: "Input",
        name: "User Input",
        description: "Read typed input with scanf and whole lines with fgets",
        code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    int age;

    printf("Your name: ");
    fgets(name, sizeof(name), stdin);
    name[strcspn(name, "\\n")] = '\\0';  // strip trailing newline

    printf("Your age: ");
    if (scanf("%d", &age) != 1) {
        printf("That is not a number.\\n");
        return 1;
    }

    printf("Hello, %s! Next year you will be %d.\\n", name, age + 1);
    return 0;
}`,
        output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
      },
      {
        id: "files-read-write",
        category: "Files",
        name: "Read & Write Files",
        description: "Open files with fopen, write with fprintf, read with fgets",
        code: `#include <stdio.h>

int main(void) {
    FILE *out = fopen("notes.txt", "w");
    if (out == NULL) {
        perror("Could not open file");
        return 1;
    }
    fprintf(out, "First line\\nSecond line\\n");
    fclose(out);

    FILE *in = fopen("notes.txt", "r");
    if (in == NULL) {
        perror("Could not open file");
        return 1;
    }
    char line[128];
    while (fgets(line, sizeof(line), in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
    return 0;
}`,
        output: `First line
Second line`
      },
      {
        id: "errors-try",
        category: "Error Handling",
        name: "Error Codes & errno",
        description: "C has no exceptions; functions report errors through return values",
        code: `#include <stdio.h>
#include <errno.h>
#include <string.h>

// Returns -1 on error, like many C library functions
int divide(int a, int b, int *result) {
    if (b == 0) return -1;
    *result = a / b;
    return 0;
}

int main(void) {
    int result;
    if (divide(10, 0, &result) != 0) {
        printf("Error: division by zero\\n");
    }

    FILE *f = fopen("missing.txt", "r");
    if (f == NULL) {
        // errno holds the reason, strerror turns it into text
        printf("fopen failed: %s\\n", strerror(errno));
    }
    return 0;
}`,
        output: `Error: division by zero
fopen failed: No such file or directory`
      },
      {
        id: "sort-search",
        category: "Sorting & Searching",
        name: "Sorting & Searching",
        description: "qsort and bsearch from the standard library",
        code: `#include <stdio.h>
#include <stdlib.h>

// Comparator: negative if a < b, positive if a > b
int compareInts(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int nums[] = {3, 1, 4, 1, 5, 9, 2, 6};
    int n = sizeof(nums) / sizeof(nums[0]);

    qsort(nums, n, sizeof(int), compareInts);
    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");

    int key = 5;
    int *found = bsearch(&key, nums, n, sizeof(int), compareInts);
    printf("Found %d at index %ld\\n", key, found - nums);
    return 0;
}`,
        output: `1 1 2 3 4 5 6 9 
Found 5 at index 5`
      }
    ]
  },
  {
    id: "csharp",
    name: "C#",
    color: "hsl(262, 55%, 48%)",
    icon: "SiSharp",
    description: "A modern, statically-typed language from Microsoft, used for web apps, games with Unity, and desktop software on .NET.",
    tagline: "Modern. Typed. Productive.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: "Console output with string interpolation",
        code: `// Basic print
Console.WriteLine("Hello, World!");

// String interpolation with $
string name = "Alice";
int age = 30;
Console.WriteLine($"Name: {name}, Age: {age}");

// Formatting numbers
double pi = 3.14159;
Console.WriteLine($"Pi = {pi:F2}");

// Write without a newline
Console.Write("A");
Console.WriteLine("B");`,
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14
AB`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: "Static typing with var type inference",
        code: `// Explicit types
int x = 10;
double pi = 3.14159;
bool isActive = true;
string name = "C#";

// var: compiler infers the type
var count = 42;
var greeting = "Hello";

// const: compile-time constant
const int Max = 100;

// Nullable value type
int? maybe = null;

Console.WriteLine($"{x} {pi}");
Console.WriteLine(isActive);
Console.WriteLine($"{count} {greeting}");
Console.WriteLine(maybe ?? 0);`,
        output: `10 3.14159
True
42 Hello
0`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: "Classic for and foreach over collections",
        code: `// Classic for
for (int i = 0; i < 4; i++)
{
    Console.Write(i + " ");
}
Console.WriteLine();

// foreach iterates values directly
string[] colors = { "red", "green", "blue" };
foreach (string color in colors)
{
    Console.WriteLine(color);
}`,
        output: `0 1 2 3 
red
green
blue`
      },
      {
        id: "loop-while",
        category: "Loops",
        name: "While Loop",
        description: "Execute block while condition is true",
        code: `int i = 1, total = 0;
while (i <= 5)
{
    total += i;
    i++;
}
Console.WriteLine($"Sum 1-5 = {total}");`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Methods",
        description: "Methods, default parameters, and lambda expressions",
        code: `static string Greet(string name) => $"Hello, {name}!";

static int Power(int baseNum, int exp = 2)
{
    int result = 1;
    for (int i = 0; i < exp; i++) result *= baseNum;
    return result;
}

// Lambda stored in a Func delegate
Func<int, int> square = x => x * x;

Console.WriteLine(Greet("Alice"));
Console.WriteLine(Power(3));
Console.WriteLine(Power(2, 10));
Console.WriteLine(square(7));`,
        output: `Hello, Alice!
9
1024
49`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: "if/else, ternary, and switch expressions",
        code: `int score = 75;
string grade;

if (score >= 90)      grade = "A";
else if (score >= 80) grade = "B";
else if (score >= 70) grade = "C";
else                  grade = "F";

Console.WriteLine($"Grade: {grade}");
Console.WriteLine(score >= 70 ? "Pass" : "Fail");

// Switch expression
string day = "Mon";
string type = day switch
{
    "Sat" or "Sun" => "Weekend",
    _ => "Weekday"
};
Console.WriteLine(type);`,
        output: `Grade: C
Pass
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & Lists",
        description: "Fixed arrays and the dynamic List<T> collection",
        code: `// Fixed-size array
int[] nums = { 3, 1, 4, 1, 5 };
Array.Sort(nums);
Console.WriteLine(string.Join(", ", nums));

// List<T> grows as needed
var fruits = new List<string> { "apple", "banana", "cherry" };
fruits.Add("date");
fruits.Remove("apple");

Console.WriteLine(string.Join(", ", fruits));
Console.WriteLine($"Count: {fruits.Count}");
Console.WriteLine($"First: {fruits[0]}, Last: {fruits[^1]}");`,
        output: `1, 1, 3, 4, 5
banana, cherry, date
Count: 3
First: banana, Last: date`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: "Rich string methods and interpolation",
        code: `string s = "Hello, World!";

Console.WriteLine(s.ToUpper());
Console.WriteLine(s.Contains("World"));
Console.WriteLine(s.Replace("World", "C#"));
Console.WriteLine(s.Length);
Console.WriteLine(s.Substring(0, 5));
Console.WriteLine(string.Join("-", s.Split(", ")));`,
        output: `HELLO, WORLD!
True
Hello, C#!
13
Hello
Hello-World!`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: "Full OOP with properties, inheritance, and polymorphism",
        code: `public class Animal
{
    public string Name { get; }
    protected string Sound { get; }

    public Animal(string name, string sound)
    {
        Name = name;
        Sound = sound;
    }

    public virtual string Speak() => $"{Name} says {Sound}!";
}

public class Dog : Animal
{
    public Dog(string name) : base(name, "Woof") { }

    public string Fetch() => $"{Name} fetches the ball!";
}

public class Program
{
    public static void Main()
    {
        var dog = new Dog("Rex");
        Console.WriteLine(dog.Speak());
        Console.WriteLine(dog.Fetch());
    }
}`,
        output: `Rex says Woof!
Rex fetches the ball!`
      },
      {
        id: "advanced-linq",
        category: "Advanced",
        name: "LINQ Queries",
        description: "Query collections with a declarative, SQL-like syntax",
        code: `var numbers = new List<int> { 3, 1, 4, 1, 5, 9, 2, 6 };

// Method syntax: filter, transform, aggregate
int sum = numbers.Where(n => n > 3).Sum();
Console.WriteLine($"Sum of n>3: {sum}");

var evens = numbers.Where(n => n % 2 == 0).ToList();
Console.WriteLine($"Evens: {string.Join(", ", evens)}");

// Query syntax, grouped by parity
var groups = from n in numbers
             group n by n % 2 == 0 into g
             select new { Even = g.Key, Count = g.Count() };

foreach (var g in groups)
{
    Console.WriteLine($"Even={g.Even}: {g.Count} numbers");
}

Console.WriteLine($"Max: {numbers.Max()}");`,
        output: `Sum of n>3: 24
Evens: 4, 2, 6
Even=False: 5 numbers
Even=True: 3 numbers
Max: 9`,
        steps: [
          "Line 4: Where(n => n > 3) keeps only elements matching the lambda predicate",
          "Line 4: Sum() aggregates the filtered sequence into a single value",
          "Line 7: ToList() runs the query and materializes the results into a List",
          "Line 12: group n by ... into g splits the sequence into groups by a key",
          "Lines 1-20: LINQ works the same over arrays, lists, databases, and XML"
        ]
      },
      {
        id: "input-basic",
        category: "Input",
        name: "User Input",
        description: "Read lines from the console and parse them safely",
        code: `Console.Write("Your name: ");
string name = Console.ReadLine() ?? "Guest";

Console.Write("Your age: ");
string ageText = Console.ReadLine() ?? "";

// TryParse reports failure instead of throwing
if (int.TryParse(ageText, out int age))
{
    Console.WriteLine($"Hello, {name}! Next year you will be {age + 1}.");
}
else
{
    Console.WriteLine("That is not a number.");
}`,
        output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
      },
      {
        id: "files-read-write",
        category: "Files",
        name: "Read & Write Files",
        description: "One-line file helpers from System.IO",
        code: `string path = "notes.txt";

// Write, then append
File.WriteAllText(path, "First line\\n");
File.AppendAllText(path, "Second line\\n");

// Read the whole file at once
string content = File.ReadAllText(path);
Console.Write(content);

// Or line by line
foreach (string line in File.ReadAllLines(path))
{
    Console.WriteLine($"Line: {line}");
}

Console.WriteLine($"Exists: {File.Exists(path)}");`,
        output: `First line
Second line
Line: First line
Line: Second line
Exists: True`
      },
      {
        id: "errors-try",
        category: "Error Handling",
        name: "Try / Catch / Finally",
        description: "Handle exceptions and always run cleanup code",
        code: `static int Divide(int a, int b)
{
    if (b == 0)
        throw new ArgumentException("Cannot divide by zero");
    return a / b;
}

try
{
    Console.WriteLine(Divide(10, 2));
    Console.WriteLine(Divide(10, 0));
}
catch (ArgumentException ex)
{
    Console.WriteLine($"Error: {ex.Message}");
}
finally
{
    Console.WriteLine("Done, cleanup runs either way.");
}`,
        output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.`
      },
      {
        id: "sort-search",
        category: "Sorting & Searching",
        name: "Sorting & Searching",
        description: "Sort lists and search them with built-in methods",
        code: `var nums = new List<int> { 3, 1, 4, 1, 5, 9, 2, 6 };

nums.Sort();
Console.WriteLine(string.Join(", ", nums));

// Sort descending with a comparison lambda
nums.Sort((a, b) => b.CompareTo(a));
Console.WriteLine(string.Join(", ", nums));

nums.Sort();
Console.WriteLine($"Contains 5: {nums.Contains(5)}");
Console.WriteLine($"Index of 5: {nums.BinarySearch(5)}");
Console.WriteLine($"First over 4: {nums.Find(n => n > 4)}");`,
        output: `1, 1, 2, 3, 4, 5, 6, 9
9, 6, 5, 4, 3, 2, 1, 1
Contains 5: True
Index of 5: 5
First over 4: 5`
      }
    ]
  },
  {
    id: "css",
    name: "CSS",
    color: "hsl(199, 85%, 40%)",
    icon: "SiCss3",
    description: "Cascading Style Sheets, the language that controls layout, color, typography, and animation on the web.",
    tagline: "The Style of the Web",
    operations: [
      {
        id: "output-print",
        category: "Selectors & Basics",
        name: "Basic Styling",
        description: "Style elements with selectors, properties, and values",
        code: `h1 {
  color: #1572b6;
  font-size: 2rem;
  margin-bottom: 8px;
}

p {
  color: #333;
  line-height: 1.6;
}

.card {
  background: #eaf4fb;
  border: 1px solid #1572b6;
  border-radius: 12px;
  padding: 16px 20px;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}h1{color:#1572b6;font-size:2rem;margin:0 0 8px}p{color:#333;line-height:1.6}.card{background:#eaf4fb;border:1px solid #1572b6;border-radius:12px;padding:16px 20px}</style></head><body><h1>Hello, CSS!</h1><div class="card"><p>Selectors pick elements, declarations style them.</p></div></body></html>`
      },
      {
        id: "var-decl",
        category: "Variables & Functions",
        name: "CSS Variables",
        description: "Custom properties defined once and reused with var()",
        code: `:root {
  --brand: #1572b6;
  --brand-dark: #0d4d7a;
  --radius: 12px;
  --space: 16px;
}

.button {
  background: var(--brand);
  color: white;
  border-radius: var(--radius);
  padding: var(--space);
}

/* Redefining a variable restyles everything using it */
.theme-dark {
  --brand: #33a1e0;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>:root{--brand:#1572b6;--radius:12px;--space:16px}body{font-family:sans-serif;padding:20px}.button{display:inline-block;background:var(--brand);color:white;border-radius:var(--radius);padding:var(--space);border:none;font-size:16px;cursor:pointer}.theme-dark{--brand:#33a1e0;margin-top:12px}</style></head><body><button class="button">Brand button</button><br><button class="button theme-dark">Dark theme button</button></body></html>`
      },
      {
        id: "loop-for",
        category: "Animation & Transitions",
        name: "Keyframe Animations",
        description: "Repeat motion with @keyframes and animation",
        code: `@keyframes pulse {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.15); }
  100% { transform: scale(1); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.heart {
  display: inline-block;
  animation: pulse 1.2s ease-in-out infinite;
}

.spinner {
  width: 32px;
  height: 32px;
  border: 4px solid #cfe6f5;
  border-top-color: #1572b6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>@keyframes pulse{0%{transform:scale(1)}50%{transform:scale(1.15)}100%{transform:scale(1)}}@keyframes spin{to{transform:rotate(360deg)}}body{font-family:sans-serif;padding:20px;display:flex;gap:24px;align-items:center}.heart{display:inline-block;font-size:40px;color:#e0245e;animation:pulse 1.2s ease-in-out infinite}.spinner{width:32px;height:32px;border:4px solid #cfe6f5;border-top-color:#1572b6;border-radius:50%;animation:spin 0.8s linear infinite}</style></head><body><span class="heart">&#10084;</span><div class="spinner"></div></body></html>`
      },
      {
        id: "loop-while",
        category: "Animation & Transitions",
        name: "Transitions",
        description: "Animate smoothly between two states while they change",
        code: `.button {
  background: #1572b6;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  /* Animate these properties over 0.3 seconds */
  transition: background 0.3s ease, transform 0.3s ease;
}

.button:hover {
  background: #0d4d7a;
  transform: translateY(-2px);
}

.panel {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
}

.panel.open {
  max-height: 200px;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.button{background:#1572b6;color:white;padding:10px 20px;border-radius:8px;border:none;font-size:16px;cursor:pointer;transition:background 0.3s ease,transform 0.3s ease}.button:hover{background:#0d4d7a;transform:translateY(-2px)}</style></head><body><button class="button">Hover me</button></body></html>`
      },
      {
        id: "func-decl",
        category: "Variables & Functions",
        name: "CSS Functions",
        description: "Compute values with calc, clamp, min, and max",
        code: `.container {
  /* Full width minus padding on both sides */
  width: calc(100% - 32px);
  max-width: 960px;
  margin: 0 auto;
}

h1 {
  /* Fluid type: never below 1.5rem, never above 3rem */
  font-size: clamp(1.5rem, 5vw, 3rem);
}

.sidebar {
  width: min(300px, 40%);
}

.hero {
  height: max(50vh, 320px);
  background: color-mix(in srgb, #1572b6 80%, white);
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;margin:0}.container{width:calc(100% - 32px);max-width:960px;margin:0 auto;padding:16px 0}h1{font-size:clamp(1.5rem,5vw,3rem);color:#1572b6;margin:0 0 8px}.hero{height:120px;border-radius:12px;background:#3d8fc4;display:flex;align-items:center;justify-content:center;color:white}</style></head><body><div class="container"><h1>Fluid heading</h1><div class="hero">calc, clamp, min, max</div></div></body></html>`
      },
      {
        id: "cond-if",
        category: "Responsive Design",
        name: "Media & Supports Queries",
        description: "Apply styles only when a condition about the device is true",
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

/* Narrow screens get a single column */
@media (max-width: 640px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

/* Respect the user's dark mode setting */
@media (prefers-color-scheme: dark) {
  body {
    background: #121212;
    color: #f0f0f0;
  }
}

/* Only when the browser supports the feature */
@supports (backdrop-filter: blur(8px)) {
  .glass {
    backdrop-filter: blur(8px);
  }
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.grid div{background:#1572b6;color:white;border-radius:8px;padding:20px;text-align:center}@media (max-width:640px){.grid{grid-template-columns:1fr}}</style></head><body><div class="grid"><div>1</div><div>2</div><div>3</div></div><p>Resize the window: under 640px the columns stack.</p></body></html>`
      },
      {
        id: "arr-decl",
        category: "Layout: Flexbox & Grid",
        name: "Flexbox & Grid Layouts",
        description: "Arrange collections of items in rows and grids",
        code: `/* Flexbox: one-dimensional row or column */
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* Grid: two-dimensional, repeats as space allows */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.gallery img {
  width: 100%;
  border-radius: 8px;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}.toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;background:#eaf4fb;border-radius:8px;padding:10px 14px;margin-bottom:16px}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:12px}.gallery div{background:#1572b6;color:white;border-radius:8px;padding:28px 0;text-align:center}</style></head><body><div class="toolbar"><strong>Logo</strong><span>Home</span><span>About</span></div><div class="gallery"><div>A</div><div>B</div><div>C</div><div>D</div></div></body></html>`
      },
      {
        id: "str-ops",
        category: "Typography & Text",
        name: "Typography & Text",
        description: "Control how text looks, wraps, and is decorated",
        code: `h1 {
  font-family: Georgia, serif;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

p {
  font-size: 1rem;
  line-height: 1.7;
  text-align: justify;
}

/* Generated content before an element */
.quote::before {
  content: "\\201C";
  font-size: 2em;
  color: #1572b6;
}

/* Truncate long text with an ellipsis */
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px;max-width:420px}h1{font-family:Georgia,serif;letter-spacing:0.02em;text-transform:uppercase;color:#1572b6;font-size:24px}p{line-height:1.7;text-align:justify}.truncate{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#eaf4fb;padding:8px;border-radius:6px}</style></head><body><h1>Typography</h1><p>Line height and alignment decide how comfortable a paragraph feels to read.</p><div class="truncate">This very long line of text gets cut off with an ellipsis instead of wrapping</div></body></html>`
      },
      {
        id: "class-decl",
        category: "Selectors & Basics",
        name: "Selectors",
        description: "Target elements by class, id, position, and attributes",
        code: `/* Class selector: reusable, the workhorse of CSS */
.card { border: 1px solid #ddd; }

/* ID selector: one unique element */
#main-header { position: sticky; top: 0; }

/* Descendant: any link inside the nav */
nav a { text-decoration: none; }

/* Child: only direct list items */
ul.menu > li { display: inline-block; }

/* Attribute selector */
input[type="email"] { border-color: #1572b6; }

/* Pseudo-classes: state and position */
li:first-child { font-weight: bold; }
li:nth-child(even) { background: #f5f9fc; }
a:hover { color: #0d4d7a; }`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}ul.menu{list-style:none;padding:0}ul.menu>li{display:inline-block;background:#eaf4fb;border-radius:6px;padding:6px 12px;margin-right:8px}li:first-child{font-weight:bold}a{color:#1572b6;text-decoration:none}a:hover{color:#0d4d7a}</style></head><body><ul class="menu"><li>First</li><li>Second</li><li>Third</li></ul><a href="#">A styled link</a></body></html>`
      },
      {
        id: "advanced-has-container",
        category: "Responsive Design",
        name: ":has() & Container Queries",
        description: "Style parents by their children and components by their own size",
        code: `/* :has() styles a parent based on what is inside it */
.card:has(img) {
  padding: 0;
  overflow: hidden;
}

form:has(input:invalid) button[type="submit"] {
  opacity: 0.5;
  pointer-events: none;
}

/* Container queries respond to the component, not the viewport */
.sidebar {
  container-type: inline-size;
}

.widget {
  display: flex;
  flex-direction: column;
}

@container (min-width: 400px) {
  .widget {
    flex-direction: row;
    gap: 16px;
  }
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.card{border:2px solid #1572b6;border-radius:12px;padding:16px;max-width:320px}.card:has(img){padding:0;overflow:hidden}.card p{padding:0 16px 12px}img{display:block;width:100%}</style></head><body><div class="card"><img src="https://picsum.photos/320/120" alt="Random"><p>This card lost its padding because it contains an image.</p></div></body></html>`,
        steps: [
          "Line 2: .card:has(img) matches a card only when an img exists inside it",
          "Lines 7-10: form:has(input:invalid) disables submit while any field is invalid",
          "Line 14: container-type: inline-size turns .sidebar into a query container",
          "Lines 22-27: @container applies styles based on the container width, not the window",
          "Lines 1-27: Together they let components adapt to context without JavaScript"
        ]
      },
      {
        id: "input-basic",
        category: "Interaction States",
        name: "Reacting to User Input",
        description: "Pseudo-classes respond to hover, focus, and checked state",
        code: `button:hover {
  background: #0d4d7a;
}

/* Clear keyboard focus ring for accessibility */
button:focus-visible,
input:focus-visible {
  outline: 3px solid #7cc0ea;
  outline-offset: 2px;
}

input:focus {
  border-color: #1572b6;
}

/* Pure CSS toggle: checkbox state drives the label */
input[type="checkbox"] {
  accent-color: #1572b6;
}

input[type="checkbox"]:checked + label {
  text-decoration: line-through;
  color: #888;
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}button{background:#1572b6;color:white;border:none;padding:10px 20px;border-radius:8px;cursor:pointer}button:hover{background:#0d4d7a}input[type=text]{display:block;margin:14px 0;padding:8px;border:1px solid #ccc;border-radius:6px}input:focus{border-color:#1572b6;outline:none}input[type=checkbox]{accent-color:#1572b6}input[type=checkbox]:checked+label{text-decoration:line-through;color:#888}</style></head><body><button>Hover me</button><input type="text" placeholder="Click to focus"><input type="checkbox" id="done"><label for="done">Mark as done</label></body></html>`
      },
      {
        id: "errors-try",
        category: "Variables & Functions",
        name: "Fallback Values",
        description: "CSS never crashes; unsupported values fall back gracefully",
        code: `.box {
  /* Older browsers use the first line, newer ones the second */
  background: #1572b6;
  background: linear-gradient(135deg, #1572b6, #33a1e0);

  /* var() with a fallback if the variable is missing */
  color: var(--text-color, #222);
  padding: var(--box-padding, 16px);

  /* A typo is simply ignored, the rest still applies */
  widht: 200px;
  width: 200px;
}

@supports not (display: grid) {
  .gallery {
    display: flex;
    flex-wrap: wrap;
  }
}`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:20px}.box{background:#1572b6;background:linear-gradient(135deg,#1572b6,#33a1e0);color:var(--text-color,#fff);padding:var(--box-padding,16px);width:220px;border-radius:12px}</style></head><body><div class="box">Fallbacks keep this box styled everywhere.</div></body></html>`
      }
    ]
  }
];

export const extraOperationsByLanguage: Record<string, Operation[]> = {
  html: [
    {
      id: "input-basic",
      category: "Forms",
      name: "Input Types",
      description: "Built-in controls for text, dates, ranges, and more",
      code: `<form>
  <label>
    Search
    <input type="search" placeholder="Search...">
  </label>

  <label>
    Birthday
    <input type="date">
  </label>

  <label>
    Volume
    <input type="range" min="0" max="100" value="50">
  </label>

  <label>
    Favorite color
    <input type="color" value="#e34c26">
  </label>

  <label>
    Quantity
    <input type="number" min="1" max="10" value="1">
  </label>
</form>`,
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:10px 0;font-weight:600}input{display:block;margin-top:4px;padding:6px;border:1px solid #ccc;border-radius:4px}</style></head><body><form><label>Search<input type="search" placeholder="Search..."></label><label>Birthday<input type="date"></label><label>Volume<input type="range" min="0" max="100" value="50"></label><label>Favorite color<input type="color" value="#e34c26"></label><label>Quantity<input type="number" min="1" max="10" value="1"></label></form></body></html>`
    },
    {
      id: "files-read-write",
      category: "Media & Files",
      name: "File Upload & Download",
      description: "Let users pick files and download files from the page",
      code: `<!-- Pick one or more files, images only -->
<label>
  Upload photos
  <input type="file" accept="image/*" multiple>
</label>

<!-- Download a file instead of navigating to it -->
<a href="/files/report.pdf" download>
  Download the report (PDF)
</a>

<!-- The download name can differ from the real file name -->
<a href="/files/data-2025.csv" download="sales.csv">
  Download sales data
</a>`,
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin-bottom:16px;font-weight:600}input{display:block;margin-top:6px}a{display:block;margin:8px 0;color:#e34c26}</style></head><body><label>Upload photos<input type="file" accept="image/*" multiple></label><a href="#">Download the report (PDF)</a><a href="#">Download sales data</a></body></html>`
    },
    {
      id: "errors-try",
      category: "Form Validation",
      name: "Form Validation",
      description: "The browser blocks invalid submissions before any code runs",
      code: `<form>
  <!-- required: cannot be submitted empty -->
  <label>
    Name
    <input type="text" required minlength="2"
           placeholder="Your name">
  </label>

  <!-- type=email checks the address format -->
  <label>
    Email
    <input type="email" required
           placeholder="your@email.com">
  </label>

  <!-- pattern adds a custom rule, title explains it -->
  <label>
    Username (letters and spaces)
    <input type="text" pattern="[A-Za-z ]+"
           title="Letters and spaces only">
  </label>

  <label>
    Age (18 to 99)
    <input type="number" min="18" max="99" required>
  </label>

  <button type="submit">Sign up</button>
</form>`,
      htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:10px 0;font-weight:600}input{display:block;margin-top:4px;padding:6px 10px;border:1px solid #ccc;border-radius:4px;width:220px}button{background:#e34c26;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer}</style></head><body><form><label>Name<input type="text" required minlength="2" placeholder="Your name"></label><label>Email<input type="email" required placeholder="your@email.com"></label><label>Username (letters and spaces)<input type="text" pattern="[A-Za-z ]+" title="Letters and spaces only"></label><label>Age (18 to 99)<input type="number" min="18" max="99" required></label><button type="submit">Sign up</button></form><p>Try submitting with an invalid email.</p></body></html>`
    }
  ],
  python: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: "input() always returns a string; convert it as needed",
      code: `name = input("Your name: ")
age_text = input("Your age: ")

# input() returns str, so convert before doing math
age = int(age_text)

print(f"Hello, {name}! Next year you will be {age + 1}.")`,
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: "The with statement opens and reliably closes files",
      code: `# Write to a file
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("First line\\n")
    f.write("Second line\\n")

# Read the whole file
with open("notes.txt", encoding="utf-8") as f:
    content = f.read()
print(content)

# Or iterate line by line
with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print("Line:", line.strip())`,
      output: `First line
Second line

Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Except / Finally",
      description: "Catch specific exceptions and always run cleanup",
      code: `def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

try:
    print(divide(10, 2))
    print(divide(10, 0))
except ValueError as e:
    print(f"Error: {e}")
finally:
    print("Done, cleanup runs either way.")

# Converting user input can fail too
try:
    age = int("thirty")
except ValueError:
    print("That is not a number.")`,
      output: `5.0
Error: Cannot divide by zero
Done, cleanup runs either way.
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: "sorted, in-place sort with keys, and membership tests",
      code: `import bisect

nums = [3, 1, 4, 1, 5, 9, 2, 6]

print(sorted(nums))            # new list, original untouched
print(sorted(nums, reverse=True))

words = ["banana", "kiwi", "apple"]
print(sorted(words, key=len))  # sort by length

nums.sort()                    # sorts in place
print(nums)
print(5 in nums)               # membership test
print(nums.index(5))           # first position of 5

# Binary search position in a sorted list
print(bisect.bisect_left(nums, 5))`,
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
[9, 6, 5, 4, 3, 2, 1, 1]
['kiwi', 'apple', 'banana']
[1, 1, 2, 3, 4, 5, 6, 9]
True
5
5`
    }
  ],
  javascript: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: "Read terminal input in Node.js with readline",
      code: `import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({ input: stdin, output: stdout });

const name = await rl.question("Your name: ");
const ageText = await rl.question("Your age: ");
rl.close();

// Input arrives as a string, convert before math
const age = Number(ageText);
console.log(\`Hello, \${name}! Next year you will be \${age + 1}.\`);`,
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: "Promise-based file access in Node.js with fs/promises",
      code: `import { writeFile, appendFile, readFile } from "node:fs/promises";

await writeFile("notes.txt", "First line\\n", "utf8");
await appendFile("notes.txt", "Second line\\n", "utf8");

const content = await readFile("notes.txt", "utf8");
console.log(content);

// Split into lines
const lines = content.trim().split("\\n");
lines.forEach((line, i) => console.log(i + 1 + ":", line));`,
      output: `First line
Second line

1: First line
2: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch / Finally",
      description: "Throw errors and handle them with try/catch",
      code: `function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 0));
} catch (err) {
    console.log("Error:", err.message);
} finally {
    console.log("Done, cleanup runs either way.");
}`,
      output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: "Sort with a comparator, then search with includes and find",
      code: `const nums = [3, 1, 4, 1, 5, 9, 2, 6];

// Default sort is lexicographic, pass a comparator for numbers
nums.sort((a, b) => a - b);
console.log(nums);

const descending = [...nums].sort((a, b) => b - a);
console.log(descending);

console.log(nums.includes(5));
console.log(nums.indexOf(5));
console.log(nums.find(n => n > 4));
console.log(nums.findIndex(n => n > 4));`,
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
[9, 6, 5, 4, 3, 2, 1, 1]
true
5
5
5`
    }
  ],
  java: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: "Read console input with Scanner",
      code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Your name: ");
        String name = scanner.nextLine();

        System.out.print("Your age: ");
        int age = scanner.nextInt();

        System.out.printf(
            "Hello, %s! Next year you will be %d.%n",
            name, age + 1);
    }
}`,
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: "Modern one-line helpers from java.nio.file",
      code: `import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("notes.txt");

        Files.writeString(path, "First line\\nSecond line\\n");

        String content = Files.readString(path);
        System.out.print(content);

        List<String> lines = Files.readAllLines(path);
        for (String line : lines) {
            System.out.println("Line: " + line);
        }
    }
}`,
      output: `First line
Second line
Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch / Finally",
      description: "Checked and unchecked exceptions with specific catch blocks",
      code: `public class Main {
    static int divide(int a, int b) {
        if (b == 0) {
            throw new IllegalArgumentException(
                "Cannot divide by zero");
        }
        return a / b;
    }

    public static void main(String[] args) {
        try {
            System.out.println(divide(10, 2));
            System.out.println(divide(10, 0));
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            System.out.println("Done, cleanup runs either way.");
        }

        try {
            int age = Integer.parseInt("thirty");
        } catch (NumberFormatException e) {
            System.out.println("That is not a number.");
        }
    }
}`,
      output: `5
Error: Cannot divide by zero
Done, cleanup runs either way.
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: "Arrays.sort, Collections.sort, and binary search",
      code: `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        int[] nums = {3, 1, 4, 1, 5, 9, 2, 6};
        Arrays.sort(nums);
        System.out.println(Arrays.toString(nums));

        // Binary search needs a sorted array
        System.out.println("Index of 5: " +
            Arrays.binarySearch(nums, 5));

        List<String> words =
            new ArrayList<>(List.of("banana", "kiwi", "apple"));
        Collections.sort(words);
        System.out.println(words);
        System.out.println("Contains kiwi: " + words.contains("kiwi"));
    }
}`,
      output: `[1, 1, 2, 3, 4, 5, 6, 9]
Index of 5: 5
[apple, banana, kiwi]
Contains kiwi: true`
    }
  ],
  cpp: [
    {
      id: "input-basic",
      category: "Input",
      name: "User Input",
      description: "Read with std::cin and std::getline",
      code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    int age;

    cout << "Your name: ";
    getline(cin, name);          // whole line, spaces included

    cout << "Your age: ";
    cin >> age;                  // typed extraction

    cout << "Hello, " << name
         << "! Next year you will be " << age + 1 << "." << endl;
    return 0;
}`,
      output: `Your name: Alice
Your age: 30
Hello, Alice! Next year you will be 31.`
    },
    {
      id: "files-read-write",
      category: "Files",
      name: "Read & Write Files",
      description: "File streams with ofstream and ifstream",
      code: `#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main() {
    ofstream out("notes.txt");
    if (!out) {
        cerr << "Could not open file for writing" << endl;
        return 1;
    }
    out << "First line\\n";
    out << "Second line\\n";
    out.close();

    ifstream in("notes.txt");
    if (!in) {
        cerr << "Could not open file for reading" << endl;
        return 1;
    }
    string line;
    while (getline(in, line)) {
        cout << "Line: " << line << endl;
    }
    return 0;
}`,
      output: `Line: First line
Line: Second line`
    },
    {
      id: "errors-try",
      category: "Error Handling",
      name: "Try / Catch",
      description: "Throw standard exceptions and catch them by reference",
      code: `#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

int divide(int a, int b) {
    if (b == 0) {
        throw invalid_argument("Cannot divide by zero");
    }
    return a / b;
}

int main() {
    try {
        cout << divide(10, 2) << endl;
        cout << divide(10, 0) << endl;
    } catch (const invalid_argument& e) {
        cout << "Error: " << e.what() << endl;
    }

    try {
        int age = stoi("thirty");
        cout << age << endl;
    } catch (const invalid_argument& e) {
        cout << "That is not a number." << endl;
    }
    return 0;
}`,
      output: `5
Error: Cannot divide by zero
That is not a number.`
    },
    {
      id: "sort-search",
      category: "Sorting & Searching",
      name: "Sorting & Searching",
      description: "std::sort, std::binary_search, and std::find from <algorithm>",
      code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 1, 4, 1, 5, 9, 2, 6};

    sort(nums.begin(), nums.end());
    for (int n : nums) cout << n << " ";
    cout << endl;

    // Descending with a lambda comparator
    sort(nums.begin(), nums.end(),
         [](int a, int b) { return a > b; });
    for (int n : nums) cout << n << " ";
    cout << endl;

    sort(nums.begin(), nums.end());
    cout << boolalpha;
    cout << "Contains 5: "
         << binary_search(nums.begin(), nums.end(), 5) << endl;

    auto it = find(nums.begin(), nums.end(), 5);
    cout << "Index of 5: " << (it - nums.begin()) << endl;
    return 0;
}`,
      output: `1 1 2 3 4 5 6 9 
9 6 5 4 3 2 1 1 
Contains 5: true
Index of 5: 5`
    }
  ]
};
