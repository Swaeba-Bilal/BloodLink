import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function AdminApplications() {
  const [donors, setDonors] = useState([]);

  async function load() {
    setDonors(await api("/admin/donors?status=pending", { admin: true }));
  }
  useEffect(() => { load(); }, []);

  async function decide(id, status) {
    let rejectionReason = "";
    if (status === "rejected") {
      rejectionReason = prompt("Reason for rejection (optional):") || "";
    }
    await api(`/admin/donors/${id}/status`, { method: "PATCH", body: { status, rejectionReason }, admin: true });
    load();
  }

  if (donors.length === 0) return <p>No pending applications.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Name</th><th>Phone</th><th>Blood</th><th>City</th><th>Age</th><th>Weight</th><th>Last donated</th><th>Checks</th><th></th></tr>
        </thead>
        <tbody>
          {donors.map((d) => (
            <tr key={d._id}>
              <td>{d.name}</td><td>{d.phone}</td><td>{d.bloodType}</td><td>{d.city}</td>
              <td>{d.age}</td><td>{d.weight} kg</td>
              <td>{d.lastDonationDate ? new Date(d.lastDonationDate).toLocaleDateString() : "Never"}</td>
              <td>
                {d.warnings.length === 0
                  ? <span className="tag tag-ok">All good</span>
                  : d.warnings.map((w) => <span key={w} className="tag tag-no">{w}</span>)}
                {d.illnessNote && <small>Note: {d.illnessNote}</small>}
              </td>
              <td>
                <button className="btn small" onClick={() => decide(d._id, "approved")}>Approve</button>{" "}
                <button className="btn small out" onClick={() => decide(d._id, "rejected")}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
