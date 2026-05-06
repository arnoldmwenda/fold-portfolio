// App.jsx
// Root component. Composes Navbar, Hero, FilterBar, ProjectGrid,
// AddProjectModal, ProjectDetailModal, Toast, and Footer.
// All state is coordinated through the useProjects hook.

import React,{ useState } from "react";
import "../styles/App.css"
import Navbar from "./Navbar";
import Hero from "./Hero";
import FilterBar from "./FilterBar";
import ProjectGrid from "./ProjectGrid";
import AddProjectModal from "./AddProjectModal";
import ProjectDetailModal from "./ProjectDetailModal";
import Footer from "./Footer";
import Toast, { useToast } from "./Toast";
import { useProjects } from "../utils/useProjects";

export default function App() {
  const {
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
  } = useProjects();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [detailProject, setDetailProject] = useState(null);
  const { toast, showToast } = useToast();

  function handleAdd(formData) {
    addProject(formData);
    showToast("Project added ✓");
  }

  function handleDelete(id) {
    deleteProject(id);
    showToast("Project removed");
  }

  function handleCardClick(project) {
    setDetailProject(project);
  }

  return (
    <div className="container">
      <Navbar onAddClick={() => setAddModalOpen(true)} />

      <main>
        <Hero projectCount={projects.length} />

        <FilterBar
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <ProjectGrid
          projects={filteredProjects}
          totalCount={projects.length}
          onCardClick={handleCardClick}
          onDelete={handleDelete}
          onClearFilters={clearFilters}
        />
      </main>

      <Footer />

      <AddProjectModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={handleAdd}
      />

      <ProjectDetailModal
        project={detailProject}
        isOpen={!!detailProject}
        onClose={() => setDetailProject(null)}
      />

      <Toast message={toast.message} show={toast.show} />
    </div>
  );
}
