
import express from "express";
import cors from "cors";
import quizRoutes from "./routes/quizRoutes";
import { errorHandler, notFound } from "./middleware/errorHandler";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "https://quiz-master-full-stack.vercel.app"
];

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) =>
  res.json({
    success: true,
    message: "Quiz API is running."
  })
);

app.use("/api/quizzes", quizRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Quiz API listening on port ${PORT}`);
});
