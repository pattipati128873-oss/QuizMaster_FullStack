import { useEffect, useState } from "react";
import { getQuiz, getQuizzes, submitQuiz } from "./api";
import type { Quiz, QuizSummary, QuizResult } from "./types";

export default function App() {
  const [quizzes, setQuizzes] = useState<QuizSummary[]>([]);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { getQuizzes().then(setQuizzes).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  async function start(id: string) {
    setError(""); setLoading(true);
    try { setQuiz(await getQuiz(id)); setAnswers({}); setResult(null); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to load quiz."); }
    finally { setLoading(false); }
  }
  async function finish() {
    if (!quiz) return;
    if (Object.keys(answers).length !== quiz.questions.length) { setError("Please answer every question before submitting."); return; }
    setBusy(true); setError("");
    try { setResult(await submitQuiz(quiz.id, answers)); }
    catch (e) { setError(e instanceof Error ? e.message : "Submission failed."); }
    finally { setBusy(false); }
  }
  function home() { setQuiz(null); setResult(null); setAnswers({}); setError(""); }

  if (loading) return <main className="shell"><p className="center">Loading QuizMaster…</p></main>;
  return <main className="shell">
    <header><div className="brand">✦ QuizMaster</div><span className="tag">LEARN · PLAY · GROW</span></header>
    {error && <div className="error" role="alert">{error}</div>}
    {!quiz ? <section className="hero">
      <p className="eyebrow">WELCOME TO YOUR NEXT CHALLENGE</p><h1>Test your knowledge.<br/><em>Level up.</em></h1>
      <p className="sub">Choose a quiz, challenge yourself, and see how much you know.</p>
      <div className="cards">{quizzes.map(q => <article className="quiz-card" key={q.id}>
        <div className="card-top"><span className="category">{q.category}</span><span className="count">{q.questionCount} QUESTIONS</span></div>
        <h2>{q.title}</h2><p>{q.description}</p><button onClick={() => start(q.id)}>Start quiz <span>→</span></button>
      </article>)}</div>
    </section> : result ? <section className="result">
      <p className="eyebrow">QUIZ COMPLETED</p><h1>Your result is in.</h1>
      <div className="score"><strong>{result.percentage}%</strong><span>{result.score} out of {result.total} correct</span></div>
      <h2>Answer review</h2>{result.reviews.map((r, i) => <article className="review" key={r.questionId}>
        <b>{i + 1}. {r.prompt}</b><p className={r.isCorrect ? "correct" : "wrong"}>{r.isCorrect ? "✓ Correct" : "✕ Incorrect"} — Your answer: {r.selectedAnswer === null ? "Not answered" : r.options[r.selectedAnswer]}</p>
        <p className="muted">Correct answer: {r.options[r.correctAnswer]}</p><p>{r.explanation}</p>
      </article>)}<button className="primary" onClick={home}>Back to quizzes</button>
    </section> : <section className="quiz">
      <button className="back" onClick={home}>← All quizzes</button><p className="eyebrow">{quiz.category} · {quiz.questions.length} QUESTIONS</p>
      <h1>{quiz.title}</h1><p className="sub">{quiz.description}</p>
      <div className="progress"><span style={{width: `${Object.keys(answers).length / quiz.questions.length * 100}%`}}/></div>
      <p className="muted">{Object.keys(answers).length} of {quiz.questions.length} answered</p>
      {quiz.questions.map((q, i) => <article className="question" key={q.id}>
        <h3><span>0{i + 1}</span> {q.prompt}</h3>
        <div className="options">{q.options.map((option, index) => <button key={index} className={`option ${answers[q.id] === index ? "selected" : ""}`} onClick={() => setAnswers(a => ({...a, [q.id]: index}))}><span className="letter">{String.fromCharCode(65 + index)}</span>{option}</button>)}</div>
      </article>)}
      <button className="primary submit" disabled={busy} onClick={finish}>{busy ? "Submitting…" : "Submit answers"}</button>
    </section>}
    <footer>Built with React · TypeScript · Express</footer>
  </main>;
}
