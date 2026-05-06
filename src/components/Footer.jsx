// components/Footer.jsx
// Simple site footer with logo and copyright.

import React from "react";
import '../styles/Footer.css'


export default function Footer() {
  return (
    <footer className="footer">
      <div className="logo">
        Fold<span className="logoAccent">.</span>
      </div>
      <div className="tagline">Built with intention.</div>
      <div className="copy">
        © {new Date().getFullYear()} Fold Studio — All rights reserved.
      </div>
    </footer>
  );
}
