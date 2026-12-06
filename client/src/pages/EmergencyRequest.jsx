import { useState } from "react";
import { api } from "../api.js";
import { BLOOD_TYPES, CITIES } from "../constants.js";

const empty = { patientName: "", contactPhone: "", bloodType: "", bottles: 1, city: "", hospital: "" };

export default function EmergencyRequest() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setMessage("");
    try {
      const data = await api("/requests", { method: "POST", body: { ...form, bottles: Number(form.bottles) } });
      setMessage(data.message);
      setForm(empty);
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="w page">
      <h1>Emergency Blood Request</h1>
      <p>Fill this form and our team will be notified immediately.</p>
      <form className="card form" onSubmit={handleSubmit}>
        <input name="patientName" placeholder="Patient name" value={form.patientName} onChange={handleChange} required />
        <input name="contactPhone" placeholder="Your phone number" value={form.contactPhone} onChange={handleChange} required />
        <select name="bloodType" value={form.bloodType} onChange={handleChange} required>
          <option value="">Blood type needed</option>
          {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <input name="bottles" type="number" min="1" max="20" placeholder="Bottles needed" value={form.bottles} onChange={handleChange} required />
        <select name="city" value={form.city} onChange={handleChange} required>
          <option value="">City</option>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="hospital" placeholder="Hospital name" value={form.hospital} onChange={handleChange} required />
        <button className="btn" type="submit">Send request</button>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
