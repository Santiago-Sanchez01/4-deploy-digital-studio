"use client";

import { useRef, useState } from "react";
import { Arrow, Logo } from "./ui";

const links = [{ href: "#servicios", label: "Servicios" }, { href: "#proyectos", label: "Proyectos" }, { href: "#proceso", label: "Proceso" }];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header container">
      <Logo />
      <button ref={toggleRef} className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Cerrar menú −" : "Abrir menú +"}</button>
      <nav id="main-nav" aria-label="Navegación principal" className={open ? "navigation is-open" : "navigation"} onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}>
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        <a href="#contacto" className="nav-contact" onClick={() => setOpen(false)}>Hablemos <Arrow diagonal /></a>
      </nav>
    </header>
  );
}
