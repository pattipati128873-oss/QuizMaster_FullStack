# QuizMaster — Full-Stack Quiz Application

A self-contained mini-project built with **React + TypeScript**, **Node.js + Express + TypeScript**.

## Features
- View available quizzes and start a quiz
- Multiple-choice questions with one answer per question
- Submit answers and receive an automatically calculated score
- Review correct answers and explanations
- Server-side validation and consistent error responses
- Clean separation of routes, controllers, services, middleware and data
- Quiz data stored locally in a JSON file (created automatically)

## Requirements
- Node.js 18+ and npm

## Run locally
From this project folder:

```bash
npm install
npm run dev
```

Open **http://localhost:5173**. The API runs at **http://localhost:5000**.

## Production build
```bash
npm run build
npm start
```
The server starts on port 5000. The Vite client build is in `client/dist`; for a simple deployment, serve that folder with a static host or configure Express static hosting.

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/quizzes` | List quizzes |
| GET | `/api/quizzes/:id` | Get quiz questions (without answers) |
| POST | `/api/quizzes/:id/submit` | Submit answers and get result |

### Example submission
```json
{ "answers": { "q1": 1, "q2": 0 } }
```

## Architecture
- `server/src/routes` — HTTP routes
- `server/src/controllers` — request/response handling
- `server/src/services` — quiz and scoring logic
- `server/src/repositories` — JSON data access
- `server/src/middleware` — not-found and error handling
- `client/src` — React UI, API client and TypeScript types

Quiz submissions are scored on the server; the browser never receives correct answers before submission.
