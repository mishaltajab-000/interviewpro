import { useState } from 'react'
import Home from './Home'
import Interview from './Interview'
import Report from './Report'
import History from './History'

export default function App() {
  const [page, setPage] = useState('home')
  const [setup, setSetup] = useState({ role: 'Software Engineer', level: 'Medium' })
  const [answers, setAnswers] = useState([])

  return (
    <div className="p-6">
      <nav className="flex gap-4 mb-6">
        {['home', 'interview', 'report', 'history'].map((p) => (
          <button key={p} className="border rounded px-3 py-1" onClick={() => setPage(p)}>{p}</button>
        ))}
      </nav>
      {page === 'home' && <Home onStart={(s) => { setSetup(s); setPage('interview') }} />}
      {page === 'interview' && <Interview {...setup} onFinish={(a) => { setAnswers(a); setPage('report') }} />}
      {page === 'report' && <Report answers={answers} />}
      {page === 'history' && <History />}
    </div>
  )
}