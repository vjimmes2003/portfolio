import { Link } from "react-router-dom";
import { ArrowUpRight, Github, LockKeyhole } from "lucide-react";
import { projects } from "../../data/projects";
import CursorProjectPreview from "./CursorProjectPreview";

const featuredIds = ["cabepdf", "quelequeda", "iaee"];
const featured = featuredIds.map((id) => projects.find((project) => project.id === id)).filter(Boolean);
const remaining = projects.filter((project) => !featuredIds.includes(project.id));

function ProjectCard({ project, variant = "" }) {
  return (
    <CursorProjectPreview project={project} variant={variant}>
      <div className="pv-project-heading">
        <span className="pv-status" data-status={project.status}>{project.status}</span>
        <h3>{project.name}</h3>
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
  );
}

export default function ProjectGrid() {
  return (
    <div className="pv-project-grid pv-bento-catalogue">
      <h3 className="pv-catalogue-label">Destacados</h3>
      <div className="pv-featured-projects">
        {featured.map((project, index) => <ProjectCard key={project.id} project={project} variant={`featured featured-${index + 1}`} />)}
      </div>
      <h3 className="pv-catalogue-label">Más proyectos</h3>
      <div className="pv-bento-projects">
        {remaining.map((project) => <ProjectCard key={project.id} project={project} variant={project.id === "localhub" || project.id === "portfolio" ? "bento-wide" : "bento-small"} />)}
      </div>
    </div>
  );
}
