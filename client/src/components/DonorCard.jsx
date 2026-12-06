import { useState } from "react";
import { api } from "../api.js";

// Pakistani numbers like 0300 1234567 become 923001234567 for WhatsApp links
function toWhatsAppNumber(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? "92" + digits.slice(1) : digits;
}

export default function DonorCard({ donor }) {
  const [error, setError] = useState("");

  // The phone number is not in the list. We ask the server for it only when a button is clicked.
  async function contact(how) {
    setError("");
    try {
      const { phone } = await api(`/donors/${donor._id}/contact`);
      window.location.href = how === "call" ? "tel:" + phone : "https://wa.me/" + toWhatsAppNumber(phone);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card donor-card">
      <div className="donor-top">
        <div className="avatar serif">{donor.bloodType}</div>
        <div>
          <h3>{donor.name}</h3>
          <div className="muted">{donor.city}</div>
        </div>
      </div>

      <div className="tags">
        {donor.available
          ? <span className="tag tag-ok">Available</span>
          : <span className="tag tag-wait">
              Available again {donor.availableFrom ? new Date(donor.availableFrom).toLocaleDateString() : "soon"}
            </span>}
        <span className="tag tag-verified">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 7.5l3 3L12 3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Verified by admin
        </span>
      </div>

      <div className="card-buttons">
        <button className="btn" onClick={() => contact("call")}>Call</button>
        <button className="btn wa" onClick={() => contact("whatsapp")}>WhatsApp</button>
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
