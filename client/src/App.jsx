import { useState } from "react";
import Home from "./pages/Home";
import Interview from "./pages/Interview";
import Report from "./pages/Report";
import History from "./pages/History";
import Navbar from "./components/Navbar";

export default function App() {
  const [page, setPage] = useState("home");
  const [setup, setSetup] = useState({
    role: "Software Engineer",
    level: "Medium",
  });
  const [answers, setAnswers] = useState([]);

  return (
    <div className="p-6">
    <Navbar page={page} setPage={setPage} />
      {page === "home" && (
        <Home
          onStart={(s) => {
            setSetup(s);
            setPage("interview");
          }}
        />
      )}
      {page === "interview" && (
        <Interview
          {...setup}
          onFinish={(a) => {
            setAnswers(a);
            setPage("report");
          }}
        />
      )}
      {page === "report" && <Report answers={answers} />}
      {page === "history" && <History />}
    </div>
  );
}
