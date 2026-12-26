import { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import PredictionForm from "./components/PredictionForm.jsx";
import ResultCard from "./components/ResultCard.jsx";
import Footer from "./components/Footer.jsx";
import { FIELDS, DEFAULTS } from "./config/options.js";
import { predictScore } from "./services/api.js";

const EMPTY = { score: null, previous: null };

export default function App() {
  const [values, setValues] = useState(DEFAULTS);
  const [result, setResult] = useState(EMPTY);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);
  const latest = useRef(0); // ignores replies from older requests

  const predict = async () => {
    const id = ++latest.current;
    setLoading(true);
    setError("");
    const payload = Object.fromEntries(FIELDS.map((f) =>
      [f.name, ["number", "range"].includes(f.type) ? Number(values[f.name]) : values[f.name]]));
    try {
      const score = await predictScore(payload);
      if (id === latest.current) setResult((r) => ({ score, previous: r.score }));
    } catch (err) {
      if (id === latest.current) { setError(err.message); setResult(EMPTY); }
    } finally {
      if (id === latest.current) setLoading(false);
    }
  };

  // What-if mode: after the first result, predict again when an input changes.
  useEffect(() => {
    if (result.score === null || !formRef.current.checkValidity() || !values.Stress_Level) return;
    const timer = setTimeout(predict, 500);
    return () => clearTimeout(timer);
  }, [values]);

  const reset = () => { latest.current++; setValues(DEFAULTS); setResult(EMPTY); setError(""); setLoading(false); };

  return (
    <>
      <Navbar />
      <header>
        <h1>Mental Health <em>Signal</em></h1>
        <p>See what a model predicts from your habits, screen time and stress.</p>
      </header>
      <main id="predict">
        <PredictionForm formRef={formRef} values={values} loading={loading} onSubmit={predict}
          set={(name, value) => setValues((v) => ({ ...v, [name]: value }))} />
        <ResultCard {...result} error={error} loading={loading} onReset={reset} />
      </main>
      <Footer />
    </>
  );
}
