export type QuizDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface QuizTopicMeta {
  id: string;
  label: string;
  shortLabel: string;
  sectionAnchor: string;
  description: string;
}

export interface QuizOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  feedback: string;
}

export interface QuizCodeExample {
  title: string;
  lang: 'js' | 'json' | 'ts' | 'bash' | 'text';
  code: string;
  caption?: string;
}

export interface QuizExecutionStep {
  step: string;
  expression: string;
  state: string;
  result: string;
}

export interface QuizIncorrectReason {
  optionId: 'A' | 'B' | 'C' | 'D';
  optionText: string;
  reason: string;
}

export interface QuizQuestion {
  id: string;
  number: number;
  examNumber?: number;
  topicId: string;
  topicLabel: string;
  difficulty: QuizDifficulty;
  title: string;
  questionText: string;
  codeSnippet?: string;
  codeLang?: 'js' | 'json';
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  explanation: {
    correctSummary: string;
    conceptExplanation: string[];
    stepByStep: string[];
    executionTable?: QuizExecutionStep[];
    whyOthersIncorrect: QuizIncorrectReason[];
    additionalExamples: QuizCodeExample[];
    realWorldUseCases: string[];
    interviewPoints: string[];
  };
}
