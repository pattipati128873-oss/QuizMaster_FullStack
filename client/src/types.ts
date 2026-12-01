export type QuizSummary = { id: string; title: string; description: string; questionCount: number; category: string };
export type Question = { id: string; prompt: string; options: string[] };
export type Quiz = QuizSummary & { questions: Question[] };
export type Review = { questionId: string; prompt: string; options: string[]; selectedAnswer: number | null; correctAnswer: number; explanation: string; isCorrect: boolean };
export type QuizResult = { score: number; total: number; percentage: number; reviews: Review[] };
