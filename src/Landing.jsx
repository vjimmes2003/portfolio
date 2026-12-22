import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import PublicLayout from "./components/portfolio/PublicLayout";
import ProjectGrid from "./components/portfolio/ProjectGrid";
import ProfileLinks from "./components/portfolio/ProfileLinks";
import ProfilePhoto from "./components/portfolio/ProfilePhoto";
import { profile } from "./data/profile";
import { projects, skills } from "./data/projects";
import { education, experience } from "./data/education";

export default function Landing() {
  return (
    <PublicLayout>
      <section className="pv-hero">
        <div className="pv-hero-copy">
          <p className="pv-eyebrow"><MapPin size={16} aria-hidden="true" /> Jaén, España</p>
          <h1>{profile.headline.split(" · ").map((part, index) => <span className="pv-headline-line" key={part}>{part}{index === 0 && <span className="pv-highlight">.</span>}</span>)}</h1>
          <p className="pv-name">{profile.name}</p>
          <p>{profile.summary}</p>
          <p className="pv-muted">{profile.availability}</p>
          <div className="pv-actions">
            <a className="pv-button" href="#proyectos">Ver proyectos <ArrowDown size={18} aria-hidden="true" /></a>
            <Link className="pv-link" to="/soporte">¿Necesitas soporte técnico en Jaén? <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProfileLinks />
        </div>
        <figure className="pv-portrait">
          <ProfilePhoto />
          <figcaption>ASIR · IA y Big Data · Videojuegos y VR</figcaption>
        </figure>
      </section>
      <section className="pv-section" id="proyectos">
        <div className="pv-section-heading"><h2>Proyectos reales</h2><p>Aplicaciones, herramientas e infraestructura que he construido. Cada ficha indica cómo puedes comprobarla.</p></div>
        <ProjectGrid />
      </section>
      <section className="pv-section" id="conocimientos">
        <div className="pv-section-heading"><h2>Conocimientos demostrados</h2><p>De la programación al despliegue, con proyectos como evidencia.</p></div>
        <div className="pv-skills">
          {skills.map((skill) => <article className="pv-skill" key={skill.title}>
            <h3>{skill.title}</h3><p>{skill.detail}</p>
            {skill.projectIds.length > 0 && <ul>{skill.projectIds.map((id) => <li key={id}><a href={`#proyecto-${id}`}>{projects.find((project) => project.id === id).name}</a></li>)}</ul>}
          </article>)}
        </div>
      </section>
      <section className="pv-section">
        <div className="pv-section-heading"><h2>Formación y experiencia</h2></div>
        <div className="pv-education">
          <div><h3>Formación</h3><ul>{education.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul></div>
          <div><h3>Experiencia</h3><ul>{experience.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul></div>
        </div>
      </section>
      <section className="pv-section pv-contact-section" id="contacto"><h2>Hablemos</h2><p>{profile.availability}</p><ProfileLinks email /></section>
    </PublicLayout>
  );
}
