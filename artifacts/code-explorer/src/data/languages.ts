export interface Operation {
  id: string;
  category: string;
  name: string;
  description: string;
  code: string;
  output?: string;
  htmlPreview?: string;
  steps?: string[];
}

export interface Language {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
  tagline: string;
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
    description: "HyperText Markup Language — the skeleton of every web page, defining structure and content.",
    tagline: "The Structure of the Web",
    operations: [
      {
        id: "output-basic",
        category: "Document Structure",
        name: "Basic Page",
        description: "A minimal valid HTML document",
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
        htmlPreview: `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:sans-serif;padding:20px;background:#fff;color:#222}h1{color:#e34c26}</style></head><body><h1>Hello, World!</h1><p>Welcome to HTML.</p></body></html>`,
        steps: [
          "Line 1: <!DOCTYPE html> tells the browser this is HTML5",
          "Line 2: <html lang='en'> is the root element, lang sets the language",
          "Lines 3-6: <head> contains metadata — title, charset, links to CSS/JS",
          "Lines 7-10: <body> contains everything visible on the page",
          "Lines 8-9: <h1> is the largest heading, <p> is a paragraph"
        ]
      },
      {
        id: "var-headings",
        category: "Text & Headings",
        name: "Headings & Text",
        description: "Heading hierarchy and text elements",
        code: `<h1>Heading 1 (largest)</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<p>A regular paragraph of text.</p>
<strong>Bold text</strong>
<em>Italic text</em>
<span>Inline span element</span>`,
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px;color:#222}h1,h2,h3{margin:4px 0}</style></head><body><h1>Heading 1 (largest)</h1><h2>Heading 2</h2><h3>Heading 3</h3><p>A regular paragraph of text.</p><strong>Bold text</strong> &nbsp; <em>Italic text</em> &nbsp; <span>Inline span element</span></body></html>`
      },
      {
        id: "loop-lists",
        category: "Lists",
        name: "Lists",
        description: "Ordered and unordered lists",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px;color:#222}</style></head><body><ul><li>Python</li><li>JavaScript</li><li>Java</li></ul><ol><li>First item</li><li>Second item</li><li>Third item</li></ol></body></html>`
      },
      {
        id: "func-links",
        category: "Links & Media",
        name: "Links & Images",
        description: "Hyperlinks and embedded images",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}a{color:#e34c26;display:block;margin:4px 0}</style></head><body><a href="#">Visit Example</a><a href="#">Open Google (new tab)</a><br><img src="https://picsum.photos/200/100" alt="Random image" width="200"></body></html>`
      },
      {
        id: "cond-table",
        category: "Tables & Data",
        name: "Tables",
        description: "Data organized in rows and columns",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:8px;text-align:left}th{background:#e34c26;color:#fff}</style></head><body><table><thead><tr><th>Name</th><th>Creator</th><th>Year</th></tr></thead><tbody><tr><td>Python</td><td>Guido van Rossum</td><td>1991</td></tr><tr><td>JavaScript</td><td>Brendan Eich</td><td>1995</td></tr></tbody></table></body></html>`
      },
      {
        id: "arr-form",
        category: "Forms",
        name: "Forms",
        description: "User input with form elements",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:16px}label{display:block;margin:8px 0 4px;font-weight:600}input,select{display:block;padding:6px 10px;border:1px solid #ccc;border-radius:4px;margin-bottom:8px;width:200px}button{background:#e34c26;color:#fff;border:none;padding:8px 16px;border-radius:4px;cursor:pointer}</style></head><body><form><label>Name:</label><input type="text" placeholder="Your name"><label>Email:</label><input type="email" placeholder="your@email.com"><label><input type="checkbox"> Subscribe</label><select><option>Python</option><option>JavaScript</option></select><button type="submit">Submit</button></form></body></html>`
      },
      {
        id: "class-semantic",
        category: "Semantic Structure & Accessibility",
        name: "Semantic Elements",
        description: "Modern HTML5 semantic structure",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;padding:0;margin:0;font-size:14px}header{background:#e34c26;color:#fff;padding:10px 16px}nav a{color:#fff;margin-right:12px;text-decoration:none}main{display:flex;gap:12px;padding:12px}article{flex:1;background:#f9f9f9;padding:12px;border-radius:4px}aside{width:120px;background:#eee;padding:12px;border-radius:4px}footer{background:#333;color:#fff;padding:10px 16px;text-align:center;font-size:12px}</style></head><body><header><nav><a href="#">Home</a><a href="#">About</a></nav></header><main><article><h2 style="margin:0 0 8px">Article Title</h2><p>Article content here.</p></article><aside><p>Related links...</p></aside></main><footer><p>© 2025 My Website</p></footer></body></html>`
      },
      {
        id: "advanced-styled",
        category: "Styling Hooks",
        name: "HTML + Inline CSS Card",
        description: "A styled card component using HTML with inline styles",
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
        htmlPreview: `<!DOCTYPE html><html><head><style>.card{width:260px;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.15);font-family:sans-serif}.card-header{background:#e34c26;color:white;padding:16px}.card-body{padding:16px;background:white}.badge{display:inline-block;background:rgba(255,255,255,0.3);border-radius:999px;padding:2px 10px;font-size:12px}button{background:#e34c26;color:white;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;width:100%;margin-top:8px}</style></head><body style="padding:20px;background:#f5f5f5"><div class="card"><div class="card-header"><h3 style="margin:0 0 6px">HTML Card</h3><span class="badge">Web</span></div><div class="card-body"><p style="margin:0 0 12px">Build any layout with HTML + CSS.</p><button>Learn More</button></div></div></body></html>`,
        steps: [
          "Lines 4-37: <style> block inside <head> — defines CSS rules for the whole page",
          "Lines 7 and 9: .card uses border-radius and box-shadow for a floating card look",
          "Lines 13-14: .card-header gets a colored background and white text",
          "Lines 21-27 and 43: <span class='badge'> applies the .badge class for a pill shape",
          "Line 35: button width: 100% makes it fill its container automatically"
        ]
      }
    ]
  },
  {
    id: "python",
    name: "Python",
    color: "hsl(207, 44%, 49%)",
    icon: "SiPython",
    description: "A high-level, interpreted language celebrated for its clean syntax and readability.",
    tagline: "Readable. Versatile. Powerful.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: "Output text and values to the console",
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
        output: `Hello, World!
Name: Alice, Age: 30
a-b-c
Line1 | Line2`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Declaration",
        description: "Declare and initialize variables with dynamic typing",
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
        output: `<class 'int'>
<class 'str'>`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: "Iterate over ranges, lists, and any iterable",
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
        description: "Execute block while condition is true",
        code: `i = 1
total = 0
while i <= 5:
    total += i
    i += 1

print(f"Sum 1-5 = {total}")`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: "Define reusable blocks of code with type hints",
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
        output: `Hello, Alice!
9
1024
14`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "If / Elif / Else",
        description: "Branch execution based on conditions",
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
        output: `Grade: C
Pass`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Lists",
        description: "Ordered, mutable sequences with rich methods",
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
        output: `apple
cherry
['banana', 'cherry']
[0, 1, 4, 9, 16, 25]`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "String Operations",
        description: "Rich built-in string methods",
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
        description: "Object-oriented programming with inheritance",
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
        output: `Rex says Woof!
Rex fetches the ball!
Animal('Rex')`
      },
      {
        id: "advanced-fibonacci",
        category: "Advanced",
        name: "Fibonacci with Recursion & Memoization",
        description: "Classic algorithm showing recursion, decorators, and performance optimization",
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
fib(40) = 102334155`,
        steps: [
          "Line 7: fib_slow(n) calls itself twice — this creates an exponential number of calls",
          "Line 10: @lru_cache is a decorator — it wraps the function to cache previous results",
          "Lines 10-14: The first time fib(n) is called, it computes and stores the result",
          "Lines 10-14 and 17-20: The second time fib(n) is called with the same n, it returns instantly from cache",
          "Lines 4-14: This changes complexity from O(2^n) to O(n) — dramatically faster"
        ]
      }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    color: "hsl(54, 87%, 45%)",
    icon: "SiJavascript",
    description: "The language of the web — runs in every browser and powers server-side apps with Node.js.",
    tagline: "Dynamic. Asynchronous. Everywhere.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Console Output",
        description: "Different methods for logging to the console",
        code: `// Basic log
console.log("Hello, World!");

// Template literal
const name = "Alice";
console.log(\`Hello, \${name}!\`);

// Multiple values
console.log("x =", 42, "active =", true);

// Objects
console.log({ name: "Bob", age: 25 });`,
        output: `Hello, World!
Hello, Alice!
x = 42 active = true
{ name: 'Bob', age: 25 }`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: "let, const, var — and dynamic typing",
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
        output: `number
string
boolean`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "Loops",
        description: "for, for...of, forEach, and map",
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
        description: "Execute block while condition is true",
        code: `let i = 1, total = 0;
while (i <= 5) {
    total += i;
    i++;
}
console.log("Sum 1-5 =", total);`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: "Function declarations, expressions, and arrow functions",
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
        output: `Hello, Alice!
49
9
15`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: "if/else, ternary, and nullish coalescing",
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
        output: `Grade: C
Pass
Guest`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays",
        description: "Array creation, access, and powerful higher-order methods",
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
        output: `48
3 1 [4, 1, 5, 9, 2, 6]
9`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: "String methods and template literals",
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
        description: "ES6 classes with inheritance and static methods",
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
        output: `Rex says Woof!
Rex fetches!
Whiskers says Meow!`
      },
      {
        id: "advanced-async",
        category: "Advanced",
        name: "Promises & Async/Await",
        description: "Asynchronous JavaScript — callbacks, Promises, and async/await",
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
        output: `Loaded: Alice | admin
Error: Invalid ID`,
        steps: [
          "Line 3: new Promise((resolve, reject) => ...) creates an async operation",
          "Lines 4 and 10: setTimeout simulates a network delay of 100ms",
          "Lines 6 and 8: resolve(data) means success; reject(error) means failure",
          "Line 15: async function lets you use await inside it",
          "Line 17: await pauses execution until the Promise resolves or rejects",
          "Lines 16-22: try/catch handles both success and error cases cleanly"
        ]
      }
    ]
  },
  {
    id: "java",
    name: "Java",
    color: "hsl(23, 86%, 53%)",
    icon: "SiJava",
    description: "A statically-typed, object-oriented language designed for write-once-run-anywhere portability.",
    tagline: "Strongly Typed. Object-Oriented. Portable.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Print",
        description: "Output to standard out with various formatting options",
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
        output: `Hello, World!
Name: Alice, Age: 30
ABC`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: "Static typing — every variable needs a declared type",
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
        output: `10 3.14159
true
42 Hello`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "For Loop",
        description: "Classic and enhanced for-each loops",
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
while (i <= 5) {
    total += i;
    i++;
}
System.out.println("Sum 1-5 = " + total);`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Methods",
        description: "Methods with strict return types and access modifiers",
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
        output: `(methods defined, not called at class level)`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: "if/else, switch, and ternary operator",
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
        output: `Grade: C
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & ArrayList",
        description: "Fixed arrays and dynamic ArrayList",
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
        output: `[1, 1, 3, 4, 5]
[banana, cherry]
Size: 2`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: "String class methods — strings are immutable in Java",
        code: `String s = "Hello, World!";

System.out.println(s.toUpperCase());
System.out.println(s.contains("World"));
System.out.println(s.replace("World", "Java"));
System.out.println(s.length());
System.out.println(s.substring(0, 5));
System.out.println(s.charAt(7));`,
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
        description: "Full OOP with encapsulation, inheritance, and polymorphism",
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
        output: `(class definitions — instantiate to call methods)`
      },
      {
        id: "advanced-generics",
        category: "Advanced",
        name: "Generics & Collections",
        description: "Type-safe containers with Java generics and the Collections framework",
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
        output: `Sum of n>3: 24
Evens: [4, 2, 6]
Max: 9`,
        steps: [
          "Line 5: <T extends Comparable<T>> is a generic type parameter — T can be any comparable type",
          "Line 10: Arrays.asList() creates a fixed-size List from the array",
          "Lines 13 and 20: .stream() creates a Stream — a pipeline for processing elements",
          "Line 14: .filter(n -> n > 3) keeps only elements matching the predicate",
          "Line 15: .mapToInt() converts Stream<Integer> to IntStream for numeric ops",
          "Line 22: .collect(Collectors.toList()) materializes the stream back into a List"
        ]
      }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    color: "hsl(215, 60%, 53%)",
    icon: "SiCplusplus",
    description: "A powerful systems language combining high-level abstractions with low-level memory control.",
    tagline: "Fast. Explicit. In Control.",
    operations: [
      {
        id: "output-print",
        category: "Output",
        name: "Output",
        description: "cout and printf for console output",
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
        output: `Hello, World!
Name: Alice, Age: 30
Pi = 3.14`
      },
      {
        id: "var-decl",
        category: "Variables",
        name: "Variables",
        description: "Static typing with explicit memory semantics",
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
        output: `10 3.14159
true
42 Hello`
      },
      {
        id: "loop-for",
        category: "Loops",
        name: "Loops",
        description: "Classic for, range-based for, and while",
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
while (i <= 5) {
    total += i;
    i++;
}
cout << "Sum 1-5 = " << total << endl;`,
        output: `Sum 1-5 = 15`
      },
      {
        id: "func-decl",
        category: "Functions",
        name: "Functions",
        description: "Functions with type-safe parameters, overloading, and templates",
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
        output: `Hello, Alice!
1024
7`
      },
      {
        id: "cond-if",
        category: "Conditionals",
        name: "Conditionals",
        description: "if/else and switch statements",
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
        output: `Grade: C
Weekday`
      },
      {
        id: "arr-decl",
        category: "Arrays",
        name: "Arrays & Vectors",
        description: "Static arrays and dynamic vectors from the STL",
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
        output: `1 1 3 4 5 
banana cherry date`
      },
      {
        id: "str-ops",
        category: "Strings",
        name: "Strings",
        description: "std::string methods and manipulation",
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
        output: `13
Hello
1
Hello, C++!`
      },
      {
        id: "class-decl",
        category: "Classes",
        name: "Classes",
        description: "C++ classes with RAII, constructors, and virtual methods",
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
        output: `Rex says Woof!`
      },
      {
        id: "advanced-pointers",
        category: "Advanced",
        name: "Pointers & Smart Pointers",
        description: "Manual memory management and modern C++ smart pointers",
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
        output: `Value: 42
Address: 0x7ffd...
1 2 3`,
        steps: [
          "Line 14: int* ptr = &x — ptr is a pointer, & gets the memory address of x",
          "Line 15: *ptr dereferences the pointer — reads the value AT that address",
          "Line 7: shared_ptr<Node> uses reference counting — memory freed when count hits 0",
          "Line 19: make_shared<Node>(1) allocates a Node on the heap safely",
          "Line 22: n1->next = n2 links nodes together (-> dereferences and accesses member)",
          "Lines 19-21 and 34: When n1, n2, n3 go out of scope, all memory is freed automatically"
        ]
      }
    ]
  }
];
