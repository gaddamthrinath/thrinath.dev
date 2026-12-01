import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_6_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q26',
    number: 26,
    topicId: 'prototypes-this',
    topicLabel: 'Prototypes & this',
    difficulty: 'Intermediate',
    title: 'Prototype lookup and Object.create(null)',
    questionText: 'What is logged?',
    codeSnippet: `const plain = {};
const dict = Object.create(null);
console.log(typeof plain.toString, typeof dict.toString);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"function" "function"',
        feedback:
          '`dict` has `null` as its prototype, so it does not inherit `toString` or any other method from `Object.prototype`.',
      },
      {
        id: 'B',
        text: '"function" "undefined"',
        feedback:
          'Correct. `plain` inherits `toString` from `Object.prototype`, while `dict` has no prototype (`null`), so `dict.toString` is `undefined`.',
      },
      {
        id: 'C',
        text: '"undefined" "undefined"',
        feedback:
          'Every normal `{}` object inherits built-in methods like `toString` and `hasOwnProperty` from `Object.prototype`.',
      },
      {
        id: 'D',
        text: 'TypeError',
        feedback:
          'Reading a missing property on an object does not throw—it simply returns `undefined`, and `typeof undefined` is `"undefined"`.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`plain.toString` comes from `Object.prototype` (`"function"`), while `dict` has no prototype (`"undefined"`).',
      conceptExplanation: [
        'When you read `obj.prop`, JavaScript first checks if `prop` exists directly on `obj`. If not, it walks up the **prototype chain** (`Object.getPrototypeOf(obj)`) until it finds the property or hits `null`.',
        'A normal `{}` literal links to `Object.prototype`, which gives it helper methods like `toString` and `hasOwnProperty`. `Object.create(null)` creates a pure dictionary object with **no prototype at all**.',
      ],
      stepByStep: [
        '`plain.toString` is not on `plain`, so JS looks up `Object.prototype.toString` → `"function"`.',
        '`dict.toString` is not on `dict`, and its prototype is `null`, so lookup stops → `undefined`.',
        '`typeof undefined` returns `"undefined"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"function" "function"',
          reason: 'Assumes every object in JavaScript automatically inherits from `Object.prototype`.',
        },
        {
          optionId: 'C',
          optionText: '"undefined" "undefined"',
          reason: 'Forgets that `{}` objects inherit `Object.prototype` methods.',
        },
        {
          optionId: 'D',
          optionText: 'TypeError',
          reason: 'Accessing a missing property on an object returns `undefined`; calling `dict.toString()` would throw, not `typeof dict.toString`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Why libraries sometimes use Object.create(null)',
          lang: 'js',
          code: `const unsafe = {};
console.log('toString' in unsafe); // true (inherited from Object.prototype!)

const safeDict = Object.create(null);
console.log('toString' in safeDict); // false (only user keys exist)`,
        },
      ],
      realWorldUseCases: [
        'Express/Node query parsers (`req.query`) use `Object.create(null)` so user-supplied keys like `constructor` or `__proto__` never collide with built-in `Object.prototype` properties.',
      ],
      interviewPoints: [
        'In modern code, `Object.hasOwn(obj, key)` is safer than `obj.hasOwnProperty(key)` because `obj.hasOwnProperty` crashes on `Object.create(null)` objects.',
      ],
    },
  },
  {
    id: 'q27',
    number: 27,
    topicId: 'prototypes-this',
    topicLabel: 'Prototypes & this',
    difficulty: 'Intermediate',
    title: 'Losing this when extracting an object method',
    questionText: 'What happens in strict mode (or an ES module)?',
    codeSnippet: `const user = {
  name: 'Riya',
  greet() {
    return \`Hi, \${this.name}\`;
  }
};
const fn = user.greet;
console.log(fn());`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"Hi, Riya"',
        feedback:
          'When `fn()` is called directly without `user.` in front of it, `this` is no longer `user`.',
      },
      {
        id: 'B',
        text: '"Hi, undefined"',
        feedback:
          'In non-strict mode `this` falls back to the global object (`window.name` is `undefined`), but in **strict mode** `this` is `undefined`, so `this.name` throws!',
      },
      {
        id: 'C',
        text: 'TypeError: Cannot read properties of undefined',
        feedback:
          'Correct. Calling `fn()` standalone sets `this` to `undefined` in strict mode, so reading `this.name` throws a `TypeError`.',
      },
      {
        id: 'D',
        text: 'ReferenceError',
        feedback:
          '`fn` is properly declared and `this` is a keyword, so there is no `ReferenceError`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'Detaching `user.greet` into `fn` drops the receiver (`user`), so `fn()` runs with `this === undefined` in strict mode and throws a `TypeError`.',
      conceptExplanation: [
        'For a regular function or object method, `this` is **not** decided where the function is defined—it is decided by **how the function is called**.',
        'When you call `user.greet()`, the dot tells JavaScript: "run `greet` with `this = user`." When you copy the function reference to `const fn = user.greet` and call `fn()`, there is no object before a dot. In strict mode (which all ES modules and classes use), `this` becomes `undefined`.',
      ],
      stepByStep: [
        '`const fn = user.greet` copies the function reference without `user`.',
        '`fn()` is invoked as a plain function call.',
        'In strict mode, `this` inside `fn` is `undefined`.',
        'Evaluating `this.name` tries to read `undefined.name` and throws `TypeError`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"Hi, Riya"',
          reason: 'Assumes regular methods stay permanently tied to their parent object.',
        },
        {
          optionId: 'B',
          optionText: '"Hi, undefined"',
          reason: 'Happens only in non-strict (sloppy) scripts where `this` defaults to `globalThis`. The question specifies strict mode.',
        },
        {
          optionId: 'D',
          optionText: 'ReferenceError',
          reason: '`fn` is defined; the failure happens when reading `.name` on `undefined`.',
        },
      ],
      additionalExamples: [
        {
          title: 'Fixing detached methods with .bind() or a wrapper arrow',
          lang: 'js',
          code: `// Fix 1: bind permanently attaches 'this' to user
const boundGreet = user.greet.bind(user);
console.log(boundGreet()); // "Hi, Riya"

// Fix 2: wrapper arrow preserves the dot call
setTimeout(() => console.log(user.greet()), 10); // "Hi, Riya"`,
        },
      ],
      realWorldUseCases: [
        'Passing a class method directly to a callback like `button.addEventListener("click", handler.save)` or `app.get("/users", controller.list)` drops `this` unless you bind it or wrap it in an arrow function.',
      ],
      interviewPoints: [
        'Remember the three explicit `this` helpers: `.call(obj, a, b)` calls immediately with comma args, `.apply(obj, [a, b])` calls immediately with an array, and `.bind(obj)` returns a new bound function to call later.',
      ],
    },
  },
  {
    id: 'q28',
    number: 28,
    topicId: 'prototypes-this',
    topicLabel: 'Prototypes & this',
    difficulty: 'Intermediate',
    title: 'Constructor return behavior with the new keyword',
    questionText: 'What is logged?',
    codeSnippet: `function User(name) {
  this.name = name;
  return { name: 'Override' };
}
const u = new User('Asha');
console.log(u.name);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: '"Asha"',
        feedback:
          'When a constructor explicitly returns a non-primitive **object**, `new` discards `this` and returns that object instead.',
      },
      {
        id: 'B',
        text: '"Override"',
        feedback:
          'Correct. Returning an object from a constructor overrides the newly created `this` instance.',
      },
      {
        id: 'C',
        text: 'undefined',
        feedback:
          'The returned object `{ name: "Override" }` becomes `u`, so `u.name` is `"Override"`.',
      },
      {
        id: 'D',
        text: 'TypeError',
        feedback:
          'Returning a value from a constructor function or class is completely valid syntax.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        'Because `User` explicitly returns an object (`{ name: "Override" }`), `new User("Asha")` returns that object instead of `this`, logging `"Override"`.',
      conceptExplanation: [
        'When you call a function with `new`, JavaScript does four things: (1) creates a fresh empty object linked to `User.prototype`, (2) binds `this` to that new object, (3) runs the function body, and (4) decides what to return.',
        'The return rule has a neat twist: if the constructor returns a **primitive** (like `return 42;` or `return "ok";`) or nothing at all, `new` ignores it and returns `this`. But if the constructor explicitly returns an **object** (including an array or function), `new` returns that object instead!',
      ],
      stepByStep: [
        '`new User("Asha")` creates an empty `this` object and sets `this.name = "Asha"`.',
        'The function hits `return { name: "Override" }`.',
        'Because `{ name: "Override" }` is an object, `new` discards `this` and assigns `{ name: "Override" }` to `u`.',
        '`console.log(u.name)` logs `"Override"`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '"Asha"',
          reason: 'Would happen only if the constructor had no `return`, or returned a primitive like `return 123;`.',
        },
        {
          optionId: 'C',
          optionText: 'undefined',
          reason: '`u` receives `{ name: "Override" }`, which has a `name` property.',
        },
        {
          optionId: 'D',
          optionText: 'TypeError',
          reason: 'Constructors are allowed to return custom objects (a pattern used for singletons or proxies).',
        },
      ],
      additionalExamples: [
        {
          title: 'Returning a primitive vs. returning an object',
          lang: 'js',
          code: `function BoxA() {
  this.val = 10;
  return 999; // Primitive -> ignored!
}
function BoxB() {
  this.val = 10;
  return [1, 2]; // Object (Array) -> replaces 'this'!
}

console.log(new BoxA().val); // 10
console.log(new BoxB());     // [1, 2]`,
        },
      ],
      realWorldUseCases: [
        'Returning a `Proxy` wrapper or a cached singleton instance from a class constructor without changing how callers instantiate it with `new Service()`.',
      ],
      interviewPoints: [
        'Notice that when a constructor returns a plain object `{ name: "Override" }`, `u instanceof User` becomes `false` because the returned object is not linked to `User.prototype`.',
      ],
    },
  },
  {
    id: 'q29',
    number: 29,
    topicId: 'prototypes-this',
    topicLabel: 'Prototypes & this',
    difficulty: 'Intermediate',
    title: 'ES6 class private fields (#field)',
    questionText: 'What happens when you access a private class field from outside the class?',
    codeSnippet: `class Wallet {
  #balance = 100;
}
const w = new Wallet();
console.log(w.#balance);`,
    codeLang: 'js',
    options: [
      {
        id: 'A',
        text: 'Logs 100',
        feedback:
          '`#balance` is a true private field enforced by the JavaScript engine—it cannot be read outside the `Wallet` class body.',
      },
      {
        id: 'B',
        text: 'Logs undefined',
        feedback:
          'Unlike a missing regular property (`w.foo`), `#balance` is not a normal property on `w`; referencing `#balance` outside `Wallet` fails at parse time.',
      },
      {
        id: 'C',
        text: 'Throws a SyntaxError',
        feedback:
          'Correct. Accessing `#balance` outside the enclosing `Wallet` class is invalid syntax and throws a `SyntaxError` before the code even runs.',
      },
      {
        id: 'D',
        text: 'Logs null',
        feedback:
          'Private fields are strictly scoped to the class body and throw a `SyntaxError` if referenced externally.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'JavaScript `#private` fields are enforced at the language level—referencing `w.#balance` outside `class Wallet` throws a `SyntaxError`.',
      conceptExplanation: [
        'Before ES2022, developers used naming conventions like `this._balance` to signal "please don’t touch this." That was only a polite hint; external code could still read, overwrite, or `Object.keys()` it.',
        'Real private fields use the `#` prefix (`#balance`). The JavaScript engine stores them in an internal slot inaccessible from outside the class body. Trying to write `w.#balance` outside the class is caught immediately as a **`SyntaxError`**.',
      ],
      stepByStep: [
        'The parser reads `w.#balance` outside `class Wallet`.',
        'No `#balance` private name exists in the outer scope.',
        'The engine immediately throws `SyntaxError: Private field \'#balance\' must be declared in an enclosing class`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Logs 100',
          reason: 'Confuses `#balance` with `_balance` (a normal public property with an underscore convention).',
        },
        {
          optionId: 'B',
          optionText: 'Logs undefined',
          reason: 'Accessing `w["#balance"]` returns `undefined` (because that looks up a string key `"#balance"`), whereas `w.#balance` is a `SyntaxError`.',
        },
        {
          optionId: 'D',
          optionText: 'Logs null',
          reason: 'Private fields never silently return `null` when accessed illegally.',
        },
      ],
      additionalExamples: [
        {
          title: 'Exposing private state safely via methods or getters',
          lang: 'js',
          code: `class Wallet {
  #balance = 100;

  getBalance() {
    return this.#balance;
  }
}

const w = new Wallet();
console.log(w.getBalance()); // 100
console.log(Object.keys(w)); // [] (#balance is hidden from Object.keys and JSON.stringify)`,
        },
      ],
      realWorldUseCases: [
        'Hiding API keys, database client pools, or internal state invariants inside Node.js SDK classes so callers cannot accidentally mutate them or leak them via `JSON.stringify(instance)`.',
      ],
      interviewPoints: [
        'Subclasses do **not** inherit direct access to a parent class’s `#private` fields—they must use protected/public methods provided by the parent.',
        'Unlike TypeScript’s `private` keyword (which disappears after compiling to JS), `#private` fields are enforced at runtime too.',
      ],
    },
  },
  {
    id: 'q30',
    number: 30,
    topicId: 'prototypes-this',
    topicLabel: 'Prototypes & this',
    difficulty: 'Beginner',
    title: 'Reliable array checking with Array.isArray()',
    questionText:
      'What is the most reliable built-in way to check whether a value `x` is an Array in JavaScript?',
    options: [
      {
        id: 'A',
        text: 'typeof x === "array"',
        feedback:
          '`typeof []` returns `"object"`, never `"array"`.',
      },
      {
        id: 'B',
        text: 'Array.isArray(x)',
        feedback:
          'Correct. `Array.isArray(x)` works reliably for all values—including `null`, primitives, and arrays created in different iframes or Node `vm` realms.',
      },
      {
        id: 'C',
        text: 'x.length !== undefined',
        feedback:
          'Strings (`"abc"`), functions, and objects like `{ length: 3 }` also have a `.length` property.',
      },
      {
        id: 'D',
        text: 'x !== null && typeof x === "object"',
        feedback:
          'That matches plain objects (`{}`), `Date`s, `Map`s, and `RegExp`s too—not just arrays.',
      },
    ],
    correctOptionId: 'B',
    explanation: {
      correctSummary:
        '`Array.isArray(x)` is the standard, cross-realm safe check for arrays.',
      conceptExplanation: [
        'Because arrays are technically objects in JavaScript, `typeof [1, 2]` returns `"object"`.',
        'You might think `x instanceof Array` is enough, and inside one single environment it works. However, if an array comes from another browser `<iframe>` or a Node.js `vm` context, it has a *different* `Array` constructor, so `x instanceof Array` returns `false`! `Array.isArray(x)` checks the internal array exotic object flag directly and works everywhere.',
      ],
      stepByStep: [
        '`Array.isArray([1, 2])` → `true`.',
        '`Array.isArray({})` → `false`.',
        '`Array.isArray(null)` → `false`.',
        '`Array.isArray("hello")` → `false`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'typeof x === "array"',
          reason: '`typeof` never returns `"array"`; it returns `"object"` for arrays.',
        },
        {
          optionId: 'C',
          optionText: 'x.length !== undefined',
          reason: 'Throws on `null`/`undefined` and falsely matches strings (`"hi".length === 2`).',
        },
        {
          optionId: 'D',
          optionText: 'x !== null && typeof x === "object"',
          reason: 'Matches `{}` and `new Date()` as well as arrays.',
        },
      ],
      additionalExamples: [
        {
          title: 'Normalizing single value or array input in an API helper',
          lang: 'js',
          code: `function toTagList(input) {
  if (Array.isArray(input)) return input;
  if (typeof input === 'string') return [input];
  return [];
}

console.log(toTagList(['js', 'node'])); // ['js', 'node']
console.log(toTagList('js'));           // ['js']
console.log(toTagList(null));           // []`,
        },
      ],
      realWorldUseCases: [
        'Validating Express request bodies where a field might arrive as a single string or an array of strings, and safely guarding `.map()` calls.',
      ],
      interviewPoints: [
        'Fun edge case: `Array.isArray(Array.prototype)` is `true` because `Array.prototype` itself is an array!',
      ],
    },
  },
];
