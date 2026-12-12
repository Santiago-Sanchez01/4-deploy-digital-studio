import Image from "next/image";
import Link from "next/link";
import { Camera, ArrowUpRight } from "lucide-react";
import { studio } from "@/config/studio";
import styles from "@/app/contacto/contact-page.module.css";

function Wordmark() {
  return <Link href="/" className={styles.wordmark} aria-label="4Deploy Studio, inicio">
    <Image src="/brand/4deploy-badge.webp" width={38} height={38} alt="" className={styles.brandBadge}/>
    <span>4Deploy<span>.</span></span>
  </Link>;
}
export function ContactHeader() {
  return <header className={styles.header}>
    <Wordmark/>
    <div className={styles.nav}>
      <p>Estudio digital <span aria-hidden>·</span> Argentina</p>
      <a className={styles.profileLink} href={studio.instagramProfile} aria-label="Instagram de 4Deploy"><Camera size={17} aria-hidden/><span>Instagram</span><ArrowUpRight className={styles.profileArrow} size={13} aria-hidden/></a>
    </div>
  </header>;
}
export function ContactFooter() {
  return <footer className={styles.footer}>
    <div><Wordmark/><p>Diseño y desarrollo web · Argentina</p></div>
    <div><strong>Tu idea. Nuestro próximo desafío.</strong><p>© {new Date().getFullYear()} 4Deploy</p></div>
    <nav aria-label="Información del estudio"><a href={studio.instagramProfile}>Instagram</a><Link href="/privacidad">Aviso de privacidad</Link></nav>
  </footer>;
}
