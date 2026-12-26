import type { Operation } from "./languages";

/**
 * Extra comparison topics: stack (LIFO), queue (FIFO), binary search and
 * recursion, across Python, JavaScript, Java, C++, C and C#.
 *
 * Keyed by language id; every language lists the same four operation ids in
 * the same order, so the implementations line up in the comparison matrix.
 */
export const compareExtraByLanguage: Record<string, Operation[]> = {
  python: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with a List",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. Python needs no special class, a plain list is a stack because append and pop at the end are both O(1). It is the natural shape for undo history, matching brackets, and backtracking: the most recent thing is always the first thing you take back.",
      code: `# A list is a stack: append pushes, pop removes from the same end
undo = []
undo.append("type A")    # push
undo.append("type B")
print("top:", undo[-1])  # peek: look without removing

print("undone:", undo.pop())  # last in, first out
print("undone:", undo.pop())
print("empty:", len(undo) == 0)
# undo.pop() now would raise IndexError: always check first`,
      output: `top: type B
undone: type B
undone: type A
empty: True`,
      steps: [
        "Lines 3-4 and 7: append pushes onto the top and pop removes from that same end, both O(1)",
        "Line 5: undo[-1] peeks at the top without removing it",
        "Lines 4 and 7: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 9-10: Check len(stack) == 0 (or just 'not stack') before popping; empty pop raises IndexError",
        "Lines 1-10: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with deque",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. Use collections.deque, not a list: list.pop(0) shifts every remaining element and costs O(n), while deque.popleft is O(1). Queues drive task workers, print spoolers and breadth-first search, anywhere work must be handled in arrival order.",
      code: `from collections import deque

# deque is built for fast removal from the front; list.pop(0) is O(n)
tasks = deque()
tasks.append("email")    # enqueue at the back
tasks.append("report")
tasks.append("backup")

print("front:", tasks[0])        # peek
print("done:", tasks.popleft())  # dequeue: first in, first out
print("done:", tasks.popleft())
print("waiting:", len(tasks), tasks[0])`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Lines 5 and 10: append enqueues at the back, popleft dequeues from the front, both O(1)",
        "Line 9: tasks[0] peeks at the front item without removing it",
        "Lines 5 and 10: First in, first out: 'email' arrived first, so it is processed first",
        "Line 3: Never use list.pop(0) as a queue; it shifts everything and is O(n) per call",
        "Lines 1-12: Real uses: task queues, job schedulers and breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted list by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. The catch is absolute: the data must already be sorted, or the answer is meaningless.",
      code: `import bisect

def binary_search(values, target):
    lo, hi = 0, len(values) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if values[mid] == target:
            return mid
        if values[mid] < target:
            lo = mid + 1   # target is in the right half
        else:
            hi = mid - 1   # target is in the left half
    return -1              # halves met: not present

numbers = [2, 5, 8, 12, 16, 23, 38, 56]  # must be sorted
print("23 at index", binary_search(numbers, 23))
print("10 not found (" + str(binary_search(numbers, 10)) + ")")
# Built-in: bisect finds the insertion point in a sorted list
print("built-in:", bisect.bisect_left(numbers, 23))`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        "Line 15: The list must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 5-12: Each step checks the middle and discards half the range, giving O(log n)",
        "Lines 4-5: lo and hi are the inclusive bounds of the range still worth checking",
        "Line 13: When lo passes hi the value is absent, reported here as -1",
        "Lines 18-19: In real code use the bisect module: bisect_left gives the insertion point",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive function solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and memoization fixes it by caching each answer once. Every nested call also consumes a stack frame, so unbounded depth ends in RecursionError.",
      code: `from functools import lru_cache

def factorial(n):
    if n <= 1:             # base case: stop recursing
        return 1
    return n * factorial(n - 1)  # smaller problem each call

@lru_cache(maxsize=None)   # memoization: remember past answers
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("5! =", factorial(5))
print("fib(10) =", fib(10))
# Without the cache fib is exponential; very deep recursion
# (around 1000 frames by default) raises RecursionError`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 4-5 and 10-11: Every recursive function needs a base case that returns without calling itself",
        "Lines 6 and 12: Each call must move toward the base case, here by shrinking n",
        "Lines 3-6: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 8-12: Memoization with lru_cache turns exponential fib into linear time",
        "Lines 16-17: Depth is limited (about 1000 frames by default); use a loop for very deep input",
      ],
    },
  ],
  javascript: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with an Array",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. A JavaScript array already is a stack, because push and pop at the end are both O(1). It is the natural shape for undo history, matching brackets, and backtracking: the most recent thing is always the first thing you take back.",
      code: `// An array is a stack: push and pop work on the same end
const undo = [];
undo.push("type A");
undo.push("type B");
console.log("top:", undo[undo.length - 1]); // peek (or undo.at(-1))

console.log("undone:", undo.pop()); // last in, first out
console.log("undone:", undo.pop());
console.log("empty:", undo.length === 0);
// undo.pop() on an empty array returns undefined, no error`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        "Lines 3 and 7: push adds to the top and pop removes from that same end, both O(1)",
        "Line 5: undo[undo.length - 1] or undo.at(-1) peeks at the top without removing it",
        "Lines 4 and 7: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 9-10: Check undo.length === 0 before popping; empty pop silently returns undefined",
        "Lines 1-10: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with an Array",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. JavaScript has no built-in queue, so the common start is an array with push and shift, but shift reindexes every remaining element and costs O(n). Fine for small queues; for large ones keep a head index and advance it instead of shifting.",
      code: `// First in, first out: push at the back, shift from the front
const tasks = [];
tasks.push("email");   // enqueue
tasks.push("report");
tasks.push("backup");

console.log("front:", tasks[0]);      // peek
console.log("done:", tasks.shift());  // dequeue
console.log("done:", tasks.shift());
console.log("waiting:", tasks.length, tasks[0]);
// Warning: shift() reindexes the whole array, O(n) per call.
// For big queues keep a head index instead of shifting.`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Lines 3 and 8: push enqueues at the back, shift dequeues from the front",
        "Line 7: tasks[0] peeks at the front item without removing it",
        "Lines 3 and 8: First in, first out: 'email' arrived first, so it is processed first",
        "Lines 11-12: shift() is O(n) because every element moves; use a head index for big queues",
        "Lines 1-12: Real uses: task queues, job schedulers and breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted array by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. JavaScript ships no built-in binary search, so this loop is the standard answer; the data must already be sorted.",
      code: `function binarySearch(values, target) {
  let lo = 0;
  let hi = values.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (values[mid] === target) return mid;
    if (values[mid] < target) lo = mid + 1; // right half
    else hi = mid - 1;                      // left half
  }
  return -1; // not present
}

const numbers = [2, 5, 8, 12, 16, 23, 38, 56]; // must be sorted
console.log("23 at index", binarySearch(numbers, 23));
console.log("10 not found (" + binarySearch(numbers, 10) + ")");
// No built-in binary search in JS: includes/indexOf scan linearly,
// so this hand-written loop (or a library) is the standard answer`,
      output: `23 at index 5
10 not found (-1)`,
      steps: [
        "Line 13: The array must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 4-8: Each step checks the middle and discards half the range, giving O(log n)",
        "Lines 2-4: lo and hi are the inclusive bounds of the range still worth checking",
        "Line 10: When lo passes hi the value is absent, reported here as -1",
        "Lines 16-17: There is no built-in binary search; includes and indexOf are linear scans",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive function solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and memoization with a Map fixes it by caching each answer once. Every nested call also consumes a stack frame, so very deep recursion overflows with a RangeError.",
      code: `function factorial(n) {
  if (n <= 1) return 1;        // base case
  return n * factorial(n - 1); // smaller problem
}

// Memoization: cache each answer so fib stays linear, not exponential
const memo = new Map();
function fib(n) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const result = fib(n - 1) + fib(n - 2);
  memo.set(n, result);
  return result;
}

console.log("5! =", factorial(5));
console.log("fib(10) =", fib(10));
// Each call adds a stack frame; tens of thousands of nested
// calls overflow the stack with a RangeError`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 2 and 9: Every recursive function needs a base case that returns without calling itself",
        "Lines 3 and 11: Each call must move toward the base case, here by shrinking n",
        "Lines 1-4: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 6-13: Memoization with a Map turns exponential fib into linear time",
        "Lines 18-19: Very deep recursion overflows the stack (RangeError); use a loop instead",
      ],
    },
  ],
  java: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with ArrayDeque",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. Java's old Stack class is legacy; the documentation recommends ArrayDeque used through the Deque interface, with push, pop and peek all O(1). It is the natural shape for undo history, matching brackets, and backtracking: the most recent thing is always the first thing you take back.",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayDeque is the recommended stack (the old Stack class is legacy)
        Deque<String> undo = new ArrayDeque<>();
        undo.push("type A");
        undo.push("type B");
        System.out.println("top: " + undo.peek()); // look, do not remove

        System.out.println("undone: " + undo.pop()); // last in, first out
        System.out.println("undone: " + undo.pop());
        System.out.println("empty: " + undo.isEmpty());
        // pop() on an empty deque throws NoSuchElementException
    }
}`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        "Lines 7-11: push adds to the top, pop removes it, peek reads it, all O(1)",
        "Lines 5-6: Prefer ArrayDeque over the legacy Stack class, as the docs recommend",
        "Lines 8 and 11: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 13-14: Check isEmpty() before popping; empty pop throws NoSuchElementException",
        "Lines 1-16: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with ArrayDeque",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. ArrayDeque behind the Queue interface gives offer, poll and peek in O(1) without the synchronization overhead of LinkedList-based queues. Queues drive task workers, print spoolers and breadth-first search, anywhere work must be handled in arrival order.",
      code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        // ArrayDeque: offer adds at the back, poll removes from the front
        Queue<String> tasks = new ArrayDeque<>();
        tasks.offer("email");   // enqueue
        tasks.offer("report");
        tasks.offer("backup");

        System.out.println("front: " + tasks.peek());
        System.out.println("done: " + tasks.poll()); // first in, first out
        System.out.println("done: " + tasks.poll());
        System.out.println("waiting: " + tasks.size() + " " + tasks.peek());
        // poll()/peek() return null when empty instead of throwing
    }
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Lines 7 and 12: offer enqueues at the back, poll dequeues from the front, both O(1)",
        "Line 11: peek reads the front item without removing it",
        "Lines 7 and 12: First in, first out: 'email' arrived first, so it is processed first",
        "Line 15: poll and peek return null on an empty queue; remove and element throw instead",
        "Lines 1-17: Real uses: task queues, job schedulers and breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted array by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. The midpoint is written as lo + (hi - lo) / 2 because (lo + hi) can overflow int on huge arrays. The data must already be sorted.",
      code: `import java.util.*;

public class Main {
    static int binarySearch(int[] values, int target) {
        int lo = 0, hi = values.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
            if (values[mid] == target) return mid;
            if (values[mid] < target) lo = mid + 1; // right half
            else hi = mid - 1;                      // left half
        }
        return -1; // not present
    }

    public static void main(String[] args) {
        int[] numbers = {2, 5, 8, 12, 16, 23, 38, 56}; // must be sorted
        System.out.println("23 at index " + binarySearch(numbers, 23));
        System.out.println("10 not found (" + binarySearch(numbers, 10) + ")");
        // Built-in: Arrays.binarySearch (negative result means absent)
        System.out.println("built-in: " + Arrays.binarySearch(numbers, 23));
    }
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        "Line 16: The array must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 6-10: Each step checks the middle and discards half the range, giving O(log n)",
        "Line 7: lo + (hi - lo) / 2 avoids the int overflow that (lo + hi) / 2 can hit",
        "Line 12: When lo passes hi the value is absent, reported here as -1",
        "Lines 19-20: In real code use Arrays.binarySearch; a negative result means absent",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive method solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and memoization with a HashMap fixes it by caching each answer once. Java has no tail-call optimization, so deep recursion ends in StackOverflowError.",
      code: `import java.util.*;

public class Main {
    static long factorial(int n) {
        if (n <= 1) return 1;        // base case
        return n * factorial(n - 1); // smaller problem
    }

    static long fib(int n, Map<Integer, Long> memo) {
        if (n < 2) return n;
        if (memo.containsKey(n)) return memo.get(n); // cached answer
        long result = fib(n - 1, memo) + fib(n - 2, memo);
        memo.put(n, result);
        return result;
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
        System.out.println("fib(10) = " + fib(10, new HashMap<>()));
        // No tail-call optimization: deep recursion ends in
        // StackOverflowError, so prefer a loop for very deep input
    }
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 5 and 10: Every recursive method needs a base case that returns without calling itself",
        "Lines 6 and 12: Each call must move toward the base case, here by shrinking n",
        "Lines 4-7: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 9-14: Memoization with a HashMap turns exponential fib into linear time",
        "Lines 20-21: No tail-call optimization: deep recursion throws StackOverflowError",
      ],
    },
  ],
  cpp: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with std::stack",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. std::stack is an adapter that exposes only push, top and pop over an underlying deque, so the LIFO discipline is enforced by the type itself. Note that pop returns nothing: read top first, then pop. It is the natural shape for undo history, matching brackets, and backtracking.",
      code: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

int main() {
    stack<string> undo;      // adapter over deque by default
    undo.push("type A");
    undo.push("type B");
    cout << "top: " << undo.top() << "\\n"; // peek: look, do not remove

    cout << "undone: " << undo.top() << "\\n"; // pop returns nothing,
    undo.pop();                                // so read top() first
    cout << "undone: " << undo.top() << "\\n";
    undo.pop();
    cout << boolalpha << "empty: " << undo.empty() << "\\n";
    // top()/pop() on an empty stack is undefined behavior: check empty()
    return 0;
}`,
      output: `top: type B
undone: type B
undone: type A
empty: true`,
      steps: [
        "Lines 8-13: push adds to the top, top peeks at it, pop removes it, all O(1)",
        "Lines 12-13: pop returns void, so read top() first and only then pop",
        "Lines 9 and 12-13: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 16-17: top or pop on an empty stack is undefined behavior; check empty() first",
        "Lines 1-19: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with std::queue",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. std::queue is an adapter over a deque exposing push, front and pop, all O(1). As with std::stack, pop returns nothing, so read front before popping. Queues drive task workers, print spoolers and breadth-first search, anywhere work must be handled in arrival order.",
      code: `#include <iostream>
#include <queue>
#include <string>
using namespace std;

int main() {
    queue<string> tasks;     // first in, first out
    tasks.push("email");     // enqueue at the back
    tasks.push("report");
    tasks.push("backup");

    cout << "front: " << tasks.front() << "\\n"; // peek
    cout << "done: " << tasks.front() << "\\n";  // pop returns nothing
    tasks.pop();
    cout << "done: " << tasks.front() << "\\n";
    tasks.pop();
    cout << "waiting: " << tasks.size() << " " << tasks.front() << "\\n";
    return 0;
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Lines 8 and 12-14: push enqueues at the back, front peeks, pop dequeues, all O(1)",
        "Lines 13-14: pop returns void, so read front() first and only then pop",
        "Lines 8 and 13-14: First in, first out: 'email' arrived first, so it is processed first",
        "Lines 12-14: front or pop on an empty queue is undefined behavior; check empty() first",
        "Lines 1-19: Real uses: task queues, job schedulers and breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted container by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. The midpoint is written as lo + (hi - lo) / 2 to avoid overflow, and the data must already be sorted.",
      code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& values, int target) {
    int lo = 0, hi = (int)values.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
        if (values[mid] == target) return mid;
        if (values[mid] < target) lo = mid + 1; // right half
        else hi = mid - 1;                      // left half
    }
    return -1; // not present
}

int main() {
    vector<int> numbers = {2, 5, 8, 12, 16, 23, 38, 56}; // sorted
    cout << "23 at index " << binarySearch(numbers, 23) << "\\n";
    cout << "10 not found (" << binarySearch(numbers, 10) << ")\\n";
    // Built-in: lower_bound gives the first position >= target
    auto it = lower_bound(numbers.begin(), numbers.end(), 23);
    cout << "built-in: " << (it - numbers.begin()) << "\\n";
    return 0;
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        "Line 18: The container must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 8-12: Each step checks the middle and discards half the range, giving O(log n)",
        "Line 9: lo + (hi - lo) / 2 avoids the overflow that (lo + hi) / 2 can hit",
        "Line 14: When lo passes hi the value is absent, reported here as -1",
        "Lines 1 and 21-22: In real code use std::lower_bound or std::binary_search from <algorithm>",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive function solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and memoization in a vector fixes it by caching each answer once. Every nested call consumes stack memory, so recursion tens of thousands deep crashes the program.",
      code: `#include <iostream>
#include <vector>
using namespace std;

long long factorial(int n) {
    if (n <= 1) return 1;        // base case
    return n * factorial(n - 1); // smaller problem
}

long long fib(int n, vector<long long>& memo) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n]; // cached answer
    return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
}

int main() {
    cout << "5! = " << factorial(5) << "\\n";
    vector<long long> memo(11, -1);    // -1 means "not computed yet"
    cout << "fib(10) = " << fib(10, memo) << "\\n";
    // Every call uses a stack frame; recursion tens of thousands
    // deep overflows the stack and crashes the program
    return 0;
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 6 and 11: Every recursive function needs a base case that returns without calling itself",
        "Lines 7 and 13: Each call must move toward the base case, here by shrinking n",
        "Lines 5-8: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 10-13 and 18: Memoization in a vector turns exponential fib into linear time",
        "Lines 20-21: Deep recursion overflows the stack and crashes; use a loop when depth is unbounded",
      ],
    },
  ],
  c: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with an Array and Top Index",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. C has no built-in stack, so you build one from a fixed array plus a top index that doubles as the count. The discipline is yours to enforce: push must refuse when full instead of writing past the array, and pop must signal empty instead of reading below it. This is the shape behind undo history and bracket matching.",
      code: `#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#define CAPACITY 8

/* No built-in stack in C: a fixed array plus a top index.
   top is the count, so the top element is items[top - 1]. */
static const char *items[CAPACITY];
static int top = 0;

static bool push(const char *value) {
    if (top == CAPACITY) return false; /* full: refuse, do not overflow */
    items[top++] = value;
    return true;
}

static const char *pop(void) {
    if (top == 0) return NULL;         /* empty: caller must check */
    return items[--top];
}

int main(void) {
    push("type A");
    push("type B");
    printf("top: %s\\n", items[top - 1]); /* peek */
    printf("undone: %s\\n", pop());       /* last in, first out */
    printf("undone: %s\\n", pop());
    printf("empty: %d\\n", top == 0);     /* C prints bool as 1 or 0 */
    return 0;
}`,
      output: `top: type B
undone: type B
undone: type A
empty: 1`,
      steps: [
        "Lines 7-10 and 26: top is both the count and the next free slot; the top element is items[top - 1]",
        "Lines 12-20: push and pop only move the index, so both are O(1)",
        "Lines 25 and 27: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 13 and 19: Bounds are manual: push refuses when full, pop returns NULL when empty",
        "Lines 1-31: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) as a Circular Buffer",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. In C the classic implementation is a circular buffer: a fixed array where head and the back slot wrap around with modulo, so dequeuing never shifts the remaining elements. A separate count distinguishes full from empty, since head alone cannot.",
      code: `#include <stdbool.h>
#include <stdio.h>

#define CAPACITY 4

/* Circular buffer: head and the back slot wrap around with modulo,
   so dequeuing never shifts the remaining elements. */
static const char *items[CAPACITY];
static int head = 0;  /* index of the front element */
static int count = 0; /* how many slots are in use */

static bool enqueue(const char *value) {
    if (count == CAPACITY) return false;      /* full */
    items[(head + count) % CAPACITY] = value; /* back slot, wrapping */
    count++;
    return true;
}

static const char *dequeue(void) {
    if (count == 0) return NULL;              /* empty */
    const char *value = items[head];
    head = (head + 1) % CAPACITY;             /* front moves, wraps */
    count--;
    return value;
}

int main(void) {
    enqueue("email");
    enqueue("report");
    enqueue("backup");
    printf("front: %s\\n", items[head]);  /* peek */
    printf("done: %s\\n", dequeue());     /* first in, first out */
    printf("done: %s\\n", dequeue());
    printf("waiting: %d %s\\n", count, items[head]);
    return 0;
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Line 14: The back slot is (head + count) % CAPACITY, so indices wrap around the array",
        "Lines 19-23: dequeue only advances head; nothing shifts, so both operations are O(1)",
        "Lines 28 and 32: First in, first out: 'email' arrived first, so it is processed first",
        "Lines 13 and 20: count separates full from empty; enqueue refuses when full, dequeue returns NULL when empty",
        "Lines 1-36: Real uses: task queues, ring buffers for audio and network data, breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted array by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. The midpoint is written as lo + (hi - lo) / 2 to avoid overflow, and the array must already be sorted.",
      code: `#include <stdio.h>
#include <stdlib.h>

static int binary_search(const int *values, int length, int target) {
    int lo = 0, hi = length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; /* overflow-safe midpoint */
        if (values[mid] == target) return mid;
        if (values[mid] < target) lo = mid + 1; /* right half */
        else hi = mid - 1;                      /* left half */
    }
    return -1; /* not present */
}

static int compare_ints(const void *a, const void *b) {
    return *(const int *)a - *(const int *)b;
}

int main(void) {
    int numbers[] = {2, 5, 8, 12, 16, 23, 38, 56}; /* must be sorted */
    int length = (int)(sizeof(numbers) / sizeof(numbers[0]));
    printf("23 at index %d\\n", binary_search(numbers, length, 23));
    printf("10 not found (%d)\\n", binary_search(numbers, length, 10));
    /* Built-in: bsearch returns a pointer, or NULL when absent */
    int key = 23;
    int *found = bsearch(&key, numbers, length, sizeof(int), compare_ints);
    printf("built-in: %ld\\n", (long)(found - numbers));
    return 0;
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        "Line 20: The array must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 6-10: Each step checks the middle and discards half the range, giving O(log n)",
        "Line 7: lo + (hi - lo) / 2 avoids the overflow that (lo + hi) / 2 can hit",
        "Line 12: When lo passes hi the value is absent, reported here as -1",
        "Lines 24-26: In real code use bsearch from <stdlib.h>; it returns a pointer or NULL",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive function solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and a memo table fixes it by caching each answer once. C offers no protection here: deep recursion overflows the call stack and crashes, with no exception to catch.",
      code: `#include <stdio.h>

static long factorial(int n) {
    if (n <= 1) return 1;        /* base case */
    return n * factorial(n - 1); /* smaller problem */
}

/* Memo table: -1 means "not computed yet" (fib is never negative) */
static long memo[64];

static long fib(int n) {
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n]; /* cached answer */
    return memo[n] = fib(n - 1) + fib(n - 2);
}

int main(void) {
    for (int i = 0; i < 64; i++) memo[i] = -1;
    printf("5! = %ld\\n", factorial(5));
    printf("fib(10) = %ld\\n", fib(10));
    /* Deep recursion overflows the call stack and crashes;
       C has no exception to catch, so bound the depth */
    return 0;
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 4 and 12: Every recursive function needs a base case that returns without calling itself",
        "Lines 5 and 14: Each call must move toward the base case, here by shrinking n",
        "Lines 3-6: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 8-14: A memo table turns exponential fib into linear time",
        "Lines 21-22: Deep recursion crashes with no exception to catch; bound the depth or use a loop",
      ],
    },
  ],
  csharp: [
    {
      id: "stack-lifo",
      category: "Advanced",
      name: "Stack (LIFO) with Stack<T>",
      description: "A stack is last-in, first-out: you add and remove at the same end, like a pile of plates. Stack<T> in System.Collections.Generic gives Push, Pop and Peek in O(1), backed by a growable array. It is the natural shape for undo history, matching brackets, and backtracking: the most recent thing is always the first thing you take back.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // Stack<T>: Push and Pop work on the same end
        var undo = new Stack<string>();
        undo.Push("type A");
        undo.Push("type B");
        Console.WriteLine("top: " + undo.Peek()); // look, do not remove

        Console.WriteLine("undone: " + undo.Pop()); // last in, first out
        Console.WriteLine("undone: " + undo.Pop());
        Console.WriteLine("empty: " + (undo.Count == 0));
        // Pop/Peek on an empty stack throws InvalidOperationException;
        // TryPop/TryPeek return false instead
    }
}`,
      output: `top: type B
undone: type B
undone: type A
empty: True`,
      steps: [
        "Lines 10-14: Push adds to the top, Pop removes it, Peek reads it, all O(1)",
        "Line 16: Count tells you how many items are on the stack",
        "Lines 11 and 14: Last in, first out: 'type B' went in last, so it is undone first",
        "Lines 17-18: Pop on empty throws InvalidOperationException; TryPop returns false instead",
        "Lines 1-20: Real uses: undo history, bracket matching, depth-first search and backtracking",
      ],
    },
    {
      id: "queue-fifo",
      category: "Advanced",
      name: "Queue (FIFO) with Queue<T>",
      description: "A queue is first-in, first-out: items join at the back and leave from the front, like a line at a checkout. Queue<T> in System.Collections.Generic is a circular buffer under the hood, so Enqueue, Dequeue and Peek are all O(1) amortized. Queues drive task workers, print spoolers and breadth-first search, anywhere work must be handled in arrival order.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static void Main()
    {
        // Queue<T>: Enqueue at the back, Dequeue from the front
        var tasks = new Queue<string>();
        tasks.Enqueue("email");
        tasks.Enqueue("report");
        tasks.Enqueue("backup");

        Console.WriteLine("front: " + tasks.Peek());
        Console.WriteLine("done: " + tasks.Dequeue()); // first in, first out
        Console.WriteLine("done: " + tasks.Dequeue());
        Console.WriteLine("waiting: " + tasks.Count + " " + tasks.Peek());
        // Dequeue/Peek on empty throws; TryDequeue/TryPeek return false
    }
}`,
      output: `front: email
done: email
done: report
waiting: 1 backup`,
      steps: [
        "Lines 10 and 15: Enqueue adds at the back, Dequeue removes from the front, both O(1) amortized",
        "Line 14: Peek reads the front item without removing it",
        "Lines 10 and 15: First in, first out: 'email' arrived first, so it is processed first",
        "Line 18: Dequeue on empty throws InvalidOperationException; TryDequeue returns false",
        "Lines 1-20: Real uses: task queues, job schedulers and breadth-first search",
      ],
    },
    {
      id: "binary-search",
      category: "Sorting & Searching",
      name: "Binary Search by Hand",
      description: "Binary search finds a value in a sorted array by repeatedly halving the search range: check the middle, then keep only the half that can still contain the target. Eight items take at most 3 checks, a million take about 20, so it runs in O(log n) instead of the O(n) of scanning. The midpoint is written as lo + (hi - lo) / 2 to avoid overflow, and the array must already be sorted.",
      code: `using System;

class Program
{
    static int BinarySearch(int[] values, int target)
    {
        int lo = 0, hi = values.Length - 1;
        while (lo <= hi)
        {
            int mid = lo + (hi - lo) / 2; // overflow-safe midpoint
            if (values[mid] == target) return mid;
            if (values[mid] < target) lo = mid + 1; // right half
            else hi = mid - 1;                      // left half
        }
        return -1; // not present
    }

    static void Main()
    {
        int[] numbers = { 2, 5, 8, 12, 16, 23, 38, 56 }; // must be sorted
        Console.WriteLine("23 at index " + BinarySearch(numbers, 23));
        Console.WriteLine("10 not found (" + BinarySearch(numbers, 10) + ")");
        // Built-in: Array.BinarySearch (negative result means absent)
        Console.WriteLine("built-in: " + Array.BinarySearch(numbers, 23));
    }
}`,
      output: `23 at index 5
10 not found (-1)
built-in: 5`,
      steps: [
        "Line 20: The array must be sorted first; binary search on unsorted data returns nonsense",
        "Lines 8-13: Each step checks the middle and discards half the range, giving O(log n)",
        "Line 10: lo + (hi - lo) / 2 avoids the overflow that (lo + hi) / 2 can hit",
        "Line 15: When lo passes hi the value is absent, reported here as -1",
        "Lines 23-24: In real code use Array.BinarySearch; a negative result means absent",
      ],
    },
    {
      id: "recursion",
      category: "Functions",
      name: "Recursion: Factorial and Fibonacci",
      description: "A recursive method solves a problem by calling itself on a smaller version, until a base case stops the chain. Factorial is the clean example: n! is n times (n-1)!. Naive Fibonacci shows the trap, recomputing the same values exponentially many times, and memoization with a Dictionary fixes it by caching each answer once. Deep recursion throws StackOverflowException, which cannot be caught, so depth must stay bounded.",
      code: `using System;
using System.Collections.Generic;

class Program
{
    static long Factorial(int n)
    {
        if (n <= 1) return 1;              // base case
        return n * Factorial(n - 1);       // smaller problem
    }

    static long Fib(int n, Dictionary<int, long> memo)
    {
        if (n < 2) return n;
        if (memo.TryGetValue(n, out long cached)) return cached;
        long result = Fib(n - 1, memo) + Fib(n - 2, memo);
        memo[n] = result;
        return result;
    }

    static void Main()
    {
        Console.WriteLine("5! = " + Factorial(5));
        Console.WriteLine("fib(10) = " + Fib(10, new Dictionary<int, long>()));
        // Deep recursion throws StackOverflowException, which cannot
        // be caught: prefer a loop when the depth is unbounded
    }
}`,
      output: `5! = 120
fib(10) = 55`,
      steps: [
        "Lines 8 and 14: Every recursive method needs a base case that returns without calling itself",
        "Lines 9 and 16: Each call must move toward the base case, here by shrinking n",
        "Lines 6-10: Calls pile onto the call stack and unwind in reverse, multiplying on the way back",
        "Lines 12-17: Memoization with a Dictionary turns exponential fib into linear time",
        "Lines 25-26: StackOverflowException cannot be caught; use a loop when depth is unbounded",
      ],
    },
  ],
};
