import PublicLayout from "./components/portfolio/PublicLayout";
import ProjectGrid from "./components/portfolio/ProjectGrid";

export default function Proyectos() {
  return (
    <PublicLayout>
      <section className="pv-section pv-project-page">
        <div className="pv-section-heading"><h1>Mis proyectos</h1><p>Demos, código y proyectos en restauración, con su estado real.</p></div>
        <ProjectGrid />
      </section>
    </PublicLayout>
  );
}
