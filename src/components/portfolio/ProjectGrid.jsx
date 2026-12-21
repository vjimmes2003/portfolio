import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import { isPending } from "../../data/profile";

export default function ProjectGrid() {
  return (
    <div className="pv-grid pv-project-grid">
      {projects.map((project) => (
        <article className="pv-card" id={`proyecto-${project.id}`} key={project.id}>
          {isPending(project.screenshot) ? (
            <div className="pv-placeholder" aria-label="Captura pendiente">{project.screenshot}</div>
          ) : <img className="pv-screenshot" src={project.screenshot} width="640" height="360" loading="lazy" alt={`Captura de ${project.name}`} />}
          <div className="pv-project-body">
            <p className="pv-status" data-status={project.status}>{project.status}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.note && <p>{project.note}</p>}
            <ul className="pv-stack" aria-label="Tecnologías">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="pv-actions">
              {project.demo && <a className="pv-button" href={project.demo} target="_blank" rel="noreferrer">Ver demo</a>}
              {project.github && <a className="pv-button pv-outline" href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
              {project.privatePath && <Link className="pv-button pv-outline" to={project.privatePath}>Acceso privado</Link>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
