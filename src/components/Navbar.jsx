// components/Navbar.jsx
// Top navigation bar with logo and "Add Project" CTA.

import React from "react";
import '../styles/Navbar.css'

const styles = {
  addBtn: {
    background: "#e8ff5a",
    border: "none",
    color: "#090909",
    padding: "9px 22px",
    borderRadius: "999px",
    cursor: "pointer",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.83rem",
    letterSpacing: "0.02em",
    transition: "all 0.2s ease",
    whiteSpace: "nowrap",
  },
};

export default function Navbar({ onAddClick }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <nav className="nav">
      <div>
        <div className="logo">
          Fold<span className="logoAccent">.</span>
        </div>
        <div className="logoSub">Creative Studio</div>
      </div>
      <div className="actions">
        <button
          style={{
            ...styles.addBtn,
            background: hovered ? "#f5ff80" : "#e8ff5a",
            transform: hovered ? "translateY(-1px)" : "none",
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={onAddClick}
          aria-label="Add a new project"
        >
          + Add Project
        </button>
      </div>
    </nav>
  );
}
