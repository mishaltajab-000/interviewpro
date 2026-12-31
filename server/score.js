// Ek jawab ko ek pehlu (criterion) par check karta hai.
// Server aur workers dono isi file ko use karte hain.
import Groq from 'groq-sdk'

export const DEMO = !process.env.GROQ_API_KEY // key na ho to demo mode
export const groq = DEMO ? null : new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function askAI(prompt) {
  const r = await groq.chat.completions.create({
    model: 'openai/gpt-oss-20b',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' },
    reasoning_effort: 'low',
  })
  return JSON.parse(r.choices[0].message.content)
}

export async function check(criterion, question, answer) {
  if (DEMO) {
    await new Promise((done) => setTimeout(done, 2000)) // nakli AI: 2 second
    return { score: 7, feedback: 'Demo feedback.', sample: 'Demo sample answer.' }
  }
  const sample = criterion === 'content' ? ', "sample": "a better answer"' : ''
  return askAI(
    `You are an interviewer. Judge ONLY the ${criterion} of this answer.
     Question: "${question}". Answer: "${answer}".
     Reply as JSON: {"score": <number 0 to 10>, "feedback": "one short sentence"${sample}}`
  )
}
