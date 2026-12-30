import { useState } from "react";

export default function Home({ onStart }) {
  const [role, setRole] = useState("Software Engineer");
  const [level, setLevel] = useState("Medium");

  return (
    <div className="max-w-md mx-auto space-y-4">
      <h1 className="text-3xl font-bold text-blue-700">InterviewPro - Voice Mock Interview Simulator</h1>
      <p>Practice your job interview by voice.</p>

      <label className="block font-semibold">Job role</label>
      <select
        className="border rounded p-2 w-full"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option>Software Engineer</option>
        <option>Web Developer</option>
        <option>Data Analyst</option>
        <option>Teacher</option>
      </select>

      <label className="block font-semibold">Difficulty</label>
      <div className="flex gap-2">
        {["Easy", "Medium", "Hard"].map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`border rounded px-4 py-2 ${level === l ? "bg-blue-600 text-white" : ""}`}
          >
            {l}
          </button>
        ))}
      </div>

      <button
        className="bg-blue-600 text-white rounded px-4 py-2 w-full"
        onClick={() => onStart({ role, level })}
      >
        Start Interview
      </button>
    </div>
  );
}
