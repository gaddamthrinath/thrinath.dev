import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_3_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q10',
    number: 10,
    examNumber: 6,
    topicId: 'arrays-data',
    topicLabel: 'Arrays & Data Structures',
    difficulty: 'Beginner',
    title: 'Array.map() with an early empty return',
    questionText:
      'What does `[1, 2, 3].map(num => { if (num > 1) return; return num * 2; })` return?',
    options: [
      {
        id: 'A',
        text: '[undefined, 4, 6]',
        feedback:
          'Check the condition carefully: `num > 1` is `false` for `1` (so `1 * 2 = 2`), and `true` for `2` and `3` (which hit the empty `return;`).',
      },
      {
        id: 'B',
        text: '[2, 4, 6]',
        feedback:
          'For `2` and `3`, the `if (num > 1) return;` branch executes before `return num * 2;` is reached.',
      },
      {
        id: 'C',
        text: '[2, undefined, undefined]',
        feedback:
          'Correct. `.map()` always returns an array of the same length as the input, and a bare `return;` statement returns `undefined`.',
      },
      {
        id: 'D',
        text: '[2]',
        feedback:
          '`.map()` transforms elements 1-to-1 and never drops elements when `undefined` is returned. Removing elements requires `.filter()` or `.flatMap()`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`.map()` preserves array length and stores `undefined` whenever the callback returns nothing, producing `[2, undefined, undefined]`.',
      conceptExplanation: [
        '`Array.prototype.map()` is a 1-to-1 transformation method: given an array of length `N`, it calls your callback for each element and always returns a new array of length `N`.',
        'A common mistake is treating `.map()` like a combined filter-and-map by writing `if (!valid) return;`. In JavaScript, a bare `return;` with no expression explicitly returns `undefined`—and `.map()` dutifully puts `undefined` into the resulting array at that index.',
      ],
      stepByStep: [
        'Iteration 0 (`num = 1`): `1 > 1` is `false`. Reaches `return 1 * 2` → `2`.',
        'Iteration 1 (`num = 2`): `2 > 1` is `true`. Executes `return;` → `undefined`.',
        'Iteration 2 (`num = 3`): `3 > 1` is `true`. Executes `return;` → `undefined`.',
        'Final array: `[2, undefined, undefined]`.',
      ],
      executionTable: [
        { step: 'Index 0', expression: 'num = 1', state: '1 > 1 -> false', result: '2' },
        { step: 'Index 1', expression: 'num = 2', state: '2 > 1 -> true (early return;)', result: 'undefined' },
        { step: 'Index 2', expression: 'num = 3', state: '3 > 1 -> true (early return;)', result: 'undefined' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '[undefined, 4, 6]',
          reason:
            'Inverts the `if (num > 1)` condition as if it were `if (num <= 1)`.',
        },
        {
          optionId: 'B',
          optionText: '[2, 4, 6]',
          reason:
            'Ignores the `if (num > 1) return;` statement completely.',
        },
        {
          optionId: 'D',
          optionText: '[2]',
          reason:
            'Confuses `.map()` with `.filter()`. `.map()` never skips indices when you return `undefined`.',
        },
      ],
      additionalExamples: [
        {
          title: 'How to filter and transform in one pass using flatMap()',
          lang: 'js',
          code: `const result = [1, 2, 3].flatMap((num) => (num > 1 ? [] : [num * 2]));
console.log(result); // [2]

// Or more explicitly: filter first, then map
const clean = [1, 2, 3]
  .filter((num) => num <= 1)
  .map((num) => num * 2);`,
        },
      ],
      realWorldUseCases: [
        'In React JSX, doing `items.map(item => { if (!item.active) return; return <Row ... /> })` works accidentally in React because React ignores `undefined` children, but doing the same thing in a Node.js API response leaves `null`s inside JSON arrays (`[item, null, null]`).',
      ],
      interviewPoints: [
        'Remember: `.map()` skips **empty slots** in sparse arrays (`new Array(3)`), whereas explicit `undefined` elements (`[undefined]`) are visited normally.',
      ],
    },
  },
  {
    id: 'q11',
    number: 11,
    examNumber: 16,
    topicId: 'arrays-data',
    topicLabel: 'Arrays & Data Structures',
    difficulty: 'Beginner',
    title: 'Array.reduce() without an initial accumulator',
    questionText: 'What is the value of `result`?',
    codeSnippet: `const arr = [1, 2, 3, 4];
const result = arr.reduce((acc, cur) => acc + cur);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'NaN',
        feedback:
          'When no initial value is provided, `acc` starts as `arr[0]` (`1`), not `undefined`. Adding `undefined + 1` would be `NaN`, which is why JS avoids it when the array is non-empty.',
      },
      {
        id: 'B',
        text: '9',
        feedback:
          'Element `1` is not skipped—it is used as the initial `acc` value, so `1 + 2 + 3 + 4 = 10`.',
      },
      {
        id: 'C',
        text: '10',
        feedback:
          'Correct. Without an initialValue argument, `reduce()` initializes `acc = arr[0]` (`1`) and starts iterating `cur` at index `1` (`2`), summing `1 + 2 + 3 + 4 = 10`.',
      },
      {
        id: 'D',
        text: 'undefined',
        feedback:
          'The arrow function implicitly returns `acc + cur` on each step, so `reduce()` returns the final accumulated sum `10`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'Omitting the second argument causes `acc` to start at `arr[0]` (`1`), and the reducer runs 3 times (`1+2`, `3+3`, `6+4`), returning `10`.',
      conceptExplanation: [
        '`Array.prototype.reduce(callback, initialValue)` has two distinct initialization modes:',
        '1. **With `initialValue`**: `acc` starts as `initialValue`, and `cur` starts at index `0`. The callback runs `arr.length` times.',
        '2. **Without `initialValue`**: `acc` starts as `arr[0]`, and `cur` starts at index `1`. The callback runs `arr.length - 1` times.',
      ],
      stepByStep: [
        '`acc` is initialized to `arr[0] = 1`.',
        'Step 1 (index 1): `acc = 1, cur = 2` → returns `3`.',
        'Step 2 (index 2): `acc = 3, cur = 3` → returns `6`.',
        'Step 3 (index 3): `acc = 6, cur = 4` → returns `10`.',
      ],
      executionTable: [
        { step: 'Init', expression: 'No initialValue passed', state: 'acc = arr[0] (1)', result: 'Starts at index 1' },
        { step: '1', expression: '1 + 2', state: 'acc = 1, cur = 2', result: '3' },
        { step: '2', expression: '3 + 3', state: 'acc = 3, cur = 3', result: '6' },
        { step: '3', expression: '6 + 4', state: 'acc = 6, cur = 4', result: '10' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'NaN',
          reason:
            'People often assume `acc` starts as `undefined` when omitted, which would make `undefined + 1 === NaN`. In fact, JS uses the first array element.',
        },
        {
          optionId: 'B',
          optionText: '9',
          reason:
            'Misremembers the sum (`2 + 3 + 4 = 9`) under the false belief that index 0 is skipped completely.',
        },
        {
          optionId: 'D',
          optionText: 'undefined',
          reason:
            'Only happens if you write a block body `{ acc + cur }` without a `return` keyword.',
        },
      ],
      additionalExamples: [
        {
          title: 'Two critical reasons to almost always pass an initialValue',
          lang: 'js',
          code: `// Trap 1: Empty array crashes without initialValue!
// [].reduce((acc, cur) => acc + cur); // TypeError: Reduce of empty array with no initial value

// Safe with initialValue:
[].reduce((acc, cur) => acc + cur, 0); // 0

// Trap 2: Object arrays break without initialValue!
const cart = [{ price: 10 }, { price: 20 }];
// cart.reduce((acc, item) => acc + item.price); // "[object Object]20"!
cart.reduce((acc, item) => acc + item.price, 0); // 30`,
        },
      ],
      realWorldUseCases: [
        'Summing order totals, grouping API records by key, or flattening paginated responses in Node.js—always pass `0`, `{}`, or `[]` as the initial value so empty database results never crash your service.',
      ],
      interviewPoints: [
        'Know the empty-array rule: `[].reduce(fn)` throws `TypeError`, whereas `[{x: 5}].reduce(fn)` returns `{x: 5}` without ever calling `fn`!',
      ],
    },
  },
  {
    id: 'q12',
    number: 12,
    examNumber: 20,
    topicId: 'arrays-data',
    topicLabel: 'Arrays & Data Structures',
    difficulty: 'Beginner',
    title: 'Extracting unique values with Set and spread',
    questionText:
      'What is the cleanest one-liner to extract an array of unique `userId` values from `const orders = [{userId: 1}, {userId: 2}, {userId: 1}]`?',
    options: [
      {
        id: 'A',
        text: '[...new Set(orders.map(o => o.userId))]',
        feedback:
          'Correct. `.map()` pulls out `[1, 2, 1]`, `new Set(...)` removes duplicates in O(n) average time, and `[...set]` converts it back to an array `[1, 2]`.',
      },
      {
        id: 'B',
        text: 'Object.keys(orders.map(o => o.userId))',
        feedback:
          '`Object.keys()` on an array returns the stringified array indices `["0", "1", "2"]`, not unique `userId` values.',
      },
      {
        id: 'C',
        text: 'Array.from(orders.filter(o => o.userId))',
        feedback:
          '`.filter(o => o.userId)` keeps every object with a truthy `userId`—it neither extracts the IDs nor deduplicates them.',
      },
      {
        id: 'D',
        text: 'orders.map(o => o.userId).unique()',
        feedback:
          'JavaScript arrays do not have a built-in `.unique()` method, so calling it throws a `TypeError`.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`[...new Set(orders.map(o => o.userId))]` extracts all IDs, deduplicates them via `Set`, and spreads them back into `[1, 2]`.',
      conceptExplanation: [
        '`Set` is a built-in ES6 collection that stores only unique values (using `SameValueZero` equality) while preserving insertion order.',
        'Combining `.map()` with `new Set(...)` and the spread operator `[...]` is the standard idiomatic JavaScript pattern for deduplicating primitives in O(n) average time—much faster than `arr.filter((v, i) => arr.indexOf(v) === i)`, which is O(n²).',
      ],
      stepByStep: [
        '`orders.map(o => o.userId)` produces `[1, 2, 1]`.',
        '`new Set([1, 2, 1])` creates `Set(2) { 1, 2 }`.',
        '`[...set]` iterates the `Set` and builds a new array `[1, 2]`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'Object.keys(orders.map(o => o.userId))',
          reason:
            'Because arrays are objects whose keys are `"0"`, `"1"`, `"2"`, `Object.keys([1, 2, 1])` evaluates to `["0", "1", "2"]`.',
        },
        {
          optionId: 'C',
          optionText: 'Array.from(orders.filter(o => o.userId))',
          reason:
            'Returns the original array of order objects (skipping any with falsy `userId: 0`!) without extracting `userId` or deduplicating.',
        },
        {
          optionId: 'D',
          optionText: 'orders.map(o => o.userId).unique()',
          reason:
            'Unlike Ruby or Lodash, native `Array.prototype` has no `.unique()` method.',
        },
      ],
      additionalExamples: [
        {
          title: 'Deduplicating objects by a property using Map',
          lang: 'js',
          code: `const orders = [
  { userId: 1, total: 20 },
  { userId: 2, total: 50 },
  { userId: 1, total: 35 },
];

// Keep one order object per unique userId:
const uniqueByUser = [...new Map(orders.map((o) => [o.userId, o])).values()];`,
          caption: '`Set` deduplicates objects by reference, so two `{ userId: 1 }` objects are NOT equal in a `Set`. Use `Map` keyed by `userId` to deduplicate objects by ID.',
        },
      ],
      realWorldUseCases: [
        'Collecting unique `userId`s from an orders list to run a single batched SQL `WHERE id = ANY($1)` query instead of N+1 queries.',
      ],
      interviewPoints: [
        'Be ready to explain time complexity: `[...new Set(arr)]` is **O(n)**, whereas `.filter((x, i) => arr.indexOf(x) === i)` is **O(n²)**.',
        'Also note `Array.from(new Set(...))` works identically to `[...new Set(...)]`.',
      ],
    },
  },
  {
    id: 'q13',
    number: 13,
    examNumber: 29,
    topicId: 'arrays-data',
    topicLabel: 'Arrays & Data Structures',
    difficulty: 'Beginner',
    title: 'Mutating vs. non-mutating array methods (splice vs. slice)',
    questionText: 'Which array method mutates the original array in place?',
    options: [
      {
        id: 'A',
        text: 'filter()',
        feedback:
          '`filter()` is non-mutating—it always returns a brand-new array containing elements that pass the predicate.',
      },
      {
        id: 'B',
        text: 'flatMap()',
        feedback:
          '`flatMap()` maps and flattens by one level into a new array without modifying the original array.',
      },
      {
        id: 'C',
        text: 'slice()',
        feedback:
          '`slice(start, end)` returns a shallow copy of a portion of the array and leaves the original array untouched.',
      },
      {
        id: 'D',
        text: 'splice()',
        feedback:
          'Correct. `splice(start, deleteCount, ...items)` modifies the original array directly by removing or inserting elements in place, and returns the deleted items.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      correctSummary:
        '`splice()` mutates the array in place (and returns the removed elements), while `filter()`, `flatMap()`, and `slice()` all return new arrays.',
      conceptExplanation: [
        'One of the highest-value habits in JavaScript—especially when working with React state, Redux, or shared Node.js data—is knowing immediately which array methods mutate in place and which return a new array.',
        '`slice()` vs. `splice()` is a classic pair that trips people up because their names differ by one letter:',
        '- `slice(start, end)`: **non-mutating**. Extracts a shallow copy from `start` up to (not including) `end`.',
        '- `splice(start, deleteCount, ...items)`: **mutating**. Cuts out `deleteCount` elements starting at `start`, optionally inserts `items`, alters `arr.length`, and returns an array of the **removed** elements.',
      ],
      stepByStep: [
        'Start with `const nums = [10, 20, 30, 40];`.',
        'Calling `nums.slice(1, 3)` returns `[20, 30]`, and `nums` is still `[10, 20, 30, 40]`.',
        'Calling `nums.splice(1, 2, 99)` mutates `nums` to `[10, 99, 40]` and returns `[20, 30]`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'filter()',
          reason: '`filter()` always allocates and returns a new filtered array.',
        },
        {
          optionId: 'B',
          optionText: 'flatMap()',
          reason: '`flatMap()` is equivalent to `.map().flat(1)` and returns a new array.',
        },
        {
          optionId: 'C',
          optionText: 'slice()',
          reason: '`slice()` is non-mutating and often used specifically to copy an array (`arr.slice()`).',
        },
      ],
      additionalExamples: [
        {
          title: 'ES2023 non-mutating alternative: toSpliced()',
          lang: 'js',
          code: `const original = ['a', 'b', 'c', 'd'];

// Non-mutating removal/replacement (ES2023+)
const updated = original.toSpliced(1, 2, 'X');
console.log(original); // ['a', 'b', 'c', 'd'] (untouched)
console.log(updated);  // ['a', 'X', 'd']`,
        },
      ],
      realWorldUseCases: [
        'In React, writing `items.splice(index, 1); setItems(items);` mutates the existing state array and passes the same array reference back to `setItems`, causing React to skip re-rendering.',
      ],
      interviewPoints: [
        'ES2023 added safe non-mutating counterparts to classic mutators: `toSorted()` (vs. `sort()`), `toReversed()` (vs. `reverse()`), `toSpliced()` (vs. `splice()`), and `with(index, val)`.',
      ],
    },
  },
  {
    id: 'q14',
    number: 14,
    examNumber: 40,
    topicId: 'arrays-data',
    topicLabel: 'Arrays & Data Structures',
    difficulty: 'Beginner',
    title: 'Default Array.sort() lexicographical ordering',
    questionText: 'What does `[10, 2, 1].sort()` return in JavaScript?',
    options: [
      {
        id: 'A',
        text: '[1, 10, 2]',
        feedback:
          'Correct. Without a comparator, `.sort()` converts elements to strings (`"10"`, `"2"`, `"1"`) and sorts them alphabetically by UTF-16 code units, so `"10"` comes before `"2"`.',
      },
      {
        id: 'B',
        text: '[10, 2, 1]',
        feedback:
          '`.sort()` does reorder the array, just not numerically—it sorts elements as strings.',
      },
      {
        id: 'C',
        text: 'TypeError',
        feedback:
          'Calling `.sort()` with no arguments is completely valid and uses default UTF-16 string comparison.',
      },
      {
        id: 'D',
        text: '[1, 2, 10]',
        feedback:
          'Numeric sorting only happens when you explicitly pass a comparator function like `(a, b) => a - b`.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        'Default `.sort()` converts elements to strings and compares UTF-16 code units, producing `[1, 10, 2]`.',
      conceptExplanation: [
        'JavaScript arrays are untyped—they can hold numbers, strings, booleans, and objects mixed together. Because there is no single universal numeric order for mixed types, the ECMAScript spec defines default `Array.prototype.sort()` (with no comparator) to convert every non-`undefined` element to a **string** and compare UTF-16 code unit order.',
        'In string comparison, `"10"` is compared character-by-character against `"2"`. Since character `"1"` (code unit 49) is less than `"2"` (code unit 50), `"10"` sorts *before* `"2"`.',
        'Also remember: `sort()` mutates the array **in place** and returns a reference to that same array.',
      ],
      stepByStep: [
        'Convert elements to strings for comparison: `10` → `"10"`, `2` → `"2"`, `1` → `"1"`.',
        'Compare `"1"` vs `"10"`: first characters match (`"1"`), shorter string `"1"` comes first.',
        'Compare `"10"` vs `"2"`: first character `"1"` < `"2"`, so `"10"` comes before `"2"`.',
        'Final sorted array (and mutated original): `[1, 10, 2]`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: '[10, 2, 1]',
          reason: 'Assumes `.sort()` does nothing without a callback.',
        },
        {
          optionId: 'C',
          optionText: 'TypeError',
          reason: 'The comparator callback is optional.',
        },
        {
          optionId: 'D',
          optionText: '[1, 2, 10]',
          reason:
            'The #1 JS sorting misconception—thinking `.sort()` sorts numbers numerically by default.',
        },
      ],
      additionalExamples: [
        {
          title: 'Numeric sorting and non-mutating toSorted()',
          lang: 'js',
          code: `const nums = [10, 2, 1];

// Safe numeric ascending without mutating nums:
const asc = nums.toSorted((a, b) => a - b); // [1, 2, 10]
const desc = nums.toSorted((a, b) => b - a); // [10, 2, 1]

// Warning: sort() mutates in place!
nums.sort((a, b) => a - b);
console.log(nums); // [1, 2, 10]`,
        },
      ],
      realWorldUseCases: [
        'Sorting prices, latencies, or pagination page numbers (`[1, 2, 10]`) in UI tables or Node.js endpoints—forgetting `(a, b) => a - b` puts page 10 right after page 1.',
        'When sorting human-readable strings (like names with accents or case differences), use `a.localeCompare(b)` rather than default UTF-16 sorting (where `"Z"` sorts before `"a"`).',
      ],
      interviewPoints: [
        'Since ES2019, `Array.prototype.sort()` is guaranteed to be **stable** (items that compare equal keep their original relative order).',
        'Always mention `sort()` mutates in place; copy first (`[...arr].sort(...)`) or use `arr.toSorted(...)`.',
      ],
    },
  },
];
