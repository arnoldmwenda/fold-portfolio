// components/Hero.jsx
// Landing page hero with headline, sub-copy, and animated stats row.

import React, { useEffect, useState } from "react";
import '../styles/Hero.css'

function AnimatedNumber({ target, duration = 1200 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    let start = null;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // easeOutExpo
      const eased =
        progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);

  return <>{display}</>;
}

const styles = {
  statItem: {
    flex: "1",
    minWidth: "120px",
    paddingRight: "2rem",
    borderRight: "1px solid #1e1e1e",
    marginRight: "2rem",
    paddingBottom: "1rem",
  },
  statItemLast: {
    borderRight: "none",
    paddingRight: 0,
    marginRight: 0,
  },
};

const STATS = [
  { label: "Projects", valueKey: "projects" },
  { label: "Years active", value: 6, suffix: "+" },
  { label: "Clients", value: 40, suffix: "+" },
  { label: "Awards", value: 12 },
];

export default function Hero({ projectCount }) {
  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-animate { animation: fadeUp 0.7s ease forwards; }
        .hero-animate-delay1 { animation: fadeUp 0.7s 0.1s ease both; }
        .hero-animate-delay2 { animation: fadeUp 0.7s 0.2s ease both; }
        .hero-animate-delay3 { animation: fadeUp 0.7s 0.35s ease both; }
      `}</style>
      <section className="hero">
        <div  className="kicker">
          <span className="dot"/>
          Est. 2019 — Nairobi & London
        </div>
        <h1  className="title">
          We build things
          <br />
          worth{" "}
          <em className="titleItalic">noticing.</em>
        </h1>
        <p  className="sub">
          Brand identities, digital experiences, and campaigns crafted
          for brands that want to leave a permanent mark on culture.
        </p>
        <div className="statsRow">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={
                i === STATS.length - 1
                  ? { ...styles.statItem, ...styles.statItemLast }
                  : styles.statItem
              }
            >
              <div className="statNum">
                {stat.valueKey === "projects" ? (
                  <AnimatedNumber target={projectCount} />
                ) : (
                  <AnimatedNumber target={stat.value} />
                )}
                {stat.suffix || ""}
              </div>
              <div className="statLabel">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
