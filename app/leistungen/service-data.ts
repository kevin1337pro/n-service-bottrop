export interface ServicePage {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  description: string;
  intro: string;
  image: { file: string; width: number; height: number; smallWidth: number; alt: string };
  scopeHeading: string;
  tasks: readonly { title: string; text: string }[];
  preparationHeading: string;
  preparation: readonly string[];
  inquiry: string;
  message: string;
}

export const servicePages = [
  {
    slug: "entruempelung",
    title: "Entrümpelung und Haushaltsauflösung",
    shortTitle: "Entrümpelung",
    seoTitle: "Entrümpelung und Haushaltsauflösung in Bottrop",
    description: "Keller, Garage oder Wohnung in Bottrop räumen lassen. Klären Sie mit N-Service, was bleiben soll, wie die Räume erreichbar sind und wie Sie sie übergeben möchten.",
    intro: "Vielleicht muss nur das Kellerabteil leer werden. Bei einer Wohnungsauflösung stehen dagegen oft noch Möbel, persönliche Dinge und ein Übergabetermin im Raum. Mit Viktor Nesterenko legen Sie zuerst fest, was bleiben soll und welche Räume N-Service räumt.",
    image: { file: "entruempelung", width: 1152, height: 768, smallWidth: 480, alt: "Umzugskartons und eine Sackkarre in einem teilweise geräumten Keller." },
    scopeHeading: "Was wird geräumt?",
    tasks: [
      { title: "Keller, Dachboden oder Garage", text: "Nennen Sie die einzelnen Bereiche. Fotos vom Raum und vom Weg nach draußen helfen bei der Einschätzung. Gerade in Kellern ist wichtig, wie breit Tür und Treppe sind." },
      { title: "Eine Wohnung auflösen", text: "Gehen Sie die Zimmer vorab durch. Kennzeichnen Sie Möbel und Kartons, die Sie behalten oder Angehörigen übergeben möchten. So ist vor dem Räumen klar, welche Stücke wohin gehören." },
      { title: "Übergabe vereinbaren", text: "Brauchen Sie eine besenreine Übergabe, sprechen Sie das bei der Anfrage an. Ein fester Termin zur Schlüsselrückgabe gehört ebenfalls in die Planung." },
    ],
    preparationHeading: "Angaben für Ihre Räumung",
    preparation: ["Welche und wie viele Räume sollen leer werden?", "In welcher Etage liegen sie, und gibt es einen Aufzug?", "Welche Gegenstände bleiben, und wann muss die Übergabe erfolgen?"],
    inquiry: "Entrümpelung anfragen",
    message: "Hallo Herr Nesterenko, ich möchte eine Entrümpelung oder Haushaltsauflösung besprechen.",
  },
  {
    slug: "gartenpflege",
    title: "Garten- und Grünpflege",
    shortTitle: "Gartenpflege",
    seoTitle: "Gartenpflege, Heckenschnitt und Rasenpflege in Bottrop",
    description: "Rasen mähen, Beete pflegen oder Hecken schneiden lassen. N-Service stimmt Gartenarbeiten in Bottrop und Kirchhellen nach Fläche, Bewuchs und Zugang mit Ihnen ab.",
    intro: "Ein Rasen, der regelmäßig gemäht werden soll, braucht eine andere Planung als eine Hecke, die bis zum Gehweg reicht. Beschreiben Sie den Garten und was Sie sich nach dem Einsatz wünschen. N-Service übernimmt einzelne Arbeiten oder vereinbarte Pflegetermine.",
    image: { file: "baumschnitt", width: 1020, height: 680, smallWidth: 480, alt: "Frisch geschnittener Ast eines Obstbaums im Garten." },
    scopeHeading: "Welche Pflege braucht Ihr Garten?",
    tasks: [
      { title: "Rasen und Beete", text: "Für die Rasenpflege helfen die ungefähre Fläche und ein Foto vom aktuellen Bewuchs. Bei Beeten zeigen Sie uns am besten, welche Pflanzen stehen bleiben und welche Bereiche gepflegt werden sollen." },
      { title: "Hecken, Sträucher und Bäume", text: "Bei einer Hecke sind Länge, Höhe und der Platz auf beiden Seiten wichtig. Für Baumschnitt schicken Sie möglichst ein Bild des ganzen Baums und der betreffenden Äste. Wir besprechen, welcher Schnitt vor Ort möglich ist." },
      { title: "Grünschnitt und Zugang", text: "Kann das Schnittgut auf dem Grundstück bleiben oder wünschen Sie eine Abholung? Ein schmaler Seitengang oder Stufen zwischen Garten und Straße machen für den Abtransport einen Unterschied." },
    ],
    preparationHeading: "Für Ihren Gartentermin",
    preparation: ["Um welche Pflanzen oder Flächen geht es?", "Wie gelangen Personen und Geräte in den Garten?", "Wünschen Sie einen einzelnen Einsatz oder regelmäßige Pflege?"],
    inquiry: "Gartenpflege anfragen",
    message: "Hallo Herr Nesterenko, ich brauche Unterstützung bei der Gartenpflege und möchte die Arbeiten mit Ihnen besprechen.",
  },
  {
    slug: "reinigung",
    title: "Reinigung für Haus und Hof",
    shortTitle: "Reinigung",
    seoTitle: "Terrassen-, Hof- und Flächenreinigung in Bottrop",
    description: "N-Service reinigt Terrassen, Einfahrten und Gemeinschaftsflächen in Bottrop. Belag, Fugen, Verschmutzung und Wasseranschluss bestimmen die passende Vorgehensweise.",
    intro: "Auf einem gepflasterten Hof kann eine andere Reinigung sinnvoll sein als auf einer Holzterrasse oder im Hausflur. Zeigen Sie N-Service die Oberfläche und die Stellen, um die es Ihnen geht. Danach lässt sich besprechen, welches Verfahren für die Fläche geeignet ist.",
    image: { file: "hochdruckreinigung", width: 1200, height: 800, smallWidth: 480, alt: "Ein Flächenreiniger auf nassem Hofpflaster vor einer Backsteinmauer." },
    scopeHeading: "Belag und Nutzung entscheiden",
    tasks: [
      { title: "Terrassen, Wege und Einfahrten", text: "Nennen Sie Größe und Material der Fläche. Eine Nahaufnahme von Belag und Fugen zeigt, ob lose Stellen oder empfindliche Oberflächen bei der Arbeit berücksichtigt werden müssen." },
      { title: "Hochdruckreinigung abstimmen", text: "Hochdruck kommt nach Prüfung des Materials infrage. Vor dem Einsatz klären wir, wo Wasser entnommen werden kann, wohin es abläuft und ob Mobiliar oder Pflanzkübel im Arbeitsbereich stehen." },
      { title: "Gemeinschaftsflächen", text: "Bei gemeinsam genutzten Eingängen, Fluren oder Höfen vereinbaren wir die genauen Bereiche. Informieren Sie uns, welche Durchgänge während der Reinigung frei bleiben müssen." },
    ],
    preparationHeading: "Damit wir die Fläche einschätzen können",
    preparation: ["Welcher Belag liegt vor und wie groß ist die Fläche ungefähr?", "Welche Stellen sollen besonders behandelt werden?", "Wo befinden sich bei Außenflächen der Wasseranschluss und der Ablauf?"],
    inquiry: "Reinigung anfragen",
    message: "Hallo Herr Nesterenko, ich möchte eine Fläche reinigen lassen und Material und Umfang mit Ihnen abstimmen.",
  },
  {
    slug: "hausmeisterservice",
    title: "Hausmeisterservice für Haus und Grundstück",
    shortTitle: "Hausmeisterservice",
    seoTitle: "Hausmeisterservice und Objektbetreuung in Bottrop",
    description: "Kontrollgänge, Außenpflege und kleine Aufgaben rund ums Haus in Bottrop. N-Service vereinbart mit Ihnen, welche Bereiche betreut werden und wer Rückmeldung erhält.",
    intro: "Für Eigentümer und Verwaltungen ist oft schon viel gewonnen, wenn jemand die vereinbarten Bereiche regelmäßig ansieht und Auffälligkeiten meldet. Bei N-Service bestimmen Sie gemeinsam mit Viktor Nesterenko, welche Aufgaben zu Ihrem Objekt gehören.",
    image: { file: "gartenarbeit", width: 1536, height: 1024, smallWidth: 768, alt: "Schubkarre mit Heckenschnitt auf einem Gartenweg zwischen Backsteinhäusern." },
    scopeHeading: "Was gehört zur Betreuung?",
    tasks: [
      { title: "Kontrollgänge", text: "Legen Sie fest, welche Hauseingänge, Gemeinschaftsbereiche oder Außenwege in den Rundgang gehören. Wer bei einer Auffälligkeit informiert werden soll, klären wir am besten vor dem ersten Termin." },
      { title: "Außenbereiche pflegen", text: "Für Hof, Zuwegung und kleinere Grünflächen halten wir fest, welche Bereiche N-Service pflegt und welche Aufgaben andere Dienstleister bereits übernehmen." },
      { title: "Kleine Aufgaben koordinieren", text: "Senden Sie uns eine kurze Aufgabenliste. Wir besprechen, welche Handgriffe vor Ort übernommen werden können und wer weitere Arbeiten freigibt, wenn beim Rundgang etwas auffällt." },
    ],
    preparationHeading: "Vor dem ersten Rundgang",
    preparation: ["Welche Bereiche sind zugänglich und wie wird der Zutritt geregelt?", "In welchen Abständen wünschen Sie die Betreuung?", "Wer ist am Objekt ansprechbar und wer nimmt Rückmeldungen entgegen?"],
    inquiry: "Objektbetreuung anfragen",
    message: "Hallo Herr Nesterenko, ich möchte den Hausmeisterservice für ein Objekt anfragen und den Aufgabenplan besprechen.",
  },
  {
    slug: "transporte",
    title: "Transporte und Möbelabholungen",
    shortTitle: "Transporte",
    seoTitle: "Möbeltransporte und Abholungen in Bottrop",
    description: "Möbel und sperrige Gegenstände in Bottrop abholen oder liefern lassen. N-Service klärt mit Ihnen Maße, Tragewege, Etagen und Übergabe am Zielort.",
    intro: "Eine Kommode aus dem Kleinanzeigenkauf passt vielleicht ins Fahrzeug, aber nicht am Stück durchs Treppenhaus. Deshalb bespricht N-Service mit Ihnen sowohl den Gegenstand als auch den Weg von der Abholung bis zum gewünschten Ziel.",
    image: { file: "transport", width: 1152, height: 768, smallWidth: 480, alt: "Eine mit einem Gurt gesicherte Kommode im offenen Transporter." },
    scopeHeading: "Vom Abholort bis zur Übergabe",
    tasks: [
      { title: "Das Transportgut", text: "Für Möbel und sperrige Gegenstände helfen Anzahl, Maße und ein Foto. Erwähnen Sie Glasflächen, lose Teile oder ein besonders hohes Gewicht und ob das Möbelstück zerlegt bereitsteht." },
      { title: "Tragewege an beiden Orten", text: "Etage, Aufzug und ein enger Treppenabsatz können die Abholung ebenso bestimmen wie der Weg am Ziel. Teilen Sie uns mit, wie nah ein Fahrzeug an den jeweiligen Eingang herankommt." },
      { title: "Lieferung und Tragehilfe", text: "Stimmen Sie die Übergabe auch mit der Person am anderen Ende der Fahrt ab. Wir vereinbaren vorab, ob Sie nur einen Transport oder zusätzlich Hilfe beim Tragen bis in einen Raum brauchen." },
    ],
    preparationHeading: "Für die Planung Ihrer Fahrt",
    preparation: ["Wo starten und enden die Fahrt und die Tragewege?", "Was soll mit, und wie groß sind die größten Stücke?", "Wann kann abgeholt werden und wer nimmt die Lieferung an?"],
    inquiry: "Transport anfragen",
    message: "Hallo Herr Nesterenko, ich möchte einen Transport anfragen und Abholort, Ziel und Transportgut mit Ihnen abstimmen.",
  },
] as const satisfies readonly ServicePage[];

export function getService(slug: (typeof servicePages)[number]["slug"]): ServicePage {
  const service = servicePages.find((page) => page.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
