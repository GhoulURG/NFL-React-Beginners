
import { useEffect, useState } from "react";
import { getProtectedData } from "../services/api";

function ProtectedDashboard({ token, user, onLogout }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");
        setDashboardData(null);

        const data = await getProtectedData(token);

        if (active) {
          setDashboardData(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load your dashboard.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <section className="dashboard-section">
      <h2>Protected NFL Learning Dashboard</h2>

      <p>
        Welcome, {user?.username || user?.email || "Student"}!
      </p>

      {loading && (
        <p>Loading your protected dashboard...</p>
      )}

      {error && (
        <div className="dashboard-error" role="alert">
          <h3>Unable to Access Dashboard</h3>
          <p>{error}</p>

          {error.includes("401") && (
            <p>
              Your session may have expired. Please log in again.
            </p>
          )}

          {error.includes("403") && (
            <p>
              Your account does not have permission to access this resource.
            </p>
          )}

          <button type="button" onClick={onLogout}>
            Log Out
          </button>
        </div>
      )}

      {dashboardData && !error && (
        <div className="dashboard-content">
          <h3>{dashboardData.message}</h3>

          <p>{dashboardData.content}</p>

          <p>
            <strong>Account role:</strong>{" "}
            {dashboardData.user?.role || "user"}
          </p>

          <button type="button" onClick={onLogout}>
            Log Out
          </button>
        </div>
      )}
    </section>
  );
}

export default ProtectedDashboard;
