import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_7_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q31',
    number: 31,
    topicId: 'coercion-syntax',
    topicLabel: 'Coercion & Syntax',
    difficulty: 'Beginner',
    title: 'Destructuring default values with null vs. undefined',
    questionText: 'What is logged?',
    codeSnippet: `const { role = 'viewer', status = 'active' } = { role: null, status: undefined };
console.log(role, status);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"viewer" "active"',
        feedback:
          'Default values in destructuring only trigger for `undefined` (or missing keys), NOT for `null`.',
      },
      {
        id: 'B',
        text: 'null "active"',
        feedback:
          'Correct. `role` is explicitly `null`, so the default is skipped and `role` stays `null`. `status` is `undefined`, so it falls back to `"active"`.',
      },
      {
        id: 'C',
        text: 'null undefined',
        feedback:
          'When a destructured value is `undefined`, JavaScript applies the default value (`"active"`).',
      },
      {
        id: 'D',
        text: 'TypeError',
        feedback:
          'Destructuring properties from a valid object with `null` or `undefined` values is completely valid.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        'Destructuring defaults trigger **only** when the property is strictly `undefined`—so `role` stays `null` and `status` becomes `"active"`.',
      conceptExplanation: [
        'In JavaScript, default values in both destructuring (`const { a = 1 } = obj`) and function parameters (`function fn(a = 1) {}`) use a strict `=== undefined` check.',
        'If a property is missing or explicitly `undefined`, the default value is used. If the property is `null`, `0`, `false`, or `""`, JavaScript treats it as an intentional value and keeps it as-is.',
      ],
      stepByStep: [
        '`obj.role` is `null` (`null !== undefined`), so `role` receives `null`.',
        '`obj.status` is `undefined` (`undefined === undefined`), so `status` receives `"active"`.',
        '`console.log(role, status)` logs `null "active"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"viewer" "active"',
          reason: 'Confuses destructuring defaults (`=== undefined`) with nullish coalescing (`??`, which catches both `null` and `undefined`).',
        },
        {
          optionId: 'C',
          optionText: 'null undefined',
          reason: 'Ignores the `= "active"` default assignment.',
        },
        {
          optionId: 'D',
          optionText: 'TypeError',
          reason: 'A `TypeError` only occurs if the entire object being destructured is `null` or `undefined` (`const { a } = null`).',
        },
      ],
      additionalExamples: [
        {
          title: 'Handling null safely when reading database rows',
          lang: 'js',
          code: `// Database rows often have SQL NULL -> JS null
const dbUser = { name: 'Leo', nickname: null };

const { nickname = 'Guest' } = dbUser;
console.log(nickname);               // null!

// Use ?? when null should also get a fallback:
const safeNickname = dbUser.nickname ?? 'Guest';
console.log(safeNickname);           // 'Guest'`,
        },
      ],
      realWorldUseCases: [
        'PostgreSQL and MySQL return `null` (not `undefined`) for nullable columns, so destructuring defaults like `const { discount = 0 } = row` silently fail to replace `null`!',
      ],
      interviewPoints: [
        'Remember: `const { a } = obj || {}` protects against `null` at the top level, while `??` protects against `null` values on individual fields.',
      ],
    },
  },
  {
    id: 'q32',
    number: 32,
    topicId: 'coercion-syntax',
    topicLabel: 'Coercion & Syntax',
    difficulty: 'Beginner',
    title: 'Return values of && and || short-circuiting',
    questionText: 'What is logged?',
    codeSnippet: `const a = 'hello' && 42;
const b = 0 || 'fallback';
console.log(a, b);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'true true',
        feedback:
          'Unlike languages like Java or C, JavaScript’s `&&` and `||` do not convert their result to a boolean—they return one of the actual operands.',
      },
      {
        id: 'B',
        text: '"hello" "fallback"',
        feedback:
          'For `&&`, if the left operand (`"hello"`) is truthy, JS evaluates and returns the **right** operand (`42`).',
      },
      {
        id: 'C',
        text: '42 "fallback"',
        feedback:
          'Correct. `&&` returns the first falsy operand (or the last operand if all are truthy), while `||` returns the first truthy operand (or the last operand).',
      },
      {
        id: 'D',
        text: '42 0',
        feedback:
          '`0` is falsy, so `0 || "fallback"` skips `0` and returns `"fallback"`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`&&` and `||` return the deciding operand value itself (not `true`/`false`), so `a` is `42` and `b` is `"fallback"`.',
      conceptExplanation: [
        'In JavaScript, logical `&&` and `||` are value-selection operators:',
        '- **`A && B`**: Evaluate `A`. If `A` is falsy, stop and return `A`. Otherwise return `B`.',
        '- **`A || B`**: Evaluate `A`. If `A` is truthy, stop and return `A`. Otherwise return `B`.',
        'Because evaluation stops as soon as the outcome is known, the right-hand side (`B`) is never even executed if `A` decides the result—this is called **short-circuit evaluation**.',
      ],
      stepByStep: [
        '`"hello" && 42`: `"hello"` is truthy, so JS evaluates and returns the right side → `42`.',
        '`0 || "fallback"`: `0` is falsy, so JS evaluates and returns the right side → `"fallback"`.',
        '`console.log(42, "fallback")` prints `42 "fallback"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'true true',
          reason: 'Assumes `&&` and `||` return booleans like in Java or C#.',
        },
        {
          optionId: 'B',
          optionText: '"hello" "fallback"',
          reason: 'Confuses `&&` with `||` on the first line (`"hello" || 42` would return `"hello"`).',
        },
        {
          optionId: 'D',
          optionText: '42 0',
          reason: 'Forgets that `0` is falsy (use `??` instead of `||` if you want to keep `0`).',
        },
      ],
      additionalExamples: [
        {
          title: 'React conditional rendering trap with && and 0',
          lang: 'js',
          code: `const items = [];
// In React JSX: {items.length && <List />} renders "0" on screen!
// Because 0 is falsy, && stops and returns 0 directly.

// Safe: convert to boolean first
const shouldShow = items.length > 0 && '<List />'; // false`,
        },
      ],
      realWorldUseCases: [
        'Conditional rendering in React (`count > 0 && <Badge />` instead of `count && <Badge />` so `0` isn’t printed in the UI).',
        'Guarding function calls or logging only when enabled: `isDebug && console.log(expensiveInspect())`.',
      ],
      interviewPoints: [
        'To force any value into a strict boolean (`true`/`false`), use `Boolean(x)` or `!!x`.',
      ],
    },
  },
  {
    id: 'q33',
    number: 33,
    topicId: 'coercion-syntax',
    topicLabel: 'Coercion & Syntax',
    difficulty: 'Intermediate',
    title: 'Equality comparison: === vs. Object.is()',
    questionText: 'What is logged?',
    codeSnippet: `console.log(NaN === NaN, Object.is(NaN, NaN), +0 === -0, Object.is(+0, -0));`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'false true true false',
        feedback:
          'Correct. `Object.is()` matches `===` everywhere except two edge cases: it treats `NaN` as equal to `NaN` (`true`), and `+0` as different from `-0` (`false`).',
      },
      {
        id: 'B',
        text: 'true true true true',
        feedback:
          'In IEEE 754 and JS `===`, `NaN === NaN` is always `false`, and `Object.is(+0, -0)` distinguishes positive and negative zero (`false`).',
      },
      {
        id: 'C',
        text: 'false false true true',
        feedback:
          '`Object.is()` specifically fixes `NaN` comparison (`true`) and separates `+0` from `-0` (`false`).',
      },
      {
        id: 'D',
        text: 'false true false false',
        feedback:
          'With strict equality `===`, `+0 === -0` evaluates to `true`.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`NaN === NaN` is `false` and `+0 === -0` is `true`, whereas `Object.is()` flips both (`true` for `NaN`, `false` for `+0` vs `-0`).',
      conceptExplanation: [
        'JavaScript has three equality algorithms you should know: loose equality (`==`, which coerces types), strict equality (`===`), and **`Object.is()`** (SameValue).',
        '`Object.is(a, b)` behaves identically to `a === b` with only **two differences**:',
        '1. `Object.is(NaN, NaN)` is `true` (whereas `NaN === NaN` is `false`).',
        '2. `Object.is(+0, -0)` is `false` (whereas `+0 === -0` is `true`).',
      ],
      stepByStep: [
        '`NaN === NaN` → `false`.',
        '`Object.is(NaN, NaN)` → `true`.',
        '`+0 === -0` → `true`.',
        '`Object.is(+0, -0)` → `false`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'true true true true',
          reason: 'Misses that `NaN` is never `===` to itself and `Object.is` separates `+0` and `-0`.',
        },
        {
          optionId: 'C',
          optionText: 'false false true true',
          reason: 'If `Object.is()` matched `===` everywhere, there would be no reason for `Object.is()` to exist.',
        },
        {
          optionId: 'D',
          optionText: 'false true false false',
          reason: 'Mistakenly thinks `+0 === -0` is `false`.',
        },
      ],
      additionalExamples: [
        {
          title: 'How React uses Object.is() for state updates',
          lang: 'js',
          code: `// React's useState bailout check uses Object.is(prevState, nextState)
console.log(Object.is(NaN, NaN)); // true -> prevents infinite re-render loops when state is NaN!
console.log(Object.is({ a: 1 }, { a: 1 })); // false -> different object references`,
        },
      ],
      realWorldUseCases: [
        'React’s `useState`, `useMemo`, and `useEffect` dependency comparisons use `Object.is()` internally so setting state to `NaN` repeatedly doesn’t cause infinite re-renders.',
      ],
      interviewPoints: [
        'Also know `Map`, `Set`, and `Array.prototype.includes()` use `SameValueZero`, which matches `Object.is()` for `NaN` (`true`) and `===` for `+0`/`-0` (`true`).',
      ],
    },
  },
  {
    id: 'q34',
    number: 34,
    topicId: 'coercion-syntax',
    topicLabel: 'Coercion & Syntax',
    difficulty: 'Intermediate',
    title: 'Optional chaining (?.) short-circuiting and method calls',
    questionText: 'What is logged?',
    codeSnippet: `let count = 0;
const user = null;
const result = user?.getName(count++);
console.log(result, count);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'undefined 1',
        feedback:
          'When `user` is `null` or `undefined`, `?.` **short-circuits** immediately—meaning the argument `count++` is never evaluated!',
      },
      {
        id: 'B',
        text: 'undefined 0',
        feedback:
          'Correct. `user?.getName(count++)` stops as soon as it sees `user` is `null`, returning `undefined` without executing `count++`.',
      },
      {
        id: 'C',
        text: 'null 0',
        feedback:
          'Optional chaining always evaluates to `undefined` when it short-circuits, even if the base value was `null`.',
      },
      {
        id: 'D',
        text: 'TypeError',
        feedback:
          'Preventing a `TypeError` on `null` or `undefined` is the entire purpose of `?.`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        'Optional chaining short-circuits on `null`, returning `undefined` and skipping everything to its right (`count++` never runs), so it logs `undefined 0`.',
      conceptExplanation: [
        'The optional chaining operator (`?.`) checks whether the value on its left is `null` or `undefined`. If it is, the **entire chain** immediately evaluates to `undefined` and skips the rest of the expression—including property reads, array indexing (`arr?.[i]`), and function calls (`fn?.()`).',
        'Because it short-circuits, any side effects inside the skipped portion (such as `count++` or a helper call) do not run.',
      ],
      stepByStep: [
        '`count` starts at `0`; `user` is `null`.',
        '`user?.getName(count++)` checks `user` → sees `null`.',
        'Short-circuits immediately: `.getName(...)` and `count++` are skipped, `result` becomes `undefined`.',
        '`console.log(result, count)` logs `undefined 0`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'undefined 1',
          reason: 'Assumes function arguments are evaluated before `?.` checks `user`.',
        },
        {
          optionId: 'C',
          optionText: 'null 0',
          reason: 'Short-circuiting `?.` always yields `undefined`, never `null`.',
        },
        {
          optionId: 'D',
          optionText: 'TypeError',
          reason: 'Only happens if `user` was an object where `getName` is NOT a function (e.g., `user = { getName: "nope" }`), because `?.` checks `user`, not `getName`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Optional method call vs. optional object check',
          lang: 'js',
          code: `const cfg = { onSuccess: null };

// Safe even if onSuccess is null/undefined:
cfg.onSuccess?.(); // undefined (no error)

// Warning: if cfg.onSuccess is a non-function like "yes", cfg.onSuccess?.() STILL throws TypeError!`,
        },
      ],
      realWorldUseCases: [
        'Safely invoking optional callback props in UI components (`props.onClose?.()`) or reading deeply nested API responses (`res?.data?.items?.[0]?.id`).',
      ],
      interviewPoints: [
        'Notice the scope of short-circuiting: in `(a?.b).c`, parentheses end the optional chain, so if `a` is `null`, `(undefined).c` still throws `TypeError`.',
      ],
    },
  },
  {
    id: 'q35',
    number: 35,
    topicId: 'coercion-syntax',
    topicLabel: 'Coercion & Syntax',
    difficulty: 'Beginner',
    title: 'Rest parameters (...rest) vs. arguments',
    questionText: 'What is logged?',
    codeSnippet: `function collect(first, ...rest) {
  return [first, Array.isArray(rest), rest.length];
}
console.log(collect('a', 'b', 'c'));`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '["a", false, 2]',
        feedback:
          'Unlike the old `arguments` object (which is array-like, not a real array), rest parameters (`...rest`) create a **true `Array`**.',
      },
      {
        id: 'B',
        text: '["a", true, 3]',
        feedback:
          '`first` consumes `"a"`, so `rest` only receives the remaining two arguments (`["b", "c"]`), making `rest.length` equal to `2`.',
      },
      {
        id: 'C',
        text: '["a", true, 2]',
        feedback:
          'Correct. `first` takes `"a"`, and `...rest` gathers the remaining arguments into a real `Array` (`["b", "c"]`) of length `2`.',
      },
      {
        id: 'D',
        text: 'SyntaxError',
        feedback:
          '`...rest` is placed at the end of the parameter list, which is completely valid.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`first` gets `"a"`, and `...rest` collects the remaining arguments into a real `Array` `["b", "c"]`, logging `["a", true, 2]`.',
      conceptExplanation: [
        'Rest parameters (`...rest`) gather any remaining passed arguments into a **real `Array`** instance, so you can call `.map()`, `.filter()`, or `.reduce()` on `rest` directly—and unlike `arguments`, rest parameters work inside arrow functions too.',
        'One syntax rule: the rest parameter **must be the last** parameter in the function signature (`function f(a, ...rest, b)` is a `SyntaxError`).',
      ],
      stepByStep: [
        '`collect("a", "b", "c")` binds `first = "a"`.',
        'Remaining arguments `"b"` and `"c"` are packed into `rest = ["b", "c"]`.',
        '`Array.isArray(rest)` is `true`; `rest.length` is `2`.',
        'Returns `["a", true, 2]`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '["a", false, 2]',
          reason: 'Confuses `...rest` (a real `Array`) with the legacy `arguments` object (`Array.isArray(arguments) === false`).',
        },
        {
          optionId: 'B',
          optionText: '["a", true, 3]',
          reason: 'Forgets that `first` already captured `"a"`, so `rest` only gets the remaining 2 arguments.',
        },
        {
          optionId: 'D',
          optionText: 'SyntaxError',
          reason: 'Rest parameters only throw a `SyntaxError` if placed before another parameter or given a default value (`...rest = []`).',
        },
      ],
      additionalExamples: [
        {
          title: 'Object rest destructuring to omit sensitive fields',
          lang: 'js',
          code: `const user = { id: 1, name: 'Sam', passwordHash: 'xyz' };
const { passwordHash, ...safeUser } = user;

console.log(safeUser); // { id: 1, name: 'Sam' }`,
          caption: 'Object rest (`{ omitted, ...rest }`) is one of the cleanest ways to strip sensitive properties before returning data from an API.',
        },
      ],
      realWorldUseCases: [
        'Writing wrapper/logger functions (`function log(level, ...messages)`) and stripping internal fields (`const { password, ...publicFields } = user`) in Node.js controllers.',
      ],
      interviewPoints: [
        'Note that `collect.length` (a function’s `.length` property) counts only parameters *before* the first default or rest parameter—so `collect.length` is `1`.',
      ],
    },
  },
];
