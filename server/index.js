import express from 'express'
import multer from 'multer'
import Groq, { toFile } from 'groq-sdk'

const app = express()
app.use(express.json())
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
const upload = multer({ storage: multer.memoryStorage() })

async function askAI(prompt) {
  const r = await groq.chat.completions.create({
    model: 'openai/gpt-oss-20b',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
  })
  return JSON.parse(r.choices[0].message.content)
}

// 1. Sawal banana
app.post('/api/questions', async (req, res) => {
  const { role, level } = req.body
  res.json(await askAI(
    `Write 5 ${level} job interview questions for a ${role}. Reply as JSON: {"questions": ["..."]}`
  ))
})

// 2. Awaaz ko text banana
app.post('/api/transcribe', upload.single('audio'), async (req, res) => {
  const result = await groq.audio.transcriptions.create({
    file: await toFile(req.file.buffer, 'answer.webm'),
    model: 'whisper-large-v3-turbo',
    language: 'en',
  })
  res.json({ text: result.text })
})

// 3. Jawab check karna
app.post('/api/evaluate', async (req, res) => {
  const { question, answer } = req.body
  res.json(await askAI(
    `You are an interviewer. Question: "${question}". Answer: "${answer}".
     Give scores from 0 to 10. Reply as JSON:
     {"score": 0, "content": 0, "clarity": 0, "structure": 0, "feedback": "...", "sample": "a better answer"}`
  ))
})

app.listen(3001, () => console.log('Server chal raha hai: 3001'))