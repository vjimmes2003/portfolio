import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import "./portfolio-v2.css";

export default function PublicLayout({ children, support = false }) {
  return (
    <div className="portfolio-v2">
      <a className="pv-skip" href="#pv-main">Saltar al contenido</a>
      <header className="pv-header pv-container">
        <Link className="pv-brand" to="/" aria-label="Inicio del portfolio">VH<span>J</span></Link>
        <nav aria-label="Navegación principal" className="pv-nav">
          {support ? <Link to="/">Conoce mis proyectos</Link> : <>
            <Link to="/proyectos">Proyectos</Link>
            <Link to="/soporte">Soporte técnico</Link>
          </>}
          <Link to="/login" className="pv-button pv-outline">Iniciar sesión</Link>
        </nav>
      </header>
      <main id="pv-main" className="pv-container">{children}</main>
      <footer className="pv-footer pv-container">
        <span>{profile.name} · Jaén</span>
        <Link to={support ? "/" : "/soporte"}>{support ? "Portfolio" : "Soporte técnico"}</Link>
        <Link to="/panel">Panel Minecraft</Link>
      </footer>
    </div>
  );
}
