export interface QuizQuestion {
  id: string;
  language: string;
  languageId: string;
  difficulty: "easy" | "medium" | "hard";
  code: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const quizQuestions: QuizQuestion[] = [
  // Python
  {
    id: "py-1",
    language: "Python",
    languageId: "python",
    difficulty: "easy",
    code: `x = 5
y = 2
print(x ** y)`,
    question: "What does this Python code print?",
    options: ["10", "25", "7", "Error"],
    correctAnswer: 1,
    explanation: "In Python, ** is the exponentiation operator. 5 ** 2 = 5 × 5 = 25."
  },
  {
    id: "py-2",
    language: "Python",
    languageId: "python",
    difficulty: "easy",
    code: `fruits = ["apple", "banana", "cherry"]
print(fruits[-1])`,
    question: "What is the output?",
    options: ["apple", "banana", "cherry", "Error"],
    correctAnswer: 2,
    explanation: "In Python, negative indices count from the end. -1 refers to the last element, which is 'cherry'."
  },
  {
    id: "py-3",
    language: "Python",
    languageId: "python",
    difficulty: "medium",
    code: `nums = [1, 2, 3, 4, 5]
result = [x * 2 for x in nums if x % 2 == 0]
print(result)`,
    question: "What does this list comprehension produce?",
    options: ["[2, 4, 6, 8, 10]", "[4, 8]", "[2, 4]", "[1, 3, 5]"],
    correctAnswer: 1,
    explanation: "The filter `if x % 2 == 0` keeps only even numbers (2, 4). Then `x * 2` doubles them → [4, 8]."
  },
  {
    id: "py-4",
    language: "Python",
    languageId: "python",
    difficulty: "medium",
    code: `def mystery(n):
    if n <= 1:
        return n
    return mystery(n-1) + mystery(n-2)

print(mystery(6))`,
    question: "What value is printed?",
    options: ["6", "8", "13", "21"],
    correctAnswer: 1,
    explanation: "This is the Fibonacci function. fib(6) = 8 (0,1,1,2,3,5,8 — the 7th Fibonacci number, 0-indexed)."
  },
  {
    id: "py-5",
    language: "Python",
    languageId: "python",
    difficulty: "hard",
    code: `x = [1, 2, 3]
y = x
y.append(4)
print(x)`,
    question: "What does x print? (tricky!)",
    options: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Error"],
    correctAnswer: 1,
    explanation: "In Python, y = x does NOT copy the list — both variables point to the SAME object. Modifying y also modifies x."
  },

  // JavaScript
  {
    id: "js-1",
    language: "JavaScript",
    languageId: "javascript",
    difficulty: "easy",
    code: `console.log(typeof null);`,
    question: "What does typeof null return in JavaScript?",
    options: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""],
    correctAnswer: 2,
    explanation: "This is a famous JavaScript quirk — typeof null returns \"object\", which is widely considered a bug from the original JS implementation."
  },
  {
    id: "js-2",
    language: "JavaScript",
    languageId: "javascript",
    difficulty: "easy",
    code: `const arr = [1, 2, 3, 4, 5];
const result = arr.filter(x => x > 2).map(x => x * 10);
console.log(result);`,
    question: "What is logged?",
    options: ["[30, 40, 50]", "[10, 20, 30, 40, 50]", "[3, 4, 5]", "[30, 40]"],
    correctAnswer: 0,
    explanation: "filter(x > 2) keeps [3, 4, 5]. map(x * 10) transforms to [30, 40, 50]."
  },
  {
    id: "js-3",
    language: "JavaScript",
    languageId: "javascript",
    difficulty: "medium",
    code: `let a = 1;
const obj = { a: 2 };
const fn = function() {
    return this.a;
};
console.log(fn.call(obj));`,
    question: "What is the output?",
    options: ["1", "2", "undefined", "Error"],
    correctAnswer: 1,
    explanation: "fn.call(obj) calls fn with `this` set to obj. So this.a is obj.a which equals 2."
  },
  {
    id: "js-4",
    language: "JavaScript",
    languageId: "javascript",
    difficulty: "medium",
    code: `const nums = [1, 2, 3];
const sum = nums.reduce((acc, n) => acc + n, 0);
console.log(sum);`,
    question: "What does reduce output?",
    options: ["0", "6", "123", "Error"],
    correctAnswer: 1,
    explanation: "reduce starts with accumulator 0. Each step: 0+1=1, 1+2=3, 3+3=6. Final result: 6."
  },
  {
    id: "js-5",
    language: "JavaScript",
    languageId: "javascript",
    difficulty: "hard",
    code: `console.log(1 + "2");
console.log("3" - 1);`,
    question: "What are the two outputs?",
    options: ["3 and 2", "\"12\" and 2", "12 and 31", "Error on both"],
    correctAnswer: 1,
    explanation: "1 + '2' — + with a string causes concatenation → '12'. '3' - 1 — - is always numeric, so JS converts '3' to 3 → 2."
  },

  // Java
  {
    id: "java-1",
    language: "Java",
    languageId: "java",
    difficulty: "easy",
    code: `int x = 7;
int y = 2;
System.out.println(x / y);`,
    question: "What is printed? (Java integer division)",
    options: ["3.5", "3", "4", "3.0"],
    correctAnswer: 1,
    explanation: "In Java, dividing two ints performs integer division — the decimal part is truncated. 7/2 = 3 (not 3.5)."
  },
  {
    id: "java-2",
    language: "Java",
    languageId: "java",
    difficulty: "easy",
    code: `String s = "Hello";
s = s + " World";
System.out.println(s.length());`,
    question: "What does s.length() return?",
    options: ["5", "10", "11", "12"],
    correctAnswer: 2,
    explanation: "Strings are immutable in Java — s + \" World\" creates a new String. \"Hello World\" has 11 characters (including the space)."
  },
  {
    id: "java-3",
    language: "Java",
    languageId: "java",
    difficulty: "medium",
    code: `int[] arr = {5, 3, 8, 1, 9};
int max = arr[0];
for (int n : arr) {
    if (n > max) max = n;
}
System.out.println(max);`,
    question: "What is the output?",
    options: ["5", "1", "8", "9"],
    correctAnswer: 3,
    explanation: "The loop scans all elements updating max whenever a larger value is found. The largest element is 9."
  },
  {
    id: "java-4",
    language: "Java",
    languageId: "java",
    difficulty: "medium",
    code: `for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (i == j) System.out.print(i + " ");
    }
}`,
    question: "What is printed?",
    options: ["0 1 2", "0 0 1 1 2 2", "1 2 3", "0 1 2 3 4"],
    correctAnswer: 0,
    explanation: "The inner loop only prints when i == j (the diagonal). When i=0,j=0 → 0; i=1,j=1 → 1; i=2,j=2 → 2. Output: '0 1 2 '."
  },

  // C++
  {
    id: "cpp-1",
    language: "C++",
    languageId: "cpp",
    difficulty: "easy",
    code: `#include <iostream>
using namespace std;
int main() {
    int a = 10;
    int* p = &a;
    *p = 20;
    cout << a << endl;
}`,
    question: "What does a print after *p = 20?",
    options: ["10", "20", "address of a", "Error"],
    correctAnswer: 1,
    explanation: "p points to a's memory address. *p = 20 dereferences the pointer and writes 20 into that address, directly changing a."
  },
  {
    id: "cpp-2",
    language: "C++",
    languageId: "cpp",
    difficulty: "medium",
    code: `#include <iostream>
using namespace std;
int f(int n) {
    if (n == 0) return 1;
    return n * f(n - 1);
}
int main() {
    cout << f(5) << endl;
}`,
    question: "What does this function compute? What is f(5)?",
    options: ["5", "25", "120", "15"],
    correctAnswer: 2,
    explanation: "This is factorial. f(5) = 5 × 4 × 3 × 2 × 1 = 120."
  },
  {
    id: "cpp-3",
    language: "C++",
    languageId: "cpp",
    difficulty: "medium",
    code: `#include <vector>
#include <iostream>
using namespace std;
int main() {
    vector<int> v = {1, 2, 3, 4, 5};
    for (int i = 0; i < v.size(); i += 2) {
        cout << v[i] << " ";
    }
}`,
    question: "What is printed?",
    options: ["1 2 3 4 5", "2 4", "1 3 5", "1 2"],
    correctAnswer: 2,
    explanation: "i starts at 0 and jumps by 2 each iteration: i=0,2,4. v[0]=1, v[2]=3, v[4]=5. Output: '1 3 5 '."
  },

  // HTML
  {
    id: "html-1",
    language: "HTML",
    languageId: "html",
    difficulty: "easy",
    code: `<h1>Title</h1>
<h2>Subtitle</h2>
<p>A paragraph.</p>`,
    question: "How many block-level elements are there?",
    options: ["1", "2", "3", "0"],
    correctAnswer: 2,
    explanation: "<h1>, <h2>, and <p> are all block-level elements — they each start on a new line and take full width."
  },
  {
    id: "html-2",
    language: "HTML",
    languageId: "html",
    difficulty: "easy",
    code: `<a href="page.html" target="_blank" rel="noopener noreferrer">Click</a>`,
    question: "What does target='_blank' do?",
    options: [
      "Opens link in same tab",
      "Opens link in a new tab/window",
      "Disables the link",
      "Opens link in an iframe"
    ],
    correctAnswer: 1,
    explanation: "target='_blank' tells the browser to open the linked URL in a new browsing context (new tab or window)."
  },
  {
    id: "html-3",
    language: "HTML",
    languageId: "html",
    difficulty: "medium",
    code: `<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>`,
    question: "What does <ul> render as?",
    options: [
      "A numbered list (1, 2, 3...)",
      "A bulleted list",
      "A table",
      "A definition list"
    ],
    correctAnswer: 1,
    explanation: "<ul> is an Unordered List — items are shown with bullet points. Use <ol> for a numbered (ordered) list."
  }
];
