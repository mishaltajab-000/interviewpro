import { useEffect, useRef, useState } from 'react'

export default function Interview({ role, level, onFinish }) {
  const [questions, setQuestions] = useState([])
  const [number, setNumber] = useState(0)
  const [answer, setAnswer] = useState('')
  const [results, setResults] = useState([])
  const [recording, setRecording] = useState(false)
  const [message, setMessage] = useState('Loading questions...')
  const recorder = useRef(null)

  async function call(url, options) {
    const r = await fetch(url, options)
    if (!r.ok) throw new Error('Server error')
    return r.json()
  }
  const json = (body) => ({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

  useEffect(() => {
    call('/api/questions', json({ role, level }))
      .then((d) => { setQuestions(d.questions); setMessage('') })
      .catch(() => setMessage('Cannot reach the server. Is it running?'))
  }, [role, level])

  const question = questions[number]

  function speak() {
    speechSynthesis.cancel()
    speechSynthesis.speak(new SpeechSynthesisUtterance(question))
  }

  async function toggleRecording() {
    if (recording) {
      recorder.current.stop()
      setRecording(false)
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const chunks = []
      recorder.current = new MediaRecorder(stream)
      recorder.current.ondataavailable = (e) => chunks.push(e.data)
      recorder.current.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop())
        const form = new FormData()
        form.append('audio', new Blob(chunks), 'answer.webm')
        setMessage('Writing your words...')
        try {
          const d = await call('/api/transcribe', { method: 'POST', body: form })
          setAnswer(d.text)
          setMessage('')
        } catch {
          setMessage('Could not read the audio. You can type instead.')
        }
      }
      recorder.current.start()
      setRecording(true)
    } catch {
      setMessage('Microphone not allowed. You can type instead.')
    }
  }

  async function submit() {
    if (!answer.trim()) return setMessage('Please say or type an answer.')
    setMessage('Checking your answer...')
    try {
      const score = await call('/api/evaluate', json({ question, answer }))
      const all = [...results, { question, answer, ...score }]
      setResults(all)
      setAnswer('')
      setMessage('')
      if (number + 1 < questions.length) return setNumber(number + 1)
      const total = all.reduce((sum, a) => sum + a.score, 0)
      const old = JSON.parse(localStorage.getItem('history') || '[]')
      const now = { date: new Date().toLocaleString(), role,
        score: Math.round(total / all.length) }
      localStorage.setItem('history', JSON.stringify([...old, now]))
      onFinish(all)
    } catch {
      setMessage('Could not score the answer. Try again.')
    }
  }

  if (!question) return <p>{message}</p>

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <p>Question {number + 1} of {questions.length}</p>
      <h2 className="text-2xl font-bold">{question}</h2>
      <button className="border rounded px-4 py-2" onClick={speak}>
        Hear question
      </button>
      <button className="border rounded px-4 py-2 ml-2" onClick={toggleRecording}>
        {recording ? 'Stop' : 'Speak answer'}
      </button>
      <textarea className="border rounded p-2 w-full h-32" value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Your answer appears here. You can also type." />
      <button className="bg-blue-600 text-white rounded px-4 py-2 w-full"
        disabled={message === 'Checking your answer...'} onClick={submit}>
        Submit answer
      </button>
      <p className="text-blue-700">{message}</p>
    </div>
  )
}
