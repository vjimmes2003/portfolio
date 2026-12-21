import PublicLayout from "./components/portfolio/PublicLayout";
import ProjectGrid from "./components/portfolio/ProjectGrid";

export default function Proyectos() {
  return (
    <PublicLayout>
      <section className="pv-section">
        <h1>Mis proyectos</h1>
        <ProjectGrid />
      </section>
    </PublicLayout>
  );
}
