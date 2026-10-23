import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="container error-page"><p className="section-label">Error 404</p><h1>Esta página<br /><span>no está acá.</span></h1><p>Puede que el enlace haya cambiado o que la dirección no sea correcta.</p><Link className="button button-primary" href="/">Volver al inicio</Link></main>;
}
