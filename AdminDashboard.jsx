
import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/dashboard/summary")
      .then(({ data }) => setSummary(data))
      .catch(err => setError(
        err.response?.data?.message || "Dashboard error"
      ));
  }, []);

  return (
    <main className="container">
      <h1>Admin Dashboard</h1>

      {error && <p className="error">{error}</p>}

      {summary && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Products</h3>
            <h2>{summary.products}</h2>
          </div>

          <div className="stat-card">
            <h3>Orders</h3>
            <h2>{summary.orders}</h2>
          </div>

          <div className="stat-card">
            <h3>Customers</h3>
            <h2>{summary.customers}</h2>
          </div>

          <div className="stat-card">
            <h3>Revenue</h3>
            <h2>₹{summary.revenue}</h2>
          </div>
        </div>
      )}
    </main>
  );
}
