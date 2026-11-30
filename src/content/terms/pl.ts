import type { TermsCopy } from './types';

// Polski, wersja wiążąca: tekst właściciela z jego decyzji z 2026-11-28 (nagranie i formularz), z poprawkami z tego
// samego dnia (bez zdania o przykładach i referencjach; ograniczenie odpowiedzialności nie obejmuje naruszenia
// poufności) oraz z 2026-11-30 (Europejski Obszar Gospodarczy). Numeracja paragrafów i ustępów jak w tekście właściciela.
export const terms: TermsCopy = {
  lang: 'pl',
  version: 'Wersja z {date}\u00a0r.',
  terms: {
    meta: {
      title: 'Ogólne warunki realizacji zamówień | Simon Lab',
      description:
        'Ogólne warunki realizacji zamówień Simon Lab: cennik, zlecenie, terminy, forma przekazania, odbiór, odpowiedzialność, prawa do wyników i dane klienta.',
    },
    title: 'Ogólne warunki realizacji zamówień',
    sections: [
      {
        title: 'Kto i dla kogo',
        items: [
          'Usługi świadczy Simon Lab ({company}, {city}; dane rejestrowe w stopce strony).',
          'Oferta jest skierowana wyłącznie do przedsiębiorców i instytucji. Simon Lab nie przyjmuje zleceń od konsumentów.',
          'Warunki obowiązują przy każdym zleceniu, które Simon Lab potwierdził e-mailem. Podpisana umowa indywidualna ma przed nimi pierwszeństwo.',
          'Zlecenie jest realizowane według wersji warunków z dnia jego potwierdzenia.',
        ],
      },
      {
        title: 'Cennik',
        items: [
          'Cennik jest wstępną informacją cenową dla typowych realizacji. Simon Lab zastrzega sobie prawo do indywidualnego rozpatrzenia konkretnych przypadków. Cennik nie jest ofertą w rozumieniu Kodeksu cywilnego; wiążą zakres, cena i termin potwierdzone e-mailem.',
          'Ceny są cenami netto. Do cen doliczany jest podatek VAT według obowiązujących przepisów.',
          {
            text: '**Węzeł technologiczny.** Ceny projektu instalacji dotyczą jednego węzła technologicznego: jednego procesu jednostkowego z aparatem głównym, urządzeniami towarzyszącymi i automatyką. Przykłady:',
            list: [
              'rozcieńczanie kwasu siarkowego w hali (zbiornik szarżowy z obiegiem i chłodzeniem, rozładunek pojemników, stanowisko nalewania): jeden węzeł;',
              'przygotowanie roztworu ługu sodowego (mieszalnik z zasypem worków, zbiornik, pompa, dozowanie): jeden węzeł;',
              'urządzenie kupowane w całości na ramie (agregat chłodniczy, stacja uzdatniania wody) i podłączane do instalacji: urządzenie towarzyszące w węźle, do którego jest podłączone;',
              'aparat prototypowy projektowany od podstaw, na przykład chłodnica albo reaktor: osobna pozycja cennika (rysunki złożeniowe maszyn);',
              'dwa procesy jednostkowe po sobie (rozpuszczanie i destylacja) albo magazyn zbiorników z rozładunkiem cystern obok instalacji: dwa węzły.',
            ],
          },
          '**Tematy podwyższonego ryzyka.** Niektóre tematy wiążą się z ryzykiem i wtedy stawka jest dwukrotna. Przykłady: stężone kwasy i ługi, media wybuchowe, rakotwórcze albo toksyczne, procesy wysokociśnieniowe i próżniowe. W cenie podstawowej są między innymi farby i lakiery, dyspersje akrylowe, mleko wapienne, instalacje glikolowe i oleje hydrauliczne. O zaliczeniu tematu do podwyższonego ryzyka decyduje Simon Lab w odpowiedzi na zapytanie. Stawka podwójna dotyczy koncepcji, schematu P&ID, basic engineeringu, projektu wykonawczego, oprogramowania sterowania, rysunków złożeniowych maszyn i obliczeń wytrzymałościowych elementów wysokiego ryzyka. Nie dotyczy skanu, inwentaryzacji ani usług z grupy „Obiekt i inwestycja”.',
          'Przypadki skomplikowane w symulacji CFD Simon Lab wycenia indywidualnie.',
          '**Etapy projektu.** Koncepcja, basic engineering i projekt wykonawczy są osobnymi zleceniami. Każdy etap opiera się na poprzednim i po każdym można się zatrzymać. Wcześniejszy etap wykonany przez inne biuro Simon Lab przyjmuje po wycenie przeniesienia do swojego modelu. Schemat P&ID z symulacją procesu jest częścią basic engineeringu.',
          'Dojazdy oraz pozycje bez ceny w cenniku Simon Lab wycenia indywidualnie.',
        ],
      },
      {
        title: 'Zlecenie',
        items: [
          'Zapytania i zlecenia Simon Lab przyjmuje e-mailem. Na zapytanie odpowiada propozycją zakresu, ceny i terminu.',
          'Zlecenie zostaje zawarte, gdy klient zaakceptuje propozycję e-mailem, a Simon Lab potwierdzi e-mailem przyjęcie zlecenia.',
          'Klient przekazuje dane wymienione na karcie usługi i odpowiada za ich prawdziwość i kompletność. Simon Lab potwierdza e-mailem, że dane są kompletne.',
          'Zmiana założeń po potwierdzeniu zakresu jest nowym zakresem i wymaga osobnej wyceny.',
        ],
      },
      {
        title: 'Terminy',
        items: [
          'Terminy Simon Lab liczy od swojego e-maila z potwierdzeniem, że dane są kompletne.',
          'Termin wydłuża się o czas oczekiwania na odpowiedzi albo uzupełnienia po stronie klienta.',
        ],
      },
      {
        title: 'Forma przekazania',
        items: [
          'Wyniki Simon Lab przekazuje wyłącznie elektronicznie: dokumentacja PDF, pliki symulacji, rendery i pozostałe pliki wymienione na karcie usługi.',
          'Gdy projekt zawiera modele 3D, klient dostaje dostęp do przeglądarki modeli na serwerze Simon Lab. Przeglądarka jest dostępna przez 30 dni od przekazania wyników. Dalsze utrzymywanie projektu na serwerze jest możliwe za opłatą utrzymaniową {viewerFee} netto miesięcznie.',
          '**Simon Lab nie dostarcza dokumentacji papierowej.**',
        ],
      },
      {
        title: 'Odbiór',
        items: [
          'Klient ma **7 dni roboczych** od przekazania dokumentacji na jej akceptację albo na zgłoszenie uwag, zebranych w jedną listę.',
          'Brak odpowiedzi w tym terminie oznacza odbiór bez uwag.',
          'Usterki zgłoszone przed odbiorem Simon Lab poprawia bez dopłaty i bez limitu poprawek. Usterką jest niezgodność z danymi wejściowymi i zakresem potwierdzonymi e-mailem albo błąd obliczeniowy lub rysunkowy.',
          'Zmiana założeń nie jest usterką.',
          'Po przekazaniu poprawionej dokumentacji termin z ust. 1 biegnie od nowa w zakresie poprawek.',
        ],
      },
      {
        title: 'Błędy po odbiorze i odpowiedzialność',
        items: [
          'Błędy Simon Lab w dokumentacji, zgłoszone w ciągu 12 miesięcy od odbioru, Simon Lab poprawia bezpłatnie.',
          'Gdy poprawienie nie jest możliwe, Simon Lab zwraca 100 % wynagrodzenia zapłaconego za dane zlecenie.',
          'Roszczenia klienta związane z przekazaną dokumentacją są ograniczone do 100 % wynagrodzenia netto zapłaconego za dane zlecenie. Simon Lab nie odpowiada za utracone korzyści. Ograniczenie nie dotyczy szkody wyrządzonej umyślnie ani naruszenia poufności.',
          'Rękojmia za wady jest wyłączona w zakresie szerszym niż ust. 1–3.',
          'Dokumentacja nie zastępuje projektów i uzgodnień, które według przepisów wymagają uprawnień, na przykład budowlanych albo dozoru technicznego. Przed wykonaniem instalacji dokumentację sprawdza osoba odpowiedzialna za analizę ryzyka po stronie inwestora.',
        ],
      },
      {
        title: 'Prawa do wyników',
        items: [
          'Z chwilą zapłaty całego wynagrodzenia klient nabywa autorskie prawa majątkowe do dokumentacji swojego projektu, na następujących polach eksploatacji: utrwalanie i zwielokrotnianie dowolną techniką, udostępnianie wykonawcom, dostawcom i urzędom, wykonanie i przebudowa instalacji według dokumentacji, wprowadzanie zmian w dokumentacji.',
          'Platforma Simon Lab, biblioteki elementów, wzory dokumentów, narzędzia i ogólne rozwiązania techniczne pozostają przy Simon Lab. Simon Lab może stosować zdobytą wiedzę i ogólne rozwiązania w innych projektach, z zachowaniem poufności.',
        ],
      },
      {
        title: 'Dane klienta',
        items: [
          'Poufność regulują „Ogólne warunki zachowania poufności”. Obowiązują od pierwszego przekazania danych, bez podpisu.',
          'Simon Lab pracuje z modelami AI. **Dane klienta nie są udostępniane do trenowania sztucznej inteligencji.** W trakcie pracy dane są przetwarzane przez usługi dostawców modeli AI, także poza Europejskim Obszarem Gospodarczym, na warunkach, które wykluczają trenowanie modeli na tych danych.',
          'Klient może w każdej chwili zażądać usunięcia wszystkich danych projektu. **Simon Lab usuwa je z systemów roboczych w ciągu 48 godzin.** Z kopii zapasowych dane znikają wraz z wymianą kopii, najpóźniej po 7 miesiącach. Dokumenty księgowe Simon Lab przechowuje przez okres wymagany prawem. Po usunięciu danych Simon Lab nie przyjmuje uwag do dokumentacji i nie wykonuje jej kolejnych rewizji.',
          'Bez żądania usunięcia Simon Lab przechowuje dane projektu przez 24 miesiące od odbioru, a potem je usuwa po uprzedzeniu e-mailem.',
          'W trakcie współpracy dane projektu są objęte kopią zapasową, o ile klient nie zdecyduje inaczej. Simon Lab nie świadczy usługi przechowywania kopii zapasowych i nie gwarantuje ich dostępności. Przekazane wyniki klient przechowuje we własnym zakresie.',
          'Dane osób kontaktowych Simon Lab przetwarza wyłącznie w celu realizacji zlecenia. Gdy pliki klienta zawierają dane osobowe, strony zawierają osobną umowę powierzenia.',
          'Simon Lab może korzystać ze współpracowników, których wiąże co najmniej taka sama poufność.',
        ],
      },
      {
        title: 'Postanowienia końcowe',
        items: ['Warunki podlegają prawu polskiemu. Spory rozstrzyga sąd właściwy dla siedziby Simon Lab.', 'Wiążąca jest polska wersja warunków.'],
      },
    ],
  },
  confidentiality: {
    meta: {
      title: 'Ogólne warunki zachowania poufności | Simon Lab',
      description:
        'Ogólne warunki zachowania poufności Simon Lab: informacje poufne, obowiązki stron, modele AI, czas trwania i usunięcie informacji, ze wzorem umowy do podpisu.',
    },
    title: 'Ogólne warunki zachowania poufności',
    sections: [
      {
        title: 'Strony i zakres',
        items: [
          'Warunki obowiązują między Simon Lab ({company}, {city}; dane rejestrowe w stopce strony) a przedsiębiorcą albo instytucją, która przekazuje Simon Lab informacje w związku z zapytaniem albo zleceniem („klient”).',
          'Warunki obowiązują od pierwszego przekazania informacji, bez podpisu. Są wzajemne: tak samo chronią informacje klienta i informacje Simon Lab.',
          'Podpisana umowa o zachowaniu poufności ma przed warunkami pierwszeństwo. Wzór do podpisu jest na końcu tej strony.',
        ],
      },
      {
        title: 'Informacje poufne',
        items: [
          'Informacjami poufnymi są wszystkie nieupublicznione informacje techniczne, technologiczne, handlowe i organizacyjne, które jedna strona przekazała drugiej w związku z zapytaniem albo zleceniem, w dowolnej formie. Należą do nich w szczególności rysunki, modele, receptury, parametry procesu, dane o surowcach i produktach, oferty i ceny, a także wyniki prac wykonanych dla klienta.',
          {
            text: 'Informacjami poufnymi nie są informacje, które:',
            list: [
              'są publicznie dostępne bez naruszenia tych warunków;',
              'strona znała wcześniej albo opracowała niezależnie;',
              'strona uzyskała zgodnie z prawem od osoby trzeciej, bez obowiązku poufności.',
            ],
          },
        ],
      },
      {
        title: 'Obowiązki stron',
        items: [
          'Strona wykorzystuje informacje poufne wyłącznie do rozpatrzenia zapytania i realizacji zlecenia.',
          'Strona nie ujawnia informacji poufnych osobom trzecim i chroni je co najmniej tak, jak własne informacje poufne.',
          'Strona udostępnia informacje poufne tylko tym pracownikom i współpracownikom, którzy muszą je znać, i tylko wtedy, gdy wiąże ich co najmniej taka sama poufność.',
          'Gdy ujawnienia wymaga przepis prawa albo decyzja organu, strona ujawnia informacje w niezbędnym zakresie i uprzedza o tym drugą stronę, o ile prawo na to pozwala.',
        ],
      },
      {
        title: 'Modele AI',
        items: [
          'Simon Lab pracuje z modelami AI. **Informacje poufne nie są udostępniane do trenowania sztucznej inteligencji.**',
          'W trakcie pracy informacje są przetwarzane przez usługi dostawców modeli AI, także poza Europejskim Obszarem Gospodarczym, na warunkach, które wykluczają trenowanie modeli na tych danych. Takie przetwarzanie nie jest ujawnieniem osobie trzeciej w rozumieniu tych warunków.',
        ],
      },
      {
        title: 'Czas trwania',
        items: [
          'Obowiązek poufności trwa 5 lat od przekazania danej informacji.',
          'Informacje, które strona przy przekazaniu wyraźnie oznaczyła jako tajemnicę przedsiębiorstwa, są chronione tak długo, jak pozostają tajemnicą przedsiębiorstwa. Bez wyraźnego oznaczenia obowiązuje termin z ust. 1.',
        ],
      },
      {
        title: 'Usunięcie informacji',
        items: [
          'Na żądanie strony druga strona usuwa otrzymane informacje poufne. Simon Lab usuwa je z systemów roboczych w ciągu 48 godzin; z kopii zapasowych znikają wraz z wymianą kopii, najpóźniej po 7 miesiącach. Nie dotyczy to dokumentów, których przechowywania wymaga prawo.',
          'Obowiązek poufności trwa także po usunięciu informacji.',
        ],
      },
      {
        title: 'Prawa do informacji',
        items: ['Przekazanie informacji poufnych nie przenosi żadnych praw do nich.'],
      },
      {
        title: 'Odpowiedzialność',
        items: [
          'Strona, która naruszy te warunki, odpowiada za wyrządzoną szkodę na zasadach ogólnych.',
          'Ograniczenie odpowiedzialności z Ogólnych warunków realizacji zamówień nie dotyczy naruszenia poufności.',
        ],
      },
      {
        title: 'Postanowienia końcowe',
        items: ['Warunki podlegają prawu polskiemu. Spory rozstrzyga sąd właściwy dla siedziby Simon Lab.', 'Wiążąca jest polska wersja warunków.'],
      },
    ],
    signature: {
      title: 'Umowa o zachowaniu poufności',
      text: 'Strony przyjmują Ogólne warunki zachowania poufności Simon Lab w wersji z {date}\u00a0r. jako umowę między sobą.',
      fields: ['Nazwa', 'Adres', 'Numer NIP albo odpowiednik', 'Osoba podpisująca', 'Data', 'Podpis'],
      simonLab: 'Simon Lab ({company})',
    },
  },
};
