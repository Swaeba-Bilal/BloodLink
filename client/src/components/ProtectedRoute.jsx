import { Navigate } from "react-router-dom";
import { getToken } from "../api.js";

// Sends the visitor to the login page if there is no admin token
export default function ProtectedRoute({ children }) {
  return getToken() ? children : <Navigate to="/admin/login" replace />;
}
