"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizService = void 0;
const quizRepository_1 = require("../repositories/quizRepository");
const repository = new quizRepository_1.QuizRepository();
class QuizService {
    list() { return repository.findAll().map(({ questions, ...q }) => ({ ...q, questionCount: questions.length })); }
    get(id) {
        const quiz = repository.findById(id);
        if (!quiz)
            throw Object.assign(new Error("Quiz not found."), { statusCode: 404 });
        const { questions, ...summary } = quiz;
        return { ...summary, questionCount: questions.length, questions: questions.map(({ id, prompt, options }) => ({ id, prompt, options })) };
    }
    submit(id, answers) {
        const quiz = repository.findById(id);
        if (!quiz)
            throw Object.assign(new Error("Quiz not found."), { statusCode: 404 });
        if (!answers || typeof answers !== "object" || Array.isArray(answers))
            throw Object.assign(new Error("Answers must be an object."), { statusCode: 400 });
        const submitted = answers;
        const validIds = new Set(quiz.questions.map(q => q.id));
        for (const key of Object.keys(submitted)) {
            if (!validIds.has(key) || !Number.isInteger(submitted[key]) || submitted[key] < 0 || submitted[key] > 3)
                throw Object.assign(new Error(`Invalid answer for question ${key}.`), { statusCode: 400 });
        }
        if (Object.keys(submitted).length !== quiz.questions.length)
            throw Object.assign(new Error("Please answer every question."), { statusCode: 400 });
        const reviews = quiz.questions.map(q => {
            const selectedAnswer = submitted[q.id];
            return { questionId: q.id, prompt: q.prompt, options: q.options, selectedAnswer, correctAnswer: q.correctAnswer,
                explanation: q.explanation, isCorrect: selectedAnswer === q.correctAnswer };
        });
        const score = reviews.filter(r => r.isCorrect).length;
        return { score, total: reviews.length, percentage: Math.round(score / reviews.length * 100), reviews };
    }
}
exports.QuizService = QuizService;
