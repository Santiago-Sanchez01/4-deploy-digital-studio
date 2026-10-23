import { SectionLabel } from "./ui";

const steps = [
  { title: "Descubrimiento", text: "Escuchamos, preguntamos y entendemos. Definimos el desafío y trazamos una dirección compartida." },
  { title: "Diseño", text: "Damos forma a la idea. Exploramos la identidad, la experiencia y cada detalle de la interfaz." },
  { title: "Desarrollo", text: "Convertimos diseño en código. Construimos, probamos y afinamos con atención a lo que importa." },
  { title: "Lanzamiento", text: "Todo listo para salir al mundo. Acompañamos el lanzamiento y pensamos en el próximo paso." },
];

export function Process() {
  return <section id="proceso" className="section process-section container" aria-labelledby="process-title"><SectionLabel number="03">Cómo trabajamos</SectionLabel><div className="section-intro"><h2 id="process-title">Una idea clara.<br /><span>Un camino compartido.</span></h2><p>Un proceso claro. Comunicación directa.<br />Trabajamos con vos, en cada etapa.</p></div><ol className="process-grid">{steps.map((step, index) => <li key={step.title}><div className="step-top technical"><span>0{index + 1}</span><span aria-hidden="true">{index < 3 ? "→" : "↗"}</span></div><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></section>;
}
