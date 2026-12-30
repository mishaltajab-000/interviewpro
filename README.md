# InterviewPro - Voice Mock Interview Simulator

InterviewPro is a voice-based mock interview practice website. Choose a job
role and difficulty level, answer five AI-generated interview questions by
speaking or typing, and get a scored report with feedback and a better sample
answer for every question. Your past scores are saved and shown as a progress
chart on the History page.

## Features

- Job roles: Software Engineer, Web Developer, Data Analyst, Teacher
- Difficulty levels: Easy, Medium, Hard
- AI-generated interview questions (5 per interview)
- Hear each question read aloud (text to speech)
- Answer by voice (speech to text) or by typing
- AI scoring: overall score, content, clarity and structure (out of 10)
- Feedback plus a better sample answer for every question
- History page with a progress chart of past interview scores

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + Recharts (`client/`)
- Backend: Node.js + Express + Multer (`server/`)
- AI: Groq API (chat model for questions/evaluation, Whisper for speech to text)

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
npm start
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

## Project Structure

```
interviewpro/
  client/          React frontend
    src/
      App.jsx        Page navigation (Home, Interview, Report, History)
      Home.jsx       Role and difficulty selection
      Interview.jsx  Questions, voice recording, answer submission
      Report.jsx     Scored report with feedback
      History.jsx    Past scores and progress chart
  server/          Express backend
    index.js         API routes: /api/questions, /api/transcribe, /api/evaluate
```

## Team

- Mishal
- Qursam
- Areeba
- Malaika
