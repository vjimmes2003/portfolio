import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, MapPin, GraduationCap, BriefcaseBusiness, BrainCircuit, Code2, Database, Terminal, Server, Gamepad2 } from "lucide-react";
import PublicLayout from "./components/portfolio/PublicLayout";
import ProjectGrid from "./components/portfolio/ProjectGrid";
import ProfileLinks from "./components/portfolio/ProfileLinks";
import ProfilePhoto from "./components/portfolio/ProfilePhoto";
import RevealSection from "./components/portfolio/RevealSection";
import { profile } from "./data/profile";
import { projects, skills } from "./data/projects";
import { education, experience } from "./data/education";
import "./components/portfolio/portfolio-v31.css";

const stack = ["React", "Java", "Python", "PHP", "SQL", "IA local", "Docker"];
const skillIcons = [BrainCircuit, Code2, Database, Terminal, Server, Gamepad2];

function SectionTitle({ number, title, description, id }) {
  return (
    <div className="pv-section-heading pv-numbered-heading">
      <span className="pv-section-number" aria-hidden="true">{number}</span>
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

export default function Landing() {
  const [headline, ...subheadline] = profile.headline.split(" · ");

  return (
    <PublicLayout>
      <section className="pv-hero pv-hero-v31">
        <div className="pv-hero-copy">
          <p className="pv-eyebrow"><MapPin size={16} aria-hidden="true" /> Jaén, España</p>
          <p className="pv-name">{profile.name}</p>
          <h1>
            <span className="pv-headline-line">{headline}<span className="pv-highlight">.</span></span>
            <span className="pv-headline-line pv-headline-secondary">{subheadline.join(" · ")}</span>
          </h1>
          <p className="pv-hero-summary">{profile.summary}</p>
          <p className="pv-muted">{profile.availability}</p>
          <div className="pv-actions pv-hero-actions">
            <a className="pv-button pv-primary" href="#proyectos">Ver proyectos <ArrowDown size={20} aria-hidden="true" /></a>
            <Link className="pv-link" to="/soporte">¿Necesitas soporte técnico en Jaén? <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProfileLinks />
        </div>
        <figure className="pv-portrait pv-portrait-v31">
          <div className="pv-portrait-stage"><ProfilePhoto /></div>
          <figcaption>ASIR · IA y Big Data · Videojuegos y VR</figcaption>
        </figure>
      </section>

      <div className="pv-stack-ribbon">
        <span className="pv-stack-label">Mi stack</span>
        <ul aria-label="Tecnologías con las que trabajo">
          {stack.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>

      <RevealSection className="pv-section pv-showcase" id="proyectos" aria-labelledby="pv-proyectos-title">
        <SectionTitle number="01" id="pv-proyectos-title" title="Proyectos reales" description="Demos, código e infraestructura. Cada proyecto indica cómo puedes comprobarlo y en qué estado se encuentra." />
        <ProjectGrid />
      </RevealSection>

      <RevealSection className="pv-section pv-light-panel" id="conocimientos" aria-labelledby="pv-conocimientos-title">
        <SectionTitle number="02" id="pv-conocimientos-title" title="Conocimientos demostrados" description="Lo que sé hacer, conectado con el trabajo que lo demuestra." />
        <div className="pv-skills pv-skill-blocks">
          {skills.map((skill, i) => {
            const SkillIcon = skillIcons[i];
            return (
              <article className="pv-skill" key={skill.title}>
                {SkillIcon && <SkillIcon className="pv-skill-icon" size={28} aria-hidden="true" />}
                <h3>{skill.title}</h3>
                <p>{skill.detail}</p>
                {skill.projectIds.length > 0 && <ul>{skill.projectIds.map((id) => <li key={id}><a href={`#proyecto-${id}`}>{projects.find((project) => project.id === id).name}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>}
              </article>
            );
          })}
        </div>
      </RevealSection>

      <RevealSection className="pv-section pv-career" aria-labelledby="pv-formacion-title">
        <SectionTitle number="03" id="pv-formacion-title" title="Formación y experiencia" />
        <div className="pv-education pv-education-v31">
          <div className="pv-education-card">
            <h3><GraduationCap size={24} aria-hidden="true" /> Formación</h3>
            <ul>{education.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul>
          </div>
          <div className="pv-experience-card">
            <h3><BriefcaseBusiness size={24} aria-hidden="true" /> Experiencia</h3>
            <ul>{experience.map((item) => <li key={item.title}><strong>{item.title}</strong><span>{item.detail}</span></li>)}</ul>
          </div>
        </div>
      </RevealSection>

      <section className="pv-section pv-contact-section pv-contact-v31" id="contacto">
        <div><h2>Hablemos</h2><p>{profile.availability}</p></div>
        <ProfileLinks email />
      </section>
    </PublicLayout>
  );
}
