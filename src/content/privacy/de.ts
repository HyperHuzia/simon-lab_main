import type { PrivacyCopy } from './types';

// Deutsch, aus der englischen Fassung übersetzt, mit denselben Fakten (src/content/privacy/en.ts).
export const privacy: PrivacyCopy = {
  lang: 'de',
  meta: {
    title: 'Datenschutz | Simon Lab',
    description:
      'Was simon-lab.org speichert und sendet: ohne Einwilligung nur das Sicherheits-Cookie von Cloudflare, Conversion-Messung von Google Ads nur mit Einwilligung, und E-Mails dienen der Antwort und der Abwicklung von Aufträgen.',
  },
  eyebrow: 'Datenschutz',
  title: 'Datenschutzhinweis',
  lede: 'Was diese Website speichert und sendet und was mit E-Mails an Simon Lab geschieht.',
  sections: [
    {
      title: 'Verantwortlicher',
      body: [
        'Verantwortlich für personenbezogene Daten ist Szymon Wojciechowski Simon-Lab, Zabrze, Polen. Die vollständige Adresse und die Steuernummern stehen unter {contact} am Ende dieser Seite. Fragen zu personenbezogenen Daten gehen an {email}.',
      ],
    },
    {
      title: 'Nur notwendige',
      body: [
        'Die Website setzt keine eigenen Cookies und sendet nichts an Google. Cloudflare, das die Website vor Bots schützt, setzt sein Sicherheits-Cookie cf_clearance, gültig für ein Jahr; es ist für diesen Schutz erforderlich und dient weder der Messung noch der Werbung. Die Filme auf der Startseite und die kurzen, sich wiederholenden Szenen auf der Leistungsseite laufen aus den eigenen Dateien der Website. Die Filme, 3D-Modelle und das Beispieldokument auf den Leistungsseiten kommen vom eigenen Server von Simon Lab (demo.simon-lab.org): Ein Film lädt erst nach einem Klick auf Wiedergabe, das Dokument nach einem Klick und ein 3D-Modell von selbst, wenn sein Block in die Nähe des sichtbaren Bereichs der Seite kommt (wenn der Browser Daten sparen soll, erst nach einem Klick).',
        'Gespeichert wird nur die Wahl im Cookie-Banner, im lokalen Speicher des Browsers (localStorage, Schlüssel sl-consent), für 12 Monate; danach fragt das Banner erneut.',
      ],
    },
    {
      title: 'Nach „Alle akzeptieren“: Google Ads',
      body: [
        'Google Ads, betrieben von Google Ireland Limited, misst, ob ein Besuch über eine Anzeige zu einer Kontaktaufnahme geführt hat: ein Klick auf die E-Mail-Adresse oder auf eine Schaltfläche, die sie anzeigt, oder das Kopieren der Adresse. Dafür lädt die Website das Google-Tag, das Cookies wie _gcl_au und _gcl_aw für bis zu 90 Tage setzt und Google die Klick-ID der Anzeige, die Seitenadresse und technische Daten des Browsers einschließlich der IP-Adresse übermittelt. Es gibt kein Remarketing und keine Analyse.',
        'Google kann diese Daten auch außerhalb des Europäischen Wirtschaftsraums verarbeiten, wie seine Datenschutzerklärung beschreibt (policies.google.com).',
        'Rechtsgrundlage ist die Einwilligung: Art. 6 Abs. 1 lit. a DSGVO und Art. 399 des polnischen Gesetzes über elektronische Kommunikation vom 12. Juli 2024 (Prawo komunikacji elektronicznej). Die Einwilligung lässt sich jederzeit unter „Cookie-Einstellungen“ am Ende jeder Seite oder mit der Schaltfläche unten widerrufen; die Messung endet, und die Website entfernt ihre _gcl_-Cookies. Der Widerruf berührt nicht, was vorher gemessen wurde.',
      ],
      settings: true,
    },
    {
      title: 'E-Mails',
      body: [
        'E-Mails an Simon Lab dienen der Antwort und der Abwicklung von Aufträgen: bei einem Auftrag oder einer Anfrage dazu nach Art. 6 Abs. 1 lit. b DSGVO, bei anderen Nachrichten auf Grundlage unseres berechtigten Interesses an einer Antwort (Art. 6 Abs. 1 lit. f DSGVO). Die Korrespondenz und die Daten eines Auftrags bewahren wir 24 Monate ab der Abnahme des Auftrags auf, Nachrichten, auf die kein Auftrag folgte, solange die Sache es erfordert, höchstens 24 Monate. Buchhaltungsunterlagen bewahren wir so lange auf, wie das Steuerrecht es vorschreibt. Die Daten eines Projekts löschen wir auf Verlangen innerhalb von 48 Stunden; aus den Sicherungskopien verschwinden sie spätestens nach 7 Monaten. Einzelheiten stehen in den {terms}.',
        'Wir arbeiten mit KI-Modellen. Der Inhalt von Nachrichten und die Daten eines Auftrags können von den Anbietern dieser Modelle verarbeitet werden, auch außerhalb des Europäischen Wirtschaftsraums, zu Bedingungen, die ein Training der Modelle mit diesen Daten ausschließen.',
      ],
    },
    {
      title: 'Hosting',
      body: [
        'Die Website wird über GitHub Pages (GitHub, Inc.) und Cloudflare (Cloudflare, Inc.) ausgeliefert. Beide erhalten die IP-Adresse und die Angaben jeder Anfrage und speichern sie in Server-Logs, um die Website auszuliefern und zu schützen (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).',
        'Die Filme, 3D-Modelle und das Beispieldokument liefert der eigene Server von Simon Lab aus, ebenfalls über Cloudflare, das dabei die IP-Adresse und die Angaben jeder Anfrage nach denselben Grundsätzen erhält.',
      ],
    },
    {
      title: 'Rechte',
      body: [
        'Jede Person, deren Daten wir verarbeiten, hat das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch und kann ihre Einwilligung jederzeit widerrufen. Beschwerden nimmt der Präsident des polnischen Amtes für den Schutz personenbezogener Daten (Prezes UODO) in Warschau entgegen.',
      ],
    },
  ],
  terms: 'Allgemeinen Auftragsbedingungen',
  updated: 'Stand: 29. November 2026',
};
