import PublicLayout from "./components/portfolio/PublicLayout";
import ProjectGrid from "./components/portfolio/ProjectGrid";
import "./components/portfolio/portfolio-v31.css";

export default function Proyectos() {
  return (
    <PublicLayout>
      <section className="pv-section pv-project-page pv-showcase">
        <div className="pv-section-heading pv-numbered-heading"><span className="pv-section-number" aria-hidden="true">01</span><div><h1>Mis proyectos</h1><p>Demos, código y proyectos en restauración, con su estado real.</p></div></div>
        <ProjectGrid />
      </section>
    </PublicLayout>
  );
}
