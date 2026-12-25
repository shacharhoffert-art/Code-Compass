import type { QuizQuestion } from "./quiz";

export const extraQuizQuestions: QuizQuestion[] = [
  // Python (advanced focus)
  {
    id: "x-py-1", language: "Python", languageId: "python", difficulty: "easy",
    code: `nums = [1, 2, 3, 4, 5]
print(nums[1:4])`,
    question: "What does the slice print?",
    options: ["[1, 2, 3]", "[2, 3, 4]", "[2, 3, 4, 5]", "[1, 2, 3, 4]"],
    correctAnswer: 1,
    explanation: "Slicing includes the start index and excludes the end index, so nums[1:4] is elements at indices 1, 2, 3."
  },
  {
    id: "x-py-2", language: "Python", languageId: "python", difficulty: "easy",
    code: `ages = {"Dana": 28}
print(ages.get("Noam", 0))
print(ages.get("Dana"))`,
    question: "What is printed?",
    options: ["KeyError", "0 then 28", "None then 28", "0 then None"],
    correctAnswer: 1,
    explanation: "dict.get returns the default (0) for a missing key instead of raising KeyError, and the stored value when the key exists."
  },
  {
    id: "x-py-3", language: "Python", languageId: "python", difficulty: "medium",
    code: `def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("apple"))
print(add_item("banana"))`,
    question: "What is printed? (classic Python trap)",
    options: ["['apple'] then ['banana']", "['apple'] then ['apple', 'banana']", "Error", "['banana'] then ['apple']"],
    correctAnswer: 1,
    explanation: "Default arguments are created once, when the function is defined. The same list is reused on every call. Use basket=None and create a new list inside instead."
  },
  {
    id: "x-py-4", language: "Python", languageId: "python", difficulty: "medium",
    code: `def gen():
    yield 1
    yield 2
    yield 3

g = gen()
print(next(g), next(g))
print(list(g))`,
    question: "What is printed?",
    options: ["1 2 then [3]", "1 2 then [1, 2, 3]", "1 2 then []", "Error: generators have no next"],
    correctAnswer: 0,
    explanation: "A generator resumes where it left off. Two next() calls consume 1 and 2, so list(g) only collects the remaining 3."
  },
  {
    id: "x-py-5", language: "Python", languageId: "python", difficulty: "hard",
    code: `funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])`,
    question: "What is printed? (late binding closures)",
    options: ["[0, 1, 2]", "[2, 2, 2]", "[3, 3, 3]", "Error"],
    correctAnswer: 1,
    explanation: "All three lambdas close over the same variable i, which ends at 2. Fix it with a default argument: lambda i=i: i."
  },
  {
    id: "x-py-6", language: "Python", languageId: "python", difficulty: "hard",
    code: `import copy
a = [[1, 2], [3, 4]]
b = copy.copy(a)
b[0].append(99)
print(a)`,
    question: "What does a print after the shallow copy is modified?",
    options: ["[[1, 2], [3, 4]]", "[[1, 2, 99], [3, 4]]", "[[1, 2], [3, 4, 99]]", "Error"],
    correctAnswer: 1,
    explanation: "copy.copy is shallow: the outer list is new, but the inner lists are shared. Appending to b[0] also changes a[0]. Use copy.deepcopy for nested structures."
  },

  // JavaScript
  {
    id: "x-js-1", language: "JavaScript", languageId: "javascript", difficulty: "easy",
    code: `const arr = [1, 2];
arr.push(3);
console.log(arr.length);`,
    question: "What happens?",
    options: ["Error: const cannot change", "3", "2", "undefined"],
    correctAnswer: 1,
    explanation: "const prevents rebinding the variable, not mutating the object it points to. push is allowed."
  },
  {
    id: "x-js-2", language: "JavaScript", languageId: "javascript", difficulty: "easy",
    code: `console.log([] == false);
console.log([] === false);`,
    question: "What are the two outputs?",
    options: ["true and true", "true and false", "false and false", "false and true"],
    correctAnswer: 1,
    explanation: "Loose equality == coerces types (an empty array becomes an empty string, then 0), so it is true. Strict equality === never coerces, so it is false."
  },
  {
    id: "x-js-3", language: "JavaScript", languageId: "javascript", difficulty: "medium",
    code: `const a = { user: { name: "Dana" } };
const b = { ...a };
b.user.name = "Noam";
console.log(a.user.name);`,
    question: "What is printed?",
    options: ["Dana", "Noam", "undefined", "Error"],
    correctAnswer: 1,
    explanation: "Spread makes a shallow copy: the nested user object is shared between a and b, so changing b.user.name changes a too."
  },
  {
    id: "x-js-4", language: "JavaScript", languageId: "javascript", difficulty: "medium",
    code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const c1 = makeCounter();
const c2 = makeCounter();
c1(); c1(); c2();
console.log(c1(), c2());`,
    question: "What is printed?",
    options: ["4 4", "3 2", "2 1", "3 3"],
    correctAnswer: 1,
    explanation: "Each makeCounter call creates its own count variable captured by the closure. c1 was called 3 times in total, c2 twice."
  },
  {
    id: "x-js-5", language: "JavaScript", languageId: "javascript", difficulty: "hard",
    code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
    question: "In what order do the numbers print?",
    options: ["1 2 3 4", "1 4 3 2", "1 4 2 3", "1 3 4 2"],
    correctAnswer: 1,
    explanation: "Synchronous code runs first (1, 4). Promise callbacks are microtasks and run before timers, so 3 prints before the setTimeout callback 2."
  },
  {
    id: "x-js-6", language: "JavaScript", languageId: "javascript", difficulty: "hard",
    code: `console.log([1, 2, 3].map(parseInt));`,
    question: "What is logged? (famous trap)",
    options: ["[1, 2, 3]", "[1, NaN, NaN]", "[NaN, NaN, NaN]", "Error"],
    correctAnswer: 1,
    explanation: "map passes (value, index) to the callback, and parseInt treats the second argument as the radix. parseInt(2, 1) and parseInt(3, 2) are NaN. Use map(x => parseInt(x)) instead."
  },

  // Java
  {
    id: "x-java-1", language: "Java", languageId: "java", difficulty: "easy",
    code: `int[] arr = {1, 2, 3};
String s = "hello";
System.out.println(arr.length + " " + s.length());`,
    question: "What is printed?",
    options: ["3 5", "3 6", "Error: length needs parentheses on arrays", "5 3"],
    correctAnswer: 0,
    explanation: "Arrays expose a length field (no parentheses), while String has a length() method."
  },
  {
    id: "x-java-2", language: "Java", languageId: "java", difficulty: "easy",
    code: `String a = new String("hi");
String b = new String("hi");
System.out.println(a == b);
System.out.println(a.equals(b));`,
    question: "What is printed?",
    options: ["true then true", "false then true", "true then false", "false then false"],
    correctAnswer: 1,
    explanation: "== compares references (two different objects), equals compares content. Always use equals for strings."
  },
  {
    id: "x-java-3", language: "Java", languageId: "java", difficulty: "medium",
    code: `List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
list.remove(1);
System.out.println(list);`,
    question: "What is printed?",
    options: ["[20, 30]", "[10, 30]", "[10, 20]", "Error"],
    correctAnswer: 1,
    explanation: "remove(1) with an int removes by index, so 20 is removed. To remove the value 20 you would pass Integer.valueOf(20)."
  },
  {
    id: "x-java-4", language: "Java", languageId: "java", difficulty: "medium",
    code: `static int test() {
    try {
        return 1;
    } finally {
        System.out.println("finally");
    }
}
// in main:
System.out.println(test());`,
    question: "What is printed, in order?",
    options: ["1 only", "finally then 1", "1 then finally", "finally only"],
    correctAnswer: 1,
    explanation: "The finally block always runs, even when the try block returns. It runs before the return value is handed back."
  },
  {
    id: "x-java-5", language: "Java", languageId: "java", difficulty: "hard",
    code: `List<String> list = Arrays.asList("a", "b");
list.add("c");
System.out.println(list);`,
    question: "What happens?",
    options: ["Prints [a, b, c]", "Throws UnsupportedOperationException", "Prints [a, b]", "Compile error"],
    correctAnswer: 1,
    explanation: "Arrays.asList returns a fixed-size list backed by the array. set works, add and remove throw UnsupportedOperationException. Wrap it in new ArrayList<>(...) to grow it."
  },
  {
    id: "x-java-6", language: "Java", languageId: "java", difficulty: "hard",
    code: `List<Integer> nums = List.of(1, 2, 3);
nums.stream().map(n -> {
    System.out.println("mapping " + n);
    return n * 2;
});
System.out.println("done");`,
    question: "What is printed?",
    options: ["mapping 1, mapping 2, mapping 3, done", "done only", "done, then mapping lines", "Error"],
    correctAnswer: 1,
    explanation: "Streams are lazy: intermediate operations like map do nothing until a terminal operation (collect, forEach, sum) pulls values through."
  },

  // C++
  {
    id: "x-cpp-1", language: "C++", languageId: "cpp", difficulty: "easy",
    code: `int x = 5;
int& ref = x;
ref = 9;
cout << x << endl;`,
    question: "What is printed?",
    options: ["5", "9", "Address of x", "Error: references cannot be assigned"],
    correctAnswer: 1,
    explanation: "A reference is an alias for the original variable. Assigning to ref assigns to x itself."
  },
  {
    id: "x-cpp-2", language: "C++", languageId: "cpp", difficulty: "easy",
    code: `vector<int> v = {1, 2, 3};
v.push_back(4);
cout << v.size() << " " << v.back() << endl;`,
    question: "What is printed?",
    options: ["3 3", "4 4", "4 3", "Error"],
    correctAnswer: 1,
    explanation: "push_back appends and grows the vector, so size becomes 4 and back() returns the last element, 4."
  },
  {
    id: "x-cpp-3", language: "C++", languageId: "cpp", difficulty: "medium",
    code: `vector<int> v = {1, 2, 3};
for (int n : v) n *= 10;
cout << v[0] << endl;
for (int& n : v) n *= 10;
cout << v[0] << endl;`,
    question: "What is printed?",
    options: ["10 then 100", "1 then 10", "1 then 1", "10 then 10"],
    correctAnswer: 1,
    explanation: "for (int n : v) copies each element, so the vector is unchanged. for (int& n : v) takes a reference and modifies the real elements."
  },
  {
    id: "x-cpp-4", language: "C++", languageId: "cpp", difficulty: "medium",
    code: `struct Guard {
    ~Guard() { cout << "cleanup\\n"; }
};
int main() {
    {
        Guard g;
        cout << "inside\\n";
    }
    cout << "outside\\n";
}`,
    question: "What is printed, in order?",
    options: ["inside, outside, cleanup", "inside, cleanup, outside", "cleanup, inside, outside", "inside, outside only"],
    correctAnswer: 1,
    explanation: "This is RAII: the destructor runs automatically when g leaves its scope, before the next statement outside the block."
  },
  {
    id: "x-cpp-5", language: "C++", languageId: "cpp", difficulty: "hard",
    code: `auto p = make_unique<int>(42);
auto q = std::move(p);
cout << (p == nullptr) << " " << *q << endl;`,
    question: "What is printed?",
    options: ["0 42", "1 42", "1 then crash", "Compile error: unique_ptr cannot move"],
    correctAnswer: 1,
    explanation: "unique_ptr cannot be copied, only moved. After the move, q owns the int and p is null (prints 1 for true)."
  },
  {
    id: "x-cpp-6", language: "C++", languageId: "cpp", difficulty: "hard",
    code: `struct Base {
    string who() { return "Base"; }        // not virtual
};
struct Derived : Base {
    string who() { return "Derived"; }
};
int main() {
    Base* b = new Derived();
    cout << b->who() << endl;
    delete b;
}`,
    question: "What is printed?",
    options: ["Derived", "Base", "Compile error", "Undefined behavior"],
    correctAnswer: 1,
    explanation: "Without virtual, the call is resolved by the pointer type (Base) at compile time. Mark who() virtual in Base to get runtime dispatch to Derived."
  },

  // C
  {
    id: "x-c-1", language: "C", languageId: "c", difficulty: "easy",
    code: `char s[] = "hello";
printf("%zu %zu\\n", sizeof(s), strlen(s));`,
    question: "What is printed?",
    options: ["5 5", "6 5", "5 6", "6 6"],
    correctAnswer: 1,
    explanation: "sizeof counts the terminating null byte (6), strlen counts only the characters before it (5)."
  },
  {
    id: "x-c-2", language: "C", languageId: "c", difficulty: "easy",
    code: `char c = 'A';
printf("%c %d\\n", c + 1, c + 1);`,
    question: "What is printed?",
    options: ["B 66", "A1 66", "B 65", "Error"],
    correctAnswer: 0,
    explanation: "Chars are small integers (ASCII). 'A' is 65, so c + 1 is 66, which %c prints as 'B'."
  },
  {
    id: "x-c-3", language: "C", languageId: "c", difficulty: "medium",
    code: `int arr[] = {10, 20, 30, 40};
int *p = arr;
printf("%d %d\\n", *(p + 2), p[3]);`,
    question: "What is printed?",
    options: ["20 30", "30 40", "12 13", "Addresses"],
    correctAnswer: 1,
    explanation: "Pointer arithmetic moves in elements, not bytes: *(p + 2) is arr[2] = 30, and p[3] is arr[3] = 40."
  },
  {
    id: "x-c-4", language: "C", languageId: "c", difficulty: "medium",
    code: `void counter(void) {
    static int n = 0;
    n++;
    printf("%d ", n);
}
int main(void) {
    counter(); counter(); counter();
}`,
    question: "What is printed?",
    options: ["1 1 1", "1 2 3", "0 1 2", "Error"],
    correctAnswer: 1,
    explanation: "A static local variable keeps its value between calls and is initialized only once, unlike a normal local."
  },
  {
    id: "x-c-5", language: "C", languageId: "c", difficulty: "hard",
    code: `int arr[] = {5, 6, 7};
int *p = arr;
printf("%d\\n", *p++);
printf("%d\\n", *p);`,
    question: "What is printed?",
    options: ["6 then 6", "5 then 6", "5 then 5", "6 then 7"],
    correctAnswer: 1,
    explanation: "*p++ dereferences p first (giving 5) and then increments the pointer, so the next *p is 6. Postfix ++ has higher precedence than *."
  },
  {
    id: "x-c-6", language: "C", languageId: "c", difficulty: "hard",
    code: `char *s = "hello";
s[0] = 'H';
printf("%s\\n", s);`,
    question: "What happens?",
    options: ["Prints Hello", "Undefined behavior, often a crash", "Compile error", "Prints hello"],
    correctAnswer: 1,
    explanation: "String literals live in read-only memory. Writing through the pointer is undefined behavior. Use char s[] = \"hello\" for a writable copy."
  },

  // C#
  {
    id: "x-cs-1", language: "C#", languageId: "csharp", difficulty: "easy",
    code: `var x = 5;
x = "hello";
Console.WriteLine(x);`,
    question: "What happens?",
    options: ["Prints hello", "Compile error", "Prints 5", "Runtime exception"],
    correctAnswer: 1,
    explanation: "var is not dynamic: the compiler infers int from the initializer, and assigning a string later is a compile error."
  },
  {
    id: "x-cs-2", language: "C#", languageId: "csharp", difficulty: "easy",
    code: `var names = new List<string> { "Dana", "Noam" };
names.Add("Maya");
Console.WriteLine($"{names.Count} {names[2]}");`,
    question: "What is printed?",
    options: ["2 Maya", "3 Maya", "3 Noam", "Error: Count needs parentheses"],
    correctAnswer: 1,
    explanation: "List<T> exposes a Count property (not a method, unlike Java). After Add there are 3 items and index 2 is Maya."
  },
  {
    id: "x-cs-3", language: "C#", languageId: "csharp", difficulty: "medium",
    code: `var nums = new List<int> { 1, 2, 3 };
var evens = nums.Where(n => n % 2 == 0);
nums.Add(4);
Console.WriteLine(evens.Count());`,
    question: "What is printed? (LINQ deferred execution)",
    options: ["1", "2", "0", "Error"],
    correctAnswer: 1,
    explanation: "Where does not run until enumerated. By the time Count() executes, 4 was already added, so both 2 and 4 match."
  },
  {
    id: "x-cs-4", language: "C#", languageId: "csharp", difficulty: "medium",
    code: `struct Point { public int X; }
class Box { public int X; }

var p1 = new Point { X = 1 };
var p2 = p1; p2.X = 9;
var b1 = new Box { X = 1 };
var b2 = b1; b2.X = 9;
Console.WriteLine($"{p1.X} {b1.X}");`,
    question: "What is printed?",
    options: ["9 9", "1 9", "9 1", "1 1"],
    correctAnswer: 1,
    explanation: "Structs are value types: p2 is an independent copy. Classes are reference types: b1 and b2 point to the same object."
  },
  {
    id: "x-cs-5", language: "C#", languageId: "csharp", difficulty: "hard",
    code: `var actions = new List<Action>();
for (int i = 0; i < 3; i++)
    actions.Add(() => Console.Write(i + " "));
foreach (var a in actions) a();`,
    question: "What is printed?",
    options: ["0 1 2", "3 3 3", "2 2 2", "Error"],
    correctAnswer: 1,
    explanation: "The for loop variable is shared by all lambdas, and by the time they run i is 3. A foreach loop variable is per-iteration since C# 5, so foreach would print 0 1 2."
  },
  {
    id: "x-cs-6", language: "C#", languageId: "csharp", difficulty: "hard",
    code: `record Person(string Name, int Age);
var a = new Person("Dana", 28);
var b = a with { Age = 29 };
Console.WriteLine(a == new Person("Dana", 28));
Console.WriteLine(b);`,
    question: "What is printed?",
    options: ["False, then Person { Name = Dana, Age = 29 }", "True, then Person { Name = Dana, Age = 29 }", "True, then Person { Name = Dana, Age = 28 }", "Compile error"],
    correctAnswer: 1,
    explanation: "Records compare by value, so a equals a new Person with the same data. The with expression copies a and changes Age, leaving a untouched."
  },

  // HTML
  {
    id: "x-html-1", language: "HTML", languageId: "html", difficulty: "easy",
    code: `<img src="cat.jpg" alt="A cat sleeping on a keyboard">`,
    question: "What is the alt attribute for?",
    options: ["Styling the image", "Text shown if the image fails and read by screen readers", "The image file name", "A tooltip only"],
    correctAnswer: 1,
    explanation: "alt provides the text alternative: screen readers announce it, and browsers show it when the image cannot load. Decorative images should use alt=\"\"."
  },
  {
    id: "x-html-2", language: "HTML", languageId: "html", difficulty: "easy",
    code: `<label for="email">Email</label>
<input type="email" id="email">`,
    question: "What does the for attribute do?",
    options: ["Sets the input value", "Links the label to the input with that id", "Validates the email", "Nothing, it is decorative"],
    correctAnswer: 1,
    explanation: "Clicking the label focuses the linked input, and screen readers announce the label when the input is focused."
  },
  {
    id: "x-html-3", language: "HTML", languageId: "html", difficulty: "medium",
    code: `<details open>
  <summary>Shipping info</summary>
  <p>Free over 200 NIS.</p>
</details>`,
    question: "How does this render initially?",
    options: ["Collapsed, click to expand", "Expanded, showing the paragraph", "Hidden completely", "As a modal dialog"],
    correctAnswer: 1,
    explanation: "details is collapsed by default; the open attribute starts it expanded. No JavaScript needed either way."
  },
  {
    id: "x-html-4", language: "HTML", languageId: "html", difficulty: "medium",
    code: `<form novalidate>
  <input type="email" required>
  <button>Send</button>
</form>`,
    question: "What happens when Send is clicked with an empty email?",
    options: ["Browser blocks submission with a message", "Form submits anyway, validation is off", "The input turns red automatically", "JavaScript error"],
    correctAnswer: 1,
    explanation: "novalidate on the form disables the browser's built-in validation, so required and type=email are not enforced. It is used when you validate with your own JavaScript."
  },
  {
    id: "x-html-5", language: "HTML", languageId: "html", difficulty: "hard",
    code: `<script src="a.js" defer></script>
<script src="b.js" async></script>
<script src="c.js"></script>`,
    question: "Which script is guaranteed to run after the HTML is fully parsed, in order with other deferred scripts?",
    options: ["a.js (defer)", "b.js (async)", "c.js (plain)", "All of them"],
    correctAnswer: 0,
    explanation: "defer downloads in parallel and executes after parsing, in document order. async executes as soon as it downloads, in any order. A plain script blocks parsing."
  },
  {
    id: "x-html-6", language: "HTML", languageId: "html", difficulty: "hard",
    code: `<button aria-label="Close dialog">
  <svg aria-hidden="true"><!-- X icon --></svg>
</button>`,
    question: "What does a screen reader announce for this button?",
    options: ["Button, X icon", "Close dialog, button", "Nothing", "svg"],
    correctAnswer: 1,
    explanation: "aria-label gives the button its accessible name, and aria-hidden removes the decorative icon from the accessibility tree."
  },

  // CSS
  {
    id: "x-css-1", language: "CSS", languageId: "css", difficulty: "easy",
    code: `#title { color: red; }
.big { color: blue; }
h1 { color: green; }

/* <h1 id="title" class="big">Hi</h1> */`,
    question: "What color is the heading?",
    options: ["green", "blue", "red", "The last rule wins, so green"],
    correctAnswer: 2,
    explanation: "Specificity: an id selector beats a class selector, which beats an element selector, regardless of order."
  },
  {
    id: "x-css-2", language: "CSS", languageId: "css", difficulty: "easy",
    code: `.box {
  width: 200px;
  margin: 0 auto;
}`,
    question: "What does margin: 0 auto do here?",
    options: ["Centers the box horizontally in its parent", "Centers it vertically", "Removes all margins", "Nothing without flexbox"],
    correctAnswer: 0,
    explanation: "With a set width, auto left and right margins split the leftover space equally, centering the block horizontally."
  },
  {
    id: "x-css-3", language: "CSS", languageId: "css", difficulty: "medium",
    code: `.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}`,
    question: "With flex-direction: column, what does justify-content: center control?",
    options: ["Horizontal alignment", "Vertical alignment", "Spacing between items only", "Nothing in column mode"],
    correctAnswer: 1,
    explanation: "justify-content works on the main axis. In column direction the main axis is vertical, so it centers items vertically. align-items handles the horizontal cross axis."
  },
  {
    id: "x-css-4", language: "CSS", languageId: "css", difficulty: "medium",
    code: `.card {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}`,
    question: "How wide is the card on screen, and how wide is its content area?",
    options: ["250px total, 200px content", "200px total, 150px content", "200px total, 200px content", "225px total, 200px content"],
    correctAnswer: 1,
    explanation: "With border-box, width includes padding and border: 200 total, minus 40 padding and 10 border leaves 150 for content."
  },
  {
    id: "x-css-5", language: "CSS", languageId: "css", difficulty: "hard",
    code: `li:nth-child(2n+1) { background: #eee; }`,
    question: "Which list items get the background?",
    options: ["Even items: 2nd, 4th, 6th", "Odd items: 1st, 3rd, 5th", "Only the 3rd item", "Every item after the 2nd"],
    correctAnswer: 1,
    explanation: "2n+1 matches indices 1, 3, 5 and so on (counting starts at 1). The keyword odd does the same thing."
  },
  {
    id: "x-css-6", language: "CSS", languageId: "css", difficulty: "hard",
    code: `.a { position: relative; z-index: 1; }
.a .child { position: absolute; z-index: 999; }
.b { position: relative; z-index: 2; }`,
    question: "The child of .a overlaps .b. Which one appears on top?",
    options: [".a .child, because 999 is the biggest", ".b, because its stacking context wins", "Whichever comes later in the HTML", "They cannot overlap"],
    correctAnswer: 1,
    explanation: "z-index only competes inside the same stacking context. .a (z-index 1) loses to .b (z-index 2), so everything inside .a, including the child with 999, paints below .b."
  }
];
