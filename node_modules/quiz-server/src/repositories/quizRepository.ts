import fs from "node:fs";
import path from "node:path";
import type { QuizRecord } from "../types";
const dataPath = path.join(__dirname, "../data/quizzes.json");
export class QuizRepository {
  private read(): QuizRecord[] {
    try { return JSON.parse(fs.readFileSync(dataPath, "utf-8")) as QuizRecord[]; }
    catch { throw new Error("Quiz data could not be loaded."); }
  }
  findAll(): QuizRecord[] { return this.read(); }
  findById(id: string): QuizRecord | undefined { return this.read().find(q => q.id === id); }
}
