import type { Metadata } from "next";
import Link from "next/link";
import { ContactHeader, ContactFooter } from "@/components/contact/contact-layout";
import { studio } from "@/config/studio";
import styles from "../contacto/contact-page.module.css";

export const metadata: Metadata = {
  title: "Aviso de privacidad | 4Deploy Studio",
  description: "Cómo usamos los datos de contacto que enviás a 4Deploy Studio.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacyPage(){
  return <div className={styles.page}>
    <ContactHeader/>
    <main id="main" className={styles.privacy}>
      <p className={styles.eyebrow}><span/> TUS DATOS</p>
      <h1>Aviso de privacidad</h1>
      <p>4Deploy Studio, Argentina, utiliza los datos del formulario para leer tu consulta, responderte y, si corresponde, preparar una propuesta. No usamos este formulario para suscribirte a publicidad.</p>
      <h2>Qué datos se envían</h2>
      <p>Tu nombre, correo, servicio de interés, mensaje y, si lo indicás, el nombre de tu negocio. No incluyas contraseñas, datos de pago, documentos ni información sensible.</p>
      <h2>Cómo se gestiona la consulta</h2>
      <p>Cuando el formulario está habilitado, el servidor de 4Deploy reenvía tu consulta a Formspree, que la procesa y notifica al correo del estudio. No guardamos una copia en una base de datos propia. Formspree puede procesar datos fuera de Argentina conforme a su <a href="https://formspree.io/legal/privacy-policy/">política de privacidad</a>.</p>
      <h2>Cómo contactarnos por tus datos</h2>
      <p>Para consultar, corregir o pedir la eliminación de tus datos, escribinos a <a href={`mailto:${studio.email}`}>{studio.email}</a>.</p>
      <Link href="/contacto" className={styles.cta}>Volver al contacto</Link>
    </main>
    <ContactFooter/>
  </div>;
}
