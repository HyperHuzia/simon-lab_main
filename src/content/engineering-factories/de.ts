import type { Article } from '../article-types';

// Deutsch, aus der englischen Fassung übersetzt (Durchsicht durch Muttersprachler empfohlen): dieselbe Geschichte,
// dieselben Kapitel, Schritte, Zeichnungen und Fakten. Die Begriffe folgen der bisherigen deutschen Fassung und den
// Beschriftungen der Zeichnungen: Planungsbüro, Planung, Gewerk, Ring, Projektfabrik, Engineering-Fabriken, KI-Agent.
export const article: Article = {
  lang: 'de',
  layout: 'story',
  meta: {
    title: 'Engineering-Fabriken | Simon Lab',
    description:
      'Ein KI-Agent kann die Dokumente jedes Gewerks erstellen, aber er kennt die ungeschriebene Kultur eines Planungsbüros nicht. Über die Form, die sie zu einem Ganzen zusammenfügt, über die maßgeschneiderte Planung, die ins Museum wandern wird, und über die zwei Produkte im Preis eines Projekts. Mit Film.',
  },
  hero: {
    eyebrow: 'Wissensbasis · Engineering-Fabriken',
    title: 'Engineering-Fabriken',
    standfirst:
      'In jedem Planungsbüro gibt es etwas, das nie jemand aufgeschrieben hat. Ein KI-Agent kann schon heute die Dokumente jedes Gewerks erstellen, aber diesen ungeschriebenen Teil kennt er nicht. Dies ist eine Geschichte darüber, wie man ihn zu einem Ganzen zusammenfügt, warum die maßgeschneiderte Planung ins Museum wandern wird und was dann im Preis eines Projekts übrig bleibt.',
    read: 'Weiterlesen',
    watch: 'Den Film ansehen',
  },
  chapters: [
    {
      id: 'between-the-lines',
      eyebrow: '1 · Die Kultur des Büros',
      title: 'Zwischen den Zeilen',
      steps: [
        {
          id: 'ef-wianuszek-ludzi',
          stage: 'ef-wianuszek-ludzi',
          figure: 'Die Planer der einzelnen Gewerke und der Ring ihrer Dokumente',
          body: [
            'In jedem Planungsbüro gibt es etwas, das nie jemand aufgeschrieben hat. Es zeigt sich daran, wie ein gewöhnliches gewerkeübergreifendes Projekt zustande kommt.',
            'Die Ingenieure für Verfahrenstechnik, Maschinenbau, Elektrotechnik und Automatisierung geben ihre Dokumente ab. Jeder von ihnen hat an seinem eigenen Teil gearbeitet, und trotzdem passen die Dokumente zusammen und schließen sich zu einem Ring. Erst dieser geschlossene Ring ist das Projekt für den Kunden.',
          ],
        },
        {
          id: 'ef-kultura',
          stage: 'ef-kultura',
          figure: 'Eine Seite aus einem Handbuch mit den ungeschriebenen Gepflogenheiten zwischen den Zeilen',
          body: [
            'Sie passen, weil in diesem Büro jeder weiß, wie Rohrleitungen nummeriert werden, wer eine Zeichnung zuerst sieht und wo eine Revision beschrieben wird. Nichts davon steht in einem Handbuch. Es kommt mit den Jahren der Zusammenarbeit an denselben Schreibtischen.',
            'Das ist die Kultur des Büros. Niemand hat sie je benannt, weil es niemand musste: Sie steht zwischen den Zeilen, und jeder kennt darin seinen Platz.',
          ],
        },
        {
          id: 'ef-wianuszek-robotow',
          stage: 'ef-wianuszek-robotow',
          figure: 'KI-Agenten an den Schreibtischen und ein Ring von Dokumenten, der sich nicht schließt',
          body: [
            'Heute kann ein KI-Agent solche Dokumente erstellen. Er übernimmt die Aufgabe, rechnet, zeichnet und gibt ein Dokument ab, das für sich genommen gut ist. Im nächsten Gewerk arbeitet ein anderer KI-Agent, und auch sein Dokument ist gut.',
            'Die Qualität leidet erst, wenn die Dokumente zu einem Ganzen zusammengefügt werden müssen. Hier bleibt eine Lücke, dort überlappen sich zwei Dokumente, und der Ring schließt sich nicht. Ein KI-Agent kennt die Kultur des Büros nicht, weil er sie nirgends nachlesen kann. Das ist heute das fehlende Stück.',
          ],
        },
      ],
    },
    {
      id: 'the-form',
      eyebrow: '2 · Die Form',
      title: 'Simon Lab fügt diese Kultur zu einem Ganzen zusammen',
      steps: [
        {
          id: 'ef-forma',
          stage: 'ef-forma',
          figure: 'Die Form von Simon Lab mit einem Platz für jedes Dokument und der Kunde, der den geschlossenen Ring betrachtet',
          body: [
            'Simon Lab fügt diese Kultur zu einem Ganzen zusammen. Es ist eine Form, in der jedes Dokument von Anfang an seinen Platz hat: was woraus folgt, wie nummeriert wird und was geprüft werden muss, bevor ein Dokument weitergeht.',
            'Die KI-Agenten der einzelnen Gewerke geben ihre Dokumente in diese Form ab, jedes an seinen eigenen Platz, und der Ring schließt sich wieder. Ein Kunde, der kommt, um ein gewerkeübergreifendes Projekt zu prüfen, sieht ein Ganzes, das zusammenpasst.',
            'In der Praxis besteht die Form aus Anwendungen, einer für jedes Gewerk eines Projekts.',
          ],
        },
      ],
    },
    {
      id: 'made-to-measure',
      eyebrow: '3 · Nach Maß',
      title: 'Was ein Kunde für eine gute Planung hält',
      steps: [
        {
          id: 'ef-krawiec',
          stage: 'ef-krawiec',
          figure: 'Ein Schneider, der bei einem Kunden Maß nimmt, und eine Stange mit gleichen Anzügen aus der Fabrik',
          body: [
            'Aber was hält ein Kunde eigentlich für eine gute Planung? Oft die, die nach seinem Maß gemacht ist: mit seiner Nummerierung, seinen Symbolen und seinem Aufbau der Tabellen.',
            'Auch Anzüge wurden früher beim Schneider nach Maß gemacht. Sie saßen perfekt und hatten ihren Preis. Heute kommt fast jeder Anzug aus einer Fabrik. Er sitzt etwas schlechter und kostet einen Bruchteil davon.',
          ],
        },
        {
          id: 'ef-os-czasu',
          stage: 'ef-os-czasu',
          figure: 'Eine Reihe von Fabriken: Autos 1913, Software heute, Engineering als Nächstes',
          body: [
            'Das ist schon in mehr als einem Bereich passiert. Autos wurden von Hand gebaut, bis 1913 das erste bewegliche Fließband anlief. Dasselbe geschieht gerade mit Software: Programmierer schreiben immer weniger Code und leiten immer öfter die Fabrik, die ihn herstellt.',
            'Als Nächstes ist das Engineering an der Reihe.',
          ],
        },
        {
          id: 'ef-rola-biura',
          stage: 'ef-rola-biura',
          figure: 'Heute ein Zeichenbrett, morgen eine Projektfabrik',
          body: [
            'Das Planungsbüro der Zukunft macht keine Projekte. Es baut eine Projektfabrik. Jedes Planungsunternehmen wird seine eigene haben, gebaut nach seiner eigenen Praxis, so wie Simon Lab nach meiner gebaut wurde.',
            'Die Projekte werden sie in Serie verlassen, und nur ab und zu wird noch jemand eines von Hand anpassen, für einen Kunden, der Rohrleitungen auf seine eigene Weise nummeriert.',
          ],
        },
        {
          id: 'ef-tesknota',
          stage: 'ef-tesknota',
          figure: 'Ein Museum: das von Hand gebaute Auto und daneben die von Hand gemachte Planung',
          body: [
            'Die maßgeschneiderte Planung wird ins Museum wandern. Dort wird sie neben dem von Hand gebauten Auto stehen und neben ein paar anderen Handwerken, die eine Fabrik ersetzt hat.',
            'Wir werden sie vermissen, und das zu Recht, aber sie kommt nicht zurück.',
          ],
        },
      ],
    },
    {
      id: 'two-clients',
      eyebrow: '4 · Der Kunde',
      title: 'Zwei Arten von Kunden',
      steps: [
        {
          id: 'ef-pid',
          stage: 'ef-pid',
          figure: 'Ein korrektes R&I-Fließbild und ein Kunde mit zwei Anmerkungen zu seiner Form',
          body: [
            'Dann bleiben zwei Arten von Kunden. Der erste nimmt ein Projekt aus der Fabrik und sucht darin nach Problemen. Das Fließbild ist korrekt, und trotzdem kommt es mit Anmerkungen zurück: Hier ist eine Nummer anders, dort ein Ventilsymbol.',
          ],
        },
        {
          id: 'ef-gust',
          stage: 'ef-gust',
          figure: 'Dieselbe Tabelle in vier Tabellenkalkulationen',
          body: [
            'Keine dieser Anmerkungen betrifft einen Fehler. Einen idealen Standard gibt es nicht, es gibt Geschmack. Dieselbe Tabelle lässt sich in vier Tabellenkalkulationen anlegen, und jede wird korrekt sein, und trotzdem zieht jeder die vor, an die er gewöhnt ist.',
          ],
        },
        {
          id: 'ef-pytania-klienta',
          stage: 'ef-pytania-klienta',
          figure: 'Ein Kunde und fünf Fragen zur Investition',
          body: [
            'Der zweite Kunde akzeptiert, dass das Projekt korrekt ist und dass das wichtiger ist als seine Gestalt. Dann kommen die Fragen, für die das Projekt gemacht wurde: ob es sich lohnt, was es kosten wird, was der nächste Schritt ist, ob es eine Förderung gibt und welches Grundstück es braucht.',
            'Dieser zweite Kunde wird am meisten von Engineering-Fabriken profitieren: Das Geld fließt in Antworten, nicht in die Anpassung einer Zeichnung an Gewohnheiten.',
          ],
        },
      ],
    },
    {
      id: 'responsibility',
      eyebrow: '5 · Verantwortung',
      title: 'Zwei Produkte im Preis eines Projekts',
      steps: [
        {
          id: 'ef-rzemioslo',
          stage: 'ef-rzemioslo',
          figure: 'Eine Werkstatt mit einem Auto und eine Fertigungslinie voller Autos',
          body: [
            'Eines ändert sich dabei nicht: die Verantwortung. Der Ingenieur steht weiterhin für das ein, was seine Fabrik verlässt, so wie ein Autohersteller für die Qualität und Sicherheit seiner Autos einsteht, obwohl er keines davon von Hand gebaut hat.',
            'Es macht keinen Unterschied, ob ein Mensch oder ein KI-Agent das Projekt erstellt hat. Der Einsatz von KI ändert nichts an der Verantwortung für das fertige Produkt.',
          ],
        },
        {
          id: 'ef-dwie-ceny',
          stage: 'ef-dwie-ceny',
          figure: 'Ein Preis, der sich in zwei teilt: das Projekt, das schrumpft, und die Versicherung, die bleibt',
          body: [
            'Deshalb stecken im Preis eines Projekts zwei Produkte, die heute in einem Betrag vermischt sind. Das erste ist das Projekt selbst: Modelle, Berechnungen und Zeichnungen. Das zweite ist eine Versicherung, also dass jemand das Projekt geprüft und unterschrieben hat und dafür einsteht.',
            'Das Projekt selbst wird billiger, fast bis auf null. Der zweite Teil wird nie schrumpfen, weil immer jemand die Sicherheit prüfen und garantieren muss. Das Planungsbüro wird zum Versicherer von Investitionen in Chemieanlagen: Nur seine Ingenieure können das Prozessrisiko richtig beurteilen, und ihre Kompetenz ist es, die der Preis des Stempels bezahlt.',
          ],
        },
      ],
    },
  ],
  closing: {
    eyebrow: 'Film',
    title: 'Dieselbe Geschichte in zwei Minuten',
    body: ['Für alle, die lieber zuschauen als scrollen.'],
    filmTitle: 'Engineering-Fabriken',
    filmCaption: 'Die Geschichte als kurzer Film, mit Sprecher und Untertiteln.',
    play: 'Film abspielen',
    cta: { beta: 'Zur Beta anmelden', apps: 'Anwendungen entdecken' },
  },
  notes: [
    'Der Artikel ist aus einem Vortrag für verfahrenstechnische Planungsbüros entstanden. Er ist die Sicht des Autors darauf, wohin sich die Planungsarbeit entwickelt.',
    'Die Zeichnungen sind Illustrationen.',
    '1913: das bewegliche Fließband in Fords Werk in Highland Park, an dem die Montage eines Fahrgestells von 12,5 Stunden auf 93 Minuten sank (Womack, Jones und Roos 1990).',
  ],
  labels: {
    'ef.figure': 'Illustration',
    'ef.replay': 'Noch einmal abspielen',
  },
};
