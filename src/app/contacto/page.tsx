import type { Metadata } from "next";
import { ArrowDown } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactHeader, ContactFooter } from "@/components/contact/contact-layout";
import { PlanetBackground } from "@/components/sections/planet-background";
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
      <div className={styles.grid}>
        <section className={styles.hero} aria-labelledby="intro">
          <p className={styles.eyebrow}><span/> DISEÑO &amp; DESARROLLO WEB</p>
          <h1 id="intro">Las grandes ideas empiezan con una <em>conversación.</em></h1>
          <p className={styles.description}>Contanos qué tenés en mente. Diseñamos experiencias digitales que conectan tus ideas con las necesidades de tu negocio.</p>
          <a className={styles.cta} href="#consulta">Contanos tu proyecto <ArrowDown size={17} aria-hidden /></a>
          <div className={styles.horizon}><PlanetBackground /></div>
        </section>
        <ContactForm enabled={Boolean(getFormspreeEndpoint(process.env.FORMSPREE_ENDPOINT))} />
      </div>
      <ContactChannels />
    </main>
    <ContactFooter />
  </div>;
}
