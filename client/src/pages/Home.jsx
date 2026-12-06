import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { BLOOD_TYPES, CITIES, DONOR_GOAL, FULFILLED_GOAL } from "../constants.js";
import SearchStrip from "../components/SearchStrip.jsx";
import StatRing from "../components/StatRing.jsx";
import DonorCard from "../components/DonorCard.jsx";
import Compatibility from "../components/Compatibility.jsx";

export default function Home() {
  const [filters, setFilters] = useState({ bloodType: "", city: "" }); // the applied search
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ totalDonors: 0, requestsFulfilled: 0 });

  // Load the stats once
  useEffect(() => {
    api("/stats").then(setStats).catch(() => {});
  }, []);

  // Load the donors again every time the filters change
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.bloodType) params.set("bloodType", filters.bloodType);
    if (filters.city) params.set("city", filters.city);

    api("/donors?" + params.toString())
      .then(setDonors)
      .catch(() => setDonors([]))
      .finally(() => setLoading(false));
  }, [filters]);

  function search(newFilters) {
    setFilters(newFilters);
    document.getElementById("donors")?.scrollIntoView({ behavior: "smooth" });
  }

  const activeFilters = [filters.bloodType, filters.city].filter(Boolean).join(" - ");

  return (
    <>
      {/* HERO */}
      <section className="w hero">
        <div className="hero-text rise">
          <span className="tag tag-soft">Rahim Yar Khan - Sadikabad - Khanpur</span>
          <h1>Find a blood donor near you, fast.</h1>
          <p className="lead muted">Search by blood type and city. See who is available and contact them directly.</p>
          <div className="row">
            <a href="#donors" className="btn">Find a donor</a>
            <Link to="/emergency" className="btn out pulse">Emergency request</Link>
          </div>
        </div>
        <div className="hero-visual float">
          <svg viewBox="0 0 400 400" role="img" aria-label="Overlapping circles with blood types">
            <circle cx="170" cy="190" r="140" fill="var(--tint)" />
            <circle cx="250" cy="210" r="110" fill="var(--soft)" fillOpacity="0.7" />
            <circle cx="200" cy="120" r="64" fill="var(--ac)" />
            <text x="200" y="132" textAnchor="middle" className="svg-serif" fontSize="40" fill="#fff">O-</text>
            <circle cx="110" cy="280" r="42" fill="#fff" stroke="var(--soft)" strokeWidth="2" />
            <text x="110" y="292" textAnchor="middle" className="svg-serif" fontSize="28" fill="var(--ink)">A+</text>
            <circle cx="290" cy="300" r="36" fill="var(--mid)" />
            <text x="290" y="311" textAnchor="middle" className="svg-serif" fontSize="24" fill="#2B2224">B+</text>
          </svg>
        </div>
      </section>

      <SearchStrip value={filters} onSearch={search} />

      {/* STATS */}
      <section className="w stats">
        <StatRing value={stats.totalDonors} goal={DONOR_GOAL} label="Registered donors" color="var(--ac)" />
        <StatRing value={stats.requestsFulfilled} goal={FULFILLED_GOAL} label="Requests fulfilled" color="var(--mid)" />
        <StatRing value={CITIES.length} goal={CITIES.length} label="Cities covered" color="var(--ink)" />
      </section>

      {/* AVAILABLE DONORS */}
      <section id="donors" className="w section">
        <h2>Available donors</h2>
        <div className="row count-row">
          <span className="muted">
            {activeFilters ? `Showing ${activeFilters}: ` : "Showing everyone: "}
            {donors.length} donor{donors.length === 1 ? "" : "s"}
          </span>
          <button className="btn out small" onClick={() => setFilters({ bloodType: "", city: "" })}>Show all donors</button>
        </div>

        <div className="row chips">
          {["", ...BLOOD_TYPES].map((t) => (
            <button
              key={t || "all"}
              className={filters.bloodType === t ? "chip active" : "chip"}
              onClick={() => setFilters({ ...filters, bloodType: t })}
            >
              {t || "All"}
            </button>
          ))}
        </div>

        {loading && <p>Loading...</p>}
        {!loading && donors.length === 0 && (
          <div className="card">No donors match this search yet. Try another city, or send an emergency request.</div>
        )}
        <div className="grid">
          {donors.map((d) => <DonorCard key={d._id} donor={d} />)}
        </div>
      </section>

      {/* COMPATIBILITY */}
      <section id="compat" className="w section">
        <h2>Who can help whom?</h2>
        <p className="muted">Tap a blood type to see its matches.</p>
        <Compatibility />
      </section>

      {/* ABOUT */}
      <section id="about" className="w section about">
        <div>
          <h2>Why Blood Link exists</h2>
          <p className="muted">
            When someone needs blood urgently, the usual way is to post in WhatsApp communities and then call
            people one by one. It is slow, stressful, and messages get buried.
          </p>
          <p className="muted">
            Blood Link puts local donors in one place, sorted by blood type and city, so a family can find help
            in minutes. We are just launching, and our first donors are being registered now.
          </p>
        </div>
        <div className="about-cards">
          <div className="card"><h3>Our mission</h3><p className="muted">Make finding a blood donor quick, direct and organized for our local community.</p></div>
          <div className="card"><h3>Our vision</h3><p className="muted">A city where nobody has to search in panic for blood when a loved one needs it.</p></div>
        </div>
      </section>

      {/* EMERGENCY BANNER */}
      <section className="w banner-wrap">
        <div className="banner">
          <div>
            <h2>Need blood urgently?</h2>
            <p>Send an emergency request and our team is notified straight away.</p>
          </div>
          <Link to="/emergency" className="btn white">Send emergency request</Link>
        </div>
      </section>
    </>
  );
}
