import { useState } from "react";
import { api } from "../api.js";
import { BLOOD_TYPES, CITIES } from "../constants.js";

const empty = {
  name: "", phone: "", bloodType: "", city: "", age: "", weight: "",
  recentIllness: "no", illnessNote: "", lastDonationDate: "", consent: false
};

export default function BecomeDonor() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // One handler for all inputs: uses the input's "name" attribute
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(""); setMessage("");
    try {
      const data = await api("/donors", {
        method: "POST",
        body: { ...form, age: Number(form.age), weight: Number(form.weight), recentIllness: form.recentIllness === "yes" }
      });
      setMessage(data.message);
      setForm(empty);
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="w page">
      <h1>Become a Donor</h1>
      <p>Your application will be reviewed by our admin before it appears on the website.</p>
      <form className="card form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} required />
        <select name="bloodType" value={form.bloodType} onChange={handleChange} required>
          <option value="">Blood type</option>
          {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select name="city" value={form.city} onChange={handleChange} required>
          <option value="">City</option>
          {CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <input name="weight" type="number" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} required />

        <label>Any recent illness?</label>
        <select name="recentIllness" value={form.recentIllness} onChange={handleChange}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
        {form.recentIllness === "yes" && (
          <input name="illnessNote" placeholder="Tell us briefly" value={form.illnessNote} onChange={handleChange} />
        )}

        <label>When did you last donate blood?</label>
        <input name="lastDonationDate" type="date" value={form.lastDonationDate} onChange={handleChange} />
        <small>Leave empty if you have never donated.</small>

        <label className="check">
          <input name="consent" type="checkbox" checked={form.consent} onChange={handleChange} />
          I agree that my name, city, blood type and phone number can be shown to people who need blood.
        </label>

        <button className="btn" type="submit">Submit application</button>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
