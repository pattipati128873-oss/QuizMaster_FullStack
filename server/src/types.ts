export type QuestionRecord = { id: string; prompt: string; options: string[]; correctAnswer: number; explanation: string };
export type QuizRecord = { id: string; title: string; description: string; category: string; questions: QuestionRecord[] };
