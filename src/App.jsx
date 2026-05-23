import { useState } from "react";
import "./App.css";
import AddProject from "./components/AddProject";
import ProjectList from "./components/ProjectList";

function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Portfolio Website",
      description: "Personal website project",
    },
    {
      id: 2,
      title: "Todo App",
      description: "Task management project",
    },
  ]);

  const [search, setSearch] = useState("");

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Personal Project Showcase App</h1>

      <AddProject addProject={addProject} />

      <ProjectList
        projects={filteredProjects}
        search={search}
        setSearch={setSearch}
      />
    </div>
  );
}

export default App;