
"use client";

import { useState } from "react";
import {
  BrainCircuit, BriefcaseBusiness, Code2, Sparkles,
  ArrowRight, LoaderCircle, CheckCircle2, RotateCcw,
  Clock3, Target, Lightbulb
} from "lucide-react";

type HistoryItem = {
  role: string;
  mode: string;
  score: string;
  date: string;
};

export default function InterviewPrepPage() {
  const [role, setRole] = useState("Frontend Developer");
  const [level, setLevel] = useState("Fresher");
  const [mode, setMode] = useState("HR");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [step, setStep] = useState<"setup" | "practice" | "result">("setup");

  async function callAI(action: "question" | "evaluate") {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, role, level, mode, question, answer }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "AI request failed.");
      }

      if (action === "question") {
        setQuestion(data.feedback);
        setAnswer("");
        setFeedback("");
        setStep("practice");
      } else {
        setFeedback(data.feedback);
        setStep("result");
        setHistory(old => [{
          role,
          mode,
          score: data.feedback.match(/score[^0-9]*([0-9]+(?:\.[0-9]+)?)/i)?.[1] || "—",
          date: new Date().toLocaleDateString(),
        }, ...old]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function startAgain() {
    setQuestion("");
    setAnswer("");
    setFeedback("");
    setError("");
    setStep("setup");
  }

  return (
    <div className="ip-page">
      <section className="ip-hero">
        <div className="ip-hero-content">
          <div className="ip-eyebrow"><Sparkles size={14} /> CAREERPILOT INTELLIGENCE</div>
          <h1>Interview Prep Studio</h1>
          <p>Practice real interview questions, improve your answers and build confidence with AI-powered feedback.</p>
          <div className="ip-tags">
            <span>HR & Technical</span>
            <span>Role-based practice</span>
            <span>AI evaluation</span>
          </div>
        </div>
        <div className="ip-hero-art"><BrainCircuit size={88} strokeWidth={1.1} /></div>
      </section>

      <div className="ip-layout">
        <main className="ip-main-card">
          {step === "setup" && (
            <>
              <div className="ip-section-title">
                <div className="ip-title-icon"><BrainCircuit size={22} /></div>
                <div>
                  <h2>Set up your interview</h2>
                  <p>Choose your target role and practice level.</p>
                </div>
              </div>

              <label className="ip-label">Target job role</label>
              <input
                className="ip-input"
                value={role}
                onChange={e => setRole(e.target.value)}
                placeholder="e.g. Frontend Developer"
              />

              <label className="ip-label">Experience level</label>
              <div className="ip-choice-grid">
                {["Fresher", "Experienced"].map(item => (
                  <button key={item} onClick={() => setLevel(item)}
                    className={`ip-choice ${level === item ? "selected" : ""}`}>
                    {item}
                  </button>
                ))}
              </div>

              <label className="ip-label">Interview type</label>
              <div className="ip-choice-grid">
                <button onClick={() => setMode("HR")}
                  className={`ip-mode ${mode === "HR" ? "selected" : ""}`}>
                  <BriefcaseBusiness size={21} />
                  <strong>HR Interview</strong>
                  <small>Communication & behaviour</small>
                </button>
                <button onClick={() => setMode("Technical")}
                  className={`ip-mode ${mode === "Technical" ? "selected" : ""}`}>
                  <Code2 size={21} />
                  <strong>Technical</strong>
                  <small>Skills & problem solving</small>
                </button>
              </div>

              <button className="ip-primary" disabled={!role.trim() || loading}
                onClick={() => callAI("question")}>
                {loading ? <LoaderCircle className="ip-spin" size={18} /> : <Sparkles size={18} />}
                {loading ? "Preparing your question..." : "Start AI Interview"}
                {!loading && <ArrowRight size={17} />}
              </button>
            </>
          )}

          {step === "practice" && (
            <>
              <div className="ip-section-title">
                <div className="ip-title-icon"><Target size={22} /></div>
                <div>
                  <h2>Your interview question</h2>
                  <p>{mode} Interview · {level}</p>
                </div>
              </div>
              <div className="ip-question">
                <span>QUESTION</span>
                <p>{question}</p>
              </div>
              <label className="ip-label">Your answer</label>
              <textarea
                className="ip-textarea"
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                rows={8}
                maxLength={5000}
                placeholder="Write your answer here. Explain your thinking and use examples where possible..."
              />
              <div className="ip-counter">{answer.length}/5000</div>
              <div className="ip-actions">
                <button className="ip-primary" disabled={!answer.trim() || loading}
                  onClick={() => callAI("evaluate")}>
                  {loading ? <LoaderCircle className="ip-spin" size={18} /> : <Target size={18} />}
                  {loading ? "Evaluating..." : "Evaluate my answer"}
                </button>
                <button className="ip-secondary" disabled={loading}
                  onClick={() => callAI("question")}>New question</button>
              </div>
            </>
          )}

          {step === "result" && (
            <>
              <div className="ip-section-title">
                <div className="ip-title-icon ip-success-icon"><CheckCircle2 size={22} /></div>
                <div>
                  <h2>Your AI feedback</h2>
                  <p>Review your strengths and areas to improve.</p>
                </div>
              </div>
              <div className="ip-feedback">{feedback}</div>
              <button className="ip-primary ip-again" onClick={startAgain}>
                <RotateCcw size={17} /> Start another interview
              </button>
            </>
          )}

          {error && <div className="ip-error">{error}</div>}
        </main>

        <aside className="ip-side">
          <section className="ip-side-card">
            <h3><Target size={18} /> Practice tips</h3>
            <div className="ip-tip"><Lightbulb size={19} /><p>Use real examples from projects, college or work.</p></div>
            <div className="ip-tip"><Clock3 size={19} /><p>Keep your answer clear and focused.</p></div>
            <div className="ip-tip"><CheckCircle2 size={19} /><p>Explain what you did and what you learned.</p></div>
          </section>

          <section className="ip-side-card">
            <h3>Practice history</h3>
            {history.length === 0 ? (
              <p className="ip-empty">Your completed practice sessions will appear here.</p>
            ) : history.slice(0, 5).map((item, index) => (
              <div className="ip-history" key={index}>
                <strong>{item.role}</strong>
                <span>{item.mode} · {item.date}</span>
                <small>Score: {item.score}/10</small>
              </div>
            ))}
          </section>
        </aside>
      </div>

      <style jsx>{`
        .ip-page { color:#202b43; padding:25px 0 45px; }
        .ip-hero { min-height:205px; border-radius:15px; padding:29px 32px; background:linear-gradient(110deg,#182b4c,#273e68 60%,#454b86); color:white; display:flex; justify-content:space-between; align-items:center; overflow:hidden; }
        .ip-hero-content { max-width:650px; }
        .ip-eyebrow { display:flex; align-items:center; gap:8px; color:#b8c7e3; font-size:9px; font-weight:700; letter-spacing:1.4px; }
        .ip-hero h1 { font:700 29px Manrope,sans-serif; letter-spacing:-1px; margin:15px 0 9px; color:white; }
        .ip-hero p { color:#c1cbe0; font-size:12px; line-height:1.7; margin:0; max-width:520px; }
        .ip-tags { display:flex; flex-wrap:wrap; gap:8px; margin-top:18px; }
        .ip-tags span { background:#ffffff18; border:1px solid #ffffff20; border-radius:20px; padding:7px 11px; font-size:10px; color:#e1e7f4; }
        .ip-hero-art { width:145px; height:145px; border-radius:35px; display:grid; place-items:center; color:#c2c9ff; background:#ffffff12; border:1px solid #ffffff20; transform:rotate(8deg); flex-shrink:0; }
        .ip-layout { display:grid; grid-template-columns:minmax(0,1fr) 280px; gap:15px; margin-top:17px; align-items:start; }
        .ip-main-card,.ip-side-card { background:white; border:1px solid #e9edf3; border-radius:12px; padding:22px; box-shadow:0 2px 6px #1c2a4505; }
        .ip-section-title { display:flex; gap:12px; align-items:center; margin-bottom:23px; }
        .ip-title-icon { width:43px; height:43px; border-radius:11px; display:grid; place-items:center; background:#eeedff; color:#655bd2; flex-shrink:0; }
        .ip-section-title h2 { font:700 17px Manrope,sans-serif; margin:0; color:#202d47; }
        .ip-section-title p { font-size:11px; color:#8993a5; margin:5px 0 0; }
        .ip-label { display:block; font-size:11px; font-weight:700; color:#56627a; margin:18px 0 8px; }
        .ip-input,.ip-textarea { width:100%; border:1px solid #e3e7ef; border-radius:8px; padding:12px 13px; background:white; color:#34415a; outline:none; font-size:12px; }
        .ip-input:focus,.ip-textarea:focus { border-color:#8290df; box-shadow:0 0 0 3px #6577d21a; }
        .ip-choice-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
        .ip-choice,.ip-mode { border:1px solid #e4e8f0; background:white; color:#56627a; border-radius:9px; padding:12px; text-align:left; font-size:11px; }
        .ip-choice { text-align:center; font-weight:700; }
        .ip-choice.selected,.ip-mode.selected { border-color:#6576d7; background:#f3f4ff; color:#5265ca; }
        .ip-mode { display:flex; flex-direction:column; gap:7px; }
        .ip-mode strong { font-size:11px; }
        .ip-mode small { font-size:10px; color:#8993a5; }
        .ip-primary { min-height:42px; border:0; border-radius:8px; background:#5369d3; color:white; padding:11px 15px; font-size:11px; font-weight:700; display:inline-flex; justify-content:center; align-items:center; gap:8px; cursor:pointer; box-shadow:0 4px 10px #5369d326; }
        .ip-primary:hover { background:#4358c1; }
        .ip-primary:disabled { opacity:.55; cursor:not-allowed; }
        .ip-main-card > .ip-primary { width:100%; margin-top:23px; }
        .ip-question { padding:18px; border:1px solid #e2e7fb; border-radius:10px; background:#f5f6ff; margin-bottom:19px; }
        .ip-question span { color:#6574d1; font-size:9px; letter-spacing:1px; font-weight:700; }
        .ip-question p { font-size:14px; font-weight:600; line-height:1.7; color:#263653; margin:9px 0 0; }
        .ip-textarea { resize:vertical; min-height:150px; line-height:1.7; }
        .ip-counter { text-align:right; color:#9aa3b2; font-size:9px; margin-top:5px; }
        .ip-actions { display:flex; flex-wrap:wrap; gap:9px; margin-top:17px; }
        .ip-secondary { border:1px solid #e3e7ef; border-radius:8px; background:white; padding:10px 14px; color:#5365cb; font-size:11px; font-weight:700; }
        .ip-feedback { background:#f8f9fc; border:1px solid #e7eaf0; border-radius:9px; padding:17px; white-space:pre-wrap; overflow-wrap:anywhere; font-size:12px; line-height:1.8; color:#526078; }
        .ip-success-icon { color:#209a76; background:#e7f7f0; }
        .ip-again { margin-top:18px; }
        .ip-side { display:grid; gap:15px; }
        .ip-side-card h3 { display:flex; align-items:center; gap:8px; margin:0 0 16px; font:700 13px Manrope,sans-serif; color:#34415a; }
        .ip-tip { display:flex; gap:10px; align-items:flex-start; margin:14px 0; color:#63718a; }
        .ip-tip svg { color:#7180d7; flex-shrink:0; }
        .ip-tip p,.ip-empty { margin:0; font-size:11px; line-height:1.7; color:#8791a4; }
        .ip-history { padding:11px 0; border-top:1px solid #f0f2f6; }
        .ip-history strong,.ip-history span,.ip-history small { display:block; }
        .ip-history strong { font-size:11px; color:#34415a; }
        .ip-history span { margin-top:4px; font-size:9px; color:#929bad; }
        .ip-history small { margin-top:5px; font-size:10px; color:#5369d3; }
        .ip-error { margin-top:16px; padding:12px; border:1px solid #f3caca; background:#fff5f5; border-radius:8px; color:#b42318; font-size:11px; }
        .ip-spin { animation:ip-spin 1s linear infinite; }
        @keyframes ip-spin { to { transform:rotate(360deg); } }
        @media(max-width:900px) { .ip-layout { grid-template-columns:1fr; } .ip-side { grid-template-columns:repeat(2,minmax(0,1fr)); } }
        @media(max-width:600px) { .ip-page { padding-top:15px; } .ip-hero { padding:22px; min-height:190px; } .ip-hero h1 { font-size:24px; } .ip-hero-art { display:none; } .ip-main-card,.ip-side-card { padding:16px; } .ip-side { grid-template-columns:1fr; } .ip-choice-grid { gap:7px; } .ip-actions .ip-primary { flex:1; } }
      `}</style>
    </div>
  );
}
