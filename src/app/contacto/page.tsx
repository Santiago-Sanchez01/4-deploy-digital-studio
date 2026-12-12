import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactHeader, ContactFooter } from "@/components/contact/contact-layout";
import { getFormspreeEndpoint } from "@/lib/contact-server";
import { studio } from "@/config/studio";
import styles from "./contact-page.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: studio.title,
  description: studio.description,
  alternates: { canonical: "/contacto" },
  openGraph: { title: studio.title, description: studio.description, url: "/contacto", locale: "es_AR", type: "website" },
  twitter: { card: "summary_large_image" },
};
export default function ContactPage() {
  return <div className={styles.page}>
    <ContactHeader />
    <main id="main" className={styles.main}>
      <section className={styles.hero} aria-labelledby="intro">
        <div className={styles.horizon} aria-hidden="true" />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span aria-hidden="true" /> DISEÑO &amp; DESARROLLO WEB</p>
          <h1 id="intro">Las grandes ideas empiezan con una <em>conversación.</em></h1>
          <p className={styles.description}>Contanos qué tenés en mente. Diseñamos experiencias digitales que conectan tus ideas con las necesidades de tu negocio.</p>
          <a className={styles.cta} href="#consulta">Contanos tu proyecto <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <div className={styles.contactStage}>
        <ContactForm enabled={Boolean(getFormspreeEndpoint(process.env.FORMSPREE_ENDPOINT))} />
        <aside className={styles.contactAside} aria-label="Cómo empezamos">
          <p className={styles.eyebrow}><span aria-hidden="true" /> EL PRIMER PASO</p>
          <p className={styles.asideTitle}>Empecemos por lo que querés lograr.</p>
          <p className={styles.asideCopy}>Una idea suelta o un proyecto definido: contanos en qué punto estás y vemos juntos cómo seguir.</p>
          <a className={styles.asideLink} href="#canales">Ver otros canales <ArrowUpRight size={15} aria-hidden="true" /></a>
        </aside>
      </div>
      <ContactChannels />
    </main>
    <ContactFooter />
  </div>;
}
