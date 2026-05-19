import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth, hasFirebaseConfig } from "./firebase";

import { useAuthStore } from "./store/authStore";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Morning from "./pages/Morning";
import Evening from "./pages/Evening";
import Axioma from "./pages/Axioma";
import MuayThai from "./pages/MuayThai";
import Rules from "./pages/Rules";
import Profile from "./pages/Profile";

export default function App() {
  const setUser = useAuthStore((s) => s.setUser);
  const setReady = useAuthStore((s) => s.setReady);
  const finishRedirectLogin = useAuthStore((s) => s.finishRedirectLogin);

  useEffect(() => {
    if (!hasFirebaseConfig || !auth) {
      setReady(true);
      return undefined;
    }

    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setReady(true);
    });

    finishRedirectLogin();

    return () => unsub();
  }, [setUser, setReady, finishRedirectLogin]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="morning" element={<Morning />} />
        <Route path="evening" element={<Evening />} />
        <Route path="axioma" element={<Axioma />} />
        <Route path="muay-thai" element={<MuayThai />} />
        <Route path="rules" element={<Rules />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
