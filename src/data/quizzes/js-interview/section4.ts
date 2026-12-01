import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_4_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q15',
    number: 15,
    examNumber: 7,
    topicId: 'fundamentals-internals',
    topicLabel: 'Fundamentals & Internals',
    difficulty: 'Beginner',
    title: 'IEEE 754 floating-point precision',
    questionText: 'What is the output of: `console.log(0.1 + 0.2 === 0.3);`?',
    options: [
      {
        id: 'A',
        text: 'SyntaxError',
        feedback: 'The expression is completely valid JavaScript syntax.',
      },
      {
        id: 'B',
        text: 'false',
        feedback:
          'Correct. In IEEE 754 binary floating-point representation, `0.1` and `0.2` are repeating binary fractions, so `0.1 + 0.2` evaluates to `0.30000000000000004`, which is not strictly equal to `0.3`.',
      },
      {
        id: 'C',
        text: 'true',
        feedback:
          'Mathematically `0.1 + 0.2` equals `0.3`, but in binary floating-point arithmetic, tiny rounding errors accumulate (`0.30000000000000004 !== 0.3`).',
      },
      {
        id: 'D',
        text: 'NaN',
        feedback:
          'Strict equality `===` always returns a boolean (`true` or `false`), never `NaN`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`0.1 + 0.2` produces `0.30000000000000004` in IEEE 754 binary64 math, so `=== 0.3` logs `false`.',
      conceptExplanation: [
        'This is not a JavaScript quirk—it happens in Python, Java, C, and Go too, because almost all modern languages implement **IEEE 754 double-precision (64-bit) floating-point** numbers.',
        'Just like `1 / 3` cannot be written finitely in base-10 (`0.333333...`), numbers like `1 / 10` (`0.1`) and `1 / 5` (`0.2`) are infinite repeating fractions in base-2 binary (`0.0001100110011...`).',
        'Because a 64-bit float only has 53 bits of significand precision, both `0.1` and `0.2` get rounded slightly to the nearest representable binary float. Adding those two slightly rounded numbers produces `0.30000000000000004`, which differs from the binary representation of `0.3` in the least significant bit.',
      ],
      stepByStep: [
        '`0.1` is stored in binary64 as `0.1000000000000000055511151231257827021181583404541015625`.',
        '`0.2` is stored in binary64 as `0.200000000000000011102230246251565404236316680908203125`.',
        'Adding them yields `0.3000000000000000444089209850062616169452667236328125` (displayed as `0.30000000000000004`).',
        '`0.30000000000000004 === 0.3` evaluates to `false`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'SyntaxError',
          reason: 'Valid numeric literals and `===` operator.',
        },
        {
          optionId: 'C',
          optionText: 'true',
          reason: 'Assumes exact decimal arithmetic instead of binary IEEE 754 representation.',
        },
        {
          optionId: 'D',
          optionText: 'NaN',
          reason: '`===` always produces a boolean.',
        },
      ],
      additionalExamples: [
        {
          title: 'Safe float comparisons and money arithmetic',
          lang: 'js',
          code: `// 1. Tolerance comparison using Number.EPSILON
const nearlyEqual = (a, b) => Math.abs(a - b) < Number.EPSILON;
console.log(nearlyEqual(0.1 + 0.2, 0.3)); // true

// 2. Integer minor units (cents/paise) for money!
const priceCents = 10 + 20; // 30 cents (exact integer math)
console.log(priceCents === 30); // true`,
        },
      ],
      realWorldUseCases: [
        'Payment gateways (Stripe, Razorpay) and ride-fare systems store money as **integer minor units** (cents or paise) or fixed-precision decimals, never raw floating-point dollars, so `19.99 * 3` never becomes `59.97000000000001` and fails an invoice reconciliation check.',
      ],
      interviewPoints: [
        'Note that `Number.EPSILON` (`~2.22e-16`) works for numbers around `1`, whereas for larger floats (`10000.1 + 10000.2`) you should scale the tolerance (`Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b))`) or round to fixed decimal places.',
      ],
    },
  },
  {
    id: 'q16',
    number: 16,
    examNumber: 17,
    topicId: 'fundamentals-internals',
    topicLabel: 'Fundamentals & Internals',
    difficulty: 'Beginner',
    title: 'Nullish coalescing (??) vs. Logical OR (||)',
    questionText:
      'Which operator returns the right-hand operand ONLY when the left-hand operand is `null` or `undefined` (and NOT for `0` or `""`)?',
    options: [
      {
        id: 'A',
        text: 'Optional chaining (?.)',
        feedback:
          'Optional chaining (`?.`) short-circuits property access/calls on `null` or `undefined` to return `undefined` instead of throwing—it does not provide a fallback value.',
      },
      {
        id: 'B',
        text: 'Nullish coalescing (??)',
        feedback:
          'Correct. `a ?? b` only falls back to `b` when `a` is `null` or `undefined`, preserving valid falsy values like `0`, `""`, and `false`.',
      },
      {
        id: 'C',
        text: 'Logical OR (||)',
        feedback:
          '`a || b` falls back on **any falsy value**, which unexpectedly overrides `0`, `""`, `false`, and `NaN`.',
      },
      {
        id: 'D',
        text: 'Ternary (? :)',
        feedback:
          'The ternary operator `cond ? a : b` checks general truthiness of `cond` unless you manually write `x !== null && x !== undefined ? x : fallback`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        'The nullish coalescing operator (`??`) returns the right-hand side only when the left-hand side is `null` or `undefined`.',
      conceptExplanation: [
        'For years, JavaScript developers wrote `const port = config.port || 3000;`. That works until someone intentionally passes `0` (e.g., `timeout: 0`, `discount: 0`, `page: 0`, or an empty string `""` to clear a field). Because `0`, `""`, and `false` are **falsy**, `||` treats them as missing and replaces them with the default!',
        'ES2020 introduced **nullish coalescing (`??`)**, which checks only for **nullish** values (`null` or `undefined`). Valid falsy values (`0`, `""`, `false`, `NaN`) pass right through.',
      ],
      stepByStep: [
        '`0 ?? 10` → left side is `0` (not `null`/`undefined`) → returns `0`.',
        '`"" ?? "guest"` → left side is `""` (not `null`/`undefined`) → returns `""`.',
        '`false ?? true` → left side is `false` → returns `false`.',
        '`null ?? "default"` and `undefined ?? "default"` → returns `"default"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Optional chaining (?.)',
          reason:
            '`user?.name` safely reads `.name` or returns `undefined`, though it is frequently paired with `??`: `user?.name ?? "Anonymous"`.',
        },
        {
          optionId: 'C',
          optionText: 'Logical OR (||)',
          reason:
            '`||` tests all 8 falsy values (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`), making it dangerous for numeric or boolean defaults.',
        },
        {
          optionId: 'D',
          optionText: 'Ternary (? :)',
          reason:
            '`x ? x : fallback` behaves like `||` (truthiness-based), not nullish-based.',
        },
      ],
      additionalExamples: [
        {
          title: 'Real bug with || vs. safe fix with ??',
          lang: 'js',
          code: `function scheduleRetry(options) {
  const wrongDelay = options.delayMs || 1000; // Bug: 0 becomes 1000!
  const safeDelay = options.delayMs ?? 1000;  // 0 stays 0; undefined becomes 1000
  return { wrongDelay, safeDelay };
}

console.log(scheduleRetry({ delayMs: 0 }));
// { wrongDelay: 1000, safeDelay: 0 }`,
        },
      ],
      realWorldUseCases: [
        'Handling pagination (`page: 0`), retry delays (`delayMs: 0`), or discount percentages (`discount: 0`) in REST API query parameters and configuration objects.',
      ],
      interviewPoints: [
        'Syntax rule: JavaScript forbids mixing `??` directly with `&&` or `||` without parentheses (`a || b ?? c` throws a `SyntaxError`) to avoid ambiguity.',
        'ES2021 also added nullish assignment `a ??= b`, which assigns `b` only if `a` is `null` or `undefined`.',
      ],
    },
  },
  {
    id: 'q17',
    number: 17,
    examNumber: 25,
    topicId: 'fundamentals-internals',
    topicLabel: 'Fundamentals & Internals',
    difficulty: 'Intermediate',
    title: 'Arrow functions: lexical this, arguments, and new',
    questionText: 'Which statement about Arrow Functions is TRUE?',
    options: [
      {
        id: 'A',
        text: 'They do not have their own `this` binding or `arguments` object',
        feedback:
          'Correct. Arrow functions inherit `this` and `arguments` lexically from their enclosing scope.',
      },
      {
        id: 'B',
        text: 'They are hoisted like function declarations',
        feedback:
          'Arrow functions are function expressions assigned to variables (`const fn = () => {}`). `const`/`let` remain in the Temporal Dead Zone until initialized.',
      },
      {
        id: 'C',
        text: 'They can be used as constructors with the `new` keyword',
        feedback:
          'Arrow functions have no `[[Construct]]` internal method and no `.prototype` property; calling `new arrowFn()` throws a `TypeError`.',
      },
      {
        id: 'D',
        text: 'Their `this` context can be dynamically changed using `.call()` or `.bind()`',
        feedback:
          '`.call()`, `.apply()`, and `.bind()` ignore the `thisArg` on arrow functions because lexical `this` is fixed at creation time.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        'Arrow functions have no own `this` or `arguments` binding; they resolve both lexically from the outer function scope.',
      conceptExplanation: [
        'Regular `function` declarations/expressions create their own execution context with dynamic `this` (determined by *how* the function is called) and an `arguments` object.',
        'Arrow functions (`() => {}`) were specifically designed to solve the classic callback `this` bug (where passing a method callback into `setTimeout` or `.map()` lost `this`). An arrow function simply **does not define** its own `this`, `arguments`, `super`, or `new.target`. Whenever you reference `this` or `arguments` inside an arrow function, JavaScript looks up the scope chain to the nearest enclosing non-arrow function (or module/global scope).',
      ],
      stepByStep: [
        'Inside a method `timer.start() { setTimeout(() => { this.tick(); }, 100); }`, the arrow function has no `this`.',
        'It resolves `this` lexically from `start()`, which is `timer`.',
        'If you try `arrowFn.call(otherObj)`, `otherObj` is ignored for `this` (though regular arguments still pass through).',
        'If you try `new arrowFn()`, JS throws `TypeError: arrowFn is not a constructor`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'They are hoisted like function declarations',
          reason:
            'Only `function foo() {}` declarations are hoisted with their body. `const foo = () => {}` cannot be called before its declaration line (`ReferenceError`).',
        },
        {
          optionId: 'C',
          optionText: 'They can be used as constructors with the `new` keyword',
          reason:
            'Arrow functions lack `prototype` and `[[Construct]]`.',
        },
        {
          optionId: 'D',
          optionText: 'Their `this` context can be dynamically changed using `.call()` or `.bind()`',
          reason:
            'Lexical `this` is permanent—`.bind(obj)` returns a bound function whose `this` is still the outer lexical `this`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Where arrow functions hurt: object methods and event handlers',
          lang: 'js',
          code: `const counter = {
  count: 0,
  // Bad: arrow method captures outer/module 'this', NOT counter!
  badInc: () => { this.count += 1; },
  // Good: regular method shorthand has dynamic 'this' === counter
  goodInc() {
    this.count += 1;
    // Good: inner arrow inherits 'this' === counter
    setTimeout(() => console.log('Count:', this.count), 10);
  },
};`,
          caption: 'Rule of thumb: use regular methods on objects/classes, and arrow functions for callbacks inside them.',
        },
      ],
      realWorldUseCases: [
        'Class methods vs. callbacks in Node.js services or React class components: arrow callbacks preserve the instance `this`, while top-level object methods should stay regular functions.',
      ],
      interviewPoints: [
        'How do you accept arbitrary arguments in an arrow function since `arguments` isn’t bound? Use rest parameters: `const sum = (...args) => args.reduce((a, b) => a + b, 0);`.',
      ],
    },
  },
  {
    id: 'q18',
    number: 18,
    examNumber: 28,
    topicId: 'fundamentals-internals',
    topicLabel: 'Fundamentals & Internals',
    difficulty: 'Beginner',
    title: 'typeof null and typeof NaN quirks',
    questionText: 'What is the output of: `console.log(typeof null, typeof NaN);`?',
    options: [
      {
        id: 'A',
        text: '"null" "NaN"',
        feedback: '`typeof` never returns `"null"` or `"NaN"`—both are classic JavaScript type-tag quirks.',
      },
      {
        id: 'B',
        text: '"null" "number"',
        feedback: '`typeof NaN` is indeed `"number"`, but `typeof null` famously returns `"object"`.',
      },
      {
        id: 'C',
        text: '"object" "number"',
        feedback:
          'Correct. `typeof null` returns `"object"` due to a legacy 1995 implementation quirk, and `typeof NaN` returns `"number"` because `NaN` is an IEEE 754 numeric sentinel.',
      },
      {
        id: 'D',
        text: '"object" "undefined"',
        feedback: '`NaN` is a numeric value representing an invalid math result, not `undefined`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`typeof null` returns `"object"` and `typeof NaN` returns `"number"`.',
      conceptExplanation: [
        'These two `typeof` results confuse almost everyone at first, and both have clear historical/spec reasons:',
        '1. **`typeof null === "object"`**: In the original 1995 JavaScript implementation, values were stored with a 1–3 bit type tag. Object references used tag `0`, and `null` was represented as the NULL pointer (`0x00`), which also had tag `0`. So `typeof null` returned `"object"`. A proposal to fix it in ES6 was rejected because too much existing web code relied on `typeof x === "object"`.',
        '2. **`typeof NaN === "number"`**: `NaN` ("Not-a-Number") is a special **IEEE 754 floating-point numeric value** produced when an arithmetic operation has no valid real number result (like `0 / 0` or `Number("abc")`). Because it lives inside the `Number` type, `typeof NaN` is `"number"`.',
      ],
      stepByStep: [
        '`typeof null` evaluates to `"object"`.',
        '`typeof NaN` evaluates to `"number"`.',
        '`console.log("object", "number")` prints `"object" "number"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"null" "NaN"',
          reason:
            '`typeof` only ever returns one of 8 strings: `"undefined"`, `"boolean"`, `"number"`, `"bigint"`, `"string"`, `"symbol"`, `"function"`, or `"object"`.',
        },
        {
          optionId: 'B',
          optionText: '"null" "number"',
          reason: 'Assumes `typeof null` matches the primitive type name `Null`.',
        },
        {
          optionId: 'D',
          optionText: '"object" "undefined"',
          reason: 'Confuses `NaN` (an invalid numeric value) with `undefined` (an uninitialized variable).',
        },
      ],
      additionalExamples: [
        {
          title: 'Defensive checks for plain objects and valid numbers',
          lang: 'js',
          code: `// Safe object check (must exclude null and arrays)
const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// Safe finite number check (excludes NaN and Infinity!)
const isValidNumber = (v) => typeof v === 'number' && Number.isFinite(v);

console.log(isPlainObject(null));    // false
console.log(isValidNumber(NaN));     // false
console.log(isValidNumber(42));      // true`,
        },
      ],
      realWorldUseCases: [
        'Input validation in Node.js APIs: checking `typeof body === "object"` without `body !== null` lets `null` slip through and crash on `Object.keys(body)` (`TypeError: Cannot convert undefined or null to object`).',
        'Checking `typeof price === "number"` passes for `NaN`, so always pair it with `Number.isFinite(price)` or `Number.isNaN(price)`.',
      ],
      interviewPoints: [
        'Remember: `NaN === NaN` is `false`! Always use `Number.isNaN(x)` (not global `isNaN(x)`, which coerces `"hello"` to `NaN` and returns `true`).',
      ],
    },
  },
  {
    id: 'q19',
    number: 19,
    examNumber: 34,
    topicId: 'fundamentals-internals',
    topicLabel: 'Fundamentals & Internals',
    difficulty: 'Intermediate',
    title: 'Closures, var vs. let, and async callbacks in loops',
    questionText: 'What is the output of:',
    codeSnippet: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10);
}`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '0, 1, 2',
        feedback:
          'You only get `0, 1, 2` when using `let i = 0` (which creates a fresh block-scoped binding per iteration), not with `var`.',
      },
      {
        id: 'B',
        text: '0, 0, 0',
        feedback:
          'Closures capture a live reference to the variable binding `i`, not a snapshot of its initial value `0`.',
      },
      {
        id: 'C',
        text: 'ReferenceError',
        feedback:
          '`var i` is function/globally scoped and remains accessible to every callback after the loop ends.',
      },
      {
        id: 'D',
        text: '3, 3, 3',
        feedback:
          'Correct. `var` creates a single shared `i` binding. The loop finishes synchronously (`i` reaches `3`) long before the 10ms timers run, so all three callbacks log `3`.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      correctSummary:
        'All three timer callbacks close over the same function-scoped `var i`, which is `3` by the time the timers execute, logging `3, 3, 3`.',
      conceptExplanation: [
        'This is one of the most famous closure questions in JavaScript because it tests **closures + scoping (`var` vs `let`) + the event loop** all at once.',
        'A closure captures a **variable binding** (a reference to the variable slot), **not** a frozen copy of its value when the function was created.',
        'Because `var` is function-scoped (or global-scoped), there is only **one** `i` variable for the entire `for` loop. The loop completes all 3 iterations synchronously in microseconds (`i` becomes `0 → 1 → 2 → 3`, loop exits). Ten milliseconds later, the three `setTimeout` callbacks run, look up that single `i`, and see `3`.',
      ],
      stepByStep: [
        'Loop runs synchronously: `i = 0` (schedules cb1), `i = 1` (schedules cb2), `i = 2` (schedules cb3), `i = 3` (condition `3 < 3` is false, loop stops).',
        '10ms later, cb1 runs `console.log(i)` → reads shared `i` (`3`).',
        'cb2 runs `console.log(i)` → reads shared `i` (`3`).',
        'cb3 runs `console.log(i)` → reads shared `i` (`3`).',
      ],
      executionTable: [
        { step: 'Sync iter 0', expression: 'i = 0; setTimeout(cb1, 10)', state: 'Shared var i = 0', result: 'cb1 -> shared i' },
        { step: 'Sync iter 1', expression: 'i = 1; setTimeout(cb2, 10)', state: 'Shared var i = 1', result: 'cb2 -> shared i' },
        { step: 'Sync iter 2', expression: 'i = 2; setTimeout(cb3, 10)', state: 'Shared var i = 2', result: 'cb3 -> shared i' },
        { step: 'Loop exit', expression: 'i++ -> 3 < 3 false', state: 'Shared var i = 3', result: 'Loop ends' },
        { step: 'After 10ms', expression: 'cb1, cb2, cb3 execute', state: 'All read shared var i (3)', result: 'Logs 3, 3, 3' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '0, 1, 2',
          reason:
            'Only happens with `let i = 0` (per-iteration lexical environment) or passing `i` as a parameter to `setTimeout(fn, 10, i)` or an IIFE.',
        },
        {
          optionId: 'B',
          optionText: '0, 0, 0',
          reason:
            'Misunderstands closures as snapshotting values at `i = 0`.',
        },
        {
          optionId: 'C',
          optionText: 'ReferenceError',
          reason:
            '`var` is not destroyed when the `for` block ends; even with `let`, each closure keeps its own `i` alive in memory.',
        },
      ],
      additionalExamples: [
        {
          title: 'Three ways to get 0, 1, 2',
          lang: 'js',
          code: `// 1. Modern fix: use let (fresh block binding per iteration)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 10);
}

// 2. Pass value as extra setTimeout argument
for (var i = 0; i < 3; i++) {
  setTimeout((val) => console.log(val), 10, i);
}

// 3. Classic ES5 IIFE (creates a new function scope per iteration)
for (var i = 0; i < 3; i++) {
  ((captured) => setTimeout(() => console.log(captured), 10))(i);
}`,
        },
      ],
      realWorldUseCases: [
        'Attaching click handlers in loops, scheduling staggered retry jobs in Node.js, or spawning Playwright/Puppeteer page checks in a loop—always use `let` or `const` inside loops.',
      ],
      interviewPoints: [
        'Be ready to explain *why* `let` works in a `for` loop: the ECMAScript spec explicitly creates a **new LexicalEnvironment** for each iteration of a `for (let ...)` loop and copies the previous iteration’s `i` before `i++`.',
      ],
    },
  },
];
