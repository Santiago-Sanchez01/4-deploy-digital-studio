"use client";

import { useState } from "react";
import { Arrow } from "./ui";

export function ContactPending() {
  const [showNotice, setShowNotice] = useState(false);
  return (
    <div className="contact-action">
      <button type="button" className="button button-secondary" aria-expanded={showNotice} aria-controls="contact-notice" onClick={() => setShowNotice(!showNotice)}>
        Empecemos un proyecto <Arrow diagonal />
      </button>
      <p id="contact-notice" className="contact-notice" hidden={!showNotice} role="status">
        Estamos preparando nuestro canal de contacto. Pronto vas a poder contarnos tu proyecto desde acá.
      </p>
    </div>
  );
}
