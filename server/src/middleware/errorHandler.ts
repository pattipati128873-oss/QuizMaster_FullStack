import type { Request, Response, NextFunction } from "express";
export function notFound(_req: Request, res: Response) { res.status(404).json({success:false,message:"API route not found."}); }
export function errorHandler(err: Error & {statusCode?:number}, _req: Request, res: Response, _next: NextFunction) {
  const status = err.statusCode && err.statusCode >= 400 && err.statusCode < 600 ? err.statusCode : 500;
  if (status === 500) console.error(err);
  res.status(status).json({success:false,message:status === 500 ? "Internal server error." : err.message});
}
