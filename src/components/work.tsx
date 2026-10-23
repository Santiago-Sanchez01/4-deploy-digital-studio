import { SectionLabel } from "./ui";

const projects = [
  { name: "Forma", category: "Sitio de marca / Desarrollo", variant: "forma", word: "forma", description: "Concepto visual para una marca de arquitectura." },
  { name: "Órbita", category: "Experiencia digital / Diseño UI/UX", variant: "orbit", word: "órbita", description: "Exploración de una experiencia digital editorial." },
  { name: "Materia", category: "Tienda en línea / Diseño y desarrollo", variant: "materia", word: "MATERIA", description: "Concepto de tienda para objetos de diseño." },
];

export function Work() {
  return <section id="proyectos" className="section work-section container" aria-labelledby="work-title"><SectionLabel number="02">Proyectos conceptuales</SectionLabel><div className="section-intro"><h2 id="work-title">Exploramos ideas.<br /><span>Imaginamos posibilidades.</span></h2><p>Tres exploraciones de diseño y desarrollo.<br />Son proyectos conceptuales: no representan clientes ni trabajos realizados.</p></div><div className="work-grid">{projects.map((project, index) => <article className="project" key={project.name}><div className={`project-art art-${project.variant}`} role="img" aria-label={project.description}><span className="placeholder-badge">Proyecto conceptual / 0{index + 1}</span><div className="project-shape" /><span className="project-word">{project.word}</span><span className="art-caption technical">4DEPLOY — EXPLORACIÓN VISUAL</span></div><div className="project-meta"><div><h3>{project.name}<span className="sr-only"> — proyecto conceptual</span></h3><p>{project.category}</p></div></div></article>)}</div></section>;
}
