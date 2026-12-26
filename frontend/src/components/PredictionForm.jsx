import { SECTIONS, FIELDS } from "../config/options.js";

const DAY = [["Sleep_Hours_Per_Night", "Sleep", "#6c7bd9"], ["Study_Hours", "Study", "#4c9a78"], ["Avg_Daily_Usage_Hours", "Screen", "#d9534f"], ["Physical_Activity_Hours", "Activity", "#e3b341"]];

function Control({ field, value = "", set }) {
  const { name, type, options, label, ...limits } = field;
  const common = { id: name, name, value, onChange: (e) => set(name, e.target.value) };
  if (type === "select") return (
    <select {...common} required><option value="" disabled>Select</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
  );
  if (type === "suggest") return (
    <><input {...common} list="countries" required /><datalist id="countries">{options.map((o) => <option key={o} value={o} />)}</datalist></>
  );
  if (type === "buttons") return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => <button type="button" key={o} aria-pressed={value === o} onClick={() => set(name, o)}>{o}</button>)}
    </div>
  );
  return <input {...common} {...limits} type={type} required />;
}

export default function PredictionForm({ formRef, values, loading, set, onSubmit }) {
  const done = FIELDS.filter((f) => (values[f.name] ?? "") !== "").length;
  const used = DAY.reduce((sum, [key]) => sum + Number(values[key] || 0), 0);

  return (
    <form ref={formRef} className="panel" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <progress max={FIELDS.length} value={done} aria-label="Fields completed" />
      <p className="hint">{done} of {FIELDS.length} fields filled</p>
      {SECTIONS.map((s, i) => (
        <fieldset key={s.title}>
          <legend><span>0{i + 1}</span> {s.title}</legend>
          <div className="grid">
            {s.fields.map((f) => (
              <div key={f.name} className={f.type === "buttons" ? "field wide" : "field"}>
                <label htmlFor={f.name}>{f.label}{f.type === "range" && <b>{values[f.name]} h</b>}</label>
                <Control field={f} value={values[f.name]} set={set} />
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      <p className="day-title">Your 24 hours</p>
      <div className="day">
        {DAY.map(([key, label, color]) => <i key={key} title={label} style={{ width: `${(Number(values[key]) / Math.max(24, used)) * 100}%`, background: color }} />)}
      </div>
      <p className="hint">{DAY.map(([key, label, color]) => <span key={key} style={{ color }}>● {label} </span>)}
        {used > 24 ? `These add up to ${used} h, more than one day.` : `${24 - used} h for everything else.`}</p>
      <button className="submit" disabled={loading || done < FIELDS.length}>{loading ? "Reading the signal…" : "Read my signal"}</button>
    </form>
  );
}
