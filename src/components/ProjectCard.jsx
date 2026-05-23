import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <div className="card">
      <div className="image"></div>

      <div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;