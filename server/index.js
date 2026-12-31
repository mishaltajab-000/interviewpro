import express from 'express'
import multer from 'multer'
import { toFile } from 'groq-sdk'
import { DEMO, groq, askAI, check } from './score.js'

const app = express()
app.use(express.json())
const upload = multer({ storage: multer.memoryStorage() })

const WORKERS = (process.env.WORKERS || '').split(',').filter(Boolean)
const SEQUENTIAL = process.env.MODE === 'sequential'
const CRITERIA = ['content', 'clarity', 'structure']

// Ek check kisi worker ko bhejo. Woh band ho to doosre ko, warna khud karo.
async function runCheck(i, criterion, question, answer) {
  for (let n = 0; n < WORKERS.length; n++) {
    const worker = WORKERS[(i + n) % WORKERS.length]
    try {
      const r = await fetch(`${worker}/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ criterion, question, answer }),
        signal: AbortSignal.timeout(20000),
      })
      if (r.ok) return await r.json()
    } catch {
      console.log(`${worker} jawab nahi de raha, agla try kar rahe hain`)
    }
  }
  return check(criterion, question, answer)
}

// 1. Sawal banana
app.post('/api/questions', async (req, res) => {
  const { role, level } = req.body
  if (DEMO) {
    return res.json({ questions: [
      'Tell me about yourself.',
      `Why do you want to work as a ${role}?`,
      'Describe a project you have worked on.',
      'What is your biggest strength?',
      'Where do you see yourself in five years?',
    ] })
  }
  res.json(await askAI(
    `Write 5 ${level} job interview questions for a ${role}. Reply as JSON: {"questions": ["..."]}`
  ))
})

// 2. Awaaz ko text banana
app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
  if (DEMO) return res.json({ text: 'This is a demo answer.' })
  const result = await groq.audio.transcriptions.create({
    file: await toFile(req.file.buffer, 'answer.webm'),
    model: 'whisper-large-v3-turbo',
    language: 'en',
  })
  res.json({ text: result.text })
})

// 3. Jawab check karna: teen checks, parallel (fork-join)
app.post('/api/evaluate', async (req, res) => {
  const { question, answer } = req.body
  const begin = Date.now()
  let results = []

  if (SEQUENTIAL) {
    for (let i = 0; i < CRITERIA.length; i++) {
      results.push(await runCheck(i, CRITERIA[i], question, answer))
    }
  } else {
    results = await Promise.all( // fork: saath shuru, join: sab ka intezar
      CRITERIA.map((c, i) => runCheck(i, c, question, answer))
    )
  }

  const ms = Date.now() - begin
  console.log(`${SEQUENTIAL ? 'Sequential' : 'Parallel'}: ${ms} ms`)

  const [content, clarity, structure] = results.map((r) => Number(r.score) || 0)
  res.json({
    content, clarity, structure,
    score: Math.round(((content + clarity + structure) / 3) * 10) / 10, // reduction
    feedback: results.map((r) => r.feedback).join(' '),
    sample: results[0].sample,
    ms,
  })
})

app.listen(3001, () => console.log(
  `Server chal raha hai: 3001 | ${SEQUENTIAL ? 'sequential' : 'parallel'} | workers: ${WORKERS.length}${DEMO ? ' | DEMO MODE' : ''}`
))
