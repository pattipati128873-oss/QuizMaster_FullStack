import type { Quiz, QuizSummary, QuizResult } from "./types";
const API = "http://localhost:5000/api";
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try { response = await fetch(`${API}${path}`, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } }); }
  catch { throw new Error("Cannot connect to the server. Make sure the backend is running on port 5000."); }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || "Something went wrong.");
  return body.data as T;
}
export const getQuizzes = () => request<QuizSummary[]>("/quizzes");
export const getQuiz = (id: string) => request<Quiz>(`/quizzes/${id}`);
export const submitQuiz = (id: string, answers: Record<string, number>) =>
  request<QuizResult>(`/quizzes/${id}/submit`, { method: "POST", body: JSON.stringify({ answers }) });
