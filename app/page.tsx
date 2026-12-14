import { siteUrl } from "./site-info";
import PhinixCredit from "./PhinixCredit";
import WhatsAppIcon from "./WhatsAppIcon";
import ProjectComparison from "./ProjectComparison";
import LegalLinks from "./LegalLinks";

const services = [
  {
    number: "01",
    icon: "clearance",
    title: "Entrümpelung & Haushaltsauflösung",
    text: "Von einzelnen Räumen bis zur vollständigen Haushaltsauflösung – Umfang und Vorgehen werden vorab persönlich abgestimmt.",
    slug: "entruempelung",
    linkLabel: "Entrümpelung im Detail",
    details: [
      "Keller, Dachboden und Garage",
      "Wohnungen und komplette Haushalte",
      "Besenreine Übergabe nach Absprache",
    ],
  },
  {
    number: "02",
    icon: "garden",
    title: "Garten- & Grünpflege",
    text: "Einmalige Unterstützung oder wiederkehrende Pflege für private Gärten, Grundstücke und kleinere Grünflächen.",
    slug: "gartenpflege",
    linkLabel: "Gartenpflege im Detail",
    details: [
      "Rasen- und Beetpflege",
      "Hecken-, Strauch- und Baumschnitt",
      "Grünschnitt nach Vereinbarung",
    ],
  },
  {
    number: "03",
    icon: "cleaning",
    title: "Reinigung",
    text: "Gründliche Reinigung für ausgewählte Innen- und Außenbereiche – passend zu Fläche, Material und Verschmutzung.",
    slug: "reinigung",
    linkLabel: "Reinigung im Detail",
    details: [
      "Terrassen, Wege und Einfahrten",
      "Gemeinschafts- und Außenflächen",
      "Hochdruckreinigung nach Materialprüfung",
    ],
  },
  {
    number: "04",
    icon: "caretaker",
    title: "Hausmeisterservice",
    text: "Ein verlässlicher Ansprechpartner für regelmäßig anfallende Aufgaben rund um Immobilie und Grundstück.",
    slug: "hausmeisterservice",
    linkLabel: "Hausmeisterservice im Detail",
    details: [
      "Kontrollgänge nach Vereinbarung",
      "Pflege von Außenbereichen",
      "Kleine Handgriffe und Koordination",
    ],
  },
  {
    number: "05",
    icon: "transport",
    title: "Transporte & Abholungen",
    text: "Abholung, Tragehilfe und Transport sperriger Gegenstände in Bottrop und der näheren Umgebung.",
    slug: "transporte",
    linkLabel: "Transporte im Detail",
    details: [
      "Möbel und sperrige Gegenstände",
      "Abholungen und Lieferfahrten",
      "Geschütztes Verladen nach Absprache",
    ],
  },
];

type ServiceIconName = (typeof services)[number]["icon"];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "clearance") {
    return <svg {...common}><path d="M10 23 32 11l22 12-22 12L10 23Z"/><path d="M10 23v24l22 12 22-12V23M32 35v24"/><path d="m22 17 22 12"/></svg>;
  }
  if (name === "garden") {
    return <svg {...common}><path d="M12 49c18 1 34-9 40-35-25 2-39 13-40 35Z"/><path d="M15 48c10-10 18-17 33-29"/><path d="M28 37c-1-6-1-10 0-15M36 31c5 0 9 1 13 3"/></svg>;
  }
  if (name === "cleaning") {
    return <svg {...common}><path d="M16 17h20l5 8-10 5H16V17Z"/><path d="M22 30v21h18"/><path d="M42 34h10M45 42h12M42 50h10"/><circle cx="14" cy="51" r="4"/></svg>;
  }
  if (name === "caretaker") {
    return <svg {...common}><path d="M25 11a14 14 0 0 0 13 20L55 48 48 55 31 38A14 14 0 0 0 11 25l9 5 9-9-4-10Z"/><path d="m43 46 3-3"/></svg>;
  }
  return <svg {...common}><path d="M7 17h33v28H7zM40 28h9l8 9v8H40z"/><circle cx="18" cy="48" r="5"/><circle cx="48" cy="48" r="5"/><path d="M12 24h19M12 31h13"/></svg>;
}

const workImages = [
  {
    src: "/services/baumschnitt.webp",
    srcSet: "/services/baumschnitt-480.webp 480w, /services/baumschnitt.webp 1020w",
    width: 1020,
    height: 680,
    title: "Baumschnitt",
    detail: "Sicher & fachgerecht",
    alt: "Eine frische Schnittstelle an einem Obstbaumast im Garten.",
  },
  {
    src: "/services/gartenarbeit.webp",
    srcSet: "/services/gartenarbeit-768.webp 768w, /services/gartenarbeit.webp 1536w",
    width: 1536,
    height: 1024,
    title: "Gartenarbeit",
    detail: "Sauber gepflegt",
    alt: "Eine Schubkarre mit Heckenschnitt steht auf einem Gartenweg zwischen Backsteinhäusern.",
  },
  {
    src: "/services/entruempelung.webp",
    srcSet: "/services/entruempelung-480.webp 480w, /services/entruempelung.webp 1152w",
    width: 1152,
    height: 768,
    title: "Entrümpelung",
    detail: "Geordnet angepackt",
    alt: "Kartons, ein Holzstuhl und eine Sackkarre in einem teilweise geräumten Keller.",
  },
  {
    src: "/services/transport.webp",
    srcSet: "/services/transport-480.webp 480w, /services/transport.webp 1152w",
    width: 1152,
    height: 768,
    title: "Transport",
    detail: "Geschützt verladen",
    alt: "Eine gesicherte Kommode im offenen Laderaum eines Transporters.",
  },
  {
    src: "/services/hochdruckreinigung.webp",
    srcSet: "/services/hochdruckreinigung-480.webp 480w, /services/hochdruckreinigung.webp 1200w",
    width: 1200,
    height: 800,
    title: "Hochdruckreinigung",
    detail: "Sichtbar sauber",
    alt: "Ein runder Flächenreiniger auf nassem Hofpflaster vor einer Backsteinmauer.",
  },
];

const faqs = [
  {
    question: "Welche Leistungen bietet N-Service in Bottrop an?",
    answer:
      "N-Service übernimmt Entrümpelungen und Haushaltsauflösungen, Garten- und Grünpflege, Reinigungsarbeiten, Hausmeisterservice sowie Transporte und Abholungen.",
  },
  {
    question: "In welchem Gebiet ist N-Service im Einsatz?",
    answer:
      "Der Schwerpunkt liegt in Bottrop-Kirchhellen und der näheren Umgebung, dazu gehören das übrige Bottrop, Gladbeck, Dorsten und Gelsenkirchen.",
  },
  {
    question: "Wie erhalte ich ein Angebot?",
    answer:
      "Am schnellsten per WhatsApp: Beschreiben Sie kurz die Aufgabe und senden Sie bei Bedarf Fotos. Alternativ erreichen Sie Viktor Nesterenko telefonisch oder per E-Mail.",
  },
  {
    question: "Sind auch einzelne und kurzfristige Einsätze möglich?",
    answer:
      "Ja. Umfang und Termin werden persönlich abgestimmt. Fragen Sie Ihren gewünschten Einsatz am besten direkt an.",
  },
  {
    question: "Welche Informationen helfen bei einer schnellen Einschätzung?",
    answer:
      "Nennen Sie den Einsatzort, die gewünschte Leistung und den ungefähren Umfang. Fotos per WhatsApp helfen dabei, die Aufgabe vorab besser einzuordnen.",
  },
  {
    question: "Kann ich mehrere Leistungen miteinander kombinieren?",
    answer:
      "Ja. Zum Beispiel lassen sich Gartenpflege, Abholung und Reinigung in einer Anfrage zusammenfassen. N-Service stimmt den passenden Ablauf persönlich mit Ihnen ab.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${siteUrl}/#betrieb`,
  name: "N-Service",
  logo: `${siteUrl}/favicon.png`,
  image: `${siteUrl}/og.jpg`,
  description:
    "Service rund ums Haus: Entrümpelung, Gartenpflege, Reinigung, Hausmeisterservice und Transporte.",
  url: siteUrl,
  telephone: "+491792273411",
  email: "info@n-service-bottrop.de",
  founder: { "@type": "Person", name: "Viktor Nesterenko" },
  areaServed: ["Bottrop", "Kirchhellen", "Gladbeck", "Dorsten", "Gelsenkirchen"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Feldhausener Straße 140",
    postalCode: "46244",
    addressLocality: "Bottrop",
    addressRegion: "Nordrhein-Westfalen",
    addressCountry: "DE",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Leistungen von N-Service",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${siteUrl}/leistungen/${service.slug}#leistung`,
        name: service.title,
        url: `${siteUrl}/leistungen/${service.slug}`,
      },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="N-Service Startseite">
          <span className="brand-mark">N<span>✓</span></span>
          <span className="brand-name">N-SERVICE</span>
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#leistungen">Leistungen</a>
          <a href="#vorher-nachher">Vorher &amp; Nachher</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#gebiet">Einsatzgebiet</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="header-call" href="tel:+491792273411">
          Jetzt anrufen
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Bottrop-Kirchhellen & Umgebung</p>
          <h1>Alles rund ums Haus.<br /><em>Aus einer Hand.</em></h1>
          <p className="hero-text">
            Viktor Nesterenko ist Ihr Ansprechpartner für Entrümpelung, Gartenpflege
            und Hausmeisterservice in Bottrop. Auch für Reinigung und Transporte
            können Sie ihn direkt anfragen.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://wa.me/491792273411?text=Hallo%20N-Service%2C%20ich%20m%C3%B6chte%20eine%20Leistung%20anfragen.">
              <WhatsAppIcon /> Angebot per WhatsApp
            </a>
            <a className="button button-ghost" href="tel:+491792273411">+49 179 2273411</a>
          </div>
          <div className="trust-row" aria-label="Vorteile">
            <span>✓ Unverbindliche Anfrage</span>
            <span>✓ Flexible Termine</span>
            <span>✓ Persönlicher Kontakt</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="N-Service – zuverlässig, flexibel und sauber">
          <div className="signal signal-one" />
          <div className="signal signal-two" />
          <div className="service-card">
            <p>Ihr Ansprechpartner</p>
            <strong>Viktor<br />Nesterenko</strong>
            <span>Inhaber</span>
          </div>
          <div className="area-card">
            <span className="pin" aria-hidden="true">●</span>
            <div><small>Einsatzgebiet</small><strong>Bottrop & Umgebung</strong></div>
          </div>
          <div className="brand-panel">
            <span className="panel-n">N<span>✓</span></span>
            <p>Zuverlässig.<br />Flexibel. Sauber.</p>
          </div>
        </div>
      </section>

      <div className="service-strip" aria-label="Leistungsübersicht">
        <span>Entrümpelung</span><i>•</i><span>Gartenpflege</span><i>•</i>
        <span>Reinigung</span><i>•</i><span>Hausmeisterservice</span><i>•</i><span>Transporte</span>
      </div>

      <section className="section services" id="leistungen">
        <div className="section-heading">
          <p className="kicker">Leistungen</p>
          <h2>Unsere Leistungen<br />in Bottrop.</h2>
          <p>Wählen Sie die passende Leistung. Auf jeder Seite erfahren Sie, welche Arbeiten wir übernehmen und welche Angaben für ein Angebot helfen.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-item" key={service.number}>
              <div className="service-top">
                <span>{service.number}</span>
                <i className="service-icon"><ServiceIcon name={service.icon} /></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <ul>
                {service.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
              <a className="service-detail-link" href={`/leistungen/${service.slug}`}>{service.linkLabel}</a>
            </article>
          ))}
        </div>
        <div className="service-note">
          <div>
            <span>?</span>
            <p><strong>Nicht sicher, welche Leistung passt?</strong> Ein Foto und zwei Sätze zur Aufgabe reichen für den ersten Kontakt.</p>
          </div>
          <a href="https://wa.me/491792273411?text=Hallo%20N-Service%2C%20ich%20m%C3%B6chte%20mein%20Projekt%20kurz%20zeigen.">Projekt per WhatsApp zeigen</a>
        </div>
      </section>

      <div id="einsatz">
        <ProjectComparison />
      </div>

      <section className="showcase work-examples">
        <div className="showcase-heading">
          <div>
            <h2>Weitere Einsatzbeispiele</h2>
          </div>
          <p>
            Die KI-generierten Beispielbilder zeigen typische Aufgaben aus der Gartenpflege,
            der Entrümpelung, dem Transport und der Reinigung.
          </p>
        </div>
        <div className="showcase-grid">
          {workImages.map((image, index) => (
            <figure className={`showcase-card card-${index + 1}`} key={image.src}>
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes={`(max-width: 760px) calc(100vw - 44px), (max-width: 1000px) 45vw, ${index === 0 ? "min(53vw, 745px)" : index === 1 ? "min(38vw, 530px)" : "min(30vw, 420px)"}`}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{image.title}</strong>
                <small>{image.detail}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="process" id="ablauf">
        <div className="process-intro">
          <p className="kicker">So einfach geht&apos;s</p>
          <h2>Kurze Wege.<br />Klare Absprachen.</h2>
          <a href="https://wa.me/491792273411?text=Hallo%20N-Service%2C%20ich%20m%C3%B6chte%20eine%20Leistung%20anfragen.">Per WhatsApp anfragen</a>
        </div>
        <ol className="steps">
          <li><span>01</span><div><strong>Anfrage senden</strong><p>Aufgabe kurz per WhatsApp, Telefon oder E-Mail beschreiben.</p></div></li>
          <li><span>02</span><div><strong>Details klären</strong><p>Umfang, Ort und passenden Termin persönlich abstimmen.</p></div></li>
          <li><span>03</span><div><strong>Wir packen an</strong><p>Die vereinbarte Leistung zuverlässig vor Ort erledigen.</p></div></li>
        </ol>
      </section>

      <section className="promise" aria-labelledby="promise-title">
        <div className="promise-copy">
          <p className="kicker">Darauf kommt es an</p>
          <h2 id="promise-title">Praktisch gedacht.<br />Persönlich gelöst.</h2>
          <p>Jede Aufgabe ist anders. Deshalb beginnt guter Service nicht mit einem Standardpaket, sondern mit einer klaren Abstimmung.</p>
        </div>
        <div className="promise-grid">
          <article><span className="geo geo-one" aria-hidden="true"/><strong>Passend statt pauschal</strong><p>Leistung und Umfang orientieren sich an der tatsächlichen Aufgabe vor Ort.</p></article>
          <article><span className="geo geo-two" aria-hidden="true"/><strong>Direkter Kontakt</strong><p>Sie sprechen persönlich mit Ihrem Ansprechpartner – vom ersten Foto bis zum Termin.</p></article>
          <article><span className="geo geo-three" aria-hidden="true"/><strong>Regional unterwegs</strong><p>Kurze Wege in Bottrop-Kirchhellen und im nördlichen Ruhrgebiet.</p></article>
          <article><span className="geo geo-four" aria-hidden="true"/><strong>Klar abgestimmt</strong><p>Aufgabe, Einsatzort und gewünschter Zeitraum werden vorab gemeinsam geklärt.</p></article>
        </div>
      </section>

      <section className="section local" id="gebiet">
        <div className="local-copy">
          <p className="kicker">Lokal für Sie da</p>
          <h2>Service in Bottrop-Kirchhellen und Umgebung.</h2>
          <p>
            Von Kirchhellen aus übernimmt N-Service Aufträge in ganz Bottrop sowie in
            Gladbeck, Dorsten und Gelsenkirchen. Nennen Sie bei der Anfrage Ihren
            Stadtteil oder Ihre Postleitzahl. Bei Abholungen helfen die Start- und
            Zieladresse, um die Fahrt zu planen.
          </p>
          <div className="locations" aria-label="Einsatzorte">
            <span>Bottrop</span><span>Kirchhellen</span><span>Gladbeck</span><span>Dorsten</span><span>Gelsenkirchen</span>
          </div>
        </div>
        <div className="local-graphic" aria-hidden="true">
          <div className="map-ring ring-a" />
          <div className="map-ring ring-b" />
          <div className="map-ring ring-c" />
          <div className="map-pin"><span>●</span><strong>BOTTROP</strong><small>N-SERVICE</small></div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="section-heading faq-heading">
          <p className="kicker">Häufige Fragen</p>
          <h2>Schnell beantwortet.</h2>
          <p>Die wichtigsten Informationen zu Leistungen, Einsatzgebiet und Anfrage.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, "0")}</span>{faq.question}<i>+</i></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="contact" id="kontakt">
        <p className="kicker">Direkt anfragen</p>
        <h2>Was können wir<br /><em>für Sie anpacken?</em></h2>
        <p>Schreiben Sie kurz, worum es geht. Fotos helfen bei einer schnellen Einschätzung.</p>
        <div className="contact-actions">
          <a className="button button-light" href="https://wa.me/491792273411?text=Hallo%20N-Service%2C%20ich%20m%C3%B6chte%20eine%20Leistung%20anfragen."><WhatsAppIcon /> WhatsApp öffnen</a>
          <a className="contact-link" href="tel:+491792273411">+49 179 2273411</a>
          <a className="contact-link" href="mailto:info@n-service-bottrop.de">info@n-service-bottrop.de</a>
        </div>
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark">N<span>✓</span></span><span>N-SERVICE</span></div>
        <p>Entrümpelung · Garten · Reinigung · Hausmeisterservice · Transporte</p>
        <div className="footer-details"><span>Viktor Nesterenko · Inhaber</span><span>Bottrop-Kirchhellen & Umgebung</span><span>Termine nach Vereinbarung</span></div>
        <div className="footer-bottom">
          <LegalLinks />
          <PhinixCredit />
        </div>
      </footer>

      <a className="mobile-whatsapp" href="https://wa.me/491792273411?text=Hallo%20N-Service%2C%20ich%20m%C3%B6chte%20eine%20Leistung%20anfragen." aria-label="N-Service per WhatsApp kontaktieren">
        <WhatsAppIcon /> WhatsApp
      </a>
    </main>
  );
}
