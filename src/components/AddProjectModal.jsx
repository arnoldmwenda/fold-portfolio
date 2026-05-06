// components/AddProjectModal.jsx
// Modal form for creating a new project. Validates required fields before submit.
// Props: isOpen, onClose, onAdd

import React, { useState, useEffect } from "react";
import Modal from "./Modal";
import { CATEGORIES } from "../utils/projects";
import '../styles/AddProjectModal.css'

const EMPTY_FORM = {
  title: "",
  category: "",
  year: String(new Date().getFullYear()),
  client: "",
  desc: "",
  tags: "",
  img: "",
};

const fieldStyle = {
  base: {
    width: "100%",
    background: "#0e0e0e",
    border: "1px solid #1e1e1e",
    color: "#f0ebe3",
    padding: "10px 13px",
    borderRadius: "10px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.88rem",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  },
  focused: { borderColor: "#e8ff5a" },
  error: { borderColor: "#cc4444" },
  submitBtn: {
    background: "#e8ff5a",
    border: "none",
    color: "#090909",
    padding: "10px 24px",
    borderRadius: "999px",
    cursor: "pointer",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: "0.85rem",
    transition: "all 0.18s",
  },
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
    flexShrink: 0,
    transition: "all 0.18s",
  },
};

function Field({ label, children }) {
  return (
    <div className="group">
      <label className="label">{label}</label>
      {children}
    </div>
  );
}

function TextInput({ id, value, onChange, placeholder, type = "text" }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...fieldStyle.base,
        ...(focused ? fieldStyle.focused : {}),
      }}
    />
  );
}

function TextArea({ id, value, onChange, placeholder }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      rows={4}
      style={{
        ...fieldStyle.base,
        ...(focused ? fieldStyle.focused : {}),
        resize: "vertical",
        lineHeight: 1.6,
        minHeight: "90px",
      }}
    />
  );
}

function Select({ id, value, onChange, options, placeholder, hasError }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        ...fieldStyle.base,
        ...(focused ? fieldStyle.focused : {}),
        ...(hasError ? fieldStyle.error : {}),
        appearance: "none",
      }}
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt} style={{ background: "#0e0e0e" }}>
          {opt}
        </option>
      ))}
    </select>
  );
}

export default function AddProjectModal({ isOpen, onClose, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  }, [isOpen]);

  function setField(key, val) {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: null }));
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.category) errs.category = "Category is required";
    const yr = parseInt(form.year);
    if (form.year && (isNaN(yr) || yr < 1990 || yr > 2099))
      errs.year = "Enter a valid year";
    return errs;
  }

  async function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    // Slight delay for feel
    await new Promise((r) => setTimeout(r, 180));
    onAdd(form);
    setSubmitting(false);
    onClose();
  }

  const [closeHovered, setCloseHovered] = React.useState(false);

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Add new project" maxWidth="500px">
      {/* Header */}
      <div className="header">
        <div>
          <div className="heading">New Project</div>
        </div>
        <button
          style={{
            ...fieldStyle.closeBtn,
            background: closeHovered ? "#1a1a1a" : "transparent",
            color: closeHovered ? "#f0ebe3" : "#444",
          }}
          onMouseEnter={() => setCloseHovered(true)}
          onMouseLeave={() => setCloseHovered(false)}
          onClick={onClose}
          aria-label="Close modal"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Fields */}
      <Field label="Project Title *">
        <TextInput
          id="f-title"
          value={form.title}
          onChange={(v) => setField("title", v)}
          placeholder="e.g. Luminary Rebrand"
        />
        {errors.title && <div className="errorMsg">{errors.title}</div>}
      </Field>

      <div className="row">
        <Field label="Category *">
          <Select
            id="f-category"
            value={form.category}
            onChange={(v) => setField("category", v)}
            options={CATEGORIES}
            placeholder="Select…"
            hasError={!!errors.category}
          />
          {errors.category && <div className="errorMsg">{errors.category}</div>}
        </Field>
        <Field label="Year">
          <TextInput
            id="f-year"
            type="number"
            value={form.year}
            onChange={(v) => setField("year", v)}
            placeholder={String(new Date().getFullYear())}
          />
          {errors.year && <div className="errorMsg">{errors.year}</div>}
        </Field>
      </div>

      <Field label="Client">
        <TextInput
          id="f-client"
          value={form.client}
          onChange={(v) => setField("client", v)}
          placeholder="Client or brand name"
        />
      </Field>

      <Field label="Description">
        <TextArea
          id="f-desc"
          value={form.desc}
          onChange={(v) => setField("desc", v)}
          placeholder="Brief description of the project and outcomes…"
        />
      </Field>

      <Field label="Tags (comma separated)">
        <TextInput
          id="f-tags"
          value={form.tags}
          onChange={(v) => setField("tags", v)}
          placeholder="branding, digital, minimal"
        />
      </Field>

      <Field label="Image URL (optional)">
        <TextInput
          id="f-img"
          type="url"
          value={form.img}
          onChange={(v) => setField("img", v)}
          placeholder="https://…"
        />
      </Field>

      {/* Footer */}
      <div className="footer">
        <button className="cancelBtn" onClick={onClose}>
          Cancel
        </button>
        <button
          style={{
            ...fieldStyle.submitBtn,
            opacity: submitting ? 0.6 : 1,
            cursor: submitting ? "not-allowed" : "pointer",
          }}
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? "Adding…" : "Add Project →"}
        </button>
      </div>
    </Modal>
  );
}
