import type { TermsCopy } from './types';

// German translation of the owner's Polish text (binding) of 2026-11-28, with the same paragraphs, items and facts;
// formal "Sie", KI where English says AI; Polish legal institutions are named descriptively (the statutory liability
// for defects, the economic rights of the author, a business secret within the meaning of Polish law).
export const terms: TermsCopy = {
  lang: 'de',
  version: 'Fassung vom {date}.',
  binding: 'Dies ist eine Übersetzung. Verbindlich ist die polnische Fassung.',
  terms: {
    meta: {
      title: 'Preisliste und Auftragsbedingungen. Allgemeine Bedingungen der Zusammenarbeit | Simon Lab',
      description:
        'Preisliste und Auftragsbedingungen von Simon Lab und Allgemeine Bedingungen der Zusammenarbeit: Preise, Aufträge, Fristen, Form der Übergabe, Abnahme, Haftung, Rechte an den Ergebnissen und Daten des Kunden.',
    },
    title: 'Preisliste und Auftragsbedingungen. Allgemeine Bedingungen der Zusammenarbeit',
    sections: [
      {
        title: 'Wer leistet und für wen',
        items: [
          'Die Leistungen erbringt Simon Lab ({company}, {city}; Registerdaten in der Fußzeile der Website).',
          'Das Angebot richtet sich ausschließlich an Unternehmen und Institutionen. Simon Lab nimmt keine Aufträge von Verbrauchern an.',
          'Die Bedingungen gelten für jeden Auftrag, den Simon Lab per E-Mail bestätigt hat. Ein unterzeichneter Einzelvertrag hat Vorrang vor ihnen.',
          'Ein Auftrag wird nach der Fassung der Bedingungen vom Tag seiner Bestätigung ausgeführt.',
        ],
      },
      {
        title: 'Preisliste',
        items: [
          'Die Preisliste ist eine vorläufige Preisinformation für typische Aufträge. Simon Lab behält sich vor, konkrete Fälle individuell zu prüfen. Die Preisliste ist kein Angebot im Sinne des polnischen Zivilgesetzbuchs; verbindlich sind der Umfang, der Preis und die Frist, die per E-Mail bestätigt werden.',
          'Die Preise sind Nettopreise. Die Umsatzsteuer kommt nach den geltenden Vorschriften hinzu.',
          {
            text: '**Die Prozesseinheit.** Die Preise der Anlagenplanung gelten für eine Prozesseinheit: eine Grundoperation mit ihrem Hauptapparat, den Nebenaggregaten und der Automatisierung. Beispiele:',
            list: [
              'Verdünnung von Schwefelsäure in einer Halle (ein Chargenbehälter mit Umlauf und Kühlung, Entladung von Gebinden, eine Abfüllstation): eine Prozesseinheit;',
              'Ansetzen einer Natronlauge (ein Rührbehälter mit Sackaufgabe, ein Behälter, eine Pumpe, Dosierung): eine Prozesseinheit;',
              'ein komplett auf seinem Rahmen gekauftes Package (Kälteaggregat, Wasseraufbereitung), das an die Anlage angeschlossen wird: Nebenaggregat der Prozesseinheit, an die es angeschlossen ist;',
              'ein von Grund auf konstruierter Prototyp-Apparat, zum Beispiel ein Kühler oder ein Reaktor: eine eigene Position der Preisliste (Zusammenbauzeichnungen von Maschinen);',
              'zwei Grundoperationen hintereinander (Lösen und Destillation) oder ein Tanklager mit Tankwagenentladung neben der Anlage: zwei Prozesseinheiten.',
            ],
          },
          '**Vorhaben mit erhöhtem Risiko.** Manche Vorhaben sind mit einem Risiko verbunden, dann gilt der doppelte Satz. Beispiele: konzentrierte Säuren und Laugen; explosive, krebserzeugende oder giftige Medien; Hochdruck- und Vakuumprozesse. Zum Grundpreis gehören unter anderem Farben und Lacke, Acrylatdispersionen, Kalkmilch, Glykolanlagen und Hydrauliköle. Ob ein Vorhaben als erhöhtes Risiko gilt, entscheidet Simon Lab in der Antwort auf die Anfrage. Der doppelte Satz gilt für Verfahrenskonzept, R&I-Fließbild, Basic Engineering, Ausführungsplanung, Steuerungssoftware, Zusammenbauzeichnungen von Maschinen und Festigkeitsberechnungen von Elementen mit hohem Risiko. Er gilt nicht für den Gebäudescan, die Bestandsaufnahme und die Leistungen der Gruppe „Objekt und Investition“.',
          'Komplexe Fälle der CFD-Simulation kalkuliert Simon Lab individuell.',
          '**Projektphasen.** Verfahrenskonzept, Basic Engineering und Ausführungsplanung sind getrennte Aufträge. Jede Phase baut auf der vorherigen auf, und nach jeder kann die Arbeit enden. Eine frühere Phase, die ein anderes Büro erstellt hat, übernimmt Simon Lab nach einem Angebot für die Überführung in sein eigenes Modell. Das R&I-Fließbild mit Prozesssimulation ist Teil des Basic Engineering.',
          'Anfahrten und Positionen ohne Preis in der Preisliste kalkuliert Simon Lab individuell.',
        ],
      },
      {
        title: 'Auftrag',
        items: [
          'Anfragen und Aufträge nimmt Simon Lab per E-Mail an. Auf eine Anfrage antwortet es mit einem Vorschlag für Umfang, Preis und Frist.',
          'Ein Auftrag kommt zustande, wenn der Kunde den Vorschlag per E-Mail annimmt und Simon Lab die Annahme des Auftrags per E-Mail bestätigt.',
          'Der Kunde übergibt die auf der Seite der Leistung genannten Daten und ist für ihre Richtigkeit und Vollständigkeit verantwortlich. Simon Lab bestätigt per E-Mail, dass die Daten vollständig sind.',
          'Eine Änderung der Annahmen nach der Bestätigung des Umfangs ist ein neuer Umfang und wird gesondert kalkuliert.',
        ],
      },
      {
        title: 'Fristen',
        items: [
          'Die Fristen rechnet Simon Lab ab seiner E-Mail, die bestätigt, dass die Daten vollständig sind.',
          'Eine Frist verlängert sich um die Zeit, in der auf Antworten oder Ergänzungen des Kunden gewartet wird.',
        ],
      },
      {
        title: 'Form der Übergabe',
        items: [
          'Die Ergebnisse übergibt Simon Lab ausschließlich elektronisch: Dokumentation als PDF, Simulationsdateien, Renderings und die übrigen auf der Seite der Leistung genannten Dateien.',
          'Enthält das Projekt 3D-Modelle, erhält der Kunde Zugang zum Modellbetrachter auf dem Server von Simon Lab. Der Betrachter steht 30 Tage ab der Übergabe der Ergebnisse zur Verfügung. Die weitere Vorhaltung des Projekts auf dem Server ist gegen eine Gebühr von {viewerFee} netto monatlich möglich.',
          '**Papierdokumentation liefert Simon Lab nicht.**',
        ],
      },
      {
        title: 'Abnahme',
        items: [
          'Der Kunde hat **7 Arbeitstage** ab der Übergabe der Dokumentation, um sie abzunehmen oder Anmerkungen zu melden, gesammelt in einer Liste.',
          'Bleibt eine Antwort in dieser Frist aus, gilt die Dokumentation als ohne Anmerkungen abgenommen.',
          'Mängel, die vor der Abnahme gemeldet werden, behebt Simon Lab ohne Aufpreis und ohne Begrenzung der Zahl der Korrekturen. Ein Mangel ist eine Abweichung von den Eingangsdaten und dem Umfang, die per E-Mail bestätigt wurden, oder ein Rechen- oder Zeichenfehler.',
          'Eine Änderung der Annahmen ist kein Mangel.',
          'Nach der Übergabe der korrigierten Dokumentation beginnt die Frist nach Absatz 1 für die Korrekturen von neuem.',
        ],
      },
      {
        title: 'Fehler nach der Abnahme und Haftung',
        items: [
          'Fehler von Simon Lab in der Dokumentation, die innerhalb von 12 Monaten nach der Abnahme gemeldet werden, behebt Simon Lab kostenlos.',
          'Ist eine Behebung nicht möglich, erstattet Simon Lab 100 % der für den betreffenden Auftrag gezahlten Vergütung.',
          'Ansprüche des Kunden im Zusammenhang mit der übergebenen Dokumentation sind auf 100 % der für den betreffenden Auftrag gezahlten Nettovergütung begrenzt. Simon Lab haftet nicht für entgangenen Gewinn. Die Begrenzung gilt nicht für vorsätzlich verursachte Schäden und nicht für eine Verletzung der Vertraulichkeit.',
          'Die gesetzliche Mängelhaftung nach polnischem Recht (rękojmia) ist ausgeschlossen, soweit sie über die Absätze 1–3 hinausgeht.',
          'Die Dokumentation ersetzt keine Planungen und Genehmigungen, die nach den Vorschriften eine Berechtigung erfordern, zum Beispiel eine Bauvorlageberechtigung oder die Prüfung durch die technische Überwachungsbehörde. Vor der Ausführung der Anlage prüft die Person, die auf der Seite des Investors für die Risikoanalyse verantwortlich ist, die Dokumentation.',
        ],
      },
      {
        title: 'Rechte an den Ergebnissen',
        items: [
          'Mit der Zahlung der gesamten Vergütung erwirbt der Kunde die vermögensrechtlichen Urheberrechte an der Dokumentation seines Projekts für folgende Nutzungsarten: Festhalten und Vervielfältigen mit beliebiger Technik, Bereitstellen für ausführende Firmen, Lieferanten und Behörden, Errichtung und Umbau der Anlage nach der Dokumentation, Änderungen an der Dokumentation.',
          'Die Plattform von Simon Lab, die Bauteilbibliotheken, die Dokumentvorlagen, die Werkzeuge und die allgemeinen technischen Lösungen verbleiben bei Simon Lab. Simon Lab kann das gewonnene Wissen und die allgemeinen Lösungen in anderen Projekten anwenden, unter Wahrung der Vertraulichkeit.',
        ],
      },
      {
        title: 'Daten des Kunden',
        items: [
          'Die Vertraulichkeit regeln die „Allgemeinen Vertraulichkeitsbedingungen“. Sie gelten ab der ersten Übergabe von Daten, ohne Unterschrift.',
          'Simon Lab arbeitet mit KI-Modellen. **Die Daten des Kunden werden nicht zum Training künstlicher Intelligenz weitergegeben.** Während der Arbeit werden die Daten von Diensten der Anbieter von KI-Modellen verarbeitet, auch außerhalb der Europäischen Union, zu Bedingungen, die das Training von Modellen mit diesen Daten ausschließen.',
          'Der Kunde kann jederzeit die Löschung aller Projektdaten verlangen. **Simon Lab löscht sie innerhalb von 48 Stunden aus den Arbeitssystemen.** Aus den Sicherungskopien verschwinden die Daten mit deren Austausch, spätestens nach 7 Monaten. Buchhaltungsunterlagen bewahrt Simon Lab für die gesetzlich vorgeschriebene Dauer auf. Nach der Löschung der Daten nimmt Simon Lab keine Anmerkungen zur Dokumentation mehr an und erstellt keine weiteren Revisionen.',
          'Ohne Löschverlangen bewahrt Simon Lab die Projektdaten 24 Monate ab der Abnahme auf und löscht sie danach nach vorheriger Ankündigung per E-Mail.',
          'Während der Zusammenarbeit werden die Projektdaten gesichert, sofern der Kunde nichts anderes bestimmt. Simon Lab bietet keine Aufbewahrung von Sicherungskopien als Leistung an und übernimmt keine Gewähr für ihre Verfügbarkeit. Die übergebenen Ergebnisse bewahrt der Kunde selbst auf.',
          'Daten von Kontaktpersonen verarbeitet Simon Lab ausschließlich zur Ausführung des Auftrags. Enthalten die Dateien des Kunden personenbezogene Daten, schließen die Parteien einen gesonderten Vertrag über die Auftragsverarbeitung.',
          'Simon Lab kann mit Mitwirkenden zusammenarbeiten, die mindestens an dieselbe Vertraulichkeit gebunden sind.',
        ],
      },
      {
        title: 'Schlussbestimmungen',
        items: [
          'Die Bedingungen unterliegen polnischem Recht. Streitigkeiten entscheidet das für den Sitz von Simon Lab zuständige Gericht.',
          'Verbindlich ist die polnische Fassung der Bedingungen.',
        ],
      },
    ],
  },
  confidentiality: {
    meta: {
      title: 'Allgemeine Vertraulichkeitsbedingungen | Simon Lab',
      description:
        'Die Allgemeinen Vertraulichkeitsbedingungen von Simon Lab: vertrauliche Informationen, Pflichten der Parteien, KI-Modelle, Dauer und Löschung von Informationen, mit einer Vorlage zur Unterschrift.',
    },
    title: 'Allgemeine Vertraulichkeitsbedingungen',
    sections: [
      {
        title: 'Parteien und Geltungsbereich',
        items: [
          'Die Bedingungen gelten zwischen Simon Lab ({company}, {city}; Registerdaten in der Fußzeile der Website) und einem Unternehmen oder einer Institution, die Simon Lab im Zusammenhang mit einer Anfrage oder einem Auftrag Informationen übergibt („Kunde“).',
          'Die Bedingungen gelten ab der ersten Übergabe von Informationen, ohne Unterschrift. Sie sind gegenseitig: Sie schützen die Informationen des Kunden und die Informationen von Simon Lab gleichermaßen.',
          'Eine unterzeichnete Vertraulichkeitsvereinbarung hat Vorrang vor den Bedingungen. Eine Vorlage zur Unterschrift steht am Ende dieser Seite.',
        ],
      },
      {
        title: 'Vertrauliche Informationen',
        items: [
          'Vertrauliche Informationen sind alle nicht veröffentlichten technischen, technologischen, kaufmännischen und organisatorischen Informationen, die eine Partei der anderen im Zusammenhang mit einer Anfrage oder einem Auftrag übergeben hat, in beliebiger Form. Dazu gehören insbesondere Zeichnungen, Modelle, Rezepturen, Prozessparameter, Daten zu Rohstoffen und Produkten, Angebote und Preise sowie die Ergebnisse der für den Kunden ausgeführten Arbeiten.',
          {
            text: 'Keine vertraulichen Informationen sind Informationen, die:',
            list: [
              'ohne Verletzung dieser Bedingungen öffentlich zugänglich sind;',
              'die Partei schon vorher kannte oder unabhängig entwickelt hat;',
              'die Partei rechtmäßig von einem Dritten ohne Vertraulichkeitspflicht erhalten hat.',
            ],
          },
        ],
      },
      {
        title: 'Pflichten der Parteien',
        items: [
          'Eine Partei verwendet vertrauliche Informationen ausschließlich zur Prüfung der Anfrage und zur Ausführung des Auftrags.',
          'Eine Partei gibt vertrauliche Informationen nicht an Dritte weiter und schützt sie mindestens so wie ihre eigenen vertraulichen Informationen.',
          'Eine Partei macht vertrauliche Informationen nur den Beschäftigten und Mitwirkenden zugänglich, die sie kennen müssen, und nur, wenn diese mindestens an dieselbe Vertraulichkeit gebunden sind.',
          'Verlangt eine Rechtsvorschrift oder die Entscheidung einer Behörde die Offenlegung, legt eine Partei die Informationen im notwendigen Umfang offen und unterrichtet die andere Partei vorher, soweit das Recht es zulässt.',
        ],
      },
      {
        title: 'KI-Modelle',
        items: [
          'Simon Lab arbeitet mit KI-Modellen. **Vertrauliche Informationen werden nicht zum Training künstlicher Intelligenz weitergegeben.**',
          'Während der Arbeit werden die Informationen von Diensten der Anbieter von KI-Modellen verarbeitet, auch außerhalb der Europäischen Union, zu Bedingungen, die das Training von Modellen mit diesen Daten ausschließen. Eine solche Verarbeitung ist keine Offenlegung gegenüber Dritten im Sinne dieser Bedingungen.',
        ],
      },
      {
        title: 'Dauer',
        items: [
          'Die Vertraulichkeitspflicht dauert 5 Jahre ab der Übergabe der jeweiligen Information.',
          'Informationen, die eine Partei bei der Übergabe ausdrücklich als Geschäftsgeheimnis gekennzeichnet hat (ein Unternehmensgeheimnis im Sinne des polnischen Rechts), sind so lange geschützt, wie sie ein Geschäftsgeheimnis bleiben. Ohne ausdrückliche Kennzeichnung gilt die Frist nach Absatz 1.',
        ],
      },
      {
        title: 'Löschung von Informationen',
        items: [
          'Auf Verlangen einer Partei löscht die andere Partei die erhaltenen vertraulichen Informationen. Simon Lab löscht sie innerhalb von 48 Stunden aus den Arbeitssystemen; aus den Sicherungskopien verschwinden sie mit deren Austausch, spätestens nach 7 Monaten. Das gilt nicht für Unterlagen, deren Aufbewahrung das Recht verlangt.',
          'Die Vertraulichkeitspflicht besteht auch nach der Löschung der Informationen fort.',
        ],
      },
      {
        title: 'Rechte an den Informationen',
        items: ['Die Übergabe vertraulicher Informationen überträgt keine Rechte an ihnen.'],
      },
      {
        title: 'Haftung',
        items: [
          'Eine Partei, die diese Bedingungen verletzt, haftet für den verursachten Schaden nach den allgemeinen Regeln.',
          'Die Haftungsbegrenzung der Allgemeinen Bedingungen der Zusammenarbeit gilt nicht für eine Verletzung der Vertraulichkeit.',
        ],
      },
      {
        title: 'Schlussbestimmungen',
        items: [
          'Die Bedingungen unterliegen polnischem Recht. Streitigkeiten entscheidet das für den Sitz von Simon Lab zuständige Gericht.',
          'Verbindlich ist die polnische Fassung der Bedingungen.',
        ],
      },
    ],
    signature: {
      title: 'Vertraulichkeitsvereinbarung',
      text: 'Die Parteien übernehmen die Allgemeinen Vertraulichkeitsbedingungen von Simon Lab in der Fassung vom {date} als Vereinbarung zwischen ihnen.',
      fields: ['Name', 'Anschrift', 'Steuernummer (NIP) oder Entsprechung', 'Unterzeichnende Person', 'Datum', 'Unterschrift'],
      simonLab: 'Simon Lab ({company})',
    },
  },
};
