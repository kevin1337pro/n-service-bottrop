import type { ReactNode } from "react";
import type { Metadata } from "next";
import LegalLinks from "./LegalLinks";
import PhinixCredit from "./PhinixCredit";
import { siteUrl } from "./site-info";
import styles from "./legal.module.css";

export function legalMetadata(path: string, title: string, description: string): Metadata {
  const url = siteUrl + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: false, follow: true },
    openGraph: { type: "website", locale: "de_DE", siteName: "N-Service Bottrop", title, description, url },
    twitter: { card: "summary", title, description },
  };
}

export function Address({ owner = false }: { owner?: boolean }) {
  return (
    <address>
      {owner && "Inhaber: "}Viktor Nesterenko<br />
      Feldhausener Straße 140<br />
      46244 Bottrop<br />
      Deutschland
    </address>
  );
}

export function Contact() {
  return (
    <p>
      Telefon <a href="tel:+491792273411">+49 179 2273411</a><br />
      E-Mail <a href="mailto:info@n-service-bottrop.de">info@n-service-bottrop.de</a>
    </p>
  );
}

export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className={styles.header}>
        <a className="brand" href="/" aria-label="N-Service Startseite">
          <span className="brand-mark" aria-hidden="true">N<span>✓</span></span>
          <span className="brand-name">N-SERVICE</span>
        </a>
        <a href="/">Zur Startseite</a>
      </header>
      <main>
        <div className={styles.title}>
          <p className="kicker">N-Service Bottrop</p>
          <h1>{title}</h1>
        </div>
        <div className={styles.paper}>
          <div className={styles.content}>{children}</div>
        </div>
      </main>
      <footer className={styles.footer}>
        <LegalLinks />
        <PhinixCredit />
      </footer>
    </>
  );
}
