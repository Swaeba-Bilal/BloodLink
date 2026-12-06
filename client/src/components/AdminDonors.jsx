import { useEffect, useState } from "react";
import { api } from "../api.js";
import { BLOOD_TYPES, CITIES } from "../constants.js";

const emptyDonor = { name: "", phone: "", bloodType: "", city: "", age: "", weight: "" };

export default function AdminDonors() {
  const [donors, setDonors] = useState([]);
  const [bloodType, setBloodType] = useState("");
  const [city, setCity] = useState("");
  const [form, setForm] = useState(emptyDonor);
  const [error, setError] = useState("");

  async function load() {
    const params = new URLSearchParams({ status: "approved" });
    if (bloodType) params.set("bloodType", bloodType);
    if (city) params.set("city", city);
    setDonors(await api("/admin/donors?" + params.toString(), { admin: true }));
  }
  useEffect(() => { load(); }, [bloodType, city]);

  async function toggleAvailability(d) {
    await api(`/admin/donors/${d._id}/availability`, { method: "PATCH", body: { isAvailable: !d.isAvailable }, admin: true });
    load();
  }

  // Admin uses this when a donor says "I donated today"
  async function markDonatedToday(d) {
    await api(`/admin/donors/${d._id}/availability`, {
      method: "PATCH", body: { lastDonationDate: new Date().toISOString() }, admin: true
    });
    load();
  }

  async function remove(id) {
    if (!confirm("Delete this donor?")) return;
    await api("/admin/donors/" + id, { method: "DELETE", admin: true });
    load();
  }

  async function addDonor(e) {
    e.preventDefault();
    setError("");
    try {
      await api("/admin/donors", {
        method: "POST", admin: true,
        body: { ...form, age: Number(form.age), weight: Number(form.weight) }
      });
      setForm(emptyDonor);
      load();
    } catch (err) { setError(err.message); }
  }

  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  return (
    <>
      <form className="card form-row" onSubmit={addDonor}>
        <strong>Add donor</strong>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
        <select name="bloodType" value={form.bloodType} onChange={handleChange} required>
          <option value="">Blood</option>{BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select name="city" value={form.city} onChange={handleChange} required>
          <option value="">City</option>{CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
        <input name="weight" type="number" placeholder="Kg" value={form.weight} onChange={handleChange} required />
        <button className="btn small" type="submit">Add</button>
        {error && <span className="error">{error}</span>}
      </form>

      <div className="filters">
        <select value={bloodType} onChange={(e) => setBloodType(e.target.value)}>
          <option value="">All blood types</option>{BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
        </select>
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">All cities</option>{CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Phone</th><th>Blood</th><th>City</th><th>Availability</th><th></th></tr></thead>
          <tbody>
            {donors.map((d) => (
              <tr key={d._id}>
                <td>{d.name}</td><td>{d.phone}</td><td>{d.bloodType}</td><td>{d.city}</td>
                <td>
                  {d.available ? <span className="tag tag-ok">Available</span>
                    : <span className="tag tag-no">Not available{d.availableFrom && " until " + new Date(d.availableFrom).toLocaleDateString()}</span>}
                </td>
                <td>
                  <button className="btn small" onClick={() => toggleAvailability(d)}>
                    {d.isAvailable ? "Set unavailable" : "Set available"}
                  </button>{" "}
                  <button className="btn small out" onClick={() => markDonatedToday(d)}>Donated today</button>{" "}
                  <button className="btn small out" onClick={() => remove(d._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
