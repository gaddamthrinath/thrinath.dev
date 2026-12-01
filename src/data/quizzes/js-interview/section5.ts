import type { QuizQuestion } from '../../../types/quiz';

export const SECTION_5_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q20',
    number: 20,
    examNumber: 4,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Intermediate',
    title: 'JSON.stringify() with a replacer array',
    questionText: 'How does `JSON.stringify(obj, ["id", "name"])` behave?',
    options: [
      {
        id: 'A',
        text: 'It serializes ONLY the `id` and `name` properties from `obj`',
        feedback:
          'Correct. Passing an array as the second argument (`replacer`) acts as an allowlist: only keys included in that array are serialized.',
      },
      {
        id: 'B',
        text: 'It renames the keys to "id" and "name"',
        feedback:
          'A replacer array filters which keys are kept; it does not rename existing keys.',
      },
      {
        id: 'C',
        text: 'It excludes `id` and `name` from the serialized JSON',
        feedback:
          'A replacer array is an **allowlist** (keep only these), not a blocklist. To exclude keys, pass a replacer function that returns `undefined` for excluded keys.',
      },
      {
        id: 'D',
        text: 'It throws an error because the second argument must be a function',
        feedback:
          'The `replacer` argument in `JSON.stringify(value, replacer, space)` accepts either a function, an array of strings/numbers, or `null`.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        'When the second argument to `JSON.stringify()` is an array, it acts as a property allowlist, keeping only `"id"` and `"name"` in the JSON output.',
      conceptExplanation: [
        '`JSON.stringify(value, replacer, space)` has three parameters, though most developers only use the first (or third for pretty-printing with `2`).',
        'The second parameter, `replacer`, can be either a **function** `(key, val) => ...` or an **array of strings/numbers**. When you pass an array like `["id", "name"]`, `JSON.stringify()` only includes object properties whose keys appear in that array.',
        'One important subtlety: the allowlist applies **recursively** to nested objects too! If `obj` has `{ id: 1, name: "A", profile: { id: 2, bio: "hi" } }`, `"profile"` itself is dropped unless `"profile"` is also in the array.',
      ],
      stepByStep: [
        '`JSON.stringify` inspects each own enumerable key of `obj`.',
        'If the key is `"id"` or `"name"`, its value is serialized.',
        'Any other key (such as `"passwordHash"`, `"internalSecret"`, `"role"`) is skipped.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: 'It renames the keys to "id" and "name"',
          reason: '`JSON.stringify` cannot map/rename property keys via a replacer array.',
        },
        {
          optionId: 'C',
          optionText: 'It excludes `id` and `name` from the serialized JSON',
          reason: 'Reverses allowlist vs. blocklist behavior.',
        },
        {
          optionId: 'D',
          optionText: 'It throws an error because the second argument must be a function',
          reason: 'Both functions and arrays are explicitly supported by the ECMAScript specification.',
        },
      ],
      additionalExamples: [
        {
          title: 'Allowlist array vs. blocklist function',
          lang: 'js',
          code: `const user = { id: 7, name: 'Maya', passwordHash: 'secret', token: 'abc' };

// Allowlist with array:
console.log(JSON.stringify(user, ['id', 'name']));
// '{"id":7,"name":"Maya"}'

// Blocklist with replacer function (return undefined to omit):
console.log(
  JSON.stringify(user, (key, value) => (key === 'passwordHash' ? undefined : value))
);
// '{"id":7,"name":"Maya","token":"abc"}'`,
        },
      ],
      realWorldUseCases: [
        'Redacting sensitive fields (`passwordHash`, `apiKey`, `refreshToken`) when writing structured JSON logs in Node.js.',
        'Quickly projecting public fields of an object in tests or diagnostics without allocating an intermediate object.',
      ],
      interviewPoints: [
        'Watch out for nested objects with replacer arrays: `JSON.stringify({ user: { id: 1 } }, ["id"])` outputs `"{}"` because `"user"` itself wasn’t in the allowlist!',
      ],
    },
  },
  {
    id: 'q21',
    number: 21,
    examNumber: 10,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Intermediate',
    title: 'JSON.parse() with a reviver function',
    questionText:
      'When parsing an ISO date string like `{"createdAt":"2026-11-26T10:00:00Z"}` using `JSON.parse()`, how do you convert `createdAt` directly into a JS `Date` object during parsing?',
    options: [
      {
        id: 'A',
        text: 'Pass { parseDates: true } as the 2nd argument',
        feedback:
          '`JSON.parse()` does not take an options object; its second argument must be a reviver function.',
      },
      {
        id: 'B',
        text: 'Use JSON.stringify with a replacer',
        feedback:
          '`JSON.stringify` serializes objects *into* JSON text; it doesn’t parse JSON strings back into JS objects.',
      },
      {
        id: 'C',
        text: 'JSON.parse automatically converts ISO strings into Date objects',
        feedback:
          'JSON has no `Date` type, so `JSON.parse()` leaves `"2026-11-26T10:00:00Z"` as a plain string unless you transform it.',
      },
      {
        id: 'D',
        text: 'Pass a reviver function as the 2nd argument to JSON.parse(str, reviver)',
        feedback:
          'Correct. The `reviver(key, value)` callback inspects each parsed key-value pair and lets you return `new Date(value)` for date fields.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      correctSummary:
        'Passing a `reviver` function `(key, value) => ...` as the second argument to `JSON.parse(str, reviver)` lets you turn ISO strings into `Date` instances on the fly.',
      conceptExplanation: [
        'When a `Date` object is passed to `JSON.stringify()`, its built-in `Date.prototype.toJSON()` method converts it into an ISO-8601 string (like `"2026-11-26T10:00:00.000Z"`).',
        'Because JSON only knows strings, numbers, booleans, `null`, arrays, and objects, `JSON.parse()` cannot automatically guess whether a string is a regular text field or a timestamp.',
        'To reconstruct `Date`s (or `Map`/`Set`/custom types) during parsing, `JSON.parse(text, reviver)` accepts a **reviver function** `(key, value) => transformedValue`. It traverses the parsed tree bottom-up (leaves first, root `""` last) and replaces each property with whatever the reviver returns (or deletes the property if the reviver returns `undefined`).',
      ],
      stepByStep: [
        '`JSON.parse` parses `"createdAt"` as `"2026-11-26T10:00:00Z"`.',
        'It invokes `reviver("createdAt", "2026-11-26T10:00:00Z")`.',
        'The reviver matches `key === "createdAt"` (or an ISO-8601 regex) and returns `new Date(value)`.',
        'Finally, it invokes `reviver("", rootObject)` where `rootObject.createdAt` is now a real `Date` instance.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Pass { parseDates: true } as the 2nd argument',
          reason: 'Invented option object—if passed, `JSON.parse` ignores non-function second arguments.',
        },
        {
          optionId: 'B',
          optionText: 'Use JSON.stringify with a replacer',
          reason: '`stringify` converts JS → JSON string, the opposite direction of `parse`.',
        },
        {
          optionId: 'C',
          optionText: 'JSON.parse automatically converts ISO strings into Date objects',
          reason: 'Without a reviver, dates stay plain strings (`typeof data.createdAt === "string"`).',
        },
      ],
      additionalExamples: [
        {
          title: 'Parsing ISO timestamps safely with a reviver',
          lang: 'js',
          code: `const raw = '{"id":1,"createdAt":"2026-11-26T10:00:00Z"}';
const ISO_DATE_RE = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?Z$/;

const parsed = JSON.parse(raw, (key, value) => {
  if (typeof value === 'string' && ISO_DATE_RE.test(value)) {
    return new Date(value);
  }
  return value;
});

console.log(parsed.createdAt instanceof Date); // true
console.log(parsed.createdAt.getUTCFullYear()); // 2026`,
        },
      ],
      realWorldUseCases: [
        'Hydrating `fetch()` responses or `localStorage` caches into `Date` instances or `BigInt` values cleanly in a single pass.',
        'Validating untrusted JSON inputs: be careful with revivers if keys come from untrusted sources, and remember `JSON.parse` does not invoke setters on `Object.prototype` (`__proto__` is set as an own data property).',
      ],
      interviewPoints: [
        'Returning `undefined` from a `reviver` **deletes** that property from the resulting parsed object.',
        'Notice the symmetry: `JSON.stringify(obj, replacer)` transforms on the way out; `JSON.parse(str, reviver)` transforms on the way back in.',
      ],
    },
  },
  {
    id: 'q22',
    number: 22,
    examNumber: 14,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Intermediate',
    title: 'JSON.stringify() behavior with unsupported object property values',
    questionText:
      'What happens when you run `JSON.stringify({ a: undefined, b: () => {}, c: Symbol("x"), d: null })`?',
    options: [
      {
        id: 'A',
        text: '\'{"a":"undefined","d":null}\'',
        feedback:
          '`undefined` is never converted into the string `"undefined"`; object properties whose value is `undefined` are omitted completely.',
      },
      {
        id: 'B',
        text: 'Throws TypeError: Converting circular structure to JSON',
        feedback:
          'There is no circular reference here—none of the values point back to the outer object.',
      },
      {
        id: 'C',
        text: '\'{"d":null}\'',
        feedback:
          'Correct. In objects, `JSON.stringify()` silently omits keys whose values are `undefined`, functions, or `Symbol`s. Only `null` is valid JSON, so `d: null` remains.',
      },
      {
        id: 'D',
        text: '\'{"a":null,"b":null,"c":null,"d":null}\'',
        feedback:
          'Turning `undefined`, functions, and `Symbol`s into `null` happens inside **arrays**, NOT inside **objects**.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'Object properties with `undefined`, function, or `Symbol` values are omitted completely, leaving only `\'{"d":null}\'`.',
      conceptExplanation: [
        'JSON only supports a tiny set of data types: strings, finite numbers, booleans, `null`, arrays, and plain objects. It has no representation for `undefined`, executable functions, or `Symbol`s.',
        'When `JSON.stringify()` encounters an unsupported value (`undefined`, a function, or a `Symbol`) as a **property value on an object**, the spec says to simply **skip that key** (and symbol-keyed properties are always skipped too). Meanwhile, `null` is a first-class JSON value, so `d: null` is preserved.',
      ],
      stepByStep: [
        'Key `"a"` has value `undefined` → omitted.',
        'Key `"b"` has value `() => {}` (function) → omitted.',
        'Key `"c"` has value `Symbol("x")` → omitted.',
        'Key `"d"` has value `null` → serialized as `"d":null`.',
        'Result: `\'{"d":null}\'`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '\'{"a":"undefined","d":null}\'',
          reason: '`undefined` is dropped, never stringified to `"undefined"`.',
        },
        {
          optionId: 'B',
          optionText: 'Throws TypeError: Converting circular structure to JSON',
          reason: 'Only triggered when an object references itself (or an ancestor) in the object graph.',
        },
        {
          optionId: 'D',
          optionText: '\'{"a":null,"b":null,"c":null,"d":null}\'',
          reason:
            'Confuses object serialization (omits unsupported values) with array serialization (replaces unsupported values with `null`).',
        },
      ],
      additionalExamples: [
        {
          title: 'PATCH API subtlety: undefined (don’t change) vs. null (clear field)',
          lang: 'js',
          code: `// Client sends partial update payload:
const payload = {
  nickname: undefined, // omitted from JSON body -> server keeps existing nickname
  middleName: null,    // included as "middleName": null -> server clears it in DB
};

console.log(JSON.stringify(payload)); // '{"middleName":null}'`,
        },
      ],
      realWorldUseCases: [
        'In REST PATCH requests, omitting `undefined` fields lets you build `{ name, email }` where unset `undefined` keys automatically vanish on the wire, whereas `null` explicitly signals "clear this column in PostgreSQL".',
        'Calling `JSON.stringify(undefined)` directly at the top level returns `undefined` (not a string!), which can crash `res.send()` or `JSON.parse()` if unchecked.',
      ],
      interviewPoints: [
        'Also remember `NaN` and `Infinity`: inside JSON, they serialize to `null` (unlike `undefined`, which is omitted in objects)!',
      ],
    },
  },
  {
    id: 'q23',
    number: 23,
    examNumber: 21,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Intermediate',
    title: 'JSON.stringify() behavior with unsupported array elements',
    questionText:
      'What does `JSON.stringify([1, undefined, function() {}, 4])` produce?',
    options: [
      {
        id: 'A',
        text: '\'[1,undefined,null,4]\'',
        feedback:
          '`undefined` is not valid JSON syntax, so `JSON.stringify` never outputs the literal token `undefined` inside a JSON string.',
      },
      {
        id: 'B',
        text: '\'[1,4]\'',
        feedback:
          'Dropping elements would shift index `3` (`4`) down to index `1`, corrupting array positions. So `JSON.stringify` keeps the slots using `null`.',
      },
      {
        id: 'C',
        text: '\'[1,null,null,4]\'',
        feedback:
          'Correct. Inside arrays, `undefined`, functions, and `Symbol`s are serialized as `null` to preserve array indices and length.',
      },
      {
        id: 'D',
        text: 'Throws SyntaxError',
        feedback:
          '`JSON.stringify` handles unsupported values inside arrays gracefully by converting them to `null`.',
      },
    ],
    correctOptionId: 'C',
    explanation: {
      correctSummary:
        'Inside an array, `undefined`, functions, and `Symbol`s are converted to `null` to preserve positions, producing `\'[1,null,null,4]\'`.',
      conceptExplanation: [
        'Compare this directly with Question 22: in an **object**, order and indices do not depend on skipped keys, so omitting `a: undefined` is harmless. In an **array**, positions matter—if index `1` were deleted, index `3` (`4`) would suddenly become index `1`!',
        'To preserve array length and positional indices while still outputting valid JSON, `JSON.stringify()` converts every `undefined`, function, and `Symbol` element inside an array into `null`.',
      ],
      stepByStep: [
        'Index 0 (`1`) → `1`.',
        'Index 1 (`undefined`) → `null`.',
        'Index 2 (`function() {}`) → `null`.',
        'Index 3 (`4`) → `4`.',
        'Output string: `\'[1,null,null,4]\'`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: '\'[1,undefined,null,4]\'',
          reason: '`undefined` does not exist in JSON.',
        },
        {
          optionId: 'B',
          optionText: '\'[1,4]\'',
          reason: 'Would corrupt array length and element positions.',
        },
        {
          optionId: 'D',
          optionText: 'Throws SyntaxError',
          reason: '`JSON.parse()` throws `SyntaxError` on invalid JSON text; `JSON.stringify()` converts unsupported array elements to `null` (and only throws `TypeError` on `BigInt` or circular references).',
        },
      ],
      additionalExamples: [
        {
          title: 'Sparse arrays also produce null holes in JSON',
          lang: 'js',
          code: `const sparse = [];
sparse[0] = 'first';
sparse[2] = 'third'; // index 1 is empty

console.log(JSON.stringify(sparse)); // '["first",null,"third"]'`,
        },
      ],
      realWorldUseCases: [
        'If a Node.js endpoint runs `.map()` on records and accidentally returns `undefined` for filtered items (Question 10!), `res.json(result)` sends `[item, null, item]` to clients, which often breaks frontend `.map(x => x.id)` calls with `Cannot read properties of null`!',
      ],
      interviewPoints: [
        'Summary rule: `undefined` / function / `Symbol` → **omitted** in objects, **`null`** in arrays.',
      ],
    },
  },
  {
    id: 'q24',
    number: 24,
    examNumber: 22,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Beginner',
    title: 'Valid vs. invalid JSON syntax',
    questionText: 'Which of the following is VALID JSON?',
    options: [
      {
        id: 'A',
        text: '{"active": true, "count": 0, "tags": []}',
        feedback:
          'Correct. Keys and strings use double quotes, booleans (`true`), finite numbers (`0`), and arrays (`[]`) are valid, and there is no trailing comma.',
      },
      {
        id: 'B',
        text: '{"count": NaN, "inf": Infinity}',
        feedback:
          'JSON does not allow `NaN`, `Infinity`, or `-Infinity`. Passing them to `JSON.parse()` throws a `SyntaxError`.',
      },
      {
        id: 'C',
        text: '{\'active\': true, \'count\': 0}',
        feedback:
          'JSON requires **double quotes** `""` for all property keys and string values. Single quotes `\'` are invalid JSON.',
      },
      {
        id: 'D',
        text: '{"active": true, "count": 0,}',
        feedback:
          'Trailing commas are allowed in JavaScript object literals, but strictly **forbidden** in JSON.',
      },
    ],
    correctOptionId: 'A',
    explanation: {
      correctSummary:
        '`{"active": true, "count": 0, "tags": []}` follows every rule of RFC 8259 JSON syntax.',
      conceptExplanation: [
        'Because JSON syntax looks almost identical to JavaScript object literal syntax, developers frequently forget that JSON is a **much stricter** text format (RFC 8259).',
        'Three rules catch people most often in config files (`package.json`, `tsconfig.json` vs strict JSON) and API payloads:',
        '1. **Double quotes only** on all object keys and string values (no unquoted keys, no single quotes).',
        '2. **No trailing commas** after the last property or array item.',
        '3. **No `NaN`, `Infinity`, `undefined`, or comments (`//`, `/* */`)**.',
      ],
      stepByStep: [
        'Check A: `"active"` and `"count"` and `"tags"` are double-quoted; values `true`, `0`, `[]` are valid JSON; no trailing comma → **VALID**.',
        'Check B: `NaN` and `Infinity` are invalid tokens in JSON → **INVALID**.',
        'Check C: Single quotes `\'active\'` are invalid in JSON → **INVALID**.',
        'Check D: Trailing comma after `0,` is invalid in JSON → **INVALID**.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'B',
          optionText: '{"count": NaN, "inf": Infinity}',
          reason: '`NaN` and `Infinity` are JavaScript numeric values, not valid JSON numbers (when stringified, JS converts them to `null`).',
        },
        {
          optionId: 'C',
          optionText: '{\'active\': true, \'count\': 0}',
          reason: 'Single-quoted keys/strings are valid JS, invalid JSON.',
        },
        {
          optionId: 'D',
          optionText: '{"active": true, "count": 0,}',
          reason: 'Trailing commas throw `SyntaxError: Expected double-quoted property name in JSON` in `JSON.parse()`.',
        },
      ],
      additionalExamples: [
        {
          title: 'How JSON.stringify handles NaN and Infinity',
          lang: 'js',
          code: `console.log(JSON.stringify({ count: NaN, inf: Infinity }));
// '{"count":null,"inf":null}'

// Parsing invalid JSON throws SyntaxError:
// JSON.parse("{'active': true}");       // SyntaxError
// JSON.parse('{"active": true,}');      // SyntaxError`,
        },
      ],
      realWorldUseCases: [
        'Editing `package.json` or webhook JSON fixtures by hand and accidentally leaving a trailing comma or single quote—breaking CI/CD builds or `JSON.parse()` in middleware.',
      ],
      interviewPoints: [
        'Also remember: comments (`//` or `/* */`) are invalid in standard JSON (though TypeScript’s `tsconfig.json` uses JSONC—JSON with Comments—which is parsed by a custom parser, not `JSON.parse()`).',
      ],
    },
  },
  {
    id: 'q25',
    number: 25,
    examNumber: 27,
    topicId: 'json-serialization',
    topicLabel: 'JSON & Serialization',
    difficulty: 'Intermediate',
    title: 'BigInt serialization in JSON.stringify()',
    questionText:
      'What happens if `JSON.stringify()` encounters a `BigInt` value (e.g., `{ id: 10n }`)?',
    options: [
      {
        id: 'A',
        text: 'Serializes it as a number `10`',
        feedback:
          'Coercing `BigInt` to a JSON number could silently lose precision for integers larger than `2^53 - 1`, so JavaScript refuses to guess.',
      },
      {
        id: 'B',
        text: 'Omits the property silently',
        feedback:
          'Unlike `undefined`, functions, and `Symbol`s, `BigInt` throws an explicit `TypeError` rather than being silently dropped.',
      },
      {
        id: 'C',
        text: 'Serializes it as a string `"10"`',
        feedback:
          'JavaScript does not convert `BigInt` to a string automatically—you must do that explicitly with a replacer or `.toString()`.',
      },
      {
        id: 'D',
        text: 'Throws TypeError: Do not know how to serialize a BigInt',
        feedback:
          'Correct. `JSON.stringify()` throws `TypeError: Do not know how to serialize a BigInt` unless you supply a custom replacer or `BigInt.prototype.toJSON`.',
      },
    ],
    correctOptionId: 'D',
    explanation: {
      correctSummary:
        '`JSON.stringify({ id: 10n })` throws `TypeError: Do not know how to serialize a BigInt` by default.',
      conceptExplanation: [
        '`BigInt` was introduced in ES2020 to represent arbitrarily large integers accurately (such as 64-bit database IDs, Snowflake IDs, or nanosecond timestamps) without the 53-bit precision limit of `Number` (`Number.MAX_SAFE_INTEGER = 9007199254740991`).',
        'If `JSON.stringify()` serialized `9007199254740993n` as an unquoted JSON number `9007199254740993`, any standard `JSON.parse()` consumer in JavaScript would parse it back as a `Number` and silently corrupt it to `9007199254740992`!',
        'On the other hand, silently turning `10n` into `"10"` (a string) would silently change its type. Rather than picking either lossy or surprising default behavior, TC39 specified that `JSON.stringify()` must throw a `TypeError`.',
      ],
      stepByStep: [
        '`JSON.stringify({ id: 10n })` reads `id` and sees `typeof value === "bigint"`.',
        'It checks if `value.toJSON` exists (by default `BigInt.prototype.toJSON` is `undefined`).',
        'Without a `replacer` or `.toJSON()` method, it immediately throws `TypeError: Do not know how to serialize a BigInt`.',
      ],
      whyOthersIncorrect: [
        {
          optionId: 'A',
          optionText: 'Serializes it as a number `10`',
          reason: 'Rejected by spec because large 64-bit `BigInt`s would lose precision when parsed by JS clients.',
        },
        {
          optionId: 'B',
          optionText: 'Omits the property silently',
          reason: 'Dropping an ID or financial integer silently would cause severe data bugs.',
        },
        {
          optionId: 'C',
          optionText: 'Serializes it as a string `"10"`',
          reason: 'This is the recommended **manual** workaround (using a replacer), not the built-in default.',
        },
      ],
      additionalExamples: [
        {
          title: 'Safe BigInt serialization in Node.js APIs (using a replacer)',
          lang: 'js',
          code: `const dbRow = { id: 9007199254740993n, amount: 1500 };

// Safe approach: pass a replacer to convert BigInt -> string without mutating global prototypes
const json = JSON.stringify(dbRow, (_key, val) =>
  typeof val === 'bigint' ? val.toString() : val
);

console.log(json); // '{"id":"9007199254740993","amount":1500}'`,
          caption: 'Prefer a scoped replacer (or Fastify/Express serializer config) over patching `BigInt.prototype.toJSON` globally in shared libraries.',
        },
      ],
      realWorldUseCases: [
        'Very common bug with **Prisma**, **pg (node-postgres)**, or **better-sqlite3**: PostgreSQL `BIGINT` / `COUNT(*)` columns return JS `BigInt` values, and passing the row straight to `res.json(row)` crashes the Express/Fastify route with `TypeError: Do not know how to serialize a BigInt`!',
      ],
      interviewPoints: [
        'Note `Number.MAX_SAFE_INTEGER` (`2^53 - 1`, ~9 quadrillion). Twitter/Discord/Uber-style 64-bit Snowflake IDs exceed this limit, which is why REST APIs serialize 64-bit IDs as strings in JSON.',
      ],
    },
  },
];
