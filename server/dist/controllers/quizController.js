"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizController = void 0;
const quizService_1 = require("../services/quizService");
const service = new quizService_1.QuizService();
class QuizController {
    constructor() {
        this.list = (_req, res) => res.json({ success: true, data: service.list() });
        this.get = (req, res, next) => {
            try {
                res.json({ success: true, data: service.get(req.params.id) });
            }
            catch (e) {
                next(e);
            }
        };
        this.submit = (req, res, next) => {
            try {
                res.json({ success: true, data: service.submit(req.params.id, req.body?.answers) });
            }
            catch (e) {
                next(e);
            }
        };
    }
}
exports.QuizController = QuizController;
