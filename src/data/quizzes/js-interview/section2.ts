import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_2_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q6',
    number: 6,
    examNumber: 2,
    topicId: 'promises-async',
    topicLabel: 'Promises & Async',
    difficulty: 'Beginner',
    title: 'Promise.any() and first successful fulfillment',
    questionText:
      'Which method returns a single Promise that resolves as soon as ANY of the input promises fulfills, or rejects only if ALL input promises reject?',
    options: [
      {
        id: 'A',
        text: 'Promise.allSettled()',
        feedback:
          '`Promise.allSettled()` always waits for *all* promises to finish and returns an array of `{ status, value | reason }` objects—it never rejects because inputs rejected.',
      },
      {
        id: 'B',
        text: 'Promise.race()',
        feedback:
          '`Promise.race()` settles on the first promise to either resolve *or* reject. If the fastest promise rejects, `Promise.race()` immediately rejects.',
      },
      {
        id: 'C',
        text: 'Promise.any()',
        feedback:
          'Correct. `Promise.any()` ignores early rejections and resolves with the first fulfilled value. It only rejects (with an `AggregateError`) if every promise rejects.',
      },
      {
        id: 'D',
        text: 'Promise.all()',
        feedback:
          '`Promise.all()` requires *all* promises to fulfill; if even one rejects, `Promise.all()` rejects immediately.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`Promise.any()` resolves with the first promise that fulfills, ignoring rejections unless all inputs reject (which throws an `AggregateError`).',
      conceptExplanation: [
        'JavaScript has four built-in Promise combinators, and interviewers love testing whether you understand the subtle distinction between *settled* (fulfilled or rejected) and *fulfilled* (resolved successfully).',
        '`Promise.any(iterable)` looks for the **first success**. If the fastest promise fails, `Promise.any()` does not panic—it keeps waiting for the remaining promises to succeed. Only when *every* input promise rejects (or an empty array `[]` is passed) does it reject with an `AggregateError` whose `.errors` property contains all rejection reasons in input order.',
      ],
      stepByStep: [
        'Suppose `p1` rejects at 20ms, `p2` resolves at 80ms, and `p3` resolves at 200ms.',
        'At 20ms: `p1` rejects, so `Promise.any` records the error internally and keeps waiting.',
        'At 80ms: `p2` fulfills, so `Promise.any` immediately resolves with `p2`’s value.',
        'If `p2` and `p3` also rejected, `Promise.any` would reject once the last promise rejected with `AggregateError`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Promise.allSettled()',
          reason:
            '`Promise.allSettled()` waits for every single promise to settle (never short-circuiting) and always resolves with an array of outcome descriptors.',
        },
        {
          optionId: 'B',
          optionText: 'Promise.race()',
          reason:
            '`Promise.race()` returns the outcome of the *first settled* promise—whether fulfilled or rejected. A fast failure makes the whole `race` fail.',
        },
        {
          optionId: 'D',
          optionText: 'Promise.all()',
          reason:
            '`Promise.all()` is the opposite: it needs every promise to fulfill and rejects as soon as any single promise rejects.',
        },
      ],
      additionalExamples: [
        {
          title: 'Fastest healthy mirror / CDN fallback with Promise.any()',
          lang: 'js',
          code: `const mirrors = [
  fetch('https://eu-mirror.example.com/data.json').then(r => {
    if (!r.ok) throw new Error('EU down');
    return r.json();
  }),
  fetch('https://us-mirror.example.com/data.json').then(r => {
    if (!r.ok) throw new Error('US down');
    return r.json();
  }),
];

try {
  const fastestHealthy = await Promise.any(mirrors);
  console.log('Loaded:', fastestHealthy);
} catch (err) {
  if (err instanceof AggregateError) {
    console.error('All mirrors failed:', err.errors);
  }
}`,
        },
      ],
      realWorldUseCases: [
        'Querying multiple redundant read replicas, DNS/CDN mirrors, or cache tiers in parallel and taking the fastest valid response without failing just because one node is down.',
        'Probing multiple local ports or endpoints in CLI/automation tooling and continuing as soon as one responds.',
      ],
      interviewPoints: [
        'Note the edge case with empty arrays: `Promise.all([])` resolves immediately to `[]`, whereas `Promise.any([])` rejects immediately with `AggregateError`, and `Promise.race([])` stays pending forever!',
        'Make sure to convert non-OK HTTP `fetch()` responses (like 500) by throwing an Error, because `fetch()` only rejects on network failures, not HTTP error status codes.',
      ],
    },
  },
  {
    id: 'q7',
    number: 7,
    examNumber: 3,
    topicId: 'promises-async',
    topicLabel: 'Promises & Async',
    difficulty: 'Beginner',
    title: 'Promise.all() fail-fast rejection behavior',
    questionText:
      'What happens if `Promise.all([p1, p2, p3])` is called and `p2` rejects after 50ms while `p1` and `p3` take 500ms?',
    options: [
      {
        id: 'A',
        text: 'Promise.all waits 500ms until all promises settle, then rejects',
        feedback:
          'Waiting for every promise to finish before settling is `Promise.allSettled()`, not `Promise.all()`.',
      },
      {
        id: 'B',
        text: 'Promise.all resolves with [p1Result, undefined, p3Result]',
        feedback:
          '`Promise.all()` never swallows a rejection or substitutes `undefined`. A single rejection causes the entire `Promise.all()` to reject.',
      },
      {
        id: 'C',
        text: 'Promise.all retries p2 automatically',
        feedback:
          'Native `Promise.all()` has no built-in retry mechanism; retries must be coded explicitly around each individual task.',
      },
      {
        id: 'D',
        text: 'Promise.all rejects immediately at 50ms with p2\'s rejection reason',
        feedback:
          'Correct. `Promise.all()` is fail-fast: as soon as any input promise rejects, the returned promise rejects immediately with that reason.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      correctSummary:
        '`Promise.all()` rejects immediately at 50ms with `p2`’s rejection error, without waiting the full 500ms for `p1` and `p3`.',
      conceptExplanation: [
        '`Promise.all()` follows an "all succeed, or fail fast" contract. Internally, it attaches `.then()` and `.catch()` handlers to every promise in the iterable.',
        'If every promise fulfills, it resolves with an array of results in the original input order (not completion order). However, the moment *any* promise rejects, `Promise.all()` immediately transitions its outer returned promise to the rejected state with that first rejection reason.',
        'Crucially, rejecting the outer `Promise.all()` does **not** cancel `p1` or `p3`. JavaScript Promises have no built-in cancellation—`p1` and `p3` continue running in the background unless you explicitly pass an `AbortSignal` to cancel their underlying work.',
      ],
      stepByStep: [
        'At 0ms: `Promise.all([p1, p2, p3])` starts tracking all 3 promises.',
        'At 50ms: `p2` rejects with `err2`.',
        'At 50ms: `Promise.all()` immediately rejects its returned promise with `err2`.',
        'At 500ms: `p1` and `p3` finish their work in the background, and their results are simply ignored (and if `p3` also rejects later at 500ms, it will not trigger an unhandled rejection because `Promise.all` attached handlers to it).',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Promise.all waits 500ms until all promises settle, then rejects',
          reason:
            '`Promise.all` does not wait for slower promises once a failure occurs; waiting until 500ms would waste time when the overall operation has already failed.',
        },
        {
          optionId: 'B',
          optionText: 'Promise.all resolves with [p1Result, undefined, p3Result]',
          reason:
            'If you want partial results alongside errors, you need `Promise.allSettled()` or individual `.catch()` handlers per promise.',
        },
        {
          optionId: 'C',
          optionText: 'Promise.all retries p2 automatically',
          reason:
            'Promises represent a one-time eventual result and do not store the function needed to re-execute an operation.',
        },
      ],
      additionalExamples: [
        {
          title: 'Cancelling sibling requests with AbortController when Promise.all fails',
          lang: 'js',
          code: `const controller = new AbortController();

try {
  const [user, orders] = await Promise.all([
    fetch('/api/user', { signal: controller.signal }).then(r => r.json()),
    fetch('/api/orders', { signal: controller.signal }).then(r => {
      if (!r.ok) throw new Error('Orders failed');
      return r.json();
    }),
  ]);
} catch (err) {
  // Abort any still-running sibling fetch calls
  controller.abort();
  console.error('Aborted remaining work:', err.message);
}`,
        },
      ],
      realWorldUseCases: [
        'In a Node.js API endpoint aggregating data from 3 microservices (`user`, `billing`, `permissions`), `Promise.all` lets you fail fast at 50ms and return an HTTP 502 instead of making the user wait 500ms for a doomed request.',
        'When running independent cleanup or notification jobs where one failure should NOT abort or hide the others, use `Promise.allSettled()` instead of `Promise.all()`.',
      ],
      interviewPoints: [
        'Always mention that `Promise.all()` rejection does not cancel in-flight network requests or timers unless you wire up `AbortController`.',
        'Watch out for a common async pitfall: creating promises inside a `.map()` without `Promise.all` or creating them *before* `Promise.all` and forgetting `.catch()` can lead to unhandled rejection crashes in Node.js.',
      ],
    },
  },
  {
    id: 'q8',
    number: 8,
    examNumber: 15,
    topicId: 'promises-async',
    topicLabel: 'Promises & Async',
    difficulty: 'Intermediate',
    title: 'Event loop: synchronous code, microtasks, and timers',
    questionText: 'What is the output of:',
    codeSnippet: `console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '1, 4, 2, 3',
        feedback:
          'Timer callbacks (`setTimeout`) go into the macrotask (task) queue, while Promise `.then()` callbacks go into the microtask queue—which always drains before the next timer task runs.',
      },
      {
        id: 'B',
        text: '1, 4, 3, 2',
        feedback:
          'Correct. Synchronous statements (`1`, `4`) run first on the call stack, then the microtask queue drains (`3`), and finally the timer callback (`2`) runs.',
      },
      {
        id: 'C',
        text: '1, 3, 4, 2',
        feedback:
          'Even an already-resolved Promise (`Promise.resolve()`) never invokes `.then()` synchronously. Its callback is queued as a microtask and waits until `console.log(4)` finishes.',
      },
      {
        id: 'D',
        text: '1, 2, 3, 4',
        feedback:
          'Both `setTimeout(..., 0)` and `Promise.then(...)` are asynchronous; neither runs before `console.log(4)`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary: 'The console prints `1`, then `4`, then `3`, and finally `2`.',
      conceptExplanation: [
        'JavaScript executes code on a single main thread (per worker/tab) coordinated by the **Call Stack**, the **Microtask Queue**, and the **Task (Macrotask) Queue**.',
        '1. **Synchronous code** runs to completion on the call stack first. Nothing asynchronous can interrupt the currently executing synchronous block.',
        '2. **Microtasks** (`Promise.then/catch/finally`, `await` continuations, `queueMicrotask`) run immediately after the call stack becomes empty, and the engine drains the **entire** microtask queue before moving on.',
        '3. **Macrotasks / Tasks** (`setTimeout`, `setInterval`, I/O callbacks, UI events) run one task per event loop turn, only after all microtasks have cleared.',
      ],
      stepByStep: [
        '`console.log(1)` runs synchronously → prints `1`.',
        '`setTimeout(() => console.log(2), 0)` schedules its callback in the Timer (Macrotask) queue.',
        '`Promise.resolve().then(() => console.log(3))` immediately resolves and places `() => console.log(3)` in the Microtask queue.',
        '`console.log(4)` runs synchronously → prints `4`. Call stack is now empty.',
        'The event loop drains the Microtask queue → runs `() => console.log(3)` → prints `3`.',
        'Now the event loop picks the next Macrotask from the Timer queue → runs `() => console.log(2)` → prints `2`.',
      ],
      executionTable: [
        { step: '1', expression: 'console.log(1)', state: 'Call stack: [log(1)]', result: 'Prints 1' },
        { step: '2', expression: 'setTimeout(cb2, 0)', state: 'Macrotasks: [cb2]', result: 'Scheduled' },
        { step: '3', expression: 'Promise.resolve().then(cb3)', state: 'Microtasks: [cb3]', result: 'Scheduled' },
        { step: '4', expression: 'console.log(4)', state: 'Call stack empties after log(4)', result: 'Prints 4' },
        { step: '5', expression: 'Drain microtasks', state: 'Runs cb3; Microtasks: []', result: 'Prints 3' },
        { step: '6', expression: 'Next macrotask', state: 'Runs cb2; Macrotasks: []', result: 'Prints 2' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '1, 4, 2, 3',
          reason:
            'Assumes `setTimeout(..., 0)` runs before `Promise.then()` because `setTimeout` appeared earlier in source order. Queue priority beats source order: microtasks run before macrotasks.',
        },
        {
          optionId: 'C',
          optionText: '1, 3, 4, 2',
          reason:
            'Assumes `Promise.resolve().then(...)` runs synchronously because the promise is already resolved. The Promises/A+ spec guarantees `.then()` callbacks are always asynchronous.',
        },
        {
          optionId: 'D',
          optionText: '1, 2, 3, 4',
          reason:
            'Assumes top-to-bottom synchronous execution, ignoring `setTimeout` and `Promise` scheduling.',
        },
      ],
      additionalExamples: [
        {
          title: 'Inside new Promise() executor IS synchronous!',
          lang: 'js',
          code: `console.log('A');
new Promise((resolve) => {
  console.log('B'); // Runs synchronously!
  resolve();
}).then(() => console.log('C'));
console.log('D');

// Output: A, B, D, C`,
          caption: 'A very common follow-up twist: the executor function passed to `new Promise(...)` executes synchronously right away.',
        },
      ],
      realWorldUseCases: [
        'Microtask starvation in Node.js or browsers: recursively scheduling `Promise.then()` or `queueMicrotask()` blocks timers, network I/O callbacks, and UI rendering indefinitely because the microtask queue must empty completely before the next task runs.',
        'Understanding why `setTimeout(fn, 0)` defers work until after pending UI paints or state flushes, whereas `Promise.resolve().then(fn)` runs before paint.',
      ],
      interviewPoints: [
        'In Node.js, `process.nextTick()` callbacks run in their own queue **even before** Promise microtasks.',
        'Always remember: `new Promise(fn)` runs `fn` synchronously; `.then(cb)` runs `cb` asynchronously as a microtask.',
      ],
    },
  },
  {
    id: 'q9',
    number: 9,
    examNumber: 18,
    topicId: 'promises-async',
    topicLabel: 'Promises & Async',
    difficulty: 'Intermediate',
    title: 'Awaiting a non-Promise value',
    questionText:
      'In an `async` function, if you `await` a non-Promise value (e.g., `await 42`), what happens?',
    options: [
      {
        id: 'A',
        text: 'It wraps 42 in a resolved Promise and yields control to the microtask queue',
        feedback:
          'Correct. `await` always converts the operand via `Promise.resolve(42)`, suspends the async function, and schedules its continuation as a microtask.',
      },
      {
        id: 'B',
        text: 'It executes synchronously without yielding to the event loop',
        feedback:
          'Even for plain primitives, `await` always pauses the async function and resumes asynchronously via the microtask queue.',
      },
      {
        id: 'C',
        text: 'It returns undefined',
        feedback:
          'The expression `await 42` evaluates to `42`, not `undefined`.',
      },
      {
        id: 'D',
        text: 'It throws a TypeError',
        feedback:
          '`await` works cleanly on any JavaScript value—primitives, objects, thenables, or Promises.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`await 42` wraps `42` with `Promise.resolve(42)`, suspends the `async` function, and resumes the remainder as a microtask returning `42`.',
      conceptExplanation: [
        'According to the ECMAScript specification, `await expression` passes `expression` through `PromiseResolve(%Promise%, value)`. If `value` is already a native Promise, it uses it directly; if `value` is a non-Promise (like `42`, `"hello"`, or `{}`), it creates an already-fulfilled Promise wrapping `42`.',
        'Crucially, `await` **always yields** at least one microtask tick, even when the value is already known. The `async` function immediately returns a pending Promise to its caller, and the lines after `await` are queued onto the microtask queue.',
      ],
      stepByStep: [
        'Suppose `async function demo() { console.log("a"); const x = await 42; console.log("b", x); }`.',
        'Calling `demo()` runs `console.log("a")` synchronously.',
        'At `await 42`, JavaScript creates a fulfilled Promise for `42`, suspends `demo()`, queues the continuation onto the microtask queue, and returns a pending Promise to the caller.',
        'Synchronous code right after `demo()` runs before `"b", 42` prints.',
        'Once the call stack clears, the microtask resumes `demo()` with `x = 42` and logs `"b", 42`.',
      ],
      executionTable: [
        { step: '1', expression: 'demo() called', state: 'Call stack enters demo()', result: 'Logs "a"' },
        { step: '2', expression: 'await 42', state: 'Wraps 42 in Promise; suspends demo()', result: 'demo() returns pending Promise' },
        { step: '3', expression: 'Caller continues', state: 'Logs sync line in caller', result: 'Call stack empties' },
        { step: '4', expression: 'Microtask resumes demo()', state: 'x receives 42', result: 'Logs "b", 42' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'It executes synchronously without yielding to the event loop',
          reason:
            'Because `await` desugars similarly to `.then()`, it never executes the continuation synchronously—making execution order consistent whether a helper returns a cached value or a Promise.',
        },
        {
          optionId: 'C',
          optionText: 'It returns undefined',
          reason:
            'An `async` function with no `return` statement resolves to `undefined`, but `await 42` itself evaluates directly to `42`.',
        },
        {
          optionId: 'D',
          optionText: 'It throws a TypeError',
          reason:
            'JavaScript specifically allows `await` on non-Promises so callers don’t have to care if a value is synchronous or asynchronous.',
        },
      ],
      additionalExamples: [
        {
          title: 'Proving await 42 yields a microtask',
          lang: 'js',
          code: `async function test() {
  console.log('1: inside test before await');
  const val = await 42;
  console.log('3: inside test after await, val =', val);
}

test();
console.log('2: synchronous line after test()');

// Output:
// 1: inside test before await
// 2: synchronous line after test()
// 3: inside test after await, val = 42`,
        },
      ],
      realWorldUseCases: [
        'Writing adapters or cache wrappers where `getConfig()` might return a plain object synchronously in tests or a Promise in production—`await getConfig()` handles both uniformly.',
        'Note in performance-critical loops: needlessly putting `await` on synchronous values inside tight loops of thousands of items adds thousands of microtask ticks. Only `await` when needed.',
      ],
      interviewPoints: [
        'Another important subtlety: `return await promise` inside a `try/catch` block IS necessary if you want the `catch` block to catch rejections from `promise`. Without `await`, `return promise` exits the `try` block immediately.',
      ],
    },
  },
];
