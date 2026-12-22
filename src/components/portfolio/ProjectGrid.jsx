import { Link } from "react-router-dom";
import { ArrowUpRight, Github, LockKeyhole } from "lucide-react";
import { projects } from "../../data/projects";
import CursorProjectPreview from "./CursorProjectPreview";

export default function ProjectGrid() {
  return (
    <div className="pv-project-grid">
      {projects.map((project) => (
        <CursorProjectPreview project={project} key={project.id}>
          <div className="pv-project-heading">
            <h3>{project.name}</h3>
            <span className="pv-status" data-status={project.status}>{project.status}</span>
          </div>
          <p>{project.description}</p>
          {project.note && <p className="pv-muted">{project.note}</p>}
          <ul className="pv-stack" aria-label="Tecnologías">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="pv-actions">
            {project.demo && <a className="pv-link" href={project.demo} target="_blank" rel="noreferrer">Ver demo <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {project.github && <a className="pv-link" href={project.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>}
            {project.privatePath && <Link className="pv-link" to={project.privatePath}><LockKeyhole size={17} aria-hidden="true" /> Acceso privado</Link>}
          </div>
        </CursorProjectPreview>
      ))}
    </div>
  );
}
