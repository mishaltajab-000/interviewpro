# InterviewPro - Voice Mock Interview Simulator

InterviewPro is a voice-based mock interview practice website. Choose a job
role and difficulty level, answer five AI-generated interview questions by
speaking or typing, and get a scored report with feedback and a better sample
answer for every question. Your past scores are saved and shown as a progress
chart on the History page.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [How to Run](#how-to-run)
- [Team](#team)

---

## Features

- **Job roles:** Software Engineer, Web Developer, Data Analyst, Teacher
- **Difficulty levels:** Easy, Medium, Hard
- **AI questions:** 5 generated questions per interview
- **Text to speech:** hear each question read aloud
- **Flexible answers:** answer by voice (speech to text) or by typing
- **AI scoring:** overall, content, clarity and structure (out of 10)
- **Feedback:** a better sample answer for every question
- **Progress tracking:** chart of past scores on the History page

## Tech Stack

| Layer    | Technology                                   |
|----------|----------------------------------------------|
| Frontend | React, Vite, Tailwind CSS, Recharts          |
| Backend  | Node.js, Express, Multer                     |
| AI       | Groq API (chat model, Whisper speech to text) |

## Project Structure

```
interviewpro/
│
├── client/                    # React frontend
│   ┆
│   └┄┄ src/
│       ├┄┄ App.jsx            # Page navigation and shared data
│       ├┄┄ components/
│       ┆   └┄┄ Navbar.jsx     # Top navigation bar
│       └┄┄ pages/
│           ├┄┄ Home.jsx       # Role and difficulty selection
│           ├┄┄ Interview.jsx  # Questions, voice recording, answer submission
│           ├┄┄ Report.jsx     # Scored report with feedback
│           └┄┄ History.jsx    # Past scores and progress chart
│
└── server/                    # Express backend
    └┄┄ index.js               # API routes: questions, transcribe, evaluate
```

## How to Run

You need Node.js installed and a free Groq API key from
[console.groq.com](https://console.groq.com).

### 1. Start the server

```bash
cd server
npm install
```

Create a `.env` file inside `server/` (see `server/.env.example`):

```
GROQ_API_KEY=your_groq_api_key_here
```

Then start it:

```bash
node --env-file=.env index.js
```

The server runs on http://localhost:3001

### 2. Start the client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173) in your browser.
The client proxies `/api` requests to the server on port 3001.

## Team

- Mishal
- Qursam
- Areeba
- Malaika
