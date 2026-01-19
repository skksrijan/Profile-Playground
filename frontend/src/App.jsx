import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function loadData() {
      const profileRes = await axios.get(API + "/profile");
      const projectsRes = await axios.get(API + "/projects");
      setProfile(profileRes.data);
      setProjects(projectsRes.data);
    }
    loadData();
  }, []);

  async function handleSearch() {
    const res = await axios.get(API + "/search?q=" + query);
    setProjects(res.data);
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Candidate Profile Playground</h1>
      </header>

      <main className="container">
        {profile && (
          <section className="profile-card">
            <h2>{profile.name}</h2>
            <p>{profile.education}</p>
            <div className="links">
              <a href={profile.github} target="_blank">GitHub</a>
              <a href={profile.linkedin} target="_blank">LinkedIn</a>
            </div>
          </section>
        )}

        <section className="search-section">
          <h3>Search Projects by Skill</h3>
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

        <section className="projects">
          {projects.map((p) => (
            <div key={p.id} className="project-card">
              <h4>{p.title}</h4>
              <p>{p.description}</p>
              {p.link && (
                <a href={p.link} target="_blank" className="project-link">
                  View Project →
                </a>
              )}
            </div>
          ))}
        </section>
      </main>

      <footer className="footer">
        Built by Srijan Kumar
      </footer>
    </div>
  );
}

export default App;
