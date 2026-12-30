export default function Report({ answers }) {
  if (answers.length === 0) return <p>Finish an interview to see your report.</p>

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h2 className="text-2xl font-bold">Your report</h2>
      {answers.map((a, i) => (
        <div key={i} className="border rounded-lg p-4 space-y-1">
          <h3 className="font-bold">{i + 1}. {a.question}</h3>
          <p>Your answer: {a.answer}</p>
          <p className="text-blue-700 font-semibold">
            Score {a.score}/10 (content {a.content}, clarity {a.clarity},
            structure {a.structure})
          </p>
          <p>Feedback: {a.feedback}</p>
          <p>Better answer: {a.sample}</p>
        </div>
      ))}
    </div>
  )
}
