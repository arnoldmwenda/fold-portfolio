// hooks/useProjects.js
// Custom hook managing all project state: CRUD, search, and category filtering.

import { useState, useEffect, useCallback, useMemo } from "react";
import { SEED_PROJECTS } from "./projects";

const STORAGE_KEY = "fold_projects_v2";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

function saveToStorage(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (_) {}
}

export function useProjects() {
  const [projects, setProjects] = useState(() => {
    const stored = loadFromStorage();
    return stored !== null ? stored : SEED_PROJECTS;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Persist on every change
  useEffect(() => {
    saveToStorage(projects);
  }, [projects]);

  const categories = useMemo(() => {
    const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];
    return ["All", ...cats];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.desc || "").toLowerCase().includes(q) ||
        (p.client || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, searchQuery, activeCategory]);

  const addProject = useCallback((formData) => {
    const newProject = {
      id: "p" + Date.now(),
      title: formData.title.trim(),
      category: formData.category,
      year: parseInt(formData.year) || new Date().getFullYear(),
      client: formData.client.trim(),
      desc: formData.desc.trim(),
      tags: formData.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      img: formData.img.trim(),
      pal: Math.floor(Math.random() * 8),
    };
    setProjects((prev) => [newProject, ...prev]);
    return newProject;
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setActiveCategory("All");
  }, []);

  return {
    projects,
    filteredProjects,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    categories,
    addProject,
    deleteProject,
    clearFilters,
  };
}
