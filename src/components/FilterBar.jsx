// components/FilterBar.jsx
// Search input + category filter pill buttons.
// Accepts: searchQuery, onSearch, categories, activeCategory, onCategoryChange

import React, { useRef } from "react";
import '../styles/FilterBar.css'

const styles = {
  input: {
    width: "100%",
    background: "#111",
    border: "1px solid #1e1e1e",
    color: "#f0ebe3",
    padding: "10px 16px 10px 40px",
    borderRadius: "999px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    outline: "none",
    transition: "border-color 0.2s, background 0.2s",
  },
};

function SearchInput({ value, onChange }) {
  const [focused, setFocused] = React.useState(false);
  const inputRef = useRef(null);

  return (
    <div className="searchWrap">
      <span className="searchIcon" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search projects, clients, tags…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label="Search projects"
        style={{
          ...styles.input,
          borderColor: focused ? "#e8ff5a" : "#1e1e1e",
          background: focused ? "#141414" : "#111",
        }}
      />
    </div>
  );
}

function CategoryPill({ label, active, onClick }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-pressed={active}
      style={{
        background: active ? "#e8ff5a" : hovered ? "#1a1a1a" : "#0e0e0e",
        border: `1px solid ${active ? "#e8ff5a" : hovered ? "#333" : "#1e1e1e"}`,
        color: active ? "#090909" : hovered ? "#f0ebe3" : "#555",
        padding: "7px 18px",
        borderRadius: "999px",
        cursor: "pointer",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: active ? 600 : 400,
        fontSize: "0.8rem",
        transition: "all 0.18s ease",
        whiteSpace: "nowrap",
        letterSpacing: active ? "0.02em" : "0",
      }}
    >
      {label}
    </button>
  );
}

export default function FilterBar({
  searchQuery,
  onSearch,
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="bar" role="search">
      <SearchInput value={searchQuery} onChange={onSearch} />
      <div className="pillsRow" role="group" aria-label="Filter by category">
        {categories.map((cat) => (
          <CategoryPill
            key={cat}
            label={cat}
            active={activeCategory === cat}
            onClick={() => onCategoryChange(cat)}
          />
        ))}
      </div>
    </div>
  );
}
