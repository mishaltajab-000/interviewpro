const icons = { home: '🏠', interview: '🎤', report: '📋', history: '📈' }

export default function Navbar({ page, setPage }) {
  return (
    <nav className="flex gap-4 mb-6">
      {['home', 'interview', 'report', 'history'].map((p) => (
        <button key={p} onClick={() => setPage(p)}
          className={`capitalize border rounded px-3 py-1 ${page === p ? 'bg-blue-600 text-white' : ''}`}>
          {icons[p]} {p}
        </button>
      ))}
    </nav>
  )
}