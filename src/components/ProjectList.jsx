import ProjectCard from "./ProjectCard";
import "./ProjectList.css";

function ProjectList({ projects, search, setSearch }) {
  return (
    <div className="project-list">
      <input
        type="text"
        placeholder="Search Projects"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="projects">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectList;