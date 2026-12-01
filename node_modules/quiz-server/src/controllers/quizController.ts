import type { Request, Response, NextFunction } from "express";
import { QuizService } from "../services/quizService";
const service = new QuizService();
export class QuizController {
  list = (_req: Request, res: Response) => res.json({ success:true, data:service.list() });
  get = (req: Request, res: Response, next: NextFunction) => {
    try { res.json({ success:true, data:service.get(req.params.id) }); } catch (e) { next(e); }
  };
  submit = (req: Request, res: Response, next: NextFunction) => {
    try { res.json({ success:true, data:service.submit(req.params.id, req.body?.answers) }); } catch (e) { next(e); }
  };
}
