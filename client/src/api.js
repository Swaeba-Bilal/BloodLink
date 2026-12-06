// One place for all calls to the backend
const BASE = import.meta.env.VITE_API_URL || "/api";

export function getToken() { return localStorage.getItem("adminToken"); }
export function setToken(t) { localStorage.setItem("adminToken", t); }
export function clearToken() { localStorage.removeItem("adminToken"); }

export async function api(path, { method = "GET", body, admin = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (admin) headers.Authorization = "Bearer " + getToken();

  const res = await fetch(BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
