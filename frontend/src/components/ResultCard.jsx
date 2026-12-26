import { SCORE_MIN, SCORE_MAX } from "../config/apiConfig.js";

const ARC = "M 30 140 A 90 90 0 0 1 210 140";

export default function ResultCard({ score, previous, error, loading, onReset }) {
  const p = score === null ? 0 : Math.min(1, Math.max(0, (score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)));
  const change = score !== null && previous !== null ? score - previous : 0;

  return (
    <aside className="panel result" aria-live="polite">
      <svg viewBox="0 0 240 160" className={loading ? "searching" : ""} aria-hidden="true">
        <defs><linearGradient id="g"><stop stopColor="#d9534f" /><stop offset=".5" stopColor="#e3b341" /><stop offset="1" stopColor="#4c9a78" /></linearGradient></defs>
        <path d={ARC} className="track" />
        <path d={ARC} className="fill" pathLength="100" style={{ strokeDasharray: `${p * 100} 100` }} />
        <g className="needle" style={{ transform: `rotate(${p * 180 - 90}deg)` }}><line x1="120" y1="140" x2="120" y2="72" /></g>
        <circle cx="120" cy="140" r="7" />
      </svg>
      <p key={score} className="score">{score === null ? "–" : score.toFixed(2)}<small> / {SCORE_MAX}</small></p>
      {change !== 0 && <p className="delta">{change > 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)} from your last reading</p>}
      {error && <p className="error" role="alert">{error}</p>}
      <p>{score === null ? "Fill in the form to get your score." : "What-if mode is on. Move a slider and watch the needle."}</p>
      {score !== null && <button type="button" className="reset" onClick={onReset}>Start over</button>}
      <p className="hint">This is a machine learning estimate, not a medical diagnosis.</p>
    </aside>
  );
}
