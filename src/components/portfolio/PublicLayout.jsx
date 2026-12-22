import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowUpRight, LogIn } from "lucide-react";
import { profile } from "../../data/profile";
import "./portfolio-v2.css";

export default function PublicLayout({ children, support = false }) {
  const location = useLocation();
  useEffect(() => {
    const oldTitle = document.title;
    document.title = support ? "Técnico informático en Jaén y La Guardia | Víctor Hugo" :
      location.pathname === "/proyectos" ? "Proyectos | Víctor Hugo Jiménez" : "Víctor Hugo Jiménez | Desarrollo Full Stack e IA";
    return () => { document.title = oldTitle; };
  }, [location.pathname, support]);

  return (
    <div className={`portfolio-v2 ${support ? "pv-support" : "pv-professional"}`}>
      <a className="pv-skip" href="#pv-main">Saltar al contenido</a>
      <header className="pv-header">
        <div className="pv-container pv-header-inner">
          <Link className="pv-brand" to="/" aria-label="Inicio del portfolio">
            <span className="pv-monogram">VH<span>J</span></span>
            <span className="pv-brand-name">Víctor Hugo<span>Jiménez Meseguer</span></span>
          </Link>
          <nav aria-label="Navegación principal" className="pv-nav">
            {support ? <Link to="/">Conoce mis proyectos <ArrowUpRight size={15} aria-hidden="true" /></Link> : <>
              <Link to="/proyectos">Proyectos</Link>
              <Link to="/soporte">Soporte técnico</Link>
            </>}
            <Link to="/login" className="pv-button pv-outline"><LogIn size={17} aria-hidden="true" /> Iniciar sesión</Link>
          </nav>
        </div>
      </header>
      <main id="pv-main" className="pv-container">{children}</main>
      <footer className="pv-footer">
        <div className="pv-container pv-footer-inner">
          <span>{profile.name} · Jaén</span>
          <Link to={support ? "/" : "/soporte"}>{support ? "Portfolio" : "Soporte técnico"}</Link>
          <Link to="/panel">Panel Minecraft</Link>
        </div>
      </footer>
    </div>
  );
}
