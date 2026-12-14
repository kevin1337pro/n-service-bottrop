import LegalPage, { Address, Contact, legalMetadata } from "../LegalPage";

export const metadata = legalMetadata(
  "/impressum",
  "Impressum",
  "Anbieter und Kontaktdaten von N-Service, Inhaber Viktor Nesterenko in Bottrop.",
);

export default function Impressum() {
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <div>
          <strong>N-Service</strong>
          <Address owner />
        </div>
      </section>
      <section>
        <h2>Kontakt</h2>
        <Contact />
      </section>
      <section>
        <h2>Unternehmensform</h2>
        <p>Einzelunternehmen (Nebengewerbe)</p>
      </section>
      <section>
        <h2>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG</h2>
        <p>DE465157305</p>
      </section>
      <section>
        <h2>Tätigkeitsbereiche</h2>
        <ul>
          <li>Entrümpelung und Haushaltsauflösung</li>
          <li>Gebäudereinigung und Grundreinigung (inkl. Fenster- und Endreinigung)</li>
          <li>Garten- und Grünpflege (Rasenmähen, Heckenschnitt, leichte Gartenarbeiten)</li>
          <li>Hausmeisterservice (einfache Instandhaltungsarbeiten, Montage von vorgefertigten Möbeln und Küchen nach Anleitung, Kleinreparaturen ohne zulassungspflichtiges Handwerk)</li>
          <li>Umzugshilfe und Transporte (Kleintransporte, Möbeltransporte und Säuberungstransporte mit Transporter/Anhänger)</li>
        </ul>
      </section>
      <section>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <Address />
      </section>
    </LegalPage>
  );
}
