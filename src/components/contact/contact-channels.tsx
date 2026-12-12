"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { InstagramIcon } from "./instagram-icon";
import { studio } from "@/config/studio";
import styles from "@/app/contacto/contact-page.module.css";

export function ContactChannels() {
  const [status, setStatus] = useState<"idle"|"ok"|"manual">("idle");
  const selection = useRef<HTMLInputElement>(null);
  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(studio.email);
        setStatus("ok");
        return;
      }
      throw new Error("Clipboard unavailable");
    } catch {
      setStatus("manual");
      requestAnimationFrame(() => {
        const input = selection.current;
        input?.focus({ preventScroll: true });
        input?.select();
      });
    }
  }
  return (
    <section className={styles.channels} id="canales" aria-labelledby="channels-title">
      <div className={styles.channelHeading}>
        <p className={styles.eyebrow}><span/> OTROS CANALES</p>
        <h2 id="channels-title">También podés encontrarnos acá.</h2>
      </div>
      <div className={styles.channelGrid}>
        <article className={styles.channel}>
          <Mail className={styles.channelIcon} aria-hidden size={20}/>
          <div className={styles.channelData}><h3>Correo electrónico</h3><p>{studio.email}</p></div>
          <button type="button" className={styles.iconLink} aria-label="Copiar correo electrónico" onClick={copyEmail}>
            {status === "ok" ? <Check aria-hidden size={18}/> : <Copy aria-hidden size={18}/>} <span>Copiar</span>
          </button>
          <div className={styles.copyStatus} role="status">
            {status === "ok" && "Correo copiado."}
            {status === "manual" && <label>Copialo manualmente <input ref={selection} readOnly value={studio.email}/></label>}
          </div>
        </article>
        <article className={styles.channel}>
          <InstagramIcon className={styles.channelIcon}/>
          <div className={styles.channelData}><h3>Instagram</h3><p>{studio.instagramHandle}</p></div>
          <a className={styles.iconLink} href={studio.instagramDM} aria-label="Enviar un mensaje por Instagram"><span>Mensaje</span><ArrowUpRight aria-hidden size={17}/></a>
          <div className={styles.profileAlternative}><a href={studio.instagramProfile}>Ver perfil oficial <ArrowUpRight aria-hidden size={13}/></a></div>
        </article>
      </div>
    </section>
  );
}
