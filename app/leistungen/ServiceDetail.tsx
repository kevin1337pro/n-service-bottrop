import type { Metadata } from "next";
import Link from "next/link";
import { siteUrl } from "../site-info";
import WhatsAppIcon from "../WhatsAppIcon";
import PhinixCredit from "../PhinixCredit";
import LegalLinks from "../LegalLinks";
import ProjectComparison from "../ProjectComparison";
import type { ServicePage } from "./service-data";
import styles from "./service-detail.module.css";

export function serviceMetadata(service: ServicePage): Metadata {
  const url = `${siteUrl}/leistungen/${service.slug}`;
  const title = `${service.seoTitle} | N-Service`;
  const image = {
    url: `${siteUrl}/services/${service.image.file}.webp`,
    width: service.image.width,
    height: service.image.height,
    alt: service.image.alt,
  };
  return {
    title: { absolute: title },
    description: service.description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "de_DE", siteName: "N-Service Bottrop", title, description: service.description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description: service.description, images: [image] },
  };
}

export default function ServiceDetail({ service }: { service: ServicePage }) {
  const url = `${siteUrl}/leistungen/${service.slug}`;
  const { file, smallWidth, width, height, alt } = service.image;
  const whatsapp = `https://wa.me/491792273411?text=${encodeURIComponent(service.message)}`;
  const breadcrumbs = [
    { name: "Startseite", href: "/" },
    { name: "Leistungen", href: "/#leistungen" },
    { name: service.shortTitle, href: `/leistungen/${service.slug}` },
  ];
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${url}#leistung`, url,
        name: service.title, serviceType: service.shortTitle, description: service.description,
        provider: { "@id": `${siteUrl}/#betrieb` },
        areaServed: "Bottrop und Umgebung", image: `${siteUrl}/services/${file}.webp`,
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#brotkrumen`,
        itemListElement: breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem", position: index + 1, name: crumb.name, item: `${siteUrl}${crumb.href}`,
        })),
      },
    ],
  };
  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a className={styles.skip} href="#inhalt">Zum Inhalt springen</a>
      <header className={styles.header}>
        <Link className="brand" href="/" aria-label="N-Service Startseite">
          <span className="brand-mark" aria-hidden="true">N<span>✓</span></span>
          <span className="brand-name">N-SERVICE</span>
        </Link>
        <nav className={styles.navigation} aria-label="Hauptnavigation">
          <Link href="/#leistungen">Leistungen</Link><Link href="/#kontakt">Kontakt</Link>
        </nav>
      </header>
      <main id="inhalt">
        <div className={styles.wrap}>
          <nav className={styles.breadcrumb} aria-label="Brotkrumennavigation">
            <ol>{breadcrumbs.map((crumb, index) => (
              <li key={crumb.href}>{index === breadcrumbs.length - 1
                ? <span aria-current="page">{crumb.name}</span>
                : <Link href={crumb.href}>{crumb.name}</Link>}</li>
            ))}</ol>
          </nav>
          <section className={styles.hero} aria-labelledby="leistung">
            <div>
              <p className={styles.location}>Bottrop-Kirchhellen &amp; Umgebung</p>
              <h1 id="leistung">{service.title}</h1>
              <p className={styles.intro}>{service.intro}</p>
              <a className={styles.heroLink} href="#anfrage">{service.inquiry} <span aria-hidden="true">↓</span></a>
            </div>
            {/* Native image keeps the pre-sized public WebP variants on the static asset route. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.photo} src={`/services/${file}.webp`}
              srcSet={`/services/${file}-${smallWidth}.webp ${smallWidth}w, /services/${file}.webp ${width}w`}
              sizes="(max-width: 760px) 90vw, (max-width: 1400px) 40vw, 550px"
              alt={alt} width={width} height={height} fetchPriority="high" />
          </section>
        </div>
        <section className={styles.scope} aria-labelledby="umfang">
          <div className={styles.wrap}>
            <h2 id="umfang">{service.scopeHeading}</h2>
            <dl className={styles.tasks}>{service.tasks.map((task) => (
              <div key={task.title}><dt>{task.title}</dt><dd>{task.text}</dd></div>
            ))}</dl>
          </div>
        </section>
        {(service.slug === "gartenpflege" || service.slug === "entruempelung") && (
          <ProjectComparison key={service.slug} service={service.slug} />
        )}
        <section className={`${styles.wrap} ${styles.inquiry}`} id="anfrage" aria-labelledby="vorbereitung">
          <div>
            <h2 id="vorbereitung">{service.preparationHeading}</h2>
            <ul>{service.preparation.map((question) => <li key={question}>{question}</li>)}</ul>
          </div>
          <div className={styles.contact}>
            <h3>{service.inquiry}</h3>
            <p>Ihr Ansprechpartner in Bottrop-Kirchhellen ist Viktor Nesterenko.</p>
            <a className={styles.whatsapp} href={whatsapp}><WhatsAppIcon /> Per WhatsApp anfragen</a>
            <a className={styles.contactLink} href="tel:+491792273411">Anrufen · 0179 2273411</a>
            <a className={styles.contactLink} href="mailto:info@n-service-bottrop.de">info@n-service-bottrop.de</a>
          </div>
        </section>
      </main>
      <footer className={`${styles.wrap} ${styles.footer}`}>
        <Link className={styles.overviewLink} href="/#leistungen"><span aria-hidden="true">←</span> Alle Leistungen von N-Service</Link>
        <LegalLinks />
        <PhinixCredit />
      </footer>
    </div>
  );
}
