import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check, Download, Github, Linkedin, MapPin, Plus } from "lucide-react";
import { profile, isPending } from "../../data/profile";
import DepthPortrait from "./DepthPortrait";
import "./portfolio-v32.css";

const variants = [
  { id: "fullstack", label: "Full Stack", detail: "Desarrollo aplicaciones completas, desde la interfaz hasta las APIs y la base de datos. Busco seguir creciendo en un equipo de desarrollo.", cta: "Añadir a tu equipo", subject: "Oportunidad Full Stack" },
  { id: "ia", label: "IA y datos", detail: "Trabajo con Python, bases de datos y modelos de IA locales. Me interesa convertir datos y modelos en aplicaciones que resuelvan problemas reales.", cta: "Hablemos de IA y datos", subject: "Oportunidad IA y datos" },
  { id: "soporte", label: "Soporte técnico", detail: "Ayudo con ordenadores, redes y problemas informáticos a domicilio en Jaén y La Guardia. Consulta servicios, precios y contacto directo.", cta: "Ver soporte y precios" },
];

export default function ProductHero() {
  const [selected, setSelected] = useState("fullstack");
  const variant = variants.find((item) => item.id === selected);
  const contact = isPending(profile.email) ? "#contacto" : `mailto:${profile.email}?subject=${encodeURIComponent(variant.subject || "")}`;

  return (
    <section className="pv-product-hero" aria-labelledby="pv-product-name">
      <div className="pv-product-gallery">
        <DepthPortrait />
        <div className="pv-product-gallery-footer">
          <span><MapPin size={15} aria-hidden="true" /> Jaén, España</span>
          <a href="#proyectos">Ver trabajos reales <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="pv-product-details">
        <h1 id="pv-product-name">{profile.name}</h1>
        <p className="pv-product-role">Full Stack en formación · IA aplicada</p>
        <div className="pv-product-availability">
          <div>
            <span className="pv-product-label">Disponibilidad profesional</span>
            <strong>Prácticas / Junior</strong>
            <p>Tardes · Remoto o híbrido en Jaén</p>
          </div>
          <span className="pv-product-stock"><Check size={16} aria-hidden="true" /> 1 plaza: la tuya<small>Busco incorporarme a un equipo</small></span>
        </div>

        <fieldset className="pv-product-variants">
          <legend>Elige tu perfil</legend>
          <div className="pv-product-options">
            {variants.map((item) => (
              <label className="pv-product-option" key={item.id}>
                <input type="radio" name="portfolio-variant" value={item.id}
                  checked={selected === item.id} onChange={() => setSelected(item.id)} />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <p className="pv-product-description" aria-live="polite">{variant.detail}</p>

        <div className="pv-product-actions">
          {selected === "soporte"
            ? <Link className="pv-button pv-primary pv-product-cta" to="/soporte">{variant.cta}<ArrowUpRight size={20} aria-hidden="true" /></Link>
            : <a className="pv-button pv-primary pv-product-cta" href={contact}>{variant.cta}<Plus size={20} aria-hidden="true" /></a>}
          {isPending(profile.cv) ? <span className="pv-pending">CV pendiente</span> : <a className="pv-button pv-outline" href={profile.cv} download><Download size={18} aria-hidden="true" /> Descargar CV</a>}
        </div>
        <dl className="pv-product-specs">
          <div><dt>Formación</dt><dd>ASIR · IA y Big Data · Videojuegos y VR</dd></div>
          <div><dt>Actualmente</dt><dd>1º DAM</dd></div>
          <div><dt>Stack principal</dt><dd>Python · Java · React · PHP · SQL · Docker</dd></div>
        </dl>
        <div className="pv-product-social">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
          {!isPending(profile.email) && <a href={`mailto:${profile.email}`}>Correo <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </div>
    </section>
  );
}
