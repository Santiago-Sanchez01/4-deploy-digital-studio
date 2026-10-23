import { Arrow, SectionLabel } from "./ui";

const services = [
  { title: "Desarrollo web", tags: "NEXT.JS / INTERFACES / DESARROLLO INTEGRAL", description: "Sitios rápidos, accesibles y preparados para crecer. Código cuidado, de la primera línea al último detalle." },
  { title: "Experiencias digitales", tags: "INTERACCIÓN / MOVIMIENTO / CÓDIGO CREATIVO", description: "Experiencias que invitan a explorar. Interacciones y movimiento al servicio de una idea." },
  { title: "Diseño UI/UX", tags: "ESTRATEGIA / INTERFACES / SISTEMAS DE DISEÑO", description: "Claridad para las personas, carácter para tu marca. Diseñamos interfaces que se sienten tan bien como se ven." },
  { title: "Consultoría técnica", tags: "ARQUITECTURA / AUDITORÍAS / DIRECCIÓN", description: "Una mirada técnica para tomar mejores decisiones. Te ayudamos a definir el camino y resolver lo complejo." },
];

export function Services() {
  return <section id="servicios" className="section container" aria-labelledby="services-title"><SectionLabel number="01">Lo que hacemos</SectionLabel><div className="section-intro"><h2 id="services-title">Diseño con intención.<br /><span>Desarrollo con criterio.</span></h2><p>Del primer concepto al lanzamiento.<br />Unimos criterio creativo y precisión técnica para construir lo que sigue.</p></div><div className="services-list">{services.map((service, index) => <article className="service-row" key={service.title}><span className="technical service-number">0{index + 1}</span><div><h3>{service.title}</h3><p className="technical service-tags">{service.tags}</p></div><p className="service-description">{service.description}</p><Arrow diagonal /></article>)}</div></section>;
}
