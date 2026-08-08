import { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="search-bar">
        <input
          type="text"
          placeholder="What do you want to read?"
        />
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "show" : ""}`}>
        <NavLink to="/" end>
          All
        </NavLink>

        <NavLink to="/full-stack">
          Full Stack Development
        </NavLink>

        <NavLink to="/data-science">
          Data Science
        </NavLink>

        <NavLink to="/cyber-security">
          Cyber Security
        </NavLink>

        <NavLink to="/ai">
          AI
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;