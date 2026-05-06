// components/Toast.jsx
// Lightweight toast notification that auto-dismisses.
// Usage: <Toast message="..." show={bool} />

import React, { useEffect, useState } from "react";

const styles = {
  toast: {
    position: "fixed",
    bottom: "2rem",
    left: "50%",
    transform: "translateX(-50%) translateY(16px)",
    background: "#e8ff5a",
    color: "#090909",
    padding: "10px 22px",
    borderRadius: "999px",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.83rem",
    letterSpacing: "0.02em",
    zIndex: 999,
    pointerEvents: "none",
    transition: "all 0.28s ease",
    whiteSpace: "nowrap",
  },
  visible: {
    opacity: 1,
    transform: "translateX(-50%) translateY(0)",
  },
  hidden: {
    opacity: 0,
    transform: "translateX(-50%) translateY(16px)",
  },
};

export default function Toast({ message, show }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        ...styles.toast,
        ...(show ? styles.visible : styles.hidden),
      }}
    >
      {message}
    </div>
  );
}

// Hook for managing toast state
export function useToast() {
  const [toast, setToast] = useState({ message: "", show: false });
  const timerRef = React.useRef(null);

  function showToast(message, duration = 2400) {
    clearTimeout(timerRef.current);
    setToast({ message, show: true });
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, duration);
  }

  useEffect(() => () => clearTimeout(timerRef.current), []);

  return { toast, showToast };
}
