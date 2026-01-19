import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://profile-playground.onrender.com";

function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        // Increased timeout to handle Render cold start
        const profileRes = await axios.get(API + "/profile", { timeout: 20000 });
        const projectsRes = await axios.get(API + "/projects", { timeout: 20000 });

        setProfile(profileRes.data);
        setProjects(projectsRes.data);
      } catch (err) {
        console.error("Error connecting to backend:", err);
        setError("Backend is waking up... Please wait a few seconds and refresh.");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  async function handleSearch() {
    try {
      const res = await axios.get(API + "/search?q=" + query, { timeout: 20000 });
      setProjects(res.data);
    } catch (err) {
      setError("Search failed. Backend might be waking up, please try again.");
    }
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Candidate Profile Playground</h1>
      </header>

      <main className="container">

        {loading && (
          <p style={{ textAlign: "center", fontSize: "18px" }}>
            Loading... If this is the first visit, server may take 10–20 seconds to wake.
          </p>
        )}

        {error && (
          <p style={{ textAlign: "center", color: "red", fontSize: "16px" }}>
            {error}
          </p>
        )}

        {!loading && profile && (
          <section className="profile-card">
            <h2>{profile.name}</h2>
            <p>{profile.education}</p>
            <div className="links">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </section>
        )}

        {!loading && (
          <section className="search-section">
            <h3>Search Projects by Skill or Keyword</h3>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Type Python, React, ML..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button onClick={handleSearch}>Search</button>
            </div>
          </section>
        )}

        {!loading && (
          <section className="projects">
            {projects.map((p) => (
              <div key={p.id} className="project-card">
                <h4>{p.title}</h4>
                <p>{p.description}</p>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </section>
        )}

      </main>

      <footer className="footer">
        Built by Srijan Kumar
      </footer>
    </div>
  );
}

export default App;
