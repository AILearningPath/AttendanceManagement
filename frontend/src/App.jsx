import { useEffect, useState } from "react";
import { api, getToken, setToken } from "./api";
import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import Footer from "./components/Footer";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(getToken()));

  // Restore the session if a token is already saved
  useEffect(() => {
    if (!getToken()) return;
    api
      .me()
      .then(setUser)
      .catch(() => setToken(null))
      .finally(() => setLoading(false));
  }, []);

  // api.js fires this when the server says the session is no longer valid
  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, []);

  async function logout() {
    try {
      await api.logout();
    } catch {
      /* log out locally even if the server call fails */
    }
    setToken(null);
    setUser(null);
  }

  if (loading) return <p className="page-note">Loading…</p>;
  if (!user)
    return (
      <div className="app-container">
        <Login onLogin={setUser} />
        <Footer />
      </div>
    );

  return (
    <div className="app app-container">
      <header className="topbar">
        <h1>Attendance</h1>
        <div className="who">
          <span>{user.name}</span>
          <span className="role-tag">{user.role}</span>
          <button className="btn ghost icon-btn" onClick={logout} title="Log out" aria-label="Log out">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </header>
      <main className="content">
        {user.role === "manager" ? <ManagerDashboard /> : <EmployeeDashboard />}
      </main>
      <Footer />
    </div>
  );
}
