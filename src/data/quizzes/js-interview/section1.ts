import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_1_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    examNumber: 1,
    topicId: 'objects-memory',
    topicLabel: 'Objects & Memory',
    difficulty: 'Beginner',
    title: 'Spread operator shallow copy and nested mutation',
    questionText: 'What is logged?',
    codeSnippet: `const obj = { a: 1, b: { c: 2 } };
const copy = { ...obj };
copy.b.c = 99;
console.log(obj.b.c);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '2',
        feedback:
          'Spread syntax creates a shallow copy, not a deep copy. Because `b` is a nested object, `copy.b` and `obj.b` point to the exact same object in memory.',
      },
      {
        id: 'B',
        text: 'undefined',
        feedback:
          'All properties of `obj` are copied onto `copy`, including the reference stored in `b`. Nothing removes `b` or `c`.',
      },
      {
        id: 'C',
        text: '99',
        feedback:
          'Correct. `{ ...obj }` only copies top-level properties. `copy.b` holds the same memory reference as `obj.b`, so changing `copy.b.c` mutates `obj.b.c` as well.',
      },
      {
        id: 'D',
        text: 'TypeError',
        feedback:
          '`const` only prevents reassigning the variable `copy` itself; it does not make properties on `copy` or nested objects read-only.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary: 'Mutating `copy.b.c` modifies the shared nested object, so `obj.b.c` logs `99`.',
      conceptExplanation: [
        'In JavaScript, primitive values (numbers, strings, booleans, `null`, `undefined`, symbols, bigints) are copied by value. Objects, arrays, and functions are stored in the heap, and variables or properties hold references (pointers) to those heap locations.',
        'The object spread operator (`{ ...obj }`) creates a brand-new outer object and copies every enumerable own property from `obj` into `copy`. For `a: 1`, it copies the number `1`. For `b`, the value of `obj.b` is a reference to `{ c: 2 }`, so `copy.b` receives a copy of that reference—not a clone of the nested object.',
        'As a result, `obj !== copy` is `true`, while `obj.b === copy.b` is also `true`.',
      ],
      stepByStep: [
        '`obj` is created in memory with primitive `a: 1` and property `b` pointing to a nested object (say address `#H1` containing `{ c: 2 }`).',
        '`const copy = { ...obj }` allocates a new outer object and copies top-level entries: `copy.a = 1`, and `copy.b = #H1`.',
        '`copy.b.c = 99` follows pointer `#H1` and updates `c` from `2` to `99` in place.',
        '`console.log(obj.b.c)` reads `obj.b` (still pointing to `#H1`) and prints `99`.',
      ],
      executionTable: [
        { step: '1', expression: 'const obj = { a: 1, b: { c: 2 } }', state: 'obj.b -> #H1 ({ c: 2 })', result: 'Allocated' },
        { step: '2', expression: 'const copy = { ...obj }', state: 'copy.b -> #H1 ({ c: 2 })', result: 'Shallow clone' },
        { step: '3', expression: 'copy.b.c = 99', state: '#H1 is now { c: 99 }', result: '99' },
        { step: '4', expression: 'console.log(obj.b.c)', state: 'Reads #H1.c', result: 'Logs 99' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '2',
          reason:
            'Developers often assume `{ ...obj }` clones the entire object tree recursively. It does not—nested objects remain shared references.',
        },
        {
          optionId: 'B',
          optionText: 'undefined',
          reason:
            '`b` is an enumerable own property on `obj`, so spread copies it faithfully. `obj.b.c` remains a defined property.',
        },
        {
          optionId: 'D',
          optionText: 'TypeError',
          reason:
            '`const` binds the identifier `copy` to a fixed reference; mutating properties inside that object is completely valid unless the object is frozen in strict mode.',
        },
      ],
      additionalExamples: [
        {
          title: 'Top-level primitive changes stay isolated, nested changes leak',
          lang: 'js',
          code: `const user = { name: 'Asha', settings: { theme: 'light' } };
const draft = { ...user };

draft.name = 'Kiran';
draft.settings.theme = 'dark';

console.log(user.name);           // 'Asha' (isolated)
console.log(user.settings.theme); // 'dark' (shared reference!)`,
          caption: 'Changing `draft.name` does not affect `user.name`, because strings are primitives.',
        },
        {
          title: 'Fixing nested updates with nested spread or structuredClone',
          lang: 'js',
          code: `// Pattern 1: Immutable nested update (common in React/state reducers)
const safeCopy = {
  ...obj,
  b: { ...obj.b, c: 99 },
};

// Pattern 2: Full deep clone
const fullClone = structuredClone(obj);
fullClone.b.c = 99;
console.log(obj.b.c); // 2`,
        },
      ],
      realWorldUseCases: [
        'In React or Redux reducers, doing `const next = { ...state }; next.filters.page = 2` silently mutates old state and breaks change detection or time-travel debugging.',
        'In Node.js Express/Fastify middleware, copying a shared default config with `{ ...defaultConfig }` and then pushing into `config.cors.origins` mutates the global config across all requests.',
      ],
      interviewPoints: [
        '`Object.assign({}, obj)` has the exact same shallow-copy behavior as `{ ...obj }`.',
        'Array spread `[...arr]` is also shallow—if `arr` contains objects, mutating `copy[0].id` mutates `arr[0].id`.',
        'Remember the distinction: `const` protects the variable binding, not object mutability.',
      ],
    },
  },
  {
    id: 'q2',
    number: 2,
    examNumber: 9,
    topicId: 'objects-memory',
    topicLabel: 'Objects & Memory',
    difficulty: 'Intermediate',
    title: 'Native deep cloning with structuredClone()',
    questionText:
      'How do you create a native deep copy of a nested object containing Date and Map instances (without external libraries) in modern JS?',
    options: [
      {
        id: 'A',
        text: 'structuredClone(obj)',
        feedback:
          'Correct. `structuredClone()` is built into modern browsers and Node.js (v17+) and deeply clones nested objects, `Date`, `Map`, `Set`, `RegExp`, and circular references.',
      },
      {
        id: 'B',
        text: '{ ...obj }',
        feedback:
          'Object spread only performs a shallow copy; nested objects, `Date` instances, and `Map` instances still share the original references.',
      },
      {
        id: 'C',
        text: 'Object.assign({}, obj)',
        feedback:
          '`Object.assign()` is also a shallow copy—it copies top-level property values (which are references for nested objects, `Date`, and `Map`).',
      },
      {
        id: 'D',
        text: 'JSON.parse(JSON.stringify(obj))',
        feedback:
          'The JSON trick converts `Date` objects into ISO strings and turns `Map` instances into empty `{}` objects, losing both types and data.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`structuredClone(obj)` natively deep-clones nested structures while preserving built-in types like `Date` and `Map`.',
      conceptExplanation: [
        'For years, JavaScript lacked a built-in deep clone function, forcing developers to install `lodash.cloneDeep` or abuse `JSON.parse(JSON.stringify(obj))`.',
        'Modern runtimes now provide the global `structuredClone(value)` API (defined in the HTML Standard and implemented in browsers, Node.js 17+, Deno, and Bun). Under the hood, it runs the Structured Clone Algorithm—the same mechanism used to pass data across `postMessage()`, Web Workers, and IndexedDB.',
        'Unlike JSON serialization, the Structured Clone Algorithm walks the object graph in memory and reconstructs native types such as `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, typed arrays, and even circular object graphs.',
      ],
      stepByStep: [
        '`structuredClone(obj)` traverses `obj` recursively.',
        'When it sees a plain object or array, it allocates a new object or array and clones its entries.',
        'When it sees a `Date`, it creates a new `Date` instance with the same timestamp.',
        'When it sees a `Map`, it creates a new `Map` and recursively clones every key and value inside it.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: '{ ...obj }',
          reason:
            'Spread syntax creates a shallow copy only. Modifying a `Map` or calling `setFullYear()` on a `Date` inside the copy mutates the original object too.',
        },
        {
          optionId: 'C',
          optionText: 'Object.assign({}, obj)',
          reason:
            'Identical limitation to spread syntax: it copies top-level enumerable own properties by assignment, leaving nested references shared.',
        },
        {
          optionId: 'D',
          optionText: 'JSON.parse(JSON.stringify(obj))',
          reason:
            'JSON only supports strings, numbers, booleans, null, arrays, and plain objects. `Date` becomes a string, `Map`/`Set` serialize to `{}`, `undefined` keys vanish, and circular objects throw a `TypeError`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Comparing structuredClone vs. JSON round-trip on Date and Map',
          lang: 'js',
          code: `const original = {
  createdAt: new Date('2026-12-01T10:00:00Z'),
  scores: new Map([['alice', 42]]),
};

const jsonClone = JSON.parse(JSON.stringify(original));
console.log(jsonClone.createdAt instanceof Date); // false (it's a string!)
console.log(jsonClone.scores instanceof Map);     // false (it's {}!)

const deep = structuredClone(original);
deep.scores.set('alice', 99);
console.log(deep.createdAt instanceof Date);      // true
console.log(original.scores.get('alice'));        // 42 (untouched)`,
        },
        {
          title: 'What structuredClone cannot clone (throws DataCloneError)',
          lang: 'js',
          code: `const withFn = { run: () => 'hi' };
// structuredClone(withFn); // DOMException [DataCloneError]: () => 'hi' could not be cloned.`,
          caption: 'Functions, DOM nodes, Symbols, and property descriptors/prototypes are not cloneable.',
        },
      ],
      realWorldUseCases: [
        'Cloning API request/response payloads or test fixtures in Node.js test suites without test cases polluting each other.',
        'Creating editable form drafts from state objects that contain `Date` instances or `Map` lookups in frontend applications.',
      ],
      interviewPoints: [
        '`structuredClone()` handles circular references (`a.self = a`) safely without infinite recursion.',
        'It throws a `DataCloneError` (`DOMException`) if the object contains functions, `Symbol` values, or DOM elements.',
        'Class instances lose their prototype chain and become plain objects when cloned with `structuredClone()`.',
      ],
    },
  },
  {
    id: 'q3',
    number: 3,
    examNumber: 11,
    topicId: 'objects-memory',
    topicLabel: 'Objects & Memory',
    difficulty: 'Intermediate',
    title: 'Objects as plain object property keys',
    questionText: 'What is the output of:',
    codeSnippet: `const a = {};
const b = { key: "b" };
const c = { key: "c" };
a[b] = 123;
a[c] = 456;
console.log(a[b]);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'TypeError',
        feedback:
          'JavaScript does not throw an error when an object is used inside bracket notation `a[b]`; instead, it coerces the key to a string.',
      },
      {
        id: 'B',
        text: 'undefined',
        feedback:
          'Because both `b` and `c` coerce to the same string key `"[object Object]"`, `a[b]` actually resolves to the value stored at `a["[object Object]"]`.',
      },
      {
        id: 'C',
        text: '456',
        feedback:
          'Correct. Plain object keys must be strings or symbols. Both `b` and `c` convert to `"[object Object]"`, so `a[c] = 456` overwrites `a[b]`.',
      },
      {
        id: 'D',
        text: '123',
        feedback:
          'Plain objects do not track keys by object identity. `b` and `c` produce the exact same coerced string key, so the second assignment overwrites the first.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'Both `b` and `c` stringify to `"[object Object]"`, so `a[c] = 456` overwrites `a["[object Object]"]`, and `a[b]` logs `456`.',
      conceptExplanation: [
        'In JavaScript, property keys on a plain `Object` can only ever be **Strings** or **Symbols**. When you evaluate `obj[expr]`, JavaScript runs the internal `ToPropertyKey` conversion on `expr`.',
        'If `expr` is not already a String or Symbol, JavaScript converts it to a primitive and then to a string (essentially calling `.toString()`). For any plain object without a custom `toString()` or `[Symbol.toPrimitive]()`, `Object.prototype.toString()` returns `"[object Object]"`.',
        'Because `b` and `c` are two different objects that share the default `.toString()` output, they collide on the exact same property name inside `a`.',
      ],
      stepByStep: [
        '`a` starts as an empty object `{}`.',
        '`a[b] = 123` evaluates `String(b)` → `"[object Object]"`, setting `a["[object Object]"] = 123`.',
        '`a[c] = 456` evaluates `String(c)` → `"[object Object]"`, overwriting `a["[object Object]"] = 456`.',
        '`console.log(a[b])` evaluates `String(b)` → `"[object Object]"` and reads `a["[object Object]"]`, logging `456`.',
      ],
      executionTable: [
        { step: '1', expression: 'a[b] = 123', state: 'Key becomes "[object Object]"', result: 'a = { "[object Object]": 123 }' },
        { step: '2', expression: 'a[c] = 456', state: 'Key becomes "[object Object]"', result: 'a = { "[object Object]": 456 }' },
        { step: '3', expression: 'console.log(a[b])', state: 'Looks up a["[object Object]"]', result: 'Logs 456' },
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'TypeError',
          reason:
            'JS objects perform implicit string coercion on computed property keys instead of rejecting non-string keys.',
        },
        {
          optionId: 'B',
          optionText: 'undefined',
          reason:
            'The key `"b"` is never used—`b` is an object `{ key: "b" }`, and its string representation `"[object Object]"` is present on `a`.',
        },
        {
          optionId: 'D',
          optionText: '123',
          reason:
            'Only a `Map` (or `WeakMap`) keeps `b` and `c` distinct by object reference. A plain object merges them under `"[object Object]"`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Using Map when you actually want object keys',
          lang: 'js',
          code: `const map = new Map();
const b = { key: 'b' };
const c = { key: 'c' };

map.set(b, 123);
map.set(c, 456);

console.log(map.get(b)); // 123
console.log(map.get(c)); // 456`,
        },
      ],
      realWorldUseCases: [
        'Caching metadata or request context per object instance in Node.js (e.g., attaching per-socket state or parsed metadata to a `Request` object) requires `Map` or `WeakMap`, never a plain `{}` lookup.',
        'Buggy memoization caches that do `cache[args] = result` silently collide whenever objects are passed as arguments because every object key becomes `"[object Object]"`.',
      ],
      interviewPoints: [
        'Follow-up question: What if you want object keys that do not leak memory when the key object is no longer referenced elsewhere? Use `WeakMap`.',
        'Even numeric keys on plain objects (`obj[1]`) are stored internally as strings (`"1"`), so `Object.keys({ 1: "x" })` returns `["1"]`.',
      ],
    },
  },
  {
    id: 'q4',
    number: 4,
    examNumber: 32,
    topicId: 'objects-memory',
    topicLabel: 'Objects & Memory',
    difficulty: 'Beginner',
    title: 'Map vs. Object for insertion order and object keys',
    questionText:
      'Which built-in structure maintains insertion order and allows objects as keys without converting them to strings?',
    options: [
      {
        id: 'A',
        text: 'Object',
        feedback:
          'Plain objects coerce non-Symbol keys to strings (`"[object Object]"`) and also reorder non-negative integer string keys numerically before regular string keys.',
      },
      {
        id: 'B',
        text: 'Array',
        feedback:
          'Arrays are integer-indexed sequences (`0, 1, 2...`), not arbitrary key-value dictionaries.',
      },
      {
        id: 'C',
        text: 'Map',
        feedback:
          'Correct. `Map` preserves exact insertion order for all keys and accepts any value—including objects and functions—by identity.',
      },
      {
        id: 'D',
        text: 'Set',
        feedback:
          '`Set` stores unique values (no separate key-to-value mapping), though it does maintain insertion order.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        '`Map` stores key-value pairs in exact insertion order and accepts any type—including objects, functions, and primitives—without string conversion.',
      conceptExplanation: [
        'Before ES6, developers used plain `{}` objects as hash maps. That came with three subtle drawbacks: keys were coerced to strings, inherited prototype properties like `toString` or `constructor` could collide with user keys, and integer-like keys (`"2"`, `"10"`) were iterated in ascending numeric order rather than insertion order.',
        'ES6 introduced `Map` specifically for key-value collections. A `Map` compares keys using the `SameValueZero` algorithm (essentially `===`, except `NaN` equals `NaN`), preserves strict insertion order for every key type, exposes `.size` in O(1) time, and has no prototype key collisions.',
      ],
      stepByStep: [
        'Key lookup in a `Map` uses internal hash/identity comparison rather than `ToPropertyKey` string conversion.',
        'If you call `map.set(objA, 1)` and `map.set(objB, 2)`, both entries live side by side because `objA !== objB`.',
        'Iterating over `map` via `for (const [k, v] of map)` yields `[objA, 1]` followed by `[objB, 2]` in exact insertion order.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Object',
          reason:
            'Objects coerce object keys to `"[object Object]"` and sort array-index keys (`"0"`, `"1"`, `"2"`) ahead of other keys regardless of insertion order.',
        },
        {
          optionId: 'B',
          optionText: 'Array',
          reason:
            'Arrays map numeric indices to values. Setting `arr[someObj] = 1` sets a string property `"[object Object]"` on the array object rather than an indexed element.',
        },
        {
          optionId: 'D',
          optionText: 'Set',
          reason:
            '`Set` stores a collection of unique values rather than key-value pairs (`set.add(val)`, not `set.set(key, val)`).',
        },
      ],
      additionalExamples: [
        {
          title: 'Key ordering difference: Object vs. Map',
          lang: 'js',
          code: `const obj = {};
obj['b'] = 1;
obj['2'] = 2;
obj['1'] = 3;
console.log(Object.keys(obj)); // ['1', '2', 'b'] (numeric keys reordered!)

const map = new Map();
map.set('b', 1);
map.set('2', 2);
map.set('1', 3);
console.log([...map.keys()]);    // ['b', '2', '1'] (exact insertion order)`,
        },
      ],
      realWorldUseCases: [
        'Building an LRU cache in Node.js: because `Map` preserves insertion order, deleting and re-inserting an accessed key moves it to the end in O(1) time, and `map.keys().next().value` gives the oldest entry.',
        'Grouping or annotating DOM elements or AST nodes without mutating the objects themselves.',
      ],
      interviewPoints: [
        'Know when to choose `Object` vs. `Map`: use `Object` for fixed-shape records and JSON payloads; use `Map` for dynamic dictionaries, frequent additions/deletions, non-string keys, or strict insertion ordering.',
        '`JSON.stringify(new Map([["a", 1]]))` returns `"{}"`—convert to an object first via `Object.fromEntries(map)` or an array via `[...map]`.',
      ],
    },
  },
  {
    id: 'q5',
    number: 5,
    examNumber: 39,
    topicId: 'objects-memory',
    topicLabel: 'Objects & Memory',
    difficulty: 'Intermediate',
    title: 'Object.freeze() and shallow immutability',
    questionText: 'What does `Object.freeze(obj)` do?',
    options: [
      {
        id: 'A',
        text: 'Prevents adding, deleting, or modifying top-level properties, but nested objects remain mutable',
        feedback:
          'Correct. `Object.freeze()` applies only to the direct own properties of `obj`. Nested objects stay mutable unless you freeze them recursively.',
      },
      {
        id: 'B',
        text: 'Throws an error in non-strict mode when a property is modified',
        feedback:
          'In non-strict (sloppy) mode, writes to a frozen object fail silently. A `TypeError` is only thrown in strict mode (including ES modules).',
      },
      {
        id: 'C',
        text: 'Deeply freezes all nested objects and arrays inside `obj`',
        feedback:
          '`Object.freeze()` is shallow by design. It does not walk nested objects or arrays.',
      },
      {
        id: 'D',
        text: 'Allows modifying existing properties but prevents adding new ones',
        feedback:
          'That describes `Object.seal()` (and `Object.preventExtensions()` for preventing additions only), not `Object.freeze()`.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`Object.freeze(obj)` locks top-level properties (no additions, deletions, or value/descriptor changes), while leaving nested objects mutable.',
      conceptExplanation: [
        'JavaScript offers three progressive levels of locking down an object: `Object.preventExtensions()`, `Object.seal()`, and `Object.freeze()`.',
        '`Object.freeze(obj)` is the strictest of the three: it marks the object non-extensible and sets every own property descriptor to `configurable: false` and `writable: false`. Once frozen, you cannot add new properties, delete existing ones, change existing values, or reconfigure descriptors.',
        'However, like spread syntax and `Object.assign()`, `Object.freeze()` is **shallow**. If `obj.config` points to another object, freezing `obj` prevents you from reassigning `obj.config = somethingElse`, but it does not freeze the object that `obj.config` points to.',
      ],
      stepByStep: [
        '`Object.freeze(obj)` marks `obj` as non-extensible.',
        'It iterates over `obj`’s own properties and sets `writable: false` (for data properties) and `configurable: false`.',
        'Any top-level mutation (`obj.a = 2`, `obj.newKey = 3`, `delete obj.a`) is blocked (silently in sloppy mode, `TypeError` in strict mode).',
        'A nested mutation (`obj.nested.x = 2`) only reads `obj.nested` (allowed) and writes to the unfrozen nested object (also allowed).',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'Throws an error in non-strict mode when a property is modified',
          reason:
            'Strict mode (or ES Modules, which are always strict) throws a `TypeError`. Non-strict scripts silently ignore the failed assignment.',
        },
        {
          optionId: 'C',
          optionText: 'Deeply freezes all nested objects and arrays inside `obj`',
          reason:
            'If you need deep immutability, you must write a recursive `deepFreeze()` helper yourself.',
        },
        {
          optionId: 'D',
          optionText: 'Allows modifying existing properties but prevents adding new ones',
          reason:
            'Allowing edits to existing writable properties while blocking additions/deletions describes `Object.seal()`, not `Object.freeze()`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Comparing preventExtensions, seal, and freeze',
          lang: 'js',
          code: `'use strict';
const a = Object.preventExtensions({ x: 1 });
a.x = 2;       // Allowed
delete a.x;    // Allowed
// a.y = 3;    // TypeError (cannot add)

const b = Object.seal({ x: 1 });
b.x = 2;       // Allowed
// delete b.x; // TypeError (cannot delete)
// b.y = 3;    // TypeError (cannot add)

const c = Object.freeze({ x: 1, nested: { y: 1 } });
// c.x = 2;    // TypeError (read-only)
c.nested.y = 9; // Allowed unless deep-frozen!`,
        },
        {
          title: 'Writing a safe deepFreeze utility',
          lang: 'js',
          code: `function deepFreeze(value, seen = new WeakSet()) {
  if (value === null || typeof value !== 'object' || seen.has(value)) {
    return value;
  }
  seen.add(value);
  for (const key of Reflect.ownKeys(value)) {
    deepFreeze(value[key], seen);
  }
  return Object.freeze(value);
}`,
        },
      ],
      realWorldUseCases: [
        'Freezing enum-like configuration constants (`export const ROLES = Object.freeze({ ADMIN: "admin", USER: "user" })`) in shared Node.js modules.',
        'Using `deepFreeze` in test suites to assert that pure reducer or helper functions never accidentally mutate their input objects.',
      ],
      interviewPoints: [
        '`Object.freeze()` also works on arrays (`Object.freeze([1, 2])` blocks `.push()`, `.pop()`, and index reassignment).',
        'Note the difference between TypeScript `as const` / `Readonly<T>` (compile-time only) and `Object.freeze()` (runtime enforcement).',
      ],
    },
  },
];
