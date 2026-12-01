import type { QuizQuestion } from '../../types/quiz';
import { JS_INTERVIEW_TOPICS } from './js-interview/topics';
import { SECTION_1_QUESTIONS } from './js-interview/section1';
import { SECTION_2_QUESTIONS } from './js-interview/section2';
import { SECTION_3_QUESTIONS } from './js-interview/section3';
import { SECTION_4_QUESTIONS } from './js-interview/section4';
import { SECTION_5_QUESTIONS } from './js-interview/section5';
import { SECTION_6_QUESTIONS } from './js-interview/section6';
import { SECTION_7_QUESTIONS } from './js-interview/section7';
import { SECTION_8_QUESTIONS } from './js-interview/section8';

export { JS_INTERVIEW_TOPICS };

export const JS_INTERVIEW_QUESTIONS: QuizQuestion[] = [
  ...SECTION_1_QUESTIONS,
  ...SECTION_2_QUESTIONS,
  ...SECTION_3_QUESTIONS,
  ...SECTION_4_QUESTIONS,
  ...SECTION_5_QUESTIONS,
  ...SECTION_6_QUESTIONS,
  ...SECTION_7_QUESTIONS,
  ...SECTION_8_QUESTIONS,
];

export const JS_INTERVIEW_QUESTIONS_BY_ID: Record<string, QuizQuestion> = Object.fromEntries(
  JS_INTERVIEW_QUESTIONS.map((q) => [q.id, q])
);
