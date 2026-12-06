import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearToken } from "../api.js";
import AdminApplications from "../components/AdminApplications.jsx";
import AdminDonors from "../components/AdminDonors.jsx";
import AdminRequests from "../components/AdminRequests.jsx";

export default function AdminDashboard() {
  const [tab, setTab] = useState("requests");
  const navigate = useNavigate();

  function logout() {
    clearToken();
    navigate("/admin/login");
  }

  return (
    <div className="w page">
      <div className="dash-head">
        <h1>Admin Dashboard</h1>
        <button className="btn out" onClick={logout}>Logout</button>
      </div>

      <div className="tabs">
        <button className={tab === "requests" ? "active" : ""} onClick={() => setTab("requests")}>Emergency Requests</button>
        <button className={tab === "applications" ? "active" : ""} onClick={() => setTab("applications")}>Applications</button>
        <button className={tab === "donors" ? "active" : ""} onClick={() => setTab("donors")}>Donors</button>
      </div>

      {tab === "requests" && <AdminRequests />}
      {tab === "applications" && <AdminApplications />}
      {tab === "donors" && <AdminDonors />}
    </div>
  );
}
