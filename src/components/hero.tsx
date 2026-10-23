import { ButtonLink } from "./ui";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-topline"><p className="eyebrow"><span className="status-dot" /> ESTUDIO DE DESARROLLO WEB · BUENOS AIRES</p><span className="technical hero-location">De acá, para el mundo.</span></div>
      <div className="hero-heading">
        <h1 id="hero-title">De una idea<br />a algo<br /><span>extraordinario.</span></h1>
        <div className="orbit-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="orbit-core" /><span className="orbit-cross">+</span><span className="orbit-coordinate">34°36′ S / 58°22′ O</span></div>
      </div>
      <div className="hero-bottom"><p>Diseñamos y desarrollamos experiencias digitales que combinan tecnología, creatividad y atención al detalle.</p><div className="hero-action"><ButtonLink href="#contacto">Hablemos de tu proyecto</ButtonLink><a className="text-link" href="#proyectos">Explorá nuestro trabajo <span aria-hidden="true">↓</span></a></div></div>
      <div className="hero-foot technical"><span>Criterio creativo. Precisión técnica.</span><a href="#servicios">Conocé lo que hacemos <span aria-hidden="true">↓</span></a></div>
    </section>
  );
}
