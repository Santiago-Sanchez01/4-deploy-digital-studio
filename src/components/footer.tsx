import { ButtonLink, Logo, SectionLabel } from "./ui";
import { contactEmail } from "@/config/contact";
import { ContactPending } from "./contact-action";

export function Contact() {
  return (
    <section id="contacto" className="contact-section" aria-labelledby="contact-title">
      <div className="container">
        <SectionLabel number="04">Demos el primer paso</SectionLabel>
        <div className="contact-content">
          <h2 id="contact-title">¿Construimos<br /><span>algo juntos?</span></h2>
          <p>Contanos qué tenés en mente. Nosotros te ayudamos a hacerlo realidad.</p>
          {contactEmail ? <ButtonLink href={`mailto:${contactEmail}`} secondary>Empecemos un proyecto</ButtonLink> : <ContactPending />}
        </div>
        <div className="contact-bottom technical"><span>BUENOS AIRES, ARGENTINA</span><span>DISEÑO, CÓDIGO Y ATENCIÓN AL DETALLE.</span></div>
      </div>
    </section>
  );
}

export function Footer() {
  return <footer className="site-footer container"><Logo /><p>© {new Date().getFullYear()} 4deploy. Todos los derechos reservados.</p><a className="technical" href="#inicio">Volver arriba ↑</a></footer>;
}
