import { Link } from "react-router-dom";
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
        <div>
          <p className="pv-eyebrow">{profile.name} · {profile.location}</p>
          <h1>{profile.headline}</h1>
          <p>{profile.summary}</p>
          <p>{profile.availability}</p>
          <div className="pv-actions">
            <a className="pv-button" href="#proyectos">Ver proyectos</a>
            <Link className="pv-button pv-outline" to="/soporte">¿Necesitas soporte técnico en Jaén?</Link>
          </div>
          <ProfileLinks />
        </div>
        <ProfilePhoto />
      </section>
      <section className="pv-section" id="conocimientos">
        <h2>Conocimientos demostrados</h2>
        <div className="pv-grid">
          {skills.map((skill) => <article className="pv-card pv-text-card" key={skill.title}>
            <h3>{skill.title}</h3><p>{skill.detail}</p>
            {skill.projectIds.length > 0 && <ul>{skill.projectIds.map((id) => <li key={id}><a href={`#proyecto-${id}`}>{projects.find((project) => project.id === id).name}</a></li>)}</ul>}
          </article>)}
        </div>
      </section>
      <section className="pv-section" id="proyectos">
        <h2>Proyectos</h2>
        <ProjectGrid />
      </section>
      <section className="pv-section">
        <h2>Formación y experiencia</h2>
        <div className="pv-grid">
          {[...education, ...experience].map((item) => <article className="pv-card pv-text-card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}
        </div>
      </section>
      <section className="pv-section" id="contacto"><h2>Contacto</h2><ProfileLinks email /></section>
    </PublicLayout>
  );
}
