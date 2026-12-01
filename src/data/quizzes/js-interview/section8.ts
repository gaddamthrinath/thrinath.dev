import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_8_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q36',
    number: 36,
    topicId: 'async-patterns-memory',
    topicLabel: 'Async & Memory',
    difficulty: 'Intermediate',
    title: 'Why Array.forEach() ignores async/await',
    questionText: 'What is logged first when `run()` executes?',
    codeSnippet: `async function run() {
  const nums = [1, 2];
  nums.forEach(async (n) => {
    await Promise.resolve();
    console.log(n);
  });
  console.log('done');
}
run();`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '1, 2, "done"',
        feedback:
          '`forEach()` does not `await` the Promises returned by an `async` callback—it launches all callbacks immediately and moves right on to `console.log("done")`.',
      },
      {
        id: 'B',
        text: '"done", 1, 2',
        feedback:
          'Correct. `forEach()` ignores returned Promises, so `"done"` logs synchronously before the `await` continuations (`1`, `2`) run on the microtask queue.',
      },
      {
        id: 'C',
        text: '1, "done", 2',
        feedback:
          'Both `forEach` iterations pause at `await Promise.resolve()` synchronously, so neither `1` nor `2` logs before `"done"`.',
      },
      {
        id: 'D',
        text: 'SyntaxError: await cannot be used inside forEach',
        feedback:
          'Because the callback itself is marked `async`, `await` inside it is valid syntax—it just doesn’t pause the outer `run()` function.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`Array.prototype.forEach()` does not await Promises, so `"done"` prints first, followed by `1` and `2`.',
      conceptExplanation: [
        'One of the most common Node.js bugs is writing `items.forEach(async (item) => { await saveToDb(item); })` and expecting the loop to finish before the next line runs.',
        'Internally, `forEach` simply runs `callback(item)` in a synchronous loop and discards whatever `callback` returns. Because an `async` callback returns a Promise and pauses at its first `await`, `forEach` finishes instantly without waiting for any of those Promises.',
      ],
      stepByStep: [
        'Iteration 0 (`n = 1`): enters async callback, hits `await Promise.resolve()`, queues `console.log(1)` as a microtask, and returns a pending Promise (ignored by `forEach`).',
        'Iteration 1 (`n = 2`): hits `await Promise.resolve()`, queues `console.log(2)` as a microtask, and returns a pending Promise (ignored).',
        '`forEach` ends, and `run()` logs `"done"` immediately.',
        'Microtasks drain next: logs `1`, then `2`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '1, 2, "done"',
          reason: 'Assumes `forEach` waits for `async` callbacks like a `for...of` loop does.',
        },
        {
          optionId: 'C',
          optionText: '1, "done", 2',
          reason: 'Both callbacks yield at `await` before `"done"` runs.',
        },
        {
          optionId: 'D',
          optionText: 'SyntaxError: await cannot be used inside forEach',
          reason: '`await` is inside an `async` arrow function, which is valid syntax.',
        },
      ],
      additionalExamples: [
        {
          title: 'Sequential vs. parallel async loops done right',
          lang: 'js',
          code: `// 1. Sequential (one after another): use for...of
for (const n of [1, 2]) {
  await saveItem(n);
}

// 2. Parallel (all at once, wait for all): use Promise.all + map
await Promise.all([1, 2].map((n) => saveItem(n)));`,
        },
      ],
      realWorldUseCases: [
        'Returning HTTP 200 `"Saved!"` from an Express route before `forEach(async ...)` has actually written any rows to PostgreSQL—or failing to catch errors inside `forEach`, causing unhandled promise rejections.',
      ],
      interviewPoints: [
        'Rule of thumb: **never pass an `async` function to `forEach`**. Use `for...of` for sequential awaits, or `Promise.all(arr.map(...))` for concurrent awaits.',
      ],
    },
  },
  {
    id: 'q37',
    number: 37,
    topicId: 'async-patterns-memory',
    topicLabel: 'Async & Memory',
    difficulty: 'Beginner',
    title: 'fetch() behavior on HTTP 404 and 500 responses',
    questionText:
      'When calling `await fetch("/api/missing")` and the server responds with HTTP status `404 Not Found`, what does `fetch()` do?',
    options: [
      {
        id: 'A',
        text: 'It rejects the Promise with an HTTP Error',
        feedback:
          '`fetch()` only rejects on **network failures** (DNS error, offline, connection refused, or aborted request), NOT on HTTP error status codes like 404 or 500.',
      },
      {
        id: 'B',
        text: 'It resolves normally with a Response object where `response.ok` is `false`',
        feedback:
          'Correct. Any HTTP response received from the server (even `404` or `500`) **resolves** `fetch()`. You must check `response.ok` or `response.status`.',
      },
      {
        id: 'C',
        text: 'It returns `null`',
        feedback: '`fetch()` always resolves to a `Response` instance when a server replies.',
      },
      {
        id: 'D',
        text: 'It automatically retries the request 3 times',
        feedback: '`fetch()` performs a single HTTP request with no automatic retries.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`fetch()` resolves normally on HTTP `404`/`500` responses with `response.ok === false`; it only rejects if the network request itself fails.',
      conceptExplanation: [
        'Unlike Axios (which throws on non-2xx status codes by default), the standard `fetch()` API in browsers and Node.js 18+ treats *any* completed HTTP response from the server as a **fulfilled** Promise.',
        'If your server returns `401 Unauthorized`, `404 Not Found`, or `500 Internal Server Error`, `try { const res = await fetch(url); }` does **not** jump into your `catch` block! You have to check `if (!res.ok)` (`res.ok` is `true` only for `200–299` statuses) and throw an error yourself.',
      ],
      stepByStep: [
        'Server responds with `HTTP 404` and a JSON body.',
        '`fetch()` resolves with a `Response` object (`res.status === 404`, `res.ok === false`).',
        'Without an explicit `if (!res.ok) throw ...`, the code proceeds to parse and use the error payload as if it succeeded.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'It rejects the Promise with an HTTP Error',
          reason: 'Confuses native `fetch()` with libraries like Axios or `got`.',
        },
        {
          optionId: 'C',
          optionText: 'It returns `null`',
          reason: 'Even a 404 carries headers, status, and body inside a `Response` object.',
        },
        {
          optionId: 'D',
          optionText: 'It automatically retries the request 3 times',
          reason: 'Retries must be implemented explicitly around `fetch()`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Standard safe fetch wrapper with timeout',
          lang: 'js',
          code: `async function fetchJson(url, timeoutMs = 5000) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
  }
  return res.json();
}`,
        },
      ],
      realWorldUseCases: [
        'Preventing silent frontend bugs where a `500` error JSON (`{ error: "DB down" }`) gets stored in state as user data because `res.ok` wasn’t checked before `res.json()`.',
      ],
      interviewPoints: [
        'Also remember `Promise.any([fetch(url1), fetch(url2)])`! If `url1` returns `500`, `fetch(url1)` **fulfills** unless you throw when `!res.ok`.',
      ],
    },
  },
  {
    id: 'q38',
    number: 38,
    topicId: 'async-patterns-memory',
    topicLabel: 'Async & Memory',
    difficulty: 'Intermediate',
    title: 'return promise vs. return await promise inside try/catch',
    questionText: 'What is logged when `loadUser()` runs?',
    codeSnippet: `async function loadUser() {
  try {
    return Promise.reject(new Error('DB failed'));
  } catch (err) {
    return 'fallback';
  }
}
loadUser().then(console.log).catch((e) => console.log('caught:', e.message));`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"fallback"',
        feedback:
          'Because `return` did not have `await`, `loadUser()` returned the rejected Promise straight out of the `try` block—the local `catch` never ran!',
      },
      {
        id: 'B',
        text: '"caught: DB failed"',
        feedback:
          'Correct. Without `await`, `try` finishes immediately when returning the Promise, so the rejection bypasses the inner `catch` and hits the caller’s `.catch()`.',
      },
      {
        id: 'C',
        text: 'undefined',
        feedback:
          'The rejected Promise propagates to the caller, triggering `.catch()`.',
      },
      {
        id: 'D',
        text: 'Logs both "fallback" and "caught: DB failed"',
        feedback:
          'A `try/catch` either catches an error or lets it reject—never both.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        'Returning a Promise without `await` exits the `try` block before the Promise rejects, so the `catch` block is skipped and `"caught: DB failed"` logs.',
      conceptExplanation: [
        'People often hear "you don’t need `return await` in an `async` function." Outside a `try/catch`, that’s mostly true (though `return await` preserves better async stack traces in modern V8).',
        '**Inside a `try/catch`, `return await` is essential!** If you write `return somePromise` without `await`, JavaScript hands the pending/rejected Promise directly back as the return value of `loadUser()` and exits the `try` block immediately. By the time the Promise rejects, `try/catch` is already gone.',
      ],
      stepByStep: [
        '`loadUser()` enters `try` and creates a rejected Promise.',
        '`return Promise.reject(...)` immediately returns that Promise and exits `try` without throwing synchronously.',
        'The inner `catch` block is never entered.',
        'The caller receives the rejected Promise, runs `.catch()`, and prints `"caught: DB failed"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"fallback"',
          reason: 'Only happens if you write `return await Promise.reject(...)` inside the `try` block.',
        },
        {
          optionId: 'C',
          optionText: 'undefined',
          reason: 'Rejections trigger `.catch()`, not `.then(undefined)`.',
        },
        {
          optionId: 'D',
          optionText: 'Logs both "fallback" and "caught: DB failed"',
          reason: 'If `catch` returned `"fallback"`, the outer promise would resolve, not reject.',
        },
      ],
      additionalExamples: [
        {
          title: 'Fixing it with return await',
          lang: 'js',
          code: `async function loadUserSafe() {
  try {
    return await Promise.reject(new Error('DB failed'));
  } catch (err) {
    return 'fallback';
  }
}

loadUserSafe().then(console.log); // "fallback"`,
        },
      ],
      realWorldUseCases: [
        'Database helper wrappers in Node.js (`try { return db.query(...); } catch (e) { logger.error(e); return null; }`) silently leaking raw SQL errors to callers instead of logging or returning the fallback.',
      ],
      interviewPoints: [
        'ESLint’s `no-return-await` rule was actually deprecated in ESLint v8.46 because `return await` is safer inside `try/catch` and produces cleaner stack traces in V8.',
      ],
    },
  },
  {
    id: 'q39',
    number: 39,
    topicId: 'async-patterns-memory',
    topicLabel: 'Async & Memory',
    difficulty: 'Intermediate',
    title: 'try / catch / finally return override',
    questionText: 'What does `check()` return?',
    codeSnippet: `function check() {
  try {
    return 'from-try';
  } catch (e) {
    return 'from-catch';
  } finally {
    return 'from-finally';
  }
}
console.log(check());`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"from-try"',
        feedback:
          'Even though `try` hits `return "from-try"`, the `finally` block always executes before the function exits—and a `return` inside `finally` overrides any earlier `return` or `throw`.',
      },
      {
        id: 'B',
        text: '"from-catch"',
        feedback:
          'No error is thrown in `try`, so `catch` never executes.',
      },
      {
        id: 'C',
        text: '"from-finally"',
        feedback:
          'Correct. `finally` always runs before `check()` completes, and its `return` statement replaces the pending `"from-try"` return value.',
      },
      {
        id: 'D',
        text: 'SyntaxError',
        feedback:
          'Returning from `finally` is valid JavaScript syntax (though linters warn against it with `no-unsafe-finally`).',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`finally` runs before the function exits, and returning from `finally` overrides the pending return value (or even an uncaught exception!), logging `"from-finally"`.',
      conceptExplanation: [
        'A `finally` block is guaranteed to run after `try` (and `catch`, if an error was caught)—even if `try` or `catch` contains a `return` or `throw`.',
        'Normally, `finally` is used for cleanup (closing a database connection, releasing a lock, stopping a loading spinner) and does not return anything, allowing the `return` from `try` to finish afterward. However, if you put a `return` inside `finally`, it **overrides** the pending return value—and can even swallow an uncaught error thrown in `try` or `catch`!',
      ],
      stepByStep: [
        '`try` evaluates `return "from-try"` and saves `"from-try"` as the pending completion value.',
        'Before returning to the caller, JS executes `finally`.',
        '`finally` runs `return "from-finally"`, replacing the pending completion value.',
        '`check()` returns `"from-finally"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"from-try"',
          reason: 'Happens only when `finally` does NOT contain its own `return` statement.',
        },
        {
          optionId: 'B',
          optionText: '"from-catch"',
          reason: 'Nothing threw inside `try`.',
        },
        {
          optionId: 'D',
          optionText: 'SyntaxError',
          reason: 'Allowed by the JS spec, though discouraged by ESLint (`no-unsafe-finally`).',
        },
      ],
      additionalExamples: [
        {
          title: 'Safe cleanup in finally without overriding return values',
          lang: 'js',
          code: `async function withConnection(fn) {
  const conn = await pool.connect();
  try {
    return await fn(conn); // Value preserved!
  } finally {
    conn.release();        // Cleanup only — no return here
  }
}`,
        },
      ],
      realWorldUseCases: [
        'Releasing PostgreSQL pool clients, file handles, or React `setIsLoading(false)` flags inside `finally` without accidentally swallowing errors or altering the return value.',
      ],
      interviewPoints: [
        'Classic follow-up: What if `try` has `let x = 1; return x;` and `finally` does `x = 2;` (without returning)? The function still returns `1`, because the expression `x` in `return x` was evaluated *before* `finally` ran!',
      ],
    },
  },
  {
    id: 'q40',
    number: 40,
    topicId: 'async-patterns-memory',
    topicLabel: 'Async & Memory',
    difficulty: 'Intermediate',
    title: 'WeakMap vs. Map and garbage collection',
    questionText:
      'Why would you choose a `WeakMap` instead of a `Map` when attaching metadata to DOM elements or temporary request objects?',
    options: [
      {
        id: 'A',
        text: '`WeakMap` lets you iterate all keys with `for...of` faster than `Map`',
        feedback:
          '`WeakMap` keys are **not enumerable**—it has no `.keys()`, `.values()`, `.entries()`, or `.size` precisely because garbage collection timing is non-deterministic.',
      },
      {
        id: 'B',
        text: '`WeakMap` holds weak references to keys so unused key objects can be garbage-collected automatically',
        feedback:
          'Correct. If nothing else in your app references a key object, the garbage collector can reclaim both the key and its associated entry in the `WeakMap`, preventing memory leaks.',
      },
      {
        id: 'C',
        text: '`WeakMap` accepts strings and numbers as keys with less memory overhead',
        feedback:
          '`WeakMap` keys must be **objects** (or non-registered Symbols in ES2023+); primitives like strings and numbers throw a `TypeError`.',
      },
      {
        id: 'D',
        text: '`WeakMap` automatically persists entries to `localStorage`',
        feedback:
          '`WeakMap` lives strictly in runtime memory and has nothing to do with `localStorage`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`WeakMap` holds weak references to object keys, letting the garbage collector free unused keys and values automatically instead of leaking memory.',
      conceptExplanation: [
        'A regular `Map` holds **strong references** to every key you insert with `map.set(obj, data)`. Even if you remove a DOM node from the page or finish handling an HTTP request, that object stays alive in memory forever unless you remember to call `map.delete(obj)`.',
        'A `WeakMap` solves this by holding **weak references** to its keys. As soon as no other part of your program holds a reference to `obj`, the JavaScript garbage collector is free to reclaim `obj` and automatically drop its `WeakMap` entry.',
      ],
      stepByStep: [
        'Suppose `let req = { id: 1 }; cache.set(req, meta);`.',
        'Later, `req = null;` removes the last external reference to `{ id: 1 }`.',
        'In a `Map`, `{ id: 1 }` and `meta` remain pinned in memory forever (a memory leak).',
        'In a `WeakMap`, the garbage collector can reclaim `{ id: 1 }` and `meta` automatically.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '`WeakMap` lets you iterate all keys with `for...of` faster than `Map`',
          reason: '`WeakMap` is intentionally non-iterable so your code cannot observe when garbage collection runs.',
        },
        {
          optionId: 'C',
          optionText: '`WeakMap` accepts strings and numbers as keys with less memory overhead',
          reason: 'Passing `"abc"` or `123` as a `WeakMap` key throws `TypeError: Invalid value used as weak map key`.',
        },
        {
          optionId: 'D',
          optionText: '`WeakMap` automatically persists entries to `localStorage`',
          reason: 'In-memory collection only.',
        },
      ],
      additionalExamples: [
        {
          title: 'Memoizing computed results per object without leaking memory',
          lang: 'js',
          code: `const processedCache = new WeakMap();

function analyzePayload(payloadObj) {
  if (processedCache.has(payloadObj)) {
    return processedCache.get(payloadObj);
  }
  const summary = { keyCount: Object.keys(payloadObj).length };
  processedCache.set(payloadObj, summary);
  return summary;
}
// Once payloadObj goes out of scope, its cached summary can be garbage-collected.`,
        },
      ],
      realWorldUseCases: [
        'Attaching per-request trace IDs or parsed auth context to Node.js `IncomingMessage` objects, or caching derived data for DOM nodes in UI frameworks without manual cleanup.',
      ],
      interviewPoints: [
        'Same distinction applies to `WeakSet` vs. `Set`: `WeakSet` only stores objects (or non-registered Symbols), is non-iterable, and does not prevent garbage collection.',
      ],
    },
  },
];
