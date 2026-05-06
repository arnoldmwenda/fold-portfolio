// components/Modal.jsx
// Reusable modal overlay with close-on-backdrop and escape-key support.
// Props: isOpen, onClose, children, ariaLabel, maxWidth

import React, { useEffect, useRef } from "react";

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.8)",
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
    zIndex: 200,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.5rem",
    transition: "opacity 0.22s ease",
  },
  panel: {
    background: "#111",
    border: "1px solid #1e1e1e",
    borderRadius: "20px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "2rem",
    transition: "transform 0.25s ease, opacity 0.22s ease",
    position: "relative",
  },
};

export default function Modal({
  isOpen,
  onClose,
  children,
  ariaLabel,
  maxWidth = "520px",
}) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    // Lock body scroll
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose();
  }

  if (!isOpen) return null;

  return (
    <div
      style={{ ...styles.overlay, opacity: isOpen ? 1 : 0 }}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
    >
      <div
        ref={panelRef}
        style={{
          ...styles.panel,
          maxWidth,
          transform: isOpen ? "translateY(0)" : "translateY(24px)",
          opacity: isOpen ? 1 : 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}
