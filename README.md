# 🏆 QuizArena - Competitive Technical Quiz & Assessment Platform

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Recharts](https://img.shields.io/badge/Recharts-Analytics-22C55E)](https://recharts.org/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**QuizArena** is a full-featured, professional online competitive exam and technical assessment platform engineered for software engineers, computer science students, and interview candidates. Modeled after standardized competitive exam engines (such as GATE CS, NTA, and TCS iON), QuizArena provides timed assessments, real-time negative marking, randomized test questions, visual question palettes, answer review explanations, and gamified ranking systems.

---

## 🌟 Key Features

### 🎯 1. Realistic Competitive Exam Engine
- **11 Core Computer Science Domains**: JavaScript, React.js, HTML5, CSS3, Data Structures & Algorithms (DSA), Java, C++, Python, DBMS (SQL), Operating Systems (OS), and Computer Networks.
- **Difficulty Tiers**: Easy (15 mins), Medium (20 mins), Hard (25 mins).
- **Negative Marking Scheme**: Standardized competitive scoring (+4 for Correct, -1 penalty for Incorrect, 0 for Unattempted).
- **Timed MCQ Portal**: Live countdown timer with auto-submit when time reaches `00:00`. Visual pulse warning when under 3 minutes remain.
- **NTA/GATE Question Palette**: Status indicators: *Not Visited (Gray)*, *Visited but Not Answered (Red)*, *Answered (Green)*, *Marked for Review (Purple)*, and *Answered & Marked for Review (Purple with Green badge)*.
- **Randomization & Fair Play**: Shuffled question selection from a 220+ question pool and shuffled option positions per test attempt.
- **Submit Confirmation Modal**: Pre-submission breakdown summary (Answered, Marked, Unattempted counts).

### 📊 2. Comprehensive Performance Analytics & Review
- **Detailed Result Scorecard**: Score, percentage, grade (S/A/B/C/D), accuracy %, time spent, and estimated percentile rank.
- **Recharts Visualizations**: Donut charts for question response breakdown, accuracy bar charts, and historical score trajectory line graphs.
- **Step-by-Step Technical Explanations**: Side-by-side review of selected answers vs correct answers with code snippet blocks and technical explanations.
- **Filterable Solution Review**: Filter solutions by `[All]`, `[Correct]`, `[Wrong]`, and `[Skipped]`.

### 🎮 3. Gamification & Leaderboard System
- **XP System**: Earn +10 XP per correct answer, +50 XP completion bonus, and +30 XP high accuracy bonus.
- **Daily Streak Tracking**: Automatic streak counter tracking daily active test attempts.
- **Badges & Achievements Matrix**: Unlockable badges (*First Blood*, *Accuracy Master*, *Speed Demon*, *Streak Master*, *Hardcore Champ*, *Arena Grandmaster*, *Perfectionist*, *Polyglot*).
- **Global & Weekly Leaderboard**: Live candidate rankings with Gold, Silver, and Bronze badges for top scorers, highlighting your current standing.

### 🎨 4. Modern UI & Theme System
- **Dark & Light Mode Toggle**: Seamless dark mode (slate/zinc + indigo accents) and light mode with persistent LocalStorage preferences.
- **Fully Responsive**: Mobile-friendly side drawer question palette, adaptive grids, and touch-optimized controls.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19 (JavaScript ES6+)
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v4 + Custom Glassmorphic Utilities
- **Routing**: React Router v7
- **Data Visualization**: Recharts
- **Icons**: Lucide Icons (`lucide-react`)
- **Effects**: Canvas Confetti
- **State Management & Persistence**: LocalStorage Client Engine (No external API or backend needed!)

---

## 📁 Folder Structure

```
Quiz Applications/
├── src/
│   ├── assets/              # Static media & logos
│   ├── components/
│   │   ├── common/          # Navbar, Footer, ThemeToggle
│   │   └── exam/            # QuestionPalette, SubmitModal
│   ├── context/
│   │   ├── AuthContext.jsx  # User authentication & state management
│   │   └── ThemeContext.jsx # Dark/Light theme provider
│   ├── data/
│   │   ├── categories.js    # 11 Quiz categories metadata & difficulty settings
│   │   ├── badges.js        # Achievements definition matrix
│   │   ├── leaderboardData.js # Seeded global candidates dataset
│   │   └── questions.js     # 220+ Developer MCQ questions bank
│   ├── pages/
│   │   ├── LandingPage.jsx  # Public landing page with features showcase
│   │   ├── LoginPage.jsx    # Auth sign-in with fast demo candidate login
│   │   ├── RegisterPage.jsx # Auth signup with avatar chooser
│   │   ├── DashboardPage.jsx# Protected candidate portal
│   │   ├── InstructionsPage.jsx# Official NTA/GATE exam rules sheet
│   │   ├── QuizPage.jsx     # Full-screen timed exam simulator
│   │   ├── ResultPage.jsx   # Scorecard & Recharts analytics
│   │   ├── SolutionsPage.jsx# Step-by-step technical explanations
│   │   ├── HistoryPage.jsx  # Test history log & solution links
│   │   ├── AnalyticsPage.jsx# Trajectory line graphs & radar stats
│   │   ├── LeaderboardPage.jsx# Global & weekly rankings table
│   │   └── ProfilePage.jsx  # User profile, badges matrix, & settings
│   ├── utils/
│   │   ├── storage.js       # LocalStorage wrapper (Users, Attempts, Streaks, XP)
│   │   ├── scoring.js       # Marking scheme (+4, -1, 0) & XP calculator
│   │   ├── shuffle.js       # Question and option randomizer
│   │   └── formatters.js    # Time MM:SS & date formatters
│   ├── App.jsx              # Main React router setup
│   └── index.css            # Tailwind CSS imports & theme rules
├── package.json
└── README.md
```

---

## 🚀 Quick Setup & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Steps to Run Locally

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/quizarena.git
   cd quizarena
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**:
   Navigate to `http://localhost:5173` to explore QuizArena!

> 💡 **Instant Demo Sign-In**: Use the one-click **"Sign In as Demo Candidate (Alex Rivera)"** button on the Login page to explore pre-seeded scores, test attempts, and badges without typing credentials!

---

## 🗺️ Future Backend Upgrade Roadmap

While QuizArena currently operates fully in-browser using LocalStorage, it is architected for seamless integration with a production backend system:

- [ ] **Node.js / Express REST API**: Replace LocalStorage handlers with API endpoints (`/api/auth`, `/api/exams`, `/api/attempts`, `/api/leaderboard`).
- [ ] **MongoDB / PostgreSQL Database**: Store user credentials (bcrypt hashed), test attempts history, and dynamic question banks in relational or document stores.
- [ ] **Real-time WebSockets / Socket.io**: Live multiplayer coding duels and real-time contest leaderboards.
- [ ] **Proctoring Integration**: WebCam AI proctoring, tab-switch warning count, and full-screen enforcement locks.
- [ ] **Custom Exam Builder**: Admin panel allowing instructors to create and publish custom MCQ tests with custom time limits.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
