import { useState } from "react";
import { Code2, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";

export function Projects() {
  const [filter, setFilter] = useState("Todos");
  const categories = ["Todos", "Front-End", "Full-Stack"];

  const filteredProjects =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="projetos">
      <div className="container">
        <span className="section-tag">// portfólio</span>
        <h2 className="section-title">Projetos em Destaque</h2>

        <div className="filter-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? "active" : ""}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div>
                <div className="project-header">
                  <span className="project-category">{project.category}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tech-list">
                  {project.techs.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-links">
                <a href={project.repoUrl} target="_blank" rel="noreferrer">
                  <Code2 size={16} /> Código
                </a>
                {project.liveUrl !== "#" && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} /> Demo ao vivo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}