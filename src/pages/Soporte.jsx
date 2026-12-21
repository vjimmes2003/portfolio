import { Link } from "react-router-dom";
import PublicLayout from "../components/portfolio/PublicLayout";
import ProfilePhoto from "../components/portfolio/ProfilePhoto";
import SupportContact from "../components/portfolio/SupportContact";
import { services, additionalServices, restoration, problems, faqs } from "../data/services";

export default function Soporte() {
  return (
    <PublicLayout support>
      <section className="pv-hero pv-support-hero">
        <div>
          <h1>Técnico informático a domicilio en Jaén y La Guardia</h1>
          <p>Diagnóstico gratis por WhatsApp. Visita de 15 €, descontable de la reparación.</p>
          <SupportContact />
        </div>
        <ProfilePhoto />
      </section>
      <section className="pv-section">
        <h2>Servicios y precios</h2>
        <div className="pv-grid pv-price-grid">
          {services.map((service) => <article key={service.id} className={`pv-card pv-text-card pv-price ${service.recommended ? "pv-recommended" : ""}`}>
            {service.recommended && <p className="pv-status">La que más piden</p>}
            <h3>{service.name}</h3><strong className="pv-price-value">{service.price}</strong><p>{service.description}</p>
          </article>)}
        </div>
        <ul className="pv-secondary-prices">{additionalServices.map((service) => <li key={service.name}><span>{service.name}</span><strong>{service.price}</strong></li>)}</ul>
      </section>
      <section className="pv-section"><h2>¿Qué problema tienes?</h2><ul className="pv-problems">{problems.map((problem) => <li key={problem}>{problem}</li>)}</ul></section>
      <section className="pv-section"><h2>Quién te atiende</h2><p>Soy Víctor, con formación en ASIR e Inteligencia Artificial. Trabajo en tu casa y te explico qué hago.</p><Link to="/">Conoce mis proyectos</Link></section>
      <section className="pv-section"><h2>{restoration.name}</h2><p>{restoration.description}</p><p><strong>{restoration.single}</strong> · <strong>{restoration.pack}</strong></p><SupportContact /></section>
      <section className="pv-section"><h2>Preguntas frecuentes</h2>{faqs.map((faq) => <details className="pv-faq" key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      <section className="pv-section"><h2>Contacta conmigo</h2><SupportContact /></section>
    </PublicLayout>
  );
}
