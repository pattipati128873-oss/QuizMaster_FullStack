"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizRepository = void 0;
const node_fs_1 = __importDefault(require("node:fs"));
const node_path_1 = __importDefault(require("node:path"));
const dataPath = node_path_1.default.join(__dirname, "../data/quizzes.json");
class QuizRepository {
    read() {
        try {
            return JSON.parse(node_fs_1.default.readFileSync(dataPath, "utf-8"));
        }
        catch {
            throw new Error("Quiz data could not be loaded.");
        }
    }
    findAll() { return this.read(); }
    findById(id) { return this.read().find(q => q.id === id); }
}
exports.QuizRepository = QuizRepository;
