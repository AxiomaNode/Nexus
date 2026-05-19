import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function ProtectedRoute({ children }) {
  const user = useAuthStore((s) => s.user);
  const ready = useAuthStore((s) => s.ready);

  if (!ready) {
    return <div className="boot">Loading Nexus...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}