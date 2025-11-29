# Learning Platform Starter Repo (School-ready V1)

> React (Vite) + Tailwind + React Router + i18n (EN/HI/KN) + Node.js/Express + MongoDB Atlas. Now with **AI-driven innovative questions**, **assignments**, **homework submissions**, and **basic analytics**.

## 📦 Project Structure
```
learning-platform-starter-v1/
├── frontend/        # React + Tailwind + i18n + Teacher/Student pages
│   ├── src/
│   ├── package.json
│   ├── .env.example
├── backend/         # Express + MongoDB + AIQ/Assignments/Submissions
│   ├── routes/
│   ├── models/
│   ├── services/aiGen.js
│   ├── seed.js
│   ├── seed_ai.js
│   ├── package.json
├── README.md
```

## 🏗 Architecture Diagram
```
Frontend (React + Tailwind + i18n) ──HTTPS──▶ Backend (Express) ──▶ MongoDB Atlas
Pages: Home, Explore, Concept, Puzzle, Summary, Admin,
       Teacher Dashboard (create assignments), Homework, Attempt Assignment
APIs: /auth, /concepts, /puzzles, /quiz, /ai, /assignments, /submissions, /analytics
```

## 🚀 Local Development
### Backend
```bash
cd backend
cp .env.example .env
# set MONGODB_URI (Atlas), JWT_SECRET
npm install
npm run seed           # base concepts + puzzle
npm run seed:ai        # seeds 50 EN innovative items (5 concepts × 10 each)
npm run dev
```
### Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_BASE=http://localhost:4000
npm install
npm run dev
```

## 🌐 Deployment
### Frontend on Vercel
- Root: `frontend` | Build: `npm run build` | Output: `dist`
- Env: `VITE_API_BASE=https://<backend-url>`

### Backend on Render (Free)
- Root: `backend` | Start: `node server.js`
- Env: `MONGODB_URI`, `JWT_SECRET`, `OTP_PROVIDER=console`

### MongoDB Atlas (Free Tier)
- Create cluster, add connection string to backend `.env`.

## 🔄 Upgrades in this V1 (What changed)
**Backend**
- `models/School.js`, `models/Classroom.js`, `models/AIQuestion.js`, `models/Assignment.js`, `models/Submission.js`
- `services/aiGen.js` (mock innovative EN generator)
- `routes/ai.js`, `routes/assignments.js`, `routes/submissions.js`, `routes/analytics.js`
- `seed_ai.js` (50 EN items) + `server.js` wired new routes

**Frontend**
- `pages/TeacherDashboard.jsx` (select AI questions, create assignment)
- `pages/Homework.jsx` (student assignment list)
- `pages/AttemptAssignment.jsx` (attempt and submit)
- `components/Navbar.jsx` (links added)
- `App.jsx` (routes added)

**Concepts for school demo (EN only)**
- Math: Addition, Subtraction, Multiplication, Division
- Science: States of Matter

## 🧪 Notes
- AI generation is **mocked** for offline dev; replace `services/aiGen.js` with your AI provider. Keep editorial approval via `/ai/approve`.
- Classroom ID is a demo ObjectId (`000000000000000000000001`). Replace with real classroom management later.

## 📄 License
MIT
