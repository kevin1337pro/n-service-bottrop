import LegalPage, { Address, Contact, legalMetadata } from "../LegalPage";

export const metadata = legalMetadata(
  "/datenschutz",
  "Datenschutzerklärung",
  "Wie N-Service Daten beim Websitebesuch, bei Kontaktanfragen und bei der Auftragsabwicklung verarbeitet und welche Rechte Sie haben.",
);

export default function Datenschutz() {
  return (
    <LegalPage title="Datenschutzerklärung">
      <section>
        <h2>Verantwortlicher</h2>
        <div>
          <strong>N-Service</strong>
          <Address />
          <Contact />
          <p>Für Fragen zum Datenschutz und zur Ausübung Ihrer Rechte erreichen Sie uns unter diesen Kontaktdaten.</p>
        </div>
      </section>
      <section>
        <h2>Aufruf der Website und Hosting</h2>
        <div>
          <p>
            Wir stellen diese Website über ChatGPT Sites von OpenAI Ireland Limited, Dublin, Irland, bereit.
            Cloudflare, unter anderem Cloudflare, Inc., USA, liefert die Inhalte aus und schützt die Website vor Angriffen.
          </p>
          <p>
            Beim Aufruf erhalten die technischen Dienstleister Ihre IP-Adresse, Datum und Uhrzeit, die angeforderte
            Adresse, übertragene Datenmenge und den Antwortstatus. Je nach Browser werden auch Informationen
            zum Gerät, zum Betriebssystem und zur zuvor besuchten Seite übermittelt. Sicherheitsprüfungen
            können zusätzlich technische Merkmale des Browsers und das Muster der Zugriffe auswerten.
          </p>
          <p>
            Wir benötigen diese Daten, um die Seite anzuzeigen, Fehler zu beheben und Angriffe abzuwehren.
            Das ist unser berechtigtes Interesse nach Art. 6 Abs. 1 Buchst. f DSGVO. Ohne die erforderlichen
            Verbindungsdaten kann die Website nicht ausgeliefert werden. Technische Protokolle werden so lange
            benötigt, wie es für Betrieb und Sicherheit erforderlich ist. Bei konkreten Vorfällen kann die
            Speicherung bis zur Klärung und gegebenenfalls zur Durchsetzung von Ansprüchen dauern.
          </p>
          <p>
            Weitere Informationen finden Sie bei{" "}
            <a href="https://help.openai.com/en/articles/20001340-complying-with-data-protection-laws-for-chatgpt-sites">OpenAI zu ChatGPT Sites</a>
            {" "}und in der <a href="https://www.cloudflare.com/privacypolicy/">Datenschutzerklärung von Cloudflare</a>.
          </p>
        </div>
      </section>
      <section>
        <h2>Cookies und Browserspeicher</h2>
        <div>
          <p>
            Cloudflare kann das Cookie <code>__cf_bm</code> setzen, um automatisierte, missbräuchliche
            Zugriffe zu erkennen. Es läuft nach 30 Minuten Inaktivität ab. Nach einer Sicherheitsprüfung kann
            {" "}<code>cf_clearance</code> das Ergebnis für die konfigurierte Prüfdauer speichern. So muss die Prüfung
            nicht bei jedem Seitenaufruf wiederholt werden. Die Gültigkeit kann sich nach einer erneuten Prüfung verlängern.
          </p>
          <p>
            Um wiederholte Ladefehler zu vermeiden, kann die Website die aufgerufene Adresse vorübergehend
            im Sitzungsspeicher des Browsers ablegen. Der Eintrag wird nach erfolgreichem Laden oder spätestens
            mit dem Ende der Tab-Sitzung entfernt.
          </p>
          <p>
            Für diese technisch notwendigen Funktionen gilt § 25 Abs. 2 Nr. 2 TDDDG. Die weitere
            Verarbeitung beruht auf unserem berechtigten Interesse an einer sicheren und funktionsfähigen Website
            nach Art. 6 Abs. 1 Buchst. f DSGVO. Wir setzen keine Werbe- oder Analyse-Tracker ein.
            Bilder und Schriftarten laden von unserer eigenen Domain.
          </p>
          <p><a href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/">Informationen zu den Cloudflare-Cookies</a></p>
        </div>
      </section>
      <section>
        <h2>Kontakt und Aufträge</h2>
        <div>
          <p>
            Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben, um Ihnen zu antworten,
            den Aufwand einzuschätzen, ein Angebot zu erstellen oder einen Auftrag auszuführen und abzurechnen.
            Dazu können Ihr Name, Ihre Telefonnummer, Ihre E-Mail-Adresse, der Einsatzort, Terminwünsche,
            Nachrichten, Fotos und Rechnungsdaten gehören. Je nach Kontaktweg verarbeiten auch Telefon-,
            E-Mail- oder IT-Dienstleister die für die Übermittlung erforderlichen Daten.
          </p>
          <p>
            Bei einer konkreten Angebotsanfrage oder einem Vertrag mit Ihnen ist die Rechtsgrundlage
            Art. 6 Abs. 1 Buchst. b DSGVO. Sonstige Anliegen bearbeiten wir nach Art. 6 Abs. 1 Buchst. f
            DSGVO, weil wir ein berechtigtes Interesse daran haben, Anfragen zu beantworten und geschäftliche
            Kontakte zu pflegen.
          </p>
          <p>
            Sie entscheiden, wie Sie Kontakt aufnehmen. Ohne einen Rückkanal können wir nicht antworten.
            Für ein Angebot oder einen Auftrag brauchen wir die dafür erforderlichen Angaben, etwa den Einsatzort.
            Fotos sind freiwillig. Bitte zeigen Sie darauf nur den Arbeitsbereich und vermeiden Sie erkennbare
            Personen, Kennzeichen und persönliche Unterlagen.
          </p>
        </div>
      </section>
      <section id="whatsapp">
        <h2>WhatsApp und externe Links</h2>
        <div>
          <p>
            Die WhatsApp-Schaltflächen sind Links zu einem Dienst der WhatsApp Ireland Limited,
            Merrion Road, Dublin 4, D04 X2K5, Irland. Erst wenn Sie den Link öffnen, wird eine Verbindung
            zu WhatsApp hergestellt. Dabei erhält der Dienst insbesondere Ihre IP-Adresse, Browserdaten
            und die aufgerufene Adresse mit unserer Rufnummer und dem vorgeschlagenen Nachrichtentext.
            Sie entscheiden selbst, ob Sie eine Nachricht absenden.
          </p>
          <p>
            Wenn Sie uns schreiben, erhalten wir Ihre Telefonnummer, die Nachricht, gegebenenfalls
            freigegebene Profildaten und Anhänge. Wir verwenden diese Angaben wie unter „Kontakt und
            Aufträge“ beschrieben. Alternativ erreichen Sie uns per Telefon oder E-Mail.
            WhatsApp verarbeitet Nutzungs- und Verbindungsdaten auch in eigener Verantwortung.
            Einzelheiten finden Sie in der <a href="https://www.whatsapp.com/legal/privacy-policy-eea?lang=de_DE">Datenschutzrichtlinie von WhatsApp</a>.
          </p>
          <p>
            Auch bei anderen externen Links, etwa zu Phinix.Media, erhält der jeweilige Anbieter beim Öffnen
            die für den Aufruf erforderlichen Verbindungsdaten. Für die Verarbeitung auf der Zielseite ist deren Betreiber verantwortlich.
          </p>
        </div>
      </section>
      <section>
        <h2>Übermittlung außerhalb des Europäischen Wirtschaftsraums</h2>
        <div>
          <p>
            Beim Hosting, beim Schutz der Website und bei der Nutzung von WhatsApp können Daten unter anderem
            in den USA verarbeitet werden. Für entsprechend zertifizierte US-Empfänger kann der
            Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework nach Art. 45 DSGVO gelten.
            Soweit kein Angemessenheitsbeschluss greift, kommen insbesondere die Standardvertragsklauseln
            der EU-Kommission nach Art. 46 Abs. 2 Buchst. c DSGVO zum Einsatz.
          </p>
          <p>
            Informationen dazu finden Sie in den <a href="https://openai.com/policies/data-processing-addendum/">Datenschutzbedingungen von OpenAI</a>
            {" "}und den oben verlinkten Datenschutzhinweisen der Anbieter. Auskunft über die für unsere Übermittlungen
            geltenden Garantien und eine Kopie erhalten Sie über unsere Kontaktadresse.
          </p>
        </div>
      </section>
      <section>
        <h2>Wie lange wir Anfragen und Unterlagen aufbewahren</h2>
        <div>
          <p>
            Wir löschen Anfragen und mitgeschickte Fotos, sobald das Anliegen erledigt ist und wir die Daten
            für den Auftrag nicht mehr benötigen. Soweit Unterlagen zur Geltendmachung oder Abwehr von
            Rechtsansprüchen erforderlich sind, bewahren wir sie bis zum Ablauf der maßgeblichen Verjährungsfrist
            oder bis zum Abschluss eines laufenden Verfahrens auf. Rechtsgrundlage ist Art. 6 Abs. 1 Buchst. f DSGVO.
          </p>
          <p>
            Gesetzlich aufzubewahrende Geschäftsbriefe speichern wir regelmäßig sechs Jahre, Rechnungen und
            Buchungsbelege regelmäßig acht Jahre, jeweils ab Ende des betreffenden Kalenderjahres.
            Grundlage sind Art. 6 Abs. 1 Buchst. c DSGVO, § 147 AO und § 14b UStG. Soweit erforderlich,
            erhalten unsere Steuerberatung und die zuständigen Behörden diese Unterlagen.
          </p>
        </div>
      </section>
      <section>
        <h2>Ihre Rechte</h2>
        <div>
          <p>
            Sie können gemäß Art. 15 bis 20 DSGVO unter den jeweiligen Voraussetzungen Auskunft, Berichtigung,
            Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit verlangen. Eine erteilte Einwilligung
            können Sie jederzeit für die Zukunft widerrufen. Die Verarbeitung bis zum Widerruf bleibt rechtmäßig.
          </p>
          <p>Wir treffen keine ausschließlich automatisierten Entscheidungen mit rechtlicher oder vergleichbar erheblicher Wirkung für Sie und erstellen keine Kundenprofile.</p>
        </div>
      </section>
      <section>
        <h2>Widerspruch nach Art. 21 DSGVO</h2>
        <div>
          <p>
            <strong>Sie können einer Verarbeitung auf Grundlage berechtigter Interessen jederzeit aus Gründen
            widersprechen, die sich aus Ihrer besonderen Situation ergeben.</strong> Wir verarbeiten die betreffenden Daten
            dann nur weiter, wenn wir zwingende schutzwürdige Gründe nachweisen, die Ihre Interessen, Rechte
            und Freiheiten überwiegen, oder wenn wir die Daten für Rechtsansprüche benötigen.
          </p>
          <p>Sie können Ihren Widerspruch zum Beispiel an <a href="mailto:info@n-service-bottrop.de">info@n-service-bottrop.de</a> richten.</p>
        </div>
      </section>
      <section>
        <h2>Beschwerderecht</h2>
        <div>
          <p>
            Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstößt,
            können Sie sich nach Art. 77 DSGVO bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere
            an Ihrem Aufenthaltsort, Ihrem Arbeitsplatz oder am Ort des vermuteten Verstoßes. In Nordrhein-Westfalen
            ist die <a href="https://www.ldi.nrw.de/beschwerde">Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</a> zuständig.
          </p>
          <p>Stand vom 11. Dezember 2026</p>
        </div>
      </section>
    </LegalPage>
  );
}
