import type { ReactNode } from "react";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" className={diagonal ? "arrow diagonal" : "arrow"}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a href={href} className={`button ${secondary ? "button-secondary" : "button-primary"}`}>{children}<Arrow diagonal /></a>;
}

export function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return <p className="section-label"><span>{number} /</span> {children}</p>;
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return <a className={`logo${compact ? " logo-compact" : ""}`} href="#inicio" aria-label="4deploy, inicio">{compact ? "4" : "4deploy"}<span>.</span></a>;
}
