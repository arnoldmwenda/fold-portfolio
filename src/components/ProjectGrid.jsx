// components/ProjectCard.jsx
// Individual project card with thumbnail, metadata, tags, and delete button.
// Props: project, onCardClick, onDelete

import React, { useState } from "react";
import { PALETTE_GRADIENTS } from "../utils/projects";
import '../styles/ProjectGrid.css'

const styles = {
  card: {
    background: "#111",
    border: "1px solid #1a1a1a",
    borderRadius: "14px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.22s ease",
    display: "flex",
    flexDirection: "column",
    position: "relative",
    animation: "cardIn 0.4s ease both",
  },
  cardHover: {
    border: "1px solid #2a2a2a",
    background: "#161616",
    transform: "translateY(-4px)",
  },
  thumbImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.35s ease",
    display: "block",
  },
  thumbImgHover: {
    transform: "scale(1.05)",
  },
  thumbPlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "2.2rem",
    letterSpacing: "-0.04em",
    color: "rgba(255,255,255,0.1)",
  },
  deleteBtn: {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "rgba(9,9,9,0.88)",
    border: "1px solid #2a2a2a",
    color: "#444",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
    transition: "all 0.18s ease",
  },
};

export default function ProjectCard({ project, onCardClick, onDelete, index }) {
  const [hovered, setHovered] = useState(false);
  const [deleteBtnHovered, setDeleteBtnHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const gradient = PALETTE_GRADIENTS[project.pal ?? index % 8];
  const initials = project.title.slice(0, 2).toUpperCase();
  const descShort =
    (project.desc || "").length > 95
      ? project.desc.slice(0, 95) + "…"
      : project.desc;

  function handleDelete(e) {
    e.stopPropagation();
    if (window.confirm(`Remove "${project.title}"?`)) {
      onDelete(project.id);
    }
  }

  return (
    <>
      <style>{`
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <article
        style={{
          ...styles.card,
          ...(hovered ? styles.cardHover : {}),
          animationDelay: `${(index % 9) * 0.05}s`,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => onCardClick(project)}
        tabIndex={0}
        role="button"
        aria-label={`View project: ${project.title}`}
        onKeyDown={(e) => e.key === "Enter" && onCardClick(project)}
      >
        {/* Thumbnail */}
        <div className="thumb">
          {project.img && !imgError ? (
            <img
              src={project.img}
              alt={project.title}
              loading="lazy"
              style={{
                ...styles.thumbImg,
                ...(hovered ? styles.thumbImgHover : {}),
              }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div
              style={{
                ...styles.thumbPlaceholder,
                background: gradient,
              }}
            >
              {initials}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="body">
          <div className="metaRow">
            <span className="year">{project.year}</span>
            {project.category && (
              <span className="badge">{project.category}</span>
            )}
          </div>
          <h2 className="title">{project.title}</h2>
          {descShort && <p className="desc">{descShort}</p>}
          {(project.tags || []).length > 0 && (
            <div className="tagsRow">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Delete Button */}
        <button
          style={{
            ...styles.deleteBtn,
            opacity: hovered ? 1 : 0,
            background: deleteBtnHovered
              ? "#cc2222"
              : "rgba(9,9,9,0.88)",
            color: deleteBtnHovered ? "#fff" : "#444",
            borderColor: deleteBtnHovered ? "#cc2222" : "#2a2a2a",
          }}
          onMouseEnter={() => setDeleteBtnHovered(true)}
          onMouseLeave={() => setDeleteBtnHovered(false)}
          onClick={handleDelete}
          aria-label={`Delete project ${project.title}`}
          tabIndex={hovered ? 0 : -1}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </article>
    </>
  );
}
