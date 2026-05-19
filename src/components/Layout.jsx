import { NavLink, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useTrackerStore } from "../store/trackerStore";
import { getTodayCommitments } from "../data/schedule";

export default function Layout() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const preview = useAuthStore((s) => s.preview);
  const loadAll = useTrackerStore((s) => s.loadAll);
  const loading = useTrackerStore((s) => s.loading);
  const error = useTrackerStore((s) => s.error);
  const commitments = getTodayCommitments();

  useEffect(() => {
    if (user?.uid) loadAll(user.uid);
  }, [user, loadAll]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <h1>Nexus</h1>
          <p>Personal tracker for school, training, Axioma, and discipline.</p>
        </div>

        <nav>
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/morning">Morning</NavLink>
          <NavLink to="/evening">Evening</NavLink>
          <NavLink to="/axioma">Axioma</NavLink>
          <NavLink to="/muay-thai">Muay Thai</NavLink>
          <NavLink to="/rules">Rules</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>

        <div className="sidebar-panel">
          <p className="eyebrow">Today fixed</p>
          {commitments.map((item) => (
            <div key={item.label} className="mini-row">
              <span>{item.label}</span>
              <strong>{item.time}</strong>
            </div>
          ))}
        </div>

        <button className="ghost" onClick={logout}>Sign out</button>
      </aside>

      <main className="main">
        {preview ? (
          <div className="notice">Preview mode: changes stay in memory until Firebase env vars are configured.</div>
        ) : null}
        {loading ? <div className="notice">Syncing tracker data...</div> : null}
        {error ? <div className="notice danger">{error}</div> : null}
        <Outlet />
      </main>
    </div>
  );
}
