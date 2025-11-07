import { useContext } from "react";
import { Context } from "../App";
import { Link } from "react-router-dom";

import { useEffect, useState } from "react";

export default function Dashboard({ token }) {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const contextData = useContext(Context);

  async function fetchStates() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/states", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to fetch states");
      }

      const data = await res.json();
      setStates(data.data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch states");
    } finally {
      setLoading(false);
    }
  }
  async function fetchUser() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8000/getuser", {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Failed to fetch states");
      }

      const data = await res.json();
      contextData.setUserData(data.user_data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch states");
    } finally {
      setLoading(false);
    }
  }



  useEffect(() => {
    fetchStates();
  }, []);

  return (
    <div className="db-page">
      <header className="db-header">
        <h1>Nigerian States Dashboard</h1>
        <h2>Welcome back{" "}
          {contextData.userData?.userData.name || "user"}</h2>
        <p className="db-sub">
          Explore all states
          with capital, region, population, slogans, and landmarks.
        </p>
        <Link to="/login" className="logout-btn">Log Out</Link>
      </header>

      {loading && <p className="db-loading">Loading states...</p>}
      {error && <p className="db-error">{error}</p>}

      <main className="card-container">
        {states.map((s) => (
          <div className="db-card" key={s.name}>
            <div className="card-top">
              <h2 className="state-name">{s.name}</h2>
              <span className="state-region">{s.region}</span>
            </div>
            <div className="card-body">
              <p>
                <span>Capital:</span> {s.capital}
              </p>
              <p>
                <span>Slogan:</span> {s.slogan}
              </p>
              <p>
                <span>Population:</span>{" "}
                {Number(s.population).toLocaleString()}
              </p>
              <p>
                <span>Landmarks:</span> {s.landmarks}
              </p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
