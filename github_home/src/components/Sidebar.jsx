import { useState } from "react";
import Icon from "./Icon";

export default function Sidebar({ repos }) {
  const [showPin, setShowPin] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("Home");

  const visibleRepos = repos.filter((r) => r.toLowerCase().includes(query.toLowerCase()));

  return (
    <aside className="sidebar">
      {[["Home", "home"], ["Feed", "globe"]].map(([label, icon]) => (
        <button
          key={label}
          className={"nav-item" + (active === label ? " active" : "")}
          onClick={() => setActive(label)}
        >
          <Icon name={icon} /> {label}
        </button>
      ))}

      {showPin && (
        <div className="card pin-card">
          <div className="row">
            <strong>Pin your homepage</strong>
            <span className="badge blue">New</span>
          </div>
          <p>Choose whether github.com opens to Home or Feed. Select the pin next to either one.</p>
          <button className="btn" onClick={() => setShowPin(false)}>Got it</button>
        </div>
      )}

      <hr />

      <div className="row repo-header">
        <span>Top repositories</span>
        <button className="icon-btn plain" onClick={() => setShowSearch(!showSearch)} aria-label="Search repositories">
          <Icon name="search" />
        </button>
      </div>

      {showSearch && (
        <input
          className="repo-search"
          autoFocus
          placeholder="Find a repository..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      )}

      {visibleRepos.map((repo) => (
        <a key={repo} href={`https://github.com/${repo}`} className="repo">
          <span className="repo-icon" />
          {repo}
        </a>
      ))}
      {visibleRepos.length === 0 && <p>No repositories match.</p>}
    </aside>
  );
}
