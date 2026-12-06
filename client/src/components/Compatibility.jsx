import { useState } from "react";
import { BLOOD_TYPES } from "../constants.js";

// For each blood type: which types it can receive from
const RECEIVE = {
  "A+": ["A+", "A-", "O+", "O-"], "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"], "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"], "O-": ["O-"]
};

export default function Compatibility() {
  const [selected, setSelected] = useState("O-");
  const [mode, setMode] = useState("give"); // "give" = can donate to, "receive" = can receive from

  const matches = mode === "give"
    ? BLOOD_TYPES.filter((t) => RECEIVE[t].includes(selected))
    : RECEIVE[selected];

  const list = matches.length === 8 ? "all 8 blood types" : matches.join(", ");

  function circleClass(type) {
    if (type === selected) return "bt selected";
    return matches.includes(type) ? "bt match" : "bt";
  }

  return (
    <>
      <div className="row">
        <button className={mode === "give" ? "mode active" : "mode"} onClick={() => setMode("give")}>Can donate to</button>
        <button className={mode === "receive" ? "mode active" : "mode"} onClick={() => setMode("receive")}>Can receive from</button>
      </div>
      <div className="row circles">
        {BLOOD_TYPES.map((t) => (
          <button key={t} className={circleClass(t)} onClick={() => setSelected(t)}>{t}</button>
        ))}
      </div>
      <div className="card tint-card">
        <div className="serif big">{selected} {mode === "give" ? "can donate to" : "can receive from"} {list}</div>
        <p className="muted small-text">Colored circles are the matches. Doctors confirm the final match.</p>
      </div>
    </>
  );
}
