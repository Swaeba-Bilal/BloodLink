import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  async function load() {
    setRequests(await api("/admin/requests", { admin: true }));
  }
  useEffect(() => { load(); }, []);

  async function setStatus(id, status) {
    await api("/admin/requests/" + id, { method: "PATCH", body: { status }, admin: true });
    load();
  }

  if (requests.length === 0) return <p>No requests yet.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Patient</th><th>Phone</th><th>Blood</th><th>Bottles</th><th>City</th><th>Hospital</th><th>Status</th><th></th></tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r._id} className={r.status === "pending" ? "row-new" : ""}>
              <td>{r.patientName}</td><td>{r.contactPhone}</td><td>{r.bloodType}</td>
              <td>{r.bottles}</td><td>{r.city}</td><td>{r.hospital}</td><td>{r.status}</td>
              <td>
                {r.status === "pending"
                  ? <button className="btn small" onClick={() => setStatus(r._id, "fulfilled")}>Mark fulfilled</button>
                  : <button className="btn small out" onClick={() => setStatus(r._id, "pending")}>Reopen</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
