"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const quizRoutes_1 = __importDefault(require("./routes/quizRoutes"));
const errorHandler_1 = require("./middleware/errorHandler");
const app = (0, express_1.default)();
app.use((0, cors_1.default)({ origin: "http://localhost:5173" }));
app.use(express_1.default.json({ limit: "20kb" }));
app.get("/api/health", (_req, res) => res.json({ success: true, message: "Quiz API is running." }));
app.use("/api/quizzes", quizRoutes_1.default);
app.use(errorHandler_1.notFound);
app.use(errorHandler_1.errorHandler);
const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`Quiz API listening on http://localhost:${port}`));
