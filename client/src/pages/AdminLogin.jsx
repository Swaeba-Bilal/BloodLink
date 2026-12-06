import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, setToken } from "../api.js";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await api("/admin/login", { method: "POST", body: { username, password } });
      setToken(data.token);
      navigate("/admin");
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="w page">
      <h1>Admin Login</h1>
      <form className="card form" onSubmit={handleSubmit}>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="btn" type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}
