import type { Article } from '../article-types';

// Polski, pisany natywnie (tekst właściciela z 2026-11-29): ta sama opowieść co film i wersja angielska, te same
// rozdziały, kroki, rysunki i fakty.
export const article: Article = {
  lang: 'pl',
  layout: 'story',
  meta: {
    title: 'Fabryki inżynierii | Simon Lab',
    description:
      'Agent AI potrafi przygotować dokumenty każdej branży, ale nie zna niepisanej kultury biura projektowego. O formie, która spina ją w całość, o projektowaniu szytym na miarę, które odejdzie do muzeum, i o dwóch produktach w cenie projektu. Z filmem.',
  },
  hero: {
    eyebrow: 'Baza wiedzy · Fabryki inżynierii',
    title: 'Fabryki inżynierii',
    standfirst:
      'W każdym biurze projektowym jest coś, czego nikt nigdy nie spisał. Agent AI potrafi już przygotować dokumenty każdej branży, ale tej niepisanej części nie zna. To opowieść o tym, jak ją spiąć w całość, dlaczego projektowanie szyte na miarę odejdzie do muzeum i co wtedy zostanie w cenie projektu.',
    read: 'Zacznij czytać',
    watch: 'Zobacz film',
  },
  chapters: [
    {
      id: 'between-the-lines',
      eyebrow: '1 · Kultura biura',
      title: 'Między wierszami',
      steps: [
        {
          id: 'ef-wianuszek-ludzi',
          stage: 'ef-wianuszek-ludzi',
          figure: 'Projektanci branż i wianuszek ich dokumentów',
          body: [
            'W każdym biurze projektowym jest coś, czego nikt nigdy nie spisał. Żeby to zobaczyć, wystarczy popatrzeć, jak powstaje zwykły projekt wielobranżowy.',
            'Technolog, mechanik, elektryk i automatyk oddają swoje dokumenty. Każdy zrobił swoją część osobno, a mimo to dokumenty do siebie pasują i zamykają się w jeden wianuszek. Dopiero ten zamknięty wianuszek jest projektem dla klienta.',
          ],
        },
        {
          id: 'ef-kultura',
          stage: 'ef-kultura',
          figure: 'Kartka instrukcji z niepisanymi zwyczajami między wierszami',
          body: [
            'Pasują, bo w tym biurze każdy wie, jak się numeruje rurociągi, komu najpierw pokazać rysunek i w którym miejscu opisuje się rewizję. Tego nie ma w żadnej instrukcji. To przychodzi z latami wspólnej pracy przy jednych biurkach.',
            'To jest kultura biura. Nikt jej nie nazwał, bo nie było takiej potrzeby: jest między wierszami, a każdy zna w niej swoje miejsce.',
          ],
        },
        {
          id: 'ef-wianuszek-robotow',
          stage: 'ef-wianuszek-robotow',
          figure: 'Agenci AI przy biurkach i wianuszek dokumentów, który się nie zamyka',
          body: [
            'Dziś takie dokumenty potrafi przygotować agent AI. Dostaje zadanie, liczy, rysuje i oddaje dokument, który sam w sobie jest dobry. W drugiej branży pracuje drugi agent AI i jego dokument też jest dobry.',
            'Jakości zaczyna brakować dopiero wtedy, gdy trzeba je spiąć w całość. Tu zostaje szpara, tam dwa dokumenty zachodzą na siebie i wianuszek się nie zamyka. Agent AI nie zna kultury biura, bo nie ma jej skąd przeczytać. To jest dziś brakujący element.',
          ],
        },
      ],
    },
    {
      id: 'the-form',
      eyebrow: '2 · Forma',
      title: 'Simon Lab spina tę kulturę w całość',
      steps: [
        {
          id: 'ef-forma',
          stage: 'ef-forma',
          figure: 'Forma Simon Lab ze slotem na każdy dokument i klient, który ogląda zamknięty wianuszek',
          body: [
            'Simon Lab spina tę kulturę w całość. To forma, w której każdy dokument ma z góry swoje miejsce: wiadomo, co z czego wynika, jak się co numeruje i co musi zostać sprawdzone, zanim dokument pójdzie dalej.',
            'Agenci AI poszczególnych branż oddają swoje dokumenty do tej formy, każdy w swój slot, i wianuszek znów się zamyka. Klient, który przychodzi ocenić projekt wielobranżowy, widzi całość, która do siebie pasuje.',
            'W praktyce ta forma to aplikacje, po jednej na każdą branżę projektu.',
          ],
        },
      ],
    },
    {
      id: 'made-to-measure',
      eyebrow: '3 · Na miarę',
      title: 'Co klient uważa za dobry projekt',
      steps: [
        {
          id: 'ef-krawiec',
          stage: 'ef-krawiec',
          figure: 'Krawiec biorący miarę i wieszak z jednakowymi garniturami z fabryki',
          body: [
            'Tylko co właściwie klient uważa za dobry projekt? Często taki, który uszyto na jego miarę: z jego numeracją, jego symbolami i jego układem tabel.',
            'Garnitury też szyło się kiedyś na miarę u krawca. Leżały idealnie i kosztowały odpowiednio. Dziś prawie każdy garnitur wychodzi z fabryki. Leży odrobinę gorzej i kosztuje ułamek tamtej ceny.',
          ],
        },
        {
          id: 'ef-os-czasu',
          stage: 'ef-os-czasu',
          figure: 'Linia fabryk: samochody w 1913 roku, oprogramowanie teraz, inżynieria jutro',
          body: [
            'To już się zdarzyło w niejednej dziedzinie. Samochody robiło się ręcznie, dopóki w 1913 roku nie ruszyła pierwsza taśma. Dziś to samo dzieje się z oprogramowaniem: programiści coraz rzadziej piszą kod, a coraz częściej zarządzają fabryką, która go wytwarza.',
            'Następna w kolejce jest inżynieria.',
          ],
        },
        {
          id: 'ef-rola-biura',
          stage: 'ef-rola-biura',
          figure: 'Dziś deska kreślarska, jutro fabryka projektów',
          body: [
            'Biuro projektów przyszłości nie robi projektów. Buduje fabrykę projektów. Każda firma projektowa będzie miała własną, zbudowaną według swojej praktyki, tak jak Simon Lab powstał według mojej.',
            'Projekty będą z niej wychodzić seryjnie i tylko czasem ktoś jeszcze poprawi projekt ręcznie pod klienta, który numeruje rurociągi po swojemu.',
          ],
        },
        {
          id: 'ef-tesknota',
          stage: 'ef-tesknota',
          figure: 'Muzeum: samochód robiony ręcznie, a obok projekt robiony ręcznie',
          body: [
            'Projektowanie szyte na miarę odejdzie do muzeum. Stanie tam obok samochodu robionego ręcznie i kilku innych rzemiosł, które zastąpiła fabryka.',
            'Będziemy za nim tęsknić, i słusznie, ale ono nie wróci.',
          ],
        },
      ],
    },
    {
      id: 'two-clients',
      eyebrow: '4 · Klient',
      title: 'Dwa rodzaje klientów',
      steps: [
        {
          id: 'ef-pid',
          stage: 'ef-pid',
          figure: 'Poprawny schemat P&ID i klient z dwiema uwagami do jego formy',
          body: [
            'Zostaną wtedy dwa rodzaje klientów. Pierwszy bierze projekt z fabryki i szuka w nim problemów. Schemat jest poprawny, a mimo to wraca z uwagami: tu jest inny numer, a tam inny symbol zaworu.',
          ],
        },
        {
          id: 'ef-gust',
          stage: 'ef-gust',
          figure: 'Ta sama tabela w czterech arkuszach kalkulacyjnych',
          body: [
            'Żadna z tych uwag nie dotyczy błędu. Idealnego standardu nie ma, jest gust. Tę samą tabelę da się zrobić w czterech arkuszach kalkulacyjnych i każda będzie poprawna, a każdy i tak woli tę, do której się przyzwyczaił.',
          ],
        },
        {
          id: 'ef-pytania-klienta',
          stage: 'ef-pytania-klienta',
          figure: 'Klient i pięć pytań o inwestycję',
          body: [
            'Drugi klient uznaje, że projekt jest poprawny i że to jest ważniejsze niż jego kształt. Potem pyta o to, po co projekt w ogóle powstał: czy to się opłaca, ile będzie kosztować, jaki jest następny krok, czy da się wziąć na to dotację i jaka działka będzie potrzebna.',
            'Ten drugi skorzysta na fabrykach inżynierii najwięcej: płaci za odpowiedzi, a nie za dopasowanie rysunku do przyzwyczajeń.',
          ],
        },
      ],
    },
    {
      id: 'responsibility',
      eyebrow: '5 · Odpowiedzialność',
      title: 'Dwa produkty w cenie projektu',
      steps: [
        {
          id: 'ef-rzemioslo',
          stage: 'ef-rzemioslo',
          figure: 'Warsztat z jednym samochodem i fabryczna linia samochodów',
          body: [
            'Jedno się przy tym nie zmienia: odpowiedzialność. Inżynier wciąż odpowiada za to, co wychodzi z jego fabryki, tak jak producent samochodu odpowiada za jakość i bezpieczeństwo swoich aut, choć żadnego z nich nie złożył własnymi rękami.',
            'Nie ma przy tym znaczenia, czy projekt przygotował człowiek, czy agent AI. Użycie AI niczego nie zmienia w odpowiedzialności za gotowy produkt.',
          ],
        },
        {
          id: 'ef-dwie-ceny',
          stage: 'ef-dwie-ceny',
          figure: 'Jedna cena, która dzieli się na dwie: projekt, który maleje, i ubezpieczenie, które zostaje',
          body: [
            'Dlatego w cenie projektu są dwa produkty, dziś wymieszane w jednej kwocie. Pierwszy to sam projekt: modele, obliczenia i rysunki. Drugi to ubezpieczenie, czyli to, że ktoś ten projekt sprawdził, podpisał i za niego odpowiada.',
            'Sam projekt będzie taniał prawie do zera. Tej drugiej części nigdy nie ubędzie, bo bezpieczeństwo ktoś zawsze musi sprawdzić i zagwarantować. Biuro projektowe staje się ubezpieczycielem inwestycji chemicznych: tylko jego kadra umie należycie ocenić ryzyko procesowe i to jej kompetencje przechodzą w cenę pieczątki.',
          ],
        },
      ],
    },
  ],
  closing: {
    eyebrow: 'Film',
    title: 'Ta sama opowieść w dwie minuty',
    body: ['Dla tych, którzy wolą obejrzeć, niż przewijać.'],
    filmTitle: 'Fabryki inżynierii',
    filmCaption: 'Opowieść jako krótki film, z lektorem i napisami.',
    play: 'Odtwórz film',
    cta: { beta: 'Dołącz do bety', apps: 'Zobacz aplikacje' },
  },
  notes: [
    'Artykuł powstał z wykładu dla biur projektowych inżynierii chemicznej. To pogląd autora na to, dokąd zmierza praca projektowa.',
    'Rysunki są ilustracjami.',
    'Rok 1913: ruchoma linia montażowa w zakładach Forda w Highland Park, na której montaż podwozia skrócił się z 12,5 godziny do 93 minut (Womack, Jones i Roos 1990).',
  ],
  labels: {
    'ef.figure': 'Ilustracja',
    'ef.replay': 'Odtwórz jeszcze raz',
  },
};
