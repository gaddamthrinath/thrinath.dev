import type { QuizTopicMeta } from '../../../types/quiz';

export const JS_INTERVIEW_TOPICS: QuizTopicMeta[] = [
  {
    id: 'objects-memory',
    label: 'JavaScript Objects and Memory',
    shortLabel: 'Objects & Memory',
    sectionAnchor: 'section-1-javascript-objects-and-memory',
    description:
      'Shallow vs. deep copies, heap references, implicit key coercion, Map identity, and Object.freeze.',
  },
  {
    id: 'promises-async',
    label: 'Promises and Asynchronous JavaScript',
    shortLabel: 'Promises & Async',
    sectionAnchor: 'section-2-promises-and-asynchronous-javascript',
    description:
      'Promise combinators, fail-fast rejections, event loop queues, microtasks, and await semantics.',
  },
  {
    id: 'arrays-data',
    label: 'JavaScript Arrays and Data Structures',
    shortLabel: 'Arrays & Data Structures',
    sectionAnchor: 'section-3-javascript-arrays-and-data-structures',
    description:
      'map() return values, reduce() without an initial value, Set deduplication, splice() vs. slice(), and sort().',
  },
  {
    id: 'fundamentals-internals',
    label: 'JavaScript Fundamentals and Internal Behavior',
    shortLabel: 'Fundamentals & Internals',
    sectionAnchor: 'section-4-javascript-fundamentals-and-internal-behavior',
    description:
      'IEEE 754 floating-point math, nullish coalescing, arrow function bindings, typeof quirks, and loop closures.',
  },
  {
    id: 'json-serialization',
    label: 'JSON Serialization and Parsing',
    shortLabel: 'JSON & Serialization',
    sectionAnchor: 'section-5-json-serialization-and-parsing',
    description:
      'Replacers, revivers, omitted vs. nullified values, JSON syntax rules, and BigInt serialization.',
  },
  {
    id: 'prototypes-this',
    label: 'Prototypes, Classes, and this Binding',
    shortLabel: 'Prototypes & this',
    sectionAnchor: 'section-6-prototypes-classes-and-this-binding',
    description:
      'Prototype chains, method extraction, new return rules, private class fields, and Array.isArray.',
  },
  {
    id: 'coercion-syntax',
    label: 'Type Coercion, Destructuring, and Operators',
    shortLabel: 'Coercion & Syntax',
    sectionAnchor: 'section-7-type-coercion-destructuring-and-operators',
    description:
      'Destructuring defaults, logical short-circuit return values, Object.is, optional chaining, and rest parameters.',
  },
  {
    id: 'async-patterns-memory',
    label: 'Async Patterns, Fetch, and Memory',
    shortLabel: 'Async & Memory',
    sectionAnchor: 'section-8-async-patterns-fetch-and-memory',
    description:
      'forEach async pitfalls, fetch error handling, return await in try/catch, finally overrides, and WeakMap.',
  },
];
