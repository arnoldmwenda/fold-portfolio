// components/ProjectDetailModal.jsx
// Full-detail view of a project shown in a modal.
// Props: project, isOpen, onClose

import React, { useState } from "react";
import Modal from "./Modal";
import { PALETTE_GRADIENTS } from "../utils/projects";
import '../styles/ProjectDetailModal.css'

const s = {
  closeBtn: {
    background: "transparent",
    border: "1px solid #1e1e1e",
    color: "#444",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.18s",
    flexShrink: 0,
  },
  thumbPlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 800,
    fontSize: "3rem",
    letterSpacing: "-0.04em",
    color: "rgba(255,255,255,0.12)",
  },
};

export default function ProjectDetailModal({ project, isOpen, onClose }) {
  const [imgError, setImgError] = useState(false);
  const [closeBtnHovered, setCloseBtnHovered] = useState(false);

  if (!project) return null;

  const gradient = PALETTE_GRADIENTS[project.pal ?? 0];
  const initials = project.title.slice(0, 2).toUpperCase();

  const metaItems = [
    project.client && { label: "Client", value: project.client },
    project.year && { label: "Year", value: project.year },
    project.category && { label: "Type", value: project.category },
  ].filter(Boolean);

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel={`Project: ${project.title}`} maxWidth="560px">
      {/* Close */}
      <div className="closeRow">
        <button
          style={{
            ...s.closeBtn,
            background: closeBtnHovered ? "#1a1a1a" : "transparent",
            color: closeBtnHovered ? "#f0ebe3" : "#444",
          }}
          onMouseEnter={() => setCloseBtnHovered(true)}
          onMouseLeave={() => setCloseBtnHovered(false)}
          onClick={onClose}
          aria-label="Close"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Thumbnail */}
      <div className="thumb">
        {project.img && !imgError ? (
          <img
            src={project.img}
            alt={project.title}
            className="thumbImg"
            onError={() => setImgError(true)}
          />
        ) : (
          <div style={{ ...s.thumbPlaceholder, background: gradient }}>
            {initials}
          </div>
        )}
      </div>

      {/* Content */}
      {project.category && <div className="categoryLabel">{project.category}</div>}
      <h2 className="title">{project.title}</h2>
      {project.desc && <p className="desc">{project.desc}</p>}

      {/* Meta grid */}
      {metaItems.length > 0 && (
        <div className="metaGrid">
          {metaItems.map((item) => (
            <div key={item.label} className="metaCell">
              <div className="metaCellLabel">{item.label}</div>
              <div className="metaCellVal">{item.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      {(project.tags || []).length > 0 && (
        <div className="tagsRow">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}
    </Modal>
  );
}
