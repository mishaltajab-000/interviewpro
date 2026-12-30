import { LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'

export default function History() {
  const history = JSON.parse(localStorage.getItem('history') || '[]')
  if (history.length === 0) return <p>No interviews yet.</p>

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Your progress</h2>
      <LineChart width={600} height={260} data={history}>
        <XAxis dataKey="date" />
        <YAxis domain={[0, 10]} />
        <Tooltip />
        <Line dataKey="score" stroke="#1d4ed8" strokeWidth={3} />
      </LineChart>
      {history.map((h, i) => (
        <p key={i}>{h.date} | {h.role} | {h.score}/10</p>
      ))}
    </div>
  )
}
