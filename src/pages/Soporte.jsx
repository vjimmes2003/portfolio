import { Link } from "react-router-dom";
import { Activity, Check, CircleHelp, HardDrive, Laptop, MapPin, Printer, ShieldCheck, Wifi, Image } from "lucide-react";
import PublicLayout from "../components/portfolio/PublicLayout";
import ProfilePhoto from "../components/portfolio/ProfilePhoto";
import SupportContact from "../components/portfolio/SupportContact";
import { services, additionalServices, restoration, problems, faqs } from "../data/services";
import "./../components/portfolio/portfolio-v31.css";

const problemIcons = [Activity, Wifi, Printer, Laptop, ShieldCheck, HardDrive];

export default function Soporte() {
  return (
    <PublicLayout support>
      <section className="pv-support-hero">
        <div className="pv-support-copy">
          <p className="pv-eyebrow"><MapPin size={18} aria-hidden="true" /> Servicio a domicilio</p>
          <h1>Técnico informático a domicilio en Jaén y La Guardia</h1>
          <p className="pv-support-lead">Diagnóstico gratis por WhatsApp. Visita de <strong>15 €</strong>, descontable de la reparación.</p>
          <SupportContact />
        </div>
        <figure className="pv-support-portrait"><ProfilePhoto /><figcaption>Víctor Hugo · Técnico informático</figcaption></figure>
      </section>
      <section className="pv-section pv-pricing" id="precios">
        <div className="pv-section-heading"><h2>Servicios y precios</h2></div>
        <div className="pv-price-grid">
          {services.map((service) => <article key={service.id} className={`pv-price ${service.recommended ? "pv-recommended" : ""}`}>
            {service.recommended && <p className="pv-status"><Check size={18} aria-hidden="true" /> Recomendada</p>}
            <h3>{service.name}</h3>
            <strong className="pv-price-value">{service.price}</strong>
            <p>{service.description}</p>
            <a className="pv-link" href="#contacto-soporte">Consultar disponibilidad <span aria-hidden="true">→</span></a>
          </article>)}
        </div>
        <ul className="pv-secondary-prices">{additionalServices.map((service) => <li key={service.name}><span>{service.name}</span><strong>{service.price}</strong></li>)}</ul>
      </section>
      <section className="pv-section pv-common-problems">
        <h2>¿Qué problema tienes?</h2>
        <ul className="pv-problems">{problems.map((problem, i) => {const ProblemIcon = problemIcons[i] ?? CircleHelp; return <li key={problem}><ProblemIcon size={28} aria-hidden="true" /><span>{problem}</span></li>;})}</ul>
      </section>
      <section className="pv-section pv-trust"><div><h2>Quién te atiende</h2><p>Soy Víctor, con formación en ASIR e Inteligencia Artificial. Trabajo en tu casa y te explico qué hago.</p><Link className="pv-link" to="/">Conoce mis proyectos <span aria-hidden="true">→</span></Link></div><figure className="pv-trust-portrait"><ProfilePhoto /><figcaption>Víctor Hugo</figcaption></figure><ShieldCheck className="pv-trust-icon" size={56} aria-hidden="true" /></section>
      <section className="pv-section pv-restoration"><Image size={36} aria-hidden="true" /><div><h2>{restoration.name}</h2><p>{restoration.description}</p><p><strong>{restoration.single}</strong> · <strong>{restoration.pack}</strong></p><a className="pv-link" href="#contacto-soporte">Consultar por WhatsApp <span aria-hidden="true">→</span></a></div></section>
      <section className="pv-section pv-faq-section"><h2>Preguntas frecuentes</h2>{faqs.map((faq) => <details className="pv-faq" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      <section className="pv-section pv-support-final" id="contacto-soporte"><h2>¿En qué puedo ayudarte?</h2><p>Cuéntame qué le ocurre a tu equipo.</p><SupportContact /></section>
    </PublicLayout>
  );
}
